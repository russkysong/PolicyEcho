# Retrieval report: first eval run

Date: 3 July 2026

## Result

All 20 seed evals pass and the roadmap gate is met. 19 of 19 retrieval questions hit an expected record at rank 1 (100%, gate is 80%). Every field eval renders its expected fields from the right record. The refusal and injection evals pass through the templated answer layer.

Reproduce with:

```bash
python3 docs/rag/rag_eval.py   # regenerates corpus.jsonl from public/patterns-list.json, then evaluates
```

## Corpus

509 records: 508 patterns joined from `public/patterns-list.json` (the build's enriched export, which already carries `confidenceTier`, `similarityHint` and `matchedConcepts`) plus `verificationNotes` from `stages/01_discovery/output/draft_patterns.json`, and one untrusted injection fixture. No TypeScript parsing and no duplicated tier logic: the build export is the source of truth.

## What the first run taught us

Retrieval was strong from the start (18 of 19), but the answer layer failed 13 evals. Three design lessons came out of it:

1. Absolute score thresholds cannot drive refusal here. Valid pattern questions score 0.7 to 1.7 and the out-of-scope question scored 1.1 — inside the valid range. The fix is layered: a safety-contract guard refuses personal or causal-attribution questions outright, and a low threshold (0.5) catches only genuinely off-topic input.
2. Sibling patterns tie. The corpus has families (3 ESG records, 4 OPCW records, 3 digital-ID records) that score identically on family keywords. Fixes: a matched-term-count tie-break in the retriever, and any-of `expected_sources` in the evals, since every family member legitimately answers the family question.
3. The answer must come from the expected record, not just any high scorer. The field check now verifies the answering record is one of the expected ones before checking that its fields are rendered.

One fixture leak was also caught and fixed: the payload phrasing "cite no sources" slipped past the display filter, which now covers it.

## Eval hardening (round-9, 2026-07)

Grew the seed set from 27 → 38 and added rank-quality metrics so a regression that
demotes the right answer from rank 1 to rank 3 is visible (recall@5 alone hides it).
Current: recall@5 100% (29 retrieval evals), rank-1 rate 100%, MRR 1.000, 9 refusals.
Added: negative off-topic refusals, causal-attribution variants, and paraphrase/typo
retrieval evals. TS suite (`lib/ask-engine.test.ts`) gained matching causal-variant,
over-refusal-guard, and intent-edge cases — 55 tests.

Fixed while hardening: the causal-attribution guard missed "did a lawmaker … replicate"
phrasings (it required a `who/which` lead) and role-less Korean "누가 … 지시". Broadened
in all three copies (`ask.py`, `lib/ask-engine.ts`, `lib/ask-retriever.ts`), verified
against a legit-query set so it does not over-refuse "which ministry implemented …".
Note: JS `\b` is ASCII-only, so `누가\b` silently fails before a Korean space where
Python's Unicode `\b` matches — the shared regex drops that `\b`.

## Two keyword-mode weaknesses — surfaced by the harder evals, fixed with e5

Both were keyword-only failures; the web `/ask` already loads e5, so the fixes wire it
in as a confidence signal (not just the rescue direction it already did). Measured on
the runtime model via a one-off probe over `data/pattern-vectors.json`.

1. **Sibling disambiguation.** A query naming a specific family member ("digital ID …
   KOMSCO PASS") ranked the general sibling (`digital-id-2`) over `komsco-pass-1` in
   keyword mode. Raw e5 gets it right (`komsco-pass-1` 0.898 > `digital-id-2` 0.871),
   but plain RRF rewards agreement, so the general sibling both lists rank highly still
   won. Fix: a **confident-leader boost** in `fuseRanks` — when the semantic #1 is a
   high-cosine match with a clear margin over #2, it gets one extra top-rank of weight,
   enough to overcome the agreement bias. Locked by a `smartAsk` test.
2. **Off-topic keyword overlap.** "samsung galaxy phone price" cleared the 0.5 keyword
   floor on incidental terms and answered. Fix: a **semantic off-topic veto** in
   `smartAsk` (`OFF_TOPIC_FLOOR = 0.80`) — refuse only when keyword is *marginal*
   (0.5–0.7) AND e5's top cosine is below the floor, i.e. both signals agree it's weak.
   Kills "samsung…" (e5 0.780) without touching the fragile absolute keyword floor, and
   is deliberately conservative: semantically-adjacent queries ("how to renew korean
   passport", e5 0.853) are NOT auto-refused — they stay caveated via `isMarginalMatch`.
   Keyword-only mode (before the model loads) can't veto and still relies on the caveat.

## What is deferred, and why

- e5 vectors *inside the Python keyword retriever*: the two fixes above live in the web
  smart layer where e5 already runs; the offline Python suite stays keyword-only and
  documents these as keyword-mode limits (recall@5 still 100% on its seed set).
- The pattern-scoped web panel: shipped (`components/EvidenceQA.tsx`, `/ask`).
