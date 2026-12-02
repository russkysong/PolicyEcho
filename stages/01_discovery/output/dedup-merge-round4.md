# Round-4 dedup merge — 9 semantic-similarity duplicate clusters

Date: 2026-07-06
Continuation of rounds 1–3 (559 → 546 → 534). The recognition-rank-2 audit was blind to duplicates where **both** records rank-1 (no sibling collision to flag). Round 4 used `data/semantic-neighbors.json` (multilingual-e5 cosine similarity) to surface high-similarity pairs, then filtered against the **eval-protected id set** (`docs/rag/evalset.seed.jsonl` — 27 cases) so no merge breaks the 24/24 parity gate. 534 → 524.

## Method

1. Pairs with semantic similarity ≥ 0.95 (138 pairs ≥ 0.93).
2. Drop any pair where either id is an eval-expected record (eval-protected). A green eval means the expected record is already rank-1; removing a lower-ranked non-expected record cannot displace it — so the protected filter is sufficient to keep the gate green.
3. Keep only near-identical-topic, same-instrument pairs (drop distinct sub-instruments: MTCR export-control vs dual-use, ITU radio vs 5G/6G, FATF travel-rule vs rec-15, UNESCO SDG4 vs AI-education).
4. Defer borderline clusters needing curation judgment (ISSB 5-way IFRS-Foundation-vs-ISSB-board framings; Sendai multi-record; tax-001/oecd-beps/oecd-pillar-two Pillar-Two framings; eu-cbam tier/text + category tradeoff; un-digital-compact ai/digital-id mismatch).

## Clusters merged

| Keep | Delete | Route | Ported |
|---|---|---|---|
| `eu-critical-raw-materials-3` (B, richest korean) | `eu-critical-raw-1`, `eu-crma-korea-resources` | none; echo@keep | 0; +4 |
| `un-cybercrime-treaty-1` (B, richer) | `un-cybercrime-1` | none (phantom) | 0 |
| `unesco-ai-ethics-1` (conf 85, ID_MAP→`-001`) | `unesco-ai-ethics-2` | echo@`unesco-ai-ethics-001` | +3 |
| `unfccc-adaptation-1` (conf 88) | `unfccc-adaptation-3` | echo@keep | +4 |
| `fatf-virtual-assets-3` (B) | `fatf-virtual-assets-2` | echo@keep | +4 |
| `codex-gsfa-mfds-notice` (richer) | `codex-food-additives-1` | echo@keep | +3 |
| `wada-code-1` (has echo, conf 95) | `wada-doping-1` | none (no echo — pattern-field text) | 0 |
| `refugee-convention-1` (reverify, B, richest text) | `unhcr-refugee-1` | reverify@keep | +4 |
| `eu-ai-act-2` (B, conf 88) | `eu-ai-act-korea` | echo@keep | +4 |

Total: 26 unique concepts ported, 7 echoPattern objects deleted, 10 pattern records deleted. `wada-doping-1` was the sole D-tier removed (D: 12→11).

## Verification

- `npm run ci` — green; 524 pattern pages.
- `python3 docs/rag/rag_eval.py` — **24/24** (eval-protected filter held).
- `npx vitest run lib/ask-retriever.test.ts` — **21/21** (same evalset).
- Recognition: 507/524 rank-1 (96.8%), 524/524 top-5, 0 unreachable. The 17 not-rank-1 unchanged (deleted records were rank-1 themselves).
- Tier dist: A=17, B=259, C=237, D=11.

Count copy updated 534→524 (`app/ask/page.tsx`, `lib/ask-engine.ts`), 535→525 (`docs/rag/retrieval-report.md`).

## Reproduce

```
DRY_RUN=1 node scripts/_merge4-dedupe.mjs   # preview
node scripts/_merge4-dedupe.mjs             # apply
npx tsx scripts/_recognition-audit.mts      # health check
```

## Remaining (deferred, curation-judgment)

- ISSB/IFRS S1/S2 5-way cluster — distinct framings (standard-setter vs board vs Korea KSSB adoption) need a human call on which to collapse.
- Sendai multi-record — round-1 history across `disaster-sendai-1`/`undrr-sendai-1`/`sendai-drr-1`/`undrr-sendai-2` needs untangling before more merging.
- Pillar Two 3-way (`tax-001`/`oecd-beps-1`/`oecd-pillar-two-1`) — BEPS-2.0 framework vs GloBE rule vs Korea implementation framings.
- `eu-cbam-1`/`eu-cbam-2` — tier B vs C + esg/climate category tradeoff.
- `un-digital-compact-korea-1`/`un-digital-compact-3` — ai/digital-id category mismatch; round-2 already touched this family.
- The NGFS 3-way cluster (`climate-001`/`climate-002`/`ngfs-climate-risk-1`) — eval-protected, see `dedup-merge-round2.md`.

## Round-5 addendum (524 → 522)

Two defensible sub-merges from the deferred clusters above, chosen because neither causes a tier downgrade or major text loss (the rest of those clusters are genuine tier-vs-text tradeoffs left to curation):

| Keep | Delete | Route | Ported | Note |
|---|---|---|---|---|
| `oecd-beps-1` (tier A, ID_MAP→`oecd-beps-001`) | `tax-001` (thin reverify-only Pillar Two) | reverify→echo@`oecd-beps-001` | +3 | keeps the scarce tier-A mechanistic record; ports GloBE concepts |
| `issb-sustainability-1` (tier B, conf 90) | `ifrs-sustainability-1` (near-identical, both "global baseline" framing) | echo@keep | +3 | |

6 concepts ported, 1 echoPattern deleted (`ifrs-sustainability-1`), 2 pattern records deleted, 1 reverify entry removed (`tax-001`). `oecd-pillar-two-1` (richest Pillar-Two text, tier B) deliberately kept alongside the tier-A `oecd-beps-1` — merging them would either lose mechanistic evidence or the richest narrative. Verification: ci green (522 pages), rag_eval 24/24, vitest 21/21, recognition 505/522 rank-1 (96.7%), top-5 100%. Count copy 524→522 / 525→523. Script: `scripts/_merge5-dedupe.mjs`.