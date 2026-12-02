/**
 * Hand-curated Agenda Arcs for high-confidence patterns.
 * Purposes and stages are drawn only from each pattern’s existing bodies,
 * date chains, and primary source URLs — no invented institutions or years.
 */

import type { AgendaArc } from '@/lib/agenda-arc';

export const CURATED_AGENDA_ARCS: Record<string, AgendaArc> = {
  'oecd-transfer-pricing-1': {
    purpose:
      'Make cross-border related-party pricing follow the arm’s-length standard so tax bases stay in jurisdictions where value is created.',
    purposeKo:
      '특수관계자 간 국경 거래를 정상가격 원칙에 맞춰 과세소득이 가치 창출지에 남도록 하려는 목적.',
    startedWhere: 'OECD Transfer Pricing Guidelines',
    startedWhereKo: 'OECD 이전가격 지침',
    startedHow:
      'OECD published TP Guidelines (1995; updated 2022); Korea encoded methods in the International Tax Adjustment Act and revised NTS documentation guidance in 2023.',
    startedHowKo:
      'OECD 이전가격 지침(1995·2022 개정) → 국제조세조정법 정상가격 방법 → 2023 국세청 문서화 가이드라인 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1995–2022',
        title: 'OECD Transfer Pricing Guidelines',
        titleKo: 'OECD 이전가격 지침',
        summary: 'International arm’s-length methods for MNE related-party pricing.',
        summaryKo: '다국적기업 특수관계 거래의 국제 정상가격 기준.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/transfer-pricing.html',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea International Tax Adjustment Act TP rules',
        titleKo: '국제조세조정법 이전가격 규정',
        summary: 'Domestic law lists CUP, resale, cost-plus, profit-split, TNMM methods.',
        summaryKo: '비교가능제3자가격·재판매·원가가산·이익분할·거래순이익률법 등 규정.',
        where: 'NTS / MOEF',
        sourceUrl:
          'https://www.law.go.kr/법령/%EA%B5%AD%EC%A0%9C%EC%A1%B0%EC%84%B8%EC%A1%B0%EC%A0%95%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
      {
        kind: 'recommendation',
        year: '2023',
        title: 'NTS TP documentation guideline revision',
        titleKo: '국세청 이전가격 문서화 가이드라인 개정',
        summary: 'Korean guidance updated to reflect the 2022 OECD Guidelines.',
        summaryKo: 'OECD 2022 지침을 반영한 국내 문서화 가이드 개정.',
        where: 'National Tax Service',
      },
    ],
  },

  'oecd-vat-guidelines-1': {
    purpose:
      'Tax cross-border digital services where the consumer is located (destination principle) so foreign platforms cannot undercut domestic VAT.',
    purposeKo:
      '국경 간 전자적 용역을 소비지에서 과세(목적지 원칙)해 해외 플랫폼이 국내 VAT를 우회하지 못하게 하려는 목적.',
    startedWhere: 'OECD International VAT/GST Guidelines (2016)',
    startedWhereKo: 'OECD 국제 VAT/GST 지침(2016)',
    startedHow:
      'OECD destination-principle guidance; Korea imposed B2C e-services VAT registration on foreign suppliers (2015) and enforced against major IT firms (2019).',
    startedHowKo:
      'OECD 목적지 원칙 → 2015 해외사업자 전자적 용역 VAT → 2019 글로벌 IT 과세 집행.',
    stages: [
      {
        kind: 'soft_law',
        year: '2016',
        title: 'OECD International VAT/GST Guidelines',
        titleKo: 'OECD 국제 VAT/GST 지침',
        summary: 'Agreed principles for VAT on cross-border services and intangibles.',
        summaryKo: '국경 간 용역·무형자산 VAT 적용의 국제 합의 원칙.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/consumption-taxes.html',
      },
      {
        kind: 'legislation',
        year: '2015–2019',
        title: 'Korea VAT Act — electronic services / foreign suppliers',
        titleKo: '부가가치세법 — 전자적 용역·해외사업자',
        summary: 'Foreign B2C digital suppliers must register and remit Korean VAT.',
        summaryKo: '해외 B2C 디지털 공급자의 국내 VAT 등록·납부 의무.',
        where: 'NTS',
        sourceUrl: 'https://www.law.go.kr/법령/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95',
      },
    ],
  },

  'oecd-tax-admin-3-1': {
    purpose:
      'Embed tax compliance into digital platforms with real-time data and risk analytics so administration scales without paper-era friction.',
    purposeKo:
      '디지털 플랫폼·실시간 데이터·위험 분석으로 납세 순응을 내장해 종이 시대 마찰 없이 세정을 확장하려는 목적.',
    startedWhere: 'OECD Tax Administration 3.0 (2020)',
    startedWhereKo: 'OECD 세정 3.0(2020)',
    startedHow:
      'Korea launched Hometax early (2002); OECD later framed Tax Admin 3.0; Korea’s 2021 digital roadmap (AI selection, RTI, e-invoices) aligns with that vision.',
    startedHowKo:
      '2002 홈택스 → 2020 OECD 세정 3.0 → 2021 국세행정 디지털 전환 로드맵.',
    stages: [
      {
        kind: 'capability',
        year: '2002',
        title: 'Korea Hometax digital tax platform',
        titleKo: '홈택스 디지털 세정 플랫폼',
        summary: 'Early national e-filing rails that later Tax Admin 3.0 narratives assume.',
        summaryKo: '이후 세정 3.0 서사가 전제하는 조기 전자신고 레일.',
        where: 'NTS',
        sourceUrl: 'https://www.law.go.kr/법령/%EA%B5%AD%EC%84%B8%EA%B8%B0%EB%B3%B8%EB%B2%95',
      },
      {
        kind: 'soft_law',
        year: '2020',
        title: 'OECD Tax Administration 3.0',
        titleKo: 'OECD 세정 3.0',
        summary: 'Vision of compliance embedded in natural digital systems.',
        summaryKo: '일상 디지털 시스템에 납세 순응을 내장하는 비전.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/tax-administration.html',
      },
      {
        kind: 'recommendation',
        year: '2021',
        title: 'Korea digital tax administration roadmap',
        titleKo: '국세행정 디지털 전환 로드맵',
        summary: 'AI audit selection, RTI income rails, e-invoice mandates, MyData services.',
        summaryKo: 'AI 세무조사 선정·RTI·전자세금계산서·마이데이터 납세 서비스.',
        where: 'NTS / MOEF',
      },
    ],
  },

  'oecd-harmful-tax-1': {
    purpose:
      'Stop preferential tax regimes without real activity and force exchange of taxpayer rulings so harmful tax competition is disciplined.',
    purposeKo:
      '실질 활동 없는 특혜 조세 제도와 비밀 사전판정을 차단하고 정보 교환으로 유해 조세 경쟁을 규율하려는 목적.',
    startedWhere: 'OECD BEPS Action 5 (Harmful Tax Practices)',
    startedWhereKo: 'OECD BEPS Action 5(유해 조세 관행)',
    startedHow:
      'BEPS Action 5 nexus + spontaneous exchange standards; Korea added nexus to preferential regimes (2017) and runs exchange under the Restriction of Special Taxation Act framework.',
    startedHowKo:
      'BEPS Action 5 넥서스·자발적 정보교환 → 2017 특혜제도 실질활동 요건 → 조특법 체계 운영.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015',
        title: 'OECD BEPS Action 5',
        titleKo: 'OECD BEPS Action 5',
        summary: 'Nexus approach and compulsory spontaneous exchange on rulings.',
        summaryKo: '넥서스 접근과 사전판정 자발적 정보교환 의무.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/harmful-tax-practices.html',
      },
      {
        kind: 'legislation',
        year: '2017–2024',
        title: 'Korea Restriction of Special Taxation Act reforms',
        titleKo: '조세특례제한법 개혁',
        summary: 'Nexus for preferential regimes; spontaneous exchange operational.',
        summaryKo: '특혜제도 넥서스 도입·자발적 정보교환 운영.',
        where: 'MOEF / NTS',
        sourceUrl: 'https://www.law.go.kr/법령/%EC%A1%B0%EC%84%B8%ED%8A%B9%EB%A1%80%EC%A0%9C%ED%95%9C%EB%B2%95',
      },
    ],
  },

  'iaea-nuclear-safety-1': {
    purpose:
      'Bind nuclear facilities to a global safety reference so ionizing radiation risks to people and the environment stay under independent regulatory control.',
    purposeKo:
      '원자력 시설을 국제 안전기준에 묶어 이온화 방사선 위험을 독립 규제 아래 두려는 목적.',
    startedWhere: 'IAEA Safety Standards / Nuclear Safety Convention (1994)',
    startedWhereKo: 'IAEA 안전기준·원자력안전협약(1994)',
    startedHow:
      'Convention and IAEA standards → Korea Nuclear Safety Act (2011, amended 2024) for licensing, waste, emergency preparedness, NSSC powers.',
    startedHowKo:
      '협약·IAEA 기준 → 원자력안전법(2011·2024) 인허가·폐기물·방재·원안위.',
    stages: [
      {
        kind: 'soft_law',
        year: '1994',
        title: 'Nuclear Safety Convention / IAEA safety standards',
        titleKo: '원자력안전협약·IAEA 안전기준',
        summary: 'Global reference for protecting people and environment from ionizing radiation.',
        summaryKo: '이온화 방사선으로부터 사람·환경 보호의 국제 기준.',
        where: 'IAEA',
        sourceUrl: 'https://www.iaea.org/topics/nuclear-power-reactors',
      },
      {
        kind: 'legislation',
        year: '2011–2024',
        title: 'Korea Nuclear Safety Act',
        titleKo: '원자력안전법',
        summary: 'Licensing, radiation worker safety, waste, emergency response, NSSC authority.',
        summaryKo: '인허가·작업종사자·폐기물·방재·원자력안전위원회.',
        where: 'NSSC',
        sourceUrl: 'https://www.law.go.kr/법령/%EC%9B%90%EC%9E%90%EB%A0%A5%EC%95%88%EC%A0%84%EB%B2%95',
      },
    ],
  },

  'iaea-fusion-1': {
    purpose:
      'Build fusion R&D and ITER participation into national nuclear promotion law so Korea stays inside the international fusion experiment network.',
    purposeKo:
      '핵융합 R&D·ITER 참여를 원자력진흥법에 넣어 국제 핵융합 실험 네트워크에 남으려는 목적.',
    startedWhere: 'IAEA fusion coordination / ITER Agreement (2006)',
    startedWhereKo: 'IAEA 핵융합 협력·ITER 협정(2006)',
    startedHow:
      'ITER Agreement → Korea Nuclear Energy Promotion Act (2011) covering fusion R&D funds, KSTAR, ITER participation.',
    startedHowKo:
      'ITER 협정 → 원자력진흥법(2011) 핵융합 R&D·KSTAR·ITER.',
    stages: [
      {
        kind: 'capability',
        year: '2006–',
        title: 'ITER / international fusion experiment capability',
        titleKo: 'ITER·국제 핵융합 실험 역량',
        summary: 'Large-scale fusion experiment infrastructure coordinated via IAEA/ITER.',
        summaryKo: 'IAEA·ITER로 조정되는 대형 핵융합 실험 인프라.',
        where: 'IAEA / ITER',
        sourceUrl: 'https://www.iaea.org/topics/fusion',
      },
      {
        kind: 'legislation',
        year: '2011–2024',
        title: 'Korea Nuclear Energy Promotion Act',
        titleKo: '원자력진흥법',
        summary: 'Promotion framework including fusion R&D and ITER participation.',
        summaryKo: '핵융합 연구개발·ITER 참여를 포함한 진흥 체계.',
        where: 'MSIT / NFRI',
        sourceUrl: 'https://www.law.go.kr/법령/%EC%9B%90%EC%9E%90%EB%A0%A5%EC%A7%84%ED%9D%A5%EB%B2%95',
      },
    ],
  },

  'wada-code-1': {
    purpose:
      'Harmonize sport anti-doping rules worldwide so athletes face one Code, not conflicting national regimes.',
    purposeKo:
      '전 세계 스포츠 반도핑 규칙을 단일 규약으로 맞춰 선수에게 충돌하는 국내 제도를 없애려는 목적.',
    startedWhere: 'WADA World Anti-Doping Code',
    startedWhereKo: 'WADA 세계반도핑규약',
    startedHow:
      'Code first adopted 2003 → KADA established 2006 → 2021 Code revision reflected in Korean anti-doping rules.',
    startedHowKo:
      '2003 Code → 2006 KADA → 2021 Code 개정·국내 도핑방지규정 반영.',
    stages: [
      {
        kind: 'soft_law',
        year: '2003–2021',
        title: 'WADA World Anti-Doping Code',
        titleKo: 'WADA 세계반도핑규약',
        summary: 'Core harmonizing document plus International Standards.',
        summaryKo: '조화의 핵심 문서와 국제표준.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/what-we-do/world-anti-doping-code',
      },
      {
        kind: 'legislation',
        year: '2006–2021',
        title: 'KADA / Korea anti-doping rules',
        titleKo: 'KADA·국내 도핑방지규정',
        summary: 'Testing, education, results management, TUE under the Code.',
        summaryKo: 'Code에 따른 검사·교육·결과관리·TUE.',
        where: 'KADA / MCST',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-laboratories-1': {
    purpose:
      'Only WADA-accredited labs may analyse doping samples — lab capability is the precursor that makes Code testing enforceable.',
    purposeKo:
      'WADA 인증 실험실만 도핑 시료를 분석 — 실험실 역량이 Code 검사를 가능하게 하는 전구 조건.',
    startedWhere: 'WADA International Standard for Laboratories (ISL)',
    startedWhereKo: 'WADA 실험실 국제표준(ISL)',
    startedHow:
      'KIST Doping Control Center (1988 Seoul Olympics) maintains WADA accreditation and EQAS participation.',
    startedHowKo:
      '1988 KIST 도핑콘트롤센터 → WADA 인증·EQAS 유지.',
    stages: [
      {
        kind: 'capability',
        year: '1988–',
        title: 'KIST Doping Control Center lab capability',
        titleKo: 'KIST 도핑콘트롤센터 실험실 역량',
        summary: 'Olympics-era lab that later sat under WADA ISL accreditation.',
        summaryKo: '올림픽 계기 설립 후 WADA ISL 인증을 유지하는 실험실.',
        where: 'KIST',
        sourceUrl: 'https://www.kada.or.kr/',
      },
      {
        kind: 'soft_law',
        year: 'ongoing',
        title: 'WADA ISL accreditation & EQAS',
        titleKo: 'WADA ISL 인증·EQAS',
        summary: 'Only accredited labs may report Code-compliant results.',
        summaryKo: '인증 실험실만 Code 정합 결과 보고 가능.',
        where: 'WADA',
        sourceUrl:
          'https://www.wada-ama.org/en/resources/world-anti-doping-code-and-international-standards/international-standard-laboratories',
      },
    ],
  },

  'wada-abp-1': {
    purpose:
      'Detect doping via longitudinal biological markers when the substance itself is hard to find — analytics capability first, then programme rules.',
    purposeKo:
      '물질 자체보다 생체 지표 추적으로 도핑을 탐지 — 분석 역량 후 프로그램 규칙.',
    startedWhere: 'WADA Athlete Biological Passport (2009)',
    startedWhereKo: 'WADA 선수생체여권(2009)',
    startedHow:
      'WADA launched ABP (2009); KADA adopted hematological passport for elite athletes (2010) with KIST analysis.',
    startedHowKo:
      '2009 WADA ABP → 2010 KADA 혈액학적 생체여권·KIST 분석.',
    stages: [
      {
        kind: 'capability',
        year: '2009–',
        title: 'Longitudinal biomarker monitoring capability',
        titleKo: '종단 생체지표 모니터링 역량',
        summary: 'ABP tracks biological variables over time rather than single analytes.',
        summaryKo: '단일 물질이 아닌 시계열 생체 변수 추적.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/athlete-biological-passport',
      },
      {
        kind: 'pilot',
        year: '2010–2025',
        title: 'KADA ABP programme',
        titleKo: 'KADA ABP 프로그램',
        summary: 'Domestic hematological passport for elite athletes.',
        summaryKo: '국내 정예 선수 혈액학적 생체여권 운영.',
        where: 'KADA / KIST',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'fsb-crypto-1': {
    purpose:
      'Subject crypto-asset activities to risk-commensurate regulation and user-protection rules so they cannot sit outside financial oversight.',
    purposeKo:
      '가상자산 활동을 위험 수준에 맞는 규제·이용자 보호 아래에 두어 금융 감독 밖에 두지 않으려는 목적.',
    startedWhere: 'FSB Global Regulatory Framework for Crypto-asset Activities (2023.7)',
    startedWhereKo: 'FSB 암호자산 글로벌 규제 프레임워크(2023.7)',
    startedHow:
      'FSB framework (Jul 2023) same month as Korea Virtual Asset User Protection Act; enforcement Jul 2024.',
    startedHowKo:
      '2023.7 FSB 프레임워크·가상자산이용자보호법 제정 → 2024.7 시행.',
    stages: [
      {
        kind: 'capability',
        year: '2010s–2020s',
        title: 'Virtual-asset market rails',
        titleKo: '가상자산 시장 레일',
        summary: 'Pattern tracks crypto activity that the FSB framework later brings under oversight.',
        summaryKo: '이후 FSB 프레임워크가 감독하는 암호자산 활동을 전제.',
        where: 'Global crypto markets',
        sourceUrl: 'https://www.fsb.org/2023/07/fsb-global-regulatory-framework-for-crypto-asset-activities/',
      },
      {
        kind: 'soft_law',
        year: '2023.7',
        title: 'FSB crypto regulatory framework',
        titleKo: 'FSB 암호자산 규제 프레임워크',
        summary: 'Effective regulation commensurate to risks of crypto-asset activities.',
        summaryKo: '암호자산 활동 위험에 상응하는 실효 규제.',
        where: 'FSB',
        sourceUrl: 'https://www.fsb.org/2023/07/fsb-global-regulatory-framework-for-crypto-asset-activities/',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea Virtual Asset User Protection Act',
        titleKo: '가상자산 이용자 보호 등에 관한 법률',
        summary: 'Unfair trading bans, user-asset protection, supervisory powers; enforced 2024.7.',
        summaryKo: '불공정거래 금지·이용자 자산 보호·감독권; 2024.7 시행.',
        where: 'FSC',
        sourceUrl:
          'https://www.law.go.kr/법령/%EA%B0%80%EC%83%81%EC%9E%90%EC%82%B0%20%EC%9D%B4%EC%9A%A9%EC%9E%90%20%EB%B3%B4%ED%98%B8%20%EB%93%B1%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
    ],
  },

  'cbd-nagoya-abs-1': {
    purpose:
      'Control access to genetic resources and share benefits from their use so biodiversity utilization is not free-ridden.',
    purposeKo:
      '유전자원 접근을 통제하고 이용 이익을 공유해 생물다양성 이용의 무임승차를 막으려는 목적.',
    startedWhere: 'CBD Nagoya Protocol on ABS (2010)',
    startedWhereKo: 'CBD 나고야의정서(2010)',
    startedHow:
      'Protocol adopted 2010, in force 2014 → Korea ABS Act 2017 (amended 2024).',
    startedHowKo:
      '2010 채택·2014 발효 → 2017 유전자원 접근·이용 및 이익공유법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2010–2014',
        title: 'Nagoya Protocol on ABS',
        titleKo: '나고야의정서(ABS)',
        summary: 'Access rules and fair benefit-sharing for genetic resources.',
        summaryKo: '유전자원 접근·공정한 이익공유 규칙.',
        where: 'CBD',
        sourceUrl: 'https://www.cbd.int/abs/',
      },
      {
        kind: 'legislation',
        year: '2017–2024',
        title: 'Korea Genetic Resources ABS Act',
        titleKo: '유전자원의 접근·이용 및 이익 공유에 관한 법률',
        summary: 'Access notification, benefit contracts, checkpoints, penalties.',
        summaryKo: '접근 신고·이익공유 계약·점검기관·벌칙.',
        where: 'ME / multi-ministry',
        sourceUrl:
          'https://www.law.go.kr/법령/%EC%9C%A0%EC%A0%84%EC%9E%90%EC%9B%90%EC%9D%98%20%EC%A0%91%EA%B7%BC%20%EC%9D%B4%EC%9A%A9%20%EB%B0%8F%20%EC%9D%B4%EC%9D%B5%20%EA%B3%B5%EC%9C%A0%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
    ],
  },

  'cbd-cartagena-biosafety-1': {
    purpose:
      'Govern transboundary movement of living modified organisms so biosafety risks are assessed before import/use.',
    purposeKo:
      '유전자변형생물체(LMO)의 국가 간 이동을 위해성 심사 후에만 허용하려는 목적.',
    startedWhere: 'Cartagena Protocol on Biosafety (2000)',
    startedWhereKo: '카르타헤나 생물안전의정서(2000)',
    startedHow:
      'Protocol 2000/in force 2003; Korea LMO Act 2001 (amended 2024) implements safety review, approvals, labeling.',
    startedHowKo:
      '2000 의정서·2003 발효; 2001 LMO법(2024 개정) 위해성 심사·승인·표시.',
    stages: [
      {
        kind: 'soft_law',
        year: '2000–2003',
        title: 'Cartagena Protocol on Biosafety',
        titleKo: '카르타헤나 생물안전의정서',
        summary: 'Rules for LMO transboundary movement, handling, and use.',
        summaryKo: 'LMO 국가 간 이동·취급·이용 규칙.',
        where: 'CBD',
        sourceUrl: 'https://bch.cbd.int/protocol/',
      },
      {
        kind: 'legislation',
        year: '2001–2024',
        title: 'Korea LMO Transboundary Movement Act',
        titleKo: '유전자변형생물체의 국가간 이동 등에 관한 법률',
        summary: 'Safety review, import/production approvals, labeling, post-market control.',
        summaryKo: '위해성 심사·수출입 승인·표시·사후관리.',
        where: 'MOTIE / multi-ministry',
        sourceUrl:
          'https://www.law.go.kr/법령/%EC%9C%A0%EC%A0%84%EC%9E%90%EB%B3%80%ED%98%95%EC%83%9D%EB%AC%BC%EC%B2%B4%EC%9D%98%20%EA%B5%AD%EA%B0%80%EA%B0%84%20%EC%9D%B4%EB%8F%99%20%EB%93%B1%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
    ],
  },

  'stockholm-pops-management-1': {
    purpose:
      'Eliminate or restrict persistent organic pollutants that bioaccumulate and travel globally.',
    purposeKo:
      '잔류·생물농축·장거리 이동하는 잔류성유기오염물질(POPs)을 금지·제한하려는 목적.',
    startedWhere: 'Stockholm Convention on POPs (2001)',
    startedWhereKo: '스톡홀름협약(2001)',
    startedHow:
      'Convention 2001/in force 2004 → Korea POPs Management Act 2007 (amended 2024).',
    startedHowKo:
      '2001 협약·2004 발효 → 2007 잔류성오염물질 관리법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2001–2004',
        title: 'Stockholm Convention on POPs',
        titleKo: '스톡홀름 POPs 협약',
        summary: 'Eliminate/restrict production, use, and trade of listed POPs.',
        summaryKo: '등재 POPs의 제조·사용·무역 제거·제한.',
        where: 'Stockholm Convention',
        sourceUrl: 'https://www.pops.int/TheConvention/Overview/tabid/3351/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '2007–2024',
        title: 'Korea Persistent Organic Pollutants Management Act',
        titleKo: '잔류성오염물질 관리법',
        summary: 'Manufacture/use bans, emission facilities, monitoring, remediation.',
        summaryKo: '제조·사용 제한, 배출시설, 측정망, 오염지역 정화.',
        where: 'Ministry of Environment',
        sourceUrl:
          'https://www.law.go.kr/법령/%EC%9E%94%EB%A5%98%EC%84%B1%EC%98%A4%EC%97%BC%EB%AC%BC%EC%A7%88%20%EA%B4%80%EB%A6%AC%EB%B2%95',
      },
    ],
  },

  'imo-sulphur-2020-1': {
    purpose:
      'Cut sulphur in marine fuel globally so shipping air pollution falls — then subsidize cleaner ship tech domestically.',
    purposeKo:
      '전 세계 선박 연료 황 함량을 낮춰 대기오염을 줄이고, 국내에서는 친환경 선박 기술을 보급하려는 목적.',
    startedWhere: 'IMO MARPOL Annex VI Sulphur 2020',
    startedWhereKo: 'IMO MARPOL 부속서 VI 황 규제 2020',
    startedHow:
      'IMO 2020 decision (2016) / cap effective 2020; Korea Eco-Friendly Ships Act 2018 supports alternative propulsion and port infrastructure.',
    startedHowKo:
      '2016 IMO 결정·2020 전역 상한; 2018 환경친화적 선박법으로 대체 추진·항만 인프라 지원.',
    stages: [
      {
        kind: 'soft_law',
        year: '2016–2020',
        title: 'IMO Sulphur 2020 global cap',
        titleKo: 'IMO 황 함유량 2020 전역 상한',
        summary: 'Marine fuel sulphur cut from 3.50% to 0.50% m/m globally.',
        summaryKo: '선박 연료 황 함량 3.50%→0.50% 전역 상한.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/MediaCentre/HotTopics/Pages/Sulphur-2020.aspx',
      },
      {
        kind: 'legislation',
        year: '2018–2024',
        title: 'Korea Eco-Friendly Ships Act',
        titleKo: '환경친화적 선박의 개발 및 보급 촉진에 관한 법률',
        summary: 'Certification, subsidies, port infrastructure for low/zero-carbon ships.',
        summaryKo: '친환경 선박 인증·보조금·항만 인프라.',
        where: 'MOF',
        sourceUrl:
          'https://www.law.go.kr/법령/%ED%99%98%EA%B2%BD%EC%B9%9C%ED%99%94%EC%A0%81%20%EC%84%A0%EB%B0%95%EC%9D%98%20%EA%B0%9C%EB%B0%9C%20%EB%B0%8F%20%EB%B3%B4%EA%B8%89%20%EC%B4%89%EC%A7%84%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
    ],
  },

  'icao-noise-1': {
    purpose:
      'Certify aircraft noise and compensate airport neighbors so aviation growth does not dump unpriced noise externalities.',
    purposeKo:
      '항공기 소음을 인증하고 공항 주변 피해를 보전해 항공 성장의 소음 외부효과를 가격에 넣으려는 목적.',
    startedWhere: 'ICAO Annex 16 Volume I (Aircraft Noise)',
    startedWhereKo: 'ICAO 부속서 16 제1권(항공기 소음)',
    startedHow:
      'Annex 16 (1971) + Balanced Approach (2001) → Korea Airport Noise Prevention Act (2010).',
    startedHowKo:
      '1971 부속서 16·2001 균형접근 → 2010 공항소음 방지법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1971–2001',
        title: 'ICAO Annex 16 / Balanced Approach',
        titleKo: 'ICAO 부속서 16·균형접근',
        summary: 'Noise certification SARPs and balanced approach to airport noise.',
        summaryKo: '소음 인증 SARPs와 공항 소음 균형접근.',
        where: 'ICAO',
        sourceUrl: 'https://www.icao.int/environmental-protection/Pages/noise.aspx',
      },
      {
        kind: 'legislation',
        year: '2010–2024',
        title: 'Korea Airport Noise Prevention Act',
        titleKo: '공항소음 방지 및 소음대책지역 지원에 관한 법률',
        summary: 'Noise zones, insulation, relocation support, noise charges.',
        summaryKo: '소음대책지역·방음·이주 지원·소음부담금.',
        where: 'MOLIT',
        sourceUrl:
          'https://www.law.go.kr/법령/%EA%B3%B5%ED%95%AD%EC%86%8C%EC%9D%8C%20%EB%B0%A9%EC%A7%80%20%EB%B0%8F%20%EC%86%8C%EC%9D%8C%EB%8C%80%EC%B1%85%EC%A7%80%EC%97%AD%20%EC%A7%80%EC%9B%90%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
    ],
  },

  'icao-security-1': {
    purpose:
      'Standardize aviation security screening and access control against unlawful interference.',
    purposeKo:
      '불법방해행위에 대비해 항공보안 검색·출입통제를 국제 표준으로 맞추려는 목적.',
    startedWhere: 'ICAO Annex 17 (Aviation Security)',
    startedWhereKo: 'ICAO 부속서 17(항공보안)',
    startedHow:
      'Annex 17 (1974) → Korea Aviation Security Act (2002, amended 2024).',
    startedHowKo:
      '1974 부속서 17 → 2002 항공보안법(2024 개정).',
    stages: [
      {
        kind: 'soft_law',
        year: '1974',
        title: 'ICAO Annex 17',
        titleKo: 'ICAO 부속서 17',
        summary: 'SARPs for passenger/baggage screening, access control, security programmes.',
        summaryKo: '승객·수하물 검색·출입통제·보안계획 SARPs.',
        where: 'ICAO',
        sourceUrl: 'https://www.icao.int/Security/Pages/default.aspx',
      },
      {
        kind: 'legislation',
        year: '2002–2024',
        title: 'Korea Aviation Security Act',
        titleKo: '항공보안법',
        summary: 'Airport/aircraft security, screening equipment, national aviation security plan.',
        summaryKo: '공항·항공기 보안, 검색장비, 국가항공보안계획.',
        where: 'MOLIT',
        sourceUrl: 'https://www.law.go.kr/법령/%ED%95%AD%EA%B3%B5%EB%B3%B4%EC%95%88%EB%B2%95',
      },
    ],
  },

  'who-tb-1': {
    purpose:
      'Drive TB incidence and deaths down under a global elimination strategy with domestic plans and latent-TB treatment support.',
    purposeKo:
      '글로벌 퇴치 전략 아래 국내 계획·잠복결핵 치료 지원으로 결핵 발생·사망을 줄이려는 목적.',
    startedWhere: 'WHO End TB Strategy (2014)',
    startedWhereKo: 'WHO End TB Strategy(2014)',
    startedHow:
      'End TB Strategy 2014 → Korea 3rd TB Management Plan 2023–2027 under the TB Prevention Act.',
    startedHowKo:
      '2014 End TB → 결핵예방법 근거 제3차 결핵관리종합계획(2023–2027).',
    stages: [
      {
        kind: 'soft_law',
        year: '2014',
        title: 'WHO End TB Strategy',
        titleKo: 'WHO End TB Strategy',
        summary: '95% death / 90% incidence reduction targets by 2035.',
        summaryKo: '2035까지 사망 95%·발생 90% 감축 목표.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/teams/global-tuberculosis-programme/the-end-tb-strategy',
      },
      {
        kind: 'legislation',
        year: '2023–2027',
        title: 'Korea 3rd TB Management Plan / TB Prevention Act',
        titleKo: '제3차 결핵관리종합계획·결핵예방법',
        summary: 'Incidence target <20/100k by 2027; expand latent TB screening/treatment.',
        summaryKo: '2027까지 10만 명당 20명 미만·잠복결핵 검진·치료 확대.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/법령/%EA%B2%B0%ED%95%B5%EC%98%88%EB%B0%A9%EB%B2%95',
      },
    ],
  },

  'who-fctc-1': {
    purpose:
      'Raise the cost and visibility of tobacco harm through graphic warnings and smoke-free rules under the FCTC.',
    purposeKo:
      'FCTC 아래 그래픽 경고·금연구역으로 담배 폐해의 가시성과 비용을 높이려는 목적.',
    startedWhere: 'WHO Framework Convention on Tobacco Control',
    startedWhereKo: 'WHO 담배규제기본협약(FCTC)',
    startedHow:
      'FCTC ratification → successive graphic warning generations and smoke-free expansion under the National Health Promotion Act.',
    startedHowKo:
      'FCTC 비준 → 국민건강증진법 그래픽 경고 세대 교체·금연구역 확대.',
    stages: [
      {
        kind: 'soft_law',
        year: '2005–2012',
        title: 'WHO FCTC (Arts. 8 & 11)',
        titleKo: 'WHO FCTC(제8·11조)',
        summary: 'Smoke-free environments and large graphic health warnings.',
        summaryKo: '금연구역과 대형 그래픽 건강경고.',
        where: 'WHO',
        sourceUrl: 'https://fctc.who.int/',
      },
      {
        kind: 'legislation',
        year: '2016–2025',
        title: 'Korea National Health Promotion Act warning & smoke-free rules',
        titleKo: '국민건강증진법 경고·금연구역',
        summary: 'Multi-generation graphic warnings; e-cigarette themes; smoke-free expansion.',
        summaryKo: '다세대 그래픽 경고·전자담배 테마·금연구역 확대.',
        where: 'MOHW',
        sourceUrl: 'https://www.mohw.go.kr/',
      },
    ],
  },

  'basel-banking-1': {
    purpose:
      'Force banks to hold comparable capital and liquidity so cross-border banking shocks do not export undercapitalized risk.',
    purposeKo:
      '은행이 비교 가능한 자본·유동성을 보유하게 해 국경을 넘는 금융 충격이 자본 부족 위험을 수출하지 못하게 하려는 목적.',
    startedWhere: 'BIS / BCBS Basel III',
    startedWhereKo: 'BIS·BCBS 바젤 III',
    startedHow:
      'Basel III transposed into Korean banking supervisory regulations; 2024 RCAP assessed compliance.',
    startedHowKo:
      '바젤 III → 은행업감독규정 이행; 2024 RCAP 준수 평가.',
    stages: [
      {
        kind: 'soft_law',
        year: '2010s',
        title: 'Basel III capital & liquidity standards',
        titleKo: '바젤 III 자본·유동성 기준',
        summary: 'CET1, buffers, LCR/NSFR, large exposures framework.',
        summaryKo: 'CET1·완충·LCR/NSFR·대형익스포저.',
        where: 'BIS / BCBS',
        sourceUrl: 'https://www.bis.org/bcbs/basel3.htm',
      },
      {
        kind: 'enforcement',
        year: '2013–2024',
        title: 'Korea banking supervisory rules + RCAP',
        titleKo: '은행업감독규정·RCAP',
        summary: 'Domestic Basel III implementation; NSFR RCAP Compliant (2024).',
        summaryKo: '국내 바젤 III 이행; 2024 NSFR RCAP Compliant.',
        where: 'FSC / FSS',
        sourceUrl: 'https://www.fsc.go.kr/',
      },
    ],
  },

  'issb-sustainability-1': {
    purpose:
      'Create a global baseline for sustainability/climate disclosure so investors can compare transition risk across issuers.',
    purposeKo:
      '지속가능성·기후 공시의 글로벌 기준선을 만들어 투자자가 발행자 간 전환 위험을 비교하게 하려는 목적.',
    startedWhere: 'ISSB IFRS S1/S2 (2023.6)',
    startedWhereKo: 'ISSB IFRS S1/S2(2023.6)',
    startedHow:
      'ISSB standards → Korea KSSB (2023) → KSSB 2024 standards → phased mandatory disclosure from 2026 for large listed firms.',
    startedHowKo:
      'ISSB → 2023 KSSB → 2024 KSSB 기준 → 2026 대형 상장사 단계적 의무.',
    stages: [
      {
        kind: 'soft_law',
        year: '2023.6',
        title: 'ISSB IFRS S1 / S2',
        titleKo: 'ISSB IFRS S1·S2',
        summary: 'Global baseline sustainability and climate-related disclosures.',
        summaryKo: '지속가능성·기후 관련 공시 글로벌 기준선.',
        where: 'ISSB / IFRS Foundation',
        sourceUrl: 'https://www.ifrs.org/sustainability/',
      },
      {
        kind: 'recommendation',
        year: '2023–2024',
        title: 'Korea KSSB standards',
        titleKo: '한국 KSSB 공시기준',
        summary: 'Domestic sustainability disclosure standards aligned with ISSB.',
        summaryKo: 'ISSB와 정합한 국내 지속가능성 공시기준.',
        where: 'FSC / KSSB',
      },
      {
        kind: 'legislation',
        year: '2026–',
        title: 'Phased mandatory adoption (large listed)',
        titleKo: '대형 상장사 단계적 의무 적용',
        summary: 'Planned mandate for issuers above asset thresholds.',
        summaryKo: '자산 규모별 단계적 의무화 예정.',
        where: 'FSC / KRX',
        sourceUrl:
          'https://www.law.go.kr/법령/%EC%A3%BC%EC%8B%9D%ED%9A%8C%EC%82%AC%20%EB%93%B1%EC%9D%98%20%EC%99%B8%EB%B6%80%EA%B0%90%EC%82%AC%EC%97%90%20%EA%B4%80%ED%95%9C%20%EB%B2%95%EB%A5%A0',
      },
    ],
  },

  'bis-basel3-endgame-1': {
    purpose:
      'Finish Basel III risk-weight and output-floor reforms so bank capital stays comparable after the crisis-era package.',
    purposeKo:
      '위기 이후 바젤 III 위험가중·산출하한 개혁을 끝내 은행 자본의 비교 가능성을 유지하려는 목적.',
    startedWhere: 'BCBS Basel III finalization / endgame (2017)',
    startedWhereKo: 'BCBS 바젤 III 최종안·엔드게임(2017)',
    startedHow:
      '2017 final package → 2023 Korea adoption roadmap → 2024–2028 phased credit/op/market risk and output floor.',
    startedHowKo:
      '2017 최종안 → 2023 국내 도입 방안 → 2024–2028 단계 시행.',
    stages: [
      {
        kind: 'soft_law',
        year: '2017',
        title: 'Basel III endgame package',
        titleKo: '바젤 III 엔드게임 패키지',
        summary: 'Revised credit, operational, market risk and output floor.',
        summaryKo: '신용·운영·시장위험·산출하한 개정.',
        where: 'BIS / BCBS',
        sourceUrl: 'https://www.bis.org/bcbs/basel3.htm',
      },
      {
        kind: 'enforcement',
        year: '2023–2028',
        title: 'Korea Basel III final adoption roadmap',
        titleKo: '바젤 III 최종안 국내 도입 로드맵',
        summary: 'Phased implementation via Banking Act / supervisory notices.',
        summaryKo: '은행법·감독규정 고시로 단계 시행.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/법령/%EC%9D%80%ED%96%89%EB%B2%95',
      },
    ],
  },

  'oecd-crs-1': {
    purpose:
      'Automatically exchange financial account data across borders so offshore accounts cannot hide from tax authorities.',
    purposeKo:
      '금융계좌 정보를 국경 간 자동교환해 역외 계좌가 과세당국을 피해 숨지 못하게 하려는 목적.',
    startedWhere: 'OECD Common Reporting Standard / MCAA',
    startedWhereKo: 'OECD 공통보고기준(CRS)·MCAA',
    startedHow:
      'CRS AEOI → Korea first exchange 2017 → CRS notice 2023 → OECD peer review 2024 (AXIS system).',
    startedHowKo:
      'CRS AEOI → 2017 첫 교환 → 2023 CRS 고시 → 2024 OECD 동료심사(AXIS).',
    stages: [
      {
        kind: 'capability',
        year: '2017–',
        title: 'NTS AXIS automatic exchange rails',
        titleKo: '국세청 AXIS 자동교환 레일',
        summary: 'Domestic IT rails that make CRS reporting operational.',
        summaryKo: 'CRS 보고를 가능하게 하는 국내 IT 레일.',
        where: 'NTS',
        sourceUrl: 'https://axis.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '2014–',
        title: 'OECD CRS / MCAA',
        titleKo: 'OECD CRS·MCAA',
        summary: 'Automatic exchange of financial account information for tax.',
        summaryKo: '과세 목적 금융계좌정보 자동교환.',
        where: 'OECD',
        sourceUrl: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0426',
      },
      {
        kind: 'legislation',
        year: '2017–2024',
        title: 'Korea International Tax Adjustment Act CRS rules',
        titleKo: '국제조세조정법 CRS 규정',
        summary: 'FI reporting deadlines; peer-reviewed legal framework.',
        summaryKo: '금융기관 보고 기한·동료심사 법제도.',
        where: 'MOEF / NTS',
      },
    ],
  },

  'who-patient-safety-1': {
    purpose:
      'Drive health systems toward zero avoidable harm with reporting, dedicated staff, and national patient-safety plans.',
    purposeKo:
      '보고·전담인력·국가 환자안전 계획으로 회피 가능한 의료 위해를 줄이려는 목적.',
    startedWhere: 'WHO Global Patient Safety Action Plan 2021–2030',
    startedWhereKo: 'WHO 글로벌 환자안전 행동계획 2021–2030',
    startedHow:
      'Korea Patient Safety Act (2015) preceded GPSAP; 2021 comprehensive plan aligns with WHO objectives (KOPS reporting).',
    startedHowKo:
      '2015 환자안전법 → 2021 WHO GPSAP·제1차 환자안전종합계획(KOPS).',
    stages: [
      {
        kind: 'legislation',
        year: '2015',
        title: 'Korea Patient Safety Act',
        titleKo: '환자안전법',
        summary: 'Legal basis for reporting and patient-safety infrastructure.',
        summaryKo: '보고·환자안전 인프라의 법적 근거.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/법령/%ED%99%98%EC%9E%90%EC%95%88%EC%A0%84%EB%B2%95',
      },
      {
        kind: 'soft_law',
        year: '2021',
        title: 'WHO Global Patient Safety Action Plan',
        titleKo: 'WHO 글로벌 환자안전 행동계획',
        summary: 'Vision of zero avoidable harm; policies and high-reliability systems.',
        summaryKo: '회피 가능 위해 제로 비전·고신뢰 시스템.',
        where: 'WHO',
        sourceUrl:
          'https://www.who.int/teams/integrated-health-services/patient-safety/policy/global-patient-safety-action-plan',
      },
      {
        kind: 'recommendation',
        year: '2021–2025',
        title: 'Korea 1st Patient Safety Comprehensive Plan',
        titleKo: '제1차 환자안전종합계획',
        summary: 'KOPS reporting-learning system; dedicated patient-safety staff.',
        summaryKo: 'KOPS 보고학습체계·환자안전 전담인력.',
        where: 'MOHW',
      },
    ],
  },

  'who-cervical-cancer-1': {
    purpose:
      'Eliminate cervical cancer via HPV vaccination, high-performance screening, and treatment — vaccine/screening capability first.',
    purposeKo:
      'HPV 접종·고성능 검진·치료로 자궁경부암을 제거 — 백신·검진 역량이 전구.',
    startedWhere: 'WHO Cervical Cancer Elimination Strategy (2020)',
    startedWhereKo: 'WHO 자궁경부암 제거 전략(2020)',
    startedHow:
      'Korea HPV NIP for girls (2016) under Cancer Control Act; WHO 90-70-90 strategy 2020; HPV test into national screening from 2025.',
    startedHowKo:
      '2016 HPV 국가예방접종 → 2020 WHO 전략 → 2025 국가암검진 HPV 검사 도입.',
    stages: [
      {
        kind: 'capability',
        year: '2016–',
        title: 'HPV vaccination & screening capability',
        titleKo: 'HPV 접종·검진 역량',
        summary: 'NIP for 12-year-old girls; national cervical screening programme.',
        summaryKo: '만 12세 여아 NIP·국가 자궁경부암 검진.',
        where: 'MOHW / KDCA',
        sourceUrl: 'https://www.law.go.kr/법령/%EC%95%94%EA%B4%80%EB%A6%AC%EB%B2%95',
      },
      {
        kind: 'soft_law',
        year: '2020',
        title: 'WHO cervical cancer elimination strategy',
        titleKo: 'WHO 자궁경부암 제거 전략',
        summary: '90-70-90 vaccination, screening, and treatment targets.',
        summaryKo: '접종·검진·치료 90-70-90 목표.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/initiatives/cervical-cancer-elimination-initiative',
      },
      {
        kind: 'recommendation',
        year: '2025',
        title: 'HPV test in Korea national cancer screening',
        titleKo: '국가암검진 HPV 검사 도입',
        summary: 'High-performance HPV testing enters the national screening basket.',
        summaryKo: '고성능 HPV 검사를 국가검진에 포함.',
        where: 'MOHW',
      },
    ],
  },

  'unfccc-ndc-1': {
    purpose:
      'Lock mid-term GHG cuts and 2050 carbon neutrality into domestic law so Paris NDCs are enforceable, not voluntary press releases.',
    purposeKo:
      '파리 NDC의 중기 감축·2050 탄소중립을 국내법에 고정해 보도자료가 아닌 강제 규범으로 만들려는 목적.',
    startedWhere: 'UNFCCC Paris Agreement NDCs',
    startedWhereKo: 'UNFCCC 파리협정 NDC',
    startedHow:
      'Paris NDC framework → Korea Carbon Neutrality Framework Act (2021) + decree (2022) + 1st national plan (2023).',
    startedHowKo:
      '파리 NDC → 2021 탄소중립기본법·2022 시행령·2023 국가계획.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015–',
        title: 'Paris Agreement NDC regime',
        titleKo: '파리협정 NDC 체제',
        summary: 'Nationally determined contributions and long-term neutrality strategies.',
        summaryKo: '국가결정기여와 장기 탄소중립 전략.',
        where: 'UNFCCC',
        sourceUrl:
          'https://unfccc.int/process-and-meetings/the-paris-agreement/nationally-determined-contributions-ndcs',
      },
      {
        kind: 'legislation',
        year: '2021–2023',
        title: 'Korea Carbon Neutrality Framework Act + plans',
        titleKo: '탄소중립·녹색성장 기본법·국가계획',
        summary: '2030 −40% vs 2018; 2050 neutrality; managed emitters; national plan.',
        summaryKo: '2030 2018 대비 40%·2050 중립·관리배출자·국가계획.',
        where: 'ME',
        sourceUrl: 'https://www.me.go.kr/',
      },
    ],
  },

  'iaea-energy-1': {
    purpose:
      'Keep civilian nuclear power under IAEA-aligned peaceful-use and safety expectations while domestic law governs plant development.',
    purposeKo:
      '민간 원전을 IAEA 평화적 이용·안전 기대 아래 두고 국내법으로 발전 사업을 규율하려는 목적.',
    startedWhere: 'IAEA Statute / nuclear energy programme (1957–)',
    startedWhereKo: 'IAEA 헌장·원자력 에너지 프로그램(1957–)',
    startedHow:
      'IAEA established (1957) → Korean Power Development Act (1978) → amendments through 2024.',
    startedHowKo: '1957 IAEA → 1978 전원개발촉진법 → 2024 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1957–',
        title: 'IAEA peaceful nuclear energy framework',
        titleKo: 'IAEA 평화적 원자력 이용 틀',
        summary: 'International agency for peaceful uses of nuclear energy.',
        summaryKo: '평화적 원자력 이용을 위한 국제기구.',
        where: 'IAEA',
        sourceUrl: 'https://www.iaea.org/topics/energy',
      },
      {
        kind: 'legislation',
        year: '1978–2024',
        title: 'Korea Power Development Act',
        titleKo: '전원개발촉진법',
        summary: 'Domestic statutory basis for power development including nuclear.',
        summaryKo: '원전 포함 전원개발의 국내 법률 근거.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wada-compliance-1': {
    purpose:
      'Hold national anti-doping systems to Code compliance so competition outcomes stay internationally recognised.',
    purposeKo:
      '국가 반도핑 체계를 Code 준수 상태로 유지해 경기 결과의 국제 인정을 지키려는 목적.',
    startedWhere: 'WADA ISCCS (International Standard for Code Compliance by Signatories)',
    startedWhereKo: 'WADA ISCCS(서명국 Code 준수 국제표준)',
    startedHow:
      'ISCCS → WADA Korea compliance review (2018) → Korea maintains compliant status (2025).',
    startedHowKo: 'ISCCS → 2018 한국 준수 심사 → 2025 준수 유지.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ISCCS',
        title: 'WADA Code Compliance Standard',
        titleKo: 'WADA Code 준수 표준',
        summary: 'Signatory compliance monitoring and consequences.',
        summaryKo: '서명국 준수 감시·제재.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/resources/world-anti-doping-code-and-international-standards',
      },
      {
        kind: 'enforcement',
        year: '2018–2025',
        title: 'Korea Code compliance status',
        titleKo: '한국 Code 준수 상태',
        summary: 'WADA review and maintained compliant status for Korea.',
        summaryKo: 'WADA 심사 후 한국 준수 상태 유지.',
        where: 'WADA / KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-education-1': {
    purpose:
      'Prevent doping through mandatory athlete education before sanctions — culture and knowledge as the first control layer.',
    purposeKo:
      '제재 전에 선수 교육으로 도핑을 예방 — 문화·지식을 1차 통제층으로.',
    startedWhere: 'WADA International Standard for Education (ISE, 2021)',
    startedWhereKo: 'WADA 교육 국제표준(ISE, 2021)',
    startedHow: 'ISE effective 2021 → KADA education plans → ongoing through 2025.',
    startedHowKo: '2021 ISE → KADA 교육계획 → 2025 계속.',
    stages: [
      {
        kind: 'soft_law',
        year: '2021',
        title: 'WADA ISE',
        titleKo: 'WADA ISE',
        summary: 'Mandatory education standard for Code signatories.',
        summaryKo: '서명국 의무 교육 표준.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/resources/world-anti-doping-code-and-international-standards',
      },
      {
        kind: 'pilot',
        year: '2021–2025',
        title: 'KADA anti-doping education programmes',
        titleKo: 'KADA 반도핑 교육 프로그램',
        summary: 'Domestic education plans aligned to ISE.',
        summaryKo: 'ISE에 맞춘 국내 교육 계획.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-prohibited-list-1': {
    purpose:
      'Publish the annual list of banned substances and methods so athletes and doctors know the bright line before competition.',
    purposeKo:
      '매년 금지 물질·방법을 공표해 선수·의사가 경기 전 경계선을 알게 하려는 목적.',
    startedWhere: 'WADA Prohibited List (annual)',
    startedWhereKo: 'WADA 금지목록(연간)',
    startedHow: 'WADA Prohibited List annual update → KADA Korean translation and publication.',
    startedHowKo: 'WADA 금지목록 연간 갱신 → KADA 한국어 번역·공표.',
    stages: [
      {
        kind: 'soft_law',
        year: 'annual',
        title: 'WADA Prohibited List',
        titleKo: 'WADA 금지목록',
        summary: 'Global list of prohibited substances and methods.',
        summaryKo: '금지 물질·방법의 글로벌 목록.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/prohibited-list',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'KADA Korean list publication',
        titleKo: 'KADA 한국어 목록 공표',
        summary: 'Domestic translation and athlete-facing publication.',
        summaryKo: '국내 번역·선수 대상 공표.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-results-management-1': {
    purpose:
      'Standardise how positive tests and violations become cases — same process from lab finding to hearing.',
    purposeKo:
      '양성·위반이 사건으로 바뀌는 절차를 표준화 — 실험실 결과부터 심리까지 동일 프로세스.',
    startedWhere: 'WADA International Standard for Results Management (ISRM)',
    startedWhereKo: 'WADA 결과관리 국제표준(ISRM)',
    startedHow: 'ISRM adopted → KADA results management operational → 2021 ISRM revision → Korea implements.',
    startedHowKo: 'ISRM → KADA 결과관리 운영 → 2021 개정 → 한국 이행.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ISRM / 2021 rev.',
        title: 'WADA ISRM',
        titleKo: 'WADA ISRM',
        summary: 'Results management from notification through hearing.',
        summaryKo: '통지부터 심리까지 결과관리.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/resources/world-anti-doping-code-and-international-standards',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'KADA results management',
        titleKo: 'KADA 결과관리',
        summary: 'Domestic case handling under ISRM.',
        summaryKo: 'ISRM 아래 국내 사건 처리.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-testing-1': {
    purpose:
      'Make out-of-competition and in-competition testing operational so the Prohibited List is not paper-only.',
    purposeKo:
      '경기 안·밖 검사를 실무로 운영해 금지목록이 문서에만 머물지 않게 하려는 목적.',
    startedWhere: 'WADA International Standard for Testing and Investigations (ISTI)',
    startedWhereKo: 'WADA 검사·조사 국제표준(ISTI)',
    startedHow: 'ISTI → KADA Registered Testing Pool → ~4,000 annual tests (2025).',
    startedHowKo: 'ISTI → KADA RTP → 연간 약 4,000건(2025).',
    stages: [
      {
        kind: 'soft_law',
        year: 'ISTI',
        title: 'WADA Testing Standard',
        titleKo: 'WADA 검사 표준',
        summary: 'Testing and investigations requirements for NADOs.',
        summaryKo: '국가반도핑기구 검사·조사 요건.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/resources/world-anti-doping-code-and-international-standards',
      },
      {
        kind: 'enforcement',
        year: '–2025',
        title: 'KADA doping control programme',
        titleKo: 'KADA 도핑관리 프로그램',
        summary: 'RTP and ~4,000 annual tests.',
        summaryKo: 'RTP·연간 약 4,000건 검사.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-tue-1': {
    purpose:
      'Allow legitimate medical use of otherwise prohibited substances under documented exemption — health without doping loopholes.',
    purposeKo:
      '정당한 치료 목적의 금지물질 사용을 문서화된 면제로 허용 — 건강과 도핑 허점 사이의 균형.',
    startedWhere: 'WADA International Standard for TUEs (ISTUE)',
    startedWhereKo: 'WADA TUE 국제표준(ISTUE)',
    startedHow: 'ISTUE → KADA TUE Committee → 2021 ISTUE revision → Korea implements.',
    startedHowKo: 'ISTUE → KADA TUE위원회 → 2021 개정 → 한국 이행.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ISTUE / 2021 rev.',
        title: 'WADA TUE Standard',
        titleKo: 'WADA TUE 표준',
        summary: 'Therapeutic Use Exemption criteria and process.',
        summaryKo: '치료목적사용면제 기준·절차.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/resources/world-anti-doping-code-and-international-standards',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'KADA TUE Committee',
        titleKo: 'KADA TUE위원회',
        summary: 'Domestic TUE decisions under ISTUE.',
        summaryKo: 'ISTUE 아래 국내 TUE 결정.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'wada-code-2027-1': {
    purpose:
      'Refresh the World Anti-Doping Code so national rules stay synchronised with the next global edition.',
    purposeKo:
      '세계반도핑규약을 갱신해 국가 규칙이 다음 글로벌 판과 동기화되게 하려는 목적.',
    startedWhere: 'WADA Code revision process toward 2027',
    startedWhereKo: 'WADA 2027 Code 개정 프로세스',
    startedHow:
      '2021 Code in force → 2025–2026 stakeholder consultations → 2027 Code expected adoption → Korea engagement.',
    startedHowKo: '2021 Code → 2025–2026 협의 → 2027 채택 예정 → 한국 관여.',
    stages: [
      {
        kind: 'soft_law',
        year: '2021–2027',
        title: 'WADA Code revision cycle',
        titleKo: 'WADA Code 개정 주기',
        summary: 'Stakeholder consultations ahead of 2027 Code.',
        summaryKo: '2027 Code를 앞둔 이해관계자 협의.',
        where: 'WADA',
        sourceUrl: 'https://www.wada-ama.org/en/what-we-do/world-anti-doping-code',
      },
      {
        kind: 'recommendation',
        year: '2025–2026',
        title: 'Korea engagement with Code revision',
        titleKo: 'Code 개정에 대한 한국 관여',
        summary: 'Domestic tracking of the next Code edition.',
        summaryKo: '차기 Code에 대한 국내 추적.',
        where: 'KADA',
        sourceUrl: 'https://www.kada.or.kr/',
      },
    ],
  },

  'basel-ewaste-1': {
    purpose:
      'Control transboundary e-waste and force domestic recycling rules so discarded electronics do not dump toxicity abroad or at home.',
    purposeKo:
      '전자폐기물 국경 이동을 통제하고 국내 재활용 규칙을 강제해 독성이 해외·국내에 버려지지 않게 하려는 목적.',
    startedWhere: 'Basel Convention e-waste technical guidelines (2002–)',
    startedWhereKo: '바젤협약 전자폐기물 기술지침(2002–)',
    startedHow:
      'Basel e-waste guidelines (2002) → Korean E-waste Recycling Act (2007) → Basel guideline updates (2023).',
    startedHowKo: '2002 바젤 지침 → 2007 전기·전자제품 자원순환법 → 2023 지침 갱신.',
    stages: [
      {
        kind: 'soft_law',
        year: '2002–2023',
        title: 'Basel e-waste technical guidelines',
        titleKo: '바젤 전자폐기물 기술지침',
        summary: 'Technical guidance on environmentally sound e-waste management.',
        summaryKo: '환경적으로 건전한 전자폐기물 관리 지침.',
        where: 'Basel Convention',
        sourceUrl: 'https://www.basel.int/Implementation/TechnicalAssistance/Ewaste/EwasteGuidelines/tabid/2377/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '2007–',
        title: 'Korea e-waste recycling law',
        titleKo: '한국 전자폐기물 재활용법',
        summary: 'Domestic EPR-style recycling obligations for electronics.',
        summaryKo: '전기·전자제품 국내 재활용 의무.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'basel-hazardous-waste-1': {
    purpose:
      'Stop uncontrolled export of hazardous waste by requiring prior informed consent and domestic implementing controls.',
    purposeKo:
      '사전통보동의와 국내 이행 통제로 유해폐기물의 통제되지 않은 수출을 막으려는 목적.',
    startedWhere: 'Basel Convention (1989; in force 1992)',
    startedWhereKo: '바젤협약(1989; 1992 발효)',
    startedHow: 'Basel Convention 1989/1992 → Korean implementing law (1992).',
    startedHowKo: '1989/1992 바젤 → 1992 한국 이행법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1989–1992',
        title: 'Basel Convention',
        titleKo: '바젤협약',
        summary: 'Control of transboundary movements of hazardous wastes.',
        summaryKo: '유해폐기물 국경 이동 통제.',
        where: 'UN / Basel',
        sourceUrl: 'https://www.basel.int/TheConvention/Overview/tabid/1271/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '1992–',
        title: 'Korea hazardous-waste implementing law',
        titleKo: '한국 유해폐기물 이행법',
        summary: 'Domestic statute implementing Basel PIC controls.',
        summaryKo: '바젤 PIC를 이행하는 국내법.',
        where: 'Korea',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'eu-gdpr-1': {
    purpose:
      'Align Korean personal-data rules with GDPR-level protections so EU adequacy and cross-border data flows remain viable.',
    purposeKo:
      '한국 개인정보 규칙을 GDPR 수준으로 맞춰 EU 적정성·국경 간 데이터 흐름을 유지하려는 목적.',
    startedWhere: 'EU GDPR (2016/679)',
    startedWhereKo: 'EU GDPR(2016/679)',
    startedHow: 'GDPR 2016 → EU adequacy for Korea (2021.12) → PIPA overhaul (2023).',
    startedHowKo: '2016 GDPR → 2021.12 EU 적정성 → 2023 개인정보보호법 개편.',
    stages: [
      {
        kind: 'legislation',
        year: '2016',
        title: 'EU GDPR',
        titleKo: 'EU GDPR',
        summary: 'General Data Protection Regulation for the EU.',
        summaryKo: 'EU 일반 개인정보 보호 규정.',
        where: 'EU',
        sourceUrl: 'https://commission.europa.eu/law/law-topic/data-protection_en',
      },
      {
        kind: 'soft_law',
        year: '2021.12',
        title: 'EU adequacy decision for Korea',
        titleKo: '한국 EU 적정성 결정',
        summary: 'Commission finds Korean protection essentially equivalent.',
        summaryKo: '위원회가 한국 보호 수준을 본질적으로 동등하다고 판단.',
        where: 'EU Commission',
        sourceUrl: 'https://commission.europa.eu/law/law-topic/data-protection_en',
      },
      {
        kind: 'legislation',
        year: '2023',
        title: 'Korea PIPA overhaul',
        titleKo: '개인정보보호법 개편',
        summary: 'Domestic statute updated toward GDPR-comparable system.',
        summaryKo: 'GDPR 상응 체계로 국내법 개편.',
        where: 'PIPC',
        sourceUrl: 'https://www.pipc.go.kr/',
      },
    ],
  },

  'eu-gdpr-2': {
    purpose:
      'Reform Korea’s Personal Information Protection Act on the GDPR timeline so adequacy and enforcement tools match EU expectations.',
    purposeKo:
      'GDPR 타임라인에 맞춰 개인정보보호법을 개혁해 적정성·집행 도구를 EU 기대에 맞추려는 목적.',
    startedWhere: 'EU GDPR adoption / application (2016–2018)',
    startedWhereKo: 'EU GDPR 채택·시행(2016–2018)',
    startedHow:
      'GDPR adopted 2016.4 → applied 2018.5 → Korea PIPA full revision 2020.2 → EU adequacy 2023.',
    startedHowKo: '2016.4 채택 → 2018.5 시행 → 2020.2 개보법 전면개정 → 2023 적정성.',
    stages: [
      {
        kind: 'legislation',
        year: '2016–2018',
        title: 'GDPR adoption and application',
        titleKo: 'GDPR 채택·시행',
        summary: 'EU adopts then applies GDPR.',
        summaryKo: 'EU GDPR 채택 후 시행.',
        where: 'EU',
        sourceUrl: 'https://commission.europa.eu/law/law-topic/data-protection_en',
      },
      {
        kind: 'legislation',
        year: '2020–2023',
        title: 'Korea PIPA reform + adequacy',
        titleKo: '개보법 개혁·적정성',
        summary: 'Full PIPA revision and subsequent EU adequacy decision.',
        summaryKo: '개보법 전면개정과 이후 EU 적정성 결정.',
        where: 'PIPC / EU',
        sourceUrl: 'https://www.pipc.go.kr/',
      },
    ],
  },

  'icao-corsia-1': {
    purpose:
      'Article 5 requires Member States to keep land-use accounts that reflect emissions and removals, and limits the choice to omit a carbon pool.',
    purposeKo:
      '제5조는 회원국이 배출과 흡수원을 반영하는 토지이용 계정을 유지하게 하고, 탄소 풀을 빼는 선택을 제한한다.',
    startedWhere: 'EU land-use regulation, article 5',
    startedWhereKo: 'EU 토지이용 규칙 제5조',
    startedHow: 'The stored Korean page is the Aviation Safety Act. Article 12 requires an aircraft registration certificate and does not state an offsetting duty.',
    startedHowKo: '저장된 한국 페이지는 항공안전법이다. 제12조는 항공기 등록증명서 발급 의무이며 상쇄 의무를 말하지 않는다.',
    stages: [
      {
        kind: 'legislation',
        year: '2021–2030',
        title: 'Land-use accounting rules',
        titleKo: '토지이용 계정 규칙',
        summary: 'Member States shall prepare accounts, prevent double counting, and may omit a pool only when it is not a source.',
        summaryKo: '회원국은 계정을 준비하고 이중 계상을 방지하여야 하며, 배출원이 아닌 풀만 뺄 수 있다.',
        where: 'EU',
        sourceUrl: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018R0841',
      },
      {
        kind: 'legislation',
        year: '2026',
        title: 'Aviation Safety Act article 12',
        titleKo: '항공안전법 제12조',
        summary: 'The minister shall issue an aircraft registration certificate after registration.',
        summaryKo: '등록 후 국토교통부장관이 항공기 등록증명서를 발급하여야 한다.',
        where: '국토교통부',
        sourceUrl: 'https://www.law.go.kr/법령/항공안전법',
      },
    ],
  },

  'icao-ltag-1': {
    purpose:
      'Commit aviation to a long-term net-zero aspirational goal so domestic aviation law tracks ICAO climate ambition.',
    purposeKo:
      '항공을 장기 넷제로 목표에 묶어 국내 항공법이 ICAO 기후 야심을 따르게 하려는 목적.',
    startedWhere: 'ICAO 41st Assembly LTAG (2022)',
    startedWhereKo: 'ICAO 제41차 총회 LTAG(2022)',
    startedHow: 'ICAO LTAG 2022 → Korean Aviation Business Act amended 2024.',
    startedHowKo: '2022 ICAO LTAG → 2024 항공사업법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '2022',
        title: 'ICAO Long-Term Aspirational Goal',
        titleKo: 'ICAO 장기 목표(LTAG)',
        summary: 'Net-zero CO₂ for international aviation by 2050 (aspirational).',
        summaryKo: '국제항공 2050 넷제로(목표).',
        where: 'ICAO',
        sourceUrl: 'https://www.icao.int/environmental-protection/Pages/LTAG.aspx',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea Aviation Business Act amendment',
        titleKo: '항공사업법 개정',
        summary: 'Domestic aviation statute updated toward LTAG alignment.',
        summaryKo: 'LTAG 정합을 향한 국내 항공법 개정.',
        where: 'MOLIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'ilo-asbestos-1': {
    purpose:
      'Phase out asbestos exposure through international labour/health standards then a domestic ban and safety management act.',
    purposeKo:
      '국제 노동·보건 기준으로 석면 노출을 단계적으로 없애고 국내 금지·안전관리법으로 고정하려는 목적.',
    startedWhere: 'ILO Asbestos Convention C162 (1986)',
    startedWhereKo: 'ILO 석면협약 C162(1986)',
    startedHow:
      'ILO C162 (1986) → Korea phased ban from 2009 → Asbestos Safety Management Act 2011.',
    startedHowKo: '1986 ILO C162 → 2009 단계적 금지 → 2011 석면안전관리법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1986',
        title: 'ILO Asbestos Convention C162',
        titleKo: 'ILO 석면협약 C162',
        summary: 'International labour standard on asbestos safety.',
        summaryKo: '석면 안전에 관한 국제 노동 기준.',
        where: 'ILO',
        sourceUrl: 'https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB:12100:0::NO::P12100_ILO_CODE:C162',
      },
      {
        kind: 'legislation',
        year: '2009–2011',
        title: 'Korea asbestos ban + Asbestos Act',
        titleKo: '한국 석면 금지·석면안전관리법',
        summary: 'Phased ban then dedicated safety management statute.',
        summaryKo: '단계적 금지 후 안전관리 전담법.',
        where: 'MOEL / ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imo-ballast-water-1': {
    purpose:
      'Stop ships from moving invasive species via ballast water — treat or manage ballast before discharge.',
    purposeKo:
      '선박 평형수로 침입종이 이동하지 않게 — 배출 전 처리·관리.',
    startedWhere: 'IMO Ballast Water Management Convention (2004; in force 2017)',
    startedWhereKo: 'IMO 평형수관리협약(2004; 2017 발효)',
    startedHow:
      'BWM Convention 2004/2017 → Korean Marine Environment Management Act path from 2007.',
    startedHowKo: '2004/2017 BWM → 2007부터 해양환경관리법 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '2004–2017',
        title: 'IMO BWM Convention',
        titleKo: 'IMO 평형수관리협약',
        summary: 'Global rules for ballast water management and treatment.',
        summaryKo: '평형수 관리·처리의 글로벌 규칙.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/OurWork/Environment/Pages/BallastWaterManagement.aspx',
      },
      {
        kind: 'legislation',
        year: '2007–',
        title: 'Korea Marine Environment Management Act',
        titleKo: '해양환경관리법',
        summary: 'Domestic marine environment statute covering ballast controls.',
        summaryKo: '평형수 통제를 담는 국내 해양환경법.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imo-marpol-1': {
    purpose:
      'Prevent ship-source pollution of the marine environment through MARPOL annexes mirrored in domestic ship safety and environment law.',
    purposeKo:
      'MARPOL 부속서를 국내 선박 안전·환경법에 반영해 선박기인 해양오염을 막으려는 목적.',
    startedWhere: 'IMO MARPOL (1973/78; Annex VI 1997/2005)',
    startedWhereKo: 'IMO MARPOL(1973/78; 부속서 VI 1997/2005)',
    startedHow: 'MARPOL + Annex VI → Korean Ship Safety Act updates through 2024.',
    startedHowKo: 'MARPOL·부속서 VI → 2024까지 선박안전법 반영.',
    stages: [
      {
        kind: 'soft_law',
        year: '1973–2005',
        title: 'MARPOL Convention + Annex VI',
        titleKo: 'MARPOL·부속서 VI',
        summary: 'International convention for prevention of pollution from ships.',
        summaryKo: '선박기인 오염 방지 국제협약.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/About/Conventions/Pages/International-Convention-for-the-Prevention-of-Pollution-from-Ships-(MARPOL).aspx',
      },
      {
        kind: 'legislation',
        year: '–2024',
        title: 'Korea Ship Safety Act alignment',
        titleKo: '선박안전법 정합',
        summary: 'Domestic ship safety statute updated for MARPOL obligations.',
        summaryKo: 'MARPOL 의무를 반영한 국내 선박안전법.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imo-sulphur-1': {
    purpose:
      'Cut ship sulphur emissions in ports and seas via MARPOL Annex VI 0.50% global cap and emission-control area rules.',
    purposeKo:
      'MARPOL 부속서 VI 0.50% 전 세계 황 상한·배출통제해역으로 항만·해상 황산화물 배출을 줄이려는 목적.',
    startedWhere: 'IMO MARPOL Annex VI sulphur cap',
    startedWhereKo: 'IMO MARPOL 부속서 VI 황 규제',
    startedHow: 'Decree amendment 2019 → phased enforcement 2020–2021.',
    startedHowKo: '2019 시행령 개정 → 2020–2021 단계 시행.',
    stages: [
      {
        kind: 'soft_law',
        year: '2020',
        title: 'IMO global sulphur cap',
        titleKo: 'IMO 전 세계 황 상한',
        summary: '0.50% m/m sulphur limit for ship fuel oil.',
        summaryKo: '선박 연료유 황 함량 0.50% 상한.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/mediacentre/hottopics/pages/sulphur-2020.aspx',
      },
      {
        kind: 'enforcement',
        year: '2019–2021',
        title: 'Korea sulphur decree + phased enforcement',
        titleKo: '한국 황 규제 시행령·단계 시행',
        summary: 'Domestic decree amendment then phased port/sea enforcement.',
        summaryKo: '국내 시행령 개정 후 항만·해상 단계 시행.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'ramsar-wetlands-3': {
    purpose:
      'Conserve wetlands of international importance and embed Ramsar obligations in Korea’s Wetlands Conservation Act.',
    purposeKo:
      '국제적으로 중요한 습지를 보전하고 람사르 의무를 습지보전법에 심으려는 목적.',
    startedWhere: 'Ramsar Convention (1971)',
    startedWhereKo: '람사르협약(1971)',
    startedHow: 'Ramsar 1971 → Korea accession 1997 → COP10 Changwon / Wetlands Conservation Act 2008.',
    startedHowKo: '1971 람사르 → 1997 가입 → 2008 COP10 창원·습지보전법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1971–1997',
        title: 'Ramsar Convention + Korea accession',
        titleKo: '람사르협약·한국 가입',
        summary: 'Wetlands of international importance; Korea joins 1997.',
        summaryKo: '국제적으로 중요한 습지; 1997 한국 가입.',
        where: 'Ramsar',
        sourceUrl: 'https://www.ramsar.org/about/the-convention-on-wetlands',
      },
      {
        kind: 'legislation',
        year: '2008',
        title: 'Wetlands Conservation Act / COP10 Changwon',
        titleKo: '습지보전법·COP10 창원',
        summary: 'Domestic wetlands statute alongside hosting COP10.',
        summaryKo: 'COP10 개최와 함께 국내 습지보전법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'rotterdam-pic-1': {
    purpose:
      'Require prior informed consent before trading listed hazardous chemicals so importing countries are not blindsided.',
    purposeKo:
      '등재 유해화학물질 무역 전 사전통보동의를 요구해 수입국이 기습당하지 않게 하려는 목적.',
    startedWhere: 'Rotterdam Convention (1998; in force 2004)',
    startedWhereKo: '로테르담협약(1998; 2004 발효)',
    startedHow: 'Rotterdam 1998/2004 → Korean K-REACH Act 2015.',
    startedHowKo: '1998/2004 로테르담 → 2015 화평법(K-REACH).',
    stages: [
      {
        kind: 'soft_law',
        year: '1998–2004',
        title: 'Rotterdam PIC Convention',
        titleKo: '로테르담 PIC 협약',
        summary: 'Prior Informed Consent procedure for hazardous chemicals in trade.',
        summaryKo: '무역 유해화학물질 사전통보동의 절차.',
        where: 'Rotterdam Convention',
        sourceUrl: 'https://www.pic.int/TheConvention/Overview/tabid/1044/language/en-US/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '2015',
        title: 'Korea K-REACH Act',
        titleKo: '화평법(K-REACH)',
        summary: 'Domestic chemical registration and evaluation statute.',
        summaryKo: '국내 화학물질 등록·평가법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'stockholm-pfas-1': {
    purpose:
      'Eliminate or restrict persistent PFAS listed under Stockholm so Korea’s Chemicals Act tracks POP listing waves.',
    purposeKo:
      '스톡홀름에 등재된 잔류성 PFAS를 제거·제한해 화학물질법이 POP 등재 파도를 따르게 하려는 목적.',
    startedWhere: 'Stockholm Convention PFAS listings (PFOS 2009 → PFOA 2019 → PFHxS 2022)',
    startedWhereKo: '스톡홀름 PFAS 등재(PFOS 2009 → PFOA 2019 → PFHxS 2022)',
    startedHow:
      'PFOS listed 2009 → Korean Chemicals Act 2015 → PFOA 2019 → PFHxS 2022 listings feed domestic controls.',
    startedHowKo: '2009 PFOS → 2015 화학물질법 → 2019 PFOA → 2022 PFHxS.',
    stages: [
      {
        kind: 'soft_law',
        year: '2009–2022',
        title: 'Stockholm PFAS listing waves',
        titleKo: '스톡홀름 PFAS 등재 파도',
        summary: 'PFOS, PFOA, PFHxS successively listed as POPs.',
        summaryKo: 'PFOS·PFOA·PFHxS 순차 POP 등재.',
        where: 'Stockholm Convention',
        sourceUrl: 'https://www.pops.int/TheConvention/ThePOPs/tabid/673/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '2015–',
        title: 'Korea Chemicals Control Act path',
        titleKo: '화학물질관리법 경로',
        summary: 'Domestic chemical controls tracking POP listings.',
        summaryKo: 'POP 등재를 따르는 국내 화학물질 통제.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'un-energy-hydrogen-1': {
    purpose:
      'Build a hydrogen economy under UN energy-dialogue framing and lock support rules into Korea’s Hydrogen Economy Act.',
    purposeKo:
      'UN 에너지 대화 틀에서 수소경제를 키우고 수소경제법을 지원 규칙으로 고정하려는 목적.',
    startedWhere: 'UN High-Level Dialogue on Energy / hydrogen economy discourse',
    startedWhereKo: 'UN 고위급 에너지 대화·수소경제 담론',
    startedHow:
      'Korea Hydrogen Economy Act 2020 (ahead of 2021 UN dialogue) → amendments 2024.',
    startedHowKo: '2020 수소경제법(2021 UN 대화 전) → 2024 개정.',
    stages: [
      {
        kind: 'recommendation',
        year: '2021',
        title: 'UN High-Level Dialogue on Energy',
        titleKo: 'UN 고위급 에너지 대화',
        summary: 'Global energy transition dialogue including clean fuels.',
        summaryKo: '청정 연료를 포함한 글로벌 에너지 전환 대화.',
        where: 'UN',
        sourceUrl: 'https://www.un.org/en/energy',
      },
      {
        kind: 'legislation',
        year: '2020–2024',
        title: 'Korea Hydrogen Economy Act',
        titleKo: '수소경제 육성법',
        summary: 'Domestic statute promoting hydrogen industry and infrastructure.',
        summaryKo: '수소 산업·인프라를 육성하는 국내법.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unclos-eez-2': {
    purpose:
      'Define exclusive economic zone rights and duties under UNCLOS so Korea can manage fisheries and resources out to 200 nm.',
    purposeKo:
      'UNCLOS 아래 EEZ 권리·의무를 정해 200해리까지 어업·자원을 관리하려는 목적.',
    startedWhere: 'UNCLOS EEZ regime (1982)',
    startedWhereKo: 'UNCLOS EEZ 체제(1982)',
    startedHow: 'UNCLOS 1982 → Korea EEZ Act on ratification 1996 → Korea–China provisional measures waters 2015.',
    startedHowKo: '1982 UNCLOS → 1996 비준·EEZ법 → 2015 한·중 잠정조치수역.',
    stages: [
      {
        kind: 'soft_law',
        year: '1982',
        title: 'UNCLOS EEZ provisions',
        titleKo: 'UNCLOS EEZ 조항',
        summary: 'Exclusive Economic Zone rights and duties.',
        summaryKo: '배타적 경제수역 권리·의무.',
        where: 'UNCLOS',
        sourceUrl: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf',
      },
      {
        kind: 'legislation',
        year: '1996–2015',
        title: 'Korea EEZ Act + bilateral arrangements',
        titleKo: 'EEZ법·양자 합의',
        summary: 'Domestic EEZ statute and provisional measures waters with China.',
        summaryKo: '국내 EEZ법과 중국과의 잠정조치수역.',
        where: 'MOFA / MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unclos-marine-env-1': {
    purpose:
      'Protect the marine environment under UNCLOS Part XII and implement duties through Korea’s Marine Environment Management Act.',
    purposeKo:
      'UNCLOS 제12부 아래 해양환경을 보호하고 해양환경관리법으로 의무를 이행하려는 목적.',
    startedWhere: 'UNCLOS Part XII (1982; in force 1994)',
    startedWhereKo: 'UNCLOS 제12부(1982; 1994 발효)',
    startedHow: 'UNCLOS 1982/1994 → Korean Marine Environment Act 2007.',
    startedHowKo: '1982/1994 UNCLOS → 2007 해양환경관리법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1982–1994',
        title: 'UNCLOS Part XII',
        titleKo: 'UNCLOS 제12부',
        summary: 'Protection and preservation of the marine environment.',
        summaryKo: '해양환경의 보호·보존.',
        where: 'UNCLOS',
        sourceUrl: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf',
      },
      {
        kind: 'legislation',
        year: '2007',
        title: 'Korea Marine Environment Management Act',
        titleKo: '해양환경관리법',
        summary: 'Domestic marine environment protection statute.',
        summaryKo: '국내 해양환경 보호법.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unclos-territorial-sea-2': {
    purpose:
      'Set territorial sea breadth and innocent-passage rules under UNCLOS so coastal sovereignty has a clear legal line.',
    purposeKo:
      'UNCLOS 아래 영해 폭·무해통항 규칙을 정해 연안 주권의 법적 경계를 명확히 하려는 목적.',
    startedWhere: 'UNCLOS territorial sea regime (1982)',
    startedWhereKo: 'UNCLOS 영해 체제(1982)',
    startedHow:
      'Korea Territorial Sea Act 1977 → UNCLOS 1982 → ratification and full Act revision 1996.',
    startedHowKo: '1977 영해법 → 1982 UNCLOS → 1996 비준·전면개정.',
    stages: [
      {
        kind: 'legislation',
        year: '1977',
        title: 'Korea Territorial Sea Act (pre-UNCLOS)',
        titleKo: '영해법(UNCLOS 이전)',
        summary: 'Domestic territorial sea statute before UNCLOS ratification.',
        summaryKo: 'UNCLOS 비준 전 국내 영해법.',
        where: 'Korea',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '1982–1996',
        title: 'UNCLOS + Korea ratification / Act revision',
        titleKo: 'UNCLOS·비준·영해법 개정',
        summary: 'UNCLOS territorial sea rules; Korea revises Act on ratification.',
        summaryKo: 'UNCLOS 영해 규칙; 비준과 함께 영해법 개정.',
        where: 'UNCLOS / MOFA',
        sourceUrl: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf',
      },
    ],
  },

  'unfccc-global-stocktake-1': {
    purpose:
      'Assess collective Paris progress every five years and feed findings into Korea’s carbon-neutrality planning cycle.',
    purposeKo:
      '5년마다 파리 집단 진전을 평가하고 결과를 한국 탄소중립 계획 주기에 넣으려는 목적.',
    startedWhere: 'Paris Agreement Art.14 Global Stocktake',
    startedWhereKo: '파리협정 제14조 전지구적 이행점검(GST)',
    startedHow:
      'Paris Art.14 → first GST at COP28 (2023) → Korea Carbon Neutrality Framework path from 2022.',
    startedHowKo: '파리 제14조 → 2023 COP28 1차 GST → 2022부터 탄소중립 기본법 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015–2023',
        title: 'Paris GST → COP28 first conclusion',
        titleKo: '파리 GST → COP28 1차 결론',
        summary: 'Five-year collective progress assessment under Art.14.',
        summaryKo: '제14조 아래 5년 단위 집단 진전 평가.',
        where: 'UNFCCC',
        sourceUrl: 'https://unfccc.int/topics/global-stocktake',
      },
      {
        kind: 'legislation',
        year: '2022–',
        title: 'Korea carbon-neutrality planning cycle',
        titleKo: '한국 탄소중립 계획 주기',
        summary: 'Domestic neutrality framework absorbing GST signals.',
        summaryKo: 'GST 신호를 흡수하는 국내 탄소중립 틀.',
        where: 'ME',
        sourceUrl: 'https://www.me.go.kr/',
      },
    ],
  },

  'who-ncd-1': {
    purpose:
      'Cut premature NCD deaths through a WHO global action plan mirrored in Korea’s Health Promotion Act and HP2030 plans.',
    purposeKo:
      'WHO 글로벌 행동계획을 건강증진법·HP2030에 반영해 조기 NCD 사망을 줄이려는 목적.',
    startedWhere: 'WHO NCD Global Action Plan (2013)',
    startedWhereKo: 'WHO NCD 글로벌 행동계획(2013)',
    startedHow:
      'Korea Health Promotion Act 1995 → WHO NCD GAP 2013 → HP2030 (5th plan) 2021.',
    startedHowKo: '1995 건강증진법 → 2013 WHO NCD GAP → 2021 HP2030.',
    stages: [
      {
        kind: 'legislation',
        year: '1995',
        title: 'Korea Health Promotion Act',
        titleKo: '국민건강증진법',
        summary: 'Domestic health-promotion statute predating WHO NCD GAP.',
        summaryKo: 'WHO NCD GAP 이전의 국내 건강증진법.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'recommendation',
        year: '2013–2021',
        title: 'WHO NCD GAP → HP2030',
        titleKo: 'WHO NCD GAP → HP2030',
        summary: 'Global NCD action plan feeding national HP2030.',
        summaryKo: '글로벌 NCD 계획이 국가 HP2030에 반영.',
        where: 'WHO / MOHW',
        sourceUrl: 'https://www.who.int/publications/i/item/9789241506236',
      },
    ],
  },

  'who-rehab-1': {
    purpose:
      'Scale rehabilitation as essential health service under WHO Rehabilitation 2030, mirrored in Korea’s Disability Health Rights Act.',
    purposeKo:
      'WHO Rehabilitation 2030 아래 재활을 필수 보건서비스로 확대하고 장애인건강권법에 반영하려는 목적.',
    startedWhere: 'WHO Rehabilitation 2030 (2017)',
    startedWhereKo: 'WHO Rehabilitation 2030(2017)',
    startedHow:
      'WHO Rehabilitation 2030 (2017) same year as Korea Disability Health Rights Act → regional plans 2018.',
    startedHowKo: '2017 WHO Rehab 2030·장애인건강권법 → 2018 지역계획.',
    stages: [
      {
        kind: 'recommendation',
        year: '2017',
        title: 'WHO Rehabilitation 2030',
        titleKo: 'WHO Rehabilitation 2030',
        summary: 'Call to scale rehabilitation in health systems.',
        summaryKo: '보건체계에서 재활 확대를 촉구.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/initiatives/rehabilitation-2030',
      },
      {
        kind: 'legislation',
        year: '2017–2018',
        title: 'Korea Disability Health Rights Act + regional plans',
        titleKo: '장애인건강권법·지역계획',
        summary: 'Domestic disability health rights statute and follow-on plans.',
        summaryKo: '국내 장애인건강권법과 후속 계획.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'automotive-cyber-1': {
    purpose:
      'Require vehicle cybersecurity type-approval so connected cars cannot ship without UNECE WP.29-grade controls.',
    purposeKo:
      '연결 자동차가 UNECE WP.29급 통제 없이 출시되지 않도록 사이버보안 형식승인을 요구하려는 목적.',
    startedWhere: 'UNECE UN R155 / WP.29',
    startedWhereKo: 'UNECE UN R155 / WP.29',
    startedHow:
      'Act amendment 2024 → new vehicle types 2025 → all new vehicles 2027.',
    startedHowKo: '2024 법 개정 → 2025 신규 차종 → 2027 모든 신차.',
    stages: [
      {
        kind: 'soft_law',
        year: 'UN R155',
        title: 'UNECE automotive cybersecurity regulation',
        titleKo: 'UNECE 자동차 사이버보안 규정',
        summary: 'WP.29 type-approval cybersecurity requirements for vehicles.',
        summaryKo: '차량 형식승인 사이버보안 요건.',
        where: 'UNECE',
        sourceUrl: 'https://unece.org/transport/vehicle-regulations',
      },
      {
        kind: 'legislation',
        year: '2024–2027',
        title: 'Korea phased vehicle cyber mandate',
        titleKo: '한국 차량 사이버 단계 의무',
        summary: 'Domestic amendment then phased coverage of new vehicle types.',
        summaryKo: '국내 개정 후 신규 차종 단계 적용.',
        where: 'MOLIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'competition-pcpa-1': {
    purpose:
      'Impose ex-ante platform competition rules inspired by the EU DMA, with domestic oscillation between ex-post and ex-ante approaches.',
    purposeKo:
      'EU DMA에서 영감을 받은 사전 플랫폼 경쟁 규칙을 두되, 사후·사전 접근 사이에서 국내 진폭이 있는 목적.',
    startedWhere: 'EU Digital Markets Act (DMA)',
    startedWhereKo: 'EU 디지털시장법(DMA)',
    startedHow: 'PCPA 2023 → ex-post retreat 2024 → ex-ante revival 2025.',
    startedHowKo: '2023 PCPA → 2024 사후 후퇴 → 2025 사전 부활.',
    stages: [
      {
        kind: 'legislation',
        year: 'DMA',
        title: 'EU Digital Markets Act',
        titleKo: 'EU 디지털시장법',
        summary: 'Ex-ante obligations for gatekeeper platforms.',
        summaryKo: '게이트키퍼 플랫폼 사전 의무.',
        where: 'EU',
        sourceUrl: 'https://digital-markets-act.ec.europa.eu/',
      },
      {
        kind: 'legislation',
        year: '2023–2025',
        title: 'Korea PCPA oscillation',
        titleKo: '한국 PCPA 진폭',
        summary: 'Platform Competition Promotion Act path with ex-ante/ex-post swings.',
        summaryKo: '사전·사후 진폭이 있는 플랫폼경쟁촉진법 경로.',
        where: 'KFTC',
        sourceUrl: 'https://www.ftc.go.kr/',
      },
    ],
  },

  'fatf-crypto-1': {
    purpose:
      'Bring virtual-asset flows under Travel Rule and AML so crypto cannot bypass financial-crime controls.',
    purposeKo:
      '가상자산 흐름을 Travel Rule·AML 아래로 가져와 암호자산이 금융범죄 통제를 우회하지 못하게 하려는 목적.',
    startedWhere: 'FATF virtual-asset / Travel Rule standards',
    startedWhereKo: 'FATF 가상자산·Travel Rule 기준',
    startedHow:
      'Specified Financial Info Act amendments 2024 → Virtual Asset User Protection Act 2024 → AML stack.',
    startedHowKo: '2024 특금법 개정·가상자산이용자보호법 → AML 체계.',
    stages: [
      {
        kind: 'soft_law',
        year: 'FATF',
        title: 'FATF Travel Rule / VASPs',
        titleKo: 'FATF Travel Rule·VASP',
        summary: 'AML/CFT expectations for virtual-asset service providers.',
        summaryKo: '가상자산사업자 AML/CFT 기대.',
        where: 'FATF',
        sourceUrl: 'https://www.fatf-gafi.org/en/topics/virtual-assets.html',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea VASP + user-protection statutes',
        titleKo: '한국 VASP·이용자보호법',
        summary: 'Domestic Travel Rule amendments and virtual-asset user protection.',
        summaryKo: '국내 Travel Rule 개정과 가상자산 이용자 보호.',
        where: 'FSC / FIU',
        sourceUrl: 'https://www.fsc.go.kr/',
      },
    ],
  },

  'artemis-accords-korea-1': {
    purpose:
      'Align civil lunar and outer-space cooperation with Artemis Accords norms and update the Space Development Promotion Act accordingly.',
    purposeKo:
      '민간 달·우주 협력을 Artemis Accords 규범에 맞추고 우주개발진흥법을 그에 맞게 개정하려는 목적.',
    startedWhere: 'NASA Artemis Accords (2020)',
    startedWhereKo: 'NASA Artemis Accords(2020)',
    startedHow: 'Accords 2020 → Korea signature 2021 → Space Development Promotion Act amend 2024.',
    startedHowKo: '2020 Accords → 2021 한국 서명 → 2024 우주개발진흥법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '2020–2021',
        title: 'Artemis Accords + Korea signature',
        titleKo: 'Artemis Accords·한국 서명',
        summary: 'Principles for civil exploration cooperation; Korea signs 2021.',
        summaryKo: '민간 탐사 협력 원칙; 2021 한국 서명.',
        where: 'NASA / UNOOSA discourse',
        sourceUrl: 'https://www.nasa.gov/artemis-accords/',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea Space Development Promotion Act amendment',
        titleKo: '우주개발진흥법 개정',
        summary: 'Domestic space statute updated after Accords signature.',
        summaryKo: 'Accords 서명 후 국내 우주법 개정.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'basel-plastic-waste-1': {
    purpose:
      'Treat plastic waste as controlled Basel waste streams and force circular-economy rules so scrap plastics cannot freely dump across borders.',
    purposeKo:
      '플라스틱 폐기물을 바젤 통제 흐름으로 다루고 순환경제 규칙으로 고철 플라스틱의 자유 투기를 막으려는 목적.',
    startedWhere: 'Basel Plastic Waste Amendments (2019; effective 2021)',
    startedWhereKo: '바젤 플라스틱폐기물 개정(2019; 2021 발효)',
    startedHow: 'Basel plastic amendments 2019/2021 → Korean Circular Economy Act 2024.',
    startedHowKo: '2019/2021 바젤 플라스틱 → 2024 순환경제법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2019–2021',
        title: 'Basel plastic waste amendments',
        titleKo: '바젤 플라스틱폐기물 개정',
        summary: 'PIC controls extended to many plastic waste streams.',
        summaryKo: '다수 플라스틱 폐기물 흐름에 PIC 확대.',
        where: 'Basel Convention',
        sourceUrl: 'https://www.basel.int/Implementation/Plasticwaste/Overview/tabid/6068/Default.aspx',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea Circular Economy Act',
        titleKo: '순환경제법',
        summary: 'Domestic circular-economy statute after Basel plastic rules.',
        summaryKo: '바젤 플라스틱 규칙 이후 국내 순환경제법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'basel-waste-management-1': {
    purpose:
      'Frame national waste management under Basel’s environmentally sound management idea, even where Korea’s Waste Management Act preceded the Convention.',
    purposeKo:
      '한국 폐기물관리법이 협약보다 앞서더라도 바젤의 환경적으로 건전한 관리 이념 아래 국가 폐기물 관리를 틀 지으려는 목적.',
    startedWhere: 'Basel Convention (1989)',
    startedWhereKo: '바젤협약(1989)',
    startedHow:
      'Korea Waste Management Act 1986 (preceded Convention) → Basel 1989 → Act amendments through 2024.',
    startedHowKo: '1986 폐기물관리법(협약 선행) → 1989 바젤 → 2024까지 개정.',
    stages: [
      {
        kind: 'legislation',
        year: '1986',
        title: 'Korea Waste Management Act (pre-Basel)',
        titleKo: '폐기물관리법(바젤 이전)',
        summary: 'Domestic waste statute enacted before Basel adoption.',
        summaryKo: '바젤 채택 전 제정된 국내 폐기물법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '1989–2024',
        title: 'Basel ESM frame + Act amendments',
        titleKo: '바젤 ESM 틀·법 개정',
        summary: 'Convention framework continues to shape domestic amendments.',
        summaryKo: '협약 틀이 국내 개정을 계속 형성.',
        where: 'Basel / ME',
        sourceUrl: 'https://www.basel.int/TheConvention/Overview/tabid/1271/Default.aspx',
      },
    ],
  },

  'bis-agora-1': {
    purpose:
      'Test tokenised cross-border payments and CBDC rails under a BIS Innovation Hub project so domestic CBDC pilots connect to multilateral experiments.',
    purposeKo:
      'BIS 혁신허브 프로젝트 아래 토큰화 국경 결제·CBDC 레일을 시험해 국내 CBDC 파일럿을 다자 실험에 연결하려는 목적.',
    startedWhere: 'BIS Project Agora (2024)',
    startedWhereKo: 'BIS Project Agora(2024)',
    startedHow:
      'Korea CBDC pilots 2020–2023 → Agora participation 2024 → e-KRW / digital finance path 2025.',
    startedHowKo: '2020–2023 CBDC 파일럿 → 2024 Agora 참여 → 2025 e-KRW 경로.',
    stages: [
      {
        kind: 'capability',
        year: '2020–2023',
        title: 'Korea CBDC pilots',
        titleKo: '한국 CBDC 파일럿',
        summary: 'BOK CBDC experiments preceding Agora.',
        summaryKo: 'Agora 이전 BOK CBDC 실험.',
        where: 'BOK',
        sourceUrl: 'https://www.bok.or.kr/',
      },
      {
        kind: 'pilot',
        year: '2024–2025',
        title: 'BIS Project Agora participation',
        titleKo: 'BIS Project Agora 참여',
        summary: 'Multilateral tokenised payment experiment with Korea participation.',
        summaryKo: '한국이 참여하는 다자 토큰화 결제 실험.',
        where: 'BIS IH',
        sourceUrl: 'https://www.bis.org/about/bisih/topics/fmis/agora.htm',
      },
    ],
  },

  'bis-blueprint-1': {
    purpose:
      'Use the BIS future-monetary-system blueprint as the conceptual frame for Korea’s CBDC tests and digital-finance infrastructure plans.',
    purposeKo:
      'BIS 미래 통화시스템 청사진을 한국 CBDC 시험·디지털금융 인프라 계획의 개념 틀로 쓰려는 목적.',
    startedWhere: 'BIS Blueprint for the Future Monetary System (2023)',
    startedWhereKo: 'BIS 미래 통화시스템 청사진(2023)',
    startedHow:
      'BIS Blueprint 2023 → BOK CBDC Test Phase 2 2023 → Digital Finance Infrastructure Plan 2024.',
    startedHowKo: '2023 BIS 청사진·BOK CBDC 2단계 → 2024 디지털금융 인프라 계획.',
    stages: [
      {
        kind: 'recommendation',
        year: '2023',
        title: 'BIS monetary-system blueprint',
        titleKo: 'BIS 통화시스템 청사진',
        summary: 'Conceptual architecture for future money and payments.',
        summaryKo: '미래 화폐·결제 개념 아키텍처.',
        where: 'BIS',
        sourceUrl: 'https://www.bis.org/publ/arpdf/ar2023e3.htm',
      },
      {
        kind: 'pilot',
        year: '2023–2024',
        title: 'Korea CBDC Phase 2 + digital-finance plan',
        titleKo: '한국 CBDC 2단계·디지털금융 계획',
        summary: 'Domestic CBDC tests and infrastructure planning.',
        summaryKo: '국내 CBDC 시험과 인프라 계획.',
        where: 'BOK / FSC',
        sourceUrl: 'https://www.bok.or.kr/',
      },
    ],
  },

  'cat-national-mechanism-2': {
    purpose:
      'Designate an independent National Preventive Mechanism under OPCAT so places of detention get regular preventive visits.',
    purposeKo:
      'OPCAT 아래 독립적 국가예방기구를 지정해 구금장소에 정기 예방 방문이 이뤄지게 하려는 목적.',
    startedWhere: 'OPCAT (2002)',
    startedWhereKo: 'OPCAT(2002)',
    startedHow:
      'OPCAT 2002 → Korea ratification 2022.12 → NPM designation 2023.1 → first annual report 2024.',
    startedHowKo: '2002 OPCAT → 2022.12 비준 → 2023.1 NPM 지정 → 2024 첫 연례보고서.',
    stages: [
      {
        kind: 'soft_law',
        year: '2002–2022',
        title: 'OPCAT + Korea ratification',
        titleKo: 'OPCAT·한국 비준',
        summary: 'Optional Protocol requiring NPMs; Korea ratifies 2022.',
        summaryKo: 'NPM을 요구하는 선택의정서; 2022 한국 비준.',
        where: 'OHCHR / CAT',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/optional-protocol-convention-against-torture-and-other-cruel',
      },
      {
        kind: 'enforcement',
        year: '2023–2024',
        title: 'Korea NPM designation + reporting',
        titleKo: '한국 NPM 지정·보고',
        summary: 'Domestic NPM designated; first annual report issued.',
        summaryKo: '국내 NPM 지정·첫 연례보고서.',
        where: 'Korea NPM',
        sourceUrl: 'https://www.humanrights.go.kr/',
      },
    ],
  },

  'chemical-weapons-cwc-1': {
    purpose:
      'Prohibit chemical weapons and implement OPCW verification duties through a dedicated Korean CW/BW prohibition act.',
    purposeKo:
      '화학무기를 금지하고 OPCW 검증 의무를 국내 화생방 금지법으로 이행하려는 목적.',
    startedWhere: 'Chemical Weapons Convention / OPCW (1993)',
    startedWhereKo: '화학무기금지협약·OPCW(1993)',
    startedHow: 'CWC opened 1993 → Korean implementing act 1996 (Act No. 5162).',
    startedHowKo: '1993 CWC 개방 → 1996 한국 이행법(법률 제5162호).',
    stages: [
      {
        kind: 'soft_law',
        year: '1993',
        title: 'Chemical Weapons Convention',
        titleKo: '화학무기금지협약',
        summary: 'Global ban and OPCW verification regime.',
        summaryKo: '전 세계 금지와 OPCW 검증 체제.',
        where: 'OPCW',
        sourceUrl: 'https://www.opcw.org/chemical-weapons-convention',
      },
      {
        kind: 'legislation',
        year: '1996',
        title: 'Korea CW/BW prohibition implementing act',
        titleKo: '한국 화생방 금지 이행법',
        summary: 'Domestic statute implementing CWC obligations.',
        summaryKo: 'CWC 의무를 이행하는 국내법.',
        where: 'Korea',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'crc-education-2': {
    purpose:
      'Expand free and compulsory education in line with CRC right-to-education expectations — from middle school to early childhood and free high school.',
    purposeKo:
      'CRC 교육권 기대에 맞춰 무상·의무교육을 확대 — 중학교에서 누리과정·고교 무상까지.',
    startedWhere: 'CRC (1989)',
    startedWhereKo: '아동권리협약(1989)',
    startedHow:
      'CRC 1989 → middle-school compulsory 2004 → Nuri curriculum 2012 → free high school 2021.',
    startedHowKo: '1989 CRC → 2004 중학교 의무 → 2012 누리과정 → 2021 고교 무상.',
    stages: [
      {
        kind: 'soft_law',
        year: '1989',
        title: 'CRC right to education',
        titleKo: 'CRC 교육권',
        summary: 'Convention frames children’s right to education.',
        summaryKo: '아동 교육권을 틀 짓는 협약.',
        where: 'CRC',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
      {
        kind: 'legislation',
        year: '2004–2021',
        title: 'Korea compulsory / free education expansion',
        titleKo: '한국 의무·무상교육 확대',
        summary: 'Middle-school compulsory, Nuri, then free high school.',
        summaryKo: '중학교 의무·누리과정·고교 무상.',
        where: 'MOE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'crc-optional-protocol-1': {
    purpose:
      'Ban child involvement in armed conflict and sexual exploitation via CRC optional protocols reflected in the Child Welfare Act.',
    purposeKo:
      'CRC 선택의정서로 아동의 무력분쟁 관여·성착취를 금지하고 아동복지법에 반영하려는 목적.',
    startedWhere: 'CRC Optional Protocols OPAC / OPSC',
    startedWhereKo: 'CRC 선택의정서 OPAC·OPSC',
    startedHow: 'CRC 1989 → Korea accession 1991 → OPAC/OPSC and Child Welfare Act path 2004.',
    startedHowKo: '1989 CRC → 1991 가입 → 2004 OPAC·OPSC·아동복지법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1989–2004',
        title: 'CRC + OPAC/OPSC',
        titleKo: 'CRC·OPAC/OPSC',
        summary: 'Optional protocols on armed conflict and sexual exploitation.',
        summaryKo: '무력분쟁·성착취 선택의정서.',
        where: 'CRC',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
      {
        kind: 'legislation',
        year: '2004',
        title: 'Korea Child Welfare Act alignment',
        titleKo: '아동복지법 정합',
        summary: 'Domestic child-welfare statute path after OP ratification.',
        summaryKo: '선택의정서 비준 후 국내 아동복지법 경로.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'crpd-accessibility-1': {
    purpose:
      'Make accessibility a rights obligation under CRPD Art.9 so disability anti-discrimination law covers the built and digital environment.',
    purposeKo:
      'CRPD 제9조 아래 접근성을 권리 의무로 두어 장애인차별금지법이 건축·디지털 환경을 포괄하게 하려는 목적.',
    startedWhere: 'CRPD Article 9 (Accessibility)',
    startedWhereKo: 'CRPD 제9조(접근성)',
    startedHow:
      'Korea Disability Anti-Discrimination Act 2007 → CRPD in force 2008 → Act amendments 2015.',
    startedHowKo: '2007 장차법 → 2008 CRPD 발효 → 2015 개정.',
    stages: [
      {
        kind: 'legislation',
        year: '2007–2015',
        title: 'Korea Disability Anti-Discrimination Act',
        titleKo: '장애인차별금지법',
        summary: 'Domestic accessibility and anti-discrimination statute.',
        summaryKo: '국내 접근성·차별금지법.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '2008',
        title: 'CRPD accessibility obligation',
        titleKo: 'CRPD 접근성 의무',
        summary: 'International accessibility rights frame.',
        summaryKo: '국제 접근성 권리 틀.',
        where: 'CRPD',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-persons-disabilities',
      },
    ],
  },

  'defense-nato-1': {
    purpose:
      'Raise defence interoperability with NATO standards (airworthiness, STO) even as a non-member partner.',
    purposeKo:
      '비회원 파트너로서도 NATO 표준(감항·STO)으로 국방 상호운용성을 높이려는 목적.',
    startedWhere: 'NATO interoperability / STO standards',
    startedWhereKo: 'NATO 상호운용성·STO 표준',
    startedHow: 'ITPP 2023 → airworthiness 2024 → NATO STO membership 2025.',
    startedHowKo: '2023 ITPP → 2024 감항 → 2025 NATO STO 멤버십.',
    stages: [
      {
        kind: 'soft_law',
        year: 'NATO STO',
        title: 'NATO defence standards path',
        titleKo: 'NATO 국방 표준 경로',
        summary: 'Interoperability and science/technology organisation standards.',
        summaryKo: '상호운용성·과학기술기구 표준.',
        where: 'NATO',
        sourceUrl: 'https://www.nato.int/cps/en/natohq/topics_49202.htm',
      },
      {
        kind: 'pilot',
        year: '2023–2025',
        title: 'Korea ITPP / airworthiness / STO',
        titleKo: '한국 ITPP·감항·STO',
        summary: 'Domestic steps toward NATO-aligned defence standards.',
        summaryKo: 'NATO 정합 국방 표준을 향한 국내 단계.',
        where: 'MND',
        sourceUrl: 'https://www.mnd.go.kr/',
      },
    ],
  },

  'esg-003': {
    purpose:
      'Move ESG disclosure from voluntary guidance toward CSRD-style mandatory corporate sustainability reporting.',
    purposeKo:
      'ESG 공시를 자발적 지침에서 CSRD식 의무 기업 지속가능성 보고로 옮기려는 목적.',
    startedWhere: 'EU CSRD + ESRS (2023–)',
    startedWhereKo: 'EU CSRD·ESRS(2023–)',
    startedHow: 'EU CSRD 2023 → Korea ESG disclosure roadmap 2025–2026.',
    startedHowKo: '2023 EU CSRD → 2025–2026 한국 ESG 공시 로드맵.',
    stages: [
      {
        kind: 'legislation',
        year: '2023',
        title: 'EU CSRD / ESRS',
        titleKo: 'EU CSRD·ESRS',
        summary: 'Mandatory sustainability reporting standards in the EU.',
        summaryKo: 'EU 의무 지속가능성 보고 기준.',
        where: 'EU',
        sourceUrl: 'https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/company-reporting-and-auditing/company-reporting/corporate-sustainability-reporting_en',
      },
      {
        kind: 'recommendation',
        year: '2025–2026',
        title: 'Korea ESG disclosure roadmap',
        titleKo: '한국 ESG 공시 로드맵',
        summary: 'Domestic roadmap toward CSRD-comparable disclosure.',
        summaryKo: 'CSRD 상응 공시를 향한 국내 로드맵.',
        where: 'FSC',
        sourceUrl: 'https://www.fsc.go.kr/',
      },
    ],
  },

  'eu-ai-act-2': {
    purpose:
      'Risk-tier AI governance so high-risk systems face duties before market — mirrored in Korea’s AI Framework Act.',
    purposeKo:
      '고위험 AI에 시장 전 의무를 두는 위험 계층 거버넌스 — 한국 인공지능기본법에 반영.',
    startedWhere: 'EU AI Act (2024)',
    startedWhereKo: 'EU AI Act(2024)',
    startedHow:
      'EU AI Act approved 2024.3 → in force 2024.8 → Korea AI Framework Act 2024.12 → effective 2026.1.',
    startedHowKo: '2024.3 EU 승인 → 2024.8 발효 → 2024.12 한국 AI기본법 → 2026.1 시행.',
    stages: [
      {
        kind: 'capability',
        year: '2010s–',
        title: 'General-purpose / high-risk AI systems',
        titleKo: '범용·고위험 AI 시스템',
        summary: 'Pattern tracks AI capabilities the Act then regulates.',
        summaryKo: '이후 법이 규제하는 AI 역량을 전제.',
        where: 'Global AI industry',
        sourceUrl: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        kind: 'legislation',
        year: '2024–2026',
        title: 'EU AI Act → Korea AI Framework Act',
        titleKo: 'EU AI Act → 한국 인공지능기본법',
        summary: 'EU risk-based AI law then Korean framework statute.',
        summaryKo: 'EU 위험기반 AI법 후 한국 기본법.',
        where: 'EU / MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'eu-cbam-2': {
    purpose:
      'Price embedded carbon at the EU border so trading partners, including Korea, accelerate domestic carbon-neutrality law and reporting.',
    purposeKo:
      'EU 국경에서 내재 탄소에 가격을 매겨 한국 등 교역국이 국내 탄소중립법·보고를 가속하게 하려는 목적.',
    startedWhere: 'EU CBAM proposal (2021.7)',
    startedWhereKo: 'EU CBAM 제안(2021.7)',
    startedHow:
      'EU CBAM proposed 2021.7 → Korea Carbon Neutrality Act 2021.9 → CBAM transition 2023.10 → full CBAM 2026.',
    startedHowKo: '2021.7 CBAM 제안 → 2021.9 탄소중립기본법 → 2023.10 전환 → 2026 본시행.',
    stages: [
      {
        kind: 'legislation',
        year: '2021–2026',
        title: 'EU CBAM path',
        titleKo: 'EU CBAM 경로',
        summary: 'Proposal, transitional reporting, then definitive CBAM.',
        summaryKo: '제안·전환 보고·본격 CBAM.',
        where: 'EU',
        sourceUrl: 'https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en',
      },
      {
        kind: 'legislation',
        year: '2021–',
        title: 'Korea Carbon Neutrality Framework Act',
        titleKo: '탄소중립·녹색성장 기본법',
        summary: 'Domestic neutrality statute in the CBAM era.',
        summaryKo: 'CBAM 시대의 국내 탄소중립법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'eu-critical-raw-materials-3': {
    purpose:
      'Secure critical minerals supply chains under CRMA-style urgency, mirrored in Korea’s National Resource Security Special Act.',
    purposeKo:
      'CRMA식 긴급성으로 핵심광물 공급망을 확보하고 국가자원안보특별법에 반영하려는 목적.',
    startedWhere: 'EU Critical Raw Materials Act (2024.3)',
    startedWhereKo: 'EU 핵심원자재법(2024.3)',
    startedHow:
      'Korea National Resource Security Special Act Dec 2023 → EU CRMA Mar 2024 → Act in force Jun 2024 → 3-year critical minerals plan 2024.',
    startedHowKo: '2023.12 자원안보특별법 → 2024.3 EU CRMA → 2024.6 시행 → 2024 핵심광물 3개년.',
    stages: [
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea resource-security act + EU CRMA',
        titleKo: '한국 자원안보법·EU CRMA',
        summary: 'Parallel critical-minerals security statutes.',
        summaryKo: '병행하는 핵심광물 안보 입법.',
        where: 'MOTIE / EU',
        sourceUrl: 'https://single-market-economy.ec.europa.eu/sectors/raw-materials/critical-raw-materials-act_en',
      },
      {
        kind: 'recommendation',
        year: '2024',
        title: 'Korea critical minerals 3-year plan',
        titleKo: '핵심광물 3개년 계획',
        summary: 'Domestic implementation plan after the special act.',
        summaryKo: '특별법 이후 국내 이행 계획.',
        where: 'MOTIE',
        sourceUrl: 'https://www.motie.go.kr/',
      },
    ],
  },

  'eu-kets-1': {
    purpose:
      'Cap and trade GHG emissions on the EU ETS model so Korea’s industrial carbon price is market-based rather than subsidy-only.',
    purposeKo:
      'EU ETS 모델로 GHG를 총량·거래해 한국 산업 탄소가격을 보조금만이 아닌 시장으로 두려는 목적.',
    startedWhere: 'EU ETS (Directive 2003/87/EC)',
    startedWhereKo: 'EU ETS(지침 2003/87/EC)',
    startedHow: 'EU ETS 2003 instrument → Korean K-ETS enactment 2012.',
    startedHowKo: '2003 EU ETS → 2012 한국 배출권거래제 제정.',
    stages: [
      {
        kind: 'legislation',
        year: '2003',
        title: 'EU Emissions Trading System',
        titleKo: 'EU 배출권거래제',
        summary: 'Cap-and-trade for greenhouse gases in the EU.',
        summaryKo: 'EU GHG 총량·거래.',
        where: 'EU',
        sourceUrl: 'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32003L0087',
      },
      {
        kind: 'legislation',
        year: '2012',
        title: 'Korea Emissions Trading Scheme (K-ETS)',
        titleKo: '한국 배출권거래제(K-ETS)',
        summary: 'Domestic ETS statute on the EU model.',
        summaryKo: 'EU 모델의 국내 배출권거래법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'eu-reach-1': {
    purpose:
      'Register and evaluate chemicals under REACH/GHS logic so Korea’s K-REACH and Chemicals Control Act close the pre-market chemical gap.',
    purposeKo:
      'REACH·GHS 논리로 화학물질을 등록·평가해 화평법·화관법으로 시판 전 화학물질 공백을 메우려는 목적.',
    startedWhere: 'EU REACH (2007) / UN GHS',
    startedWhereKo: 'EU REACH(2007)·UN GHS',
    startedHow: 'EU REACH 2007 / GHS → Korea K-REACH & Chemicals Control Acts enacted 2013, in force 2015.',
    startedHowKo: '2007 REACH·GHS → 2013 화평법·화관법 제정 → 2015 시행.',
    stages: [
      {
        kind: 'legislation',
        year: '2007–2013',
        title: 'EU REACH + UN GHS',
        titleKo: 'EU REACH·UN GHS',
        summary: 'Chemical registration/evaluation and hazard communication.',
        summaryKo: '화학물질 등록·평가와 유해성 전달.',
        where: 'EU / UN',
        sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2006/1907/oj/eng',
      },
      {
        kind: 'legislation',
        year: '2013–2015',
        title: 'Korea K-REACH + Chemicals Control Act',
        titleKo: '화평법·화관법',
        summary: 'Domestic REACH-style and chemicals-control statutes.',
        summaryKo: '국내 REACH식·화학물질관리법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'fatf-virtual-assets-3': {
    purpose:
      'Implement FATF Recommendation 15 for VASPs — Travel Rule then a dedicated virtual-asset user-protection statute.',
    purposeKo:
      'VASP에 대한 FATF 권고 15 이행 — Travel Rule 후 가상자산 이용자보호 전담법.',
    startedWhere: 'FATF Recommendation 15 revision (2019)',
    startedWhereKo: 'FATF 권고 15 개정(2019)',
    startedHow:
      'FATF Rec.15 2019 → Travel Rule via Specified Financial Info Act 2022 → Virtual Asset Act 2023.7 → in force 2024.7.',
    startedHowKo: '2019 권고15 → 2022 특금법 Travel Rule → 2023.7 가상자산법 → 2024.7 시행.',
    stages: [
      {
        kind: 'soft_law',
        year: '2019',
        title: 'FATF virtual-assets Recommendation 15',
        titleKo: 'FATF 가상자산 권고 15',
        summary: 'AML/CFT standards for virtual assets and VASPs.',
        summaryKo: '가상자산·VASP AML/CFT 기준.',
        where: 'FATF',
        sourceUrl: 'https://www.fatf-gafi.org/en/topics/virtual-assets.html',
      },
      {
        kind: 'legislation',
        year: '2022–2024',
        title: 'Korea Travel Rule + Virtual Asset Act',
        titleKo: '한국 Travel Rule·가상자산법',
        summary: 'Domestic Travel Rule then user-protection statute.',
        summaryKo: '국내 Travel Rule 후 이용자보호법.',
        where: 'FSC',
        sourceUrl: 'https://www.fsc.go.kr/',
      },
    ],
  },

  'iais-ics-korea-1': {
    purpose:
      'Align insurer solvency with the IAIS Insurance Capital Standard so Korean capital rules stay internationally comparable.',
    purposeKo:
      '보험사 지급여력을 IAIS 보험자본기준에 맞춰 한국 자본 규칙이 국제적으로 비교 가능하게 하려는 목적.',
    startedWhere: 'IAIS ICS 2.0 (2020)',
    startedWhereKo: 'IAIS ICS 2.0(2020)',
    startedHow: 'IAIS ICS 2.0 2020 → K-ICS 2023 → ICS PCR 2025.',
    startedHowKo: '2020 ICS 2.0 → 2023 K-ICS → 2025 ICS PCR.',
    stages: [
      {
        kind: 'soft_law',
        year: '2020–2025',
        title: 'IAIS Insurance Capital Standard',
        titleKo: 'IAIS 보험자본기준',
        summary: 'Global ICS for internationally active insurers.',
        summaryKo: '국제 활동 보험사 글로벌 ICS.',
        where: 'IAIS',
        sourceUrl: 'https://www.iaisweb.org/activities-topics/standard-setting/insurance-capital-standard/',
      },
      {
        kind: 'enforcement',
        year: '2023–2025',
        title: 'Korea K-ICS + PCR path',
        titleKo: '한국 K-ICS·PCR 경로',
        summary: 'Domestic new solvency regime tracking ICS.',
        summaryKo: 'ICS를 따르는 국내 신지급여력.',
        where: 'FSS',
        sourceUrl: 'https://www.fss.or.kr/',
      },
    ],
  },

  'icao-corsia-korea-1': {
    purpose:
      'Make CORSIA participation mandatory in aviation safety law after the pilot phase so Korean carriers offset international CO₂ growth.',
    purposeKo:
      '파일럿 이후 CORSIA 참여를 항공안전법에 의무화해 한국 항공사가 국제 CO₂ 증가분을 상쇄하게 하려는 목적.',
    startedWhere: 'ICAO CORSIA',
    startedWhereKo: 'ICAO CORSIA',
    startedHow: 'CORSIA pilot 2021–2023 → first phase mandatory for Korea 2024–2026 (Aviation Safety Act).',
    startedHowKo: '2021–2023 파일럿 → 2024–2026 한국 의무 1단계(항공안전법).',
    stages: [
      {
        kind: 'pilot',
        year: '2021–2023',
        title: 'CORSIA pilot phase',
        titleKo: 'CORSIA 파일럿 단계',
        summary: 'Voluntary/pilot offsetting before mandatory first phase.',
        summaryKo: '의무 1단계 전 자발·파일럿 상쇄.',
        where: 'ICAO',
        sourceUrl: 'https://www.icao.int/environmental-protection/CORSIA/Pages/default.aspx',
      },
      {
        kind: 'legislation',
        year: '2024–2026',
        title: 'Korea Aviation Safety Act CORSIA mandate',
        titleKo: '항공안전법 CORSIA 의무',
        summary: 'Domestic mandatory CORSIA participation in first phase.',
        summaryKo: '1단계에서 국내 CORSIA 의무 참여.',
        where: 'MOLIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'icao-saf-1': {
    purpose:
      'Scale Sustainable Aviation Fuel under ICAO LTAG/CAAF frameworks and Korea’s carbon-neutrality law so aviation decarbonisation is not offsets-only.',
    purposeKo:
      'ICAO LTAG·CAAF와 탄소중립법 아래 SAF를 확대해 항공 탈탄소가 상쇄만이 아니게 하려는 목적.',
    startedWhere: 'ICAO LTAG (2022) / CAAF/3 SAF framework (2023)',
    startedWhereKo: 'ICAO LTAG(2022)·CAAF/3 SAF(2023)',
    startedHow:
      'ICAO LTAG 2022 → CAAF/3 SAF 2023 → Korea Carbon Neutrality Act path from 2022.',
    startedHowKo: '2022 LTAG → 2023 CAAF/3 SAF → 2022부터 탄소중립법 경로.',
    stages: [
      {
        kind: 'capability',
        year: 'SAF',
        title: 'Sustainable Aviation Fuel capability',
        titleKo: '지속가능항공유(SAF) 역량',
        summary: 'Drop-in fuel pathways ICAO then promotes at scale.',
        summaryKo: '이후 ICAO가 확대를 추진하는 드롭인 연료 경로.',
        where: 'Aviation industry',
        sourceUrl: 'https://www.icao.int/environmental-protection/Pages/SAF.aspx',
      },
      {
        kind: 'soft_law',
        year: '2022–2023',
        title: 'ICAO LTAG + CAAF/3 SAF',
        titleKo: 'ICAO LTAG·CAAF/3 SAF',
        summary: 'Long-term goal and SAF policy framework.',
        summaryKo: '장기 목표와 SAF 정책 틀.',
        where: 'ICAO',
        sourceUrl: 'https://www.icao.int/environmental-protection/Pages/SAF.aspx',
      },
      {
        kind: 'legislation',
        year: '2022–',
        title: 'Korea Carbon Neutrality Act path',
        titleKo: '탄소중립법 경로',
        summary: 'Domestic neutrality statute absorbing aviation SAF signals.',
        summaryKo: '항공 SAF 신호를 흡수하는 국내 탄소중립법.',
        where: 'ME / MOLIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'ilo-osh-severe-accident-3': {
    purpose:
      'Criminalise and expand employer duties for serious industrial accidents, building on ILO OSH Convention logic.',
    purposeKo:
      'ILO OSH 협약 논리 위에 중대산업재해에 대한 사업주 의무를 형사화·확대하려는 목적.',
    startedWhere: 'ILO OSH Convention C155 (1981)',
    startedWhereKo: 'ILO OSH협약 C155(1981)',
    startedHow:
      'ILO C155 1981 → Serious Accidents Punishment Act Jan 2021 → in force Jan 2022 → expand to <50 workers Jan 2024.',
    startedHowKo: '1981 C155 → 2021.1 중대재해처벌법 → 2022.1 시행 → 2024.1 50인 미만 확대.',
    stages: [
      {
        kind: 'soft_law',
        year: '1981',
        title: 'ILO Occupational Safety and Health Convention',
        titleKo: 'ILO 산업안전보건협약',
        summary: 'International OSH duties and prevention frame.',
        summaryKo: '국제 OSH 의무·예방 틀.',
        where: 'ILO',
        sourceUrl: 'https://www.ilo.org/topics/safety-and-health-work',
      },
      {
        kind: 'legislation',
        year: '2021–2024',
        title: 'Korea Serious Accidents Punishment Act',
        titleKo: '중대재해처벌법',
        summary: 'Enactment, enforcement, then SME coverage expansion.',
        summaryKo: '제정·시행·중소 적용 확대.',
        where: 'MOEL',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imf-fiscal-1': {
    purpose:
      'Use IMF Article IV surveillance to anchor fiscal sustainability debates, including pension reform pressure.',
    purposeKo:
      'IMF 4조 협의를 재정 지속가능성(연금 개혁 압력 포함) 논의의 앵커로 쓰려는 목적.',
    startedWhere: 'IMF Article IV consultations (Korea)',
    startedWhereKo: 'IMF 4조 협의(한국)',
    startedHow: 'Article IV 2024–2025 → pension reform 2025 → ongoing fiscal-anchor debate.',
    startedHowKo: '2024–2025 4조 → 2025 연금 개혁 → 재정 앵커 논의 지속.',
    stages: [
      {
        kind: 'recommendation',
        year: '2024–2025',
        title: 'IMF Article IV surveillance',
        titleKo: 'IMF 4조 감시',
        summary: 'Annual bilateral surveillance of Korea’s fiscal stance.',
        summaryKo: '한국 재정 기조에 대한 연례 양자 감시.',
        where: 'IMF',
        sourceUrl: 'https://www.imf.org/en/Countries/KOR',
      },
      {
        kind: 'legislation',
        year: '2025–',
        title: 'Korea pension / fiscal-anchor debates',
        titleKo: '한국 연금·재정앵커 논의',
        summary: 'Domestic reform debates informed by Article IV.',
        summaryKo: '4조에 영향을 받는 국내 개혁 논의.',
        where: 'MOEF',
        sourceUrl: 'https://www.moef.go.kr/',
      },
    ],
  },

  'imo-anti-fouling-1': {
    purpose:
      'Ban harmful anti-fouling systems on ships under the AFS Convention and reflect controls in Korea’s Ship Navigation Act.',
    purposeKo:
      'AFS 협약 아래 유해 방오시스템을 금지하고 선박법 경로에 통제를 반영하려는 목적.',
    startedWhere: 'IMO Anti-Fouling Systems Convention (2001; in force 2008)',
    startedWhereKo: 'IMO 방오시스템협약(2001; 2008 발효)',
    startedHow: 'AFS 2001/2008 → Korean Ship Navigation Act amendment 2024.',
    startedHowKo: '2001/2008 AFS → 2024 선박법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '2001–2008',
        title: 'IMO AFS Convention',
        titleKo: 'IMO AFS 협약',
        summary: 'Controls on harmful anti-fouling systems.',
        summaryKo: '유해 방오시스템 통제.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/OurWork/Environment/Pages/Anti-fouling.aspx',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea Ship Navigation Act amendment',
        titleKo: '선박법 개정',
        summary: 'Domestic amendment aligning with AFS controls.',
        summaryKo: 'AFS 통제에 맞춘 국내 개정.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imo-polar-code-2': {
    purpose:
      'Raise ship safety standards for polar waters under the Polar Code and embed them in Korea’s Maritime Safety Act.',
    purposeKo:
      '극지운항 선박 안전 기준을 Polar Code로 올리고 해사안전법에 심으려는 목적.',
    startedWhere: 'IMO Polar Code (2014; in force 2017)',
    startedWhereKo: 'IMO Polar Code(2014; 2017 발효)',
    startedHow: 'Polar Code 2014/2017 → Korean Maritime Safety Act 2020.',
    startedHowKo: '2014/2017 Polar Code → 2020 해사안전법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2014–2017',
        title: 'IMO Polar Code',
        titleKo: 'IMO Polar Code',
        summary: 'Safety and environmental rules for ships in polar waters.',
        summaryKo: '극지 수역 선박 안전·환경 규칙.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/OurWork/Safety/Pages/Polar-Code.aspx',
      },
      {
        kind: 'legislation',
        year: '2020',
        title: 'Korea Maritime Safety Act',
        titleKo: '해사안전법',
        summary: 'Domestic maritime safety statute after Polar Code entry.',
        summaryKo: 'Polar Code 발효 후 국내 해사안전법.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'ipcc-mitigation-1': {
    purpose:
      'Ground energy-efficiency law in IPCC mitigation science so Korea’s Energy Use Rationalization Act tracks the latest climate evidence.',
    purposeKo:
      'IPCC 완화 과학에 에너지효율법을 근거해 에너지이용합리화법이 최신 기후 증거를 따르게 하려는 목적.',
    startedWhere: 'IPCC AR6 WG3 (2022)',
    startedWhereKo: 'IPCC AR6 WG3(2022)',
    startedHow:
      'Korea Energy Use Rationalization Act 1979 → IPCC AR6 WG3 2022 → Act amended 2024.',
    startedHowKo: '1979 에너지이용합리화법 → 2022 IPCC WG3 → 2024 개정.',
    stages: [
      {
        kind: 'legislation',
        year: '1979–2024',
        title: 'Korea Energy Use Rationalization Act',
        titleKo: '에너지이용합리화법',
        summary: 'Long-running domestic energy-efficiency statute.',
        summaryKo: '오래된 국내 에너지효율법.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'recommendation',
        year: '2022',
        title: 'IPCC WG3 mitigation assessment',
        titleKo: 'IPCC WG3 완화 평가',
        summary: 'Scientific assessment feeding later Act amendments.',
        summaryKo: '이후 법 개정에 영향을 주는 과학 평가.',
        where: 'IPCC',
        sourceUrl: 'https://www.ipcc.ch/working-group/wg3/',
      },
    ],
  },

  'itu-5g-1': {
    purpose:
      'Allocate and regulate 5G spectrum under ITU IMT-2020 / Radio Regulations so Korea’s Radio Waves Act stays WRC-aligned.',
    purposeKo:
      'ITU IMT-2020·전파규칙 아래 5G 스펙트럼을 배분·규제해 전파법이 WRC에 맞게 유지되게 하려는 목적.',
    startedWhere: 'ITU IMT-2020 / Radio Regulations',
    startedWhereKo: 'ITU IMT-2020·전파규칙',
    startedHow: 'ITU IMT-2020 → Korea 5G launch 2019 → WRC-23 reflected in Radio Waves Act 2023.',
    startedHowKo: 'ITU IMT-2020 → 2019 한국 5G → 2023 WRC-23·전파법.',
    stages: [
      {
        kind: 'capability',
        year: 'IMT-2020',
        title: '5G / IMT-2020 radio capability',
        titleKo: '5G·IMT-2020 전파 역량',
        summary: 'New mobile generation requiring spectrum coordination.',
        summaryKo: '스펙트럼 조율이 필요한 신세대 이동통신.',
        where: 'ITU / industry',
        sourceUrl: 'https://www.itu.int/en/mediacentre/backgrounders/Pages/5G.aspx',
      },
      {
        kind: 'legislation',
        year: '2019–2023',
        title: 'Korea 5G launch + Radio Waves Act / WRC-23',
        titleKo: '한국 5G·전파법·WRC-23',
        summary: 'Commercial 5G then Radio Waves Act updates for WRC-23.',
        summaryKo: '상용 5G 후 WRC-23 반영 전파법 갱신.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'itu-radio-regulations-2': {
    purpose:
      'Keep national spectrum management under ITU Radio Regulations updated at each WRC cycle via the Radio Waves Act.',
    purposeKo:
      '매 WRC 주기마다 전파법을 통해 국가 스펙트럼 관리를 ITU 전파규칙에 맞추려는 목적.',
    startedWhere: 'ITU Radio Regulations (from 1906 conferences onward)',
    startedWhereKo: 'ITU 전파규칙(1906 회의부터)',
    startedHow:
      'International radiocommunication conferences from 1906 → Radio Waves Act Dec 1961 → periodic WRC reflection → WRC-23.',
    startedHowKo: '1906부터 국제전파회의 → 1961.12 전파법 → WRC 주기 반영 → WRC-23.',
    stages: [
      {
        kind: 'soft_law',
        year: '1906–',
        title: 'ITU Radio Regulations / WRC cycle',
        titleKo: 'ITU 전파규칙·WRC 주기',
        summary: 'Treaty-level spectrum rules updated at WRCs.',
        summaryKo: 'WRC에서 갱신되는 조약급 스펙트럼 규칙.',
        where: 'ITU',
        sourceUrl: 'https://www.itu.int/en/ITU-R/terrestrial/broadcast/Pages/Radio-Regulations.aspx',
      },
      {
        kind: 'legislation',
        year: '1961–2023',
        title: 'Korea Radio Waves Act',
        titleKo: '전파법',
        summary: 'Domestic spectrum statute periodically updated for WRC.',
        summaryKo: 'WRC에 맞춰 주기 갱신되는 국내 전파법.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'platform-worker-1': {
    purpose:
      'Article 5 legally presumes an employment relationship where facts indicating direction and control are found, and Member States shall keep that presumption rebuttable.',
    purposeKo:
      '제5조는 지휘와 통제를 나타내는 사실이 확인되면 고용관계를 법률상 추정하고, 회원국은 그 추정을 반박 가능하게 두어야 한다.',
    startedWhere: 'EU platform-work directive, article 5',
    startedWhereKo: 'EU 플랫폼노동 지침 제5조',
    startedHow: 'The stored Korean page is the Equal Employment Act. Article 12 prohibits workplace sexual harassment and does not state the presumption.',
    startedHowKo: '저장된 한국 페이지는 남녀고용평등법이다. 제12조는 직장 내 성희롱을 금지하며 고용 추정을 말하지 않는다.',
    stages: [
      {
        kind: 'legislation',
        year: '2024',
        title: 'Directive article 5 legal presumption',
        titleKo: '지침 제5조 법률상 추정',
        summary: 'A rebuttable presumption where facts indicating direction and control are found. The platform bears the burden if it seeks to rebut.',
        summaryKo: '지휘와 통제를 나타내는 사실이 확인되면 반박 가능한 추정. 플랫폼이 다투면 증명 책임은 플랫폼에 있다.',
        where: 'EU',
        sourceUrl: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L2831',
      },
      {
        kind: 'legislation',
        year: '2026',
        title: 'Equal Employment Act article 12',
        titleKo: '남녀고용평등법 제12조',
        summary: 'Employers, superiors, and workers shall not commit workplace sexual harassment. The article does not mention platform work.',
        summaryKo: '사업주, 상급자 또는 근로자는 직장 내 성희롱을 하여서는 아니 된다. 플랫폼 노동은 없다.',
        where: '고용노동부',
        sourceUrl: 'https://www.law.go.kr/법령/%EB%82%A8%EB%85%80%EA%B3%A0%EC%9A%A9%ED%8F%89%EB%93%B1%EB%B2%95',
      },
    ],
  },

  'un-energy-compacts-1': {
    purpose:
      'Accelerate clean-energy commitments under UN Energy Compacts while Korea’s Renewable Energy Act carries domestic duties.',
    purposeKo:
      'UN Energy Compacts 아래 청정에너지 약속을 가속하고 신재생에너지법이 국내 의무를 담게 하려는 목적.',
    startedWhere: 'UN Energy Compacts (2021)',
    startedWhereKo: 'UN Energy Compacts(2021)',
    startedHow:
      'Korea Renewable Energy Act 2004 → UN Energy Compacts 2021 → Act amended 2024.',
    startedHowKo: '2004 신재생에너지법 → 2021 UN Energy Compacts → 2024 개정.',
    stages: [
      {
        kind: 'legislation',
        year: '2004–2024',
        title: 'Korea New & Renewable Energy Act',
        titleKo: '신에너지 및 재생에너지 개발·이용·보급 촉진법',
        summary: 'Domestic renewable-energy promotion statute.',
        summaryKo: '국내 재생에너지 촉진법.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'recommendation',
        year: '2021',
        title: 'UN Energy Compacts',
        titleKo: 'UN Energy Compacts',
        summary: 'Voluntary compact framework for SDG7 acceleration.',
        summaryKo: 'SDG7 가속을 위한 자발적 컴팩트 틀.',
        where: 'UN',
        sourceUrl: 'https://www.un.org/en/energycompacts',
      },
    ],
  },

  'un-plastics-treaty-korea-1': {
    purpose:
      'Host and feed the UN plastics treaty INC process while strengthening Korea’s circular-economy / resource-circulation basic law.',
    purposeKo:
      'UN 플라스틱 조약 INC 과정을 주최·반영하면서 자원순환기본법을 강화하려는 목적.',
    startedWhere: 'UNEP plastics treaty INC process',
    startedWhereKo: 'UNEP 플라스틱 조약 INC 프로세스',
    startedHow: 'UN Plastics Treaty INC → INC-5 Busan Nov 2024 (Resource Circulation Basic Act context).',
    startedHowKo: 'UN 플라스틱 조약 INC → 2024.11 INC-5 부산(자원순환기본법 맥락).',
    stages: [
      {
        kind: 'soft_law',
        year: 'INC–2024',
        title: 'UN plastics treaty INC / INC-5 Busan',
        titleKo: 'UN 플라스틱 조약 INC·INC-5 부산',
        summary: 'Intergovernmental negotiating committee; Korea hosts INC-5.',
        summaryKo: '정부간 협상위원회; 한국 INC-5 개최.',
        where: 'UNEP',
        sourceUrl: 'https://www.unep.org/inc-plastic-pollution',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea Resource Circulation Basic Act path',
        titleKo: '자원순환기본법 경로',
        summary: 'Domestic circular-economy frame alongside INC hosting.',
        summaryKo: 'INC 개최와 병행하는 국내 순환경제 틀.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'un-sdg7-energy-1': {
    purpose:
      'Pursue affordable clean energy (SDG7) through Korea’s Energy Act as the domestic statutory carrier.',
    purposeKo:
      '저렴한 청정에너지(SDG7)를 에너지법을 국내 법률 담체로 추진하려는 목적.',
    startedWhere: 'UN SDG 7 (2015)',
    startedWhereKo: 'UN SDG 7(2015)',
    startedHow: 'Korea Energy Act 2006 → UN SDGs 2015 → Act amended 2024.',
    startedHowKo: '2006 에너지법 → 2015 UN SDGs → 2024 개정.',
    stages: [
      {
        kind: 'legislation',
        year: '2006–2024',
        title: 'Korea Energy Act',
        titleKo: '에너지법',
        summary: 'Domestic energy framework statute.',
        summaryKo: '국내 에너지 기본법.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'recommendation',
        year: '2015',
        title: 'UN SDG 7',
        titleKo: 'UN SDG 7',
        summary: 'Affordable, reliable, sustainable modern energy for all.',
        summaryKo: '모두를 위한 저렴·신뢰·지속가능 현대 에너지.',
        where: 'UN',
        sourceUrl: 'https://sdgs.un.org/goals/goal7',
      },
    ],
  },

  'uncitral-ecommerce-1': {
    purpose:
      'Recognise electronic documents and transferable records so trade paperwork can move digitally under UNCITRAL model-law logic.',
    purposeKo:
      'UNCITRAL 모델법 논리로 전자문서·양도성 기록을 인정해 무역 서류가 디지털로 이동하게 하려는 목적.',
    startedWhere: 'UNCITRAL Model Law on Electronic Commerce (1996) / MLETR',
    startedWhereKo: 'UNCITRAL 전자상거래 모델법(1996)·MLETR',
    startedHow: 'UNCITRAL Model Law 1996 → MLETR e-B/L path in Electronic Documents Act 2023.',
    startedHowKo: '1996 UNCITRAL 모델법 → 2023 전자문서법 MLETR e-B/L.',
    stages: [
      {
        kind: 'soft_law',
        year: '1996–',
        title: 'UNCITRAL e-commerce / MLETR models',
        titleKo: 'UNCITRAL 전자상거래·MLETR 모델',
        summary: 'Model laws for electronic commerce and transferable records.',
        summaryKo: '전자상거래·양도성 기록 모델법.',
        where: 'UNCITRAL',
        sourceUrl: 'https://uncitral.un.org/',
      },
      {
        kind: 'legislation',
        year: '2023',
        title: 'Korea Electronic Documents Act (e-B/L)',
        titleKo: '전자문서법(전자선하증권)',
        summary: 'Domestic statute reflecting UNCITRAL e-B/L path.',
        summaryKo: 'UNCITRAL e-B/L 경로를 반영한 국내법.',
        where: 'MOJ / MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unclos-continental-shelf-2': {
    purpose:
      'Claim and develop continental-shelf resources under UNCLOS, including extended-shelf submissions to the CLCS.',
    purposeKo:
      'UNCLOS 아래 대륙붕 자원을 주장·개발하고 CLCS에 확장대륙붕을 신청하려는 목적.',
    startedWhere: 'UNCLOS continental-shelf regime (1982)',
    startedWhereKo: 'UNCLOS 대륙붕 체제(1982)',
    startedHow:
      'Korea Submarine Mineral Resources Development Act 1970 → UNCLOS 1982 → CLCS extended-shelf submission 2012 → JDZ exploration ongoing.',
    startedHowKo: '1970 해저광물자원개발법 → 1982 UNCLOS → 2012 CLCS 신청 → JDZ 탐사 진행.',
    stages: [
      {
        kind: 'legislation',
        year: '1970–',
        title: 'Korea submarine mineral resources law',
        titleKo: '해저광물자원개발법',
        summary: 'Domestic continental-shelf development statute (pre- and post-UNCLOS).',
        summaryKo: 'UNCLOS 전후의 국내 대륙붕 개발법.',
        where: 'MOTIE / MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '1982–2012',
        title: 'UNCLOS + CLCS extended-shelf submission',
        titleKo: 'UNCLOS·CLCS 확장대륙붕 신청',
        summary: 'Continental-shelf rights and Korea’s 2012 CLCS submission.',
        summaryKo: '대륙붕 권리와 2012 CLCS 신청.',
        where: 'UNCLOS / CLCS',
        sourceUrl: 'https://www.un.org/depts/los/clcs_new/clcs_home.htm',
      },
    ],
  },

  'unep-circular-economy-3': {
    purpose:
      'Shift from end-of-pipe waste control to a circular-economy statute under UNEA plastics and EU circular-economy pressure.',
    purposeKo:
      'UNEA 플라스틱·EU 순환경제 압력 아래 종말처리형 폐기물 통제에서 순환경제법으로 전환하려는 목적.',
    startedWhere: 'EU Circular Economy Action Plan (2020) / UNEA 5/14 (2022)',
    startedWhereKo: 'EU 순환경제 실행계획(2020)·UNEA 5/14(2022)',
    startedHow:
      'EU circular plan 2020 → UNEA 5/14 2022 → Korea Circular Economy Act Dec 2022 → in force Jan 2024.',
    startedHowKo: '2020 EU 계획 → 2022 UNEA → 2022.12 순환경제법 → 2024.1 시행.',
    stages: [
      {
        kind: 'recommendation',
        year: '2020–2022',
        title: 'EU circular plan + UNEA plastics mandate',
        titleKo: 'EU 순환계획·UNEA 플라스틱 위임',
        summary: 'International circular-economy and plastics treaty mandate.',
        summaryKo: '국제 순환경제·플라스틱 조약 위임.',
        where: 'EU / UNEP',
        sourceUrl: 'https://www.unep.org/inc-plastic-pollution',
      },
      {
        kind: 'legislation',
        year: '2022–2024',
        title: 'Korea Circular Economy Transition Act',
        titleKo: '순환경제사회 전환 촉진법',
        summary: 'Domestic circular-economy statute enacted and enforced.',
        summaryKo: '국내 순환경제법 제정·시행.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unfccc-adaptation-1': {
    purpose:
      'Build national climate adaptation planning under Paris Art.7 and the Global Goal on Adaptation framework.',
    purposeKo:
      '파리 제7조·전지구적 적응목표(GGA) 틀 아래 국가 기후적응 계획을 세우려는 목적.',
    startedWhere: 'Paris Agreement Art.7 / COP28 GGA framework',
    startedWhereKo: '파리협정 제7조·COP28 GGA 틀',
    startedHow:
      'Paris Art.7 2015 → Korea Carbon Neutrality Act path 2022 → COP28 GGA framework 2023.',
    startedHowKo: '2015 파리 제7조 → 2022 탄소중립법 경로 → 2023 COP28 GGA.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015–2023',
        title: 'Paris adaptation + GGA framework',
        titleKo: '파리 적응·GGA 틀',
        summary: 'Global Goal on Adaptation operationalised at COP28.',
        summaryKo: 'COP28에서 구체화된 전지구적 적응목표.',
        where: 'UNFCCC',
        sourceUrl: 'https://unfccc.int/',
      },
      {
        kind: 'legislation',
        year: '2022–',
        title: 'Korea carbon-neutrality / adaptation path',
        titleKo: '한국 탄소중립·적응 경로',
        summary: 'Domestic neutrality statute carrying adaptation duties.',
        summaryKo: '적응 의무를 담는 국내 탄소중립법.',
        where: 'ME',
        sourceUrl: 'https://www.me.go.kr/',
      },
    ],
  },

  'unfccc-article6-1': {
    purpose:
      'Enable international carbon-market cooperation under Paris Article 6 while Korea’s ETS Act provides the domestic market rail.',
    purposeKo:
      '파리 제6조 아래 국제 탄소시장 협력을 가능하게 하고 배출권거래법이 국내 시장 레일을 제공하려는 목적.',
    startedWhere: 'Paris Agreement Article 6 / COP26 rulebook (2021)',
    startedWhereKo: '파리협정 제6조·COP26 규칙서(2021)',
    startedHow:
      'Korea ETS Act 2012 → Paris 2015 → COP26 Art.6 rulebook 2021 → ETS path updates 2024.',
    startedHowKo: '2012 배출권거래법 → 2015 파리 → 2021 Art.6 규칙서 → 2024 경로 갱신.',
    stages: [
      {
        kind: 'legislation',
        year: '2012–',
        title: 'Korea Emissions Trading Act',
        titleKo: '온실가스 배출권의 할당 및 거래에 관한 법률',
        summary: 'Domestic ETS statute as market infrastructure.',
        summaryKo: '시장 인프라로서의 국내 배출권거래법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '2015–2021',
        title: 'Paris Art.6 + COP26 rulebook',
        titleKo: '파리 제6조·COP26 규칙서',
        summary: 'International cooperative approaches and carbon-market rules.',
        summaryKo: '국제 협력적 접근과 탄소시장 규칙.',
        where: 'UNFCCC',
        sourceUrl: 'https://unfccc.int/process-and-meetings/the-paris-agreement/article-6-of-the-paris-agreement',
      },
    ],
  },

  'unfccc-ccus-3': {
    purpose:
      'Legalise carbon capture, utilisation and storage as a Paris-aligned mitigation technology with a dedicated CCUS Act.',
    purposeKo:
      '파리 정합 완화 기술로 CCUS를 합법화하고 전담 CCUS법으로 고정하려는 목적.',
    startedWhere: 'Paris Agreement / COP26 CCUS discourse',
    startedWhereKo: '파리협정·COP26 CCUS 담론',
    startedHow: 'Paris 2015 → COP26 2021 → Korea CCUS Act Feb 2024 → expected enforcement Feb 2025.',
    startedHowKo: '2015 파리 → 2021 COP26 → 2024.2 CCUS법 → 2025.2 시행 예정.',
    stages: [
      {
        kind: 'capability',
        year: 'CCUS',
        title: 'Carbon capture, utilisation and storage',
        titleKo: '탄소포집·활용·저장(CCUS)',
        summary: 'Engineering pathways later given a dedicated statute.',
        summaryKo: '이후 전담법을 받는 공학 경로.',
        where: 'Industry / UNFCCC discourse',
        sourceUrl: 'https://unfccc.int/',
      },
      {
        kind: 'legislation',
        year: '2024–2025',
        title: 'Korea CCUS Act',
        titleKo: '한국 CCUS법',
        summary: 'Dedicated domestic CCUS statute and enforcement timeline.',
        summaryKo: '국내 CCUS 전담법과 시행 일정.',
        where: 'MOTIE / ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unfccc-renewable-1': {
    purpose:
      'Scale renewables under COP28 tripling signals while the Electric Utility Act governs grid and generation rules.',
    purposeKo:
      'COP28 재생에너지 3배 신호 아래 재생을 확대하고 전기사업법이 계통·발전 규칙을 규율하게 하려는 목적.',
    startedWhere: 'COP28 GST renewables tripling signal (2023)',
    startedWhereKo: 'COP28 GST 재생에너지 3배 신호(2023)',
    startedHow:
      'Korea Electric Utility Act revision 2000 → COP28 GST renewables signal 2023 → Act amended 2024.',
    startedHowKo: '2000 전기사업법 개정 → 2023 COP28 → 2024 법 개정.',
    stages: [
      {
        kind: 'legislation',
        year: '2000–2024',
        title: 'Korea Electric Utility Act',
        titleKo: '전기사업법',
        summary: 'Domestic electricity market and utility statute.',
        summaryKo: '국내 전력시장·전기사업법.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'recommendation',
        year: '2023',
        title: 'COP28 renewables tripling signal',
        titleKo: 'COP28 재생에너지 3배 신호',
        summary: 'GST-era political signal to triple renewable capacity.',
        summaryKo: '재생 용량 3배를 향한 GST기 정치 신호.',
        where: 'UNFCCC',
        sourceUrl: 'https://unfccc.int/',
      },
    ],
  },

  'unhcr-asylum-2': {
    purpose:
      'Create a domestic refugee-status determination system under the 1951 Refugee Convention / UNHCR procedures.',
    purposeKo:
      '1951 난민협약·UNHCR 절차 아래 국내 난민인정 심사 체계를 만들려는 목적.',
    startedWhere: '1951 Refugee Convention / UNHCR asylum procedures',
    startedWhereKo: '1951 난민협약·UNHCR 난민절차',
    startedHow:
      '1951 Convention → Korea Refugee Act 2012 → in force 2013 → 15,000+ cases/year by 2023.',
    startedHowKo: '1951 협약 → 2012 난민법 → 2013 시행 → 2023 연 1.5만건+.',
    stages: [
      {
        kind: 'soft_law',
        year: '1951–',
        title: 'Refugee Convention / UNHCR procedures',
        titleKo: '난민협약·UNHCR 절차',
        summary: 'International refugee definition and RSD practice.',
        summaryKo: '국제 난민 정의와 지위인정 실무.',
        where: 'UNHCR',
        sourceUrl: 'https://www.unhcr.org/',
      },
      {
        kind: 'legislation',
        year: '2012–2023',
        title: 'Korea Refugee Act + RSD caseload',
        titleKo: '난민법·지위인정 사건량',
        summary: 'Dedicated Refugee Act and growing annual caseload.',
        summaryKo: '전담 난민법과 증가하는 연간 사건.',
        where: 'MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wco-harmonized-system-2': {
    purpose:
      'Classify traded goods under the WCO Harmonized System so customs law stays HS-version aligned (HS2022, RKC).',
    purposeKo:
      'WCO HS로 무역 물품을 분류해 관세법이 HS 버전(HS2022·RKC)에 맞게 유지되게 하려는 목적.',
    startedWhere: 'WCO Harmonized System Convention',
    startedWhereKo: 'WCO HS 협약',
    startedHow: 'WCO HS → HS2022 → Customs Act amendment for RKC 2023.',
    startedHowKo: 'WCO HS → HS2022 → 2023 RKC 관세법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: 'HS / HS2022',
        title: 'WCO Harmonized System',
        titleKo: 'WCO 조화관세제도(HS)',
        summary: 'Global goods nomenclature updated periodically.',
        summaryKo: '주기 갱신되는 글로벌 품목분류.',
        where: 'WCO',
        sourceUrl: 'https://www.wcoomd.org/',
      },
      {
        kind: 'legislation',
        year: '2023',
        title: 'Korea Customs Act HS / RKC alignment',
        titleKo: '관세법 HS·RKC 정합',
        summary: 'Domestic customs statute updated for HS2022 / RKC.',
        summaryKo: 'HS2022·RKC에 맞춘 국내 관세법.',
        where: 'KCS / MOEF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wco-safe-1': {
    purpose:
      'Secure trade supply chains via WCO SAFE / AEO while Korea’s UNI-PASS and AEO programme operationalise trusted-trader status.',
    purposeKo:
      'WCO SAFE·AEO로 무역 공급망을 안전하게 하고 UNI-PASS·AEO로 공인된 수출입자를 운영하려는 목적.',
    startedWhere: 'WCO SAFE Framework',
    startedWhereKo: 'WCO SAFE 프레임워크',
    startedHow: 'UNI-PASS 2004 → AEO v5.0 2024 → SAFE Framework 2025 edition.',
    startedHowKo: '2004 UNI-PASS → 2024 AEO v5.0 → 2025 SAFE 개정판.',
    stages: [
      {
        kind: 'capability',
        year: '2004–',
        title: 'UNI-PASS customs IT rails',
        titleKo: 'UNI-PASS 관세 IT 레일',
        summary: 'Electronic customs system enabling AEO operations.',
        summaryKo: 'AEO 운영을 가능하게 하는 전자통관.',
        where: 'KCS',
        sourceUrl: 'https://www.customs.go.kr/',
      },
      {
        kind: 'soft_law',
        year: 'SAFE / 2025',
        title: 'WCO SAFE Framework + AEO',
        titleKo: 'WCO SAFE·AEO',
        summary: 'Standards to Secure and Facilitate Global Trade.',
        summaryKo: '무역 안전·촉진 표준.',
        where: 'WCO',
        sourceUrl: 'https://www.wcoomd.org/',
      },
      {
        kind: 'enforcement',
        year: '2024–2025',
        title: 'Korea AEO programme upgrades',
        titleKo: '한국 AEO 프로그램 고도화',
        summary: 'AEO v5.0 and alignment to SAFE 2025 edition.',
        summaryKo: 'AEO v5.0과 SAFE 2025 정합.',
        where: 'KCS',
        sourceUrl: 'https://www.customs.go.kr/',
      },
    ],
  },

  'who-amr-1': {
    purpose:
      'Slow antimicrobial resistance through a WHO Global Action Plan mirrored in Korea’s national AMR strategies.',
    purposeKo:
      'WHO 글로벌 행동계획을 국가 AMR 전략에 반영해 항균제 내성을 늦추려는 목적.',
    startedWhere: 'WHO Global Action Plan on AMR (2015)',
    startedWhereKo: 'WHO AMR 글로벌 행동계획(2015)',
    startedHow: 'WHO GAP-AMR 2015 → Korea 1st National AMR Plan 2016 → 2nd Plan 2021.',
    startedHowKo: '2015 WHO GAP-AMR → 2016 1차 국가계획 → 2021 2차 계획.',
    stages: [
      {
        kind: 'recommendation',
        year: '2015',
        title: 'WHO GAP on AMR',
        titleKo: 'WHO AMR 글로벌 행동계획',
        summary: 'Global plan to tackle antimicrobial resistance.',
        summaryKo: '항균제 내성 대응 글로벌 계획.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/publications/i/item/9789241509763',
      },
      {
        kind: 'recommendation',
        year: '2016–2021',
        title: 'Korea national AMR plans',
        titleKo: '한국 국가 AMR 계획',
        summary: 'First and second domestic AMR action plans.',
        summaryKo: '1·2차 국내 AMR 행동계획.',
        where: 'MOHW',
        sourceUrl: 'https://www.mohw.go.kr/',
      },
    ],
  },

  'who-hepatitis-1': {
    purpose:
      'Eliminate viral hepatitis as a public-health threat under WHO’s global strategy, via Korea’s first viral hepatitis management plan.',
    purposeKo:
      'WHO 글로벌 전략 아래 바이러스성 간염을 공중보건 위협에서 제거하고 국내 1차 관리계획으로 이행하려는 목적.',
    startedWhere: 'WHO Global Hepatitis Strategy (2016)',
    startedWhereKo: 'WHO 글로벌 간염 전략(2016)',
    startedHow: 'WHO Hepatitis Strategy 2016 → Korea 1st Viral Hepatitis Management Plan 2023–2027.',
    startedHowKo: '2016 WHO 전략 → 2023–2027 한국 1차 바이러스간염 관리계획.',
    stages: [
      {
        kind: 'recommendation',
        year: '2016',
        title: 'WHO Global Hepatitis Strategy',
        titleKo: 'WHO 글로벌 간염 전략',
        summary: 'Elimination targets for viral hepatitis.',
        summaryKo: '바이러스성 간염 퇴치 목표.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/health-topics/hepatitis',
      },
      {
        kind: 'recommendation',
        year: '2023–2027',
        title: 'Korea viral hepatitis management plan',
        titleKo: '한국 바이러스간염 관리계획',
        summary: 'First national plan for 2023–2027.',
        summaryKo: '2023–2027 1차 국가계획.',
        where: 'MOHW',
        sourceUrl: 'https://www.mohw.go.kr/',
      },
    ],
  },

  'who-immunization-1': {
    purpose:
      'Expand national immunisation coverage under WHO Immunization Agenda 2030 so free vaccines stay the primary prevention layer.',
    purposeKo:
      'WHO 예방접종 아젠다 2030 아래 국가 예방접종을 확대해 무료 백신을 1차 예방층으로 유지하려는 목적.',
    startedWhere: 'WHO Immunization Agenda 2030 (2020)',
    startedWhereKo: 'WHO 예방접종 아젠다 2030(2020)',
    startedHow: 'WHO IA2030 2020 → Korea NIP continuously expanded; 18 free vaccines by 2023.',
    startedHowKo: '2020 IA2030 → 한국 NIP 지속 확대; 2023 무료 백신 18종.',
    stages: [
      {
        kind: 'recommendation',
        year: '2020',
        title: 'WHO Immunization Agenda 2030',
        titleKo: 'WHO 예방접종 아젠다 2030',
        summary: 'Global immunisation strategy to 2030.',
        summaryKo: '2030까지 글로벌 예방접종 전략.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/teams/immunization-vaccines-and-biologicals/strategies/ia2030',
      },
      {
        kind: 'enforcement',
        year: '–2023',
        title: 'Korea National Immunization Program',
        titleKo: '국가예방접종사업(NIP)',
        summary: 'Expanded free-vaccine schedule (18 by 2023).',
        summaryKo: '무료 백신 일정 확대(2023년 18종).',
        where: 'KDCA',
        sourceUrl: 'https://www.kdca.go.kr/',
      },
    ],
  },

  'wipo-patent-1': {
    purpose:
      'File international patent applications through the PCT so Korea’s Patent Act plugs into a single global filing rail.',
    purposeKo:
      'PCT로 국제특허출원을 해 특허법이 단일 글로벌 출원 레일에 연결되게 하려는 목적.',
    startedWhere: 'Patent Cooperation Treaty (1970)',
    startedWhereKo: '특허협력조약(PCT, 1970)',
    startedHow: 'PCT 1970 → Korea accession 1984 (Patent Act).',
    startedHowKo: '1970 PCT → 1984 한국 가입(특허법).',
    stages: [
      {
        kind: 'soft_law',
        year: '1970',
        title: 'Patent Cooperation Treaty',
        titleKo: '특허협력조약(PCT)',
        summary: 'International patent filing system administered via WIPO.',
        summaryKo: 'WIPO를 통한 국제특허출원 제도.',
        where: 'WIPO',
        sourceUrl: 'https://www.wipo.int/pct/en/',
      },
      {
        kind: 'legislation',
        year: '1984',
        title: 'Korea Patent Act / PCT accession',
        titleKo: '특허법·PCT 가입',
        summary: 'Domestic patent statute path after PCT accession.',
        summaryKo: 'PCT 가입 후 국내 특허법 경로.',
        where: 'KIPO',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'agriculture-sps-1': {
    purpose:
      'Align imported-food and veterinary MRL rules with WTO SPS so trade and food safety share one science-based desk.',
    purposeKo:
      '수입식품·동물약품 MRL을 WTO SPS에 맞춰 무역과 식품안전이 하나의 과학 기반 창구를 쓰게 하려는 목적.',
    startedWhere: 'WTO SPS Agreement',
    startedWhereKo: 'WTO SPS 협정',
    startedHow: 'PLS full 2022 → veterinary drug MRL change 2024 → SPS U.S. desk 2025.',
    startedHowKo: '2022 PLS 전면 → 2024 동물약품 MRL → 2025 SPS 미국 데스크.',
    stages: [
      {
        kind: 'soft_law',
        year: 'WTO SPS',
        title: 'WTO SPS Agreement',
        titleKo: 'WTO SPS 협정',
        summary: 'Science-based sanitary and phytosanitary measures.',
        summaryKo: '과학 기반 위생·식물위생 조치.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/sps_e/sps_e.htm',
      },
      {
        kind: 'enforcement',
        year: '2022–2025',
        title: 'Korea PLS / MRL / SPS desk path',
        titleKo: '한국 PLS·MRL·SPS 데스크',
        summary: 'Positive list, veterinary MRL updates, SPS desk.',
        summaryKo: 'PLS·동물약품 MRL·SPS 데스크.',
        where: 'MFDS / MAFRA',
        sourceUrl: 'https://www.mfds.go.kr/',
      },
    ],
  },

  'iais-insurance-1': {
    purpose:
      'Compare IAIS ICP 17 capital adequacy with the Korean solvency thresholds retuned in the 11 June 2025 notice. IFRS 17 and K-ICS coherence is not established as adoption.',
    purposeKo:
      'IAIS ICP 17 자본적정성과 2025.6.11 보도가 조정한 한국 지급여력 기준을 비교한다. IFRS 17·K-ICS의 수용은 확인되지 않는다.',
    startedWhere: 'IAIS Insurance Core Principles',
    startedWhereKo: 'IAIS 보험핵심원칙(ICP)',
    startedHow: 'December 2024 ICP 17 capital standard. Korean targeted K-ICS notice on 2025-06-11, carried in regulation 2026-1 effective 2026-01-02. A 2018 ICP integration and a 2023 IFRS 17 / K-ICS commencement date are not established by these sources.',
    startedHowKo: '2024년 12월 ICP 17 자본기준. 2025.6.11 표적 지급여력 권고기준 조정, 2026.1.2 시행 보험업감독규정 2026-1에 반영. 2018년 ICP 통합과 2023년 IFRS 17·K-ICS 시행일은 이 출처로 확인되지 않는다.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ICP 17 / 2024',
        title: 'IAIS ICP 17 capital adequacy',
        titleKo: 'IAIS ICP 17 자본적정성',
        summary: 'Capital adequacy and total balance sheet standard. Other ICP topics are not certified here.',
        summaryKo: '자본적정성과 총재무상태표 기준. 다른 ICP 주제는 여기서 확인하지 않는다.',
        where: 'IAIS',
        sourceUrl: 'https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf',
      },
      {
        kind: 'enforcement',
        year: '2025–2026',
        title: 'Korea targeted K-ICS threshold notice',
        titleKo: '한국 표적 K-ICS 권고기준',
        summary: '150% to 130% for listed permission, capital-reduction, subsidiary and early-repayment tests. Not a general minimum and not a certified 2023 commencement.',
        summaryKo: '인허가·자본감소·자회사·중도상환 시험의 150%를 130%로 조정. 일반 최저기준이 아니고 2023년 시행일도 확인되지 않는다.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000272420',
      },
    ],
  },

  'pharma-digital-1': {
    purpose:
      'Regulate software and digital medical products under IMDRF-aligned rules with a dedicated Digital Medical Products Act.',
    purposeKo:
      'IMDRF 정합 규칙과 디지털의료제품 전담법으로 소프트웨어·디지털 의료제품을 규제하려는 목적.',
    startedWhere: 'IMDRF digital / SaMD harmonisation',
    startedWhereKo: 'IMDRF 디지털·SaMD 조화',
    startedHow: 'Digital Medical Products Act 2025 → KGMP+MDSAP 2025 → ongoing.',
    startedHowKo: '2025 디지털의료제품법 → 2025 KGMP+MDSAP → 계속.',
    stages: [
      {
        kind: 'soft_law',
        year: 'IMDRF',
        title: 'IMDRF digital medical device guidance',
        titleKo: 'IMDRF 디지털 의료기기 지침',
        summary: 'International harmonisation for SaMD and digital devices.',
        summaryKo: 'SaMD·디지털 기기 국제 조화.',
        where: 'IMDRF',
        sourceUrl: 'https://www.imdrf.org/',
      },
      {
        kind: 'legislation',
        year: '2025',
        title: 'Korea Digital Medical Products Act',
        titleKo: '디지털의료제품법',
        summary: 'Dedicated statute plus KGMP/MDSAP alignment.',
        summaryKo: '전담법과 KGMP·MDSAP 정합.',
        where: 'MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'ai-framework-1': {
    purpose:
      'Create a comprehensive AI Framework Act on an EU-influenced risk-governance timeline — promulgated 2025, enforced 2026.',
    purposeKo:
      'EU 영향의 위험 거버넌스 타임라인으로 인공지능기본법을 만들어 2025 공포·2026 시행하려는 목적.',
    startedWhere: 'EU AI Act / AI risk-governance model',
    startedWhereKo: 'EU AI Act·AI 위험 거버넌스 모델',
    startedHow: 'Promulgation 2025.01.21 → enforcement 2026.01.22.',
    startedHowKo: '2025.01.21 공포 → 2026.01.22 시행.',
    stages: [
      {
        kind: 'legislation',
        year: 'EU AI Act',
        title: 'EU AI Act (reference model)',
        titleKo: 'EU AI Act(참조 모델)',
        summary: 'Risk-based AI regulation influencing peer jurisdictions.',
        summaryKo: '동료 관할에 영향을 주는 위험기반 AI 규제.',
        where: 'EU',
        sourceUrl: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        kind: 'legislation',
        year: '2025–2026',
        title: 'Korea AI Framework Act',
        titleKo: '인공지능기본법',
        summary: 'Promulgated Jan 2025; enforcement Jan 2026.',
        summaryKo: '2025.1 공포; 2026.1 시행.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'aviation-icao-1': {
    purpose:
      'Keep aviation safety and open-skies policy ICAO-aligned through NASP updates and continuous standards transposition.',
    purposeKo:
      'NASP 갱신과 지속적 표준 이식으로 항공 안전·개방영공 정책을 ICAO에 맞추려는 목적.',
    startedWhere: 'ICAO Standards and Recommended Practices',
    startedWhereKo: 'ICAO 표준·권고방식(SARPs)',
    startedHow: 'Open skies from 2000s → NASP 2025 → ongoing ICAO alignment.',
    startedHowKo: '2000년대 개방영공 → 2025 NASP → ICAO 정합 지속.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ICAO SARPs',
        title: 'ICAO aviation safety standards',
        titleKo: 'ICAO 항공안전 표준',
        summary: 'Global safety and air-navigation standards.',
        summaryKo: '글로벌 안전·항행 표준.',
        where: 'ICAO',
        sourceUrl: 'https://www.icao.int/',
      },
      {
        kind: 'recommendation',
        year: '2000–2025',
        title: 'Korea open skies + NASP',
        titleKo: '한국 개방영공·NASP',
        summary: 'Open-skies policy and National Aviation Safety Plan updates.',
        summaryKo: '개방영공 정책과 국가항공안전계획 갱신.',
        where: 'MOLIT',
        sourceUrl: 'https://www.molit.go.kr/',
      },
    ],
  },

  'cpmi-iosco-1': {
    purpose:
      'Oversee systemically important payment systems under CPMI-IOSCO PFMI so BOK-Wire+ upgrades stay international-grade.',
    purposeKo:
      'CPMI-IOSCO PFMI 아래 시스템적 중요 지급결제시스템을 감독해 BOK-Wire+ 고도화가 국제 수준을 유지하게 하려는 목적.',
    startedWhere: 'CPMI-IOSCO Principles for Financial Market Infrastructures',
    startedWhereKo: 'CPMI-IOSCO 금융시장인프라 원칙(PFMI)',
    startedHow:
      'FSAP PFMI assessment 2014 → BOK-Wire+ upgrade 2024–2025 → Project Hangang pilot.',
    startedHowKo: '2014 FSAP PFMI → 2024–2025 BOK-Wire+ → Project Hangang 파일럿.',
    stages: [
      {
        kind: 'soft_law',
        year: 'PFMI / 2014',
        title: 'CPMI-IOSCO PFMI + FSAP assessment',
        titleKo: 'CPMI-IOSCO PFMI·FSAP 평가',
        summary: 'International principles for FMIs; Korea FSAP check.',
        summaryKo: 'FMI 국제 원칙; 한국 FSAP 점검.',
        where: 'BIS / IMF',
        sourceUrl: 'https://www.bis.org/cpmi/info_pfmi.htm',
      },
      {
        kind: 'pilot',
        year: '2024–2025',
        title: 'BOK-Wire+ upgrade + Project Hangang',
        titleKo: 'BOK-Wire+ 고도화·Project Hangang',
        summary: 'Domestic RTGS upgrade and related pilot.',
        summaryKo: '국내 RTGS 고도화와 관련 파일럿.',
        where: 'BOK',
        sourceUrl: 'https://www.bok.or.kr/',
      },
    ],
  },

  'crpd-disability-1': {
    purpose:
      'Prohibit disability discrimination and implement CRPD through a dedicated Disability Anti-Discrimination Act.',
    purposeKo:
      '장애인 차별을 금지하고 CRPD를 장애인차별금지법으로 이행하려는 목적.',
    startedWhere: 'UN CRPD (2006)',
    startedWhereKo: 'UN 장애인권리협약(2006)',
    startedHow:
      'CRPD adopted 2006 → Korea Disability Anti-Discrimination Act 2007 (in force/ratification 2008).',
    startedHowKo: '2006 CRPD → 2007 장차법(2008 시행·비준).',
    stages: [
      {
        kind: 'soft_law',
        year: '2006–2008',
        title: 'CRPD adoption + Korea ratification',
        titleKo: 'CRPD 채택·한국 비준',
        summary: 'Disability rights convention; Korea ratifies with Act.',
        summaryKo: '장애인권리협약; 법과 함께 한국 비준.',
        where: 'UN',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-persons-disabilities',
      },
      {
        kind: 'legislation',
        year: '2007–2008',
        title: 'Korea Disability Anti-Discrimination Act',
        titleKo: '장애인차별금지법',
        summary: 'Dedicated domestic anti-discrimination statute.',
        summaryKo: '국내 차별금지 전담법.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'energy-hydrogen-1': {
    purpose:
      'Build a hydrogen economy under IEA clean-energy transition framing via roadmap and power-plan milestones.',
    purposeKo:
      'IEA 청정에너지 전환 틀에서 로드맵·전력계획 이정표로 수소경제를 구축하려는 목적.',
    startedWhere: 'IEA clean energy transition / hydrogen discourse',
    startedWhereKo: 'IEA 청정에너지 전환·수소 담론',
    startedHow: 'Hydrogen roadmap 2019 → 10th Basic Plan 2023 → MCEE 2025.',
    startedHowKo: '2019 수소 로드맵 → 2023 제10차 전력수급기본계획 → 2025 MCEE.',
    stages: [
      {
        kind: 'capability',
        year: 'hydrogen',
        title: 'Hydrogen production and use capability',
        titleKo: '수소 생산·이용 역량',
        summary: 'Industrial hydrogen pathways later locked into plans.',
        summaryKo: '이후 계획에 고정되는 산업 수소 경로.',
        where: 'Industry / IEA',
        sourceUrl: 'https://www.iea.org/topics/hydrogen',
      },
      {
        kind: 'recommendation',
        year: '2019–2025',
        title: 'Korea hydrogen roadmap + basic plan / MCEE',
        titleKo: '수소 로드맵·기본계획·MCEE',
        summary: 'National roadmap and power-plan milestones.',
        summaryKo: '국가 로드맵과 전력계획 이정표.',
        where: 'MOTIE',
        sourceUrl: 'https://www.motie.go.kr/',
      },
    ],
  },

  'hague-child-abduction-1': {
    purpose:
      'Return wrongfully removed or retained children under the Hague Abduction Convention via a Korean implementing act.',
    purposeKo:
      '헤이그 아동탈취협약 아래 불법 이동·유치 아동을 반환하고 국내 이행법으로 실행하려는 목적.',
    startedWhere: 'Hague Child Abduction Convention (1980)',
    startedWhereKo: '헤이그 아동탈취협약(1980)',
    startedHow:
      'Convention concluded 25 Oct 1980 → Korea accession 13 Dec 2012 / implementing act.',
    startedHowKo: '1980.10.25 협약 → 2012.12.13 한국 가입·이행법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1980',
        title: 'Hague Child Abduction Convention',
        titleKo: '헤이그 아동탈취협약',
        summary: 'Prompt return of wrongfully removed/retained children.',
        summaryKo: '불법 이동·유치 아동의 신속 반환.',
        where: 'HCCH',
        sourceUrl: 'https://www.hcch.net/en/instruments/conventions/specialised-sections/child-abduction',
      },
      {
        kind: 'legislation',
        year: '2012',
        title: 'Korea implementing act / accession',
        titleKo: '한국 이행법·가입',
        summary: 'Accession and domestic implementing statute.',
        summaryKo: '가입과 국내 이행법.',
        where: 'MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'iaea-nuclear-1': {
    purpose:
      'Keep nuclear safety regulation IAEA-standard aligned through NSSC amendments and IRRS peer review.',
    purposeKo:
      '원안위 개정과 IRRS 동료평가로 원자력 안전 규제를 IAEA 표준에 맞추려는 목적.',
    startedWhere: 'IAEA Nuclear Safety Standards / IRRS',
    startedWhereKo: 'IAEA 원자력안전기준·IRRS',
    startedHow: 'Act amendment 2024 → IRRS 2024 → ongoing.',
    startedHowKo: '2024 법 개정 → 2024 IRRS → 계속.',
    stages: [
      {
        kind: 'soft_law',
        year: 'IAEA / IRRS',
        title: 'IAEA safety standards + IRRS peer review',
        titleKo: 'IAEA 안전기준·IRRS 동료평가',
        summary: 'International safety standards and integrated regulatory review.',
        summaryKo: '국제 안전기준과 통합 규제 검토.',
        where: 'IAEA',
        sourceUrl: 'https://www.iaea.org/services/review-missions/integrated-regulatory-review-service-irrs',
      },
      {
        kind: 'legislation',
        year: '2024–',
        title: 'Korea NSSC regulatory path',
        titleKo: '한국 원안위 규제 경로',
        summary: 'Domestic nuclear-safety amendments after IRRS.',
        summaryKo: 'IRRS 이후 국내 원자력안전 개정.',
        where: 'NSSC',
        sourceUrl: 'https://www.nssc.go.kr/',
      },
    ],
  },

  'imdrf-medical-1': {
    purpose:
      'Harmonise digital medical-device and SaMD regulation with IMDRF guidance, including cybersecurity and the Digital Medical Products Act.',
    purposeKo:
      '사이버보안·디지털의료제품법을 포함해 디지털 의료기기·SaMD 규제를 IMDRF 지침에 조화하려는 목적.',
    startedWhere: 'IMDRF digital medical device / SaMD guidance',
    startedWhereKo: 'IMDRF 디지털 의료기기·SaMD 지침',
    startedHow: 'Cybersecurity guidance 2024 → Digital Medical Products Act 2025 → ongoing.',
    startedHowKo: '2024 사이버보안 지침 → 2025 디지털의료제품법 → 계속.',
    stages: [
      {
        kind: 'soft_law',
        year: '2024–',
        title: 'IMDRF cybersecurity / SaMD guidance',
        titleKo: 'IMDRF 사이버보안·SaMD 지침',
        summary: 'International guidance for digital medical products.',
        summaryKo: '디지털 의료제품 국제 지침.',
        where: 'IMDRF',
        sourceUrl: 'https://www.imdrf.org/',
      },
      {
        kind: 'legislation',
        year: '2025',
        title: 'Korea Digital Medical Products Act',
        titleKo: '디지털의료제품법',
        summary: 'Domestic statute for digital medical products.',
        summaryKo: '디지털 의료제품 국내법.',
        where: 'MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'oecd-ai-1': {
    purpose:
      'Ground Korea’s AI Framework Act in OECD AI Principles so trustworthy-AI norms become enforceable statute.',
    purposeKo:
      'OECD AI 원칙에 인공지능기본법을 근거해 신뢰할 수 있는 AI 규범을 강제 법령으로 만들려는 목적.',
    startedWhere: 'OECD AI Principles',
    startedWhereKo: 'OECD AI 원칙',
    startedHow: 'Promulgation 2025 → enforcement 2026 → grace period ~2026.',
    startedHowKo: '2025 공포 → 2026 시행 → 유예 ~2026.',
    stages: [
      {
        kind: 'soft_law',
        year: 'OECD AI',
        title: 'OECD AI Principles',
        titleKo: 'OECD AI 원칙',
        summary: 'Intergovernmental trustworthy-AI principles.',
        summaryKo: '정부간 신뢰 AI 원칙.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/ai-principles.html',
      },
      {
        kind: 'legislation',
        year: '2025–2026',
        title: 'Korea AI Framework Act',
        titleKo: '인공지능기본법',
        summary: 'Domestic AI statute with 2026 enforcement.',
        summaryKo: '2026 시행의 국내 AI법.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'oecd-pillar-two-1': {
    purpose:
      'Impose a 15% global minimum tax under OECD/G20 Pillar Two so large MNEs cannot erode the tax base via low-tax jurisdictions.',
    purposeKo:
      'OECD/G20 필라2 아래 15% 글로벌최저한세를 부과해 대기업이 저세율지로 세원을 침식하지 못하게 하려는 목적.',
    startedWhere: 'OECD/G20 GloBE Pillar Two Model Rules (2021-12-20)',
    startedWhereKo: 'OECD/G20 GloBE 필라2 모델규칙(2021-12-20)',
    startedHow:
      'Pillar Two Model Rules 2021-12-20 → Korean enactment 2022-12-31 (Act No. 19191).',
    startedHowKo: '2021-12-20 모델규칙 → 2022-12-31 한국 제정(법률 제19191호).',
    stages: [
      {
        kind: 'soft_law',
        year: '2021',
        title: 'OECD/G20 Pillar Two Model Rules',
        titleKo: 'OECD/G20 필라2 모델규칙',
        summary: 'GloBE global minimum tax model rules.',
        summaryKo: 'GloBE 글로벌최저한세 모델규칙.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/sub-issues/global-minimum-tax.html',
      },
      {
        kind: 'legislation',
        year: '2022',
        title: 'Korea international tax adjustment / GloBE',
        titleKo: '국제조세조정법 글로벌최저한세',
        summary: 'Domestic enactment of Pillar Two rules.',
        summaryKo: '필라2 규칙의 국내 입법.',
        where: 'NTS / MOEF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'stockholm-pops-1': {
    purpose:
      'Eliminate or restrict persistent organic pollutants under Stockholm/Rotterdam and implement via Korea’s POPs control law.',
    purposeKo:
      '스톡홀름·로테르담 아래 잔류성유기오염물질을 제거·제한하고 국내 POPs 관리법으로 이행하려는 목적.',
    startedWhere: 'Stockholm (2001) / Rotterdam (1998) Conventions',
    startedWhereKo: '스톡홀름(2001)·로테르담(1998) 협약',
    startedHow: 'Rotterdam 1998 / Stockholm 2001 → Korean POPs enactment 2007.',
    startedHowKo: '1998 로테르담·2001 스톡홀름 → 2007 한국 POPs법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1998–2001',
        title: 'Rotterdam + Stockholm Conventions',
        titleKo: '로테르담·스톡홀름 협약',
        summary: 'PIC for hazardous chemicals and POPs elimination/restriction.',
        summaryKo: '유해화학물질 PIC와 POPs 제거·제한.',
        where: 'UN',
        sourceUrl: 'https://www.pops.int/',
      },
      {
        kind: 'legislation',
        year: '2007',
        title: 'Korea POPs control statute',
        titleKo: '한국 POPs 관리법',
        summary: 'Domestic implementing law for persistent organic pollutants.',
        summaryKo: '잔류성유기오염물질 국내 이행법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unfccc-tech-mechanism-1': {
    purpose:
      'Transfer and develop climate technologies under the UNFCCC Technology Mechanism, mirrored in Korea’s environmental technology & industry law.',
    purposeKo:
      'UNFCCC 기술메커니즘 아래 기후기술을 이전·개발하고 환경기술산업법에 반영하려는 목적.',
    startedWhere: 'UNFCCC Technology Mechanism (2010) / Paris Art.10',
    startedWhereKo: 'UNFCCC 기술메커니즘(2010)·파리 제10조',
    startedHow:
      'Technology Mechanism 2010 → Paris Art.10 2015 → COP24 technology framework 2018 → Korea environmental technology/industry path.',
    startedHowKo: '2010 기술메커니즘 → 2015 파리 제10조 → 2018 COP24 → 한국 환경기술산업 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '2010–2018',
        title: 'UNFCCC Technology Mechanism + Art.10',
        titleKo: 'UNFCCC 기술메커니즘·제10조',
        summary: 'Institutional and Paris technology framework.',
        summaryKo: '제도적·파리 기술 틀.',
        where: 'UNFCCC',
        sourceUrl: 'https://unfccc.int/ttclear',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea environmental technology & industry law',
        titleKo: '환경기술·산업법',
        summary: 'Domestic statute path for environmental technology.',
        summaryKo: '환경기술의 국내법 경로.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'upov-plant-variety-1': {
    purpose:
      'Protect plant breeders’ rights under UPOV 1991 so seed and variety statutes reward innovation without blocking farmers’ lawful use.',
    purposeKo:
      'UPOV 1991 아래 육성자권을 보호해 종자·품종법이 혁신을 보상하면서 농가의 적법 이용을 막지 않게 하려는 목적.',
    startedWhere: 'UPOV Convention 1991 Act',
    startedWhereKo: 'UPOV 협약 1991년 문서',
    startedHow:
      'Seed Industry Act transposition 1995/1997 → UPOV 1991 accession 2001/2002 → Plant Variety Protection Act path 2012.',
    startedHowKo: '1995/1997 종자산업법 → 2001/2002 UPOV 1991 가입 → 2012 식물신품종보호법 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '1991–2002',
        title: 'UPOV 1991 Act + Korea accession',
        titleKo: 'UPOV 1991·한국 가입',
        summary: 'International plant variety protection standard.',
        summaryKo: '국제 식물신품종 보호 기준.',
        where: 'UPOV / WIPO',
        sourceUrl: 'https://www.upov.int/',
      },
      {
        kind: 'legislation',
        year: '1995–2012',
        title: 'Korea seed / plant variety statutes',
        titleKo: '한국 종자·식물신품종법',
        summary: 'Seed Industry Act then Plant Variety Protection Act path.',
        summaryKo: '종자산업법 후 식물신품종보호법 경로.',
        where: 'MAFRA',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'bis-innovation-hub-1': {
    purpose:
      'Experiment with fintech under BIS Innovation Hub peer learning while Korea’s Fintech Sandbox Act designates services at scale.',
    purposeKo:
      'BIS 혁신허브 동료학습 아래 핀테크를 실험하고 금융혁신지원법이 서비스를 대량 지정하게 하려는 목적.',
    startedWhere: 'BIS Innovation Hub (2019)',
    startedWhereKo: 'BIS 혁신허브(2019)',
    startedHow:
      'BIS Innovation Hub 2019 → Korea Fintech Sandbox Act 2019 → 300+ designated services by 2024.',
    startedHowKo: '2019 BIS 혁신허브·금융혁신지원법 → 2024 지정 서비스 300+.',
    stages: [
      {
        kind: 'pilot',
        year: '2019–',
        title: 'BIS Innovation Hub',
        titleKo: 'BIS 혁신허브',
        summary: 'Central-bank fintech experimentation network.',
        summaryKo: '중앙은행 핀테크 실험 네트워크.',
        where: 'BIS',
        sourceUrl: 'https://www.bis.org/about/bisih/index.htm',
      },
      {
        kind: 'legislation',
        year: '2019–2024',
        title: 'Korea Fintech Sandbox Act',
        titleKo: '금융혁신지원 특별법',
        summary: 'Regulatory sandbox with 300+ designated services.',
        summaryKo: '지정 서비스 300+의 규제 샌드박스.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'cat-universal-jurisdiction-2': {
    purpose:
      'Enable prosecution of torture under universal-jurisdiction logic from CAT, via Criminal Act / ICC crimes statute updates.',
    purposeKo:
      'CAT의 보편관할 논리로 고문을 기소할 수 있게 형법·국제형사재판소 범죄 처벌법 개정을 쓰려는 목적.',
    startedWhere: 'CAT (1984)',
    startedWhereKo: '고문방지협약(1984)',
    startedHow:
      'CAT 1984 → Korea ratification 1995 → ICC crimes statute amend 2022 → first investigation case 2023.',
    startedHowKo: '1984 CAT → 1995 비준 → 2022 ICC범죄처벌법 개정 → 2023 최초 수사.',
    stages: [
      {
        kind: 'soft_law',
        year: '1984–1995',
        title: 'CAT + Korea ratification',
        titleKo: 'CAT·한국 비준',
        summary: 'Convention against Torture; Korea ratifies 1995.',
        summaryKo: '고문방지협약; 1995 한국 비준.',
        where: 'OHCHR / CAT',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-against-torture-and-other-cruel-inhuman',
      },
      {
        kind: 'legislation',
        year: '2022–2023',
        title: 'Korea extraterritorial torture prosecution path',
        titleKo: '한국 역외 고문 기소 경로',
        summary: 'ICC crimes statute amendment and first investigation case.',
        summaryKo: 'ICC범죄처벌법 개정과 최초 수사 사례.',
        where: 'MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'cedaw-gender-violence-1': {
    purpose:
      'Prevent and punish gender-based violence under CEDAW GR 35 via Korea’s Framework Act on Prevention of Violence Against Women.',
    purposeKo:
      'CEDAW 일반권고 35 아래 젠더폭력을 예방·처벌하고 여성폭력방지기본법으로 이행하려는 목적.',
    startedWhere: 'CEDAW General Recommendation 35 (2017)',
    startedWhereKo: 'CEDAW 일반권고 35(2017)',
    startedHow:
      'CEDAW GR 35 2017 → Framework Act on Prevention of Violence Against Women 2018 → follow-on path 2021.',
    startedHowKo: '2017 GR35 → 2018 여성폭력방지기본법 → 2021 후속.',
    stages: [
      {
        kind: 'recommendation',
        year: '2017',
        title: 'CEDAW GR 35 on gender-based violence',
        titleKo: 'CEDAW GR35 젠더폭력',
        summary: 'Committee guidance on gender-based violence against women.',
        summaryKo: '여성에 대한 젠더폭력 위원회 지침.',
        where: 'CEDAW',
        sourceUrl: 'https://www.ohchr.org/en/documents/general-comments-and-recommendations/general-recommendation-no-35-2017-gender-based',
      },
      {
        kind: 'legislation',
        year: '2018–2021',
        title: 'Korea VAW prevention framework act',
        titleKo: '여성폭력방지기본법',
        summary: 'Domestic framework statute on violence against women.',
        summaryKo: '여성폭력에 관한 국내 기본법.',
        where: 'MOGEF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'cedaw-political-participation-1': {
    purpose:
      'Raise women’s political participation under CEDAW Art.7 through the Framework Act on Gender Equality and quota debates.',
    purposeKo:
      'CEDAW 제7조 아래 양성평등기본법과 할당 논의로 여성 정치참여를 높이려는 목적.',
    startedWhere: 'CEDAW Article 7 (political participation)',
    startedWhereKo: 'CEDAW 제7조(정치참여)',
    startedHow:
      'CEDAW in force 1981 → Korea Framework Act on Gender Equality 2014 → 2020s gender quota debates.',
    startedHowKo: '1981 CEDAW 발효 → 2014 양성평등기본법 → 2020년대 할당 논의.',
    stages: [
      {
        kind: 'soft_law',
        year: '1981–',
        title: 'CEDAW Art.7 political participation',
        titleKo: 'CEDAW 제7조 정치참여',
        summary: 'Equal political participation obligations.',
        summaryKo: '평등한 정치참여 의무.',
        where: 'CEDAW',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women',
      },
      {
        kind: 'legislation',
        year: '2014–',
        title: 'Korea Gender Equality Framework Act',
        titleKo: '양성평등기본법',
        summary: 'Domestic equality statute and quota-policy debates.',
        summaryKo: '국내 평등법과 할당 정책 논의.',
        where: 'MOGEF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'codex-food-1': {
    purpose:
      'Set food safety standards via Codex Alimentarius membership and keep the Food Sanitation Act import rules aligned.',
    purposeKo:
      'Codex 회원으로서 식품안전기준을 정하고 식품위생법 수입 규칙을 맞추려는 목적.',
    startedWhere: 'FAO/WHO Codex Alimentarius (Korea member since 1971)',
    startedWhereKo: 'FAO/WHO Codex(1971부터 한국 회원)',
    startedHow: 'Codex membership since 1971 → imported food act amendment 2023.',
    startedHowKo: '1971부터 Codex 회원 → 2023 수입식품법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1971–',
        title: 'Codex Alimentarius membership',
        titleKo: 'Codex 회원',
        summary: 'International food standards body; Korea member since 1971.',
        summaryKo: '국제 식품기준 기구; 1971부터 한국 회원.',
        where: 'FAO / WHO',
        sourceUrl: 'https://www.fao.org/fao-who-codexalimentarius/',
      },
      {
        kind: 'legislation',
        year: '2023',
        title: 'Korea imported-food / Food Sanitation path',
        titleKo: '수입식품·식품위생 경로',
        summary: 'Domestic imported-food statute amendment.',
        summaryKo: '국내 수입식품법 개정.',
        where: 'MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'crc-child-labor-2': {
    purpose:
      'Prohibit child labour under CRC and ILO conventions, enforced through ongoing Labour Standards Act revisions.',
    purposeKo:
      'CRC·ILO 협약 아래 아동노동을 금지하고 근로기준법 지속 개정으로 집행하려는 목적.',
    startedWhere: 'CRC (1989) / ILO C138 & C182',
    startedWhereKo: 'CRC(1989)·ILO C138·C182',
    startedHow:
      'CRC 1989 → ILO C138 ratification 1999 → ILO C182 ratification 2001 → Labour Standards Act revisions ongoing.',
    startedHowKo: '1989 CRC → 1999 ILO 138 → 2001 ILO 182 → 근로기준법 지속 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1989–2001',
        title: 'CRC + ILO child-labour conventions',
        titleKo: 'CRC·ILO 아동노동협약',
        summary: 'Minimum age and worst-forms conventions plus CRC duties.',
        summaryKo: '최저연령·최악의 형태 협약과 CRC 의무.',
        where: 'CRC / ILO',
        sourceUrl: 'https://www.ilo.org/topics/child-labour',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea Labour Standards Act path',
        titleKo: '근로기준법 경로',
        summary: 'Domestic labour statute revised to protect children.',
        summaryKo: '아동을 보호하는 국내 근로기준법 개정.',
        where: 'MOEL',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'crc-juvenile-justice-2': {
    purpose:
      'Align juvenile justice with CRC standards — diversion, age thresholds, and ongoing “촉법소년” age debates.',
    purposeKo:
      'CRC 기준에 소년사법(전환·연령·촉법소년 논의)을 맞추려는 목적.',
    startedWhere: 'CRC juvenile justice standards (1989)',
    startedWhereKo: 'CRC 소년사법 기준(1989)',
    startedHow:
      'CRC 1989 → Korea ratification 1991 → Juvenile Act full revision 2007 → 촉법소년 age debate 2023.',
    startedHowKo: '1989 CRC → 1991 비준 → 2007 소년법 전면개정 → 2023 촉법소년 연령 논의.',
    stages: [
      {
        kind: 'soft_law',
        year: '1989–1991',
        title: 'CRC + Korea ratification',
        titleKo: 'CRC·한국 비준',
        summary: 'Child-rights frame for juvenile justice.',
        summaryKo: '소년사법의 아동권리 틀.',
        where: 'CRC',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
      {
        kind: 'legislation',
        year: '2007–2023',
        title: 'Korea Juvenile Act reform path',
        titleKo: '소년법 개혁 경로',
        summary: 'Full revision then ongoing age-threshold debates.',
        summaryKo: '전면개정 후 연령 기준 논의 지속.',
        where: 'MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'crc-op-sale-children-1': {
    purpose:
      'Criminalise sale of children, child prostitution and pornography under the CRC Optional Protocol via Child Welfare Act reforms.',
    purposeKo:
      'CRC 선택의정서 아래 아동 매매·성매매·음란물을 범죄화하고 아동복지법 개혁으로 이행하려는 목적.',
    startedWhere: 'CRC Optional Protocol on the Sale of Children (2002)',
    startedWhereKo: 'CRC 아동매매 선택의정서(2002)',
    startedHow: 'OPSC adoption 2002 → Korea Child Welfare Act comprehensive revision 2016.',
    startedHowKo: '2002 OPSC → 2016 아동복지법 전면 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '2002',
        title: 'CRC OPSC',
        titleKo: 'CRC 아동매매 선택의정서',
        summary: 'Optional Protocol on sale of children, prostitution, pornography.',
        summaryKo: '아동 매매·성매매·음란물 선택의정서.',
        where: 'CRC',
        sourceUrl: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/optional-protocol-convention-rights-child-sale-children',
      },
      {
        kind: 'legislation',
        year: '2016',
        title: 'Korea Child Welfare Act revision',
        titleKo: '아동복지법 개정',
        summary: 'Comprehensive domestic child-welfare statute revision.',
        summaryKo: '국내 아동복지법 전면 개정.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'defense-rdp-1': {
    purpose:
      'Reciprocate defence procurement access with the US so Korean and US defence industries integrate under RDP/SOSA tracks.',
    purposeKo:
      '미국과 방산조달을 상호 개방해 RDP·SOSA 트랙 아래 한·미 방산을 통합하려는 목적.',
    startedWhere: 'US–ROK Reciprocal Defense Procurement / SOSA',
    startedWhereKo: '한·미 상호방산조달·SOSA',
    startedHow: 'SOSA 2023 → RDP negotiation 2024–2025 → ongoing industrial integration.',
    startedHowKo: '2023 SOSA → 2024–2025 RDP 협상 → 산업 통합 진행.',
    stages: [
      {
        kind: 'soft_law',
        year: '2023–2025',
        title: 'SOSA + RDP negotiation',
        titleKo: 'SOSA·RDP 협상',
        summary: 'Security-of-supply and reciprocal procurement talks.',
        summaryKo: '안보공급·상호조달 협상.',
        where: 'US / ROK',
        sourceUrl: 'https://www.mnd.go.kr/',
      },
      {
        kind: 'pilot',
        year: 'ongoing',
        title: 'Defence industrial integration',
        titleKo: '방산 산업 통합',
        summary: 'Ongoing integration under reciprocal procurement path.',
        summaryKo: '상호조달 경로 아래 산업 통합 진행.',
        where: 'MND / DAPA',
        sourceUrl: 'https://www.dapa.go.kr/',
      },
    ],
  },

  'eu-ai-office-1': {
    purpose:
      'Stand up institutional AI governance (EU AI Office / GPAI) mirrored in Korea’s National AI Committee as the AI Act enforces.',
    purposeKo:
      'EU AI Office·GPAI식 제도적 AI 거버넌스를 세우고 인공지능법 시행과 함께 국가 AI위원회로 반영하려는 목적.',
    startedWhere: 'EU AI Act / AI Office (2024–2025)',
    startedWhereKo: 'EU AI Act·AI Office(2024–2025)',
    startedHow: 'EU AI Act 2024 → AI Office launch 2025 → Korea AI Act enforcement 2026.',
    startedHowKo: '2024 EU AI Act → 2025 AI Office → 2026 한국 AI법 시행.',
    stages: [
      {
        kind: 'legislation',
        year: '2024–2025',
        title: 'EU AI Act + AI Office',
        titleKo: 'EU AI Act·AI Office',
        summary: 'EU risk-based AI law and dedicated Office for GPAI oversight.',
        summaryKo: 'EU 위험기반 AI법과 GPAI 감독 전담 Office.',
        where: 'EU',
        sourceUrl: 'https://digital-strategy.ec.europa.eu/en/policies/ai-office',
      },
      {
        kind: 'legislation',
        year: '2026',
        title: 'Korea AI Act / National AI Committee path',
        titleKo: '한국 AI법·국가 AI위원회',
        summary: 'Domestic AI enforcement with national committee governance.',
        summaryKo: '국가위원회 거버넌스와 국내 AI 시행.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'eu-battery-regulation-korea-1': {
    purpose:
      'Impose battery sustainability, due-diligence and safety rules under the EU Battery Regulation via Electrical Appliances Safety Act amendments.',
    purposeKo:
      'EU 배터리규정 아래 지속가능성·실사·안전 규칙을 전기용품안전법 개정으로 반영하려는 목적.',
    startedWhere: 'EU Battery Regulation 2023/1542',
    startedWhereKo: 'EU 배터리규정 2023/1542',
    startedHow: 'EU Battery Regulation 2023 → Electrical Appliances Safety Act amend 2024 → phased 2025.',
    startedHowKo: '2023 EU 배터리규정 → 2024 전기용품안전법 개정 → 2025 단계 적용.',
    stages: [
      {
        kind: 'legislation',
        year: '2023',
        title: 'EU Battery Regulation',
        titleKo: 'EU 배터리규정',
        summary: 'Lifecycle battery sustainability and due-diligence rules.',
        summaryKo: '배터리 전주기 지속가능성·실사 규칙.',
        where: 'EU',
        sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2023/1542/oj',
      },
      {
        kind: 'legislation',
        year: '2024–2025',
        title: 'Korea Electrical Appliances Safety Act path',
        titleKo: '전기용품안전법 경로',
        summary: 'Domestic amendment and phased implementation.',
        summaryKo: '국내 개정과 단계 시행.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'eu-csddd-supply-chain-3': {
    purpose:
      'Harden supply-chain due diligence and resilience under CSDDD-era pressure via Korea’s Supply Chain Stabilization Act.',
    purposeKo:
      'CSDDD기 압력 아래 공급망 실사·회복력을 강화하고 공급망안정화법으로 이행하려는 목적.',
    startedWhere: 'EU CSDDD (2024.4)',
    startedWhereKo: 'EU CSDDD(2024.4)',
    startedHow:
      'Korea Supply Chain Stabilization Act Dec 2023 → EU CSDDD Apr 2024 → Act in force Jun 2024 → KOTRA support centre 2024.',
    startedHowKo: '2023.12 공급망안정화법 → 2024.4 EU CSDDD → 2024.6 시행 → 2024 KOTRA 지원센터.',
    stages: [
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea Supply Chain Stabilization Act + EU CSDDD',
        titleKo: '공급망안정화법·EU CSDDD',
        summary: 'Domestic supply-chain statute parallel to EU due-diligence directive.',
        summaryKo: 'EU 실사 지침과 병행하는 국내 공급망법.',
        where: 'MOTIE / EU',
        sourceUrl: 'https://commission.europa.eu/business-economy-euro/doing-business-eu/sustainability-due-diligence-responsible-business/corporate-sustainability-due-diligence_en',
      },
      {
        kind: 'enforcement',
        year: '2024',
        title: 'KOTRA support centre',
        titleKo: 'KOTRA 지원센터',
        summary: 'Operational support for firms under the new supply-chain regime.',
        summaryKo: '신 공급망 체제 아래 기업 지원 운영.',
        where: 'KOTRA',
        sourceUrl: 'https://www.kotra.or.kr/',
      },
    ],
  },

  'eu-dac6-1': {
    purpose:
      'Force disclosure of potentially aggressive cross-border tax arrangements on the DAC6 model, plus GAAR enforcement.',
    purposeKo:
      'DAC6 모델로 공격적 국경 조세 약정의 신고를 강제하고 GAAR 집행을 병행하려는 목적.',
    startedWhere: 'EU DAC6',
    startedWhereKo: 'EU DAC6',
    startedHow:
      'EU DAC6 2020 → Korea offshore transaction reporting 2020 → GAAR enforcement 2023.',
    startedHowKo: '2020 EU DAC6·해외거래 보고 → 2023 GAAR 집행.',
    stages: [
      {
        kind: 'legislation',
        year: '2020',
        title: 'EU DAC6 mandatory disclosure',
        titleKo: 'EU DAC6 의무공개',
        summary: 'Mandatory disclosure rules for cross-border tax arrangements.',
        summaryKo: '국경 조세 약정 의무공개 규칙.',
        where: 'EU',
        sourceUrl: 'https://taxation-customs.ec.europa.eu/',
      },
      {
        kind: 'enforcement',
        year: '2020–2023',
        title: 'Korea reporting + GAAR path',
        titleKo: '한국 보고·GAAR 경로',
        summary: 'Offshore transaction reporting then GAAR enforcement.',
        summaryKo: '해외거래 보고 후 GAAR 집행.',
        where: 'NTS',
        sourceUrl: 'https://www.nts.go.kr/',
      },
    ],
  },

  'fatf-aml-cft-2': {
    purpose:
      'Implement the FATF 40 Recommendations through the Specified Financial Information Act so AML/CFT stays mutual-evaluation grade.',
    purposeKo:
      'FATF 40개 권고를 특정금융정보법으로 이행해 AML/CFT가 상호평가 등급을 유지하게 하려는 목적.',
    startedWhere: 'FATF 40 Recommendations',
    startedWhereKo: 'FATF 40개 권고',
    startedHow: 'FATF 40 Recommendations → Korea FATF mutual evaluation 2020 (Specified Financial Information Act).',
    startedHowKo: 'FATF 40개 권고 → 2020 한국 상호평가(특정금융정보법).',
    stages: [
      {
        kind: 'soft_law',
        year: 'FATF 40',
        title: 'FATF 40 Recommendations',
        titleKo: 'FATF 40개 권고',
        summary: 'Global AML/CFT standards.',
        summaryKo: '글로벌 AML/CFT 기준.',
        where: 'FATF',
        sourceUrl: 'https://www.fatf-gafi.org/',
      },
      {
        kind: 'legislation',
        year: '2020',
        title: 'Korea Specified Financial Information Act / MER',
        titleKo: '특정금융정보법·상호평가',
        summary: 'Domestic AML statute under FATF mutual evaluation.',
        summaryKo: 'FATF 상호평가 아래 국내 AML법.',
        where: 'KoFIU / FSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'fsb-climate-risk-1': {
    purpose:
      'Embed climate-related financial risks in supervision via FSB roadmap, FSS guidelines and climate stress testing.',
    purposeKo:
      'FSB 로드맵·금감원 지침·기후 스트레스테스트로 기후 관련 금융위험을 감독에 심으려는 목적.',
    startedWhere: 'FSB Climate Roadmap (2021)',
    startedWhereKo: 'FSB 기후 로드맵(2021)',
    startedHow:
      'FSB Climate Roadmap 2021 → FSS Climate Risk Guideline 2021 → pilot stress test 2022 → path through 2024.',
    startedHowKo: '2021 FSB 로드맵·금감원 지침 → 2022 파일럿 스트레스 → 2024 경로.',
    stages: [
      {
        kind: 'recommendation',
        year: '2021',
        title: 'FSB climate roadmap + FSS guideline',
        titleKo: 'FSB 기후 로드맵·금감원 지침',
        summary: 'International roadmap and domestic supervisory guideline.',
        summaryKo: '국제 로드맵과 국내 감독 지침.',
        where: 'FSB / FSS',
        sourceUrl: 'https://www.fsb.org/',
      },
      {
        kind: 'pilot',
        year: '2022–2024',
        title: 'Korea climate stress testing',
        titleKo: '한국 기후 스트레스테스트',
        summary: 'Pilot then expanded climate stress-test path.',
        summaryKo: '파일럿 후 확대되는 기후 스트레스 경로.',
        where: 'FSS / BOK',
        sourceUrl: 'https://www.fss.or.kr/',
      },
    ],
  },

  'fsb-macroprudential-1': {
    purpose:
      'Tighten macroprudential policy under FSB peer review and IMF FSAP findings so financial stability tools stay current.',
    purposeKo:
      'FSB 동료평가·IMF FSAP 아래 거시건전성 정책을 조여 금융안정 도구를 최신으로 유지하려는 목적.',
    startedWhere: 'FSB macroprudential peer review / IMF FSAP',
    startedWhereKo: 'FSB 거시건전성 동료평가·IMF FSAP',
    startedHow: 'FSB peer review 2017 → IMF FSAP 2020 → macroprudential tightening 2025.',
    startedHowKo: '2017 FSB 동료평가 → 2020 IMF FSAP → 2025 거시건전성 강화.',
    stages: [
      {
        kind: 'recommendation',
        year: '2017–2020',
        title: 'FSB peer review + IMF FSAP',
        titleKo: 'FSB 동료평가·IMF FSAP',
        summary: 'External assessments of Korea’s financial stability framework.',
        summaryKo: '한국 금융안정 틀에 대한 외부 평가.',
        where: 'FSB / IMF',
        sourceUrl: 'https://www.fsb.org/',
      },
      {
        kind: 'enforcement',
        year: '2025',
        title: 'Korea macroprudential tightening',
        titleKo: '한국 거시건전성 강화',
        summary: 'Domestic tightening after peer review / FSAP cycle.',
        summaryKo: '동료평가·FSAP 주기 후 국내 강화.',
        where: 'FSC / BOK',
        sourceUrl: 'https://www.fsc.go.kr/',
      },
    ],
  },

  'iais-icp-1': {
    purpose:
      'Reflect IAIS Insurance Core Principles in the Insurance Business Act so supervisory practice stays ICP-aligned.',
    purposeKo:
      'IAIS 보험핵심원칙을 보험업법에 반영해 감독 실무가 ICP에 맞게 유지되게 하려는 목적.',
    startedWhere: 'IAIS Insurance Core Principles',
    startedWhereKo: 'IAIS 보험핵심원칙(ICP)',
    startedHow: 'IAIS ICPs → Insurance Business Act path → K-ICS 2023.',
    startedHowKo: 'IAIS ICP → 보험업법 → 2023 K-ICS.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ICP',
        title: 'IAIS Insurance Core Principles',
        titleKo: 'IAIS 보험핵심원칙',
        summary: 'Global insurance supervisory principles.',
        summaryKo: '글로벌 보험 감독 원칙.',
        where: 'IAIS',
        sourceUrl: 'https://www.iaisweb.org/',
      },
      {
        kind: 'legislation',
        year: '–2023',
        title: 'Korea Insurance Business Act / K-ICS',
        titleKo: '보험업법·K-ICS',
        summary: 'Domestic statute and new solvency regime.',
        summaryKo: '국내법과 신지급여력제도.',
        where: 'FSS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'iais-insurance-ics-1': {
    purpose:
      'Adopt IAIS ICS / ICP updates into Korea’s Insurance Act and K-ICS so capital rules match the global standard.',
    purposeKo:
      'IAIS ICS·ICP 갱신을 보험업법·K-ICS에 반영해 자본 규칙이 글로벌 기준에 맞게 하려는 목적.',
    startedWhere: 'IAIS ICS / ICP revisions',
    startedWhereKo: 'IAIS ICS·ICP 개정',
    startedHow:
      'ICP 2019 cumulative revisions → K-ICS in force Jan 2023 (Insurance Act Art.123 / Decree Art.65) → IAIS ICS adopted Dec 2024.',
    startedHowKo: '2019 ICP 누적 개정 → 2023.1 K-ICS(보험업법 제123조·시행령 제65조) → 2024.12 ICS 채택.',
    stages: [
      {
        kind: 'soft_law',
        year: '2019–2024',
        title: 'IAIS ICP / ICS adoption',
        titleKo: 'IAIS ICP·ICS 채택',
        summary: 'Core principles and Insurance Capital Standard.',
        summaryKo: '핵심원칙과 보험자본기준.',
        where: 'IAIS',
        sourceUrl: 'https://www.iaisweb.org/activities-topics/standard-setting/insurance-capital-standard/',
      },
      {
        kind: 'enforcement',
        year: '2023–',
        title: 'Korea K-ICS under Insurance Act',
        titleKo: '보험업법 아래 K-ICS',
        summary: 'Domestic solvency regime tied to Insurance Act provisions.',
        summaryKo: '보험업법 조항에 묶인 국내 지급여력.',
        where: 'FSS',
        sourceUrl: 'https://www.fss.or.kr/',
      },
    ],
  },

  'icrp-radiation-3': {
    purpose:
      'Keep radiological protection under the ICRP system (Pub 103 / Pub 146) inside the Nuclear Safety Act.',
    purposeKo:
      'ICRP 체계(Pub 103·146) 아래 방사선방호를 원자력안전법에 유지하려는 목적.',
    startedWhere: 'ICRP Publication 103 (2007) / Pub 146',
    startedWhereKo: 'ICRP Publication 103(2007)·Pub 146',
    startedHow: 'ICRP Pub 103 2007 → Pub 146 reflected in Nuclear Safety Act path 2023.',
    startedHowKo: '2007 Pub 103 → 2023 Pub 146 원자력안전법 반영.',
    stages: [
      {
        kind: 'recommendation',
        year: '2007–2023',
        title: 'ICRP radiological protection system',
        titleKo: 'ICRP 방사선방호 체계',
        summary: 'Scientific system of dose limits and protection principles.',
        summaryKo: '선량한도·방호 원칙의 과학 체계.',
        where: 'ICRP',
        sourceUrl: 'https://www.icrp.org/',
      },
      {
        kind: 'legislation',
        year: '2023',
        title: 'Korea Nuclear Safety Act alignment',
        titleKo: '원자력안전법 정합',
        summary: 'Domestic nuclear-safety statute reflecting ICRP updates.',
        summaryKo: 'ICRP 갱신을 반영한 국내 원자력안전법.',
        where: 'NSSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'iea-hydrogen-economy-3': {
    purpose:
      'Scale a hydrogen economy under IEA hydrogen roadmap framing via Korea’s Hydrogen Economy Act.',
    purposeKo:
      'IEA 수소 로드맵 틀에서 수소경제를 확대하고 수소경제법으로 고정하려는 목적.',
    startedWhere: 'IEA hydrogen report / roadmap (2019)',
    startedWhereKo: 'IEA 수소 보고서·로드맵(2019)',
    startedHow:
      'IEA hydrogen report 2019 → Korea hydrogen roadmap 2019 → Hydrogen Economy Act Feb 2020 → in force Feb 2021.',
    startedHowKo: '2019 IEA·한국 로드맵 → 2020.2 수소경제법 → 2021.2 시행.',
    stages: [
      {
        kind: 'recommendation',
        year: '2019',
        title: 'IEA + Korea hydrogen roadmaps',
        titleKo: 'IEA·한국 수소 로드맵',
        summary: 'International and domestic hydrogen strategy documents.',
        summaryKo: '국제·국내 수소 전략 문서.',
        where: 'IEA / MOTIE',
        sourceUrl: 'https://www.iea.org/topics/hydrogen',
      },
      {
        kind: 'legislation',
        year: '2020–2021',
        title: 'Korea Hydrogen Economy Act',
        titleKo: '수소경제 육성법',
        summary: 'Dedicated statute promoting hydrogen industry.',
        summaryKo: '수소 산업 육성 전담법.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imdrf-medical-device-1': {
    purpose:
      'Adopt IMDRF classification and harmonisation into the Medical Devices Act, including UDI and cybersecurity guidance.',
    purposeKo:
      'IMDRF 분류·조화를 의료기기법에 채택하고 UDI·사이버보안 지침까지 반영하려는 목적.',
    startedWhere: 'IMDRF medical-device harmonisation',
    startedWhereKo: 'IMDRF 의료기기 조화',
    startedHow: 'IMDRF harmonisation → UDI 2022 → cybersecurity guideline 2023 (Medical Devices Act).',
    startedHowKo: 'IMDRF 조화 → 2022 UDI → 2023 사이버보안 지침(의료기기법).',
    stages: [
      {
        kind: 'soft_law',
        year: 'IMDRF',
        title: 'IMDRF classification / harmonisation',
        titleKo: 'IMDRF 분류·조화',
        summary: 'International medical-device regulatory forum guidance.',
        summaryKo: '국제 의료기기 규제 포럼 지침.',
        where: 'IMDRF',
        sourceUrl: 'https://www.imdrf.org/',
      },
      {
        kind: 'legislation',
        year: '2022–2023',
        title: 'Korea Medical Devices Act path',
        titleKo: '의료기기법 경로',
        summary: 'UDI and cybersecurity updates in domestic device law.',
        summaryKo: '국내 의료기기법의 UDI·사이버보안 갱신.',
        where: 'MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imdrf-udi-2': {
    purpose:
      'Identify medical devices uniquely across the supply chain under IMDRF UDI guidance, fully enforced in Korea by 2024.',
    purposeKo:
      'IMDRF UDI 지침 아래 공급망 전 구간에서 의료기기를 고유 식별하고 2024까지 전면 시행하려는 목적.',
    startedWhere: 'IMDRF UDI Guidance (2013)',
    startedWhereKo: 'IMDRF UDI 지침(2013)',
    startedHow: 'IMDRF UDI Guidance 2013 → Korea UDI introduction 2019 → full enforcement 2024.',
    startedHowKo: '2013 IMDRF UDI → 2019 한국 도입 → 2024 전면 시행.',
    stages: [
      {
        kind: 'soft_law',
        year: '2013',
        title: 'IMDRF UDI Guidance',
        titleKo: 'IMDRF UDI 지침',
        summary: 'International unique device identification framework.',
        summaryKo: '국제 의료기기 고유식별 틀.',
        where: 'IMDRF',
        sourceUrl: 'https://www.imdrf.org/',
      },
      {
        kind: 'enforcement',
        year: '2019–2024',
        title: 'Korea UDI programme',
        titleKo: '한국 UDI 제도',
        summary: 'Introduction then full domestic enforcement.',
        summaryKo: '도입 후 국내 전면 시행.',
        where: 'MFDS',
        sourceUrl: 'https://www.mfds.go.kr/',
      },
    ],
  },

  'iosco-crypto-2': {
    purpose:
      'Protect crypto-asset users under IOSCO recommendations via Korea’s Virtual Asset User Protection Act.',
    purposeKo:
      'IOSCO 권고 아래 가상자산 이용자를 보호하고 가상자산이용자보호법으로 이행하려는 목적.',
    startedWhere: 'IOSCO Crypto Asset Recommendations (2023.11)',
    startedWhereKo: 'IOSCO 암호자산 권고(2023.11)',
    startedHow:
      'Virtual Asset User Protection Act Jul 2023 → IOSCO crypto recommendations Nov 2023 → Act in force Jul 2024.',
    startedHowKo: '2023.7 가상자산법 → 2023.11 IOSCO 권고 → 2024.7 시행.',
    stages: [
      {
        kind: 'recommendation',
        year: '2023',
        title: 'IOSCO crypto-asset recommendations',
        titleKo: 'IOSCO 암호자산 권고',
        summary: 'Securities-regulator recommendations for crypto markets.',
        summaryKo: '암호자산 시장에 대한 증권규제 권고.',
        where: 'IOSCO',
        sourceUrl: 'https://www.iosco.org/',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea Virtual Asset User Protection Act',
        titleKo: '가상자산이용자보호법',
        summary: 'Dedicated domestic user-protection statute.',
        summaryKo: '국내 이용자보호 전담법.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'iosco-securities-1': {
    purpose:
      'Regulate capital markets under IOSCO Objectives and Principles, including short-selling controls and market infrastructure digitisation.',
    purposeKo:
      'IOSCO 목적·원칙 아래 자본시장을 규율하고 공매도 통제·시장 인프라 전산화를 포함하려는 목적.',
    startedWhere: 'IOSCO Objectives and Principles of Securities Regulation',
    startedWhereKo: 'IOSCO 증권규제 목적·원칙',
    startedHow: 'IOSCO Principles → Capital Markets Act path → KR short-selling ban / digitisation 2024.',
    startedHowKo: 'IOSCO 원칙 → 자본시장법 → 2024 공매도 금지·전산화.',
    stages: [
      {
        kind: 'soft_law',
        year: 'IOSCO',
        title: 'IOSCO securities principles',
        titleKo: 'IOSCO 증권 원칙',
        summary: 'Global objectives and principles for securities regulators.',
        summaryKo: '증권규제기관의 글로벌 목적·원칙.',
        where: 'IOSCO',
        sourceUrl: 'https://www.iosco.org/',
      },
      {
        kind: 'enforcement',
        year: '2024',
        title: 'Korea Capital Markets Act / short-selling path',
        titleKo: '자본시장법·공매도 경로',
        summary: 'Domestic short-selling ban and market digitisation steps.',
        summaryKo: '국내 공매도 금지와 시장 전산화 조치.',
        where: 'FSC / FSS',
        sourceUrl: 'https://www.fsc.go.kr/',
      },
    ],
  },

  'ipcc-ar6-energy-1': {
    purpose:
      'Update urban-gas and energy-system rules under IPCC AR6 transition evidence via the Urban Gas Business Act.',
    purposeKo:
      'IPCC AR6 전환 증거 아래 도시가스·에너지시스템 규칙을 도시가스사업법으로 갱신하려는 목적.',
    startedWhere: 'IPCC AR6 Synthesis (2023)',
    startedWhereKo: 'IPCC AR6 종합보고서(2023)',
    startedHow: 'IPCC AR6 Synthesis 2023 → Korean Urban Gas Act amended 2024.',
    startedHowKo: '2023 IPCC AR6 → 2024 도시가스사업법 개정.',
    stages: [
      {
        kind: 'recommendation',
        year: '2023',
        title: 'IPCC AR6 energy-systems transition',
        titleKo: 'IPCC AR6 에너지시스템 전환',
        summary: 'Scientific assessment of energy-system mitigation pathways.',
        summaryKo: '에너지시스템 완화 경로의 과학 평가.',
        where: 'IPCC',
        sourceUrl: 'https://www.ipcc.ch/',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea Urban Gas Business Act amendment',
        titleKo: '도시가스사업법 개정',
        summary: 'Domestic urban-gas statute updated in AR6 era.',
        summaryKo: 'AR6 시대의 국내 도시가스법 개정.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'itu-ai-governance-1': {
    purpose:
      'Feed ITU AI-for-Good / SG20 standardisation into Korea’s Intelligent Informatization Framework Act and Global Digital Compact path.',
    purposeKo:
      'ITU AI for Good·SG20 표준화를 지능정보화기본법과 글로벌 디지털 컴팩트 경로에 넣으려는 목적.',
    startedWhere: 'ITU AI for Good / SG20',
    startedWhereKo: 'ITU AI for Good·SG20',
    startedHow:
      'ITU AI for Good / SG20 → PP-22 re-election 2023 → Global Digital Compact 2024 → Intelligent Informatization Framework Act path.',
    startedHowKo: 'ITU AI for Good → 2023 PP-22 → 2024 GDC → 지능정보화기본법.',
    stages: [
      {
        kind: 'soft_law',
        year: 'ITU / 2024',
        title: 'ITU AI standardisation + Global Digital Compact',
        titleKo: 'ITU AI 표준화·글로벌 디지털 컴팩트',
        summary: 'ITU AI workstreams and UN digital compact.',
        summaryKo: 'ITU AI 작업반과 UN 디지털 컴팩트.',
        where: 'ITU / UN',
        sourceUrl: 'https://aiforgood.itu.int/',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea Intelligent Informatization Framework Act',
        titleKo: '지능정보화기본법',
        summary: 'Domestic intelligent-informatization statute path.',
        summaryKo: '국내 지능정보화 기본법 경로.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'minamata-mercury-products-1': {
    purpose:
      'Phase down mercury-added products under the Minamata Convention via Korea’s Environmental Health Act path.',
    purposeKo:
      '미나마타협약 아래 수은첨가제품을 단계적으로 줄이고 환경보건법 경로로 이행하려는 목적.',
    startedWhere: 'Minamata Convention (2013; in force 2017)',
    startedWhereKo: '미나마타협약(2013; 2017 발효)',
    startedHow:
      'Korea Environmental Health Act 2008 → Minamata adopted 2013 / in force 2017 → product controls path.',
    startedHowKo: '2008 환경보건법 → 2013/2017 미나마타 → 제품 통제 경로.',
    stages: [
      {
        kind: 'legislation',
        year: '2008–',
        title: 'Korea Environmental Health Act',
        titleKo: '환경보건법',
        summary: 'Domestic environmental-health statute predating/alongside Minamata.',
        summaryKo: '미나마타 전후 국내 환경보건법.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: '2013–2017',
        title: 'Minamata Convention',
        titleKo: '미나마타협약',
        summary: 'Global mercury control including mercury-added products.',
        summaryKo: '수은첨가제품 포함 글로벌 수은 통제.',
        where: 'Minamata Convention',
        sourceUrl: 'https://minamataconvention.org/',
      },
    ],
  },

  'mtcr-dual-use-2': {
    purpose:
      'Control missile-relevant dual-use exports under MTCR via continuous Foreign Trade Act / strategic-goods notice upgrades.',
    purposeKo:
      'MTCR 아래 미사일 관련 이중용도 수출을 통제하고 대외무역법·전략물자고시를 지속 강화하려는 목적.',
    startedWhere: 'Missile Technology Control Regime (1987)',
    startedWhereKo: '미사일기술통제체제(MTCR, 1987)',
    startedHow:
      'MTCR founded 1987 → Korea MTCR accession 2001 → Foreign Trade Act strategic-goods controls continuously strengthened.',
    startedHowKo: '1987 MTCR → 2001 한국 가입 → 대외무역법 전략물자 통제 지속 강화.',
    stages: [
      {
        kind: 'soft_law',
        year: '1987–2001',
        title: 'MTCR + Korea accession',
        titleKo: 'MTCR·한국 가입',
        summary: 'Export-control regime for missile technology; Korea joins 2001.',
        summaryKo: '미사일기술 수출통제 체제; 2001 한국 가입.',
        where: 'MTCR',
        sourceUrl: 'https://mtcr.info/',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'Korea strategic trade controls',
        titleKo: '한국 전략물자 수출통제',
        summary: 'Foreign Trade Act and strategic-goods notices.',
        summaryKo: '대외무역법·전략물자고시.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'oecd-digital-gov-data-3': {
    purpose:
      'Make government data-driven under the OECD Digital Government Recommendation via the Data-Based Administration Act and digital-platform government.',
    purposeKo:
      'OECD 디지털정부 권고 아래 데이터기반행정법과 디지털플랫폼정부로 행정을 데이터 기반으로 만들려는 목적.',
    startedWhere: 'OECD Digital Government Recommendation (2014)',
    startedWhereKo: 'OECD 디지털정부 권고(2014)',
    startedHow:
      'OECD digital government recommendation 2014 → Data-Based Administration Act Jun 2020 → digital-platform government 2023.',
    startedHowKo: '2014 OECD 권고 → 2020.6 데이터기반행정법 → 2023 디지털플랫폼정부.',
    stages: [
      {
        kind: 'recommendation',
        year: '2014',
        title: 'OECD Digital Government Recommendation',
        titleKo: 'OECD 디지털정부 권고',
        summary: 'Principles for digital and data-driven government.',
        summaryKo: '디지털·데이터 기반 정부 원칙.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/digital-government.html',
      },
      {
        kind: 'legislation',
        year: '2020–2023',
        title: 'Korea Data-Based Administration Act + platform gov',
        titleKo: '데이터기반행정법·플랫폼정부',
        summary: 'Domestic data-administration statute and platform-government agenda.',
        summaryKo: '국내 데이터행정법과 플랫폼정부 의제.',
        where: 'MOI',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'opcw-cwc-export-control-2': {
    purpose:
      'Control chemical dual-use exports under CWC / Australia Group via Foreign Trade Act and strategic-goods notices.',
    purposeKo:
      'CWC·호주그룹 아래 화학 이중용도 수출을 대외무역법·전략물자고시로 통제하려는 목적.',
    startedWhere: 'CWC (1997) / Australia Group',
    startedWhereKo: 'CWC(1997)·호주그룹',
    startedHow:
      'Australia Group accession 1996 → CWC in force 1997 → Foreign Trade Act / strategic-goods notices continuously revised.',
    startedHowKo: '1996 호주그룹 → 1997 CWC 발효 → 대외무역법·전략물자고시 지속 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1996–1997',
        title: 'Australia Group + CWC',
        titleKo: '호주그룹·CWC',
        summary: 'Chemical export-control regimes.',
        summaryKo: '화학 수출통제 체제.',
        where: 'OPCW / AG',
        sourceUrl: 'https://www.opcw.org/',
      },
      {
        kind: 'enforcement',
        year: 'ongoing',
        title: 'Korea strategic export controls',
        titleKo: '한국 전략수출통제',
        summary: 'Foreign Trade Act and strategic-goods notice updates.',
        summaryKo: '대외무역법·전략물자고시 갱신.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'opcw-cwc-national-authority-2': {
    purpose:
      'Designate a CWC National Authority and host OPCW inspections so chemical-weapons prohibition is operational, not paper-only.',
    purposeKo:
      'CWC 국가이행기관을 지정하고 OPCW 사찰을 수용해 화학무기 금지가 문서만이 아니게 하려는 목적.',
    startedWhere: 'CWC entry into force / Korea accession (1997.4)',
    startedWhereKo: 'CWC 발효·한국 가입(1997.4)',
    startedHow:
      'CWC in force and Korea accession Apr 1997 → MFA National Authority → 20+ OPCW inspections by 2023.',
    startedHowKo: '1997.4 CWC·가입 → 외교부 국가이행기관 → 2023년까지 OPCW 사찰 20회+.',
    stages: [
      {
        kind: 'soft_law',
        year: '1997',
        title: 'CWC + Korea accession',
        titleKo: 'CWC·한국 가입',
        summary: 'Chemical Weapons Convention in force; Korea joins.',
        summaryKo: '화학무기금지협약 발효; 한국 가입.',
        where: 'OPCW',
        sourceUrl: 'https://www.opcw.org/',
      },
      {
        kind: 'enforcement',
        year: '1997–2023',
        title: 'Korea National Authority + OPCW inspections',
        titleKo: '국가이행기관·OPCW 사찰',
        summary: 'Designated authority and repeated verification visits.',
        summaryKo: '지정 기관과 반복 검증 방문.',
        where: 'MOFA',
        sourceUrl: 'https://www.mofa.go.kr/',
      },
    ],
  },

  'opcw-national-authority-1': {
    purpose:
      'Establish the CWC National Authority in the Chemical Weapons Prohibition Act so domestic implementation has a clear institutional owner.',
    purposeKo:
      '화학무기금지법에 CWC 국가이행기관을 두어 국내 이행의 제도적 주체를 명확히 하려는 목적.',
    startedWhere: 'CWC entry into force (1997)',
    startedWhereKo: 'CWC 발효(1997)',
    startedHow: 'CWC entry into force 1997 → Chemical Weapons Prohibition Act National Authority.',
    startedHowKo: '1997 CWC 발효 → 화학무기금지법 국가이행기관.',
    stages: [
      {
        kind: 'soft_law',
        year: '1997',
        title: 'CWC in force',
        titleKo: 'CWC 발효',
        summary: 'Requires each State Party to designate a National Authority.',
        summaryKo: '각 당사국에 국가이행기관 지정 요구.',
        where: 'OPCW',
        sourceUrl: 'https://www.opcw.org/',
      },
      {
        kind: 'legislation',
        year: 'post-1997',
        title: 'Korea Chemical Weapons Prohibition Act',
        titleKo: '화학무기금지법',
        summary: 'Domestic statute establishing the National Authority.',
        summaryKo: '국가이행기관을 두는 국내법.',
        where: 'Korea',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'saicm-chemicals-1': {
    purpose:
      'Manage chemicals soundly across the life cycle under SAICM / Global Framework on Chemicals via Korea’s biocides and consumer-chemical product laws.',
    purposeKo:
      'SAICM·화학물질 글로벌 프레임워크 아래 전주기 화학물질 관리를 살생물제·생활화학제품법으로 이행하려는 목적.',
    startedWhere: 'SAICM (2006) / GFC at ICCM5 (2023)',
    startedWhereKo: 'SAICM(2006)·ICCM5 GFC(2023)',
    startedHow:
      'SAICM 2006 → Korea Biocides Act 2019 → GFC adopted ICCM5 2023 → Korea path 2024.',
    startedHowKo: '2006 SAICM → 2019 살생물제법 → 2023 GFC → 2024 한국 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '2006–2023',
        title: 'SAICM → Global Framework on Chemicals',
        titleKo: 'SAICM→화학물질 글로벌 프레임워크',
        summary: 'Voluntary global chemicals-management frameworks.',
        summaryKo: '자발적 글로벌 화학물질 관리 틀.',
        where: 'SAICM / UNEP',
        sourceUrl: 'https://www.unep.org/topics/chemicals-and-pollution-action/chemicals-management/saicm',
      },
      {
        kind: 'legislation',
        year: '2019–2024',
        title: 'Korea biocides / consumer chemicals path',
        titleKo: '한국 살생물제·생활화학제품 경로',
        summary: 'Domestic biocides act and follow-on consumer-chemical rules.',
        summaryKo: '국내 살생물제법과 후속 생활화학제품 규칙.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'un-digital-compact-3': {
    purpose:
      'Lock digital rights and AI governance under the UN Global Digital Compact path — Digital Bill of Rights then AI Framework Act.',
    purposeKo:
      'UN 글로벌 디지털 컴팩트 경로로 디지털 권리·AI 거버넌스를 고정 — 디지털 권리장전 후 인공지능기본법.',
    startedWhere: 'UN digital cooperation roadmap (2020) / Global Digital Compact (2024.9)',
    startedWhereKo: 'UN 디지털 협력 로드맵(2020)·글로벌 디지털 컴팩트(2024.9)',
    startedHow:
      'UN digital roadmap 2020 → Korea Digital Bill of Rights Sep 2023 → Global Digital Compact Sep 2024 → AI Framework Act Dec 2024.',
    startedHowKo: '2020 UN 로드맵 → 2023.9 디지털 권리장전 → 2024.9 GDC → 2024.12 AI기본법.',
    stages: [
      {
        kind: 'recommendation',
        year: '2020–2024',
        title: 'UN digital cooperation → Global Digital Compact',
        titleKo: 'UN 디지털 협력→글로벌 디지털 컴팩트',
        summary: 'UN digital governance agenda culminating in the Compact.',
        summaryKo: '컴팩트로 이어지는 UN 디지털 거버넌스 의제.',
        where: 'UN',
        sourceUrl: 'https://www.un.org/global-digital-compact',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea Digital Bill of Rights + AI Framework Act',
        titleKo: '디지털 권리장전·인공지능기본법',
        summary: 'Domestic digital-rights declaration then AI statute.',
        summaryKo: '국내 디지털 권리 선언 후 AI법.',
        where: 'MSIT / PIPC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'un-sdg-ksdg-1': {
    purpose:
      'Localise the 2030 Agenda into K-SDGs and overhaul the Sustainable Development Basic Act so SDGs are a domestic planning frame.',
    purposeKo:
      '2030 의제를 K-SDGs로 현지화하고 지속가능발전 기본법을 개편해 SDGs를 국내 계획 틀로 두려는 목적.',
    startedWhere: 'UN 2030 Agenda / SDGs (2015)',
    startedWhereKo: 'UN 2030 의제·SDGs(2015)',
    startedHow: 'UN SDGs 2015 → K-SDGs 2018 → Sustainable Development Basic Act overhaul 2022.',
    startedHowKo: '2015 UN SDGs → 2018 K-SDGs → 2022 지속가능발전 기본법 개편.',
    stages: [
      {
        kind: 'recommendation',
        year: '2015–2018',
        title: 'UN SDGs → K-SDGs',
        titleKo: 'UN SDGs→K-SDGs',
        summary: 'Global goals localised into Korean SDG targets.',
        summaryKo: '글로벌 목표의 한국형 SDG 목표화.',
        where: 'UN / Korea',
        sourceUrl: 'https://sdgs.un.org/',
      },
      {
        kind: 'legislation',
        year: '2022',
        title: 'Korea Sustainable Development Basic Act overhaul',
        titleKo: '지속가능발전 기본법 개편',
        summary: 'Domestic basic act updated for the SDG era.',
        summaryKo: 'SDG 시대에 맞춘 국내 기본법 개편.',
        where: 'ME / Office for Government Policy Coordination',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'uncitral-ecommerce-2': {
    purpose:
      'Recognise electronic documents and signatures under UNCITRAL e-commerce models, later expanded by the Digital Trade Promotion Act.',
    purposeKo:
      'UNCITRAL 전자상거래 모델 아래 전자문서·서명을 인정하고 이후 디지털무역촉진법으로 확대하려는 목적.',
    startedWhere: 'UNCITRAL Model Law on Electronic Commerce (1996)',
    startedWhereKo: 'UNCITRAL 전자상거래 모델법(1996)',
    startedHow:
      'UNCITRAL Model Law 1996 → Korea Electronic Documents / Digital Signature Acts 1999 → Digital Trade Promotion Act 2020.',
    startedHowKo: '1996 UNCITRAL → 1999 전자문서법·전자서명법 → 2020 디지털무역촉진법.',
    stages: [
      {
        kind: 'soft_law',
        year: '1996',
        title: 'UNCITRAL e-commerce model law',
        titleKo: 'UNCITRAL 전자상거래 모델법',
        summary: 'Model recognition of electronic documents and contracts.',
        summaryKo: '전자문서·계약의 모델 인정.',
        where: 'UNCITRAL',
        sourceUrl: 'https://uncitral.un.org/',
      },
      {
        kind: 'legislation',
        year: '1999–2020',
        title: 'Korea e-document / e-signature / digital-trade acts',
        titleKo: '전자문서·전자서명·디지털무역법',
        summary: 'Domestic e-commerce statutes then digital-trade promotion.',
        summaryKo: '국내 전자상거래법 후 디지털무역 촉진.',
        where: 'MOJ / MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unclos-continental-shelf-1': {
    purpose:
      'Define continental-shelf rights under UNCLOS Art.76 and pursue CLCS submission through domestic ocean-law instruments.',
    purposeKo:
      'UNCLOS 제76조 아래 대륙붕 권리를 정하고 국내 해양법으로 CLCS 신청을 추진하려는 목적.',
    startedWhere: 'UNCLOS Article 76',
    startedWhereKo: 'UNCLOS 제76조',
    startedHow: 'UNCLOS Art.76 → Korea CLCS submission 2012 (ocean law path).',
    startedHowKo: 'UNCLOS 제76조 → 2012 한국 CLCS 신청(해양법).',
    stages: [
      {
        kind: 'soft_law',
        year: 'UNCLOS Art.76',
        title: 'UNCLOS continental-shelf definition',
        titleKo: 'UNCLOS 대륙붕 정의',
        summary: 'Legal definition and extended-shelf submission process.',
        summaryKo: '법적 정의와 확장대륙붕 신청 절차.',
        where: 'UNCLOS',
        sourceUrl: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf',
      },
      {
        kind: 'legislation',
        year: '2012',
        title: 'Korea CLCS submission / ocean law',
        titleKo: '한국 CLCS 신청·해양법',
        summary: 'Domestic ocean-law path supporting the 2012 CLCS submission.',
        summaryKo: '2012 CLCS 신청을 뒷받침하는 국내 해양법.',
        where: 'MOFA / MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'undrr-sendai-1': {
    purpose:
      'Reduce disaster risk under the Sendai Framework and MCR2030, including climate amendments to the Disaster Safety Act.',
    purposeKo:
      '센다이 프레임워크·MCR2030 아래 재난위험을 줄이고 재난안전법에 기후 개정을 넣으려는 목적.',
    startedWhere: 'Sendai Framework (2015–2030) / MCR2030',
    startedWhereKo: '센다이 프레임워크(2015–2030)·MCR2030',
    startedHow: 'Sendai 2015–2030 → MCR2030 2022 → Disaster Safety Act climate amend 2023.',
    startedHowKo: '2015–2030 센다이 → 2022 MCR2030 → 2023 재난안전법 기후 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015–2022',
        title: 'Sendai Framework + MCR2030',
        titleKo: '센다이 프레임워크·MCR2030',
        summary: 'Global DRR framework and Making Cities Resilient 2030.',
        summaryKo: '글로벌 재난위험경감 틀과 MCR2030.',
        where: 'UNDRR',
        sourceUrl: 'https://www.undrr.org/implementing-sendai-framework',
      },
      {
        kind: 'legislation',
        year: '2023',
        title: 'Korea Disaster Safety Act climate amendment',
        titleKo: '재난안전법 기후 개정',
        summary: 'Domestic disaster-safety statute updated for climate risk.',
        summaryKo: '기후 위험에 맞춘 국내 재난안전법 개정.',
        where: 'MOIS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'undrr-sendai-2': {
    purpose:
      'Continuously reflect Sendai disaster-risk reduction priorities in the Framework Act on Disaster and Safety Management.',
    purposeKo:
      '센다이 재난위험경감 우선순위를 재난안전관리기본법에 지속적으로 반영하려는 목적.',
    startedWhere: 'UNDRR Sendai Framework (2015)',
    startedWhereKo: 'UNDRR 센다이 프레임워크(2015)',
    startedHow: 'Sendai Framework adopted 2015 → continuous reflection in Disaster Safety Management Framework Act.',
    startedHowKo: '2015 센다이 채택 → 재난안전관리기본법 지속 반영.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015',
        title: 'Sendai Framework for DRR',
        titleKo: '재난위험경감 센다이 프레임워크',
        summary: 'Global priorities for disaster risk reduction.',
        summaryKo: '재난위험경감의 글로벌 우선순위.',
        where: 'UNDRR',
        sourceUrl: 'https://www.undrr.org/implementing-sendai-framework',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea Disaster Safety Management Framework Act',
        titleKo: '재난안전관리기본법',
        summary: 'Domestic framework act continuously updated for Sendai.',
        summaryKo: '센다이에 맞춰 지속 갱신되는 국내 기본법.',
        where: 'MOIS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unece-wp29-1': {
    purpose:
      'Adopt UNECE WP.29 vehicle safety regulations — including automated driving systems — into the Motor Vehicle Management Act.',
    purposeKo:
      'UNECE WP.29 자동차 안전기준(자율주행 포함)을 자동차관리법에 채택하려는 목적.',
    startedWhere: 'UNECE WP.29 1958/1998 Agreements',
    startedWhereKo: 'UNECE WP.29 1958/1998 협정',
    startedHow:
      'WP.29 agreements → Korea GRVA chair 2023 → UN R157 ADS in Motor Vehicle Management Act path 2024.',
    startedHowKo: 'WP.29 → 2023 GRVA 의장 → 2024 UN R157 ADS·자동차관리법.',
    stages: [
      {
        kind: 'soft_law',
        year: 'WP.29 / R157',
        title: 'UNECE WP.29 vehicle regulations',
        titleKo: 'UNECE WP.29 자동차 규정',
        summary: 'International type-approval safety regulations including ADS.',
        summaryKo: 'ADS 포함 국제 형식승인 안전기준.',
        where: 'UNECE',
        sourceUrl: 'https://unece.org/transport/vehicle-regulations',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea Motor Vehicle Management Act / ADS',
        titleKo: '자동차관리법·ADS',
        summary: 'Domestic adoption path including UN R157 ADS.',
        summaryKo: 'UN R157 ADS 포함 국내 채택 경로.',
        where: 'MOLIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unece-wp29-2': {
    purpose:
      'Harmonise vehicle safety type-approval under UNECE WP.29 so Korea’s Motor Vehicle Management Act tracks international regulations.',
    purposeKo:
      'UNECE WP.29 아래 차량 안전 형식승인을 조화해 자동차관리법이 국제 규정을 따르게 하려는 목적.',
    startedWhere: 'UNECE 1958 Agreement / WP.29',
    startedWhereKo: 'UNECE 1958 협정·WP.29',
    startedHow: 'UNECE 1958 Agreement → Korea accession → automotive safety standards internationalisation.',
    startedHowKo: '1958 UNECE 협정 → 한국 가입 → 자동차안전기준 국제조화.',
    stages: [
      {
        kind: 'soft_law',
        year: '1958–',
        title: 'UNECE WP.29 vehicle regulations',
        titleKo: 'UNECE WP.29 자동차 규정',
        summary: 'International vehicle type-approval safety regulations.',
        summaryKo: '국제 차량 형식승인 안전기준.',
        where: 'UNECE',
        sourceUrl: 'https://unece.org/transport/vehicle-regulations',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea Motor Vehicle Management Act',
        titleKo: '자동차관리법',
        summary: 'Domestic vehicle safety statute aligned to WP.29.',
        summaryKo: 'WP.29에 맞춘 국내 자동차안전기준법.',
        where: 'MOLIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unep-montevideo-1': {
    purpose:
      'Strengthen environmental rule of law under UNEP Montevideo Programme V, including integrated environmental management and INC-5 hosting.',
    purposeKo:
      'UNEP 몬테비데오 프로그램 V 아래 환경법치를 강화하고 통합환경관리·INC-5 개최를 포함하려는 목적.',
    startedWhere: 'UNEP Montevideo Programme V',
    startedWhereKo: 'UNEP 몬테비데오 프로그램 V',
    startedHow:
      'Montevideo Programme V → Integrated Environmental Management Act 2023 → INC-5 Busan 2024.',
    startedHowKo: '몬테비데오 V → 2023 통합환경관리법 → 2024 INC-5 부산.',
    stages: [
      {
        kind: 'soft_law',
        year: 'Montevideo V',
        title: 'UNEP Montevideo Programme V',
        titleKo: 'UNEP 몬테비데오 프로그램 V',
        summary: 'UNEP programme for environmental law development and implementation.',
        summaryKo: '환경법 발전·이행을 위한 UNEP 프로그램.',
        where: 'UNEP',
        sourceUrl: 'https://www.unep.org/',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea integrated environmental management + INC-5',
        titleKo: '통합환경관리·INC-5',
        summary: 'Domestic integrated management statute and plastics INC hosting.',
        summaryKo: '국내 통합관리법과 플라스틱 INC 개최.',
        where: 'ME',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unesco-ai-ethics-1': {
    purpose:
      'Ground AI governance in UNESCO’s AI Ethics Recommendation before Korea’s AI Basic Act hardens duties.',
    purposeKo:
      '인공지능기본법이 의무를 굳히기 전에 UNESCO AI 윤리 권고에 AI 거버넌스를 근거하려는 목적.',
    startedWhere: 'UNESCO Recommendation on the Ethics of AI (2021)',
    startedWhereKo: 'UNESCO AI 윤리 권고(2021)',
    startedHow: 'UNESCO recommendation 2021 → Korea AI Act path 2024–2025.',
    startedHowKo: '2021 UNESCO 권고 → 2024–2025 한국 AI법.',
    stages: [
      {
        kind: 'recommendation',
        year: '2021',
        title: 'UNESCO AI Ethics Recommendation',
        titleKo: 'UNESCO AI 윤리 권고',
        summary: 'Global soft-law ethics frame for AI.',
        summaryKo: 'AI에 대한 글로벌 연성법 윤리 틀.',
        where: 'UNESCO',
        sourceUrl: 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics',
      },
      {
        kind: 'legislation',
        year: '2024–2025',
        title: 'Korea AI Basic Act path',
        titleKo: '인공지능기본법 경로',
        summary: 'Domestic AI statute following the ethics recommendation.',
        summaryKo: '윤리 권고 이후의 국내 AI법.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unesco-heritage-1': {
    purpose:
      'Protect tangible and intangible heritage under UNESCO conventions via Korea Heritage Service reorganisation and Cultural Heritage Act updates.',
    purposeKo:
      'UNESCO 협약 아래 유형·무형유산을 보호하고 국가유산청 개편·문화유산법 개정으로 이행하려는 목적.',
    startedWhere: 'UNESCO cultural / intangible heritage conventions',
    startedWhereKo: 'UNESCO 문화·무형유산 협약',
    startedHow:
      'Special Act 2020 → Korea Heritage Service reorganisation 2024 → Cultural Heritage Act amendment 2025.',
    startedHowKo: '2020 특별법 → 2024 국가유산청 개편 → 2025 문화유산법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: 'UNESCO',
        title: 'UNESCO heritage conventions',
        titleKo: 'UNESCO 유산 협약',
        summary: 'World Heritage and Intangible Cultural Heritage frameworks.',
        summaryKo: '세계유산·무형문화유산 틀.',
        where: 'UNESCO',
        sourceUrl: 'https://www.unesco.org/en/heritage',
      },
      {
        kind: 'legislation',
        year: '2020–2025',
        title: 'Korea heritage institutions + Cultural Heritage Act',
        titleKo: '한국 유산 기관·문화유산법',
        summary: 'Special act, KHS reorganisation, statute amendment.',
        summaryKo: '특별법·국가유산청 개편·법 개정.',
        where: 'KHS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unfccc-climate-finance-1': {
    purpose:
      'Channel climate finance through the GCF/Standing Committee architecture — with Songdo HQ — into Korea’s environmental finance path.',
    purposeKo:
      '송도 본부의 GCF·상임위원회 구조로 기후재정을 흘려 한국 환경재정 경로에 넣으려는 목적.',
    startedWhere: 'GCF (2010) / Paris Art.9 / COP29 NCQG',
    startedWhereKo: 'GCF(2010)·파리 제9조·COP29 NCQG',
    startedHow:
      'GCF established 2010 → HQ Songdo 2013 → Paris Art.9 2015 → COP29 NCQG 2024.',
    startedHowKo: '2010 GCF → 2013 송도 본부 → 2015 파리 제9조 → 2024 COP29 NCQG.',
    stages: [
      {
        kind: 'soft_law',
        year: '2010–2024',
        title: 'GCF + Paris climate finance + NCQG',
        titleKo: 'GCF·파리 기후재정·NCQG',
        summary: 'Multilateral climate finance institutions and new collective goal.',
        summaryKo: '다자 기후재정 기구와 신규 공동목표.',
        where: 'UNFCCC / GCF',
        sourceUrl: 'https://www.greenclimate.fund/',
      },
      {
        kind: 'pilot',
        year: '2013–',
        title: 'GCF HQ Songdo + Korea finance path',
        titleKo: 'GCF 송도 본부·한국 재정 경로',
        summary: 'Korea hosts GCF HQ and links domestic environmental finance.',
        summaryKo: '한국이 GCF 본부를 두고 국내 환경재정과 연결.',
        where: 'ME / MOSF',
        sourceUrl: 'https://www.me.go.kr/',
      },
    ],
  },

  'unfccc-energy-1': {
    purpose:
      'Align fossil-fuel transition signals from Paris/COP28 GST with Korea’s Petroleum Business Act updates.',
    purposeKo:
      '파리·COP28 GST의 화석연료 전환 신호를 석유사업법 개정에 맞추려는 목적.',
    startedWhere: 'Paris Agreement / COP28 GST fossil-fuel transition',
    startedWhereKo: '파리협정·COP28 GST 화석연료 전환',
    startedHow:
      'Paris 2015 → COP28 GST fossil-fuel transition 2023 → Korean Petroleum Act amended 2024.',
    startedHowKo: '2015 파리 → 2023 COP28 GST → 2024 석유사업법 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '2015–2023',
        title: 'Paris + COP28 energy transition signal',
        titleKo: '파리·COP28 에너지 전환 신호',
        summary: 'Global stocktake language on transitioning away from fossil fuels.',
        summaryKo: '화석연료 전환에 관한 GST 언어.',
        where: 'UNFCCC',
        sourceUrl: 'https://unfccc.int/',
      },
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea Petroleum Business Act amendment',
        titleKo: '석유사업법 개정',
        summary: 'Domestic petroleum statute updated in the GST era.',
        summaryKo: 'GST 시대의 국내 석유사업법 개정.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'unhcr-resettlement-2': {
    purpose:
      'Resettle refugees under UNHCR’s global resettlement programme via Korea’s pilot and expanded quota.',
    purposeKo:
      'UNHCR 글로벌 재정착 프로그램 아래 한국 파일럿과 확대 쿼터로 난민을 재정착시키려는 목적.',
    startedWhere: 'UNHCR global resettlement programme',
    startedWhereKo: 'UNHCR 글로벌 재정착 프로그램',
    startedHow: 'UNHCR resettlement → Korea pilot 2015 → quota expanded to 100 in 2024.',
    startedHowKo: 'UNHCR 재정착 → 2015 한국 파일럿 → 2024 쿼터 100명.',
    stages: [
      {
        kind: 'soft_law',
        year: 'UNHCR',
        title: 'UNHCR resettlement programme',
        titleKo: 'UNHCR 재정착 프로그램',
        summary: 'Third-country resettlement as a durable solution.',
        summaryKo: '영구적 해결로서의 제3국 재정착.',
        where: 'UNHCR',
        sourceUrl: 'https://www.unhcr.org/resettlement',
      },
      {
        kind: 'pilot',
        year: '2015–2024',
        title: 'Korea resettlement pilot + quota',
        titleKo: '한국 재정착 파일럿·쿼터',
        summary: 'Pilot then expanded annual resettlement quota.',
        summaryKo: '파일럿 후 연간 재정착 쿼터 확대.',
        where: 'MOJ',
        sourceUrl: 'https://www.moj.go.kr/',
      },
    ],
  },

  'wb-financial-inclusion-1': {
    purpose:
      'Expand financial access under World Bank UFA2020 framing via consumer protection, MyData and inclusion tools.',
    purposeKo:
      '세계은행 UFA2020 틀에서 금융소비자보호·마이데이터·포용 도구로 금융접근을 확대하려는 목적.',
    startedWhere: 'World Bank Universal Financial Access 2020',
    startedWhereKo: '세계은행 보편적 금융접근(UFA2020)',
    startedHow:
      'UFA2020 2013 → Financial Consumer Protection Act 2021 → MyData 2022 → inclusion path ongoing.',
    startedHowKo: '2013 UFA2020 → 2021 금융소비자보호법 → 2022 마이데이터 → 포용 경로.',
    stages: [
      {
        kind: 'recommendation',
        year: '2013',
        title: 'World Bank UFA2020',
        titleKo: '세계은행 UFA2020',
        summary: 'Universal financial access initiative.',
        summaryKo: '보편적 금융접근 이니셔티브.',
        where: 'World Bank',
        sourceUrl: 'https://www.worldbank.org/en/topic/financialinclusion',
      },
      {
        kind: 'legislation',
        year: '2021–2022',
        title: 'Korea FCPA + MyData',
        titleKo: '금융소비자보호법·마이데이터',
        summary: 'Consumer protection statute and open-finance MyData.',
        summaryKo: '소비자보호법과 오픈파이낸스 마이데이터.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wco-data-model-2': {
    purpose:
      'Standardise customs data exchange under the WCO Data Model so UNI-PASS remains a full electronic single window.',
    purposeKo:
      'WCO 데이터모델 아래 관세 데이터 교환을 표준화해 UNI-PASS가 전자 단일창구로 유지되게 하려는 목적.',
    startedWhere: 'WCO Data Model v1 (2002) → v4 (2024)',
    startedWhereKo: 'WCO 데이터모델 v1(2002)→v4(2024)',
    startedHow: 'WCO Data Model v1 2002 → UNI-PASS 100% e-clearance 2005 → Data Model v4 2024.',
    startedHowKo: '2002 WCO DM v1 → 2005 UNI-PASS 100% → 2024 DM v4.',
    stages: [
      {
        kind: 'soft_law',
        year: '2002–2024',
        title: 'WCO Data Model',
        titleKo: 'WCO 데이터모델',
        summary: 'International customs data standard (v1 through v4).',
        summaryKo: '국제 관세 데이터 표준(v1~v4).',
        where: 'WCO',
        sourceUrl: 'https://www.wcoomd.org/',
      },
      {
        kind: 'capability',
        year: '2005–',
        title: 'Korea UNI-PASS single window',
        titleKo: '한국 UNI-PASS 단일창구',
        summary: 'Full electronic customs clearance system.',
        summaryKo: '전면 전자통관 시스템.',
        where: 'KCS',
        sourceUrl: 'https://www.customs.go.kr/',
      },
    ],
  },

  'who-diabetes-1': {
    purpose:
      'Scale chronic disease management under the WHO Global Diabetes Compact using Korea’s HTN/DM registry and national plans.',
    purposeKo:
      'WHO 글로벌 당뇨 컴팩트 아래 고혈압·당뇨 등록과 국가계획으로 만성질환 관리를 확대하려는 목적.',
    startedWhere: 'WHO Global Diabetes Compact (2021)',
    startedWhereKo: 'WHO 글로벌 당뇨 컴팩트(2021)',
    startedHow:
      'Korea HTN/DM Registry 2007 → WHO Diabetes Compact 2021 → National Chronic Disease Management 2024.',
    startedHowKo: '2007 고혈압·당뇨 등록 → 2021 WHO 컴팩트 → 2024 국가 만성질환 관리.',
    stages: [
      {
        kind: 'pilot',
        year: '2007–',
        title: 'Korea HTN/DM registry',
        titleKo: '한국 고혈압·당뇨 등록',
        summary: 'Domestic disease registry preceding WHO Compact.',
        summaryKo: 'WHO 컴팩트 이전의 국내 질환 등록.',
        where: 'MOHW / KDCA',
        sourceUrl: 'https://www.mohw.go.kr/',
      },
      {
        kind: 'recommendation',
        year: '2021–2024',
        title: 'WHO Diabetes Compact + national chronic plan',
        titleKo: 'WHO 당뇨 컴팩트·국가 만성계획',
        summary: 'Global compact feeding national chronic-disease management.',
        summaryKo: '국가 만성질환 관리에 반영되는 글로벌 컴팩트.',
        where: 'WHO / MOHW',
        sourceUrl: 'https://www.who.int/initiatives/the-who-global-diabetes-compact',
      },
    ],
  },

  'who-digital-health-1': {
    purpose:
      'Digitise health information under WHO’s Global Strategy on Digital Health via Korea’s data standardisation and exchange plans.',
    purposeKo:
      'WHO 디지털헬스 글로벌 전략 아래 한국 데이터 표준화·교환 계획으로 보건정보를 디지털화하려는 목적.',
    startedWhere: 'WHO Global Strategy on Digital Health (2020)',
    startedWhereKo: 'WHO 디지털헬스 글로벌 전략(2020)',
    startedHow:
      'WHO Digital Health Strategy 2020 → Korea Health Data Standardization Plan 2021 → Data path 2023.',
    startedHowKo: '2020 WHO 전략 → 2021 보건의료 데이터 표준화 → 2023 데이터 경로.',
    stages: [
      {
        kind: 'recommendation',
        year: '2020',
        title: 'WHO Global Strategy on Digital Health',
        titleKo: 'WHO 디지털헬스 글로벌 전략',
        summary: 'Global strategy for digital health systems.',
        summaryKo: '디지털 보건체계 글로벌 전략.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/publications/i/item/9789240020924',
      },
      {
        kind: 'recommendation',
        year: '2021–2023',
        title: 'Korea health data standardisation path',
        titleKo: '한국 보건데이터 표준화 경로',
        summary: 'Domestic health-data standardisation and exchange plans.',
        summaryKo: '국내 보건데이터 표준화·교환 계획.',
        where: 'MOHW',
        sourceUrl: 'https://www.mohw.go.kr/',
      },
    ],
  },

  'who-pandemic-agreement-3': {
    purpose:
      'Harden pandemic preparedness law while WHO negotiates a pandemic agreement — Infectious Disease Prevention Act overhaul and K-방역 2.0.',
    purposeKo:
      'WHO 팬데믹 협약 협상과 병행해 감염병예방법을 전면 개정하고 K-방역 2.0으로 대비를 강화하려는 목적.',
    startedWhere: 'WHO pandemic agreement negotiations (2022–)',
    startedWhereKo: 'WHO 팬데믹 협약 협상(2022–)',
    startedHow:
      'WHO pandemic agreement talks begin 2022 → Infectious Disease Prevention Act full revision 2023–2024 → K-방역 2.0 2024.',
    startedHowKo: '2022 WHO 협상 → 2023–2024 감염병예방법 전면개정 → 2024 K-방역 2.0.',
    stages: [
      {
        kind: 'soft_law',
        year: '2022–',
        title: 'WHO pandemic agreement negotiations',
        titleKo: 'WHO 팬데믹 협약 협상',
        summary: 'Intergovernmental negotiation of a pandemic instrument.',
        summaryKo: '팬데믹 문서의 정부간 협상.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea Infectious Disease Prevention Act + K-방역 2.0',
        titleKo: '감염병예방법·K-방역 2.0',
        summary: 'Domestic statute overhaul and second-generation pandemic policy.',
        summaryKo: '국내법 전면개정과 2세대 팬데믹 정책.',
        where: 'MOHW / KDCA',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wto-antidumping-2': {
    purpose:
      'Apply anti-dumping duties under the WTO Anti-Dumping Agreement through continuous Customs Act revisions and active investigations.',
    purposeKo:
      'WTO 반덤핑협정 아래 관세법 지속 개정과 활발한 조사로 덤핑방지관세를 적용하려는 목적.',
    startedWhere: 'WTO Anti-Dumping Agreement (1994)',
    startedWhereKo: 'WTO 반덤핑협정(1994)',
    startedHow:
      'WTO ADA 1994 → WTO launch 1995 → Customs Act anti-dumping clauses continuously revised → 200+ investigations by 2024.',
    startedHowKo: '1994 ADA → 1995 WTO → 관세법 덤핑방지 조항 지속 개정 → 2024까지 200건+.',
    stages: [
      {
        kind: 'soft_law',
        year: '1994–1995',
        title: 'WTO Anti-Dumping Agreement',
        titleKo: 'WTO 반덤핑협정',
        summary: 'Multilateral rules for anti-dumping investigations and duties.',
        summaryKo: '반덤핑 조사·관세의 다자 규칙.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/adp_e/adp_e.htm',
      },
      {
        kind: 'enforcement',
        year: 'ongoing–2024',
        title: 'Korea anti-dumping system',
        titleKo: '한국 덤핑방지관세 제도',
        summary: 'Customs Act path and 200+ investigations by 2024.',
        summaryKo: '관세법 경로와 2024까지 200건+ 조사.',
        where: 'KTC / KCS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wto-gpa-2': {
    purpose:
      'Open government procurement under the WTO GPA and run it through KONEPS under continuous National Contracts Act updates.',
    purposeKo:
      'WTO GPA 아래 정부조달을 개방하고 국가계약법 지속 개정과 나라장터(KONEPS)로 운영하려는 목적.',
    startedWhere: 'WTO Government Procurement Agreement',
    startedWhereKo: 'WTO 정부조달협정(GPA)',
    startedHow: 'Korea GPA accession 1994 → KONEPS launch 2002 → National Contracts Act continuously revised.',
    startedHowKo: '1994 GPA 가입 → 2002 나라장터 → 국가계약법 지속 개정.',
    stages: [
      {
        kind: 'soft_law',
        year: '1994',
        title: 'WTO GPA + Korea accession',
        titleKo: 'WTO GPA·한국 가입',
        summary: 'Plurilateral rules opening covered government procurement.',
        summaryKo: '적용 대상 정부조달을 개방하는 복수국간 규칙.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/gproc_e/gp_gpa_e.htm',
      },
      {
        kind: 'capability',
        year: '2002–',
        title: 'KONEPS + National Contracts Act',
        titleKo: '나라장터·국가계약법',
        summary: 'Electronic procurement portal and domestic contracts statute.',
        summaryKo: '전자조달 포털과 국내 계약법.',
        where: 'PPS',
        sourceUrl: 'https://www.pps.go.kr/',
      },
    ],
  },

  'wto-sps-1': {
    purpose:
      'Apply science-based sanitary measures under the WTO SPS Agreement via the Food Sanitation Act, including Fukushima-response measures.',
    purposeKo:
      'WTO SPS 협정 아래 식품위생법으로 과학 기반 위생조치를 적용하고 후쿠시마 대응을 포함하려는 목적.',
    startedWhere: 'WTO SPS Agreement',
    startedWhereKo: 'WTO SPS 협정',
    startedHow: 'WTO SPS Agreement → Food Sanitation Act path → Fukushima response 2023.',
    startedHowKo: 'WTO SPS → 식품위생법 → 2023 후쿠시마 대응.',
    stages: [
      {
        kind: 'soft_law',
        year: 'WTO SPS',
        title: 'WTO SPS Agreement',
        titleKo: 'WTO SPS 협정',
        summary: 'Science-based sanitary and phytosanitary measures.',
        summaryKo: '과학 기반 위생·식물위생 조치.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/sps_e/sps_e.htm',
      },
      {
        kind: 'legislation',
        year: '–2023',
        title: 'Korea Food Sanitation Act / Fukushima response',
        titleKo: '식품위생법·후쿠시마 대응',
        summary: 'Domestic SPS implementation including 2023 Fukushima-related measures.',
        summaryKo: '2023 후쿠시마 관련 조치 포함 국내 SPS 이행.',
        where: 'MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wto-tbt-1': {
    purpose:
      'Prevent unnecessary technical barriers under the WTO TBT Agreement via the Framework Act on National Standards, including CBAM-related STC work.',
    purposeKo:
      'WTO TBT 협정 아래 국가표준기본법으로 불필요한 기술장벽을 막고 CBAM 관련 STC 작업을 포함하려는 목적.',
    startedWhere: 'WTO TBT Agreement',
    startedWhereKo: 'WTO TBT 협정',
    startedHow: 'WTO TBT Agreement → Framework Act on National Standards → CBAM STC 2024.',
    startedHowKo: 'WTO TBT → 국가표준기본법 → 2024 CBAM STC.',
    stages: [
      {
        kind: 'soft_law',
        year: 'WTO TBT',
        title: 'WTO TBT Agreement',
        titleKo: 'WTO TBT 협정',
        summary: 'Rules on technical regulations and standards.',
        summaryKo: '기술규정·표준에 관한 규칙.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/tbt_e/tbt_e.htm',
      },
      {
        kind: 'legislation',
        year: '–2024',
        title: 'Korea National Standards Act / CBAM STC',
        titleKo: '국가표준기본법·CBAM STC',
        summary: 'Domestic standards framework and CBAM-related standardisation.',
        summaryKo: '국내 표준 틀과 CBAM 관련 표준화.',
        where: 'MOTIE / KATS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'arms-trade-treaty-1': {
    purpose:
      'Regulate conventional arms transfers under the Arms Trade Treaty through Korea’s Foreign Trade Act strategic-items controls.',
    purposeKo:
      '무기거래조약 아래 재래식 무기 이전을 규제하고 대외무역법 전략물자 통제로 이행하려는 목적.',
    startedWhere: 'UN Arms Trade Treaty (2013)',
    startedWhereKo: 'UN 무기거래조약(2013)',
    startedHow:
      'ATT adopted/opened 2013 → Korea ratification 28 Nov 2016 → entry into force for Korea 2017.',
    startedHowKo: '2013 ATT → 2016.11.28 한국 비준 → 2017 한국 발효.',
    stages: [
      {
        kind: 'soft_law',
        year: '2013–2017',
        title: 'Arms Trade Treaty + Korea ratification',
        titleKo: '무기거래조약·한국 비준',
        summary: 'Global conventional-arms transfer controls; Korea joins.',
        summaryKo: '재래식 무기 이전 통제; 한국 가입.',
        where: 'UN',
        sourceUrl: 'https://www.thearmstradetreaty.org/',
      },
      {
        kind: 'legislation',
        year: 'ongoing',
        title: 'Korea Foreign Trade Act strategic items',
        titleKo: '대외무역법 전략물자',
        summary: 'Domestic strategic-items export controls implementing ATT.',
        summaryKo: 'ATT를 이행하는 국내 전략물자 수출통제.',
        where: 'MOTIE',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'hague-apostille-1': {
    purpose:
      'Abolish legalisation for foreign public documents via the Hague Apostille Convention and Korea’s authentication path.',
    purposeKo:
      '헤이그 아포스티유 협약으로 외국 공문서 영사확인을 폐지하고 한국 인증 경로로 대체하려는 목적.',
    startedWhere: 'Hague Apostille Convention (1961; EIF 1965)',
    startedWhereKo: '헤이그 아포스티유 협약(1961; 1965 발효)',
    startedHow:
      'Convention 1961/1965 → Korea accession 2006 / EIF 2007 → Private International Law path 2020.',
    startedHowKo: '1961/1965 협약 → 2006 가입·2007 발효 → 2020 국제사법 경로.',
    stages: [
      {
        kind: 'soft_law',
        year: '1961–2007',
        title: 'Hague Apostille Convention + Korea accession',
        titleKo: '아포스티유 협약·한국 가입',
        summary: 'Simplified authentication of public documents abroad.',
        summaryKo: '해외 공문서 인증 간소화.',
        where: 'HCCH',
        sourceUrl: 'https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille',
      },
      {
        kind: 'legislation',
        year: '2006–2020',
        title: 'Korea document authentication path',
        titleKo: '한국 문서 인증 경로',
        summary: 'Domestic accession and follow-on private-international-law updates.',
        summaryKo: '국내 가입과 후속 국제사법 갱신.',
        where: 'MOFA / MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'imo-ballast-1': {
    purpose:
      'Control ballast-water invasive species under the BWM Convention via a dedicated Korean Ballast Water Management Act.',
    purposeKo:
      'BWM 협약 아래 평형수 침입종을 통제하고 국내 평형수관리 전담법으로 이행하려는 목적.',
    startedWhere: 'IMO Ballast Water Management Convention (2004; EIF 2017)',
    startedWhereKo: 'IMO 평형수관리협약(2004; 2017 발효)',
    startedHow: 'BWM Convention 2004 → Korean enactment 2007 (convention EIF 2017).',
    startedHowKo: '2004 BWM → 2007 한국 제정(협약 2017 발효).',
    stages: [
      {
        kind: 'soft_law',
        year: '2004–2017',
        title: 'IMO BWM Convention',
        titleKo: 'IMO 평형수관리협약',
        summary: 'Global ballast-water treatment and management rules.',
        summaryKo: '글로벌 평형수 처리·관리 규칙.',
        where: 'IMO',
        sourceUrl: 'https://www.imo.org/en/OurWork/Environment/Pages/BallastWaterManagement.aspx',
      },
      {
        kind: 'legislation',
        year: '2007',
        title: 'Korea Ballast Water Management Act',
        titleKo: '선박평형수 관리법',
        summary: 'Dedicated domestic ballast-water statute.',
        summaryKo: '국내 평형수 전담법.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'itu-digital-inclusion-2': {
    purpose:
      'Close the digital divide under ITU Connect 2030 framing via Korea’s Information Gap Elimination Act and Intelligent Informatization Framework Act.',
    purposeKo:
      'ITU Connect 2030 틀에서 정보격차해소법·지능정보화기본법으로 디지털 격차를 줄이려는 목적.',
    startedWhere: 'ITU Connect 2030 / digital inclusion agenda',
    startedWhereKo: 'ITU Connect 2030·디지털 포용 의제',
    startedHow:
      'Information Gap Elimination Act 2001 → Intelligent Informatization Framework Act 2020 → ITU Connect 2030 → 99.9% penetration 2024.',
    startedHowKo: '2001 정보격차해소법 → 2020 지능정보화기본법 → ITU Connect 2030 → 2024 보급률 99.9%.',
    stages: [
      {
        kind: 'legislation',
        year: '2001–2020',
        title: 'Korea digital-divide / intelligent-informatization acts',
        titleKo: '정보격차·지능정보화법',
        summary: 'Domestic statutes targeting digital inclusion.',
        summaryKo: '디지털 포용을 겨냥한 국내법.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'recommendation',
        year: 'Connect 2030–2024',
        title: 'ITU Connect 2030 + penetration outcome',
        titleKo: 'ITU Connect 2030·보급 성과',
        summary: 'ITU inclusion agenda; Korea reports ~99.9% penetration by 2024.',
        summaryKo: 'ITU 포용 의제; 2024 보급률 약 99.9%.',
        where: 'ITU',
        sourceUrl: 'https://www.itu.int/',
      },
    ],
  },

  'mifid-fcpa-1': {
    purpose:
      'Protect financial consumers under MiFID II / IOSCO-style conduct rules via Korea’s Financial Consumer Protection Act.',
    purposeKo:
      'MiFID II·IOSCO식 행위규칙 아래 금융소비자를 보호하고 금융소비자보호법으로 이행하려는 목적.',
    startedWhere: 'EU MiFID II (2014) / IOSCO conduct principles',
    startedWhereKo: 'EU MiFID II(2014)·IOSCO 행위원칙',
    startedHow: 'EU MiFID II adoption 2014 → Korean FCPA enactment 2021.',
    startedHowKo: '2014 EU MiFID II → 2021 한국 금융소비자보호법.',
    stages: [
      {
        kind: 'legislation',
        year: '2014',
        title: 'EU MiFID II',
        titleKo: 'EU MiFID II',
        summary: 'EU markets-in-financial-instruments conduct and investor protection.',
        summaryKo: 'EU 금융상품시장 행위·투자자 보호.',
        where: 'EU',
        sourceUrl: 'https://finance.ec.europa.eu/regulation-and-supervision/financial-services-legislation_en',
      },
      {
        kind: 'legislation',
        year: '2021',
        title: 'Korea Financial Consumer Protection Act',
        titleKo: '금융소비자보호법',
        summary: 'Dedicated domestic financial-consumer statute.',
        summaryKo: '국내 금융소비자 전담법.',
        where: 'FSC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'mtcr-space-1': {
    purpose:
      'Ease space-launch and satellite cooperation constraints under MTCR / US export easing while updating space-development law and standing up KASA.',
    purposeKo:
      'MTCR·미국 수출완화 아래 우주발사·위성 협력 제약을 완화하고 우주개발법 개정·우주항공청 출범으로 이행하려는 목적.',
    startedWhere: 'MTCR membership / US satellite export easing',
    startedWhereKo: 'MTCR 가입·미국 위성수출 완화',
    startedHow:
      'MTCR membership 2018 → US easing 2023 → Space Development Promotion Act amendment 2023 → KASA 2024.',
    startedHowKo: '2018 MTCR → 2023 미국 완화·우주개발진흥법 개정 → 2024 우주항공청.',
    stages: [
      {
        kind: 'soft_law',
        year: '2018–2023',
        title: 'MTCR + US satellite export easing',
        titleKo: 'MTCR·미국 위성수출 완화',
        summary: 'Missile-tech controls and bilateral easing for space cooperation.',
        summaryKo: '미사일기술 통제와 우주협력 양자 완화.',
        where: 'MTCR / US',
        sourceUrl: 'https://mtcr.info/',
      },
      {
        kind: 'legislation',
        year: '2023–2024',
        title: 'Korea space act amendment + KASA',
        titleKo: '우주법 개정·우주항공청',
        summary: 'Space Development Promotion Act update and KASA establishment.',
        summaryKo: '우주개발진흥법 개정과 우주항공청 설립.',
        where: 'MSIT / KASA',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'nato-cyber-1': {
    purpose:
      'Deepen cyber-defence partnership with NATO (CCDCOE, ITPP) and stand up Korea Cyber Command capabilities.',
    purposeKo:
      'NATO(CCDCOE·ITPP)와 사이버방어 파트너십을 깊게 하고 한국 사이버사령부 역량을 세우려는 목적.',
    startedWhere: 'NATO CCDCOE / ITPP cyber partnership',
    startedWhereKo: 'NATO CCDCOE·ITPP 사이버 파트너십',
    startedHow: 'CCDCOE 2022 → ITPP 2023 → Cyber Command 2023 → ongoing.',
    startedHowKo: '2022 CCDCOE → 2023 ITPP·사이버사령부 → 계속.',
    stages: [
      {
        kind: 'soft_law',
        year: '2022–2023',
        title: 'NATO CCDCOE + ITPP',
        titleKo: 'NATO CCDCOE·ITPP',
        summary: 'Cyber defence centre partnership and ITPP track.',
        summaryKo: '사이버방어센터 파트너십과 ITPP 트랙.',
        where: 'NATO',
        sourceUrl: 'https://ccdcoe.org/',
      },
      {
        kind: 'pilot',
        year: '2023–',
        title: 'Korea Cyber Command path',
        titleKo: '한국 사이버사령부 경로',
        summary: 'Domestic cyber-command capability build-out.',
        summaryKo: '국내 사이버사령부 역량 구축.',
        where: 'MND',
        sourceUrl: 'https://www.mnd.go.kr/',
      },
    ],
  },

  'oecd-crs-aeoi-1': {
    purpose:
      'Automatically exchange financial-account tax information under OECD CRS/MCAA via the International Tax Adjustment Act.',
    purposeKo:
      'OECD CRS·MCAA 아래 금융계좌 과세정보를 자동교환하고 국제조세조정법으로 이행하려는 목적.',
    startedWhere: 'OECD CRS / MCAA (Korea signed 29 Oct 2014; first exchange Sept 2017)',
    startedWhereKo: 'OECD CRS·MCAA(2014.10.29 서명; 2017.9 첫 교환)',
    startedHow:
      'CRS/MCAA 2014–2017 → full revision of International Tax Adjustment Act 2020 (§36 path).',
    startedHowKo: '2014–2017 CRS/MCAA → 2020 국제조세조정법 전부개정(§36).',
    stages: [
      {
        kind: 'soft_law',
        year: '2014–2017',
        title: 'OECD CRS / MCAA',
        titleKo: 'OECD CRS·MCAA',
        summary: 'Common Reporting Standard and multilateral competent-authority agreement.',
        summaryKo: '공통보고기준과 다자 권한당국 협정.',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/sub-issues/automatic-exchange-of-information.html',
      },
      {
        kind: 'legislation',
        year: '2020',
        title: 'Korea International Tax Adjustment Act',
        titleKo: '국제조세조정법',
        summary: 'Domestic AEOI statute path including §36.',
        summaryKo: '§36 포함 국내 자동정보교환법.',
        where: 'NTS / MOEF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'pillar-one-1': {
    purpose:
      'Reallocate taxing rights over large digitalised MNEs under OECD Pillar One and prepare Korea’s adaptation.',
    purposeKo:
      'OECD 필라1 아래 대형 디지털 MNE에 대한 과세권을 재배분하고 한국 적응을 준비하려는 목적.',
    startedWhere: 'OECD/G20 Pillar One framework (2021)',
    startedWhereKo: 'OECD/G20 필라1 프레임워크(2021)',
    startedHow: 'Pillar One framework 2021 → Korea adaptation path 2025+.',
    startedHowKo: '2021 필라1 프레임워크 → 2025+ 한국 적응.',
    stages: [
      {
        kind: 'soft_law',
        year: '2021',
        title: 'OECD Pillar One framework',
        titleKo: 'OECD 필라1 프레임워크',
        summary: 'Amount A/B reallocation of taxing rights for large MNEs.',
        summaryKo: '대형 MNE 과세권 재배분(Amount A/B).',
        where: 'OECD',
        sourceUrl: 'https://www.oecd.org/en/topics/sub-issues/reallocation-of-taxing-rights-to-market-jurisdictions.html',
      },
      {
        kind: 'recommendation',
        year: '2025+',
        title: 'Korea Pillar One adaptation path',
        titleKo: '한국 필라1 적응 경로',
        summary: 'Domestic tax-policy adaptation tracking Pillar One.',
        summaryKo: '필라1을 따르는 국내 조세정책 적응.',
        where: 'MOEF / NTS',
        sourceUrl: 'https://www.moef.go.kr/',
      },
    ],
  },

  'space-kasa-1': {
    purpose:
      'Centralise civil space governance in KASA and update the Space Development Promotion Act for a national space agency era.',
    purposeKo:
      '민간 우주 거버넌스를 우주항공청에 모으고 국가 우주기관 시대에 맞게 우주개발진흥법을 개정하려는 목적.',
    startedWhere: 'UN space treaties discourse / national space-agency model',
    startedWhereKo: 'UN 우주조약 담론·국가 우주기관 모델',
    startedHow: 'KASA Act 2024 → Space Development Act amendment 2024 → ongoing.',
    startedHowKo: '2024 우주항공청법 → 2024 우주개발진흥법 개정 → 계속.',
    stages: [
      {
        kind: 'legislation',
        year: '2024',
        title: 'Korea KASA Act + Space Development Act amendment',
        titleKo: '우주항공청법·우주개발진흥법 개정',
        summary: 'Agency establishment statute and promotion-act update.',
        summaryKo: '기관 설립법과 진흥법 개정.',
        where: 'MSIT / KASA',
        sourceUrl: 'https://www.law.go.kr/',
      },
      {
        kind: 'soft_law',
        year: 'UN space',
        title: 'UN space governance frame',
        titleKo: 'UN 우주 거버넌스 틀',
        summary: 'International space-law discourse informing national agencies.',
        summaryKo: '국가 기관에 영향을 주는 국제 우주법 담론.',
        where: 'UNOOSA',
        sourceUrl: 'https://www.unoosa.org/',
      },
    ],
  },

  'uncac-anti-corruption-1': {
    purpose:
      'Prevent public-sector conflicts of interest under UNCAC via Korea’s Conflict of Interest Prevention Act for public officials.',
    purposeKo:
      'UNCAC 아래 공직 이해충돌을 예방하고 공직자이해충돌방지법으로 이행하려는 목적.',
    startedWhere: 'UN Convention against Corruption (2003)',
    startedWhereKo: '유엔부패방지협약(2003)',
    startedHow: 'UNCAC 2003 → Korea ratification 2008 → Conflict of Interest Prevention Act 2021.',
    startedHowKo: '2003 UNCAC → 2008 비준 → 2021 공직자이해충돌방지법.',
    stages: [
      {
        kind: 'soft_law',
        year: '2003–2008',
        title: 'UNCAC + Korea ratification',
        titleKo: 'UNCAC·한국 비준',
        summary: 'Global anti-corruption convention; Korea ratifies 2008.',
        summaryKo: '글로벌 반부패 협약; 2008 한국 비준.',
        where: 'UN',
        sourceUrl: 'https://www.unodc.org/unodc/en/corruption/uncac.html',
      },
      {
        kind: 'legislation',
        year: '2021',
        title: 'Korea Conflict of Interest Prevention Act',
        titleKo: '공직자이해충돌방지법',
        summary: 'Dedicated domestic conflict-of-interest statute.',
        summaryKo: '국내 이해충돌 전담법.',
        where: 'ACRC',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'untoc-palermo-1': {
    purpose:
      'Fight transnational organised crime and trafficking under the Palermo Convention via Korean UNTOC/TIP protocol ratification.',
    purposeKo:
      '팔레르모협약 아래 초국가조직범죄·인신매매를 대응하고 한국 UNTOC·TIP 의정서 비준으로 이행하려는 목적.',
    startedWhere: 'UNTOC Palermo Convention (2000; in force 2003)',
    startedWhereKo: '유엔초국가조직범죄협약(2000; 2003 발효)',
    startedHow: 'Palermo 2000/2003 → Korea ratification of UNTOC + TIP protocols 2015.',
    startedHowKo: '2000/2003 팔레르모 → 2015 한국 UNTOC·TIP 비준.',
    stages: [
      {
        kind: 'soft_law',
        year: '2000–2003',
        title: 'UNTOC Palermo Convention',
        titleKo: 'UNTOC 팔레르모협약',
        summary: 'Framework against transnational organised crime and protocols.',
        summaryKo: '초국가조직범죄 대응 틀과 의정서.',
        where: 'UNODC',
        sourceUrl: 'https://www.unodc.org/unodc/en/organized-crime/intro/UNTOC.html',
      },
      {
        kind: 'legislation',
        year: '2015',
        title: 'Korea UNTOC / TIP ratification path',
        titleKo: '한국 UNTOC·TIP 비준 경로',
        summary: 'Domestic ratification of UNTOC and trafficking protocols.',
        summaryKo: 'UNTOC·인신매매 의정서 국내 비준.',
        where: 'MOJ',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'wto-gpa-1': {
    purpose:
      'Bind government procurement openness under GPA (1994/2012 revised) through the National Contracts Act and KONEPS.',
    purposeKo:
      'GPA(1994·2012 개정) 아래 정부조달 개방을 국가계약법과 나라장터로 구속하려는 목적.',
    startedWhere: 'WTO GPA 1994 / revised GPA 2012',
    startedWhereKo: 'WTO GPA 1994·2012 개정 GPA',
    startedHow:
      'GPA 1994 → National Contracts Act 1995 → GPA EIF 1997 → KONEPS 2002 → revised GPA EIF 2016.',
    startedHowKo: '1994 GPA → 1995 국가계약법 → 1997 GPA 발효 → 2002 나라장터 → 2016 개정 GPA 발효.',
    stages: [
      {
        kind: 'soft_law',
        year: '1994–2016',
        title: 'WTO GPA (original + revised)',
        titleKo: 'WTO GPA(원·개정)',
        summary: 'Plurilateral government-procurement market access rules.',
        summaryKo: '정부조달 시장접근 복수국간 규칙.',
        where: 'WTO',
        sourceUrl: 'https://www.wto.org/english/tratop_e/gproc_e/gp_gpa_e.htm',
      },
      {
        kind: 'legislation',
        year: '1995–2002',
        title: 'Korea National Contracts Act + KONEPS',
        titleKo: '국가계약법·나라장터',
        summary: 'Domestic contracts statute and electronic procurement system.',
        summaryKo: '국내 계약법과 전자조달 시스템.',
        where: 'PPS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'health-alcohol-1': {
    purpose:
      'Warn consumers about alcohol health risks with mandatory labels and pictograms under WHO-aligned harm-reduction policy.',
    purposeKo:
      'WHO 정합 위해감축 정책 아래 의무 라벨·픽토그램으로 주류 건강위험을 경고하려는 목적.',
    startedWhere: 'WHO alcohol harm-reduction / labeling discourse',
    startedWhereKo: 'WHO 주류 위해감축·라벨 담론',
    startedHow: 'Amendment 2025 → enforcement Sep 2026.',
    startedHowKo: '2025 개정 → 2026.9 시행.',
    stages: [
      {
        kind: 'recommendation',
        year: 'WHO',
        title: 'WHO alcohol labeling / harm reduction',
        titleKo: 'WHO 주류 라벨·위해감축',
        summary: 'International harm-reduction framing for alcohol controls.',
        summaryKo: '주류 통제의 국제 위해감축 틀.',
        where: 'WHO',
        sourceUrl: 'https://www.who.int/health-topics/alcohol',
      },
      {
        kind: 'legislation',
        year: '2025–2026',
        title: 'Korea alcohol warning-label rules',
        titleKo: '한국 주류 경고표시 규칙',
        summary: 'Domestic amendment with Sep 2026 enforcement.',
        summaryKo: '2026.9 시행의 국내 개정.',
        where: 'MOHW / MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'who-mental-health-1': {
    purpose:
      'Strengthen mental-health and suicide-prevention law under WHO mental-health frameworks via successive Korean acts.',
    purposeKo:
      'WHO 정신건강 틀 아래 정신건강·자살예방법을 강화하고 연속 국내법으로 이행하려는 목적.',
    startedWhere: 'WHO mental health / suicide prevention framework',
    startedWhereKo: 'WHO 정신건강·자살예방 틀',
    startedHow: 'Innovation plan 2023 → Mental Health Act 2024 → Suicide Prevention Act 2025.',
    startedHowKo: '2023 혁신계획 → 2024 정신건강법 → 2025 자살예방법.',
    stages: [
      {
        kind: 'recommendation',
        year: '2023',
        title: 'WHO / Korea mental-health innovation plan',
        titleKo: 'WHO·한국 정신건강 혁신계획',
        summary: 'Policy planning step before statute updates.',
        summaryKo: '법 개정 전 정책 계획 단계.',
        where: 'WHO / MOHW',
        sourceUrl: 'https://www.who.int/health-topics/mental-health',
      },
      {
        kind: 'legislation',
        year: '2024–2025',
        title: 'Korea Mental Health + Suicide Prevention Acts',
        titleKo: '정신건강·자살예방법',
        summary: 'Successive domestic statutes on mental health and suicide prevention.',
        summaryKo: '정신건강·자살예방 연속 국내법.',
        where: 'MOHW',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'agriculture-gmo-1': {
    purpose:
      'Govern LMOs and genome editing under the Cartagena Protocol via the LMO Act, labeling expansion and editing debates.',
    purposeKo:
      '카르타헤나 의정서 아래 LMO법으로 LMO·유전자가위를 규율하고 표시 확대·가위 논의를 포함하려는 목적.',
    startedWhere: 'Cartagena Protocol on Biosafety (UN/CBD)',
    startedWhereKo: '생물안전 카르타헤나 의정서(UN/CBD)',
    startedHow:
      'LMO Act 2008 → genome-editing debate 2024 → GMO labeling expansion 2025–2026.',
    startedHowKo: '2008 LMO법 → 2024 유전자가위 논의 → 2025–2026 GMO 표시 확대.',
    stages: [
      {
        kind: 'soft_law',
        year: 'Cartagena',
        title: 'Cartagena Protocol on Biosafety',
        titleKo: '생물안전 카르타헤나 의정서',
        summary: 'International biosafety rules for LMOs in trade.',
        summaryKo: '무역 LMO에 대한 국제 생물안전 규칙.',
        where: 'CBD',
        sourceUrl: 'https://bch.cbd.int/protocol',
      },
      {
        kind: 'legislation',
        year: '2008–2026',
        title: 'Korea LMO Act + labeling / editing path',
        titleKo: 'LMO법·표시·가위 경로',
        summary: 'Domestic LMO statute, labeling expansion, genome-editing debate.',
        summaryKo: '국내 LMO법·표시 확대·유전자가위 논의.',
        where: 'ME / MFDS',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'ai-002': {
    purpose:
      'Require transparency and generative-AI labeling so users can tell synthetic content — timed with the AI Framework Act.',
    purposeKo:
      '이용자가 합성 콘텐츠를 구분할 수 있게 투명성·생성형 AI 표시를 요구 — 인공지능기본법 일정과 맞춤.',
    startedWhere: 'EU AI Act transparency / labeling model',
    startedWhereKo: 'EU AI Act 투명성·표시 모델',
    startedHow: 'Promulgation Jan 2025 → enforcement Jan 2026.',
    startedHowKo: '2025.01 공포 → 2026.01 시행.',
    stages: [
      {
        kind: 'legislation',
        year: 'EU AI Act',
        title: 'EU AI transparency / labeling duties',
        titleKo: 'EU AI 투명성·표시 의무',
        summary: 'Risk-based transparency obligations for AI systems.',
        summaryKo: 'AI 시스템의 위험기반 투명성 의무.',
        where: 'EU',
        sourceUrl: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        kind: 'legislation',
        year: '2025–2026',
        title: 'Korea AI transparency / generative labeling',
        titleKo: '한국 AI 투명성·생성형 표시',
        summary: 'Domestic AI Act path for transparency and generative labeling.',
        summaryKo: '투명성·생성형 표시의 국내 AI법 경로.',
        where: 'MSIT',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'bbnj-marine-genetic-1': {
    purpose:
      'Share benefits from marine genetic resources in areas beyond national jurisdiction under BBNJ, signed into Korea’s marine-ecosystem law path.',
    purposeKo:
      'BBNJ 아래 국가관할권 이원 해양유전자원의 이익공유를 추진하고 해양생태계법 경로로 서명·이행하려는 목적.',
    startedWhere: 'BBNJ Agreement (2023.06)',
    startedWhereKo: 'BBNJ 협정(2023.06)',
    startedHow: 'BBNJ adoption Jun 2023 → Korea signature Sep 2023 (Marine Ecosystem Act path).',
    startedHowKo: '2023.06 BBNJ 채택 → 2023.09 한국 서명(해양생태계법).',
    stages: [
      {
        kind: 'soft_law',
        year: '2023',
        title: 'BBNJ Agreement adoption + Korea signature',
        titleKo: 'BBNJ 채택·한국 서명',
        summary: 'High-seas biodiversity agreement including MGRs.',
        summaryKo: '해양유전자원 포함 공해 생물다양성 협정.',
        where: 'BBNJ / UN',
        sourceUrl: 'https://www.un.org/bbnj/',
      },
      {
        kind: 'legislation',
        year: '2023–',
        title: 'Korea Marine Ecosystem Act path',
        titleKo: '해양생태계법 경로',
        summary: 'Domestic marine-ecosystem statute path after signature.',
        summaryKo: '서명 후 국내 해양생태계법 경로.',
        where: 'MOF',
        sourceUrl: 'https://www.law.go.kr/',
      },
    ],
  },

  'bbnj-mpa-2': {
    purpose:
      'Expand marine protected areas under Kunming-Montreal 30x30 and BBNJ area-based management tools.',
    purposeKo:
      '쿤밍-몬트리올 30x30과 BBNJ 지역기반 관리도구 아래 해양보호구역을 확대하려는 목적.',
    startedWhere: 'Kunming-Montreal GBF 30x30 (2022) / BBNJ (2023)',
    startedWhereKo: '쿤밍-몬트리올 GBF 30x30(2022)·BBNJ(2023)',
    startedHow: 'GBF 30x30 2022 → BBNJ 2023 → Korea MPA expansion plan 2023–2030.',
    startedHowKo: '2022 30x30 → 2023 BBNJ → 2023–2030 한국 MPA 확대.',
    stages: [
      {
        kind: 'soft_law',
        year: '2022–2023',
        title: 'GBF 30x30 + BBNJ ABMTs',
        titleKo: 'GBF 30x30·BBNJ 지역관리',
        summary: 'Global 30x30 target and high-seas area-based tools.',
        summaryKo: '글로벌 30x30 목표와 공해 지역기반 도구.',
        where: 'CBD / BBNJ',
        sourceUrl: 'https://www.cbd.int/gbf',
      },
      {
        kind: 'recommendation',
        year: '2023–2030',
        title: 'Korea MPA expansion plan',
        titleKo: '한국 MPA 확대 계획',
        summary: 'Domestic marine protected area expansion through 2030.',
        summaryKo: '2030까지 국내 해양보호구역 확대.',
        where: 'MOF / ME',
        sourceUrl: 'https://www.mof.go.kr/',
      },
    ],
  },
};
