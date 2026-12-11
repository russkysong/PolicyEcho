#!/usr/bin/env python3
"""
Compute multilingual sentence embeddings for PolicyEcho patterns.

This script loads pattern data (exported as JSON), computes multilingual
embeddings for both the global (English) and Korean echo texts, calculates
overall semantic similarity, aligns individual sentences to surface matched
concept pairs, AND emits one representative vector per pattern so the same
embedding space can power in-browser semantic search and theme clustering.

Outputs:
    data/semantic-similarities.json   overall + sentence-level similarity, per pattern
    data/pattern-vectors.json         one L2-normalized vector per pattern

Usage:
    python3 scripts/compute-embeddings.py

Dependencies:
    pip install -r scripts/requirements-embeddings.txt
"""

import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent.parent
DATA_DIR = ROOT / "data"
DATA_DIR.mkdir(exist_ok=True)
OUTPUT_PATH = DATA_DIR / "semantic-similarities.json"
VECTORS_PATH = DATA_DIR / "pattern-vectors.json"
NEIGHBORS_PATH = DATA_DIR / "semantic-neighbors.json"

# Allow importing project TS data by reading a JSON export.
PATTERNS_JSON = DATA_DIR / "patterns-export.json"

# Single model used end-to-end: build-time scores/vectors here, and the same
# space (Xenova/multilingual-e5-small ONNX) for in-browser query encoding.
MODEL_NAME = "intfloat/multilingual-e5-small"

# Model-aware tuning. e5 cosines run higher/compressed than LaBSE, so the
# absolute calibration band and the sentence-alignment cutoff differ per model.
# calLo/calHi map a raw cosine to the 0-100 display score on a FIXED band
# (not dataset min-max), so a weak-but-real match reads low instead of 0.
MODEL_TUNING: dict[str, dict[str, float]] = {
    "sentence-transformers/LaBSE": {"calLo": 0.15, "calHi": 0.85, "align": 0.55},
    # Band derived from the observed e5 cross-lingual range (~0.75–0.88 for related
    # policy text) so the strongest echo reads ~96% and the weakest ~14%, matching
    # the prior LaBSE display scale across the model swap.
    "intfloat/multilingual-e5-small": {"calLo": 0.73, "calHi": 0.89, "align": 0.82},
}
TUNING = MODEL_TUNING.get(MODEL_NAME, {"calLo": 0.15, "calHi": 0.85, "align": 0.55})

# e5 requires input prefixes. Pattern text is always a "passage"; the runtime
# search box encodes the user query as "query: ..." in the same space.
def passage(text: str) -> str:
    return f"passage: {text}"


def try_import():
    try:
        import torch
        from sentence_transformers import SentenceTransformer
        from sentence_transformers.util import cos_sim
    except ImportError as e:
        print(f"WARNING: Missing dependency: {e}", file=sys.stderr)
        print("Install with: pip install -r scripts/requirements-embeddings.txt", file=sys.stderr)
        print("Skipping real embedding computation; UI will fall back to vocabulary-overlap heuristic.", file=sys.stderr)
        return None, None, None
    return torch, SentenceTransformer, cos_sim


def load_patterns() -> list[dict[str, Any]]:
    if not PATTERNS_JSON.exists():
        print(f"ERROR: {PATTERNS_JSON} not found.", file=sys.stderr)
        print(
            "Generate it first by running the TS export script: "
            "npx tsx scripts/export-patterns-json.ts",
            file=sys.stderr,
        )
        sys.exit(1)
    with open(PATTERNS_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)
    patterns = data if isinstance(data, list) else data.get("patterns", [])
    print(f"Loaded {len(patterns)} patterns from {PATTERNS_JSON}")
    return patterns


def split_sentences(text: str) -> list[str]:
    """Simple sentence splitter for English and Korean."""
    # Normalize whitespace
    text = re.sub(r"\s+", " ", text.strip())
    # Split on sentence terminators, keeping delimiters
    parts = re.split(r"(?<=[.!?。！？])\s+", text)
    sentences = [p.strip() for p in parts if len(p.strip()) >= 15]
    return sentences


def compute_pattern_similarity(
    model: Any,
    cos_sim_fn: Any,
    pattern: dict[str, Any],
) -> tuple[dict[str, Any], list[float]]:
    """Return (similarity-record, representative-vector) for one pattern."""
    pattern_id = pattern.get("id", "unknown")
    topic = pattern.get("topic", "") or ""
    global_text = pattern.get("globalText", "") or pattern.get("original", {}).get("text", "")
    korean_text = pattern.get("koreanText", "") or pattern.get("echo", {}).get("text", "")
    keywords = pattern.get("relatedKeywords") or []
    aliases = pattern.get("searchAliases") or []
    discourse = ". ".join(t for t in [*keywords, *aliases] if t).strip()

    # Representative text: topic + bodies + discourse terms so semantic search
    # can hit alias/keyword queries (e.g. Soros, Open Society) the same way
    # the shared keyword index does.
    rep_text = ". ".join(
        t for t in [topic, global_text, korean_text, discourse] if t
    ).strip()

    # Encode rep (+ global/korean when both present) in one batched, normalized call.
    inputs = [passage(rep_text)]
    has_pair = bool(global_text and korean_text)
    if has_pair:
        inputs += [passage(global_text), passage(korean_text)]

    embeddings = model.encode(inputs, convert_to_tensor=True, normalize_embeddings=True)
    rep_vector = [round(float(x), 6) for x in embeddings[0].cpu().tolist()]

    if not has_pair:
        record = {
            "id": pattern_id,
            "rawCosine": 0.0,
            "method": "multilingual-embedding",
            "model": MODEL_NAME,
            "methodNote": "Missing global or Korean text; returned zero similarity.",
            "alignedSentences": [],
        }
        return record, rep_vector

    overall_cos = float(cos_sim_fn(embeddings[1], embeddings[2]).item())

    # Sentence alignment (separately encoded, same passage prefix + normalization).
    global_sents = split_sentences(global_text)
    korean_sents = split_sentences(korean_text)

    aligned = []
    if global_sents and korean_sents:
        global_emb = model.encode([passage(s) for s in global_sents], convert_to_tensor=True, normalize_embeddings=True)
        korean_emb = model.encode([passage(s) for s in korean_sents], convert_to_tensor=True, normalize_embeddings=True)
        for i, g in enumerate(global_sents):
            sims = cos_sim_fn(global_emb[i], korean_emb)[0]
            best_idx = int(sims.argmax())
            best_score = float(sims[best_idx].item())
            if best_score >= TUNING["align"]:
                aligned.append({
                    "global": g,
                    "korean": korean_sents[best_idx],
                    "similarity": round(best_score, 3),
                })

    aligned.sort(key=lambda x: x["similarity"], reverse=True)

    record = {
        "id": pattern_id,
        "rawCosine": round(overall_cos, 4),
        "method": "multilingual-embedding",
        "model": MODEL_NAME,
        "alignedSentences": aligned[:5],
    }
    return record, rep_vector


def write_placeholders():
    """Write empty outputs so the static build can proceed with the heuristic fallback."""
    placeholder = {
        "model": MODEL_NAME,
        "count": 0,
        "patterns": [],
        "note": "Skipped: torch/sentence-transformers not installed. Run 'pip install -r scripts/requirements-embeddings.txt' to generate real embeddings.",
    }
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(placeholder, f, ensure_ascii=False, indent=2)
    with open(VECTORS_PATH, "w", encoding="utf-8") as f:
        json.dump({"model": MODEL_NAME, "dim": 0, "count": 0, "patterns": []}, f, ensure_ascii=False, indent=2)
    with open(NEIGHBORS_PATH, "w", encoding="utf-8") as f:
        json.dump({"model": MODEL_NAME, "k": 0, "patterns": []}, f, ensure_ascii=False, indent=2)
    print(f"\nWrote placeholder {OUTPUT_PATH}, {VECTORS_PATH}, {NEIGHBORS_PATH}; real embeddings require dependency installation.")


def main():
    torch, SentenceTransformer, cos_sim_fn = try_import()

    if torch is None:
        write_placeholders()
        return

    print(f"Loading {MODEL_NAME}...")
    model = SentenceTransformer(MODEL_NAME)

    patterns = load_patterns()

    results = []
    vectors = []
    dim = 0
    for idx, pattern in enumerate(patterns, 1):
        record, rep_vector = compute_pattern_similarity(model, cos_sim_fn, pattern)
        results.append(record)
        vectors.append({"id": record["id"], "vector": rep_vector})
        dim = len(rep_vector) or dim
        print(f"[{idx}/{len(patterns)}] {record['id']}: raw={record.get('rawCosine')}")

    # Secondary, dataset-relative score (kept as a fallback for the UI).
    cosines = [r["rawCosine"] for r in results]
    min_cos = min(cosines) if cosines else 0.0
    max_cos = max(cosines) if cosines else 1.0
    cos_range = max_cos - min_cos if max_cos > min_cos else 1.0
    for r in results:
        r["score"] = max(0, min(100, round(((r["rawCosine"] - min_cos) / cos_range) * 100)))

    output = {
        "model": MODEL_NAME,
        "count": len(results),
        "minCosine": round(min_cos, 4),
        "maxCosine": round(max_cos, 4),
        # Absolute calibration band the UI uses to map rawCosine -> 0-100.
        "calibrationLo": TUNING["calLo"],
        "calibrationHi": TUNING["calHi"],
        "patterns": results,
    }
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    vectors_output = {
        "model": MODEL_NAME,
        "dim": dim,
        "count": len(vectors),
        "patterns": vectors,
    }
    with open(VECTORS_PATH, "w", encoding="utf-8") as f:
        json.dump(vectors_output, f, ensure_ascii=False, indent=2)

    # Semantic neighbors: top-K most similar patterns per pattern (cosine = dot on
    # the normalized rep vectors). Powers "semantically related" links on pattern
    # pages — conceptual relatedness that keyword/tag overlap (Jaccard) misses.
    import numpy as np

    M = np.array([v["vector"] for v in vectors], dtype=np.float32)
    sims = M @ M.T
    np.fill_diagonal(sims, -1.0)
    K = 6
    neighbors = []
    for i, v in enumerate(vectors):
        order = np.argsort(sims[i])[::-1][:K]
        neighbors.append({
            "id": v["id"],
            "neighbors": [
                {"id": vectors[j]["id"], "score": round(float(sims[i][j]), 4)}
                for j in order if sims[i][j] > 0
            ],
        })
    with open(NEIGHBORS_PATH, "w", encoding="utf-8") as f:
        json.dump({"model": MODEL_NAME, "k": K, "patterns": neighbors}, f, ensure_ascii=False, indent=2)

    print(f"\nWrote {OUTPUT_PATH} ({len(results)} scores), {VECTORS_PATH} ({len(vectors)} x {dim}d vectors), "
          f"{NEIGHBORS_PATH} (top-{K} neighbors).")
    print(f"Cosine range: min={min_cos:.4f} max={max_cos:.4f} | calibration band [{TUNING['calLo']}, {TUNING['calHi']}]")


if __name__ == "__main__":
    main()
