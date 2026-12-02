# Round-7 orphan cleanup — duplicate-id fix + 35 dead echoPatterns

Date: 2026-07-07
Pattern corpus unchanged (508). EchoPattern objects 456 → 420 (-36). This round
cleans up leftovers the earlier dedup rounds left behind in `app/lib/echoPatterns.ts`
and fixes one latent duplicate-id bug.

## A. Duplicate echoPattern id `oecd-ai-001` (latent bug fix)

Two echoPattern objects shared `id: "oecd-ai-001"`:
- obj#0 (live, first array match): slug `oecd-ai-principles`, cs=2, conf=86 — the
  echoPattern `oecd-ai-1` resolves to via ID_MAP.
- obj#1 (dead, second match): slug `oecd-ai-principles-korea-ai-framework-act`,
  cs=3, conf=83 — consumed by no pattern (its consuming pattern was deleted in an
  earlier round, leaving this orphan behind, and its id collides with obj#0).

`findEchoPattern` returns the first array match, so obj#0 was live and obj#1 was
dead — but a future array reorder would silently swap which object `oecd-ai-1`
gets (changing its concepts from obj#0's 2 to obj#1's 3). Latent correctness bug.

Fix: port obj#1's 3 distinct concepts (`OECD AI Principles`, `high-impact AI
threshold`, `AI safety institute`) to obj#0, then delete obj#1. `oecd-ai-1`:
matched_concepts 2 → 5; echo id and tier C unchanged. obj#1's slug actually matches
`oecd-ai-1`'s topic better than obj#0's, so these concepts are on-topic enrichment
(not inflation — they are curated concepts for the same instrument that got
orphaned), and the keeper's conf/tier are untouched (concept-porting never touches
the scorecard).

## B. 35 unique-id orphan echoPatterns (dead-data removal)

A full sweep found 35 echoPatterns that no live pattern resolves to (via direct id,
ID_MAP, or topic-match). These are leftover `-001` echoes whose consuming patterns
were deleted in rounds 1–3 but whose echoPattern objects were never removed (round 6
caught 2 such — `itu-radio-001`, `telecom-6g-001`; this completes the sweep).

Provably safe: an orphan is never any pattern's first topic-match (else it would be
consumed and not an orphan), and deleting a non-first-match `echoLookup` entry cannot
change any pattern's resolution. Verified empirically with a before/after
echo-resolution diff: of 508 patterns, exactly 1 changed (`oecd-ai-1`, enriched in A)
and the other 507 were byte-identical (same echo id, same concept count, same tier).

Deleted: `tcfd-001`, `recommender-001`, `unesco-ai-001`, `digital-vat-001`,
`tnfd-001`, `dpi-002`, `ilo-supply-001`, `smart-city-002`, `dfft-002`,
`ai-copyright-001`, `bcbs-001`, `cbam-002`, `digital-compact-001`,
`algorithm-bias-001`, `gpai-001`, `green-deal-001`, `ilo-labor-001`,
`data-privacy-002`, `just-transition-001`, `ungp-001`, `fit-for-55-001`,
`montreal-ai-001`, `data-transfer-001`, `just-energy-001`, `csddd-002`,
`oecd-ai-work-001`, `critical-minerals-001`, `digital-id-interop-001`,
`ai-safety-001`, `ai-seoul-001`, `crma-001`, `bletchley-001`,
`oecd-due-diligence-001`, `ai-safety-institutes-001`, `disaster-sendai-001`.

Concepts in these orphans were not ported: their consuming patterns are gone, so
there is no live target to port to (porting to a topic-adjacent live pattern would be
inflation). The concepts were already dead (serving no pattern).

## Not done (investigated, rejected)

- Investigated whether any live pattern is getting a *weak* echo while a richer
  orphan exists for its *exact* topic (would be genuine enrichment via wiring). A
  loose-keyword scan produced only false positives (e.g. `digital-vat-001` matched
  `digital-id-2` on the keyword "digital" — digital services VAT ≠ mobile digital
  identity). No exact-topic orphan→live wiring was found. The 5 orphan/live pairs
  that share a name stem (`cbam-002`/`cbam-1`, `ungp-001`/`ungp-bhr-1`, etc.) resolve
  the live pattern to its *own* echo, not the orphan — the stem match is a naming
  coincidence, not broken wiring.
- The cs=0 records (`imo-ghg-shipping-1`, `nuclear-oscillation-1`, `esg-002`,
  `iea-public-engagement-1`, `iea-spatial-planning-1`, `iea-energy-efficiency-1`,
  and protected `un-plastics-1`/`matrix-1`/`esg-finance-1`/`iea-energy-regulator-1`)
  are the inflation-trap: adding concepts to them is off-limits without curated
  sources.

## Verification

- Before/after echo-resolution diff: 1/508 changed (`oecd-ai-1` cs 2→5); 507 identical.
- `npm run ci` — green; 508 pattern pages.
- `python3 docs/rag/rag_eval.py` — **24/24**; family coverage 13/13.
- `npx vitest run lib/ask-retriever.test.ts` — **21/21**.
- Recognition: 492/508 rank-1 (96.9%), top-5 100%, 0 unreachable (unchanged from round 6).
- No count-copy change (pattern count still 508; echoPattern count is not surfaced).

## Reproduce

```
npx tsx -e "<snapshot echo resolution to /tmp/before.txt>"   # see script header
DRY_RUN=1 node scripts/_merge7-orphans.mjs                   # preview
node scripts/_merge7-orphans.mjs                             # apply
npm run build && python3 docs/rag/rag_eval.py && npx vitest run lib/ask-retriever.test.ts
npx tsx scripts/_recognition-audit.mts                      # health check
```