# Pattern duplicate & data-quality audit

Date: 2026-07-06
Source: `public/patterns-list.json` (559 patterns), audited via per-pattern self-retrieval and topic-signature clustering.

## Recognition health (no action needed)

- 559/559 patterns retrievable in the top-5 by their own `topic`/`echoTitle`.
- 539/559 (96.4%) rank-1 by their own name.
- Zero unreachable patterns.
- Non-rank-1 cases are all near-duplicate siblings (below), not recognition failures.

## Resolved before this report: URL-fragment concepts (was 62 records)

Upstream concept extraction leaked URL fragments into `matchedConcepts` (e.g. `https //www ↔ https //www`). Fixed in `lib/pattern-enrichment.ts` with an `isRealConcept` filter that drops any concept containing `http`/`www`/`//`. After `npm run export-patterns`, 0 records carry URL-fragment concepts. Evals re-run clean (Python 19/19, TS 49/49).

## Open curation: near-duplicate clusters (13 clusters, 26 patterns)

> **Resolved 2026-07-06** — all 13 clusters merged (559 → 546). See `dedup-merge.md` for the keep/delete decisions, ported concepts, and verification. The category mismatches below were also resolved as a side effect (e.g. GDPR→PIPA now lives under `digital-id` via the kept `eu-gdpr-2`).
>
> **Round 2, 2026-07-06** — the recognition health audit surfaced 12 more true-duplicate sibling pairs (each a thinner twin outranked at rank-2 by its keeper). All 12 merged (546 → 534). See `dedup-merge-round2.md`. Post-merge recognition: 517/534 rank-1 (96.8%), 534/534 top-5, 0 unreachable; the 17 remaining not-rank-1 are legitimately-distinct sub-instruments, not duplicates.

Two kinds. Recommendations are for the discovery stage to action — pattern data is the source of truth in `lib/patterns.ts`; do not edit from the build side.

### Type A — "Korea-variant" thin restatements (9 clusters)

A detailed global-standard record paired with a thin one-line "Korea implementation" variant of the **same** standard → **same** Korean law. The thin variant adds little and is where the (now-fixed) garbage concepts concentrated. Recommend: **merge into the detailed sibling** (port any unique concepts up, delete the thin record) or **differentiate** by scoping each to a distinct sub-instrument.

| Keep (detailed) | Merge candidate (thin) | Shared Korean law |
|---|---|---|
| `icao-corsia-1` (C) | `icao-corsia-2` (B, 1-line) | 항공안전법 |
| `oecd-beps-1` (A) | `oecd-beps-pillar2-korea` (B, 1-line) | 국제조세조정법 |
| `fsb-crypto-1` (B) | `fsb-crypto-korea-1` (C) | 가상자산이용자보호법 |
| `imf-fsap-1` (C) | `imf-fsap-2` (B, 1-line) | FSAP |
| `ngfs-climate-risk-1` (C) | `ngfs-scenarios-2` (B, 1-line) | NGFS stress testing |
| `eu-cbam-1` (C) | `eu-cbam-korea` (B) | 탄소중립기본법 |
| `iais-ics-korea-1` (C) | `iais-ics-2` (B, 1-line) | 보험업법 |
| `basel-ewaste-1` (B) | `basel-waste-me-notice` (B) | 전기전자제품자원순환법 |
| `water-who-1` (C) | `who-water-quality-me-notice` (B) | 먹는물수질기준 |

### Type B — True duplicates, both substantial (4 clusters) — strongest merge candidates

| Record A | Record B | Shared topic / law | Note |
|---|---|---|---|
| `gdpr-pipa-1` (other) | `eu-gdpr-2` (digital-id) | GDPR → PIPA, 개인정보 보호법 | **category mismatch**; -2 has richer concepts (portability/DPIA) |
| `disaster-sendai-1` (climate) | `undrr-sendai-1` (climate) | Sendai → 재난안전법 | both detailed |
| `basel-hazardous-waste-1` (environment) | `basel-transboundary-waste-1` (climate) | Basel → 폐기물법 | **category mismatch** |
| `un-digital-compact-3` (digital-id) | `global-digital-compact-korea` (ai) | UN Digital Compact → Digital Bill of Rights | **category mismatch** |

## Open curation: category-label mismatches (5 clusters)

Same topic filed under different `echoCategory`. Breaks family-synthesis grouping (siblings grouped by `echoCategory` miss the cross-category twin). Pick one category per topic:

- `gdpr-pipa-1` (other) vs `eu-gdpr-2` (digital-id)
- `basel-hazardous-waste-1` (environment) vs `basel-transboundary-waste-1` (climate)
- `basel-ewaste-1` (climate) vs `basel-waste-me-notice` (environment)
- `iais-ics-korea-1` (other) vs `iais-ics-2` (finance)
- `un-digital-compact-3` (digital-id) vs `global-digital-compact-korea` (ai)

## Open curation: source-URL spot checks

- `icao-corsia-1` `globalSource` is an EUR-LEX URL (EU Reg 2018/841), not an ICAO CORSIA source. Verify against ICAO.
- `imf-fsap-1` `globalSource` is `imf.org/en/Topics/fintech`, a topic page, not the FSAP page. Verify.

## Reproduce

```
# recognition health + coverage (one-off, tsx):
#   for each pattern, retrieve by topic/echoTitle, check top-5 self-hit
# clustering: group by normalized topic signature (first 5 significant tokens)
#   docs in this file list the 13 clusters
```