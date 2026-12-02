# Round-2 dedup merge — 12 true-duplicate clusters

Date: 2026-07-06
Continuation of `dedup-merge.md` (round 1: 559 → 546). Source: the recognition health audit (`scripts/_recognition-audit.mts`) surfaced 12 more near-duplicate sibling pairs where both records describe the same instrument/law and the thinner twin was being outranked at rank-2 by the keeper. 546 → 534.

## Cluster decisions

| Keep | Delete | Port route | Concepts ported |
|---|---|---|---|
| `oecd-ai-1` | `oecd-ai-principles-1` | none — del has no echoPattern (phantom) | 0 |
| `wco-safe-1` | `wco-safe-framework-1` | echo append @ `wco-safe-001` (ID_MAP target) | +3 |
| `outer-space-treaty-1` | `outer-space-treaty-2` | reverify append (keep already in reverify, conf=82 kept) | +3 |
| `wipo-copyright-1` | `wipo-copyright-2` | echo append @ `wipo-copyright-001` (ID_MAP target) | +4 |
| `mtcr-export-control-1` | `mtcr-export-control-2` | echo append @ own `mtcr-export-control-1` | +4 |
| `iais-insurance-ics-1` | `iais-icp-2` | reverify create (keep had no echo, conf=85 from del) | +4 |
| `uncitral-insolvency-1` | `uncitral-insolvency-2` | reverify append (keep in reverify, conf=82 kept) | +4 |
| `un-digital-compact-3` | `un-digital-compact-1` | none — del has no echoPattern (phantom) | 0 |
| `iaea-nuclear-safety-1` | `iaea-nuclear-safety-standards-1` | echo append @ own `iaea-nuclear-safety-1` | +3 |
| `who-pandemic-agreement-1` | `who-pandemic-agreement-korea` | echo append @ `who-pandemic-agreement-001` (ID_MAP target) | +3 |
| `imf-fiscal-transparency-2` | `imf-fiscal-transparency-korea` | echo append @ own `imf-fiscal-transparency-2` | +1 |
| `cat-opcat-torture-1` | `cat-torture-1` | reverify append (keep in reverify, conf=80 kept) | +3 |

Total: 32 unique concepts ported, 10 echoPattern objects deleted, 12 pattern records deleted, 1 new reverify entry (`iais-insurance-ics-1`).

## Why two port routes

`reverify-overrides.json` **overrides** `echoData.matched_concepts` entirely (`rv?.matchedConcepts ?? echoData?.matched_concepts` in `lib/pattern-enrichment.ts`), it does not merge. So the route depends on where the keep currently gets its echo:

- **echo append** — keep has an echoPattern (own id, or via `ID_MAP` → a `-001` record). Appending to that echoPattern adds concepts the keep already sees. Used for the 6 keeps with echo data.
- **reverify** — keep has no echoPattern and already relies on `reverify-overrides`. Appending there is the only safe route; creating a fresh reverify entry for a keep that currently borrows echo via `ID_MAP` would *override and lose* its current concepts. The 3 reverify keeps (`outer-space-treaty-1`, `uncitral-insolvency-1`, `cat-opcat-torture-1`) plus `iais-insurance-ics-1` (no echo at all) used this route.

The `ID_MAP` cases (`wco-safe-1`, `wipo-copyright-1`, `who-pandemic-agreement-1`) were the subtle ones: their echoPattern id is a `-001` record, not the keep id, so the port target is the mapped id.

## URL-fragment concepts dropped

`imf-fiscal-transparency-korea` carried 2 URL-fragment concept pairs (`https //www ↔ https //www`, `https //www imf ↔ https //www law`); the `isRealConcept` filter dropped them, leaving 1 real concept ported. `who-pandemic-agreement-korea` carried 1 URL fragment (`pandemic agreement ↔ https //www`), dropped, 3 real ported. Consistent with the round-1 URL-fragment cleanup.

## Verification

- `npm run ci` — green; build exports 534 pattern pages.
- `python3 docs/rag/rag_eval.py` — 24/24 retrieval, 13/13 family coverage.
- `npx vitest run lib/ask-retriever.test.ts` — 21/21 (TS↔Python retriever parity).
- Recognition audit: 517/534 rank-1 (96.8%), 534/534 top-5 self-hit, 0 unreachable. The 17 not-rank-1 are all legitimately-distinct sub-instruments (e.g. `basel3-lcr-fss-guidance` vs `basel-banking-1`, `esg-finance-1` vs `esg-1`) — parent-topic collisions, not duplicates. No new duplicate siblings introduced.

Count copy updated 546→534 (`app/ask/page.tsx`, `lib/ask-engine.ts`) and 547→535 (`docs/rag/retrieval-report.md`).

## Reproduce

```
DRY_RUN=1 node scripts/_merge2-dedupe.mjs   # preview
node scripts/_merge2-dedupe.mjs             # apply
npx tsx scripts/_recognition-audit.mts      # health check
```

`scripts/_merge2-extract.mts` extracted the 12 deletes' echo data to `scripts/_merge2-port-data.json` beforehand. Both scripts are kept as the runnable record of this merge.

## NGFS 3-way cluster — NOT merged (eval-protected)

A rank-2 re-check after round 2 surfaced a 3-way NGFS duplicate cluster: `ngfs-climate-risk-1` (cs=7, the round-1 survivor) plus legacy `climate-001` (thin, reverify conf=38) and `climate-002` (cs=2) — all NGFS central-bank climate stress testing, missed by round-1's topic-signature clustering because of the `-001/-002` id naming. A round-3 merge was attempted (keep `ngfs-climate-risk-1`, delete the other two, port `climate-002`'s 2 concepts) and applied, but it **regressed the protected parity suite**: `pe_014_climate_stress` (`docs/rag/rag_eval.py` + `lib/ask-retriever.test.ts`) expects `climate-002`/`climate-001` at rank 1 for the "NGFS climate stress testing linked to Bank of Korea" query. With both deleted, `fsb-climate-risk-1` outranks the keeper (`ngfs-climate-risk-1` drops to rank 2) — the deleted records were carrying the retrieval signal. The 24/24 gate is a hard constraint, and fixing it would require touching the parity-ported retriever (`lib/ask-retriever.ts` ↔ `docs/rag/retriever.py`) — out of scope and risky. **Reverted.** The round-3 script was removed. This cluster is left as-is; do not re-attempt without updating the `pe_014_climate_stress` fixture and confirming the keeper ranks 1.