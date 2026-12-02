/**
 * In-browser semantic search over patterns.
 *
 * Pattern vectors are pre-computed at build time (scripts/data/compute-embeddings.py,
 * intfloat/multilingual-e5-small) and shipped as data/pattern-vectors.json. At
 * runtime we encode the user's query with the SAME model via transformers.js
 * (Xenova/multilingual-e5-small ONNX) and rank patterns by cosine similarity.
 *
 * Both sides are L2-normalized, so a dot product IS the cosine. e5 requires the
 * "query: " / "passage: " prefixes; patterns were encoded as passages at build time.
 *
 * Heavy module (transformers.js + the vector index) — load it lazily via dynamic
 * import() on first search, never at initial page load.
 */

import type { FeatureExtractionPipeline } from '@huggingface/transformers';
import vectorsFile from '@/data/pattern-vectors.json';

type PatternVector = { id: string; vector: number[] };

const VECTOR_INDEX: PatternVector[] = (vectorsFile as { patterns?: PatternVector[] }).patterns ?? [];

/** False when the build produced a placeholder (no Python deps) — callers fall back to substring. */
export function isSemanticSearchAvailable(): boolean {
  return VECTOR_INDEX.length > 0;
}

// ── Model load status (for loading UI) ──────────────────────────────────────
// The model (~30MB) downloads on first use and is then cached by the browser.
// The UI subscribes so it can reassure the user this is one-time, not a hang.

export type ModelStatus = 'idle' | 'downloading' | 'ready' | 'unavailable';

type StatusState = { status: ModelStatus; progress: number };
let statusState: StatusState = { status: 'idle', progress: 0 };
const listeners = new Set<(s: StatusState) => void>();

export function getModelStatus(): StatusState {
  return statusState;
}

export function onModelStatus(cb: (s: StatusState) => void): () => void {
  listeners.add(cb);
  cb(statusState);
  return () => listeners.delete(cb);
}

function setStatus(next: Partial<StatusState>): void {
  statusState = { ...statusState, ...next };
  for (const cb of listeners) cb(statusState);
}

// Singleton so the model loads/downloads at most once per session.
let extractorPromise: Promise<FeatureExtractionPipeline> | null = null;

async function getExtractor(): Promise<FeatureExtractionPipeline> {
  if (!extractorPromise) {
    setStatus({ status: 'downloading', progress: 0 });
    extractorPromise = (async () => {
      try {
        const { pipeline, env } = await import('@huggingface/transformers');
        // Runtime files are self-hosted (scripts/data/copy-ort-wasm.mjs); the CSP blocks the default CDN.
        const onnx = env.backends.onnx as { wasm?: { wasmPaths?: string } };
        if (onnx.wasm) onnx.wasm.wasmPaths = '/ort/';
        // q8 keeps the download small (~30MB); ranking is robust to quantization drift.
        const extractor = await pipeline('feature-extraction', 'Xenova/multilingual-e5-small', {
          dtype: 'q8',
          // Emits per-file {status,progress,loaded,total}; surface the max so the
          // bar advances monotonically across the several files the model ships as.
          progress_callback: (p: { status?: string; progress?: number }) => {
            if (p.status === 'progress' && typeof p.progress === 'number') {
              setStatus({ progress: Math.max(statusState.progress, Math.round(p.progress)) });
            }
          },
        });
        setStatus({ status: 'ready', progress: 100 });
        return extractor;
      } catch (e) {
        setStatus({ status: 'unavailable', progress: 0 });
        throw e;
      }
    })();
  }
  return extractorPromise;
}

/** Warm the model in the background so the first query is fast. */
export function preloadSemanticModel(): void {
  void getExtractor().catch(() => {});
}

async function embedQuery(query: string): Promise<number[]> {
  const extractor = await getExtractor();
  const output = await extractor(`query: ${query}`, { pooling: 'mean', normalize: true });
  return Array.from(output.data as Float32Array, Number);
}

/** Rank patterns by semantic similarity to the query. Returns top-K ids, best first. */
export async function searchPatterns(query: string, topK = 10): Promise<{ id: string; score: number }[]> {
  const q = query.trim();
  if (!q || VECTOR_INDEX.length === 0) return [];
  const qv = await embedQuery(q);
  const scored = VECTOR_INDEX.map((p) => {
    let dot = 0;
    const v = p.vector;
    for (let i = 0; i < v.length; i++) dot += qv[i] * v[i];
    return { id: p.id, score: dot };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
}
