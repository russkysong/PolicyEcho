/**
 * Semantic diffusion score — version 2.
 *
 * Reads pre-computed multilingual-embedding similarities from
 * data/semantic-similarities.json when available. Falls back to the
 * legacy vocabulary-overlap heuristic when the JSON is missing or the
 * pattern is not present.
 */

import { computeDiffusionScore } from './diffusion-score';

export interface SemanticDiffusionResult {
  score: number; // 0–100
  method: 'multilingual-embedding' | 'heuristic-fallback';
  methodNote: string;
  alignedSentences?: Array<{ global: string; korean: string; similarity: number }>;
  rawCosine?: number;
  model?: string;
}

interface SemanticSimilaritiesFile {
  model: string;
  count: number;
  calibrationLo?: number;
  calibrationHi?: number;
  patterns: Array<{
    id: string;
    score: number;
    rawCosine?: number;
    method: string;
    model?: string;
    alignedSentences?: Array<{ global: string; korean: string; similarity: number }>;
  }>;
}

let cachedSimilarities: SemanticSimilaritiesFile | null | undefined;

function loadSemanticSimilarities(): SemanticSimilaritiesFile | null {
  if (cachedSimilarities !== undefined) return cachedSimilarities;

  try {
    // Static export: data/semantic-similarities.json must be readable at build time.
    const json = require('../data/semantic-similarities.json') as SemanticSimilaritiesFile;
    cachedSimilarities = json;
    return json;
  } catch {
    cachedSimilarities = null;
    return null;
  }
}

/**
 * Map a raw cross-lingual cosine to a 0–100 display score on a fixed calibrated
 * band. Unlike dataset min-max normalization, a weak-but-real match reads as a
 * low score rather than a misleading 0%, and the scale is stable regardless of
 * which patterns are in the set. The band is model-aware (e5 cosines run higher
 * than LaBSE), supplied by the embedding file; defaults match the legacy LaBSE band.
 */
function calibratedScore(cos: number, lo = 0.15, hi = 0.85): number {
  return Math.max(0, Math.min(100, Math.round(((cos - lo) / (hi - lo)) * 100)));
}

export function computeSemanticDiffusionScore(
  patternId: string,
  globalText: string,
  koreanText: string,
): SemanticDiffusionResult {
  const similarities = loadSemanticSimilarities();

  if (similarities) {
    const found = similarities.patterns.find(p => p.id === patternId);
    if (found) {
      const model = found.model ?? similarities.model ?? 'LaBSE';
      return {
        score:
          found.rawCosine != null
            ? calibratedScore(found.rawCosine, similarities.calibrationLo, similarities.calibrationHi)
            : found.score,
        method: 'multilingual-embedding',
        methodNote: `Computed with ${model} multilingual embeddings. Display score is a calibrated mapping of the raw cross-lingual cosine (${found.rawCosine?.toFixed(3) ?? 'n/a'}); higher means closer meaning. Reflects semantic similarity, not proof of causation.`,
        alignedSentences: found.alignedSentences,
        rawCosine: found.rawCosine,
        model,
      };
    }
  }

  // Fallback to legacy vocabulary-overlap heuristic
  const legacy = computeDiffusionScore(globalText, koreanText);
  return {
    score: legacy.score,
    method: 'heuristic-fallback',
    methodNote:
      'Falling back to vocabulary-overlap heuristic (TF-IDF cosine + loanword boost) because multilingual-embedding data is not available. This measures shared tokens, not meaning across languages.',
  };
}
