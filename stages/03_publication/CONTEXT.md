# 03-publication — Build and deploy

Build the static site, verify pages, record deploy URL and quality audit.

## Inputs

| Source | File/Location | Section/Scope | Why |
|--------|--------------|---------------|-----|
| Analysis output | `../02_analysis/output/enriched_patterns.json` | Full file | Latest scores |
| Next config | `references/next_config.md` | Full file | Export settings |
| Design tokens | `references/design_system_tokens.md` | Full file | Visual system |
| SEO rules | `references/seo_requirements.md` | Full file | Meta, OG, sitemap |
| App source | `../../app/`, `../../components/`, `../../lib/` | As needed | Implementation |

## Process

1. Run `npm run ci:audit` (or `npm run ci` then `npm run stamp-quality-audit`).
2. Capture build log to `output/build_log.txt` (auto via stamp script).
3. Run quality checks (Lighthouse, accessibility, contrast) per `_config` quality gates.
4. Record results in `output/quality_audit.md` (auto via stamp script after CI).
5. After manual deploy, write live URL to `output/deploy_url.txt`.
6. Weekly: GitHub Action runs `verify-sources`; archive backfill runs on a separate weekly workflow (committed map — not during `next build`).
7. If publication review surfaces new high-diffusion patterns, flag for `01_discovery/`.

## Outputs

| Artifact | Location | Format |
|----------|----------|--------|
| Build log | `output/build_log.txt` | Text trace |
| Deploy URL | `output/deploy_url.txt` | Single URL line |
| Quality audit | `output/quality_audit.md` | Pass/fail checklist |

## Handoff

New high-signal patterns discovered during QA cycle back to `stages/01_discovery/`.
