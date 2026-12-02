/**
 * Parse global → Korean year spine from pattern date / year_range text.
 * Used by EchoTimeline (pattern detail). Prefer explicit temporal packs when present.
 */

export type EchoTimelinePoint = {
  year: number;
  /** Optional finer date label e.g. 2026.01.22 */
  dateLabel?: string;
  role: 'global' | 'korean';
  labelEn: string;
  labelKo: string;
  url: string;
};

export type EchoTimelineModel = {
  global: EchoTimelinePoint | null;
  korean: EchoTimelinePoint | null;
  /** koreanYear - globalYear when both known */
  lagYears: number | null;
  /** Raw text used for parsing (for title/tooltip) */
  raw: string;
  /** Optional first Korean press / white-paper mention */
  firstKoreanMention?: string;
};

export type ExplicitTemporal = {
  globalYear?: number;
  globalDateLabel?: string;
  koreanYear?: number;
  koreanDateLabel?: string;
  firstKoreanMention?: string;
};

const YEAR_RE = /\b((?:19|20)\d{2})(?:[./-](\d{1,2})(?:[./-](\d{1,2}))?)?\b/g;

function formatPart(y: string, m?: string, d?: string): { year: number; dateLabel?: string } {
  const year = parseInt(y, 10);
  if (!m) return { year };
  const mm = m.padStart(2, '0');
  if (!d) return { year, dateLabel: `${y}.${mm}` };
  return { year, dateLabel: `${y}.${mm}.${d.padStart(2, '0')}` };
}

/** Extract ordered year hits with optional month/day from free text. */
export function extractYearHits(text: string): { year: number; dateLabel?: string; index: number }[] {
  const out: { year: number; dateLabel?: string; index: number }[] = [];
  if (!text) return out;
  YEAR_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = YEAR_RE.exec(text)) !== null) {
    const { year, dateLabel } = formatPart(m[1], m[2], m[3]);
    if (year >= 1990 && year <= 2035) {
      out.push({ year, dateLabel, index: m.index });
    }
  }
  return out;
}

/**
 * Prefer arrow forms: "2020 global → 2025 Korea" or "2015 Paris → 2020+ Korea".
 * Else first year = global, last year = Korean (common corpus convention).
 */
export function parseEchoYears(
  dateText?: string,
  yearRange?: string,
  explicit?: ExplicitTemporal,
): { globalYear?: number; globalDateLabel?: string; koreanYear?: number; koreanDateLabel?: string } {
  if (explicit?.globalYear || explicit?.koreanYear) {
    return {
      globalYear: explicit.globalYear,
      globalDateLabel: explicit.globalDateLabel,
      koreanYear: explicit.koreanYear,
      koreanDateLabel: explicit.koreanDateLabel,
    };
  }

  const raw = [dateText, yearRange].filter(Boolean).join(' · ');
  if (!raw) return {};

  // Split on arrows / "to" style
  const arrowSplit = raw.split(/\s*(?:→|->|—|–)\s*/);
  if (arrowSplit.length >= 2) {
    const left = extractYearHits(arrowSplit[0]);
    const right = extractYearHits(arrowSplit.slice(1).join(' → '));
    const g = left[0];
    const k = right[right.length - 1] ?? right[0];
    if (g || k) {
      return {
        globalYear: g?.year,
        globalDateLabel: g?.dateLabel,
        koreanYear: k?.year,
        koreanDateLabel: k?.dateLabel,
      };
    }
  }

  // Range "2018–2025" or "2018-2025"
  const range = raw.match(/\b((?:19|20)\d{2})\s*[~–—\-]\s*((?:19|20)\d{2})\b/);
  if (range) {
    return { globalYear: parseInt(range[1], 10), koreanYear: parseInt(range[2], 10) };
  }

  const hits = extractYearHits(raw);
  if (hits.length === 0) return {};
  if (hits.length === 1) {
    return { globalYear: hits[0].year, globalDateLabel: hits[0].dateLabel, koreanYear: hits[0].year, koreanDateLabel: hits[0].dateLabel };
  }
  const first = hits[0];
  const last = hits[hits.length - 1];
  return {
    globalYear: first.year,
    globalDateLabel: first.dateLabel,
    koreanYear: last.year,
    koreanDateLabel: last.dateLabel,
  };
}

export function buildEchoTimeline(input: {
  date?: string;
  yearRange?: string;
  globalSource: string;
  koreanSource: string;
  globalLabelEn?: string;
  globalLabelKo?: string;
  koreanLabelEn?: string;
  koreanLabelKo?: string;
  explicit?: ExplicitTemporal;
}): EchoTimelineModel {
  const raw = [input.date, input.yearRange].filter(Boolean).join(' · ');
  const parsed = parseEchoYears(input.date, input.yearRange, input.explicit);

  const global: EchoTimelinePoint | null = parsed.globalYear
    ? {
        year: parsed.globalYear,
        dateLabel: parsed.globalDateLabel,
        role: 'global',
        labelEn: input.globalLabelEn || 'Global instrument',
        labelKo: input.globalLabelKo || '글로벌 규범',
        url: input.globalSource,
      }
    : null;

  const korean: EchoTimelinePoint | null = parsed.koreanYear
    ? {
        year: parsed.koreanYear,
        dateLabel: parsed.koreanDateLabel,
        role: 'korean',
        labelEn: input.koreanLabelEn || 'Korean law / policy',
        labelKo: input.koreanLabelKo || '한국 법령·정책',
        url: input.koreanSource,
      }
    : null;

  let lagYears: number | null = null;
  if (global && korean) lagYears = korean.year - global.year;

  return {
    global,
    korean,
    lagYears,
    raw,
    firstKoreanMention: input.explicit?.firstKoreanMention,
  };
}
