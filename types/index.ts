/**
 * Core type definitions for PolicyEcho
 * Extracted from lib/patterns.ts and lib/matrix-korea-proof.ts for shared use
 */

export interface Pattern {
  id: string;
  topic: string;
  /** Original global agenda line (English). */
  globalText: string;
  /**
   * Machine-translated Korean of `globalText` (editor-provided; for comparing wording to Korean policy text).
   * Not an official translation of any institution.
   */
  globalTextKo: string;
  /** Korean-side mirror / official-style summary (Korean). */
  koreanText: string;
  agendaTags: string[];
  relatedKeywords: string[];
  /** Editorial / political search terms — lower weight in Fuse; shown with a badge when they drive a hit. */
  searchAliases?: string[];
  globalSource: string;
  koreanSource: string;
  /** Short Korean label for the Korean primary link (e.g. 한국은행 디지털화폐 안내). */
  koreanSourceLabelKo: string;
  date: string;
  similarityHint: string;
  sourceVerified: boolean;
}

export interface MatrixKoreaRow {
  n: number;
  title: string;
  role: string;
  koreaProof: string;
  /** One-line Korean summary for citizens / 한국 실증. */
  koreaProofKo: string;
  highlight: string;
  highlightKo: string;
  /** Why this lane matters for Korea (argument, not only description). */
  therefore: string;
  thereforeKo: string;
  sourceLabel: string;
  sourceUrl: string;
  /** Optional Korean-primary institutional link. */
  sourceLabelKo?: string;
  sourceUrlKo?: string;
}

export type Locale = 'en' | 'ko';

export interface MapPlace {
  lon: number;
  lat: number;
  label: string;
}
