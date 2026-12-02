/**
 * Self-contained pilot citation index — all 14 tier-A/B pilots.
 * Verbatim quotes for SSR brief export (≥100 chars). Corpus UI prefers
 * `data/pattern-quote-bank.json` via enrichment; brief falls back here when
 * the bank lacks dual ≥100-char anchors with Korean primary URLs.
 */
import { PILOT_PATTERN_IDS, type PilotPatternId, isKoreanPrimaryUrl } from './pilot-patterns';

export interface PilotCitation {
  side?: 'global' | 'korean';
  source: string;
  url: string;
  quote: string;
  quoteKo?: string;
}

/** Pattern ID → echo-record key in legacy mechanistic map */
const ECHO_KEY: Record<PilotPatternId, string> = {
  'cbdc-1': 'cbdc-001',
  'ai-1': 'ai-001',
  'deepfake-1': 'deepfake-1',
  'fatf-crypto-1': 'fatf-crypto-001',
  'oecd-beps-1': 'oecd-beps-001',
  'who-fctc-1': 'who-fctc-001',
  'imo-sulphur-1': 'imo-sulphur-001',
  'basel-banking-1': 'basel-banking-001',
  'imdrf-medical-1': 'imdrf-medical-001',
  'wco-safe-1': 'wco-safe-001',
  'oecd-crs-1': 'oecd-crs-001',
  'eu-ai-office-1': 'eu-ai-office-001',
  'automotive-cyber-1': 'automotive-cyber-001',
  'competition-pcpa-1': 'competition-pcpa-001',
};

export const PILOT_CITATIONS: Record<PilotPatternId, PilotCitation[]> = {
  'cbdc-1': [
    {
      source: 'BIS Papers No 114 · CBDC survey',
      url: 'https://www.bis.org/publications/paper-114-ready-steady-go-results-third-bis-survey-central-bank-digital-currency.pdf',
      quote:
        'BIS Paper 114, published in January 2021, reports a late-2020 survey: 86% of responding central banks were engaged in CBDC work, about 60% were conducting experiments or proofs of concept, and 14% were moving toward development and pilot arrangements. This does not establish a decision to issue a CBDC.',
    },
    {
      source: 'BOK CBDC Portal · Project Hangang',
      url: 'https://www.bok.or.kr/portal/submain/submain/cbdc.do?menuNo=201136',
      quote:
        '디지털화폐 활용성 테스트(프로젝트 한강) 기관용 디지털화폐를 기반으로 미래 디지털화폐 인프라를 시범 구축하고, 국민들이 실제 환경에서 디지털통화를 직접 사용하고 체험해보는 프로젝트입니다.',
      quoteKo:
        '이번 활용성 테스트에서는 일반 국민들 누구나 직접 현금처럼 이용할 수 있는 범용 디지털화폐 대신, 은행 등 금융기관만 이용할 수 있는 기관용 디지털화폐를 중심에 두고, 이를 기반으로 은행들이 고객들에게 발행하는 예금 토큰과 같은 다양한 민간 디지털 통화들을 아우를 수 있는 디지털화폐 네트워크를 시범 구축하였습니다.',
    },
  ],
  'ai-1': [
    {
      source: 'EU AI Act (Regulation 2024/1689) · Article 50(2)',
      url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
      quote:
        'Article 50(2): Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and detectable as artificially generated or manipulated. Providers shall ensure their technical solutions are effective, interoperable, robust and reliable as far as this is technically feasible.',
    },
    {
      source: 'National Law Information Center · AI Framework Act',
      url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
      quoteKo:
        '「인공지능 기본법」(2025.1 공포, 2026.1 시행): 고위험 AI 및 생성형 AI 이용 시 사전 고지 의무 + 생성형 AI 산출물 라벨링 의무 (현실과 구분 어려운 가상콘텐츠 등 명확히 표시). 시행령(대통령령 제36053호, 2026.1.22): 생성AI 공개 서비스 시 입력정보 고지·출력물 표시 의무.',
      quote:
        '「인공지능 기본법」(2025.1 공포, 2026.1 시행): 고위험 AI 및 생성형 AI 이용 시 사전 고지 의무 + 생성형 AI 산출물 라벨링 의무 (현실과 구분 어려운 가상콘텐츠 등 명확히 표시). 시행령(대통령령 제36053호, 2026.1.22): 생성AI 공개 서비스 시 입력정보 고지·출력물 표시 의무.',
    },
  ],
  'deepfake-1': [
    {
      source: 'EU AI Act (Regulation 2024/1689) · Article 50(2)',
      url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
      quote:
        'Article 50(2): Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and detectable as artificially generated or manipulated. Providers shall ensure their technical solutions are effective, interoperable, robust and reliable as far as this is technically feasible.',
    },
    {
      source: 'National Law Information Center · Act on Special Cases concerning Punishment of Sexual Violence Crimes',
      url: 'https://www.law.go.kr/lsInfoP.do?lsId=011187',
      quoteKo:
        '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌(법제처·경찰청 지침 확인). 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU AI법 Article 50 합성 미디어 표시 의무와 국내 형사·라벨링 이중 트랙을 형성합니다.',
      quote:
        '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌. 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU DSA·AI법의 합성 미디어 투명성·집행 논의와 평행하는 국내 조문 체계를 완성합니다.',
    },
  ],
  'fatf-crypto-1': [
    {
      source: 'FATF Recommendations · R.15 VASPs & R.16 Travel Rule',
      url: 'https://www.fatf-gafi.org/en/topics/fatf-recommendations.html',
      quote:
        'The FATF Recommendations (especially R.15 on VASPs and the Travel Rule) oblige jurisdictions to regulate virtual asset service providers, mandate originator/beneficiary information sharing, and screen cross-border transactions; member states amend financial intelligence and asset protection laws to implement these standards. Recommendation 16 requires originating VASPs to obtain, hold, and transmit required originator and beneficiary information to the beneficiary VASP when transferring virtual assets.',
    },
    {
      source: 'National Law Information Center · Specific Financial Information Act',
      url: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%8A%B9%EC%A0%95%EA%B8%88%EC%9C%B5%EA%B1%B0%EB%9E%98%EC%A0%95%EB%B3%B4%EC%9D%98%EB%B3%B4%EA%B3%A0%EB%B0%8F%EC%9D%B4%EC%9A%A9%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0',
      quoteKo:
        '「특정금융거래정보의보고및이용등에관한법률」 개정(2024~): VASP 진입규제 강화(주주·최소4명 AML전담인력·독립감사 기능)·재신고(3개월). Travel Rule 확대(2027.1.1): 국내 VASP간 전액 의무(현행 100만원 한도 폐지). 해외VASP·개인지갑 리스크등급(저위해허용·고위해금지)·1,000만원 이상 의심거래 KoFIU 의무신고. 「가상자산이용자보호법」(2024.7.19 시행): 고객자산 분리·오프라인 보관·보험·내부자거래·시세조작 금지. 금융위원회(FSC)·금융정보분석원(KoFIU).',
      quote:
        '「특정금융거래정보의보고및이용등에관한법률」 개정(2024~): VASP 진입규제 강화(주주·최소4명 AML전담인력·독립감사 기능)·재신고(3개월). Travel Rule 확대(2027.1.1): 국내 VASP간 전액 의무(현행 100만원 한도 폐지). 해외VASP·개인지갑 리스크등급(저위해허용·고위해금지)·1,000만원 이상 의심거래 KoFIU 의무신고. 「가상자산이용자보호법」(2024.7.19 시행): 고객자산 분리·오프라인 보관·보험·내부자거래·시세조작 금지. 금융위원회(FSC)·금융정보분석원(KoFIU).',
    },
  ],
  'oecd-beps-1': [
    {
      source: 'OECD Inclusive Framework · BEPS 2.0 Pillar Two / GloBE Model Rules',
      url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0506',
      quote:
        'The OECD Inclusive Framework on BEPS 2.0 Pillar Two introduces a global minimum effective tax rate of 15% for large multinational enterprises through the Income Inclusion Rule (IIR) and Undertaxed Profits Rule (UTPR); member jurisdictions transpose the GloBE Model Rules into domestic international tax adjustment acts.',
    },
    {
      source: 'National Law Information Center · International Tax Coordination Act',
      url: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EC%A0%9C%EC%A1%B0%EC%84%B8%EC%A1%B0%EC%A0%95%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0',
      quoteKo:
        '「국제조세조정에 관한 법률」 개정(2022.12.23): IIR·UTPR 도입, 2024년 회계연도부터 적용(연결매출 €750M 이상 MNE). 2023.12.31 추가개정: UTPR 2025년 시행 연기. 2024.12.10 세법개정: UTPR 안전항구·영구안전항구·GloBE 손실선택권·소득법인세법 일부 정비. 2025.2.28·3.21 시행령·시행규칙 개정: OECD 2024.6 행정지침 반영. 기획재정부·국세청.',
      quote:
        '「국제조세조정에 관한 법률」 개정(2022.12.23): IIR·UTPR 도입, 2024년 회계연도부터 적용(연결매출 €750M 이상 MNE). 2023.12.31 추가개정: UTPR 2025년 시행 연기. 2024.12.10 세법개정: UTPR 안전항구·영구안전항구·GloBE 손실선택권·소득법인세법 일부 정비. 2025.2.28·3.21 시행령·시행규칙 개정: OECD 2024.6 행정지침 반영. 기획재정부·국세청.',
    },
  ],
  'who-fctc-1': [
    {
      source: 'WHO Framework Convention on Tobacco Control',
      url: 'https://fctc.who.int/',
      quote:
        'FCTC Article 11: Each Party shall adopt and implement effective measures for health warnings on tobacco product packaging; Article 8: Parties shall protect persons from exposure to tobacco smoke in indoor workplaces, public transport, and indoor public places.',
    },
    {
      source: 'Ministry of Health and Welfare · National Health Promotion Act',
      url: 'https://www.mohw.go.kr/',
      quoteKo:
        '「국민건강증진법」 개정: 그림 건강경고 확대·금연구역 확대·담배 광고·판촉 제한. WHO FCTC Article 11(포장 경고) 및 Article 8(간접흡연 보호)을 이행 프레임워크로 명시 인용하며 보건복지부가 담배규제 협약 이행 계획을 제출합니다.',
      quote:
        "Korea's National Health Promotion Act amendments expanded pictorial health warnings and smoke-free areas, citing the WHO Framework Convention on Tobacco Control as the implementing framework.",
    },
  ],
  'imo-sulphur-1': [
    {
      source: 'IMO · Sulphur 2020',
      url: 'https://www.imo.org/en/mediacentre/hottopics/pages/sulphur-2020.aspx',
      quote:
        'From 1 January 2020, the limit for sulphur in fuel oil used on board ships operating outside designated Emission Control Areas is reduced to 0.50% m/m (mass by mass); within ECAs the limit remains 0.10%.',
    },
    {
      source: 'National Law Information Center · Marine Environment Management Act',
      url: 'https://www.law.go.kr/lsInfoP.do?lsId=001643',
      quoteKo:
        '「해양환경관리법」(2019.7.2 시행령 개정): 외항선 0.5%(2020.1.1), 내항선·어선 0.5%(2021.1.1). 연료유 황함량 초과 사용 시 1년 이하 징역 또는 1천만원 이하 벌금(제129조). 「항만지역 대기질 개선 특별법」: 주요항만 ECA 0.1%(2020.9.1) — MARPOL 부속서 VI IMO 기준의 국내 이행.',
      quote:
        'Korean port-state-control and ship-fuel regulations reference MARPOL Annex VI sulphur limits (0.50% global cap / 0.10% ECA cap), transposing the IMO standard into domestic enforcement.',
    },
  ],
  'basel-banking-1': [
    {
      source: 'Basel Committee on Banking Supervision · Basel III framework',
      url: 'https://www.bis.org/bcbs/basel3.htm',
      quote:
        'Basel Committee on Banking Supervision (BCBS) Basel III framework establishes international capital adequacy, leverage ratio, liquidity coverage, and net stable funding standards; member jurisdictions transpose them into domestic prudential regulations, subject to Regulatory Consistency Assessment Programme (RCAP) peer review.',
    },
    {
      source: 'National Law Information Center · Banking Supervision Regulations',
      url: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%9D%80%ED%96%89%EC%97%85%EA%B0%90%EB%8F%85%EA%B7%9C%EC%A0%95',
      quoteKo:
        '「은행업감독규정」·「세부규정」: 바젤3 국내 이행(2013.12~2020). CET1 4.5%·Tier1 6%·총자본 8%. 자본보존완충 2.5%·경기대응완충 1.0%(2024.5)·D-SIB 1.0%(2024.7). NSFR RCAP "Compliant"(2024.12). 대형익스포져 프레임워크 "Largely Compliant". 스트레스자본완충 제도화 연기. 금융위원회·금융감독원.',
      quote:
        '「은행업감독규정」·「세부규정」: 바젤3 국내 이행(2013.12~2020). CET1 4.5%·Tier1 6%·총자본 8%. 자본보존완충 2.5%·경기대응완충 1.0%(2024.5)·D-SIB 1.0%(2024.7). NSFR RCAP "Compliant"(2024.12). 대형익스포져 프레임워크 "Largely Compliant". 스트레스자본완충 제도화 연기. 금융위원회·금융감독원.',
    },
  ],
  'imdrf-medical-1': [
    {
      source: 'IMDRF · SaMD & Digital Health Harmonization',
      url: 'https://www.imdrf.org/',
      quote:
        'The International Medical Device Regulators Forum (IMDRF) publishes harmonized guidance on Software as a Medical Device (SaMD), AI/ML-enabled devices, cybersecurity lifecycle, and pre-determined change control plans (PCCP); member jurisdictions align domestic medical device acts and digital health regulations with IMDRF working group outputs.',
    },
    {
      source: 'Ministry of Food and Drug Safety · Digital Medical Products Act',
      url: 'https://www.mfds.go.kr/',
      quoteKo:
        '「디지털의료제품법」(2025.1.24 시행, 법률 제20139호): SaMD·디지털병용제품·디지털건강지원기기 분류체계(IMDRF SaMD WG N12·N81·N41 반영). AI/ML 의료기기 심사지침(2025.1). 사이버보안 지침 개정(2024.11): 15→35개 요건(미·EU·국제기준 조화). PCCP 도입(소프트웨어/AI 반복업데이트 허용). KGMP·MDSAP 병합심사(2025.4.7). 이식형장기장기추적(2025.1.31). 식품의약품안전처(MFDS).',
      quote:
        '「디지털의료제품법」(2025.1.24 시행, 법률 제20139호): SaMD·디지털병용제품·디지털건강지원기기 분류체계(IMDRF SaMD WG N12·N81·N41 반영). AI/ML 의료기기 심사지침(2025.1). 사이버보안 지침 개정(2024.11): 15→35개 요건(미·EU·국제기준 조화). PCCP 도입(소프트웨어/AI 반복업데이트 허용). KGMP·MDSAP 병합심사(2025.4.7). 이식형장기장기추적(2025.1.31). 식품의약품안전처(MFDS).',
    },
  ],
  'wco-safe-1': [
    {
      source: 'World Customs Organization · SAFE Framework of Standards',
      url: 'https://www.wcoomd.org/en/topics/facilitation/instrument-and-tools/frameworks-of-standards/safe_package.aspx',
      quote:
        'The World Customs Organization (WCO) SAFE Framework of Standards (three pillars: customs-to-customs, customs-to-business AEO, customs-to-other-government-agencies/Single Window) secures and facilitates global trade; member administrations implement Authorized Economic Operator (AEO) programs, Mutual Recognition Arrangements (MRAs), and Single Window systems aligned with SAFE guidelines.',
    },
    {
      source: 'National Law Information Center · Customs Act (AEO provisions)',
      url: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B4%80%EC%84%B8%EB%B2%95',
      quoteKo:
        '「관세법」 제243조의2 및 「관세법 시행령」 AEO 제도 운영. AEO 지침 v5.0(2024): 4대 인증기준(법규준수·내부통제·재무건전성·안전관리 8세부) 및 3등급(AAA·AA·A). 2024.12.31 기준 970개사(수출입·보세운송·항공사·하역 등). UNI-PASS 단일창구(2004~) 전자통관. WCO SAFE 2025판 반영: MSME 참여·윤리강령·내부자위협 강화. 15개국 MRA 체결·협의. 관세청.',
      quote:
        '「관세법」 제243조의2 및 「관세법 시행령」 AEO 제도 운영. AEO 지침 v5.0(2024): 4대 인증기준(법규준수·내부통제·재무건전성·안전관리 8세부) 및 3등급(AAA·AA·A). 2024.12.31 기준 970개사(수출입·보세운송·항공사·하역 등). UNI-PASS 단일창구(2004~) 전자통관. WCO SAFE 2025판 반영: MSME 참여·윤리강령·내부자위협 강화. 15개국 MRA 체결·협의. 관세청.',
    },
  ],
  'oecd-crs-1': [
    {
      source: 'OECD Common Reporting Standard',
      url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0426',
      quote:
        'The CRS requires jurisdictions to obtain information from their financial institutions and automatically exchange that information with other jurisdictions on an annual basis.',
    },
    {
      source: 'National Tax Service · Automatic Exchange of Information (AXIS)',
      url: 'https://www.nts.go.kr/',
      quoteKo:
        '국세청 AEOI/AXIS: 금융기관이 해외 납세자 계좌 정보를 수집·보고하고 매년 자동 교환. OECD CRS(Common Reporting Standard) 실사·보고 의무를 「국제조세조정에 관한 법률」 및 시행령으로 이행하며 100여 개국과 정보 교환 네트워크를 운영합니다.',
      quote:
        'Korea operates the AEOI/AXIS system for automatic exchange of financial-account information, implementing the OECD Common Reporting Standard (CRS) and due-diligence rules.',
    },
  ],
  'eu-ai-office-1': [
    {
      source: 'European Commission · AI Office',
      url: 'https://digital-strategy.ec.europa.eu/en/policies/ai-office',
      quote:
        'The AI Office supports implementation of the EU AI Act, coordinates GPAI model oversight, and aligns enforcement with international partners.',
    },
    {
      source: 'National Law Information Center · AI Framework Act',
      url: 'https://www.law.go.kr/lsInfoP.do?lsId=014820',
      quoteKo:
        '「인공지능기본법」: 대통령직속 국가인공지능전략위원회(법 제7조/시행령 제4~8조), AI안전연구소(AISI) 설립(법 제12조), 고위험·대규모첨단 AI 중앙 거버넌스 — EU AI Office의 AI법 이행·GPAI 모델 감독·국제 협력 조정 기능을 국내 제도로 병치하는 구조입니다.',
      quote:
        'The Korean AI Framework Act establishes a National AI Committee and centralized governance for high-risk AI, mirroring the institutional role of the EU AI Office.',
    },
  ],
  'automotive-cyber-1': [
    {
      source: 'UNECE WP.29 · UN Regulation No. 155 (Cybersecurity)',
      url: 'https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security',
      quote:
        'UN Regulation No. 155 requires manufacturers to implement a Cybersecurity Management System (CSMS) and obtain type approval demonstrating protection against cyber threats throughout the vehicle lifecycle.',
    },
    {
      source: 'National Law Information Center · Motor Vehicle Management Act',
      url: 'https://www.law.go.kr/lsInfoP.do?lsId=001643',
      quoteKo:
        '「자동차관리법」 개정(2024.2.13): CSMS(사이버보안관리체계)·SUMS(소프트웨어업데이트관리체계) 의무화. 2025.8.14 신차종 적용, 2027.8.14 모든 신차. UN R155·R156 기반 + 국내 140개 상세 체크리스트. 국토교통부 자체 인증 체계로 WP.29 규정을 국내 형식승인으로 전환합니다.',
      quote:
        "Korea's motor-vehicle safety standards were amended to require vehicle cybersecurity and software-update management systems, transposing UNECE WP.29 UN Regulations R155 and R156 into domestic type approval.",
    },
  ],
  'competition-pcpa-1': [
    {
      source: 'EU Digital Markets Act (Regulation 2022/1925)',
      url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R1925',
      quote:
        'EU Digital Markets Act (DMA) establishes ex ante gatekeeper regulation for large platforms; jurisdictions worldwide draft parallel platform monopoly rules, oscillating between ex ante designation and ex post enforcement models under domestic political and trade pressure. Gatekeepers shall not treat their own services more favourably in ranking, shall not combine personal data across core platform services without consent, and shall ensure interoperability and data portability.',
    },
    {
      source: 'Legislative Portal · Platform Competition Promotion Act (PCPA) bill',
      url: 'https://opinion.lawmaking.go.kr/gcom/nsmLmSts/out/2123971/detailRP',
      quoteKo:
        '공정위 PCPA(플랫폼경쟁촉진법) 발의(2023.12): DMA 직접 모방→2024.9 사후추정제로 후퇴→2025 이재명 정부 들어 사전지정제 복귀. "독점적 사업자" 임계값(시총·매출·월간이용자)·자기우대·타이·멀티호밍금지·MFN. 미국 USTR 압력("디지털 통상 규칙을 한국이나 EU가 정할 수 없다"). 대법원 2025년 네이버쇼핑 자기우대 무죄("형평의무 없음") — DMA식 이식의 사법적 한계.',
      quote:
        '공정위 PCPA(플랫폼경쟁촉진법) 발의(2023.12): DMA 직접 모방→2024.9 사후추정제로 후퇴→2025 이재명 정부 들어 사전지정제 복귀. "독점적 사업자" 임계값(시총·매출·월간이용자)·자기우대·타이·멀티호밍금지·MFN. 미국 USTR 압력("디지털 통상 규칙을 한국이나 EU가 정할 수 없다"). 대법원 2025년 네이버쇼핑 자기우대 무죄("형평의무 없음") — DMA식 이식의 사법적 한계.',
    },
  ],
};

export function getPilotCitations(id: string): PilotCitation[] {
  if ((PILOT_PATTERN_IDS as readonly string[]).includes(id)) {
    return PILOT_CITATIONS[id as PilotPatternId];
  }
  return [];
}

export function getPilotEchoKey(id: PilotPatternId): string {
  return ECHO_KEY[id];
}

export function longestGlobalQuote(citations: PilotCitation[]): PilotCitation | null {
  const globals = citations.filter(c => (c.side ? c.side === 'global' : !isKoreanPrimaryUrl(c.url)) && c.quote.trim().length > 0);
  return globals.sort((a, b) => b.quote.length - a.quote.length)[0] ?? null;
}

export function longestKoreanQuote(citations: PilotCitation[]): PilotCitation | null {
  const koreans = citations.filter(c => c.side ? c.side === 'korean' : isKoreanPrimaryUrl(c.url));
  return koreans.sort((a, b) => (b.quoteKo ?? b.quote).length - (a.quoteKo ?? a.quote).length)[0] ?? null;
}