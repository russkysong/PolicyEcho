# Phase 4 — Research Hygiene Baseline

**Date:** 2026-06-19  
**Scope:** Initial completion pass (recurring cadence starts from this baseline)

## Weekly — verify-sources

| Run | URLs | OK | 403 | 404/5xx | Exit |
|-----|------|-----|-----|---------|------|
| 2026-06-19 (final) | 187 | 181 | 0 | 0 | 0 |

All WAF/403 exceptions resolved via `legalinstruments.oecd.org`, UPR Info, EUR-Lex, IMF AML/CFT hub, Wayback (IEA), and treaty/PDF anchors. See `stages/01_discovery/output/source_verification_checklist.md` § URL hygiene pass.

## Per batch — archives

- `npm run backfill-archives` run with build: **198 URLs tracked**, snapshots updated for new OECD/legalinstruments and WHO/FCTC paths.
- Placeholder embeddings only (`sentence_transformers` not installed); UI uses vocabulary-overlap fallback.

## Monthly — Tier 1 scan (baseline note)

No new net-new patterns flagged this pass. Corpus at **111 patterns**, all `sourceVerified: true`. Next Tier 1 scan target: Kelly network gaps (ILO C190 ratification status, IMDRF updates, EU OJ 2025–2026 acts).

## Quarterly — confidence review

- `sourceVerified: false` count: **0**
- Lowest-confidence merged row: `brazil-kr-info-offence-1` (comparative mapping, echo confidence 65)
- Non-ratification flag: `ilo-c190-1` (partial domestic alignment)

## CI / deploy

- `npm run ci`: **PASS** (2026-06-19)
- Production: https://policyecho.pages.dev/
- Deploy preview (URL-hygiene build): https://7f9503b0.policyecho.pages.dev/

## Recurring schedule (from plan)

| Cadence | Next action |
|---------|-------------|
| Weekly | Re-run `npm run verify-sources` |
| Monthly | Playbook Tier 1 scan → candidate list in `stages/01_discovery/output/` |
| Per batch | `backfill-archives` after URL changes |
| Quarterly | Review tier C/D patterns for upgrade paths |
