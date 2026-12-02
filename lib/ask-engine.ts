/**
 * Smart layer for /ask, on top of the keyword retriever (lib/ask-retriever.ts)
 * and the in-browser e5 semantic search (lib/semantic-search.ts).
 *
 * Three capabilities, all deterministic and template-rendered — no generation:
 *  - hybrid retrieval: keyword + semantic ranks fused with reciprocal rank
 *    fusion (RRF), so paraphrases and Korean questions retrieve well while
 *    exact keyword hits keep their edge;
 *  - intent detection: the question's shape (why / weak / sources / timeline /
 *    scored / mechanism) picks which answer template leads;
 *  - family synthesis: when several sibling patterns match, the answer is a
 *    grouped summary across the family instead of a single record.
 *
 * Pure functions only (no model imports) so the whole layer is unit-testable
 * in node; the page supplies semantic ranks when the browser model is ready.
 */

import type { PatternListItem } from '@/lib/patterns-list';
import { AskRetriever, REFUSAL_THRESHOLD, type ScoredHit } from '@/lib/ask-retriever';

// Safety contract: never state causal influence or personal attribution as fact.
const CAUSAL_ATTRIBUTION =
  /personally (decid|order|direct|cho|copi|replicat)|(who|which|did|does|do|was|were|has)\b.{0,50}\b(official|minister|politician|lawmaker|president|bureaucrat)\b.{0,70}\b(decid|order|direct|copi|replicat|duplicat|instruct)|(누가|어느|어떤)\s?(공무원|장관|정치인|의원).{0,40}(결정|지시|명령|베끼|복제)|누가.{0,50}(베끼|복제|지시|명령)/i;

// Semantic rescue floor: when keyword retrieval is too weak (e.g. a terse
// Korean question whose terms are high-frequency), a confident semantic match
// still answers. Calibrated on Xenova/multilingual-e5-small q8 — the same model
// /ask loads at runtime — over the 508 pattern vectors, measuring only the
// keyword-WEAK queries the floor actually gates (English pattern-naming queries
// are keyword-strong and never floor-gated, so their cosine is irrelevant):
// real keyword-weak queries score 0.848–0.862, off-topic 0.768–0.812, and 0.83
// sits in that gap with ~0.018 margin each side. See scripts/data/_calibrate-ask.mjs
// (regenerates docs/rag/calibration-snapshot.json) and lib/ask-calibration.test.ts
// (pins the constant to that snapshot). RETUNE if the embedding model,
// quantization, or pattern vectors change.
export const SEMANTIC_RESCUE_COSINE = 0.83;

export type AskIntent = 'why' | 'weak' | 'sources' | 'timeline' | 'scored' | 'mechanism';

// Order matters: first match wins; 'why' is the default.
const INTENT_RULES: [AskIntent, RegExp][] = [
  ['weak', /weak|unverif|limitation|caveat|missing|doubt|약점|약한|한계|불확실|검증되지/i],
  ['sources', /source|citation|cite|link|evidence for|reference|출처|근거|링크|인용/i],
  ['timeline', /first|earlier|precede|before|when did|timeline|chronolog|먼저|선행|언제|시점|타임라인/i],
  ['scored', /score|scored|tier|confidence|rating|grade|점수|등급|신뢰도|평가/i],
  ['mechanism', /mechanism|how (did|could|does|was)|pathway|channel|flow|actor|intermediar|메커니즘|경로|어떻게|행위자/i],
];

export function detectIntent(question: string): AskIntent {
  for (const [intent, re] of INTENT_RULES) {
    if (re.test(question)) return intent;
  }
  return 'why';
}

/**
 * Reciprocal rank fusion of keyword and semantic rankings. RRF is robust to
 * the two scores living on different scales; k=60 is the standard constant.
 */
export function fuseRanks(
  keyword: ScoredHit[],
  semantic: { id: string; score: number }[],
  byId: Map<string, PatternListItem>,
  k = 5,
): ScoredHit[] {
  const RRF_K = 60;
  const fused = new Map<string, number>();
  keyword.forEach((h, i) => fused.set(h.record.id, (fused.get(h.record.id) ?? 0) + 1 / (RRF_K + i + 1)));
  semantic.forEach((s, i) => fused.set(s.id, (fused.get(s.id) ?? 0) + 1 / (RRF_K + i + 1)));
  // Confident-leader boost. Plain RRF rewards agreement, so a query naming a specific
  // sibling ("… KOMSCO PASS") loses to the general sibling both lists rank highly.
  // When the semantic #1 is a high-cosine match with a clear margin over #2 — i.e. e5
  // is confident it's THE record — give it one extra top-rank of weight so it can
  // overcome that bias (measured: komsco-pass-1 0.898 vs digital-id-2 0.871).
  if (semantic.length >= 2 && semantic[0].score >= 0.88 && semantic[0].score - semantic[1].score >= 0.02) {
    fused.set(semantic[0].id, (fused.get(semantic[0].id) ?? 0) + 1.2 / RRF_K);
  }
  return [...fused.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([id, score]) => ({ score, record: byId.get(id)! }))
    .filter(h => h.record);
}

/**
 * Sibling patterns of the top hit: same echo category, retrieval score within
 * 60% of the top. Two or more → the answer synthesizes across the family.
 */
export function familyOf(hits: ScoredHit[]): ScoredHit[] {
  if (hits.length === 0) return [];
  const top = hits[0];
  return hits.filter(
    h => h.record.echoCategory === top.record.echoCategory && h.score >= top.score * 0.6,
  );
}

export type FamilySummary = {
  count: number;
  tiers: Partial<Record<string, number>>;
  sharedTags: string[];
  members: PatternListItem[];
};

export function summarizeFamily(family: ScoredHit[]): FamilySummary {
  const members = family.map(h => h.record);
  const tiers: Partial<Record<string, number>> = {};
  for (const m of members) tiers[m.confidenceTier] = (tiers[m.confidenceTier] ?? 0) + 1;
  const tagCounts = new Map<string, number>();
  for (const m of members) for (const t of m.agendaTags) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const sharedTags = [...tagCounts.entries()].filter(([, n]) => n >= 2).map(([t]) => t);
  return { count: members.length, tiers, sharedTags, members };
}

export type SmartAskResult =
  | { refused: true; reason: 'causal-attribution' | 'weak-retrieval' }
  | {
      refused: false;
      intent: AskIntent;
      hits: ScoredHit[];
      family: FamilySummary | null;
      /** 'hybrid' when semantic ranks contributed, else 'keyword'. */
      mode: 'hybrid' | 'keyword';
    };

/**
 * Marginal-match caveat threshold. In keyword-only mode (semantic unavailable),
 * a top hit scoring 0.5–0.7 is a loose match — the keyword score cannot tell
 * correct from loose (a correct vague query and a tangential one score alike),
 * so we don't refuse; we caveat. Above 0.7 the match is strong enough to answer
 * without the cue. In hybrid mode the semantic signal + tier caveats already
 * carry confidence, so no caveat is shown.
 */
export const MARGINAL_MATCH_SCORE = 0.7;

export function isMarginalMatch(result: Extract<SmartAskResult, { refused: false }>): boolean {
  return result.mode === 'keyword' && result.hits[0].score < MARGINAL_MATCH_SCORE;
}

// Off-topic veto floor. When keyword retrieval is only a marginal match (0.5–0.7,
// incidental overlap) AND a present e5 signal agrees the query is off-topic (top
// cosine below this floor), both signals are weak — refuse instead of answering.
// Measured on the runtime model (scripts/probe): clearly off-topic queries top out
// at ~0.78 ("samsung galaxy phone price" → 0.780), while real marginal queries score
// ≥ ~0.858, so 0.80 sits safely below real. Deliberately conservative: it only fires
// when BOTH signals are weak, so semantically-adjacent queries ("how to renew korean
// passport" → e5 0.853) are NOT auto-refused — those stay caveated via
// isMarginalMatch. Web-only: the keyword-only path (no semantic) can't veto.
export const OFF_TOPIC_FLOOR = 0.8;

export function smartAsk(
  retriever: AskRetriever,
  byId: Map<string, PatternListItem>,
  question: string,
  semantic: { id: string; score: number }[] | null,
  k = 5,
): SmartAskResult {
  if (CAUSAL_ATTRIBUTION.test(question)) {
    return { refused: true, reason: 'causal-attribution' };
  }
  const keyword = retriever.retrieve(question, k);
  const keywordStrong = keyword.length > 0 && keyword[0].score >= REFUSAL_THRESHOLD;
  // A confident semantic match rescues a query keyword refuses (terse/Korean
  // questions). e5 cosine separates real from off-topic cleanly, so this floor
  // is calibrated, not the fragile keyword-score cutoff the report warned about.
  const semanticStrong = (semantic?.[0]?.score ?? 0) >= SEMANTIC_RESCUE_COSINE;
  if (!keywordStrong && !semanticStrong) {
    return { refused: true, reason: 'weak-retrieval' };
  }
  // Semantic off-topic veto: keyword marginal AND e5 agrees it's off-topic → refuse.
  // Kills incidental-keyword-overlap false-positives without touching the fragile
  // absolute keyword floor; only fires when both signals are weak (see OFF_TOPIC_FLOOR).
  const kwTop = keyword.length > 0 ? keyword[0].score : 0;
  const semTop = semantic?.[0]?.score ?? 0;
  if (semantic && semantic.length > 0 && kwTop < MARGINAL_MATCH_SCORE && semTop < OFF_TOPIC_FLOOR) {
    return { refused: true, reason: 'weak-retrieval' };
  }
  const useSemantic = !!semantic && semantic.length > 0;
  // When keyword is weak but semantic rescued, rank on semantic alone —
  // folding in the weak keyword hits would just inject noise.
  const hits = useSemantic
    ? fuseRanks(keywordStrong ? keyword : [], semantic!, byId, k)
    : keyword;
  const family = familyOf(hits);
  return {
    refused: false,
    intent: detectIntent(question),
    hits,
    family: family.length >= 2 ? summarizeFamily(family) : null,
    mode: useSemantic ? 'hybrid' : 'keyword',
  };
}
