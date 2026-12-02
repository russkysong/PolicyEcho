# Methodology Insights — Phase 3 Merge (2026-06-19)

**Scope:** Seven patterns merged from Stage 01 discovery into `lib/patterns.ts` (104 → 111).

## Category assignment

| ID | Category | Confidence | Notes |
|----|----------|------------|-------|
| `eu-cra-1` | ai | 80 | Product-security extraterritoriality; distinct from `cybersecurity-1` |
| `eu-nzia-1` | climate | 80 | Overlaps battery domain with `eu-critical-raw-1`; different mechanism (industrial policy vs materials) |
| `eu-ai-office-1` | ai | 85 | Institutional layer distinct from `ai-1` content rules |
| `unesco-ai-ethics-1` | ai | 85 | Soft-law → hard-law path; distinct from UNESCO heritage/SDG4 rows |
| `ilo-c190-1` | other | 78 | **Non-ratification** — tier capped; domestic partial alignment only |
| `brazil-kr-info-offence-1` | ai | 65 | **Comparative only** — not standard echo; discourse keywords search-only |
| `eu-ai-liability-1` | ai | 78 | EU side pending; Korean product-liability baseline exists |

## Outliers and anomalies

1. **`brazil-kr-info-offence-1`** — Lowest confidence in batch by design. Mechanism is `comparative mapping`, not treaty or regulatory emulation. Do not dyad-link to tier-A clusters without primary linkage evidence beyond statute comparison.

2. **AI cluster density** — Four of seven new rows are `ai` category. Expect high semantic diffusion scores among `eu-ai-office-1`, `unesco-ai-ethics-1`, `ai-1`, `oecd-ai-principles-1`. Review dyadic pairs for redundancy in UI, not for deletion.

3. **`ilo-c190-1`** — Treaty pressure without ratification. UI copy must state non-ratification explicitly (echo `notes` field set).

4. **`eu-ai-liability-1`** — Pending EU legislation. Confidence should not rise until directive adoption + Korean amendment citing it.

## Top diffusion pairs (expected)

- `eu-ai-office-1` ↔ `oecd-ai-principles-1` (institutional vs soft-law AI governance)
- `eu-cra-1` ↔ `cybersecurity-1` (product security vs incident-driven NATO framing)
- `brazil-kr-info-offence-1` ↔ `fake-news-1` (comparative vs DSA-aligned row)

## Handoff to Stage 03

Run `npm run ci` before deploy. Re-run `npm run verify-sources` — new URLs include EUR-Lex, law.go.kr, ILO hub, Câmara bill page.
