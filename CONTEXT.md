# PolicyEcho — Task Routing

Read this when entering the workspace. Product law: [`CONSTITUTION.md`](CONSTITUTION.md).
Operating rules: the local `AGENTS.md` (kept out of the public repo). Pick a task type, open the matching stage, then read that stage's `CONTEXT.md`.

## Pipeline

```
01_discovery  →  02_analysis  →  03_publication
 candidates       scored data      build + deploy
```

Each stage writes to `output/`. Edit any output before the next stage; the agent reads whatever is on disk.

## Task routing table

| Task | Stage | Also load |
|------|-------|-----------|
| Find new echo candidates | `stages/01_discovery/` | `docs/`, `lib/patterns.ts`, stage `references/` |
| Run methodologies on patterns | `stages/02_analysis/` | `lib/pattern-enrichment.ts`, prior `01_discovery/output/` |
| Build, audit, deploy | `stages/03_publication/` | `next.config.ts`, `02_analysis/output/`, stage `references/` |
| UI or feature work | (no stage) | `app/`, `components/`, `lib/`, `README.md` routes table |
| Quality research loop | `program.md` | `scripts/eval/autoresearch_eval.py` (do not edit). Skill: `karpathy-autoresearch`. Agent: `policyecho-autoresearch` |
| Onboarding | `_config/shared/setup/questionnaire.md` | `_config/shared/` |

## Shared resources (Layer 3)

| Resource | Location | Contains |
|----------|----------|----------|
| Project identity | `_config/shared/setup/questionnaire.md` | Audience, tone, design dials, quality gates |
| Pattern data | `lib/patterns.ts` | 572 curated patterns |
| Echo patterns | `app/lib/echoPatterns.ts` | UI-facing echo data |
| Enrichment | `lib/pattern-enrichment.ts` | 4 methodology scores |
| Research playbook | `docs/` | Verification and sourcing guidance |

## Current state

- Site live at `https://policyecho.pages.dev/`
- Do not deploy PolicyEcho to `https://www.russkysong.com/`; that is the personal portfolio site.
- 572 patterns with multi-method evidence scores (export: `data/patterns-export.json`)
- Homepage redesigned (bento layout, scroll-reveal, unified accent)

## Known gaps

1. No automated CI/CD — manual deploy
2. No image pipeline — OG is SVG-only
3. Pattern data still manual; no scraper pipeline
4. Methodology papers not yet surfaced in UI
