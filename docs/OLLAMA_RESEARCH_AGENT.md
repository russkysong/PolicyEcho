# Ollama Cloud research agent — operating instructions

This file is the brief for **Ollama Cloud**.

Brief for an external AI agent (Ollama Cloud) tasked with fetching new
governance-echo pattern data for PolicyEcho at scale, with verifiable sources.

The agent's only job: produce **draft pattern records** that drop straight into
`stages/01_discovery/output/draft_patterns.json`. It does **not** score, build,
or touch the app. A human + the existing pipeline handle the rest.

---

## 1. Which model

Tags verified against ollama.com/search?c=cloud on 2026-06-29. The catalog moves
fast — if a tag 404s, run `ollama list` / check ollama.com and pick the nearest
tag in the same family.

| Use | Tag | Context | Why |
|-----|-----|---------|-----|
| **Primary — accuracy + big reads** | `deepseek-v4-pro:cloud` | 1M | Frontier extraction + reasoning, 1M context fits many full source docs at once. Same family you already pulled (`deepseek-v4-flash:cloud`). |
| **Agentic / tool-driven fetch** | `kimi-k2.6:cloud` | 256K | Moonshot's agentic multimodal model — best when the run is one long fetch-and-cite loop. (This replaces the retired `kimi-k2-thinking`.) |
| **Biggest context, agentic** | `minimax-m3:cloud` | 512K–1M | When you want to hold a whole batch of sources + the growing JSON in one window. |
| **Korean fidelity bottleneck** | `qwen3.5` (largest cloud size) | — | Strongest CJK/Korean for the `*Ko` / `koreanText` fields. |

Recommendation: **`deepseek-v4-pro:cloud`** for this work — accuracy and the 1M
window matter more than agent ergonomics when the failure mode is bad citations.

Pick one and stay on it for a batch — mixing models mid-batch makes output style
inconsistent.

```bash
ollama signin                                      # cloud auth, one time
ollama list                                        # confirm the tag is available
ollama launch codex --model deepseek-v4-pro:cloud  # drive Codex on the cloud model
# or just: ollama run deepseek-v4-pro:cloud
```

> Don't use community-namespaced tags like `someuser/kimi-...:cloud` — those are
> unofficial forks and often 404 or drift. Use the bare official tags above.

These models have training cutoffs — they **must** verify every fact against a
live fetched source (§4), never recall from memory.

---

## 2. What PolicyEcho is (context the agent needs)

A forensic dashboard tracking how **global governance agendas echo into Korean
law**. Each "pattern" is one documented link: a global body sets an agenda →
Korea adopts a matching law, agency, or program. Built on the Kelly 10-network
matrix. 572 patterns exist today; the goal is more, all primary-sourced.

A pattern is real only when **both ends are documented**: a real global source
*and* a real Korean source that demonstrably mirror each other.

---

## 3. Output contract — exact pattern schema

Emit a JSON array. Every object uses **exactly** these keys. Copy the field
notes precisely — the pipeline is strict.

```jsonc
{
  "id": "kebab-topic-N",          // unique slug + number, e.g. "who-air-quality-2". Check existing ids, never collide.
  "topic": "Human-readable topic / Short label",
  "globalText": "1–2 sentences: what the global body decided. English.",
  "globalTextKo": "Korean translation of globalText.",
  "koreanText": "The Korean law/agency/program that mirrors it. Korean, with dates.",
  "original": { "text": "= globalText", "language": "en" },
  "echo":     { "text": "= koreanText", "language": "ko" },
  "agendaTags": ["WHO"],          // controlled vocab — see §5. The global body's acronym.
  "relatedKeywords": ["...", "..."], // 15–30 search terms, mixed EN + KO. For the site's search index.
  "globalSource": "https://...", // PRIMARY source URL for the global end. Real, live, specific page.
  "koreanSource": "https://...", // PRIMARY source URL for the Korean end. Prefer law.go.kr / agency .go.kr.
  "koreanSourceLabelKo": "Korean-language label for the Korean source",
  "date": "2020 global push → 2025.4 Korean adoption", // narrative timeline string
  "yearRange": "2024–2025",
  "sourceVerified": true,         // true ONLY if both URLs were fetched and confirmed. Else false.
  "confidence": 85,               // 0–92. See §4 scoring. Unverifiable = 0.
  "matchedConcepts": [            // 2–4 concrete global↔korean term pairs proving the echo
    { "global": "PM2.5 limit", "korean": "초미세먼지 기준" }
  ],
  "echoCategory": "climate",      // one of: ai, climate, digital-id, esg, finance, immigration, trade, other
  "echoOrigin": ["WHO"],          // the originating body/bodies, display form
  "koreanAgency": ["환경부 (Ministry of Environment)"] // Korean agency, KO + (EN gloss)
}
```

Also write `output/source_verification_checklist.md`: one row per pattern with
both URLs, the wayback snapshot, and PASS/FAIL. (See §4.)

---

## 4. Accuracy rules — the part that matters most

The single biggest failure mode is **fabricated sources**. A wrong URL or an
invented citation is worse than no pattern. Enforce, in order:

1. **Fetch before you cite.** Never write a URL you have not actually retrieved
   in this session. No source from memory. No guessed `.go.kr` paths.
2. **Both ends or it's not a pattern.** Need one real global source AND one real
   Korean source. Missing either → drop the candidate.
3. **Primary over secondary.** Official body, treaty text, law.go.kr, agency
   `.go.kr`, gazette. News articles only as a pointer to find the primary doc,
   never as the cited source.
4. **Archive every URL.** Snapshot both to the Wayback Machine
   (`https://web.archive.org/save/<url>`) and record the snapshot URL in the
   checklist. (Existing data keeps these in `data/source-archives.json`.)
5. **The echo must be demonstrable.** `matchedConcepts` must be real term pairs
   you can point to in both documents — not a vibe. If you can't fill 2 honest
   pairs, the link is too weak; drop it.
6. **Confidence is evidence, not enthusiasm.** Both ends primary + tight concept
   match → 80–92. One end weaker → 50–70. Plausible but a gap remains →
   1–40. Could not verify → `confidence: 0`, `sourceVerified: false` (keep it so
   a human can finish it — don't silently delete).
7. **No duplicates.** Check the candidate against existing ids/topics before
   adding. (`data/patterns-export.json` is the current set.)
8. **When unsure, say so — don't smooth it over.** A `confidence: 0` honest stub
   beats a confident fabrication every time.

---

## 5. Controlled vocabulary

`echoCategory` (pick exactly one):
`ai · climate · digital-id · esg · finance · immigration · trade · other`

`agendaTags` / `echoOrigin` — use the body's standard acronym. Existing set
(extend only with real standards bodies):

`BBNJ · BIS · CBD · CRC · CRPD · Codex · EU · FAO · FATF · FDA · FSB · G7 · G20 ·
IAEA · IAIS · ICAO · ICRP · IEA · ILO · IMDRF · IMF · IMO · IOSCO · ITU · MTCR ·
NATO · OECD · OPCW · UN · UNCAC · UNCITRAL · UNCLOS · UNDRR · UNEP · UNESCO ·
UNFCCC · UNHCR · UNODC · US · WADA · WCO · WEF · WHO · WIPO · WTO · World Bank ·
ISSB · NGFS · UNECE · other`

If a candidate's body isn't here, tag the closest match and note the real body in
`echoOrigin` display form (e.g. `"FATF (Financial Action Task Force)"`).

---

## 6. Where to look (source feeds)

- **Global agendas:** the Kelly 10-network bodies above — their decisions,
  resolutions, treaty texts, model laws, standards. Plus WEF, OECD, BIS, G20
  communiqués.
- **Korean end:** `law.go.kr` (statutes), `likms.assembly.go.kr` (bills),
  individual ministry `.go.kr` sites, the official gazette, agency press rooms.
- Repo references: `stages/01_discovery/references/global_agenda_sources.md`,
  `korean_news_rss.opml`, `kelly_matrix.pdf`, and `docs/RESEARCH_PLAYBOOK.md`
  for sourcing rules.

---

## 7. Workflow per batch

1. Pick a network/theme not yet well covered (compare against existing topics).
2. Find a concrete global decision with a primary source. Fetch it.
3. Search the Korean side for the mirroring law/agency/program. Fetch the primary.
4. If both confirm and the concepts genuinely match → draft the record.
5. Archive both URLs, fill the checklist row.
6. Score confidence honestly. Append to the array.
7. Repeat. Aim for quality density, not volume — 20 verified beats 200 guessed.

**Deliverables:** `draft_patterns.json` (array of records) +
`source_verification_checklist.md`. Hand off; the existing pipeline scores,
builds, and deploys.

---

## 8. Hard "don't"s

- Don't invent, guess, or pattern-match URLs. Fetch or omit.
- Don't cite news/blogs/Wikipedia as the primary source.
- Don't translate by transliteration — `koreanText` must be real Korean a
  policy reader would recognize.
- Don't score on vibes. Don't backfill `sourceVerified: true` to look complete.
- Don't touch app code, scores, or anything past `01_discovery/output/`.

---

## 9. Campaign mode — keep working without being re-prompted

Don't stop after one batch. Work the backlog below end to end. The loop is
self-sustaining: read the ledger, pick the next network, produce a batch, append,
update the ledger, continue. Only stop when the backlog is exhausted or you hit a
hard blocker you can't resolve (and say which).

### Loop protocol

```
1. Read output/progress_ledger.md (create it if missing — see format below).
2. Pick the next network with status TODO (top of the backlog first).
3. Produce a batch of 10 verified patterns for it (full §4 rules).
4. APPEND them to output/draft_patterns.json — never overwrite the array.
   (Read the file, parse, push, write back. Keep all prior batches.)
5. Append the checklist rows to output/source_verification_checklist.md.
6. Update the ledger row: status DONE, count, date, any notes.
7. Print a one-line progress summary, then immediately go to step 2.
8. Stop only when every backlog row is DONE or BLOCKED.
```

Checkpoint discipline: the JSON and ledger must be valid and saved after **every**
batch, so a crash mid-campaign loses at most the current batch. Never hold 10
batches in memory and write once at the end.

### Ledger format (`output/progress_ledger.md`)

```
| Network | Target | Status | Count | Date | Notes |
|---------|--------|--------|-------|------|-------|
| WHO     | 10     | DONE   | 10    | 06-29| Wayback timed out, URLs in checklist |
| FATF    | 10     | TODO   | -     | -    | - |
```

### Backlog — the Kelly networks (priority order)

Cover each before moving on. Skip a network only if existing patterns already
cover it well (check `data/patterns-export.json` first) — note that in the ledger.

| # | Network / theme | Bodies to mine |
|---|-----------------|----------------|
| 1 | Health & bio | WHO ✓, FAO/Codex, WADA |
| 2 | Finance & macroprudential | BIS, FATF, FSB, IMF, IOSCO, IAIS, World Bank, NGFS, ISSB |
| 3 | Tax | OECD (BEPS, Pillar One/Two, CRS) |
| 4 | Climate & environment | UNFCCC, UNEP, CBD, UNDRR, Ramsar, BBNJ/UNCLOS |
| 5 | Hazardous materials | Basel, Stockholm POPs, Minamata, Rotterdam |
| 6 | Transport emissions | IMO (GHG, ballast, polar), ICAO (CORSIA, safety) |
| 7 | Energy | IEA, IRENA |
| 8 | Digital, AI & cyber | ITU, UNESCO (AI ethics), OECD AI, UN cybercrime, Budapest Convention, WIPO |
| 9 | Trade & customs | WTO, WCO, UNCITRAL |
| 10 | Arms & security | IAEA, OPCW, MTCR, NATO, Outer Space Treaty |
| 11 | Labor & social | ILO, OECD (childcare, pension, LTC), UNHCR |
| 12 | Education | UNESCO (SDG4, PISA) |
| 13 | Rights & anti-corruption | CRC, CRPD, CEDAW, CAT, UNCAC, UNODC, UNDRIP |

### Raising the bar — complex patterns worth more

A simple one-to-one pattern is fine. These are stronger and worth seeking:

- **Multi-origin echoes:** two+ global bodies converging on one Korean law
  (fill `echoOrigin` / `agendaTags` with several). Harder to find, higher signal.
- **Deep timelines:** make `date` a real chain — global adoption year →
  intermediate Korean steps → final law. Not just "2020 → 2025".
- **Tight concept proof:** 4 `matchedConcepts` pairs using exact quoted terms
  from both documents, not paraphrase.
- **Reverse tracing:** start from a recent Korean bill (`likms.assembly.go.kr`),
  trace it back to its global origin. Catches echoes a top-down sweep misses.

Default to 10 per network; go deeper on a network if it's rich.

### Archiving (the Wayback timeout you hit)

Archiving is **best-effort and must never block a pattern**. Per URL: try
`https://web.archive.org/save/<url>` once with a short timeout; on failure, record
the intended snapshot URL in the checklist marked `PENDING` and move on. Do a
single retry pass over all `PENDING` rows at the very end of the campaign.

---

## 10. Fetching tactics — when a URL 403s or 404s

Two different errors, two different fixes. Diagnose before you react.

### 403 Forbidden — the site blocked your client, the page is real

Many IGO/gov sites (IAEA, UN, .go.kr) reject bare HTTP clients. Escalate in order;
stop at the first that returns the content:

1. **Send a real browser User-Agent.** Most 403s die here.
   `User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36
   (KHTML, like Gecko) Chrome/124.0 Safari/537.36`, plus
   `Accept: text/html,application/xhtml+xml`.
2. **Route through a reader proxy** that renders JS and handles UA for you:
   fetch `https://r.jina.ai/https://the-real-url` — returns clean markdown.
   This clears most stubborn 403s and JS-only pages in one step.
3. **Read the archived copy:** `https://web.archive.org/web/2/https://the-real-url`
   redirects to the latest snapshot. A Wayback copy is still a valid primary cite.
4. Still blocked after all three → treat as unsourceable: `confidence: 0`,
   `sourceVerified: false`, note "403, content exists but unfetchable". Move on.

### 404 Not Found — you guessed the URL. Stop guessing.

A 404 means the path you tried doesn't exist — you constructed it from the org's
name (`CTCN Energy`, `GCF Energy`) instead of finding the real page. **Never build
URLs from an acronym.** Discover them:

1. **Search, don't guess.** Use your web-search tool, or
   `https://s.jina.ai/<url-encoded query>` (e.g. `Korea hydrogen economy act
   law.go.kr`). Read the results, pick the real canonical URL, fetch *that*.
2. **Go through the site's own search / index**, not a memorized deep link.
3. If search turns up no real primary source, the pattern isn't sourceable yet —
   **drop it** (don't invent a plausible-looking link to fill the row).

### Preferred stable hosts (less blocking, durable links)

- Korean law: `law.go.kr` (statutes), `likms.assembly.go.kr` (bills),
  `elaw.klri.re.kr` (English translations).
- Global: the body's official document repository or treaty database, direct PDF
  links, UN `digitallibrary.un.org`, OECD/WHO/IMF publication pages.

### Tool note (for whoever runs this agent)

Raw `HTTP Error 403` strings mean the agent is fetching with a bare client and no
headers. If you control its tooling, give it a fetch tool that (a) sends a browser
User-Agent, (b) follows redirects, (c) falls back to `r.jina.ai`, and (d) has a
real web-search tool for discovery. Without search, it *will* guess URLs and 404.
