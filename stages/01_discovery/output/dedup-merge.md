# Deduplication merge — 13 clusters, 559 → 546 patterns

Date: 2026-07-06
Resolves: `stages/01_discovery/output/duplicate-audit.md` → "Open curation: near-duplicate clusters (13 clusters, 26 patterns)".
Applied to: `lib/patterns.ts` (-13 records), `app/lib/echoPatterns.ts` (-11 echoPatterns), `data/reverify-overrides.json` (+3 entries, +1 append).

## Method

For each cluster, the record with the richer base text is kept; the thin/duplicate twin is deleted. Before deletion, the twin's unique **real** `matched_concepts` (URL-fragment garbage filtered, same `isRealConcept` rule as `lib/pattern-enrichment.ts`) are ported to the kept record so no concept pair is lost. Kept records that already had an echo layer received concepts in their `matched_concepts` array; kept records with no echo layer (`icao-corsia-1`, `oecd-beps-1`, `water-who-1`, `basel-hazardous-waste-1`) received concepts via `reverify-overrides.json` (the existing mechanism for no-echo patterns).

30 real concepts ported in total. URL-fragment garbage (`https //www ↔ …`) in the deleted records was dropped, not ported.

## Clusters merged

| Keep | Delete | Concepts ported | Via |
|---|---|---|---|
| `icao-corsia-1` | `icao-corsia-2` | 4 | reverify-overrides |
| `oecd-beps-1` | `oecd-beps-pillar2-korea` | 3 | reverify-overrides |
| `fsb-crypto-1` | `fsb-crypto-korea-1` | 4 | echoPattern |
| `imf-fsap-1` | `imf-fsap-2` | 3 | echoPattern |
| `ngfs-climate-risk-1` | `ngfs-scenarios-2` | 3 | echoPattern |
| `eu-cbam-1` | `eu-cbam-korea` | 0 (del concepts were URL-fragment garbage) | — |
| `iais-ics-korea-1` | `iais-ics-2` | 3 | echoPattern |
| `basel-ewaste-1` | `basel-waste-me-notice` | 1 | echoPattern |
| `water-who-1` | `who-water-quality-me-notice` | 4 | reverify-overrides |
| `eu-gdpr-2` | `gdpr-pipa-1` | 0 (del had no echo layer / no concepts) | — |
| `undrr-sendai-1` | `disaster-sendai-1` | 0 (del had no echo layer / no concepts) | — |
| `basel-hazardous-waste-1` | `basel-transboundary-waste-1` | 4 | reverify-overrides (append) |
| `un-digital-compact-3` | `global-digital-compact-korea` | 1 | echoPattern |

The `gdpr-pipa-1` / `eu-gdpr-2` cluster also resolves the open category question: `eu-gdpr-2` (digital-id) is kept; `gdpr-pipa-1` (other) is deleted, so the GDPR→PIPA topic now lives under `digital-id`.

## Verification

- `npx tsc --noEmit` clean (brace-matched deletions did not corrupt either file).
- `npm run ci`: 12 files / 91 tests pass, lint clean, build OK (546 pattern pages generated).
- `python3 docs/rag/rag_eval.py`: 24/24 retrieval + refusal gate; family coverage 13/13 (auto-regenerated corpus drops the deleted records).
- `public/patterns-list.json` rebuilt: 546 records, all 13 delete-candidate ids gone, ported concepts present on kept records (e.g. `icao-corsia-1` 0→4, `basel-hazardous-waste-1` 3→7, `fsb-crypto-1` 3→7).
- No eval seed referenced a delete-candidate (gate was safe to merge).
- No incoming cross-links: the only references to the deleted ids were in the auto-regenerated `docs/rag/corpus.jsonl` (gitignored).

## Count copy updated

`559` → `546` in: `app/ask/page.tsx` (en + ko user-facing copy), `lib/ask-engine.ts` + `lib/pattern-enrichment.ts` (comments), `docs/rag/retrieval-report.md` (record count 560 → 547).