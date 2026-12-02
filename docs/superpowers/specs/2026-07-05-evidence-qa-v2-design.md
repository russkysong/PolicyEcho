# Evidence Q&A v2 — richer answers, more questions, site-wide /ask

Date: 2026-07-05. Approved in session.

## Problem

The Evidence Q&A panel answers 3 preset questions with thin summaries. 277 of 349
patterns have no verification notes, so "where is it weak" answers "no weaknesses
recorded", which overstates confidence. There is no way to ask across patterns.

## Part 1 — pattern panel v2 (components/EvidenceQA.tsx)

Richer answers, all from fields already computed on `EnrichedPattern`:

- Why linked: add the 3 scorecard legs with `EVIDENCE_LABELS` (semantic, temporal,
  linkage), the calibrated e5 similarity score from `semanticDiffusion`, and
  `mechanisticEvidence` when present.
- Sources: add archived Wayback snapshot links (passed from page.tsx, already
  computed) and the Korean source label.
- Weak: add `evidenceScorecard.alternativeExplanations` so every pattern gives a
  substantive answer even without verification notes.

Three new preset questions, still templated:

- Which came first? → temporal label + yearRange/date.
- How could influence have flowed? → influenceMechanism tags + mechanistic
  evidence + linkage label.
- How was this scored? → tier rubric text (`EVIDENCE_LABELS.tier`) + confidence %.

No free-text input on the pattern panel.

## Part 2 — site-wide /ask page

- `lib/ask-retriever.ts`: TypeScript port of `docs/rag/retriever.py` keyword
  scorer (hangul-aware tokenizer, matched-count tie-break) over
  `public/patterns-list.json` (already shipped to the client — no new payload),
  plus the two refusal guards from `ask.py` (causal-attribution regex, weak-
  retrieval threshold).
- `app/ask/page.tsx` + client: input box, templated answer rendered with the same
  answer blocks as the panel, link to the pattern page, top-5 citations with tier
  and score.
- Parity test: one vitest mirroring the 19 Python retrieval evals (same queries,
  same any-of expected IDs at rank 1) so the TS port cannot drift from the
  evaluated Python behaviour.

## Smart engine (2026-07-05, same session)

- `lib/ask-engine.ts`: hybrid retrieval (keyword + e5 semantic fused with RRF),
  intent detection (why/weak/sources/timeline/scored/mechanism, bilingual),
  family synthesis across sibling patterns. Keyword retrieval stays the refusal
  authority — no absolute cosine threshold (that fragility is the first lesson
  in docs/rag/retrieval-report.md). Semantic ranks only re-order accepted hits.
- `lib/ask-engine.test.ts`: intent, fusion, family, and refusal unit tests.

## Loading UX (2026-07-05, same session)

The one long unexplained wait is the ~30MB e5 model download on first semantic
query. `lib/semantic-search.ts` now exposes `onModelStatus`/`getModelStatus`
(idle/downloading/ready/unavailable + progress via transformers.js
progress_callback). `/ask` renders a progress bar with one-time-download
reassurance ("you can search now — keyword until this finishes, cached after").
Other list pages already skeleton via the `loading` flag; matrix/themes render
guarded or static content, so no skeleton was added there.

The earlier "hang" during development was a dev-server chunk 404/500 storm from
live editing (HMR thrash), not a real fetch failure — data fetches all returned
200. It does not occur in the static export.

## Out of scope

e5 vectors in the retriever; any server/Worker; LLM generation anywhere.
