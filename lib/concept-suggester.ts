/**
 * Concept Suggester
 * Aligns sentences between global (English) and Korean text to propose
 * matched concept pairs using sentence-level similarity heuristics.
 *
 * Methods:
 * 1. Sentence tokenization (both EN and KO)
 * 2. Character n-gram overlap (3-grams) — works across scripts
 * 3. Common keyword/concept presence boost
 * 4. Rank by composite score, return top-K
 */

export interface SuggestedConcept {
  global: string;
  korean: string;
  score: number; // 0–100
  method: 'ngram' | 'keyword-boost';
}

function splitSentences(text: string): string[] {
  // Split on sentence boundaries for EN and KO
  return text
    .replace(/([.!?])\s+/g, '$1\n')
    .replace(/([。！？])\s*/g, '$1\n')
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => s.length >= 15 && s.length <= 400);
}

function charNgrams(s: string, n: number): string[] {
  const clean = s.toLowerCase().replace(/\s+/g, ' ').trim();
  const grams: string[] = [];
  for (let i = 0; i <= clean.length - n; i++) {
    grams.push(clean.slice(i, i + n));
  }
  return grams;
}

function ngramJaccard(a: string, b: string, n = 3): number {
  const gramsA = new Set(charNgrams(a, n));
  const gramsB = new Set(charNgrams(b, n));
  if (gramsA.size === 0 || gramsB.size === 0) return 0;
  const intersection = new Set([...gramsA].filter((x) => gramsB.has(x)));
  const union = new Set([...gramsA, ...gramsB]);
  return intersection.size / union.size;
}

function keywordBoost(globalSent: string, koreanSent: string): number {
  const boostKeywords: string[][] = [
    ['digital', '디지털'],
    ['ai', '인공지능'],
    ['climate', '기후'],
    ['carbon', '탄소'],
    ['tax', '세'],
    ['bank', '은행'],
    ['privacy', '개인정보'],
    ['human rights', '인권'],
    ['refugee', '난민'],
    ['trade', '무역'],
    ['supply chain', '공급망'],
    ['disclosure', '공시'],
    ['esg', 'esg'],
    ['algorithm', '알고리즘'],
    ['cyber', '사이버'],
    ['nuclear', '원자력'],
    ['cbam', 'cbam'],
    ['gdpr', '개인정보'],
    ['oecd', 'oecd'],
    ['un', '유엔'],
    ['wto', 'wto'],
    ['fatf', '자금세탁'],
    ['crypto', '가상화폐'],
    ['stablecoin', '스테이블코인'],
  ];

  let hits = 0;
  for (const [en, ko] of boostKeywords) {
    const hasEn = globalSent.toLowerCase().includes(en);
    const hasKo = koreanSent.includes(ko);
    if (hasEn && hasKo) hits += 1;
  }
  return Math.min(hits * 0.15, 0.5); // cap at 0.5 boost
}

export function suggestConcepts(
  globalText: string,
  koreanText: string,
  topK = 6,
): SuggestedConcept[] {
  const globalSents = splitSentences(globalText);
  const koreanSents = splitSentences(koreanText);

  if (globalSents.length === 0 || koreanSents.length === 0) return [];

  const scored: SuggestedConcept[] = [];

  for (const g of globalSents) {
    let best: SuggestedConcept | null = null;
    for (const k of koreanSents) {
      const ngramSim = ngramJaccard(g, k, 3);
      const kwBoost = keywordBoost(g, k);

      const composite = ngramSim * 0.5 + kwBoost;
      const score = Math.round(composite * 100);

      if (score >= 15) {
        if (!best || score > best.score) {
          best = {
            global: g,
            korean: k,
            score,
            method: kwBoost > 0.1 ? 'keyword-boost' : 'ngram',
          };
        }
      }
    }
    if (best) scored.push(best);
  }

  // Deduplicate by global sentence
  const seen = new Set<string>();
  const unique: SuggestedConcept[] = [];
  for (const s of scored.sort((a, b) => b.score - a.score)) {
    if (seen.has(s.global)) continue;
    seen.add(s.global);
    unique.push(s);
  }

  return unique.slice(0, topK);
}
