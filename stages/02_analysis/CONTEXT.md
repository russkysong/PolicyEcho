# 02-analysis — Methodology scoring

Run the four academic methodologies on every pattern. Pre-compute scores for the static build.

## Inputs

| Source | File/Location | Section/Scope | Why |
|--------|--------------|---------------|-----|
| Discovery output | `../01_discovery/output/draft_patterns.json` | Full file | New candidates |
| Current enrichment | `../../lib/pattern-enrichment.ts` | Full file | Existing scores |
| Concept suggester | `references/concept_suggester.md` | Full file | Method 1 |
| Diffusion scorer | `references/diffusion_scorer.md` | Full file | Method 2 |
| Gravity model | `references/gravity_model.md` | Full file | Method 3 |
| Dyadic diffusion | `references/dyadic_diffusion.md` | Full file | Method 4 |

## Process

1. Load draft patterns from stage 01 output (or user-provided subset).
2. Apply all four methodologies to each pattern.
3. Flag anomalies and top diffusion pairs in prose notes.
4. Assign categories: finance, ai, esg, climate, digital-id, immigration, tax, trade, other.
5. Write `output/enriched_patterns.json`, `output/methodology_insights.md`, `output/category_assignment.json`.
6. Merge approved rows into `lib/pattern-enrichment.ts` when implementation stage follows.

## Outputs

| Artifact | Location | Format |
|----------|----------|--------|
| Enriched patterns | `output/enriched_patterns.json` | Full scored dataset |
| Insights | `output/methodology_insights.md` | Anomalies and outliers |
| Categories | `output/category_assignment.json` | Category map |

## Handoff

Enriched data feeds `stages/03_publication/` and the Next.js build (`lib/pattern-enrichment.ts`).
