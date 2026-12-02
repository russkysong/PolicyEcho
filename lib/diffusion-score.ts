/**
 * Text Reuse / Diffusion Score
 * Measures how much vocabulary from a global instrument (English)
 * reappears in a Korean implementation text.
 *
 * Method: TF-IDF-like term frequency vectors + cosine similarity.
 * Returns 0–100 continuous score replacing binary sourceVerified.
 */

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z가-힯ᄀ-ᇿ\s]/g, ' ') // keep EN + KO chars
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function termFrequency(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const t of tokens) {
    tf.set(t, (tf.get(t) || 0) + 1);
  }
  // Normalize by max frequency (max-normalized TF)
  const max = Math.max(...tf.values(), 1);
  for (const [k, v] of tf) {
    tf.set(k, v / max);
  }
  return tf;
}

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [k, v] of a) {
    normA += v * v;
    const vb = b.get(k) || 0;
    dot += v * vb;
  }
  for (const [, v] of b) {
    normB += v * v;
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export interface DiffusionResult {
  score: number; // 0–100
  sharedTerms: string[]; // top overlapping tokens
  globalTermCount: number;
  koreanTermCount: number;
}

export function computeDiffusionScore(globalText: string, koreanText: string): DiffusionResult {
  const globalTokens = tokenize(globalText);
  const koreanTokens = tokenize(koreanText);

  const globalTf = termFrequency(globalTokens);
  const koreanTf = termFrequency(koreanTokens);

  const rawSim = cosineSimilarity(globalTf, koreanTf);

  // Korean-specific bonus: if Korean text contains transliterated English terms
  // or shared technical loanwords, boost similarity
  const koreanTextLower = koreanText.toLowerCase();
  const loanwordBoost = (() => {
    const loanwords = [
      '디지털', 'ai', 'esg', 'cbdc', 'gdpr', 'oecd', 'un', 'wto',
      'fatf', 'iso', 'tcfd', 'tnfd', 'cbam', 'corsia', 'imo', 'icao',
    ];
    let hits = 0;
    for (const lw of loanwords) {
      if (koreanTextLower.includes(lw)) hits++;
    }
    // Small boost up to 5 points
    return Math.min(hits * 0.02, 0.05);
  })();

  const adjusted = Math.min(rawSim + loanwordBoost, 1);
  const score = Math.round(adjusted * 100);

  // Extract top shared terms
  const shared: Array<{ term: string; weight: number }> = [];
  for (const [term, vA] of globalTf) {
    const vB = koreanTf.get(term);
    if (vB) {
      shared.push({ term, weight: vA * vB });
    }
  }
  const sharedTerms = shared.sort((a, b) => b.weight - a.weight).slice(0, 10).map((s) => s.term);

  return {
    score,
    sharedTerms,
    globalTermCount: globalTokens.length,
    koreanTermCount: koreanTokens.length,
  };
}

/**
 * Batch diffusion score for all patterns.
 * Use this to enrich the dataset with computed scores.
 */
export function batchDiffusionScores(): Record<string, DiffusionResult> {
  const { enrichedPatterns } = require('./pattern-enrichment');
  const scores: Record<string, DiffusionResult> = {};
  for (const p of enrichedPatterns) {
    scores[p.id] = computeDiffusionScore(p.globalText, p.koreanText);
  }
  return scores;
}
