/**
 * Dyadic Diffusion Test
 *
 * Computes conditional adoption probability:
 *   P(Korea adopts B | Korea already adopted A)
 *
 * Uses:
 *   - Temporal ordering (A before B)
 *   - Category overlap
 *   - Agenda tag overlap
 *   - Keyword overlap
 *   - Year gap (closer = stronger diffusion signal)
 *
 * Inspired by: Düpont & Rachuj (2022) — The Ties That Bind
 * (British Journal of Political Science)
 */

export interface DyadicResult {
  sourceId: string;
  targetId: string;
  sourceTopic: string;
  targetTopic: string;
  conditionalProbability: number; // 0–1
  yearGap: number | null;
  sharedCategory: boolean;
  sharedAgendaCount: number;
  sharedKeywordCount: number;
  diffusionType: 'temporal' | 'category' | 'agenda' | 'weak';
}

/** Minimal pattern interface needed for dyadic computation */
interface DyadicPatternLike {
  id: string;
  topic: string;
  yearRange: string;
  date: string;
  echoCategory: string;
  agendaTags: string[];
  relatedKeywords: string[];
}

function parseYear(text: string): number | null {
  const m = text.match(/\b(19|20)\d{2}\b/);
  return m ? parseInt(m[0]) : null;
}

function jaccard(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a.map((s) => s.toLowerCase()));
  const setB = new Set(b.map((s) => s.toLowerCase()));
  const intersection = [...setA].filter((x) => setB.has(x));
  return intersection.length / (setA.size + setB.size - intersection.length);
}

export function computeDyadicDiffusion(
  source: DyadicPatternLike,
  target: DyadicPatternLike,
): DyadicResult {
  const sourceYear = parseYear(source.yearRange || source.date);
  const targetYear = parseYear(target.yearRange || target.date);
  const yearGap = sourceYear && targetYear ? targetYear - sourceYear : null;

  const sharedCategory = source.echoCategory === target.echoCategory;
  const agendaJaccard = jaccard(source.agendaTags, target.agendaTags);
  const keywordJaccard = jaccard(source.relatedKeywords, target.relatedKeywords);

  const setAgendaA = new Set(source.agendaTags.map((s) => s.toLowerCase()));
  const setAgendaB = new Set(target.agendaTags.map((s) => s.toLowerCase()));
  const sharedAgendaCount = [...setAgendaA].filter((x) => setAgendaB.has(x)).length;

  const setKwA = new Set(source.relatedKeywords.map((s) => s.toLowerCase()));
  const setKwB = new Set(target.relatedKeywords.map((s) => s.toLowerCase()));
  const sharedKeywordCount = [...setKwA].filter((x) => setKwB.has(x)).length;

  let prob = 0.1; // baseline

  if (sharedCategory) prob += 0.25;
  prob += agendaJaccard * 0.30;
  prob += keywordJaccard * 0.20;

  if (yearGap !== null) {
    if (yearGap < 0) {
      prob *= 0.3;
    } else if (yearGap <= 2) {
      prob += 0.10;
    } else if (yearGap <= 5) {
      prob += 0.05;
    } else {
      prob -= 0.05;
    }
  }

  prob = Math.max(0, Math.min(1, prob));

  let diffusionType: DyadicResult['diffusionType'] = 'weak';
  if (yearGap !== null && yearGap >= 0 && yearGap <= 3 && sharedCategory) {
    diffusionType = 'temporal';
  } else if (sharedCategory && agendaJaccard > 0.3) {
    diffusionType = 'category';
  } else if (agendaJaccard > 0.2) {
    diffusionType = 'agenda';
  }

  return {
    sourceId: source.id,
    targetId: target.id,
    sourceTopic: source.topic,
    targetTopic: target.topic,
    conditionalProbability: Math.round(prob * 100) / 100,
    yearGap,
    sharedCategory,
    sharedAgendaCount,
    sharedKeywordCount,
    diffusionType,
  };
}

/** Find all dyadic diffusion pairs for a given pattern within a dataset. */
export function findDyadicPairs(
  patternId: string,
  allPatterns: DyadicPatternLike[],
): DyadicResult[] {
  const target = allPatterns.find((p) => p.id === patternId);
  if (!target) return [];

  const results: DyadicResult[] = [];
  for (const p of allPatterns) {
    if (p.id === patternId) continue;
    const asSource = computeDyadicDiffusion(p, target);
    if (asSource.conditionalProbability >= 0.25) {
      results.push(asSource);
    }
    const asTarget = computeDyadicDiffusion(target, p);
    if (asTarget.conditionalProbability >= 0.25) {
      results.push(asTarget);
    }
  }
  return results.sort((a, b) => b.conditionalProbability - a.conditionalProbability);
}

/** Batch compute all strong dyadic pairs across the dataset. */
export function computeAllDyadicPairs(
  allPatterns: DyadicPatternLike[],
  minProbability = 0.30,
): DyadicResult[] {
  const pairs: DyadicResult[] = [];
  for (let i = 0; i < allPatterns.length; i++) {
    for (let j = i + 1; j < allPatterns.length; j++) {
      const a = allPatterns[i];
      const b = allPatterns[j];
      const ab = computeDyadicDiffusion(a, b);
      if (ab.conditionalProbability >= minProbability) pairs.push(ab);
      const ba = computeDyadicDiffusion(b, a);
      if (ba.conditionalProbability >= minProbability) pairs.push(ba);
    }
  }
  return pairs.sort((a, b) => b.conditionalProbability - a.conditionalProbability);
}
