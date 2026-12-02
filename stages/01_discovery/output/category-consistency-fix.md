# echoCategory consistency fix — 3 clusters

Date: 2026-07-06
Source: `stages/01_discovery/output/duplicate-audit.md` → "category-label mismatches (5 clusters)".
Applied to: `app/lib/echoPatterns.ts` (5 records, 3 clusters).

## Rule

When two records share the same global origin + Korean law, they must share the
same `echoCategory`, or family-synthesis grouping splits twins across buckets
and the cross-category sibling is missed. The category should match the topic's
natural treaty domain, not whichever record happened to get a manual label.

## Applied (clear-cut)

| Record | was | now | why |
|---|---|---|---|
| `basel-transboundary-waste-1` | climate | **environment** | Basel Convention = hazardous-waste treaty |
| `basel-ewaste-1` | climate | **environment** | Basel e-waste technical guidelines |
| `basel-waste-me-notice` | other | **environment** | same Basel e-waste topic, ME notice |
| `iais-ics-korea-1` | other | **finance** | IAIS insurance capital standard |
| `global-digital-compact-korea` | other | **digital-id** | UN Global Digital Compact (sibling `un-digital-compact-3` is digital-id) |

After this, the 3 clusters are consistent (the 4th Basel twin,
`basel-hazardous-waste-1`, was already `environment` via `inferCategory`).

## NOT applied (needs a human call)

| Cluster | Conflict | Question |
|---|---|---|
| `gdpr-pipa-1` (other, via inferCategory) vs `eu-gdpr-2` (digital-id) | GDPR → PIPA is personal-data protection, not digital identity | Is GDPR/PIPA `digital-id`, `rights` (privacy), or `other`? `inferCategory` has no `privacy` bucket, so `gdpr-pipa-1` falls to `other`. Picking a home for GDPR/PIPA is a taxonomy call, not a consistency fix. |

## Verification

- `npm run ci` green after the 5 edits (no tier recalculation, no retrieval parity impact — `echoCategory` drives family-synthesis grouping only).
- Records not present in `echoPatterns` (e.g. `basel-hazardous-waste-1`, `gdpr-pipa-1`) inherit category from `inferCategory` in `lib/pattern-enrichment.ts`; no edit needed there for the Basel cluster.