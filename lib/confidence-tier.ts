/**
 * Confidence tier system for PolicyEcho.
 *
 * A single percentage cannot prove an echo. The tier is derived from a
 * triangulation scorecard across three independent lines of evidence:
 *   - semantic/linguistic alignment
 *   - temporal precedence
 *   - mechanistic linkage (citation, committee overlap, agency reference)
 *
 * Tiers:
 *   A — Verified echo: explicit citation or documented linkage + global first
 *   B — Probable echo: agency/committee linkage + global first + semantic signal
 *   C — Suggestive similarity: semantic or keyword overlap + plausible timing
 *   D — Weak signal: may be coincidental
 */

export type ConfidenceTier = 'A' | 'B' | 'C' | 'D';

export type SemanticEvidence = 'strong' | 'moderate' | 'weak' | 'none';
export type TemporalEvidence = 'global-first' | 'same-period' | 'unclear' | 'korea-first';
export type LinkageEvidence = 'citation' | 'committee' | 'agency-reference' | 'none';

export interface EvidenceScorecard {
  semantic: SemanticEvidence;
  temporal: TemporalEvidence;
  linkage: LinkageEvidence;
  alternativeExplanations: string[];
}

export interface EvidenceLabels {
  tier: Record<ConfidenceTier, { en: string; ko: string }>;
  semantic: Record<SemanticEvidence, { en: string; ko: string }>;
  temporal: Record<TemporalEvidence, { en: string; ko: string }>;
  linkage: Record<LinkageEvidence, { en: string; ko: string }>;
}

export const EVIDENCE_LABELS: EvidenceLabels = {
  tier: {
    A: {
      en: 'Verified echo — explicit citation or documented linkage + global-first timing',
      ko: '검증된 패턴 — 명시적 인용 또는 기록된 연결고리 + 글로벌 선행',
    },
    B: {
      en: 'Probable echo — agency/committee linkage + global-first timing + semantic signal',
      ko: '유력한 패턴 — 기관/위원회 연결고리 + 글로벌 선행 + 의미적 신호',
    },
    C: {
      en: 'Suggestive similarity — semantic or keyword overlap + plausible timing',
      ko: '시사적 유사성 — 의미/키워드 중복 + 타당한 시점',
    },
    D: {
      en: 'Weak signal — may be coincidental; often a mechanism/political-cycle template rather than a single instrument→statute echo',
      ko: '약한 신호 — 우연일 수 있음; 단일 문서→법령 대응이 아니라 메커니즘·정치 사이클 템플릿인 경우가 많음',
    },
  },
  semantic: {
    strong: { en: 'Strong semantic alignment', ko: '강한 의미적 정렬' },
    moderate: { en: 'Moderate keyword/concept overlap', ko: '중간 키워드/개념 중복' },
    weak: { en: 'Weak or generic overlap', ko: '약하거나 일반적인 중복' },
    none: { en: 'No recorded alignment', ko: '기록된 정렬 없음' },
  },
  temporal: {
    'global-first': { en: 'Global precedent precedes Korea', ko: '글로벌 선례가 한국에 선행' },
    'same-period': { en: 'Same time period / concurrent', ko: '동일 기간 / 동시 발생' },
    unclear: { en: 'Timing unclear', ko: '시점 불명확' },
    'korea-first': { en: 'Korea precedes global precedent', ko: '한국이 글로벌 선례에 선행' },
  },
  linkage: {
    citation: { en: 'Explicit citation in Korean source', ko: '한국 출처의 명시적 인용' },
    committee: { en: 'Committee/expert overlap with origin', ko: '기원과의 위원회/전문가 중복' },
    'agency-reference': {
      en: 'Official Korean agency source + concept alignment (no explicit citation recorded)',
      ko: '한국 공식 기관 출처 + 개념 정렬 (명시적 인용 기록 없음)',
    },
    none: { en: 'No recorded adoption link', ko: '기록된 채택 경로 없음' },
  },
};

export function assignConfidenceTier(scorecard: EvidenceScorecard): ConfidenceTier {
  const { semantic, temporal, linkage } = scorecard;

  // Tier A: explicit citation or documented linkage + global first
  if ((linkage === 'citation' || linkage === 'committee') && temporal === 'global-first') {
    return 'A';
  }

  // Tier B: agency reference + global first + some semantic signal
  if (linkage === 'agency-reference' && temporal === 'global-first' && semantic !== 'none') {
    return 'B';
  }

  // Tier B also for committee linkage without strong semantic
  if (linkage === 'committee' && temporal === 'global-first') {
    return 'B';
  }

  // Tier C: plausible timing + some semantic signal
  if (temporal !== 'korea-first' && temporal !== 'unclear' && semantic !== 'none') {
    return 'C';
  }

  // Tier C fallback: unclear timing but moderate+ semantic
  if (semantic === 'moderate' || semantic === 'strong') {
    return 'C';
  }

  return 'D';
}

export function inferScorecardFromFields(params: {
  verified: boolean;
  confidence: number;
  matchedConcepts: { global: string; korean: string }[];
  sources: { label: string; url: string }[];
  globalDateText: string;
  koreanDateText: string;
  /** Prefer explicit temporal pack years when curated. */
  explicitYears?: { globalYear?: number; koreanYear?: number };
  mechanistic?: {
    hasCitation?: boolean;
    hasCommitteeOverlap?: boolean;
  };
}): EvidenceScorecard {
  const { verified, confidence, matchedConcepts, sources, globalDateText, koreanDateText, explicitYears, mechanistic } = params;

  // Semantic
  let semantic: SemanticEvidence = 'none';
  if (matchedConcepts.length >= 3 || confidence >= 80) semantic = 'strong';
  else if (matchedConcepts.length >= 1 || confidence >= 50) semantic = 'moderate';
  else if (confidence > 0) semantic = 'weak';

  // Temporal precedence. Prefer curated pack years; else parse date texts.
  // When both sides share one year_range, fall back to the span of years:
  // multi-year range ⇒ global precedent predates the Korean echo.
  const globalYear = explicitYears?.globalYear ?? extractYear(globalDateText);
  const koreanYear = explicitYears?.koreanYear ?? extractYear(koreanDateText);
  let temporal: TemporalEvidence = 'unclear';
  if (globalYear && koreanYear && globalYear !== koreanYear) {
    temporal = koreanYear > globalYear ? 'global-first' : 'korea-first';
  } else if (globalYear && koreanYear && globalYear === koreanYear) {
    temporal = 'same-period';
  } else {
    const years = extractYears(`${globalDateText} ${koreanDateText}`);
    if (years.length > 0) {
      temporal = Math.max(...years) > Math.min(...years) ? 'global-first' : 'same-period';
    }
  }

  // Linkage: prefer strongest mechanistic signal, then fall back to source-domain heuristics.
  // The agency-reference heuristic is gated on a minimum evidence bar (≥2 matched
  // concepts AND ≥70 editorial confidence): a verified law.go.kr source alone is
  // not enough to call a pattern a "probable echo" (B), or a 0-concept / low-
  // confidence record would out-tier a concept-rich sibling on the stricter echo
  // scorecard path. Below the bar, linkage stays 'none' and the record falls to C.
  let linkage: LinkageEvidence = 'none';
  if (mechanistic?.hasCitation) {
    linkage = 'citation';
  } else if (mechanistic?.hasCommitteeOverlap) {
    linkage = 'committee';
  } else if (verified && matchedConcepts.length >= 2 && confidence >= 70) {
    const sourceText = sources.map(s => `${s.label} ${s.url}`).join(' ').toLowerCase();
    if (sourceText.includes('law.go.kr') || sourceText.includes('assembly.go.kr') || sourceText.includes('court.go.kr')) {
      linkage = 'agency-reference';
    } else if (sourceText.includes('bok.or.kr') || sourceText.includes('fsc.go.kr') || sourceText.includes('kdca.go.kr')) {
      linkage = 'agency-reference';
    }
  }

  // Alternative explanations
  const alternativeExplanations = [
    'Parallel domestic policy development is possible.',
    'Industry or market pressure may have driven similar language.',
    'A common external shock (e.g., financial crisis, pandemic) could explain parallel adoption.',
  ];

  return { semantic, temporal, linkage, alternativeExplanations };
}

function extractYear(text: string): number | null {
  const match = text.match(/\b(19|20)\d{2}\b/);
  return match ? parseInt(match[0], 10) : null;
}

function extractYears(text: string): number[] {
  const matches = text.match(/\b(19|20)\d{2}\b/g);
  return matches ? matches.map(y => parseInt(y, 10)) : [];
}
