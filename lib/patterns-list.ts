/**
 * Slim pattern list — a lightweight projection of `enrichedPatterns` that carries
 * only the fields the list/search pages display, search, or filter over, plus a
 * handful of pre-computed scalars. It intentionally EXCLUDES the heavy methodology
 * payloads (evidenceScorecard, mechanisticEvidence, dyadicPairs, gravityScores,
 * suggestedConcepts, semanticDiffusion object, diffusion, echoData, echoSources'
 * parents, etc.) so that shipping it to the client does not drag the full
 * enrichment graph into the bundle.
 *
 * The data is written at build time by `scripts/data/export-patterns-json.ts` to
 * `public/patterns-list.json` and fetched at runtime via `usePatternList`
 * (`lib/use-pattern-list.ts`), so it stays out of the list pages' First Load JS.
 */

import type { ConfidenceTier, EvidenceScorecard, TemporalEvidence } from '@/lib/confidence-tier';
import type { PatternDiffusion } from '@/lib/patterns';

/** A matched concept pair (global term ↔ Korean term). */
export interface ListMatchedConcept {
  global: string;
  korean: string;
}

/** A primary-source link, optionally with an archived (Wayback) snapshot. */
export interface ListEchoSource {
  label: string;
  url: string;
  side?: 'global' | 'korean';
  archived?: string;
}

export interface PatternListItem {
  id: string;
  topic: string;
  echoTitle?: string;
  echoCategory: string;
  globalText: string;
  globalTextKo: string;
  koreanText: string;
  confidence: number;
  confidenceTier: ConfidenceTier;
  /** Explicit curated assessment, where it supersedes legacy confidence inference. */
  evidenceScorecard?: EvidenceScorecard;
  evidenceNotes?: string;
  evidenceNotesKo?: string;
  /** Pre-computed temporal direction from evidence scorecard. */
  temporalEvidence?: TemporalEvidence;
  sourceVerified: boolean;
  echoOrigin: string[];
  koreanAgency: string[];
  agendaTags: string[];
  relatedKeywords: string[];
  searchAliases?: string[];
  matchedConcepts: ListMatchedConcept[];
  influenceMechanism: string[];
  softLawType: string;
  yearRange: string;
  date: string;
  similarityHint: string;
  globalSource: string;
  koreanSource: string;
  koreanSourceLabelKo: string;
  echoSources: ListEchoSource[];
  /** Pre-computed calculateEchoStrength(p).score so pages don't recompute it. */
  echoStrength: number;
  /** Pre-computed diffusion (vocabulary-overlap) score, 0–100. */
  diffusionScore: number;
  /** Pre-computed semantic-diffusion score, 0–100. */
  semanticScore: number;
  /** Pre-computed semantic-diffusion method flag. */
  semanticMethod: 'multilingual-embedding' | 'heuristic-fallback';
  /** Regional diffusion layer — present only on the ~10 pilot patterns that carry it. */
  diffusion?: PatternDiffusion;
  /** Discovery-stage verification notes — present on ~72 patterns; /ask indexes and renders them. */
  verificationNotes?: string[];
  /** Purpose / origin blurb from agenda_arc when curated or derived. */
  purpose?: string;
  purposeKo?: string;
  startedWhere?: string;
  /** curated | structured (corpus backfill) | derived (live) */
  agendaArcProvenance?: 'curated' | 'structured' | 'derived';
  /** Stage count for list chips. */
  agendaArcStages?: number;
  /**
   * Patterns sharing the same primary globalSource (instrument family).
   * Used for “related by origin document” chips — not keyword search pollution.
   */
  sourceFamilyKey?: string;
  sourceFamilySiblings?: string[];
}
