/**
 * Structure a richer Agenda Arc from already-curated pattern/echo fields.
 * Never invents institutions, years, or sources — only reshapes what is on disk.
 *
 * Dual purpose: global rationale from globalText; Korean rationale from koreanText.
 * purposeKo is the global rationale in Korean when available — never koreanText.
 */

import type {
  AgendaArc,
  AgendaArcStage,
  AgendaArcStageKind,
  AgendaArcStageSide,
} from '@/lib/agenda-arc';
import type { EchoPattern } from '@/app/lib/echoPatterns';
import type { Pattern } from '@/lib/patterns';

function firstSentence(text: string, max = 280): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  // Latin / fullwidth / Hangul sentence enders; fall back to first clause break.
  const m = cleaned.match(/^(.+?(?:[.!?。]|다\.|요\.|다\s|음\.))(?:\s|$)/);
  const sentence = (m?.[1] ?? cleaned).trim();
  if (sentence.length <= max) return sentence;
  return `${sentence.slice(0, max - 1).trim()}…`;
}

/** Up to two clauses from Korean body for domestic purpose (still on-disk text only). */
function koreanPurposeExcerpt(text: string, max = 360): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  const parts = cleaned.split(/(?<=[.!?。]|다\.|요\.)\s+/).filter(Boolean);
  const taken = parts.length >= 2 ? `${parts[0]} ${parts[1]}` : parts[0] || cleaned;
  if (taken.length <= max) return taken.trim();
  return `${taken.slice(0, max - 1).trim()}…`;
}

function looksKoreanSegment(part: string): boolean {
  return /[가-힣]|\bkorea\b|\bkorean\b|\bmohw\b|\bmofa\b|\bmof\b|\bmotie\b|\bmsit\b|\bfsc\b|\bfss\b|\bkada\b|\bbok\b|\bkdca\b|\bpipc\b|\bnssc\b|\bmolit\b|한국|국내|복지부|은행|금융|고용|환경|과기|산업|국세|금감|법제|한은|금감원|원안위|식약처|외교부|해수부|국토|문체부|질병관리|개인정보|가상자산|프로젝트\s*한강/i.test(
    part,
  );
}

function inferKind(segment: string, index: number, total: number): AgendaArcStageKind {
  const s = segment.toLowerCase();
  if (/pilot|시범|hangang|generation study|babyseq|trial|rtp|stress test/.test(s)) return 'pilot';
  if (/guideline|권고|recommend|guidance|clinical|고시|지침|scenario/.test(s)) return 'recommendation';
  if (/enforc|decree|시행령|rcap|compliance review|peer review/.test(s)) return 'enforcement';
  if (/act|law|법률|법령|조례|기본법|legislation|protocol.*force|entered into force|ratif/.test(s)) {
    return 'legislation';
  }
  if (/cost|cheap|기술|capability|ngs|wgs|dlt|sequenc|digital rail|infrastructure|lab|accredit/.test(s)) {
    return 'capability';
  }
  if (index === 0) return 'soft_law';
  if (index === total - 1) return looksKoreanSegment(s) ? 'legislation' : 'soft_law';
  return 'other';
}

function inferSide(part: string, index: number, total: number, anyKorean: boolean, anyGlobal: boolean): AgendaArcStageSide {
  const korean = looksKoreanSegment(part);
  if (korean && anyGlobal && (index === 0 || index === total - 1) && total >= 2) {
    // Endpoints that mention both sides stay korean/global by content; bridge only when mixed markers.
    if (/[가-힣]/.test(part) && /\b(oecd|eu|un|who|imo|icao|bis|fatf|wto|ilo|iaea)\b/i.test(part)) {
      return 'bridge';
    }
  }
  if (korean) return 'korean';
  if (anyKorean && anyGlobal && index > 0 && index < total - 1 && /→|->|align|이행|반영/.test(part)) {
    return 'bridge';
  }
  return 'global';
}

/** Capability precursors only when the pattern's own text already states them. */
const CAPABILITY_FROM_TEXT: Array<{
  re: RegExp;
  title: string;
  titleKo: string;
  summary: string;
  summaryKo: string;
}> = [
  {
    re: /\b(ngs|wgs|sequenc|genome|유전체|염기서열)\b/i,
    title: 'Sequencing / genomic assay capability',
    titleKo: '시퀀싱·유전체 검사 역량',
    summary: 'Pattern text references sequencing or genomic assay capability as part of the pathway.',
    summaryKo: '패턴 본문이 시퀀싱·유전체 검사 역량을 경로의 일부로 언급.',
  },
  {
    re: /\b(cbdc|dlt|tokeniz|distributed ledger|디지털화폐|예금토큰)\b/i,
    title: 'Digital ledger / settlement capability',
    titleKo: '디지털 원장·결제 역량',
    summary: 'Pattern text references digital ledger or tokenized settlement capability.',
    summaryKo: '패턴 본문이 디지털 원장·토큰화 결제 역량을 언급.',
  },
  {
    re: /\b(ai|artificial intelligence|machine learning|인공지능|딥페이크|deepfake)\b/i,
    title: 'AI / generative media capability',
    titleKo: 'AI·생성 미디어 역량',
    summary: 'Pattern text references AI or generative-media capability that later regulation addresses.',
    summaryKo: '패턴 본문이 이후 규제가 다루는 AI·생성 미디어 역량을 언급.',
  },
  {
    re: /\b(crypto|virtual asset|stablecoin|가상자산|암호자산)\b/i,
    title: 'Virtual-asset market rails',
    titleKo: '가상자산 시장 레일',
    summary: 'Pattern text references crypto/virtual-asset rails that soft law later covers.',
    summaryKo: '패턴 본문이 이후 연성규범이 다루는 가상자산 레일을 언급.',
  },
  {
    re: /\b(stress test|scenario analysis|climate risk|기후.*리스크|스트레스)\b/i,
    title: 'Climate risk analytics capability',
    titleKo: '기후 리스크 분석 역량',
    summary: 'Pattern text references climate scenario / stress-testing analytics.',
    summaryKo: '패턴 본문이 기후 시나리오·스트레스 테스트 분석을 언급.',
  },
  {
    re: /\b(digital id|dpi|wallet|모바일 운전|pass|전자정부)\b/i,
    title: 'Digital identity / credential rails',
    titleKo: '디지털 신원·자격증명 레일',
    summary: 'Pattern text references digital identity or wallet-style credential capability.',
    summaryKo: '패턴 본문이 디지털 신원·지갑형 자격증명 역량을 언급.',
  },
  {
    re: /\b(lab|laboratory|accredited|시험소|실험실|도핑.*랩)\b/i,
    title: 'Laboratory / accreditation capability',
    titleKo: '시험소·인정 역량',
    summary: 'Pattern text references lab or accreditation capacity that enables the later rule.',
    summaryKo: '패턴 본문이 이후 규칙을 가능하게 하는 시험소·인정 역량을 언급.',
  },
];

function parseArrowStages(
  timeline: string,
  origin: string[],
  agencies: string[],
): AgendaArcStage[] {
  const parts = timeline
    .split(/\s*→\s*|\s*->\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length < 2) return [];

  const anyKorean = parts.some(looksKoreanSegment);
  const anyGlobal = parts.some((p) => !looksKoreanSegment(p));

  return parts.map((part, i) => {
    const yearMatch = part.match(
      /((?:19|20)\d{2}(?:\s*[–\-—〜~.]\s*(?:19|20)?\d{0,2})?|(?:19|20)\d{2}s)/,
    );
    const year = yearMatch?.[1]?.replace(/\s+/g, '');
    const title = part.replace(/^\s*((?:19|20)\d{2}[^A-Za-z가-힣]*)/, '').trim() || part;
    const korean = looksKoreanSegment(part);
    return {
      kind: inferKind(part, i, parts.length),
      year,
      title: title.slice(0, 140),
      summary: part,
      where: korean ? agencies[0] || 'Korea' : origin[0] || 'Global origin',
      side: inferSide(part, i, parts.length, anyKorean, anyGlobal),
    } satisfies AgendaArcStage;
  });
}

function attachEndpointSources(
  stages: AgendaArcStage[],
  globalUrl?: string,
  koreanUrl?: string,
): AgendaArcStage[] {
  if (stages.length === 0) return stages;
  const out = stages.map((s) => ({ ...s }));
  const firstGlobal = out.find((s) => s.side === 'global') ?? out[0];
  const lastKorean =
    [...out].reverse().find((s) => s.side === 'korean') ?? out[out.length - 1];
  if (globalUrl && firstGlobal && !firstGlobal.sourceUrl) firstGlobal.sourceUrl = globalUrl;
  if (koreanUrl && lastKorean && !lastKorean.sourceUrl) lastKorean.sourceUrl = koreanUrl;
  return out;
}

function capabilityStageFromText(
  corpus: string,
  where?: string,
  sourceUrl?: string,
): AgendaArcStage | undefined {
  for (const hint of CAPABILITY_FROM_TEXT) {
    if (!hint.re.test(corpus)) continue;
    return {
      kind: 'capability',
      side: 'global',
      title: hint.title,
      titleKo: hint.titleKo,
      summary: hint.summary,
      summaryKo: hint.summaryKo,
      where,
      sourceUrl,
    };
  }
  return undefined;
}

function buildGlobalPurpose(topic: string, globalText: string, origin: string[]): string {
  const lead = firstSentence(globalText);
  if (lead && lead.length >= 40) return lead;
  const org = origin.filter(Boolean).join(', ') || 'global instruments';
  return `Align Korean law and policy with ${org} on ${topic}.`;
}

function buildKoreanPurpose(
  topic: string,
  koreanText: string,
  koreanSourceLabel?: string,
): { en: string; ko: string } {
  const ko = koreanPurposeExcerpt(koreanText) || firstSentence(koreanText, 320);
  if (!ko) {
    return {
      en: koreanSourceLabel
        ? `Domestic path via ${koreanSourceLabel} (see Korean primary source).`
        : `Domestic path for ${topic} (see Korean primary source).`,
      ko: koreanSourceLabel
        ? `${koreanSourceLabel} 경로(한국 1차 출처 참조).`
        : `${topic}에 대한 국내 경로(한국 1차 출처 참조).`,
    };
  }

  // EN gloss: prefer a Latin-script excerpt; otherwise label + KO excerpt (no robotic prefix).
  if (!/[가-힣]/.test(ko)) {
    return { en: ko, ko };
  }
  const label = koreanSourceLabel?.trim();
  const en = label ? `${label} — ${ko}` : ko;
  return { en, ko };
}

const THIN_HINT =
  /^(policy implementation|regulatory mirror|rapid diffusion|commitment|soft law|model comparison|dual-track|governance architecture|strategic culture industry)\b/i;

function isSubstantiveHint(hint: string): boolean {
  const t = hint.trim();
  if (t.length < 8) return false;
  // Pathway-shaped hints are always usable, even when short (e.g. "WADA → KADA").
  if (/→|->/.test(t)) return true;
  if (t.length < 24) return false;
  if (THIN_HINT.test(t)) return false;
  return /echo|align|mirror|converg|emulat|diffusion|framework|guideline|act\b/i.test(t) || t.length >= 40;
}

function buildReasoningEcho(
  topic: string,
  globalPurpose: string,
  koreanPurposeKo: string,
  similarityHint?: string,
): { en: string; ko: string } {
  const hint = similarityHint?.trim();
  if (hint && isSubstantiveHint(hint)) {
    return {
      en: `Observed framing link: ${hint}. Not a claim of coordination.`,
      ko: `관찰된 프레이밍 연결: ${hint}. 공모 주장이 아님.`,
    };
  }
  const arrow = topic.split(/\s*→\s*|\s*->\s*/).map((p) => p.trim()).filter(Boolean);
  if (arrow.length >= 2) {
    return {
      en: `Global agenda “${arrow[0]}” vs Korean path “${arrow[arrow.length - 1]}” — compare stated rationales; not proof of intent.`,
      ko: `글로벌 의제 “${arrow[0]}”와 한국 경로 “${arrow[arrow.length - 1]}” — 표명된 이유 비교이며 의도의 증거가 아님.`,
    };
  }
  const gShort = firstSentence(globalPurpose, 100);
  const kShort = firstSentence(koreanPurposeKo, 100);
  return {
    en: `Global purpose leads with “${gShort}”; Korean purpose leads with “${kShort}”. Framing comparison only.`,
    ko: `글로벌 목적은 “${gShort}”, 한국 목적은 “${kShort}”로 시작. 프레이밍 비교만.`,
  };
}

function ensureKoreanStageSide(
  stages: AgendaArcStage[],
  koreanSource?: string,
  koreanSourceLabel?: string,
  koreanText?: string,
): AgendaArcStage[] {
  if (stages.length === 0) return stages;
  if (stages.some((s) => s.side === 'korean')) return stages;
  const out = stages.map((s) => ({ ...s }));
  // Prefer the last stage that looks Korean after expanded heuristics; else last stage when a Korean source exists.
  let idx = -1;
  for (let i = out.length - 1; i >= 0; i--) {
    const blob = `${out[i].title} ${out[i].titleKo ?? ''} ${out[i].summary} ${out[i].summaryKo ?? ''} ${out[i].where ?? ''} ${koreanSourceLabel ?? ''}`;
    if (looksKoreanSegment(blob)) {
      idx = i;
      break;
    }
  }
  if (idx < 0 && (koreanSource || (koreanText && /[가-힣]/.test(koreanText)))) {
    idx = out.length - 1;
  }
  if (idx >= 0) out[idx] = { ...out[idx], side: 'korean' };
  return out;
}

export type StructureInput = {
  id: string;
  topic: string;
  globalText: string;
  /** Optional Korean rendering of the global agenda line (not domestic law text). */
  globalTextKo?: string;
  koreanText: string;
  origin: string[];
  agencies: string[];
  softLawType?: string;
  mechanisms?: string[];
  timeline: string;
  globalSource?: string;
  koreanSource?: string;
  koreanSourceLabel?: string;
  similarityHint?: string;
};

/** Reject globalTextKo when it is a copy of koreanText (common data collision). */
export function usableGlobalTextKo(
  globalTextKo?: string,
  koreanText?: string,
): string | undefined {
  const g = globalTextKo?.trim();
  if (!g) return undefined;
  const k = koreanText?.trim();
  if (!k) return g;
  if (g === k) return undefined;
  if (g.length >= 24 && k.length >= 24 && g.slice(0, 48) === k.slice(0, 48)) return undefined;
  return g;
}

export function structureAgendaArc(input: StructureInput): AgendaArc {
  const purpose = buildGlobalPurpose(input.topic, input.globalText, input.origin);
  const globalKo = usableGlobalTextKo(input.globalTextKo, input.koreanText);
  const purposeKo = globalKo ? firstSentence(globalKo) || undefined : undefined;
  const korean = buildKoreanPurpose(input.topic, input.koreanText, input.koreanSourceLabel);
  const echo = buildReasoningEcho(
    input.topic,
    purpose,
    korean.ko,
    input.similarityHint,
  );

  const startedWhere = input.origin.join(' · ') || 'Global institution (see sources)';
  const mechanisms = (input.mechanisms ?? []).filter(Boolean);
  const startedHow = [
    input.softLawType || null,
    mechanisms.length ? `via ${mechanisms.join(', ')}` : null,
    input.timeline.includes('→') || input.timeline.includes('->')
      ? `timeline: ${input.timeline}`
      : null,
  ]
    .filter(Boolean)
    .join(' — ') || 'Documented global instrument → Korean adoption (see sources).';

  let stages = parseArrowStages(input.timeline, input.origin, input.agencies);

  if (stages.length < 2) {
    stages = [];
    if (input.globalSource) {
      stages.push({
        kind: input.softLawType?.match(/pilot/i)
          ? 'pilot'
          : input.softLawType?.match(/recommend|guideline/i)
            ? 'recommendation'
            : 'soft_law',
        side: 'global',
        title: input.softLawType || 'Global instrument',
        summary: firstSentence(input.globalText) || input.topic,
        where: input.origin[0],
        sourceUrl: input.globalSource,
      });
    }
    if (input.koreanSource) {
      stages.push({
        kind: /guideline|권고|guidance|고시|지침/i.test(
          `${input.koreanSourceLabel ?? ''} ${input.softLawType ?? ''}`,
        )
          ? 'recommendation'
          : 'legislation',
        side: 'korean',
        title: input.koreanSourceLabel || 'Korean instrument',
        summary: firstSentence(input.koreanText) || input.topic,
        summaryKo: firstSentence(input.koreanText) || undefined,
        where: input.agencies[0] || 'Korea',
        sourceUrl: input.koreanSource,
      });
    }
  } else {
    stages = attachEndpointSources(stages, input.globalSource, input.koreanSource);
  }

  const corpus = `${input.topic}\n${input.globalText}\n${input.koreanText}\n${input.timeline}`;
  const hasCapability = stages.some((s) => s.kind === 'capability');
  if (!hasCapability) {
    const cap = capabilityStageFromText(corpus, input.origin[0], input.globalSource);
    if (cap) stages = [cap, ...stages];
  }

  stages = ensureKoreanStageSide(
    stages,
    input.koreanSource,
    input.koreanSourceLabel,
    input.koreanText,
  );

  return {
    purpose,
    purposeKo,
    koreanPurpose: korean.en,
    koreanPurposeKo: korean.ko,
    reasoningEcho: echo.en,
    reasoningEchoKo: echo.ko,
    startedWhere,
    startedHow,
    startedHowKo: input.softLawType
      ? `${input.softLawType}${mechanisms.length ? ` · ${mechanisms.join(', ')}` : ''}`
      : undefined,
    stages,
  };
}

const BAD_KOREAN_PURPOSE_PREFIX = /^Korean instruments frame the echo as:\s*/i;

/**
 * Fill / refresh koreanPurpose* / reasoningEcho* / stage.side on a curated arc
 * without overwriting hand-written global purpose prose.
 */
export function mergeKoreanPurposeFields(
  arc: AgendaArc,
  pattern?: Pattern,
  ep?: EchoPattern,
): AgendaArc {
  const structured = pattern
    ? structureFromPattern(pattern)
    : ep
      ? structureFromEcho(ep, pattern)
      : undefined;
  if (!structured) return arc;

  let stages = arc.stages.map((s, i) => {
    if (s.side) return s;
    const fromStructured = structured.stages[i]?.side;
    if (fromStructured) return { ...s, side: fromStructured };
    const blob = `${s.title} ${s.titleKo ?? ''} ${s.summary} ${s.summaryKo ?? ''} ${s.where ?? ''}`;
    return {
      ...s,
      side: looksKoreanSegment(blob) ? ('korean' as const) : ('global' as const),
    };
  });
  stages = ensureKoreanStageSide(
    stages,
    pattern?.koreanSource,
    pattern?.koreanSourceLabelKo,
    pattern?.koreanText ?? ep?.echo.text,
  );

  const needsKoreanPurpose =
    !arc.koreanPurpose ||
    !arc.koreanPurposeKo ||
    BAD_KOREAN_PURPOSE_PREFIX.test(arc.koreanPurpose);
  const needsEcho =
    !arc.reasoningEcho ||
    /from pattern hint:\s*(policy implementation|regulatory mirror|rapid diffusion)\b/i.test(
      arc.reasoningEcho,
    );

  const koreanLead = firstSentence(pattern?.koreanText ?? ep?.echo.text ?? '');
  const koreanBody = pattern?.koreanText ?? ep?.echo.text ?? '';
  const purposeKoLooksLikeKoreanBody =
    Boolean(
      arc.purposeKo &&
        (/[가-힣]/.test(arc.purposeKo) &&
          ((koreanLead &&
            (arc.purposeKo === koreanLead ||
              arc.purposeKo.slice(0, 48) === koreanLead.slice(0, 48))) ||
            (arc.koreanPurposeKo &&
              arc.purposeKo.slice(0, 40) === arc.koreanPurposeKo.slice(0, 40)) ||
            !usableGlobalTextKo(arc.purposeKo, koreanBody))),
    );

  return {
    ...arc,
    // Clear collided purposeKo rather than keeping domestic Korean body as "global purpose KO".
    purposeKo: purposeKoLooksLikeKoreanBody
      ? structured.purposeKo
      : arc.purposeKo ?? structured.purposeKo,
    koreanPurpose: needsKoreanPurpose ? structured.koreanPurpose : arc.koreanPurpose,
    koreanPurposeKo: needsKoreanPurpose ? structured.koreanPurposeKo : arc.koreanPurposeKo,
    reasoningEcho: needsEcho ? structured.reasoningEcho : arc.reasoningEcho,
    reasoningEchoKo: needsEcho ? structured.reasoningEchoKo : arc.reasoningEchoKo,
    stages,
  };
}

export function structureFromEcho(ep: EchoPattern, pattern?: Pattern): AgendaArc {
  return structureAgendaArc({
    id: pattern?.id ?? ep.id,
    topic: pattern?.topic ?? ep.topic,
    globalText: pattern?.globalText ?? ep.original.text,
    globalTextKo: pattern?.globalTextKo,
    koreanText: pattern?.koreanText ?? ep.echo.text,
    origin: ep.origin.length ? ep.origin : pattern?.agendaTags ?? [],
    agencies: ep.korean_agency,
    softLawType: ep.soft_law_type,
    mechanisms: ep.influence_mechanism,
    timeline: (pattern?.date && pattern.date.includes('→') ? pattern.date : null)
      || (ep.year_range.includes('→') ? ep.year_range : null)
      || pattern?.date
      || ep.year_range,
    globalSource: ep.sources[0]?.url ?? pattern?.globalSource,
    koreanSource:
      ep.sources.find((s) => /law\.go\.kr|go\.kr|korea|한국/i.test(`${s.label} ${s.url}`))?.url
      ?? ep.sources[ep.sources.length - 1]?.url
      ?? pattern?.koreanSource,
    koreanSourceLabel: pattern?.koreanSourceLabelKo,
    similarityHint: pattern?.similarityHint,
  });
}

export function structureFromPattern(p: Pattern): AgendaArc {
  return structureAgendaArc({
    id: p.id,
    topic: p.topic,
    globalText: p.globalText,
    globalTextKo: p.globalTextKo,
    koreanText: p.koreanText,
    origin: p.agendaTags,
    agencies: [],
    timeline: p.date,
    globalSource: p.globalSource,
    koreanSource: p.koreanSource,
    koreanSourceLabel: p.koreanSourceLabelKo,
    similarityHint: p.similarityHint,
  });
}
