# Round-8 source-driven tier promotion — imo-ghg-shipping-1 (D → A)

Date: 2026-07-07
First execution of the source-driven promotion lever (the only quality lever left
after rounds 1–7 plateaued on dedup / tier-consistency / category-consistency).
Pattern corpus unchanged (508). One record lifted D → A on verified primary-source
citations.

## Method

Tier A (citation linkage) requires `mechanistic.hasCitation` + `temporal === 'global-first'`.
`hasCitation` is true when a `mechanisticEvidenceMap[id]` entry has a non-empty
`citations` array (`lib/pattern-enrichment.ts:303`). The map key is `echoData.id` if the
record has an echoPattern, else `p.id`. **Independent of matchedConcepts count** — so a
cs=0 record can reach tier A via a real citation, which is the non-inflationary promotion
path (no LLM-generated concepts; only a verified primary-source citation is added).

## Record promoted: imo-ghg-shipping-1

- No echoPattern → map key = `p.id` = `'imo-ghg-shipping-1'`.
- `temporal` already `global-first` (its `date` text spans 2018→2050; max>min → global-first).
- Was tier **D** (cs=0, confidence=0 → semantic='none', linkage='none').
- Added a `mechanisticEvidenceMap['imo-ghg-shipping-1']` entry with 2 citations.

### Citation 1 — global origin (verified via WebFetch 2026-07-07)
- URL: `https://www.imo.org/en/ourwork/environment/pages/2023-imo-strategy-on-reduction-of-ghg-emissions-from-ships.aspx`
- Confirmed: MEPC Resolution 377(80), July 2023; checkpoints 20% (striving 30%) by 2030,
  70% (striving 80%) by 2040 vs 2008; net-zero by or around 2050; MEPC.328(76) MARPOL
  Annex VI amendments introducing EEXI + CII.

### Citation 2 — Korean primary source citing the international instrument (verified)
- URL: `https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010202&lsId=010644&lsRvsGubun=all`
- law.go.kr revision-reason page for 해양환경관리법 implementing rule (해양수산부령 제620호,
  2023-09-01). Verified quote: "선박에너지효율지수 및 선박운항탄소집약도지수 등의
  에너지효율 규제제도를 도입하는 등 「1973년 선박으로부터의 오염방지를 위한
  국제협약」의 개정사항을 반영하는 내용으로 「해양환경관리법」이 개정됨에 따라" —
  explicit citation of MARPOL by its Korean treaty name + EEXI/CII. Articles 제41조의5
  (EEXI) / 제41조의6 (CII) inserted 2022-10-18.
- This is the explicit Korean-primary-source-cites-international-instrument signal that
  distinguishes tier A from a mere agency-reference (tier B).

No intermediary entry added: no MOAF press-release URL was WebFetch-verified, so none
was added (conservative — no unverified URLs in a forensic tool).

## Verification

- Tier check (tsx): `imo-ghg-shipping-1` confidenceTier = **A**; citations=2; concepts=0.
- Tier dist: A 17→18, D 11→10, B/C unchanged. Exactly one record lifted.
- `npm run ci` — green (508 pattern pages).
- `python3 docs/rag/rag_eval.py` — **24/24**; family coverage 13/13.
- `npx vitest run lib/ask-retriever.test.ts` — **21/21**.
- Recognition: 492/508 rank-1 (96.9%), top-5 100%, 0 unreachable — unchanged.
- Both citation URLs WebFetch-verified live and supporting the quoted claims.

## Also removed (dead data, authorized)

- Stale `mechanisticEvidenceMap['fake-news-1']` entry in `app/lib/echo-pattern-evidence.ts`.
  `fake-news-1` is neither a current echoPattern id nor a pattern id (no `id:` match in
  `app/lib/echoPatterns.ts` or `lib/patterns.ts`), so the entry was never consumed (the
  lookup `mechanisticEvidenceMap[echoData?.id ?? ''] ?? mechanisticEvidenceMap[p.id]` can
  never resolve to it). Pure dead-data removal; gates unchanged.

## Pre-existing source bug found and FIXED this round (authorized follow-up)

`https://www.law.go.kr/lsInfoP.do?lsId=001643` — used by THREE entries and labeled
"Marine Environment Management Act" / "Motor Vehicle Management Act" / "Network Act" —
actually returns **경찰공무원법** (Police Public Officials Act). Confirmed via WebFetch
2026-07-07. The URL was live but pointed to the wrong law in all three places.

Fixed (URL-only; labels were already correct): each replaced with a WebFetch-verified URL
that returns the correct law.

| entry | label | old URL (wrong) | new URL (verified) | law it resolves to |
|---|---|---|---|---|
| `imo-sulphur-001` | Marine Environment Management Act | `lsId=001643` | `lsLawLinkInfo.do?lsJoLnkSeq=1000395144` | 해양환경관리법 제44조 (법률 제21283호, current) |
| `automotive-cyber-001` | Motor Vehicle Management Act | `lsId=001643` | `lsId=001747` | 자동차관리법 (법률 제21817호) |
| `eu-cra-001` | Network Act | `lsId=001643` | `ancYnChk=0&lsId=000030` | 정보통신망법 (법률 제21305호) |
| `judicial-pressure-1` | Prosecution Service Act | `lsId=001700` | `lsId=001286` | 검찰청법 (법률 제18861호) — old URL returned 민사소송법 (Civil Procedure Act) |

A second mislabel of the same class, found in the follow-up URL audit (all distinct
law.go.kr `lsId`/`lsiSeq` values in curated data WebFetch-verified): `judicial-pressure-1`
cited `lsId=001700` (민사소송법 / Civil Procedure Act) labeled "Prosecution Service Act".
Fixed to `lsId=001286` (검찰청법, verified). Other ids verified correct: `014820` (AI
Framework Act, ×3), `011187` (성폭력처벌법), `001671` (형사소송법), `010644` (implementing
rule, used correctly), `000030` (정보통신망법), `001747` (자동차관리법).

`imo-sulphur-001` uses a `lsLawLinkInfo.do` 조문정보 URL (제44조, 연료유 황함유량 기준) —
the current-version article (법률 제21283호, 시행 2026-07-01) that establishes the sulphur-
standard framework delegating the 0.5%/0.1% numbers to the enforcement decree. Chosen over a
statute-snapshot `lsiSeq` (lsiSeq=192424 is a 2017 version that predates the cited 2019 시행령
amendment) and over `lsId=010644` on `lsInfoP.do` (which resolves to the implementing *rule*
선박에서의 오염방지에 관한 규칙, not the Act). The two `lsId=` fixes match the file's existing
`lsId=` convention.

Tier impact: none. Citations array lengths are unchanged, so `hasCitation` (and therefore
linkage/tier) is unchanged for all three consumers. Verified: tier dist identical before
and after (A18 B253 C227 D10). `imo-sulphur-1`, `automotive-cyber-1`, `eu-cra-1` keep
their tier-A citation linkage — now pointing at the correct law.

Gates re-run after the fix: ci green, rag_eval 24/24, vitest 21/21, recognition unchanged.

## Mechanistic-citation URL audit (follow-up to the backend review)

The backend review flagged that `npm run verify-sources` does NOT scan
`app/lib/echo-pattern-evidence.ts`, so mechanistic-citation URLs are uncovered.
To decide whether to close that gap, a one-off liveness scan of all 44 URLs in
that file was run (temporarily pointing `scripts/verify-source-urls.mjs` at the
evidence file only, then reverted). Liveness finds dead URLs but not
live-but-wrong ones, so each non-trivial URL was also WebFetch-verified for
content. Six dead/wrong citation URLs found and fixed (all URL-only unless
noted; `citations` array lengths unchanged → no tier change):

| entry | defect | fix (WebFetch-verified) |
|---|---|---|
| `eu-cra-001` c1 | CELEX `32024L2849` → 404; label said "Regulation 2024/2849" — wrong act number AND wrong type (L=directive) | label → "Regulation 2024/2847", URL → `CELEX:32024R2847` (the CRA is Regulation (EU) 2024/2847) |
| `wco-safe-001` c1 | `.../frameworks-of-standards/safe.aspx` → 404 (WCO reorganized) | `.../frameworks-of-standards/safe_package.aspx` (3 pillars, 2025 ed.) |
| `basel-banking-001` c2 | `law.go.kr/법령/은행업감독규정` → error page (it's a 행정규칙, not a 법률) | `law.go.kr/admRulLsInfoP.do?admRulSeq=2100000220174` (은행업감독규정, 금융위원회고시 제2023-7호) |
| `fatf-001` c1 | bare `https://www.law.go.kr` (homepage) labeled "Specific Financial Information Act" | 특정금융거래법 encoded `법령/` URL (same as `fatf-crypto-001`) |
| `fatf-001` c2 | IMF URL (`imf.org/.../aml-cft`) labeled "FATF Travel Rule Guidance" — org mismatch | `fatf-gafi.org/.../guidance-rba-virtual-assets-2021.html` |
| `automotive-cyber-001` intermediary | `ts2020.kr` → TLS cert mismatch (domain moved to kotsa.or.kr) | `https://www.kotsa.or.kr/` (KOTSA successor) |

Non-fatal (left as-is — correct canonical URLs, just bot-blocked; the scanner
treats 403/400 as "open in browser"): `unece.org` UN R155 (403), two
`fatf-gafi.org` pages (403), `kisa.or.kr` + `nts.go.kr` (400). All are the
right primary sources; replacing them would be wrong.

Gates after the audit fixes: ci exit 0 (508 pages), rag_eval 24/24, vitest 21/21.

### Gate-change decision (deferred to user)

Adding `echo-pattern-evidence.ts` to the ci-gated `verify-sources` would catch
dead citation URLs (it caught the 2 real 404s above) — but `camara.leg.br`
(Brazil PL 2630) returned a transient **502** on one scan and **200** on the
next, proving external parliament/agency servers will intermittently throw 5xx
and flake the `ci` gate. `kotsa.or.kr` likewise gave a TLS "other side closed"
to the bot while WebFetch got 200 seconds earlier. So a hard ci-gate on these
~44 external URLs would be flaky. Options left for the user to pick (none
applied): (a) keep manual WebFetch as the bar (current, no flakiness); (b) add
the file to the scan + make the scanner retry-once-on-5xx so transient errors
don't fail ci; (c) add the file to a separate non-ci periodic check.

### Gate change APPLIED 2026-07-07 (user picked option b)

`scripts/verify-source-urls.mjs` changes:
1. Added `app/lib/echo-pattern-evidence.ts` to the scanned file list (mechanistic
   citations now covered).
2. Retry transient 5xx once after 2.5s (`check(url, retried)`). 404 is never retried
   (genuinely missing); a persistent 5xx still fails the gate after the retry.
   Confirmed working: `camara.leg.br` 502→200 across runs; the 3 persistent `imo.org`
   500s stayed broken after retry (correctly).
3. **Regex bug fix**: URL extractor was `/https?:\/\/[^\s'"\`)]+/g` — the `)` exclusion
   truncated any URL containing a literal `)`, causing false 404s. CELEX agreement
   numbers use `(01)` and IMO MARPOL uses `-(MARPOL).aspx`. Changed to
   `/https?:\/\/[^\s'"\`]+/g`. This alone resolved 4 data occurrences with NO data
   change: `CELEX:22013A0123(01)` (EU-Korea Framework Agreement, ×2: patterns.ts:2753
   + echoPatterns.ts:1104, curl→202) and the IMO MARPOL convention page (×2:
   patterns.ts:4786 + echoPatterns.ts:1948, WebFetch→200 with full MARPOL content).

Note: `npm run ci` does NOT run `verify-sources` (ci = type-check + lint + test +
build + verify-echo-brief). So this gate is a manual check, not a deploy gate —
the 5xx-retry is robustness for the manual run, and the flakiness risk to deploys
is zero.

### Additional wrong-CELEX URL fixes (same bug class as the evidence-file CRA fix)

The full scan surfaced the same wrong-CELEX bug in the other scanned files. All
URL-only (`globalSource`/`sources[].url` — not retriever-indexed → no rag_eval /
vitest impact, verified: rag_eval 24/24, vitest 21/21, ci exit 0 after fixes):

| file:line | defect | fix (verified live) |
|---|---|---|
| `lib/patterns.ts:1383` | Battery Reg CELEX `32023L1542` (L=directive, 404) | `32023R1542` (it's a Regulation; scan showed R→200) |
| `lib/patterns.ts:2543` | CRA CELEX `32024L2849` (wrong number+type, 404) | `32024R2847` (same fix as evidence file) |
| `app/lib/echoPatterns.ts:964` | CRA CELEX `32024L2849` (duplicate, 404) | `32024R2847` |

FLAGGED (not fixed — retriever-indexed prose in eval-protected corpus, separate
decision): the CRA pattern's descriptive prose still says "Regulation 2024/2849"
at `lib/patterns.ts:2531,2533` (`globalText`/`globalTextKo`) and
`app/lib/echoPatterns.ts:960` (`original.text`). The act is 2024/2847, so the
prose number is a pre-existing factual error, but correcting it touches
retriever-indexed text — left for the user to decide.

### Remaining pre-existing dead URLs (NOT fixed — separate research sweep)

The full scan (746 URLs: 617 OK, 86 HTTP 403 non-fatal, 23 hard 404/5xx, 2
redirect loops) surfaced **23 genuinely-dead/moved pages** across
`lib/patterns.ts` / `app/lib/echoPatterns.ts` / `lib/matrix-korea-proof.ts`
(predating this session; `verify-sources` was already red on these). Each needs
WebSearch → WebFetch → replacement. Deferred to a separate sweep pending user
go-ahead. (My 5 fixes — 3 wrong-CELEX + 2 parens-URL classes — are confirmed
gone from this list.)

- `commission.europa.eu/.../sustainability-due-diligence_en` (×4: patterns.ts:6331,7831 + echoPatterns.ts:3905,5805) — EU CSDDD page moved/withdrawn
- `gdpr.eu/what-is-data-breach/` · `iclei.org/about-iclei/` · `oecd.ai/en/digital-government` · `rcepsec.org/agreement/`
- `bis.org/bcbs/publ/d283.htm` · `fda.gov/.../clinical-trials-what-patients-need-know` · `g20.org/en/about-g20/`
- `ilo.org/global/topics/equality-and-discrimination/...` · `imdrf.org/documents/udi-system-application-guide`
- `imo.org/.../Index-of-MEPC-Resolutions-and-Guidelines.aspx` (persistent 500) · `imo.org/.../SOLAS-XI-2-ISPS-Code.aspx` (persistent 500)
- `law.go.kr/법령/우주개발 진흥법 / 우주항공청…` (malformed compound law-name URL — needs splitting)
- `law.go.kr/조례/경기도기후변화대응에관한조례` · `law.go.kr/조례/서울특별시건강도시조성에관한조례` (ordinance path 404s — 조례 not under `/법령/`)
- `motie.go.kr/motie/py/td/tradeinfo/bbs/bbsList.do?bbs_cd_n=81` · `nato.int/cps/en/natohq/topics_49298.htm`
- `nuclearsuppliersgroup.org/en/guidelines` · `opcw.org/our-work/industry-verification` · `un.org/disarmament/convarms/att/`
- `wcoomd.org/.../enforcement-and-compliance/instruments-and-tools/ipr.aspx` · `wcoomd.org/.../facilitation/instrument-and-tools/tools/e-commerce.aspx` (WCO reorganized again)
- `wipo.int/treaties/en/ip/dlt/`

## Note on verify-sources scope

`npm run verify-sources` scans only `lib/patterns.ts`, `lib/matrix-korea-proof.ts`,
`app/lib/echoPatterns.ts` — NOT `app/lib/echo-pattern-evidence.ts`. So mechanistic-citation
URLs (all entries in mechanisticEvidenceMap) are NOT covered by verify-sources. The
quality bar for promotion is therefore manual WebFetch verification of each citation URL,
done here for both citations.

## Quality bar for scaling (the contract for further promotions)

1. Candidate: a cs=0 / weak-C/D record with a real, documented Korean echo and a
   defensible global origin.
2. `temporal` must already be `global-first` (multi-year date range or korean year >
   global year) — do not manipulate dates to force it.
3. WebSearch → WebFetch every citation URL; the Korean citation must be a primary source
   that EXPLICITLY cites the international instrument (not just a same-topic law).
4. Add only verified URLs; omit intermediaries if no intermediary URL is verified.
5. Run gates: ci, rag_eval 24/24, vitest 21/21, recognition audit unchanged.
6. One record at a time, shown before scaling.

## Reproduce

```
npx tsx -e "import {getEnrichedPattern} from './lib/pattern-enrichment'; console.log(getEnrichedPattern('imo-ghg-shipping-1')?.confidenceTier)"  # expect A
npm run ci && python3 docs/rag/rag_eval.py && npx vitest run lib/ask-retriever.test.ts
npx tsx scripts/_recognition-audit.mts
```