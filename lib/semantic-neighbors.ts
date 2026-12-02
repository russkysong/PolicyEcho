/**
 * Pre-computed semantic neighbors per pattern (top-K by e5 cosine, built in
 * scripts/data/compute-embeddings.py → data/semantic-neighbors.json). Surfaces
 * conceptually-related patterns that keyword/tag overlap (Jaccard) misses.
 * Pure lookup — no runtime model, no cost.
 */

import data from '@/data/semantic-neighbors.json';

export type SemanticNeighbor = { id: string; score: number };

const NEIGHBORS = new Map<string, SemanticNeighbor[]>(
  ((data as { patterns?: { id: string; neighbors: SemanticNeighbor[] }[] }).patterns ?? []).map(
    (p) => [p.id, p.neighbors],
  ),
);

export function getSemanticNeighbors(id: string): SemanticNeighbor[] {
  return NEIGHBORS.get(id) ?? [];
}
