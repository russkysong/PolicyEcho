# PolicyEcho corpus vs Readout-style RAG

Short readout for agents and operators. **Hyperresearch stays out of product core.**

## Shared

- **Primary sources first.** Both projects prefer clickable originals (law.go.kr, EUR-Lex, agency pages; Readout: Kremlin/MID stenograms) over secondary paraphrase.
- **Vault-like archives.** PolicyEcho keeps Wayback snapshots in `data/source-archives.json`; Readout keeps digest/transcript archives so quotes remain checkable when live pages move.
- **Epistemic posture.** Answers should separate (a) what the corpus records, (b) what the primary source says, (c) what is unverified. No causation smuggling.

## Different

| | PolicyEcho | Readout-style RAG |
|---|---|---|
| Unit of retrieval | **Echo dyad** (global soft-law ↔ Korean statute/agency text) with tiers A–D | **MFA/official digest** (theme blocks, RU↔EN quotes, famous-talking-point filters) |
| Job | Verify whether wording/timing/linkage make a plausible *echo hypothesis* | Skim what was *said* in an official Video/Articles briefing |
| Typical cite | Pattern id + `/pattern/{id}` + statute/EUR-Lex URLs | Digest id + theme + quote pair + source/transcript links |
| Failure mode to avoid | Treating semantic similarity as proof of influence | Treating house gloss / ASR noise as the official English stenogram |

## Practical RAG note

- Prefer `public/patterns-list.json` (enriched export) over raw `draft_patterns.json` for retrieval features.
- Method/Cite pages (`/methodology`, `/cite`) are the trust surface; dossier clusters (e.g. `/dossier/ai-basic-act`) are curated entry points, not a second codebook.
- When bridging the two products in research chat: reuse archive + primary-source habits; do **not** merge MFA digest pipelines into PolicyEcho’s echo scoring.

