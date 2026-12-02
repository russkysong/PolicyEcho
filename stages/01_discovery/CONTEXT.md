# 01-discovery — Pattern discovery

Identify new global-to-Korean echo candidates. Map agendas from the Kelly 10-network matrix to Korean legislative activity.

## Inputs

| Source | File/Location | Section/Scope | Why |
|--------|--------------|---------------|-----|
| Task routing | `../../CONTEXT.md` | Task routing table | Pick references |
| Existing patterns | `../../lib/patterns.ts` | Full file | Avoid duplicates |
| Kelly matrix | `references/kelly_matrix.pdf` | Full file | Taxonomy |
| Global feeds | `references/global_agenda_sources.md` | Full file | Source list |
| Korean news | `references/korean_news_rss.opml` | Full file | Monitoring feeds |
| Prior pass | `references/previous_session_output.md` | Full file | Continuity |
| Research playbook | `../../docs/` | Relevant sections | Sourcing rules |

## Process

1. Collect topic slug and scope from the user.
2. Scan global sources and Korean regulatory activity for new candidates.
3. Draft pattern records with id, topic, sources, year_range, and **`agenda_arc`** (purpose, started where/how, ordered precursor → Korean stages — see `docs/RESEARCH_PLAYBOOK.md` §7 and `lib/agenda-arc.ts`).
4. Require at least two primary sources per candidate; stage claims need a source URL when factual.
5. Write `output/draft_patterns.json` and `output/source_verification_checklist.md`.

## Outputs

| Artifact | Location | Format |
|----------|----------|--------|
| Draft patterns | `output/draft_patterns.json` | JSON candidates |
| Verification checklist | `output/source_verification_checklist.md` | Markdown checklist |

## Handoff

Candidates with two or more verified primary sources move to `stages/02_analysis/`.
