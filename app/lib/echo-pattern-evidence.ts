// app/lib/echo-pattern-evidence.ts
// Mechanistic linkage evidence for the highest-confidence echo patterns.
// This is the "how" layer: explicit citations, committee overlaps, public comments,
// and intermediary actors that connect the global origin to the Korean echo.

import type { MechanisticEvidence } from "./echoPatterns";

export const mechanisticEvidenceMap: Record<string, MechanisticEvidence> = {
  // ── CBDC ─────────────────────────────────────────────────────────────
  "cbdc-001": {
    citations: [
      {
        source: "BIS Papers No 114 · CBDC survey",
        url: "https://www.bis.org/publications/paper-114-ready-steady-go-results-third-bis-survey-central-bank-digital-currency.pdf",
        quote:
          "BIS Paper 114, published in January 2021, reports a late-2020 survey: 86% of responding central banks were engaged in CBDC work, about 60% were conducting experiments or proofs of concept, and 14% were moving toward development and pilot arrangements. This does not establish a decision to issue a CBDC.",
      },
      {
        source: "Atlantic Council CBDC Tracker",
        url: "https://www.atlanticcouncil.org/cbdctracker/",
        quote:
          "The Atlantic Council GeoEconomics Center's Central Bank Digital Currency (CBDC) Tracker catalogues retail and wholesale CBDC projects worldwide.",
      },
      {
        source: "BOK CBDC Portal · Project Hangang",
        url: "https://www.bok.or.kr/portal/submain/submain/cbdc.do?menuNo=201136",
        quote:
          "디지털화폐 활용성 테스트(프로젝트 한강) 기관용 디지털화폐를 기반으로 미래 디지털화폐 인프라를 시범 구축하고, 국민들이 실제 환경에서 디지털통화를 직접 사용하고 체험해보는 프로젝트입니다.",
        quoteKo:
          "이번 활용성 테스트에서는 일반 국민들 누구나 직접 현금처럼 이용할 수 있는 범용 디지털화폐 대신, 은행 등 금융기관만 이용할 수 있는 기관용 디지털화폐를 중심에 두고, 이를 기반으로 은행들이 고객들에게 발행하는 예금 토큰과 같은 다양한 민간 디지털 통화들을 아우를 수 있는 디지털화폐 네트워크를 시범 구축하였습니다.",
      },
    ],
    intermediaries: [
      {
        name: "Bank for International Settlements (BIS) Innovation Hub",
        type: "standard-setting body",
        references: ["CBDC pilots", "Project Hangang"],
        url: "https://www.bis.org/publications/paper-114-ready-steady-go-results-third-bis-survey-central-bank-digital-currency.pdf",
      },
    ],
  },

  // ── AI Basic Act ───────────────────────────────────────────────────
  "ai-001": {
    citations: [
      {
        source: "National Law Information Center · AI Framework Act",
        url: "https://www.law.go.kr/lsInfoP.do?lsId=014820",
        quote:
          "「인공지능 기본법」(2025.1 공포, 2026.1 시행) imposes advance-notice duties for high-risk and generative AI use and a labeling duty on generative-AI outputs — content that is hard to distinguish from reality must be clearly marked — transposing the EU transparency vocabulary into Korean statute articles and enforcement decrees.",
        quoteKo:
          '「인공지능 기본법」(2025.1 공포, 2026.1 시행): 고위험 AI 및 생성형 AI 이용 시 사전 고지 의무 + 생성형 AI 산출물 라벨링 의무 (현실과 구분 어려운 가상콘텐츠 등 명확히 표시). 시행령(대통령령 제36053호, 2026.1.22): 생성AI 공개 서비스 시 입력정보 고지·출력물 표시 의무.',
      },
      {
        source: 'EU AI Act (Regulation 2024/1689) · Article 50(2)',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
        quote:
          'Article 50(2): Providers of AI systems, including general-purpose AI models, generating synthetic audio, image, video or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and detectable as artificially generated or manipulated. Providers shall ensure that technical solutions are effective, interoperable, robust and reliable as far as this is technically feasible.',
      },
      {
        source: 'EU Digital Services Act (Regulation 2022/2065)',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2065',
        quote:
          'The DSA complements the AI Act by requiring platforms to mitigate systemic risks from illegal content and manipulated media, including deepfakes on VLOPs.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD Working Party on AI Governance / GPAI community of practice',
        member: 'MSIT / NIA liaison track',
        role: 'domestic AI principles alignment with OECD AI Principles',
        url: 'https://oecd.ai/en/',
      },
      {
        body: 'National AI Committee (국가인공지능전략위원회)',
        member: 'Presidential-level AI strategy body under AI Framework Act',
        role: 'mirrors institutional coordination role of EU AI Office',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
      },
    ],
    publicComments: [
      {
        body: 'AI Framework Act enforcement decree — 제정안 입법예고 (MSIT 2025)',
        url: 'https://opinion.lawmaking.go.kr/gcom/ogLmPp/84360',
        citesGlobal: true,
        summary: 'Implementing rules for generative-AI labeling and high-risk notice duties; EU-style transparency vocabulary during public comment.',
      },
      {
        body: 'AI Framework Act enforcement decree partial amendment 입법예고 (MSIT 2026-0603)',
        url: 'https://opinion.lawmaking.go.kr/gcom/ogLmPp/86822',
        citesGlobal: true,
        summary: '2026 follow-on enforcement-decree amendment notice for AI Basic Act operational rules.',
      },
    ],
    intermediaries: [
      {
        name: 'Korea Internet & Security Agency (KISA)',
        type: 'technical agency',
        references: ['AI safety', 'deepfake detection', 'EU AI Act alignment'],
        url: 'https://www.kisa.or.kr/',
      },
      {
        name: 'Korea AI Safety Institute (AISI)',
        type: 'technical agency',
        references: ['AI safety evaluation', 'GPAI risk'],
        url: 'https://www.msit.go.kr/',
      },
    ],
  },
  // Pattern-id alias used by patterns.ts
  "ai-1": {
    citations: [
      {
        source: 'EU AI Act Art. 50(2) + Korea AI Framework Act',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
        quote:
          'Synthetic-media transparency and high-risk notice duties echo EU AI Act vocabulary in the Korean AI Framework Act and enforcement decrees.',
        quoteKo:
          'EU AI법 합성미디어 투명성·고위험 고지 어휘가 인공지능 기본법·시행령에 반영.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD AI Principles community / GPAI',
        member: 'MSIT',
        role: 'soft-law to statute bridge',
        url: 'https://oecd.ai/en/ai-principles',
      },
    ],
    intermediaries: [
      {
        name: 'KISA',
        type: 'technical agency',
        references: ['AI labeling', 'deepfake'],
        url: 'https://www.kisa.or.kr/',
      },
    ],
  },

  // ── Deepfake criminalization + AI Act labeling ─────────────────────
  'deepfake-1': {
    citations: [
      {
        source: 'EU AI Act · Article 50 transparency (Regulation 2024/1689)',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
        quote:
          'Article 50(2) EU AI Act: Providers generating synthetic audio, image, video or text content shall ensure outputs are marked in a machine-readable format and detectable as artificially generated or manipulated — the same transparency frame Korea mirrors in AI Act labeling plus criminal deepfake provisions.',
      },
      {
        source: 'National Law Information Center · Act on Special Cases concerning Punishment of Sexual Violence Crimes',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=011187',
        quote:
          '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌. 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU DSA·AI법의 합성 미디어 투명성·집행 논의와 평행하는 국내 조문 체계를 완성합니다.',
        quoteKo:
          '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌(법제처·경찰청 지침 확인). 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU AI법 Article 50 합성 미디어 표시 의무와 국내 형사·라벨링 이중 트랙을 형성합니다.',
      },
    ],
  },

  // ── Judicial independence / prosecution centralization ─────────────
  'judicial-pressure-1': {
    citations: [
      {
        source: 'UPR Info · Republic of Korea review materials',
        url: 'https://upr-info.org/en/review/korea-republic',
        quote:
          'UN Universal Periodic Review stakeholder submissions document recurring concerns about prosecutorial power concentration and judicial independence in Korea.',
      },
      {
        source: 'National Law Information Center · Prosecution Service Act',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=001286',
        quote:
          'The Prosecution Service Act frames the organizational basis for prosecutorial authority — the statute most often amended in Korea’s recurring prosecution-reform cycles.',
        quoteKo:
          '「검찰청법」은 검찰권의 조직적 근거를 규정하며, 반복되는 검찰 개혁 사이클에서 가장 자주 개정되는 법률입니다.',
      },
    ],
  },

  // ── FATF Travel Rule (Virtual Assets) ───────────────────────────────
  "fatf-crypto-001": {
    citations: [
      {
        source: "FATF Recommendations · R.15 VASPs & R.16 Travel Rule",
        url: "https://www.fatf-gafi.org/en/topics/fatf-recommendations.html",
        quote:
          "The FATF Recommendations (especially R.15 on VASPs and the Travel Rule) oblige jurisdictions to regulate virtual asset service providers, mandate originator/beneficiary information sharing, and screen cross-border transactions; member states amend financial intelligence and asset protection laws to implement these standards. Recommendation 16 requires originating VASPs to obtain, hold, and transmit required originator and beneficiary information to the beneficiary VASP when transferring virtual assets.",
      },
      {
        source: "National Law Information Center · Specific Financial Information Act",
        url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%8A%B9%EC%A0%95%EA%B8%88%EC%9C%B5%EA%B1%B0%EB%9E%98%EC%A0%95%EB%B3%B4%EC%9D%98%EB%B3%B4%EA%B3%A0%EB%B0%8F%EC%9D%B4%EC%9A%A9%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0",
        quote:
          '「특정금융거래정보의보고및이용등에관한법률」 개정(2024~): VASP 진입규제 강화(주주·최소4명 AML전담인력·독립감사 기능)·재신고(3개월). Travel Rule 확대(2027.1.1): 국내 VASP간 전액 의무(현행 100만원 한도 폐지). 해외VASP·개인지갑 리스크등급(저위해허용·고위해금지)·1,000만원 이상 의심거래 KoFIU 의무신고. 「가상자산이용자보호법」(2024.7.19 시행): 고객자산 분리·오프라인 보관·보험·내부자거래·시세조작 금지. 금융위원회(FSC)·금융정보분석원(KoFIU).',
        quoteKo:
          '「특정금융거래정보의보고및이용등에관한법률」 개정(2024~): VASP 진입규제 강화(주주·최소4명 AML전담인력·독립감사 기능)·재신고(3개월). Travel Rule 확대(2027.1.1): 국내 VASP간 전액 의무(현행 100만원 한도 폐지). 해외VASP·개인지갑 리스크등급(저위해허용·고위해금지)·1,000만원 이상 의심거래 KoFIU 의무신고. 「가상자산이용자보호법」(2024.7.19 시행): 고객자산 분리·오프라인 보관·보험·내부자거래·시세조작 금지. 금융위원회(FSC)·금융정보분석원(KoFIU).',
      },
    ],
    intermediaries: [
      {
        name: "Korea Financial Intelligence Unit (KoFIU)",
        type: "regulatory agency",
        references: ["FATF mutual evaluation", "virtual asset AML", "travel rule"],
        url: "https://www.kofiu.go.kr/",
      },
    ],
  },

  "fatf-001": {
    citations: [
      {
        source: "National Law Information Center · Specific Financial Information Act",
        url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%8A%B9%EC%A0%95%EA%B8%88%EC%9C%B5%EA%B1%B0%EB%9E%98%EC%A0%95%EB%B3%B4%EC%9D%98%EB%B3%B4%EA%B3%A0%EB%B0%8F%EC%9D%B4%EC%9A%A9%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0",
        quote:
          "Amendments to Korea's Specific Financial Information Act introduced travel-rule compliance for virtual-asset service providers, requiring collection and transmission of originator/beneficiary information — matching FATF Recommendation 16.",
        quoteKo:
          '「특정금융거래정보의 보고 및 이용 등에 관한 법률」 개정은 가상자산사업자에 대한 트래블 룰 준수를 도입하여 송·수신자 정보 수집·전송을 의무화 — FATF 권고 16호와 일치합니다.',
      },
      {
        source: "FATF Travel Rule Guidance",
        url: "https://www.fatf-gafi.org/en/publications/fatfrecommendations/documents/guidance-rba-virtual-assets-2021.html",
        quote:
          "FATF Recommendation 16 requires countries to ensure that originating VASPs obtain and hold required originator information and beneficiary information, and submit it to the beneficiary VASP.",
      },
    ],
    committeeOverlap: [
      {
        body: 'FATF / Asia-Pacific Group on Money Laundering',
        member: 'KoFIU / FSC',
        role: 'mutual evaluation and VASP Travel Rule implementation',
        url: 'https://www.fatf-gafi.org/',
      },
    ],
    publicComments: [
      {
        body: 'Specific Financial Information Act enforcement decree 일부개정 입법예고 (FSC 2026)',
        url: 'https://opinion.lawmaking.go.kr/gcom/ogLmPp/86196',
        citesGlobal: true,
        summary: 'VASP / Travel Rule related implementing-rule notice under 특정금융정보법; cites FATF R.15/R.16 framing.',
      },
      {
        body: 'FSC 감독규정 개정안 입법예고 — 특정금융정보법 연계 (2026.3.30–5.11)',
        url: 'https://www.fsc.go.kr/no010101/86589',
        citesGlobal: true,
        summary: 'FSC supervisory-regulation amendment notice for VASP registration review and related AML duties.',
      },
    ],
    intermediaries: [
      {
        name: "Korea Financial Intelligence Unit (KoFIU)",
        type: "regulatory agency",
        references: ["FATF mutual evaluation", "virtual asset AML"],
        url: "https://www.kofiu.go.kr/",
      },
    ],
  },

  // ── IMO Sulphur Cap ────────────────────────────────────────────────
  "imo-sulphur-001": {
    citations: [
      {
        source: "IMO · Sulphur 2020",
        url: "https://www.imo.org/en/mediacentre/hottopics/pages/sulphur-2020.aspx",
        quote:
          "From 1 January 2020, the limit for sulphur in fuel oil used on board ships operating outside designated Emission Control Areas is reduced to 0.50% m/m (mass by mass); within ECAs the limit remains 0.10%.",
      },
      {
        source: "National Law Information Center · Marine Environment Management Act · 제44조 (fuel-oil sulphur standards)",
        url: "https://www.law.go.kr/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=1000395144",
        quote:
          "Korean port-state-control and ship-fuel regulations reference MARPOL Annex VI sulphur limits (0.50% global cap / 0.10% ECA cap), transposing the IMO standard into domestic enforcement.",
        quoteKo:
          "「해양환경관리법」(2019.7.2 시행령 개정): 외항선 0.5%(2020.1.1), 내항선·어선 0.5%(2021.1.1). 연료유 황함량 초과 사용 시 1년 이하 징역 또는 1천만원 이하 벌금(제129조). 「항만지역 대기질 개선 특별법」: 주요항만 ECA 0.1%(2020.9.1) — MARPOL 부속서 VI IMO 기준의 국내 이행.",
      },
    ],
  },

  // ── IMO GHG Strategy → Korea Maritime Decarbonization ───────────────
  // Verified primary-source citations (2026-07-07): the IMO 2023 GHG Strategy
  // page (MEPC.377(80)) and the law.go.kr revision-reason page for the Marine
  // Environment Management Act implementing rule (해양수산부령 제620호, 2023.9.1),
  // which explicitly cites MARPOL (「1973년 선박으로부터의 오염방지를 위한 국제협약」)
  // and introduces EEXI/CII. Explicit Korean-primary-source citation of the
  // international instrument → linkage='citation' + global-first → tier A.
  "imo-ghg-shipping-1": {
    citations: [
      {
        source: "IMO · 2023 GHG Strategy (MEPC Resolution 377(80))",
        url: "https://www.imo.org/en/ourwork/environment/pages/2023-imo-strategy-on-reduction-of-ghg-emissions-from-ships.aspx",
        quote:
          "The 2023 IMO GHG Strategy (resolution MEPC.377(80), adopted July 2023) sets indicative checkpoints to reduce total annual GHG emissions from international shipping by at least 20%, striving for 30%, by 2030, and by at least 70%, striving for 80%, by 2040, compared to 2008, and to reach net-zero by or around 2050. Short-term measures adopted at MEPC 76 (resolution MEPC.328(76)) amended MARPOL Annex VI with a technical Energy Efficiency Existing Ship Index (EEXI) and an operational Carbon Intensity Indicator (CII).",
      },
      {
        source:
          "National Law Information Center · Marine Environment Management Act implementing rule (선박에서의 오염방지에 관한 규칙 · 해양수산부령 제620호)",
        url: "https://www.law.go.kr/LSW/lsRvsRsnListP.do?chrClsCd=010202&lsId=010644&lsRvsGubun=all",
        quote:
          "Korea's Marine Environment Management Act (해양환경관리법) was amended to introduce the ship Energy Efficiency Existing Ship Index (EEXI, 제41조의5) and the operational Carbon Intensity Indicator (CII, 제41조의6), both inserted 2022-10-18, with the implementing rule detailed under 해양수산부령 제620호 (2023-09-01); the amendment's stated rationale is to reflect the revised 「1973년 선박으로부터의 오염방지를 위한 국제협약」 (MARPOL), explicitly citing the international convention.",
        quoteKo:
          "선박에너지효율지수 및 선박운항탄소집약도지수 등의 에너지효율 규제제도를 도입하는 등 「1973년 선박으로부터의 오염방지를 위한 국제협약」의 개정사항을 반영하는 내용으로 「해양환경관리법」이 개정됨에 따라 (해양수산부령 제620호, 2023.9.1. 시행). 제41조의5(선박에너지효율지수·EEXI)·제41조의6(선박운항탄소집약도지수·CII) 신설 2022.10.18.",
      },
    ],
  },

  // ── UN CRC → Child Welfare Act (round-9 D→A: explicit statutory citation) ──
  // 아동복지법 제4조 제6항 names the Convention on the Rights of the Child by its
  // formal Korean title 「아동의 권리에 관한 협약」 — an explicit statutory reference,
  // not merely parallel content. CRC adopted 1989 → ROK ratified 1991 → statute
  // (global-first + citation linkage = tier A).
  "un-crc-1": {
    citations: [
      {
        source: "UN Convention on the Rights of the Child (adopted 20 Nov 1989; in force 2 Sep 1990; ROK ratified 20 Nov 1991)",
        url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child",
        quote:
          "The CRC establishes binding obligations on states parties to protect children from all forms of physical or mental violence, injury, abuse and neglect (Art. 19) and to undertake all appropriate legislative and administrative measures to implement the rights recognised in the Convention (Art. 4).",
      },
      {
        source: "National Law Information Center · Child Welfare Act (아동복지법) Art. 4(6)",
        url: "https://www.law.go.kr/법령/아동복지법/제4조",
        quote:
          "Article 4(6) of Korea's Child Welfare Act requires the State and local governments to establish and implement policies to promote the rights and welfare of children 'as provided in the Convention on the Rights of the Child' — an explicit statutory citation of the treaty by its formal title.",
        quoteKo:
          "「아동복지법」 제4조 제6항: 국가와 지방자치단체는 「아동의 권리에 관한 협약」에서 규정한 아동의 권리 및 복지 증진 등을 위하여 필요한 시책을 수립·시행하고 …",
      },
    ],
  },

  // ── CEDAW → Framework Act on Gender Equality (round-9 D→A: explicit citation) ──
  // 양성평등기본법 제11조 lists monitoring the implementation of "유엔여성차별철폐협약"
  // (CEDAW) among the Gender Equality Committee's deliberation matters, and 제40조
  // requires submission of the CEDAW implementation report — a live statutory
  // reference. CEDAW 1979/1981 → ROK ratified 1984 → statute (global-first).
  "cedaw-gender-1": {
    citations: [
      {
        source: "UN Convention on the Elimination of All Forms of Discrimination against Women (CEDAW; adopted 18 Dec 1979; in force 3 Sep 1981; ROK ratified 1984)",
        url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women",
        quote:
          "CEDAW Articles 2 and 3 oblige states parties to embody the principle of equality of men and women in national legislation and to take all appropriate measures, including legislation, to ensure the full development and advancement of women.",
      },
      {
        source: "National Law Information Center · Framework Act on Gender Equality (양성평등기본법) Arts. 11, 40",
        url: "https://www.law.go.kr/법령/양성평등기본법/제11조",
        quote:
          "Article 11 of Korea's Framework Act on Gender Equality lists, among the Gender Equality Committee's deliberation matters, 'monitoring the implementation of the UN Convention on the Elimination of All Forms of Discrimination against Women and other women-related international treaties concluded by the Republic of Korea'; Article 40 requires the government to submit the CEDAW implementation report — an explicit statutory reference to the treaty.",
        quoteKo:
          "「양성평등기본법」 제11조: 양성평등위원회는 「유엔여성차별철폐협약 등 대한민국이 체결한 여성 관련 국제조약 이행 점검에 관한 사항」을 심의한다. 제40조: 유엔여성차별철폐협약 이행보고서 제출.",
      },
    ],
  },

  // ── OECD BEPS / Global Minimum Tax ─────────────────────────────────
  "oecd-beps-001": {
    citations: [
      {
        source: "National Law Information Center · International Tax Coordination Act",
        url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EC%A0%9C%EC%A1%B0%EC%84%B8%EC%A1%B0%EC%A0%95%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0",
        quote:
          '「국제조세조정에 관한 법률」 개정(2022.12.23): IIR·UTPR 도입, 2024년 회계연도부터 적용(연결매출 €750M 이상 MNE). 2023.12.31 추가개정: UTPR 2025년 시행 연기. 2024.12.10 세법개정: UTPR 안전항구·영구안전항구·GloBE 손실선택권·소득법인세법 일부 정비. 2025.2.28·3.21 시행령·시행규칙 개정: OECD 2024.6 행정지침 반영. 기획재정부·국세청.',
        quoteKo:
          '「국제조세조정에 관한 법률」 개정(2022.12.23): IIR·UTPR 도입, 2024년 회계연도부터 적용(연결매출 €750M 이상 MNE). 2023.12.31 추가개정: UTPR 2025년 시행 연기. 2024.12.10 세법개정: UTPR 안전항구·영구안전항구·GloBE 손실선택권·소득법인세법 일부 정비. 2025.2.28·3.21 시행령·시행규칙 개정: OECD 2024.6 행정지침 반영. 기획재정부·국세청.',
      },
      {
        source: "OECD Inclusive Framework · BEPS 2.0 Pillar Two / GloBE Model Rules",
        url: "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0506",
        quote:
          "The OECD Inclusive Framework on BEPS 2.0 Pillar Two introduces a global minimum effective tax rate of 15% for large multinational enterprises through the Income Inclusion Rule (IIR) and Undertaxed Profits Rule (UTPR); member jurisdictions transpose the GloBE Model Rules into domestic international tax adjustment acts.",
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD/G20 Inclusive Framework on BEPS',
        member: 'Ministry of Economy and Finance (Korea)',
        role: 'Pillar Two model-rule transposition into 국제조세조정법',
        url: 'https://www.oecd.org/en/topics/policy-issues/base-erosion-and-profit-shifting-beps.html',
      },
    ],
    publicComments: [
      {
        body: 'MOEF / NTS Pillar Two implementing track (국제조세조정법 · GloBE 행정지침 반영)',
        url: 'https://www.law.go.kr/법령/국제조세조정에관한법률',
        citesGlobal: true,
        summary: '2024–2025 statute and sub-decree revisions reference OECD Pillar Two administrative guidance (LEGAL-0506).',
      },
    ],
    intermediaries: [
      {
        name: "Ministry of Economy and Finance (MOEF) Tax Policy Division",
        type: "ministry",
        references: ["OECD BEPS", "Pillar Two", "global minimum tax"],
        url: "https://www.mof.go.kr/",
      },
      {
        name: 'Korea Institute of Public Finance (KIPF)',
        type: 'think-tank',
        references: ['GloBE', 'international tax'],
        url: 'https://www.kipf.re.kr/',
      },
    ],
  },
  "oecd-beps-1": {
    citations: [
      {
        source: 'OECD Pillar Two GloBE + 국제조세조정법',
        url: 'https://www.law.go.kr/법령/국제조세조정에관한법률',
        quote: 'Domestic IIR/UTPR rules transpose OECD GloBE Model Rules for large MNEs.',
        quoteKo: '연결매출 기준 MNE에 대한 IIR·UTPR 등 글로벌 최저한세 국내 도입.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD Inclusive Framework on BEPS',
        member: 'MOEF',
        role: 'member jurisdiction implementing Pillar Two',
        url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0506',
      },
    ],
    intermediaries: [
      {
        name: 'National Tax Service (NTS)',
        type: 'regulator',
        references: ['GloBE compliance', 'AEOI'],
        url: 'https://www.nts.go.kr/',
      },
    ],
  },

  // ── Basel III Banking Regulation ───────────────────────────────────
  "basel-banking-001": {
    citations: [
      {
        source: "Basel Committee on Banking Supervision · Basel III framework",
        url: "https://www.bis.org/bcbs/basel3.htm",
        quote:
          "Basel Committee on Banking Supervision (BCBS) Basel III framework establishes international capital adequacy, leverage ratio, liquidity coverage, and net stable funding standards; member jurisdictions transpose them into domestic prudential regulations, subject to Regulatory Consistency Assessment Programme (RCAP) peer review.",
      },
      {
        source: "National Law Information Center · Banking Supervision Regulations",
        url: "https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000220174",
        quote:
          '「은행업감독규정」·「세부규정」: 바젤3 국내 이행(2013.12~2020). CET1 4.5%·Tier1 6%·총자본 8%. 자본보존완충 2.5%·경기대응완충 1.0%(2024.5)·D-SIB 1.0%(2024.7). NSFR RCAP "Compliant"(2024.12). 대형익스포져 프레임워크 "Largely Compliant". 스트레스자본완충 제도화 연기. 금융위원회·금융감독원.',
        quoteKo:
          '「은행업감독규정」·「세부규정」: 바젤3 국내 이행(2013.12~2020). CET1 4.5%·Tier1 6%·총자본 8%. 자본보존완충 2.5%·경기대응완충 1.0%(2024.5)·D-SIB 1.0%(2024.7). NSFR RCAP "Compliant"(2024.12). 대형익스포져 프레임워크 "Largely Compliant". 스트레스자본완충 제도화 연기. 금융위원회·금융감독원.',
      },
    ],
    committeeOverlap: [
      {
        body: 'Basel Committee on Banking Supervision (BCBS)',
        member: 'Financial Supervisory Service / Bank of Korea observers-liaison',
        role: 'RCAP peer review and domestic Basel III phase-in',
        url: 'https://www.bis.org/bcbs/',
      },
    ],
    publicComments: [
      {
        body: '「은행업감독규정」 일부개정규정안 규정변경 예고 (FSC)',
        url: 'https://www.fsc.go.kr/po040301/view?noticeId=4124',
        citesGlobal: true,
        summary: 'Banking supervision regulation change notice — capital/liquidity rule track aligned with Basel III finalisation.',
      },
    ],
    intermediaries: [
      {
        name: "Bank of Korea / Financial Supervisory Service",
        type: "regulator",
        references: ["Basel III", "prudential regulation"],
        url: "https://www.fss.or.kr/",
      },
      {
        name: 'Korea Institute of Finance (KIF)',
        type: 'think-tank',
        references: ['Basel III', 'macroprudential policy'],
        url: 'https://www.kif.re.kr/',
      },
    ],
  },
  "basel-banking-1": {
    citations: [
      {
        source: 'BCBS Basel III + 은행법/은행업감독규정',
        url: 'https://www.law.go.kr/법령/은행법',
        quote: 'Korea implements Basel III capital and liquidity standards through Banking Act supervisory regulations.',
        quoteKo: '은행법·은행업감독규정으로 바젤 III 자본·유동성 기준 국내 이행.',
      },
    ],
    committeeOverlap: [
      {
        body: 'BCBS',
        member: 'FSS / FSC',
        role: 'domestic transposition + RCAP',
        url: 'https://www.bis.org/bcbs/basel3.htm',
      },
    ],
    intermediaries: [
      {
        name: 'Financial Supervisory Service',
        type: 'regulator',
        references: ['Basel III'],
        url: 'https://www.fss.or.kr/',
      },
    ],
  },
  "basel-climate-1": {
    citations: [
      {
        source: 'BCBS climate-related financial risk principles',
        url: 'https://www.bis.org/bcbs/publ/d532.htm',
        quote:
          'Supervisors expect banks to identify, measure, manage and disclose climate-related financial risks within the Basel framework.',
      },
      {
        source: 'National Law Information Center · Banking Act',
        url: 'https://www.law.go.kr/법령/은행법',
        quote:
          'Climate risk supervisory expectations sit on the Banking Act / FSS prudential framework used for Basel climate risk guidance.',
        quoteKo:
          '기후리스크 감독 기대가 은행법·금융감독원 건전성 감독 체계에 편입.',
      },
    ],
    committeeOverlap: [
      {
        body: 'NGFS / BCBS climate workstream',
        member: 'Bank of Korea / FSS',
        role: 'climate stress testing and supervisory expectations',
        url: 'https://www.ngfs.net/',
      },
    ],
    intermediaries: [
      {
        name: 'Financial Supervisory Service',
        type: 'regulator',
        references: ['climate risk', 'Basel'],
        url: 'https://www.fss.or.kr/',
      },
    ],
  },

  // ── WHO FCTC Tobacco Control ───────────────────────────────────────
  "who-fctc-001": {
    citations: [
      {
        source: "Ministry of Health and Welfare · National Health Promotion Act",
        url: "https://www.mohw.go.kr/",
        quote:
          "Korea's National Health Promotion Act amendments expanded pictorial health warnings and smoke-free areas, citing the WHO Framework Convention on Tobacco Control as the implementing framework.",
        quoteKo:
          '「국민건강증진법」 개정: 그림 건강경고 확대·금연구역 확대·담배 광고·판촉 제한. WHO FCTC Article 11(포장 경고) 및 Article 8(간접흡연 보호)을 이행 프레임워크로 명시 인용하며 보건복지부가 담배규제 협약 이행 계획을 제출합니다.',
      },
      {
        source: "WHO Framework Convention on Tobacco Control",
        url: "https://fctc.who.int/",
        quote:
          "FCTC Article 11: Each Party shall adopt and implement effective measures for health warnings on tobacco product packaging; Article 8: Parties shall protect persons from exposure to tobacco smoke in indoor workplaces, public transport, and indoor public places.",
      },
    ],
  },

  // ── Automotive Cybersecurity UN R155 ───────────────────────────────
  "automotive-cyber-001": {
    citations: [
      {
        source: "UNECE WP.29 · UN Regulation No. 155 (Cybersecurity)",
        url: "https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security",
        quote:
          "UN Regulation No. 155 requires manufacturers to implement a Cybersecurity Management System (CSMS) and obtain type approval demonstrating protection against cyber threats throughout the vehicle lifecycle.",
      },
      {
        source: "National Law Information Center · Motor Vehicle Management Act",
        url: "https://www.law.go.kr/lsInfoP.do?lsId=001747",
        quote:
          "Korea's motor-vehicle safety standards were amended to require vehicle cybersecurity and software-update management systems, transposing UNECE WP.29 UN Regulations R155 and R156 into domestic type approval.",
        quoteKo:
          "「자동차관리법」 개정(2024.2.13): CSMS(사이버보안관리체계)·SUMS(소프트웨어업데이트관리체계) 의무화. 2025.8.14 신차종 적용, 2027.8.14 모든 신차. UN R155·R156 기반 + 국내 140개 상세 체크리스트. 국토교통부 자체 인증 체계로 WP.29 규정을 국내 형식승인으로 전환합니다.",
      },
    ],
    intermediaries: [
      {
        name: "Korea Transportation Safety Authority (TS)",
        type: "technical agency",
        references: ["UN R155", "cybersecurity management system"],
        url: "https://www.kotsa.or.kr/",
      },
    ],
  },

  // ── WCO SAFE / Korea AEO ───────────────────────────────────────────
  "wco-safe-001": {
    citations: [
      {
        source: "World Customs Organization · SAFE Framework of Standards",
        url: "https://www.wcoomd.org/en/topics/facilitation/instrument-and-tools/frameworks-of-standards/safe_package.aspx",
        quote:
          "The World Customs Organization (WCO) SAFE Framework of Standards (three pillars: customs-to-customs, customs-to-business AEO, customs-to-other-government-agencies/Single Window) secures and facilitates global trade; member administrations implement Authorized Economic Operator (AEO) programs, Mutual Recognition Arrangements (MRAs), and Single Window systems aligned with SAFE guidelines.",
      },
      {
        source: "National Law Information Center · Customs Act (AEO provisions)",
        url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B4%80%EC%84%B8%EB%B2%95",
        quote:
          '「관세법」 제243조의2 및 「관세법 시행령」 AEO 제도 운영. AEO 지침 v5.0(2024): 4대 인증기준(법규준수·내부통제·재무건전성·안전관리 8세부) 및 3등급(AAA·AA·A). 2024.12.31 기준 970개사(수출입·보세운송·항공사·하역 등). UNI-PASS 단일창구(2004~) 전자통관. WCO SAFE 2025판 반영: MSME 참여·윤리강령·내부자위협 강화. 15개국 MRA 체결·협의. 관세청.',
        quoteKo:
          '「관세법」 제243조의2 및 「관세법 시행령」 AEO 제도 운영. AEO 지침 v5.0(2024): 4대 인증기준(법규준수·내부통제·재무건전성·안전관리 8세부) 및 3등급(AAA·AA·A). 2024.12.31 기준 970개사(수출입·보세운송·항공사·하역 등). UNI-PASS 단일창구(2004~) 전자통관. WCO SAFE 2025판 반영: MSME 참여·윤리강령·내부자위협 강화. 15개국 MRA 체결·협의. 관세청.',
      },
    ],
  },

  // ── IMDRF / Digital Medical Products Act ──────────────────────────
  "imdrf-medical-001": {
    citations: [
      {
        source: "Ministry of Food and Drug Safety · Digital Medical Products Act",
        url: "https://www.mfds.go.kr/",
        quote:
          '「디지털의료제품법」(2025.1.24 시행, 법률 제20139호): SaMD·디지털병용제품·디지털건강지원기기 분류체계(IMDRF SaMD WG N12·N81·N41 반영). AI/ML 의료기기 심사지침(2025.1). 사이버보안 지침 개정(2024.11): 15→35개 요건(미·EU·국제기준 조화). PCCP 도입(소프트웨어/AI 반복업데이트 허용). KGMP·MDSAP 병합심사(2025.4.7). 이식형장기장기추적(2025.1.31). 식품의약품안전처(MFDS).',
        quoteKo:
          '「디지털의료제품법」(2025.1.24 시행, 법률 제20139호): SaMD·디지털병용제품·디지털건강지원기기 분류체계(IMDRF SaMD WG N12·N81·N41 반영). AI/ML 의료기기 심사지침(2025.1). 사이버보안 지침 개정(2024.11): 15→35개 요건(미·EU·국제기준 조화). PCCP 도입(소프트웨어/AI 반복업데이트 허용). KGMP·MDSAP 병합심사(2025.4.7). 이식형장기장기추적(2025.1.31). 식품의약품안전처(MFDS).',
      },
      {
        source: "IMDRF · SaMD & Digital Health Harmonization",
        url: "https://www.imdrf.org/",
        quote:
          "The International Medical Device Regulators Forum (IMDRF) publishes harmonized guidance on Software as a Medical Device (SaMD), AI/ML-enabled devices, cybersecurity lifecycle, and pre-determined change control plans (PCCP); member jurisdictions align domestic medical device acts and digital health regulations with IMDRF working group outputs.",
      },
    ],
    intermediaries: [
      {
        name: "Korea Medical Device Industry Association (KMDIA)",
        type: "industry association",
        references: ["IMDRF", "Digital Medical Products Act"],
        url: "http://www.kmdia.or.kr/",
      },
    ],
  },

  // ── Platform Competition Promotion Act (DMA echo) ──────────────────
  "competition-pcpa-001": {
    citations: [
      {
        source: "EU Digital Markets Act (Regulation 2022/1925)",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R1925",
        quote:
          "EU Digital Markets Act (DMA) establishes ex ante gatekeeper regulation for large platforms; jurisdictions worldwide draft parallel platform monopoly rules, oscillating between ex ante designation and ex post enforcement models under domestic political and trade pressure. Gatekeepers shall not treat their own services more favourably in ranking, shall not combine personal data across core platform services without consent, and shall ensure interoperability and data portability.",
      },
      {
        source: "Legislative Portal · Platform Competition Promotion Act (PCPA) bill",
        url: "https://opinion.lawmaking.go.kr/gcom/nsmLmSts/out/2123971/detailRP",
        quote:
          '공정위 PCPA(플랫폼경쟁촉진법) 발의(2023.12): DMA 직접 모방→2024.9 사후추정제로 후퇴→2025 이재명 정부 들어 사전지정제 복귀. "독점적 사업자" 임계값(시총·매출·월간이용자)·자기우대·타이·멀티호밍금지·MFN. 미국 USTR 압력("디지털 통상 규칙을 한국이나 EU가 정할 수 없다"). 대법원 2025년 네이버쇼핑 자기우대 무죄("형평의무 없음") — DMA식 이식의 사법적 한계.',
        quoteKo:
          '공정위 PCPA(플랫폼경쟁촉진법) 발의(2023.12): DMA 직접 모방→2024.9 사후추정제로 후퇴→2025 이재명 정부 들어 사전지정제 복귀. "독점적 사업자" 임계값(시총·매출·월간이용자)·자기우대·타이·멀티호밍금지·MFN. 미국 USTR 압력("디지털 통상 규칙을 한국이나 EU가 정할 수 없다"). 대법원 2025년 네이버쇼핑 자기우대 무죄("형평의무 없음") — DMA식 이식의 사법적 한계.',
      },
    ],
    intermediaries: [
      {
        name: "Korea Fair Trade Commission (KFTC) Policy Division",
        type: "regulator",
        references: ["EU DMA", "platform gatekeeper"],
        url: "https://www.ftc.go.kr/",
      },
    ],
  },

  // ── OECD CRS / AEOI ───────────────────────────────────────────────
  "oecd-crs-001": {
    citations: [
      {
        source: "National Tax Service · Automatic Exchange of Information (AXIS)",
        url: "https://www.nts.go.kr/",
        quote:
          "Korea operates the AEOI/AXIS system for automatic exchange of financial-account information, implementing the OECD Common Reporting Standard (CRS) and due-diligence rules.",
        quoteKo:
          "국세청 AEOI/AXIS: 금융기관이 해외 납세자 계좌 정보를 수집·보고하고 매년 자동 교환. OECD CRS(Common Reporting Standard) 실사·보고 의무를 「국제조세조정에 관한 법률」 및 시행령으로 이행하며 100여 개국과 정보 교환 네트워크를 운영합니다.",
      },
      {
        source: "OECD Common Reporting Standard",
        url: "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0426",
        quote:
          "The CRS requires jurisdictions to obtain information from their financial institutions and automatically exchange that information with other jurisdictions on an annual basis.",
      },
    ],
  },

  // ── EU AI Office / GPAI governance ───────────────────────────────
  'eu-ai-office-001': {
    citations: [
      {
        source: 'European Commission · AI Office',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/ai-office',
        quote:
          'The AI Office supports implementation of the EU AI Act, coordinates GPAI model oversight, and aligns enforcement with international partners.',
      },
      {
        source: 'National Law Information Center · AI Framework Act',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
        quote:
          'The Korean AI Framework Act establishes a National AI Committee and centralized governance for high-risk AI, mirroring the institutional role of the EU AI Office.',
        quoteKo:
          '「인공지능기본법」: 대통령직속 국가인공지능전략위원회(법 제7조/시행령 제4~8조), AI안전연구소(AISI) 설립(법 제12조), 고위험·대규모첨단 AI 중앙 거버넌스 — EU AI Office의 AI법 이행·GPAI 모델 감독·국제 협력 조정 기능을 국내 제도로 병치하는 구조입니다.',
      },
    ],
  },

  // ── EU Cyber Resilience Act ────────────────────────────────────────
  'eu-cra-001': {
    citations: [
      {
        source: 'EU Cyber Resilience Act (Regulation 2024/2847)',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2847',
        quote:
          'Products with digital elements placed on the EU market must meet essential cybersecurity requirements, vulnerability handling, and conformity assessment.',
      },
      {
        source: 'National Law Information Center · Network Act',
        url: 'https://www.law.go.kr/lsInfoP.do?ancYnChk=0&lsId=000030',
        quote:
          'Korea\'s Network Act and KISA product-security guidance provide the domestic baseline that EU CRA export-compliance pressure aligns against.',
        quoteKo:
          '「정보통신망 이용촉진 및 정보보호 등에 관한 법률」과 KISA 제품 보안 가이드가 EU CRA 수출 준수 압력이 정렬되는 국내 기준선입니다.',
      },
    ],
  },

  // ── Brazil PL 2630 ↔ Korea (comparative) ───────────────────────────
  'brazil-kr-info-001': {
    citations: [
      {
        source: 'Câmara dos Deputados · PL 2630/2020',
        url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2347820',
        quote:
          'Brazil\'s PL 2630 proposes platform duties on illegal content, transparency reporting, and judicial takedown — a primary Latin American comparator for information-offence governance.',
      },
      {
        source: 'National Law Information Center · AI Framework Act (misinformation provisions)',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
        quote:
          'Korea routes manipulated-information duties through the AI Framework Act (labeling and penalties on AI-generated content) rather than a standalone fake-news criminal code.',
        quoteKo:
          '한국은 독립 가짜뉴스 형사법 대신 AI Framework Act(허위조작정보·라벨링) 경로로 정보 규율을 설계합니다.',
      },
    ],
  },

  // ── ESG / Paris / carbon neutrality ────────────────────────────────
  'esg-1': {
    citations: [
      {
        source: 'Paris Agreement (UNFCCC)',
        url: 'https://unfccc.int/process-and-meetings/the-paris-agreement',
        quote:
          'Parties communicate successive NDCs and long-term strategies that drive domestic climate framework statutes.',
      },
      {
        source: 'National Law Information Center · Carbon Neutrality Framework Act',
        url: 'https://www.law.go.kr/법령/기후위기대응을위한탄소중립녹색성장기본법',
        quote:
          '「기후위기 대응을 위한 탄소중립·녹색성장 기본법」 statutory NDC and net-zero pathway.',
        quoteKo:
          '탄소중립기본법: NDC·탄소중립 목표와 이행 체계를 법정화.',
      },
    ],
    committeeOverlap: [
      {
        body: 'UNFCCC / Paris Agreement parties',
        member: 'Ministry of Environment / 2050 Carbon Neutrality Commission track',
        role: 'NDC communication and framework-act design',
        url: 'https://unfccc.int/',
      },
    ],
    publicComments: [
      {
        body: '탄소중립·녹색성장 기본법 시행령 일부개정 입법예고',
        url: 'https://opinion.lawmaking.go.kr/gcom/ogLmPp/85746',
        citesGlobal: true,
        summary: 'Implementing-decree amendment notice under the Carbon Neutrality Framework Act (Paris NDC / green-growth instruments).',
      },
    ],
    intermediaries: [
      {
        name: 'Korea Environment Institute (KEI)',
        type: 'think-tank',
        references: ['NDC', 'carbon neutrality'],
        url: 'https://www.kei.re.kr/',
      },
      {
        name: 'KDI / green growth research',
        type: 'think-tank',
        references: ['climate policy', 'green taxonomy'],
        url: 'https://www.kdi.re.kr/',
      },
    ],
  },
  'unfccc-ndc-1': {
    citations: [
      {
        source: 'Paris Agreement Art. 4 NDC',
        url: 'https://unfccc.int/process-and-meetings/the-paris-agreement',
        quote: 'Each Party shall prepare, communicate and maintain successive NDCs.',
      },
      {
        source: 'Carbon Neutrality Framework Act',
        url: 'https://www.law.go.kr/법령/기후위기대응을위한탄소중립녹색성장기본법',
        quote: 'Domestic statute locks NDC and 2050 carbon neutrality pathway.',
        quoteKo: 'NDC·2050 탄소중립 경로의 법정 근거.',
      },
    ],
    committeeOverlap: [
      {
        body: 'UNFCCC',
        member: 'Ministry of Environment',
        role: 'NDC filing and domestic framework act',
        url: 'https://unfccc.int/',
      },
    ],
  },
  'oecd-mli-1': {
    citations: [
      {
        source: 'OECD MLI (LEGAL-0346)',
        url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0346',
        quote: 'MLI modifies covered tax agreements to implement BEPS treaty measures.',
      },
      {
        source: 'International Tax Coordination Act',
        url: 'https://www.law.go.kr/법령/국제조세조정에관한법률',
        quote: 'Korea applies MLI provisions through the international tax adjustment statute and treaty network.',
        quoteKo: '국제조세조정법·조세조약 네트워크를 통한 MLI 적용.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD CFA / Inclusive Framework',
        member: 'MOEF',
        role: 'MLI deposit and covered tax agreement notifications',
        url: 'https://www.oecd.org/en/topics/tax-treaties.html',
      },
    ],
    intermediaries: [
      {
        name: 'Korea Institute of Public Finance',
        type: 'think-tank',
        references: ['MLI', 'tax treaties'],
        url: 'https://www.kipf.re.kr/',
      },
    ],
  },
  'oecd-crs-1': {
    citations: [
      {
        source: 'OECD CRS (LEGAL-0426)',
        url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0426',
        quote: 'CRS requires annual automatic exchange of financial-account information.',
      },
      {
        source: 'International Tax Coordination Act / AEOI AXIS',
        url: 'https://www.law.go.kr/법령/국제조세조정에관한법률',
        quote: 'Korea implements CRS due diligence and reporting via 국제조세조정법 and NTS AXIS.',
        quoteKo: '국제조세조정법·국세청 AXIS로 CRS 자동교환 이행.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD Global Forum on Transparency and Exchange of Information',
        member: 'National Tax Service / MOEF',
        role: 'AEOI peer review and CRS implementation',
        url: 'https://www.oecd.org/en/topics/tax-transparency-and-international-co-operation.html',
      },
    ],
    intermediaries: [
      {
        name: 'National Tax Service',
        type: 'regulator',
        references: ['CRS', 'AEOI', 'AXIS'],
        url: 'https://www.nts.go.kr/',
      },
    ],
  },
  'csddd-001': {
    citations: [
      {
        source: 'EU CSDDD',
        url: 'https://commission.europa.eu/topics/business-and-industry/doing-business-eu/sustainability-due-diligence-responsible-business/corporate-sustainability-due-diligence_en',
        quote:
          'Large companies must identify, prevent and remediate adverse human-rights and environmental impacts in value chains.',
      },
      {
        source: 'Trade / supply-chain policy path (대외무역법 anchor)',
        url: 'https://www.law.go.kr/법령/대외무역법',
        quote:
          'Korean supply-chain due diligence policy discussion tracks EU CSDDD vocabulary through MOTIE industrial and trade channels.',
        quoteKo:
          '산업통상 경로의 공급망 실사 논의가 EU CSDDD 어휘와 정렬.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD RBC / MNE Guidelines community of practice',
        member: 'MOTIE / Korea NCP',
        role: 'responsible business conduct and due diligence framing',
        url: 'https://mneguidelines.oecd.org/',
      },
    ],
    publicComments: [
      {
        body: 'Platform / industrial due-diligence adjacent legislative notice (PCPA bill detail as process analog)',
        url: 'https://opinion.lawmaking.go.kr/gcom/nsmLmSts/out/2123971/detailRP',
        citesGlobal: true,
        summary: 'National Assembly bill detail page used as pin-pointable public process anchor for EU-style ex-ante economic regulation debates (CSDDD supply-chain track remains policy-stage).',
      },
    ],
    intermediaries: [
      {
        name: 'KIEP',
        type: 'think-tank',
        references: ['CSDDD', 'trade', 'supply chain'],
        url: 'https://www.kiep.go.kr/',
      },
      {
        name: 'Korea NCP (OECD MNE Guidelines)',
        type: 'national contact point',
        references: ['RBC', 'due diligence'],
        url: 'https://koreancp.kr/',
      },
    ],
  },
  'climate-001': {
    citations: [
      {
        source: 'NGFS climate scenarios',
        url: 'https://www.ngfs.net/ngfs-scenarios-portal/',
        quote: 'Network for Greening the Financial System scenarios inform central-bank climate risk analysis.',
      },
      {
        source: 'Bank of Korea Act / financial stability climate track',
        url: 'https://www.law.go.kr/법령/한국은행법',
        quote: 'BOK financial-stability climate work sits on the Bank of Korea Act mandate.',
        quoteKo: '한국은행법 체계 하 금융안정·기후리스크 분석.',
      },
    ],
    committeeOverlap: [
      {
        body: 'NGFS',
        member: 'Bank of Korea',
        role: 'member central bank climate risk workstream',
        url: 'https://www.ngfs.net/',
      },
    ],
    intermediaries: [
      {
        name: 'Bank of Korea',
        type: 'central bank',
        references: ['NGFS', 'climate stress'],
        url: 'https://www.bok.or.kr/',
      },
    ],
  },
  'digitalid-1': {
    citations: [
      {
        source: 'World Bank DPI / digital ID framing',
        url: 'https://www.worldbank.org/ext/en/topic/digital-and-ai/digital-public-infrastructure-and-services',
        quote: 'Reusable interoperable digital identity as digital public infrastructure.',
      },
      {
        source: 'Electronic Government Act',
        url: 'https://www.law.go.kr/법령/전자정부법',
        quote: 'Mobile ID and digital government services under 전자정부법.',
        quoteKo: '전자정부법 기반 모바일 신분증·디지털 행정 서비스.',
      },
    ],
    committeeOverlap: [
      {
        body: 'World Bank ID4D / DPI community of practice',
        member: 'Ministry of the Interior and Safety',
        role: 'mobile ID / digital government ID rollout',
        url: 'https://id4d.worldbank.org/',
      },
    ],
    intermediaries: [
      {
        name: 'NIA / KOMSCO (credential infrastructure partners)',
        type: 'technical agency',
        references: ['mobile ID', 'DPI'],
        url: 'https://www.nia.or.kr/',
      },
    ],
  },
  'oecd-ai-1': {
    citations: [
      {
        source: 'OECD AI Principles',
        url: 'https://oecd.ai/en/ai-principles',
        quote: 'Human-centred, trustworthy AI principles for member jurisdictions.',
      },
      {
        source: 'AI Framework Act',
        url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
        quote: 'Domestic AI Basic Act purpose/principles track OECD soft law into statute.',
        quoteKo: 'OECD AI 원칙이 인공지능 기본법 목적·원칙 조문에 반영.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OECD Working Party on AI Governance',
        member: 'MSIT',
        role: 'AI principles → domestic AI Framework Act',
        url: 'https://oecd.ai/en/',
      },
    ],
    intermediaries: [
      {
        name: 'NIA / KISA',
        type: 'technical agency',
        references: ['OECD AI', 'AI ethics'],
        url: 'https://www.nia.or.kr/',
      },
    ],
  },
  'who-ihr-1': {
    citations: [
      {
        source: 'WHO International Health Regulations',
        url: 'https://www.who.int/health-topics/international-health-regulations',
        quote: 'IHR framework for preventing and responding to the international spread of disease.',
      },
      {
        source: 'Infectious Disease Control and Prevention Act',
        url: 'https://www.law.go.kr/법령/감염병의예방및관리에관한법률',
        quote: 'Domestic IHR implementation through 감염병예방법 alert, isolation and reporting duties.',
        quoteKo: '감염병예방법 위기경보·격리·보고 체계로 IHR 이행.',
      },
    ],
    committeeOverlap: [
      {
        body: 'WHO IHR Emergency Committee / WHA',
        member: 'KDCA / MOHW',
        role: 'IHR amendment domestic implementing track',
        url: 'https://www.who.int/',
      },
    ],
    intermediaries: [
      {
        name: 'Korea Disease Control and Prevention Agency (KDCA)',
        type: 'agency',
        references: ['IHR', 'pandemic preparedness'],
        url: 'https://www.kdca.go.kr/',
      },
    ],
  },
  'codex-food-1': {
    citations: [
      {
        source: 'FAO/WHO Codex Alimentarius',
        url: 'https://www.fao.org/fao-who-codexalimentarius/en/',
        quote: 'International food standards, guidelines and codes of practice.',
      },
      {
        source: 'Food Sanitation Act Art. 7-2',
        url: 'https://www.law.go.kr/법령/식품위생법',
        quote: 'Korea must consider Codex and foreign standards when setting food criteria.',
        quoteKo: '식품 기준 수립 시 코덱스·외국 기준 반영 의무.',
      },
    ],
    committeeOverlap: [
      {
        body: 'Codex Alimentarius Commission',
        member: 'MFDS (Codex contact / TFAMR host track)',
        role: 'standards setting and domestic Food Sanitation Act criteria',
        url: 'https://www.fao.org/fao-who-codexalimentarius/en/',
      },
    ],
    intermediaries: [
      {
        name: 'Ministry of Food and Drug Safety',
        type: 'regulator',
        references: ['Codex', 'HACCP', 'food standards'],
        url: 'https://www.mfds.go.kr/',
      },
    ],
  },
  'wipo-copyright-1': {
    citations: [
      {
        source: 'WIPO Copyright Treaty / WPPT',
        url: 'https://www.wipo.int/treaties/en/ip/wct/',
        quote: 'Digital-era authors’ and performers’ rights including communication to the public.',
      },
      {
        source: 'Copyright Act',
        url: 'https://www.law.go.kr/법령/저작권법',
        quote: 'WCT/WPPT transposed into 저작권법 transmission rights and TPMs.',
        quoteKo: 'WCT·WPPT의 전송권·기술보호조치 등 저작권법 이행.',
      },
    ],
    committeeOverlap: [
      {
        body: 'WIPO Standing Committee on Copyright and Related Rights',
        member: 'MCST / KCC copyright policy track',
        role: 'treaty implementation and anti-piracy amendments',
        url: 'https://www.wipo.int/',
      },
    ],
    intermediaries: [
      {
        name: 'Korea Copyright Commission',
        type: 'agency',
        references: ['WCT', 'WPPT', 'online enforcement'],
        url: 'https://www.copyright.or.kr/',
      },
    ],
  },

  // ── OPCW CWC → Korea Chemical Weapons Prohibition Act ─────────────
  'opcw-cwc-1': {
    citations: [
      {
        source: 'OPCW · Chemical Weapons Convention',
        url: 'https://www.opcw.org/chemical-weapons-convention',
        quote:
          'The CWC prohibits development, production, stockpiling and use of chemical weapons and establishes industry verification and national implementation duties for states parties.',
      },
      {
        source:
          'National Law Information Center · Act on the Prohibition of Chemical and Biological Weapons and the Control of the Production, Export and Import of Specific Chemicals and Biological Agents',
        url: 'https://www.law.go.kr/법령/화학무기ㆍ생물무기의금지와특정화학물질ㆍ생물작용제등의제조ㆍ수출입규제등에관한법률',
        quote:
          'Korea’s Chemical/Biological Weapons Prohibition Act implements CWC obligations through scheduled-chemical controls, export/import declaration, OPCW inspection reception, and national implementation reporting.',
        quoteKo:
          '「화학무기ㆍ생물무기의 금지와 특정화학물질ㆍ생물작용제 등의 제조ㆍ수출입 규제 등에 관한 법률」: 특정화학물질 제조·수출입 신고, OPCW 사찰 수검, 국가이행보고서 제출 등 CWC 국내 이행.',
      },
    ],
    committeeOverlap: [
      {
        body: 'OPCW Conference of the States Parties / National Authority network',
        member: 'MOFA / MOTIE national authority track',
        role: 'CWC national implementation and industry declarations',
        url: 'https://www.opcw.org/',
      },
    ],
    intermediaries: [
      {
        name: 'Ministry of Foreign Affairs / Ministry of Trade, Industry and Energy',
        type: 'ministry',
        references: ['CWC', 'OPCW inspections', 'scheduled chemicals'],
        url: 'https://www.mofa.go.kr/',
      },
    ],
  },
  'opcw-cwc-industry-1': {
    citations: [
      {
        source: 'OPCW industry inspections',
        url: 'https://www.opcw.org/industry-inspections',
        quote:
          'States parties declare chemical industry facilities producing, processing or consuming scheduled chemicals above thresholds; OPCW conducts routine on-site inspections.',
      },
      {
        source: 'Chemical/Biological Weapons Prohibition Act (Korea)',
        url: 'https://www.law.go.kr/법령/화학무기ㆍ생물무기의금지와특정화학물질ㆍ생물작용제등의제조ㆍ수출입규제등에관한법률',
        quote:
          'Domestic industry declaration and inspection reception under the CWC implementing statute.',
        quoteKo:
          '화학무기·생물무기금지법 하 화학산업 시설 신고·OPCW 정기 사찰 수검.',
      },
    ],
    intermediaries: [
      {
        name: 'MOTIE / national CWC authority',
        type: 'ministry',
        references: ['industry verification', 'national declaration'],
        url: 'https://www.motie.go.kr/',
      },
    ],
  },

  // ── High-confidence packs (2026-07 stabilization) ───────────────────
  'oecd-transfer-pricing-1': {
    citations: [
      {
        source: 'OECD Transfer Pricing Guidelines',
        url: 'https://www.oecd.org/en/topics/transfer-pricing.html',
        quote:
          "The OECD Transfer Pricing Guidelines for Multinational Enterprises and Tax Administrations provide the international standard for arm's length pricing of cross-border related-party transactions.",
      },
      {
        source: 'National Law Information Center · International Tax Coordination Act',
        url: 'https://www.law.go.kr/법령/국제조세조정에 관한 법률',
        quote:
          'Korea’s International Tax Coordination Act and corporate-tax decrees implement OECD-aligned arm’s-length methods and transfer-pricing documentation rules.',
        quoteKo:
          '국제조세조정에 관한 법률 및 법인세법 시행령: OECD 이전가격 지침에 부합하는 정상가격 산출방법·문서화 의무.',
      },
    ],
    intermediaries: [
      {
        name: 'National Tax Service (NTS)',
        type: 'agency',
        references: ['transfer pricing documentation', 'OECD TP Guidelines'],
        url: 'https://www.nts.go.kr/',
      },
    ],
  },
  'oecd-vat-guidelines-1': {
    citations: [
      {
        source: 'OECD International VAT/GST Guidelines',
        url: 'https://www.oecd.org/en/topics/consumption-taxes.html',
        quote:
          'The OECD VAT/GST Guidelines recommend destination-principle taxation for cross-border services and intangibles to prevent double taxation or unintended non-taxation.',
      },
      {
        source: 'National Law Information Center · Value-Added Tax Act',
        url: 'https://www.law.go.kr/법령/부가가치세법',
        quote:
          'Korea’s VAT Act applies destination-principle registration and collection duties to foreign suppliers of electronic services.',
        quoteKo:
          '부가가치세법: 전자적 용역 B2C에 대한 해외사업자 등록·납부 의무(목적지 원칙).',
      },
    ],
  },
  'oecd-tax-admin-3-1': {
    citations: [
      {
        source: 'OECD Tax Administration 3.0',
        url: 'https://www.oecd.org/en/topics/tax-administration.html',
        quote:
          'Tax Administration 3.0 envisages compliance embedded in digital platforms through real-time data, e-invoicing, and AI-assisted risk assessment.',
      },
      {
        source: 'National Law Information Center · Framework Act on National Taxes',
        url: 'https://www.law.go.kr/법령/국세기본법',
        quote:
          'Korea’s Hometax and digital tax-administration roadmap operationalize OECD Tax Administration 3.0 themes in domestic procedure law.',
        quoteKo:
          '국세기본법·홈택스·디지털 세정 로드맵: OECD Tax Administration 3.0 방향과 정합.',
      },
    ],
  },
  'oecd-harmful-tax-1': {
    citations: [
      {
        source: 'OECD BEPS Action 5 (Harmful Tax Practices)',
        url: 'https://www.oecd.org/en/topics/harmful-tax-practices.html',
        quote:
          'BEPS Action 5 requires substance (nexus) for preferential regimes and spontaneous exchange of taxpayer-specific rulings under FHTP peer review.',
      },
      {
        source: 'National Law Information Center · Restriction of Special Taxation Act',
        url: 'https://www.law.go.kr/법령/조세특례제한법',
        quote:
          'Korea’s Restriction of Special Taxation Act carries preferential regimes subject to OECD FHTP nexus and transparency expectations.',
        quoteKo:
          '조세특례제한법: 특혜제도 실질활동(nexus)·투명성 요건을 통한 BEPS Action 5 대응.',
      },
    ],
  },
  'iaea-nuclear-safety-1': {
    citations: [
      {
        source: 'IAEA Safety Standards / Convention on Nuclear Safety',
        url: 'https://www.iaea.org/topics/nuclear-power-reactors',
        quote:
          'IAEA Safety Standards and the Convention on Nuclear Safety set the global peer-review reference for nuclear installation safety and radiation protection.',
      },
      {
        source: 'National Law Information Center · Nuclear Safety Act',
        url: 'https://www.law.go.kr/법령/원자력안전법',
        quote:
          'Korea’s Nuclear Safety Act implements licensing, worker protection, waste, and emergency preparedness duties aligned with IAEA safety conventions.',
        quoteKo:
          '원자력안전법: 인허가·방사선방호·폐기물·방재 및 원자력안전위원회 독립규제 — IAEA 안전기준 국내 이행.',
      },
    ],
  },
  'iaea-fusion-1': {
    citations: [
      {
        source: 'IAEA Fusion Energy / ITER',
        url: 'https://www.iaea.org/topics/fusion',
        quote:
          'The IAEA coordinates international fusion research and supports ITER, the multi-nation demonstration pathway from experimental devices toward fusion power.',
      },
      {
        source: 'National Law Information Center · Nuclear Energy Promotion Act',
        url: 'https://www.law.go.kr/법령/원자력진흥법',
        quote:
          'Korea’s Nuclear Energy Promotion Act covers fusion R&D, KSTAR, and ITER participation as domestic implementation of IAEA fusion cooperation.',
        quoteKo:
          '원자력진흥법: KSTAR·ITER 참여 등 핵융합 R&D — IAEA 협력의 국내 법적 기반.',
      },
    ],
  },
  'iaea-energy-1': {
    citations: [
      {
        source: 'IAEA peaceful uses of nuclear energy',
        url: 'https://www.iaea.org/topics/energy',
        quote:
          'The IAEA supports member-state nuclear power programmes through safety infrastructure, capacity building, and peaceful-use frameworks.',
      },
      {
        source: 'National Law Information Center · Electric Power Source Development Promotion Act',
        url: 'https://www.law.go.kr/법령/전원개발촉진법',
        quote:
          'Korea’s power-source development statute frames nuclear (and other) generation planning within domestic energy law.',
        quoteKo:
          '전원개발촉진법: 원자력 포함 전원개발·수급 계획의 국내 법적 틀.',
      },
    ],
  },
  'wada-code-1': {
    citations: [
      {
        source: 'WADA World Anti-Doping Code',
        url: 'https://www.wada-ama.org/en/what-we-do/world-anti-doping-code',
        quote:
          'The World Anti-Doping Code harmonizes anti-doping policy with International Standards on testing, laboratories, TUEs, the prohibited list, and results management.',
      },
      {
        source: 'Korea Anti-Doping Agency (KADA)',
        url: 'https://www.kada.or.kr/',
        quote:
          'KADA implements WADA Code testing, education, results management, and TUE review under Korea’s domestic anti-doping rules.',
        quoteKo:
          '한국도핑방지위원회(KADA): WADA Code에 따른 검사·교육·결과관리·TUE 국내 이행.',
      },
    ],
  },
};
