# Category consistency fix — environmental conventions miscategorized as climate

Date: 2026-07-06
Follows round-1's 5 category fixes. A category-vs-topic-domain audit flagged 19 environmental conventions whose own echoPattern carried `category: "climate"` instead of `category: "environment"`. These are environmental treaties (wetlands, hazardous/plastic waste, persistent pollutants, mercury, marine pollution, high-seas biodiversity), not climate records. The miscategorization broke family-synthesis grouping (siblings grouped by `echoCategory` missed the cross-category twin).

## Records fixed (climate → environment)

- Ramsar wetlands: `ramsar-inventory-2`, `ramsar-restoration-2`, `ramsar-regional-center-2`, `ramsar-urban-wetlands-2`
- Basel waste: `basel-waste-management-1`, `basel-plastic-waste-1`
- Stockholm POPs: `stockholm-pops-management-1`, `stockholm-pfas-1`
- Rotterdam PIC: `rotterdam-pic-1`
- Minamata mercury: `minamata-mercury-products-1`
- IMO marine: `imo-ballast-water-1`, `imo-polar-code-2`, `imo-marpol-1`, `imo-anti-fouling-1`
- BBNJ high seas: `bbnj-marine-genetic-2`, `bbnj-mpa-2`, `bbnj-eia-2`
- UNCLOS marine environment: `unclos-marine-env-1`
- SAICM chemicals: `saicm-chemicals-1`

Each had its own echoPattern with `category: "climate"`; the replacement was scoped to each record's object span (string-aware brace matching) so legit climate records were untouched. 19/19 changed.

## Deferred (ambiguous dual-domain — curation judgment)

Left as-is because the category is genuinely defensible on more than one axis:
- IAEA nuclear records (`iaea-nuclear-safety-1`, `iaea-fusion-1`, `iaea-energy-1`) — nuclear is both security (non-proliferation) and climate (low-carbon energy).
- ILO asbestos / OSH — labor vs environment.
- ESG / NGFS / CBAM / EU battery — esg vs climate (both defensible; these are disclosure/finance-taxonomy framings of climate policy).
- `digital-id-2` finance (reverify-only, category inherited via topic-match — not a localized echoPattern field fix).
- Several `-2`/`-3` records whose category is inferred or topic-match-borrowed rather than a localized field.

## Verification

- `npm run ci` — green (522 pattern pages; corpus unchanged, categories relabeled).
- `python3 docs/rag/rag_eval.py` — 24/24; family coverage 13/13 (climate still seeded, environment +19).
- `npx vitest run lib/ask-retriever.test.ts` — 21/21.
- Category dist: environment 23→42, climate 83→64.

## Reproduce

```
DRY_RUN=1 node scripts/_category-fix.mjs   # preview
node scripts/_category-fix.mjs             # apply
```