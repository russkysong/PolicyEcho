# Round-6 dedup merge — 10 more semantic-similarity duplicate clusters

Date: 2026-07-06
Continuation of rounds 1–5 (559 → 546 → 534 → 524 → 522). Round 4 deferred several
0.90–0.95 pairs as "distinct sub-instruments"; a closer read shows most are the same
instrument+law with different framings (rich-narrative vs agency-linkage). Round 6
re-sweeps that band and merges the clear true-duplicates, holding the eval-protected
filter. 522 → 508.

## Method

1. Re-examined 0.90–0.95 semantic-similarity pairs the round-4 audit had dropped as
   "distinct sub-instruments."
2. Kept only near-identical-topic, same-instrument pairs (same echo: one international
   instrument → one Korean law family). Dropped Act-vs-enforcement-decree pairs where
   the Korean target is genuinely a different instrument.
3. Eval-protected filter (`docs/rag/evalset.seed.jsonl` — 27 cases) applied — none of
   the keep/del ids is protected.
4. Keep-higher-tier rule: the record with agency-URL linkage (tier B, or tier A) is the
   scarcer verification signal and is kept; the tier-C-rich-narrative duplicate is
   deleted and its `matched_concepts` are ported to the keeper. Narrative text is
   regenerable from sources; agency-URL linkage and tier-A mechanistic citations are
   curated evidence that is not. Concept counts rise; tiers do not change (porting
   concepts never touches the keeper's scorecard).

## Clusters merged (14 deletions)

| Keep | Delete | Route | Ported |
|---|---|---|---|
| `eu-data-act-korea` (B) | `eu-data-act-korea-1`, `eu-data-act-1` (rv-only) | echo@keep | +4, +2 |
| `eu-ai-act-2` (B, round-4 keep) | `eu-ai-act-korea-1` | echo@keep | +4 |
| `imo-autonomous-ships-3` (B) | `imo-mass-korea-1` | echo@keep | +4 |
| `eu-dsa-2` (B, conf 80) | `eu-dsa-korea-platform` | echo@keep | +3 |
| `itu-5g-1` (cs=4, conf 88) | `itu-radio-1`, `telecom-6g-1` | echo@keep (concepts from `-001` echoPatterns) | +3, +2 |
| `oecd-dac-oda-korea` (own echo) | `oecd-dac-oda-1` (rv-only) | echo@keep | +3 |
| `codex-food-1` (ID_MAP→`codex-food-001`) | `codex-food-safety-1` | echo@`codex-food-001` | +3 |
| `issb-sustainability-1` (B, conf 90, round-5 keep) | `issb-korea-disclosure-1`, `issb-esg-disclosure-3`, `issb-esg-korea` | echo@keep | +4, +4, +4 |
| `eu-cbam-2` (B, [climate]) | `eu-cbam-1` | echo@keep | +4 |
| `un-digital-compact-3` (B, round-2 keep) | `un-digital-compact-korea-1` | echo@keep | +4 |

Total: **48 unique concepts ported**, 12 echoPattern objects deleted (10 dels' own +
2 orphaned `-001` echoPatterns whose sole consumer was the deleted record:
`itu-radio-001`, `telecom-6g-001`), 14 pattern records deleted, 2 reverify entries
removed (`eu-data-act-1`, `oecd-dac-oda-1`).

Notes:
- The two ID_MAP/topic-match cases (`itu-radio-1`, `telecom-6g-1`) had no own
  echoPattern — their concepts lived in `-001` echoPatterns reached via topic-match.
  Concepts were ported from the `-001` ids, then the orphaned `-001` echoPatterns were
  deleted (verified sole-consumer first).
- `esg-mandate-1` (eval-protected) sits in the ISSB family and was left untouched.
- Category fixes incidental to the merge: `eu-cbam-1` [esg] and
  `un-digital-compact-korea-1` [ai] / `telecom-6g-1` [digital-id] miscategories are
  eliminated by deleting those records (their keepers carry [climate] / [digital-id] /
  [other] respectively).

## Deferred (kept both — genuine curation tradeoff)

- `oecd-crs-1` (tier A, ID_MAP→`oecd-crs-001`) vs `oecd-crs-aeoi-1` (tier B, reverify-only,
  richest finance narrative 762/527). Tier-A-vs-rich-text tradeoff, same shape as the
  Pillar-Two cluster (`oecd-beps-1` / `oecd-pillar-two-1`) kept in round 5. Leaving both.
- `unfccc-ndc-1` (tier C, the Act, ID_MAP→`unfccc-ndc-001`) vs
  `unfccc-ndc-enforcement-decree` (tier B, the Act's enforcement decree, own echo).
  Act-vs-enforcement-decree is a distinct Korean instrument; same call as the
  `eu-reach` regulation-vs-decree pair. Leaving both.

## Verification

- `npm run ci` — green; 508 pattern pages.
- `python3 docs/rag/rag_eval.py` — **24/24**; family coverage 13/13 (eval-protected filter held).
- `npx vitest run lib/ask-retriever.test.ts` — **21/21**.
- Recognition: **492/508 rank-1 (96.9%)**, top-5 508/508 (100%), 0 unreachable. 16
  not-rank-1 (was 17 — one fewer; no new regressions; deleted records were rank-1
  themselves, so no non-eval query lost its answer).
- Tier dist (measured post-merge): A=17, B=253, C=227, D=11 (total 508). No tier
  downgrades on keepers (concept-porting never touches the keeper's scorecard); all
  tier changes are from the 14 deleted records' own tiers.

Count copy updated 522→508 (`app/ask/page.tsx`, `lib/ask-engine.ts`), 523→509
(`docs/rag/retrieval-report.md`).

## Reproduce

```
DRY_RUN=1 node scripts/_merge6-dedupe.mjs   # preview
node scripts/_merge6-dedupe.mjs             # apply
npm run build && python3 docs/rag/rag_eval.py && npx vitest run lib/ask-retriever.test.ts
npx tsx scripts/_recognition-audit.mts      # health check
```