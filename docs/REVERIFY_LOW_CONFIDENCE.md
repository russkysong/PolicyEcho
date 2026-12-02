# Re-verify low-confidence patterns — external agent brief

Task for an external AI agent (Ollama Cloud). Verify patterns currently at
`confidence: 0` and, where the echo genuinely holds, assign an honest confidence
and matched concepts. Where a source is wrong/dead/mismatched, FLAG it — do not
invent support.

## Status (already done — do NOT redo)
- Indices **0–23** of the worklist are already verified → `stages/01_discovery/output/reverify_results_1.json`.
- Of those, 14 passed and are live; 9 were flagged (wrong/dead/mismatched sources).
- **Your job: indices 24–95** (the remaining 73), split into 3 output files.

## Model
`deepseek-v4-pro:cloud` (see `docs/OLLAMA_RESEARCH_AGENT.md` §1). A web-fetch tool
is REQUIRED. **Do the work yourself, one pattern at a time — do NOT spawn
sub-agents** (that caused scattered output in the first run).

## Input
`stages/01_discovery/output/reverify_worklist.json` — 96 records:
`{ id, topic, echoCategory, globalText, globalTextKo, koreanText, globalSource, koreanSource, koreanSourceLabelKo }`.

## Method — per pattern
1. **Global source:** fetch `globalSource` (browser UA; on 403/JS use `https://r.jina.ai/<url>`). Confirm it's real AND actually supports `globalText`/`topic`. Watch for URL rot (e.g. `bis.doc.gov`→`bis.gov`) and WRONG documents (the first run found OECD-LEGAL numbers pointing to unrelated instruments — reinsurance, infosec — and IMF 404s).
2. **Korean law content** (this is the part that was capped as "title-only"):
   - `law.go.kr/법령/{name}` permalink → raw-fetch it, regex the real `lsiSeq=(\d{4,7})` from the HTML, then fetch `https://r.jina.ai/https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq={lsiSeq}` to get the actual 조문 (article) text.
   - Non-law.go.kr / homepage sources → fetch directly. Note if it's only an agency homepage (confirms the agency exists, not the claim) or a dead link. Verify the cited law is the RIGHT law (the first run found a pattern citing 민사소송법 while claiming 검찰청법).
   - Confirm the Korean text supports the `koreanText` claim.
3. **Matched concepts:** 2–4 real `{ global, korean }` pairs that ACTUALLY APPEAR in both fetched documents. Quotable terms, not paraphrase. Fewer/none if you can't find honest pairs.
4. **Score 0–92 honestly:** both ends primary-verified + tight match → 80–92; one end weaker (e.g. Korean side is just an agency homepage) → 30–55; plausible but real gap → 1–29; wrong/dead/mismatched source or unverifiable → **0, sourceVerified:false**, and say so in `note`.

## Hard rules
- Fetch before you assert. No source/concept/score from memory.
- matchedConcepts must be terms you saw in BOTH documents.
- Honest 0 beats a fabricated 60. Interpretive "theses" with homepage-only sources should stay low/0.
- Do NOT edit app data files or change any URLs. Output only.

## Output — three result files
Write these (arrays of `{ id, confidence, sourceVerified, matchedConcepts: [{global,korean}], note }`), one object per pattern incl. the ones left at 0 with a `note` reason:
- `stages/01_discovery/output/reverify_results_2.json` — worklist indices 24–47
- `stages/01_discovery/output/reverify_results_3.json` — worklist indices 48–71
- `stages/01_discovery/output/reverify_results_4.json` — worklist indices 72–95

In `note`, when a source is broken, prefix with `FLAG:` and state the exact problem (dead URL / wrong document / misidentified law / homepage-only). The maintainer needs these to fix or remove the pattern.

## How results get applied (maintainer runs this — you don't)
1. `node scripts/merge/merge-reverify.mjs` — merges results_1..4 into `data/reverify-overrides.json`, applying ONLY entries with `confidence ≥ 30 && sourceVerified === true` (the rest stay 0 and are surfaced for editorial review).
2. `lib/pattern-enrichment.ts` already layers `reverify-overrides.json` onto these patterns by id.
3. `npm run build` → deploy to the **policyecho** Cloudflare project only.

Report: how many raised above 0, the confidence distribution, and the FLAG list (patterns with broken/wrong sources needing fix-or-remove).
