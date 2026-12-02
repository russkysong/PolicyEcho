# WHO abortion-care pattern: evidence and page review

Date: 2026-10-21 (Asia/Seoul)

Target: https://policyecho.pages.dev/pattern/who-abortion-care-medical-1

Method: independent design assessment (`/root/design_review`) and detector/browser assessment (`/root/evidence_checks`), followed by primary-source research and synthesis by the parent agent. Recommendations only; application and pattern data were not edited.

## Recommendation

Keep the visual identity and existing components. Repair the evidence record first, then organize the page around what changed, which institution acted, what instrument it used, and which source establishes each connection. This is a potentially useful Kelly-network case, but the present page substitutes publication-wrapper text for the Korean policy and repeats that error through its evidence displays.

The strongest recovered finding is an explicit WHO-medicines reference in a 2024 National Human Rights Commission of Korea recommendation. The September 2026 government release establishes a subsequent domestic introduction plan. The release does not itself establish transmission from the NHRCK recommendation or WHO guidance.

## Primary-source findings

1. **WHO guideline, 8 March 2022.** The landing page dates the guideline and links its actual content. Section 3.4.2, Recommendations 27–30, supplies substantive medical-abortion guidance. Use the precise recommendation rather than the publication overview. The guideline also identifies earlier guidance; 2022 is not the beginning of this policy history.
   - https://www.who.int/publications/i/item/9789240039483
   - https://srhr.org/abortioncare/chapter-3/abortion-3-4/medical-management-of-induced-abortion-recommendations-27-30-3-4-2/
2. **NHRCK decision on 25 September 2024; release on 26 September.** The release explicitly refers to WHO-listed medicines and international rights norms. It recommends introducing abortion medicines and designating them essential medicines. It also recommends replacing 낙태/중절 with 임신중지/임신중단 in policy terminology. This is a substantive domestic institutional bridge already linked inside the existing Agenda Arc.
   - https://www.humanrights.go.kr/base/board/read?boardManagementNo=24&boardNo=7610579&menuLevel=3&menuNo=91
3. **Joint government plan, 16 September 2026.** The three-page attachment identifies 성평등가족부, 보건복지부, 식품의약품안전처 and the National Policy Coordination Council. Page 1 identifies domestic policy commitments and a presidential instruction as immediate context. Page 2 describes an import application under examination for use within 63 days/nine weeks and an initial two-year period of direct physician prescribing and dispensing in medical institutions. Page 3 speaks of preparations following approval. This document announces a plan under regulatory examination; it does not establish completed approval or availability. It contains no 2027 launch date and no WHO or NHRCK citation.
   - Landing page: https://www.korea.kr/briefing/pressReleaseView.do?newsId=156782029
   - PDF: https://www.korea.kr/common/download.do?fileId=198554343&tblKey=GMN

The source landing pages establish publication dates even where their HTML extract omits the attached policy body. A missing extracted body is an extraction problem, not evidence that the attached policy contains no substantive text.

## Priority findings

### P1 — The displayed comparison does not compare policy concepts

The current pair is “abortion care guideline” ↔ “성평등가족부 보도자료 전재”. The latter is a reprint notice. The Korean quote bank also quotes copyright conditions. Shared numbered highlighting and the vocabulary-bridge description make those unrelated passages appear substantively equivalent.

Locations: `app/lib/echoPatterns.ts:1631`, `lib/patterns.ts:3772`, `data/pattern-quote-bank.json`, `components/EchoEvidenceBriefView.tsx:182`.

Repair: quote the relevant WHO recommendation, NHRCK recommendation and government PDF paragraphs. Use exact locators in the existing quote reference fields. Separate excerpts from the analyst's account of their relationship. A notice about republication cannot serve as an abortion-policy match.

### P1 — Dates and pathway claims conflict

The scorecard reports unclear timing and the brief reports no recorded dates, while unconditional template text asserts global precedence. The Agenda Arc retains substantive drug-policy and terminology claims that the main comparison no longer supports.

Locations: `components/EchoEvidenceBriefView.tsx:163`, `app/lib/echoPatterns.ts:1647`, `data/pattern-temporal.json` (this record contains only a reprint phrase in `firstKoreanMention`).

Repair: record the dated events separately and render only the direction they establish. Publication order, a domestic recommendation, a government plan, medicine approval and legislation are different events. The medical pathway and terminology pathway need separate evidence trails. Preserve the distinction between recommendation, proposal, approval and operation in titles, timeline, exports and summaries.

### P1 — The scorecard's strongest label is circular

The record retains editorial confidence 84. `inferScorecardFromFields` calls semantic alignment strong when confidence is at least 80, even though this record's substantive Korean passage is missing. Other displays show raw cosine 0.766 and a mapped cross-lingual score of 23/100. These numbers measure different things but compete for authority.

Locations: `lib/confidence-tier.ts:126`, `components/EvidenceQA.tsx:108`, `components/EvidenceScorecard.tsx:130`.

Repair: retain wording, chronology and linkage as three distinct dimensions, each with its source basis. Use the existing curated scorecard facility for this repaired record. Do not infer textual alignment from the overall editorial confidence field. Put raw cosine and its mapping in one Methods disclosure. Rename “Echo Strength” to “Record completeness” because its factors measure metadata coverage. Its internal camelCase factor names should not reach readers.

### P2 — The reading order buries the finding and repeats material

The opening emphasizes a long synthesized title, notices and model information. The brief, Q&A, quote bank, matched concepts and later Original/Echo block repeat much of the same comparison. The source rail follows the full content in DOM order and consequently falls below it in the single-column layout.

Locations: `app/pattern/[id]/PatternDetailClient.tsx:224`, `:248`, `:319`, `:362`, `:595`.

Repair: a short title, one evidence-based finding, named documents and status, passage comparison, dated pathway, then Sources & methods. Reuse the side-by-side comparison, quote anchors, timeline and Markdown export. Add three section anchors: Comparison, Pathway, Sources & methods. Put essential source links beside the first comparison on every screen size.

Suggested title: **Abortion medicines: WHO guidance and Korea’s introduction plan**.

### P2 — Supplemental matching manufactures connections

The concept suggester pairs statements about an aim and a missing cache body by sentence length. Its length contribution alone can exceed the acceptance threshold. Related cards then introduce probabilities and cosine scores without answering the case-study question.

Locations: `lib/concept-suggester.ts:108`, `app/pattern/[id]/PatternDetailClient.tsx:335`, `:527`, `:579`.

Repair: omit length-only concept suggestions from the published reading surface. Require a substantive shared concept before showing a paired suggestion. Prefer a few related records with an intelligible relationship label; keep diagnostic metrics in Methods. Recompute vectors and neighbors after the source text repair.

## How this serves the agenda

Use Kelly's lanes to explain evidenced institutional functions, not to fill all ten lanes for every record:

| Function | Evidence available | Remaining work |
|---|---|---|
| Standards-setting | WHO clinical guidance and medicines-list materials | Cite the exact version and relevant entry/recommendation separately |
| Explanatory / policy translation | NHRCK's explicit WHO reference and domestic recommendations | Capture the underlying decision's exact passages |
| Domestic policy coordination | Joint 2026 ministry plan and Council meeting | Find any documented response to the 2024 recommendation |
| Implementation | Regulatory review and intended delivery conditions | Locate subsequent approval, notice or operative instrument before recording completion |
| Advocacy / terminology | NHRCK's explicit 2024 terminology recommendation | Contemporaneous primary records are needed for the claimed 2017 origin and advocacy-to-ministry transmission |

The most informative comparison includes departures. WHO Recommendation 27 concerns medical management below 12 weeks; the Korean application described in September 2026 concerns nine weeks. WHO's service-delivery guidance covers broader provider roles; the Korean plan specifies initial direct physician prescribing and dispensing. These instruments have different scope, so display the differences without treating them as equivalent legal restrictions. They show domestic selection and adaptation worth investigating.

The current 2017 terminology-origin narrative and Japan/China contrasts go beyond the primary material inspected in this pass. The 2024 recommendation establishes an official terminology intervention, not who coined the term or first secured its adoption. The government PDF also names domestic policy drivers; those belong in the explanation.

## Root cause and smallest delivery sequence

Git history places this record's replacement of substantive texts and dates with wrapper-text descriptions in commit `d00bca5` of 17 October, “Repair paired primary-source evidence and search validation”. This establishes when the regression entered the record; it does not establish the extraction tool or motive behind it. Do not blindly restore the old record: it contained a 2027 target absent from the PDF inspected here.

1. **Record repair PR:** update the existing canonical pattern, UI-facing record, quote bank and temporal pack together; align the arc and notes; regenerate derived exports, embeddings and neighbors. Use the recovered attachments, not a wholesale rollback. Record each linkage only as far as its citation supports.
2. **Regression-prevention PR:** preserve useful source material when body capture fails; do not promote reprint/copyright notices to policy excerpts. Add focused assertions for notice-only source pairs, date preservation, status preservation, and semantic-label independence from editorial confidence. Existing quality gates check presence and URL coverage but do not establish substantive relevance.
3. **Shared detail-page PR:** simplify the reading order, remove repeated comparison blocks and length-only suggestions, unify methods presentation, and make sources prominent on narrow screens.

Useful acceptance checks: the case shows substantive passages with locators; the NHRCK bridge is visible; no copyright notice appears as a matched policy concept; no unsupported 2027 date is restored; every summary/export uses the same policy status; unknown dates cannot produce a global-first sentence; source and model-derived artifacts stay consistent.

## Design and accessibility

Keep the restrained dark palette, mono metadata, paired global/Korean colors and application shell. No new animation system or visual rewrite is needed.

Manual browser inspection found low-contrast small scorecard labels, absent accessible selected/expanded state for Q&A controls, two nested main landmarks, and small source-link hit areas. Fix these during the shared page work. The narrow markup detector returned an empty result; it did not cover all imported components and did not detect the substantive problems.

Directional manual heuristic scores (4 strongest): status 2; real-world match 1; control 3; consistency 1; error prevention 1; recognition 2; efficiency 2; minimalism 1; help 2. Error recovery was not exercised. Total 15/36, a design judgment rather than a measured product metric. The dominant problem is reconciliation work imposed on the reader.

For a first-time reader, an agency name substitutes for the Korean instrument. For a researcher, three separate scores obscure the actual source comparison. For a screen-reader user, Q&A state and source ordering make navigation harder. The intended emotional journey should move from a concise finding into inspectable evidence; the current one begins with analytical authority and loses credibility when the highlighted pair is read.

## Open questions

- Has MFDS issued a subsequent approval or implementing instrument? The inspected September release describes examination and plans, not the current approval state.
- Does a ministry response or meeting record explicitly connect the 2024 NHRCK recommendation to the 2026 plan? Neither inspected release establishes that transmission.
- Which WHO EML version and specific CEDAW provision are intended for this record? The current tags and combined chronology do not identify them precisely.
- Which contemporaneous primary records support the claimed circa-2017 terminology origin and subsequent adoption? The first listed arc stage has no source URL.
- Narrow-screen rendering and Korean locale behavior need an implementation-stage browser pass; the SSR brief currently fixes its locale to English.

## Decisions waiting for the owner

None. This is a recommendation pack; no deployment, publication or application change was performed.

Scope limits: no full CI/build, performance profile, exhaustive legal-status search or rendered mobile test. The main risk is preserving attractive pathway claims beyond the documents that establish them.
