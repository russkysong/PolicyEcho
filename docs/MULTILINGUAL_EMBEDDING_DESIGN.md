# Multilingual Embedding Design for PolicyEcho

## Why this is needed

The current `lib/diffusion-score.ts` computes TF-IDF cosine similarity between English global text and Korean implementation text in a single shared token space. This only works when the Korean text contains English loanwords (e.g., "CBDC", "AI", "ESG"). For genuine semantic matches such as:

- English: `alternatives to detention`
- Korean: `구금 대안`

the current scorer returns near-zero similarity because there are no shared tokens. The score is therefore dominated by loanwords and gives misleading results.

A real cross-lingual semantic scorer is the next credibility upgrade.

---

## Design goal

Compute a meaningful similarity score between an English sentence/paragraph and a Korean sentence/paragraph in a shared semantic vector space, so that:

1. `alternatives to detention` and `구금 대안` are closer than `alternatives to detention` and `토큰화된 예금`.
2. The model can surface aligned sentence pairs.
3. The score is explainable (which sentences are nearest neighbors?).
4. The architecture remains compatible with Next.js static export.

---

## Recommended model

| Model | Strength | Best for |
|---|---|---|
| `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` | Fast, good across 50+ languages | General cross-lingual similarity |
| `LaBSE` (Language-agnostic BERT Sentence Embedding) | Strong specifically for English ↔ Korean | Korean-English alignment |
| `intfloat/multilingual-e5-large-instruct` | Higher quality, larger | Research-grade similarity |

**Recommendation for PolicyEcho:** start with `LaBSE` because the project is almost entirely English ↔ Korean. If the corpus expands to Chinese, Japanese, etc., migrate to `multilingual-e5-large-instruct`.

---

## Architecture options

### Option A: Pre-compute at build time (recommended for current scale)

Because the dataset is ~104 patterns and static export is required, the cheapest and most reliable approach is to compute embeddings at build time.

```
scripts/
  compute-embeddings.py   # Python script using sentence-transformers + LaBSE
data/
  semantic-similarities.json   # { patternId: { score, alignedSentences[] } }
```

Flow:

1. Python script loads `lib/patterns.ts` or `app/lib/echoPatterns.ts` (or a JSON export of them).
2. For each pattern, embed `globalText` and `koreanText` with LaBSE.
3. Compute cosine similarity.
4. Optionally align sentences: split both texts into sentences, embed each sentence, find nearest Korean sentence for each English sentence.
5. Write `data/semantic-similarities.json`.
6. `lib/diffusion-score-v2.ts` reads the JSON at build time and returns the pre-computed score.
7. Static export remains unchanged; no runtime inference needed.

Pros:
- Zero runtime dependencies.
- Works with existing Cloudflare Pages static export.
- Fast page loads.

Cons:
- Re-computation required when pattern text changes.
- Requires Python in the build environment.

### Option B: Python microservice behind a Next.js API route

Add a small FastAPI service:

```
python-service/
  main.py   # LaBSE inference endpoint
app/
  api/
    embed/
      route.ts   # Next.js API route that calls python-service
```

This is overkill for 104 patterns but useful if the project later ingests full regulatory documents dynamically.

Pros:
- Can handle user-submitted text at runtime.
- Can use larger models.

Cons:
- Requires separate service hosting.
- Not compatible with `output: 'export'` unless the API is external.

### Option C: Client-side embedding (not recommended)

Run `transformers.js` or ONNX in the browser. Possible, but large models (LaBSE is ~400 MB) are impractical for a static dashboard.

---

## Korean preprocessing

Before embedding Korean text, normalize with a Korean tokenizer:

- `kiwipiepy` — fast, modern, good for lemmatization.
- `KoNLPy` — older but widely used.

Preprocessing steps:

1. Strip URLs, citation markers, and metadata boilerplate.
2. Lemmatize nouns and verbs where possible.
3. Keep technical terms intact (do not stem loanwords like "CBDC").
4. Segment long Korean sentences if needed.

---

## Score semantics

The embedding cosine will range roughly 0.3–0.9 for the current dataset. Map it to a 0–100 display score:

```ts
function displayScore(cosine: number): number {
  // Cosine 0.3 → 0, 0.9 → 100
  return Math.round(Math.max(0, Math.min(100, (cosine - 0.3) / 0.6 * 100)));
}
```

Provide an explanation alongside:

- "Semantic similarity via LaBSE multilingual embedding."
- "Aligned sentence pairs shown below."

---

## Implementation plan

1. Add `scripts/data/compute-embeddings.py` using `sentence-transformers` + LaBSE.
2. Add `data/semantic-similarities.json` to `.gitignore` (it is generated).
3. Update `lib/diffusion-score-v2.ts` to read the JSON and fall back to the current vocabulary-overlap heuristic if the JSON is missing.
4. Add a build step to `package.json`:
   ```json
   "scripts": {
     "embeddings": "python scripts/data/compute-embeddings.py",
     "build": "npm run embeddings && next build"
   }
   ```
5. Document the aligned-sentence pairs in `components/EvidenceScorecard.tsx`.

---

## Open questions

- Should embeddings be computed on `globalText`/`koreanText` from `lib/patterns.ts` or on the longer `original.text`/`echo.text` from `app/lib/echoPatterns.ts`?
- Should we embed and align individual sentences, or only whole-pattern paragraphs?
- How should the display score combine the semantic score with the existing vocabulary-overlap score? (Recommendation: keep them separate and show both.)
