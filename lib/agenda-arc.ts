/**
 * Agenda Arc — purpose + precursor pathway before (and into) the Korean echo.
 *
 * Tracks why an agenda exists (global + Korean rationales), where/how it started,
 * and ordered stages (capability → soft law → recommendation → pilot → law).
 * Optional on patterns; required for new discovery drafts per docs/RESEARCH_PLAYBOOK.md.
 */

export type AgendaArcStageKind =
  | 'capability'
  | 'soft_law'
  | 'recommendation'
  | 'pilot'
  | 'legislation'
  | 'enforcement'
  | 'other';

/** Which discourse side a stage primarily belongs to. */
export type AgendaArcStageSide = 'global' | 'korean' | 'bridge';

export interface AgendaArcStage {
  kind: AgendaArcStageKind;
  /** Year or range, e.g. "2015" or "2023–2024". */
  year?: string;
  title: string;
  titleKo?: string;
  summary: string;
  summaryKo?: string;
  /** Institution, country, or forum where this stage happened. */
  where?: string;
  sourceUrl?: string;
  /** Global instrument, Korean instrument, or linking/bridge step. */
  side?: AgendaArcStageSide;
}

export interface AgendaArc {
  /** Global rationale — capability / control outcome the international agenda is for. */
  purpose: string;
  /** Global rationale in Korean (not the domestic Korean-purpose text). */
  purposeKo?: string;
  /**
   * Korean stated why — domestic framing from koreanText / law path.
   * Filled at structure time; curated arcs may omit and get merge-filled at resolve.
   */
  koreanPurpose?: string;
  koreanPurposeKo?: string;
  /**
   * Observed framing overlap or divergence between global and Korean rationales.
   * Discourse observation — not a claim of coordination or intent.
   */
  reasoningEcho?: string;
  reasoningEchoKo?: string;
  /** Where the agenda originated (institution / country / forum). */
  startedWhere: string;
  startedWhereKo?: string;
  /** One-line how it started (pilot, standard, funding, industry push, etc.). */
  startedHow: string;
  startedHowKo?: string;
  /** Ordered pathway: precursor first → Korean statute / guidance last. */
  stages: AgendaArcStage[];
}

export const AGENDA_ARC_STAGE_LABELS: Record<
  AgendaArcStageKind,
  { en: string; ko: string }
> = {
  capability: { en: 'Capability', ko: '역량·기술' },
  soft_law: { en: 'Soft law', ko: '연성규범' },
  recommendation: { en: 'Recommendation', ko: '권고' },
  pilot: { en: 'Pilot', ko: '시범' },
  legislation: { en: 'Legislation', ko: '법령' },
  enforcement: { en: 'Enforcement', ko: '집행' },
  other: { en: 'Stage', ko: '단계' },
};

export const AGENDA_ARC_SIDE_LABELS: Record<
  AgendaArcStageSide,
  { en: string; ko: string }
> = {
  global: { en: 'Global', ko: '글로벌' },
  korean: { en: 'Korea', ko: '한국' },
  bridge: { en: 'Bridge', ko: '연결' },
};
