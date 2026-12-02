# Round 3 Verification Report (v2 — iframe fix)
Generated: 2026-06-29 22:29:25
Patterns verified: 40

## Summary

| Verdict | Count |
|---------|-------|
| PASS | 0 |
| REVIEW | 21 |
| FAIL | 19 |

## Methodology Note
Korean law.go.kr sources were fetched using a two-step process: (1) fetch the permalink page to extract lsiSeq, (2) fetch the iframe content page via r.jina.ai. This gives access to the full law text, not just the landing page.

## Detailed Results

### ⚠️ eu-reach-enforcement-decree — REVIEW

- **Global Source**: https://echa.europa.eu/regulations/reach/understanding-reach
- **Global Fetch**: OK (35269 chars)
- **Korean Source**: https://www.law.go.kr/법령/화학물질의등록및평가등에관한법률시행령
- **Korean Fetch**: OK (56497 chars)
- **Reason**: some concept pairs not fully matched
- **Global Content Support**: true (6 terms: REACH, Regulation, registration, chemical, substances, manufactured)
- **Korean Content Support**: true (4 terms: 화학물질의, 시행령, 대통령령, 기준을)
- **Concept Pairs**:
  - ❌ "1 tonne/year registration threshold" ↔ ✅ "연간 1톤 이상 등록의무"
  - ❌ "tiered data requirements (Annexes VII–X)" ↔ ✅ "톤수 구간별 제출자료 요건"
  - ✅ "substances of very high concern (SVHC)" ↔ ❌ "중점관리물질 지정·관리"
  - ✅ "no data, no market principle" ↔ ❌ "등록 없이 제조·수입 금지"

### ⚠️ who-ihr-enforcement-decree — REVIEW

- **Global Source**: https://www.who.int/health-topics/international-health-regulations
- **Global Fetch**: OK (66334 chars)
- **Korean Source**: https://www.law.go.kr/법령/감염병의예방및관리에관한법률시행령
- **Korean Fetch**: OK (101409 chars)
- **Reason**: korean support: Only 3/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (8 terms: WHO, International, Health, Regulations, 2005, require, States, Parties)
- **Korean Content Support**: partial (3 terms: 감염병의, 관리에, 요건을)
- **Concept Pairs**:
  - ❌ "IHR core capacity requirements (Annex 1)" ↔ ❌ "감염병 위기경보 단계별 대응체계"
  - ✅ "surveillance and reporting obligations" ↔ ❌ "역학조사관 자격 및 배치기준"
  - ✅ "points of entry health measures" ↔ ❌ "검역감염병 지정 및 검역조사 방법"
  - ❌ "verification and notification" ↔ ❌ "감염병 발생 신고·보고 체계"

### ⚠️ eu-gdpr-pipa-enforcement-decree — REVIEW

- **Global Source**: https://gdpr.eu/tag/gdpr/
- **Global Fetch**: OK (17754 chars)
- **Korean Source**: https://www.law.go.kr/법령/개인정보보호법시행령
- **Korean Fetch**: OK (195520 chars)
- **Reason**: korean support: Only 3/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (6 terms: General, Data, Protection, Regulation, GDPR, data)
- **Korean Content Support**: partial (3 terms: 정보주체, 권리를, 개인정보)
- **Concept Pairs**:
  - ✅ "right to data portability (Art. 20)" ↔ ✅ "개인정보 이동권 행사절차 및 전송요구 대상"
  - ✅ "right to object to automated decision-making (Art. 22)" ↔ ❌ "자동화된 결정에 대한 거부권·설명요구권"
  - ✅ "data protection impact assessment (Art. 35)" ↔ ✅ "개인정보 영향평가 대상 기준 및 평가절차"
  - ❌ "pseudonymization safeguards" ↔ ✅ "가명정보 처리 특례 및 안전조치 의무"

### ⚠️ cptpp-ecommerce-chapter — REVIEW

- **Global Source**: https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/comprehensive-and-progressive-agreement-for-trans-pacific-partnership-text-and-resources/
- **Global Fetch**: OK (45578 chars)
- **Korean Source**: https://www.law.go.kr/법령/전자문서및전자거래기본법
- **Korean Fetch**: OK (94529 chars)
- **Reason**: korean support: Only 3/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (6 terms: CPTPP, Chapter, Electronic, Commerce, customs, electronic)
- **Korean Content Support**: partial (3 terms: 전자문서, 전자거래, 기본법)
- **Concept Pairs**:
  - ❌ "no customs duties on electronic transmissions (Art. 14.3)" ↔ ❌ "전자적 전송 무관세 원칙 (전자상거래법 개정)"
  - ❌ "e-signature legal framework (Art. 14.5)" ↔ ❌ "전자서명 법적 효력 강화 (전자문서법 개정)"
  - ❌ "restrict data localization (Art. 14.13)" ↔ ❌ "데이터 현지화 규제 완화 검토 (클라우드법 개정)"
  - ✅ "cross-border data flows" ↔ ❌ "개인정보 국외이전 요건 정비 (개인정보보호법 개정)"

### ❌ gdpr-dpia-pipc-guidance — FAIL

- **Global Source**: https://gdpr.eu/data-protection-impact-assessment-template/
- **Global Fetch**: OK (5737 chars)
- **Korean Source**: https://www.law.go.kr/법령/개인정보보호법
- **Korean Fetch**: OK (8477 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (7 terms: GDPR, Article, requires, data, conduct, Data, Protection)
- **Korean Content Support**: false (1 terms: 개인정보)
- **Concept Pairs**:
  - ✅ "DPIA for high-risk processing (Art. 35)" ↔ ❌ "영향평가 의무대상 기준(민감정보 5만건·고유식별정보 100만건 이상)"
  - ❌ "systematic evaluation (WP248 criterion 1)" ↔ ❌ "체계적 프로파일링 대상 포함"
  - ❌ "systematic monitoring (WP248 criterion 3)" ↔ ❌ "CCTV 대규모 설치 대상 포함"
  - ❌ "prior consultation with authority" ↔ ❌ "PIPC 사후검증 및 개선권고 절차"

### ⚠️ unfccc-ndc-enforcement-decree — REVIEW

- **Global Source**: https://unfccc.int/process-and-meetings/the-paris-agreement/nationally-determined-contributions-ndcs
- **Global Fetch**: OK (6178 chars)
- **Korean Source**: https://www.law.go.kr/법령/탄소중립기본법시행령
- **Korean Fetch**: OK (122059 chars)
- **Reason**: some concept pairs not fully matched
- **Global Content Support**: true (8 terms: Paris, Agreement, Article, requires, Party, prepare, communicate, maintain)
- **Korean Content Support**: true (4 terms: 시행령은, 파리협정, NDC, 이행을)
- **Concept Pairs**:
  - ❌ "NDC with progression principle (Art. 4.3)" ↔ ❌ "2030년 40% 감축목표 및 부문별·연도별 목표"
  - ❌ "transparency framework (Art. 13)" ↔ ❌ "온실가스 배출량 산정·보고·검증(MRV) 체계"
  - ❌ "CTU guidance (Decision 4/CMA.1)" ↔ ❌ "기후변화영향평가 대상 및 평가방법"
  - ✅ "successive NDC every 5 years" ↔ ❌ "탄소중립 이행점검단 구성·운영"

### ❌ eu-circular-economy-enforcement-decree — FAIL

- **Global Source**: https://environment.ec.europa.eu/topics/waste-and-recycling/waste-framework-directive_en
- **Global Fetch**: OK (17785 chars)
- **Korean Source**: https://www.law.go.kr/법령/자원순환기본법시행령
- **Korean Fetch**: OK (489 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (7 terms: Waste, Framework, Directive, establishes, five-step, waste, hierarchy)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ✅ "five-step waste hierarchy" ↔ ❌ "순환이용 가능성 평가 및 폐기물 계층구조"
  - ✅ "end-of-waste criteria" ↔ ❌ "순환자원 인정기준(유해성·경제성·환경성)"
  - ✅ "landfill reduction targets" ↔ ❌ "폐기물처분부담금 산정기준 및 부과절차"
  - ✅ "waste management performance" ↔ ❌ "자원순환 성과관리 대상(연간 100톤 이상) 및 방법"

### ⚠️ icao-sarps-enforcement-decree — REVIEW

- **Global Source**: https://www.icao.int/safety/SafetyManagement/Pages/default.aspx
- **Global Fetch**: OK (10947 chars)
- **Korean Source**: https://www.law.go.kr/법령/항공안전법시행령
- **Korean Fetch**: OK (58778 chars)
- **Reason**: korean support: Only 3/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (7 terms: ICAO, Annex, Safety, Management, States, establish, State)
- **Korean Content Support**: partial (3 terms: 항공안전법, 시행령은, 부속서)
- **Concept Pairs**:
  - ✅ "State Safety Programme (SSP)" ↔ ❌ "국가항공안전프로그램 수립·시행 절차"
  - ❌ "SMS four components" ↔ ❌ "SMS 구축·운영 의무 (안전정책·위험관리·보증·증진)"
  - ✅ "safety risk management process" ↔ ❌ "안전위험관리 절차(위험식별·평가·완화)"
  - ✅ "safety performance indicators" ↔ ❌ "안전성과지표(SPI) 설정 및 모니터링"

### ❌ imo-solas-enforcement-decree — FAIL

- **Global Source**: https://www.imo.org/en/OurWork/Security/Pages/SOLAS-XI-2-ISPS-Code.aspx
- **Global Fetch**: OK (17938 chars)
- **Korean Source**: https://www.law.go.kr/법령/해사안전법시행령
- **Korean Fetch**: OK (471 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (6 terms: IMO, SOLAS, XI-2, International, Ship, Port)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ✅ "port facility security assessment and plan" ↔ ❌ "항만시설보안심사 절차 및 보안적합증명서 발급"
  - ❌ "Ship Security Officer (SSO) requirements" ↔ ❌ "선박보안심사관 자격기준 및 교육훈련"
  - ❌ "security levels and measures" ↔ ❌ "보안사고 대응절차 및 보고체계"
  - ❌ "port facility security fee concept" ↔ ❌ "항만시설보안료 산정·부과 기준"

### ❌ iaea-safety-enforcement-decree — FAIL

- **Global Source**: https://www.iaea.org/resources/safety-standards
- **Global Fetch**: OK (25862 chars)
- **Korean Source**: https://www.law.go.kr/법령/원자력안전법시행령
- **Korean Fetch**: OK (192441 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (6 terms: IAEA, General, Safety, Requirements, Part, comprehensive)
- **Korean Content Support**: false (1 terms: 원자력안전법)
- **Concept Pairs**:
  - ❌ "probabilistic safety assessment (PSA)" ↔ ❌ "원자로시설 안전성평가(PSA 포함) 수행주기 및 방법"
  - ❌ "periodic safety review every 10 years" ↔ ❌ "주기적 안전성평가(PSR) 10년 주기 이행"
  - ✅ "severe accident management" ↔ ❌ "중대사고 관리계획 수립기준"
  - ❌ "occupational dose limits" ↔ ❌ "방사선작업종사자 선량한도(연간 50mSv, 5년 100mSv)"

### ⚠️ codex-food-safety-enforcement-decree — REVIEW

- **Global Source**: https://www.fao.org/fao-who-codexalimentarius/codex-texts/codes-of-practice/en/
- **Global Fetch**: OK (107664 chars)
- **Korean Source**: https://www.law.go.kr/법령/식품위생법시행령
- **Korean Fetch**: OK (124302 chars)
- **Reason**: korean support: Only 2/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (8 terms: Codex, Alimentarius, General, Principles, Food, Hygiene, CXC, 1-1969)
- **Korean Content Support**: partial (2 terms: 식품위생법, HACCP)
- **Concept Pairs**:
  - ❌ "HACCP seven principles" ↔ ✅ "HACCP 인증기준 (7원칙 기반)"
  - ❌ "CCP determination (decision tree)" ↔ ❌ "HACCP 의무적용 대상 식품군 및 단계적 확대"
  - ❌ "verification and record-keeping" ↔ ❌ "HACCP 인증유효기간(3년) 및 교육훈련기관 지정"
  - ✅ "food safety assurance" ↔ ✅ "HACCP 적용업소 우대조치(출입·검사 면제)"

### ❌ imo-marpol-enforcement-decree — FAIL

- **Global Source**: https://www.imo.org/en/OurWork/Environment/Pages/Index-of-MEPC-Resolutions-and-Guidelines.aspx
- **Global Fetch**: OK (18490 chars)
- **Korean Source**: https://www.law.go.kr/법령/해양환경관리법시행령
- **Korean Fetch**: OK (156899 chars)
- **Reason**: global content doesn't support claim; no concept pairs matched
- **Global Content Support**: false (1 terms: IMO)
- **Korean Content Support**: partial (3 terms: 해양환경관리법, 에너지효율, 규제를)
- **Concept Pairs**:
  - ❌ "EEDI for new ships" ↔ ❌ "EEDI/EEXI 검사기관 지정요건 및 검사절차"
  - ❌ "CII rating scheme (A–E)" ↔ ❌ "CII 등급 산정방법 및 시정조치계획 제출기한"
  - ❌ "GHG MRV requirements" ↔ ❌ "선박온실가스 배출량 보고·검증(MRV) 체계"
  - ❌ "sulphur content limit 0.5%" ↔ ❌ "선박연료유 황함유량 기준(0.5% 이하, ECA 0.1%)"

### ⚠️ korus-ip-enforcement — REVIEW

- **Global Source**: https://ustr.gov/trade-agreements/free-trade-agreements/korus-fta
- **Global Fetch**: OK (5523 chars)
- **Korean Source**: https://www.law.go.kr/법령/저작권법
- **Korean Fetch**: OK (197482 chars)
- **Reason**: global support: Only 3/8 key terms found; korean support: Only 3/8 key terms found
- **Global Content Support**: partial (3 terms: KORUS, FTA, Korea)
- **Korean Content Support**: partial (3 terms: 이행을, 저작권법, 2011)
- **Concept Pairs**:
  - ❌ "statutory damages (Art. 18.10)" ↔ ❌ "법정손해배상제도 (저작권법 §125의2, 최대 5천만원)"
  - ❌ "camcording criminal penalties (Art. 18.5)" ↔ ❌ "상영중 영화 녹화·복제 금지 및 1년 이하 징역 (§104의6)"
  - ❌ "ex officio customs authority (Art. 18.11)" ↔ ❌ "세관장의 저작권 침해물품 통관보류 권한 (§235의2)"
  - ❌ "satellite signal protection (Art. 18.7)" ↔ ❌ "암호화된 방송신호 무단복호화 금지 (§104의8)"

### ⚠️ korus-labor-chapter — REVIEW

- **Global Source**: https://ustr.gov/issue-areas/labor/bilateral-and-regional-trade-agreements
- **Global Fetch**: OK (9449 chars)
- **Korean Source**: https://www.law.go.kr/법령/노동조합및노동관계조정법
- **Korean Fetch**: OK (79082 chars)
- **Reason**: global support: Only 3/8 key terms found
- **Global Content Support**: partial (3 terms: KORUS, FTA, Chapter)
- **Korean Content Support**: true (5 terms: 한국은, 노동조합, 노동관계조정법, 2011, 교섭창구)
- **Concept Pairs**:
  - ❌ "freedom of association and collective bargaining" ↔ ❌ "복수노조 허용 및 교섭창구 단일화 (노조법 개정)"
  - ❌ "elimination of forced labor" ↔ ❌ "ILO 강제노동 협약 C29·C105 비준 (2021)"
  - ❌ "acceptable conditions of work" ↔ ❌ "주 52시간 상한제 (근로기준법 개정, 2018)"
  - ❌ "enforcement provisions (2018 renegotiation)" ↔ ❌ "공무원 노동기본권 확대 (공무원노조법 개정)"

### ⚠️ eu-korea-fta-tbt — REVIEW

- **Global Source**: https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en
- **Global Fetch**: OK (8758 chars)
- **Korean Source**: https://www.law.go.kr/법령/국가표준기본법
- **Korean Fetch**: OK (49101 chars)
- **Reason**: korean support: Only 3/8 key terms found
- **Global Content Support**: true (7 terms: EU-Korea, FTA, Chapter, Technical, Barriers, Trade, Korea)
- **Korean Content Support**: partial (3 terms: 국가표준기본법, 국제표준, 부합화)
- **Concept Pairs**:
  - ❌ "alignment with international standards (Art. 4.4)" ↔ ❌ "국제표준 부합화 의무 강화 (국가표준기본법 개정)"
  - ❌ "acceptance of EU test reports (MRA)" ↔ ❌ "EU CE-KC 시험성적서 상호인정 (전기용품안전법 개정)"
  - ❌ "UNECE WP.29 vehicle standards" ↔ ❌ "UNECE WP.29 기술기준 수용 (자동차관리법 개정)"
  - ❌ "TBT information exchange mechanism" ↔ ❌ "규제영향평가제도 도입 (행정규제기본법)"

### ⚠️ eu-korea-fta-sps — REVIEW

- **Global Source**: https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en
- **Global Fetch**: OK (8758 chars)
- **Korean Source**: https://www.law.go.kr/법령/수입식품안전관리특별법
- **Korean Fetch**: OK (81758 chars)
- **Reason**: korean support: Only 2/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (5 terms: EU-Korea, FTA, Chapter, Measures, Korea)
- **Korean Content Support**: partial (2 terms: 식품위생법, 식품첨가물)
- **Concept Pairs**:
  - ❌ "SPS measures based on Codex/OIE/IPPC (Art. 5.4)" ↔ ❌ "Codex 기준 우선 적용 (식품위생법 개정)"
  - ❌ "recognition of regionalization (Art. 5.6)" ↔ ❌ "EU 회원국별 병해충 지역화 인정 (식물방역법 개정)"
  - ✅ "risk assessment for SPS measures" ↔ ❌ "현지실사·위해평가 기반 수입식품 차등관리 (수입식품안전법)"
  - ❌ "SPS committee for consultation" ↔ ❌ "OIE 표준 질병청정국 지위 인정 (가축전염병예방법 개정)"

### ❌ rcep-ecommerce-chapter — FAIL

- **Global Source**: https://rcepsec.org/agreement/
- **Global Fetch**: OK (375 chars)
- **Korean Source**: https://www.law.go.kr/법령/전자무역촉진에관한법률
- **Korean Fetch**: OK (39344 chars)
- **Reason**: global content doesn't support claim; korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: false (1 terms: RCEP)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "e-transaction legal framework (Art. 12.5)" ↔ ❌ "온라인플랫폼 중개거래 공정화 (전자상거래법 전부개정)"
  - ❌ "paperless trading (Art. 12.6)" ↔ ❌ "전자무역서류 법적 효력 인정 (전자무역촉진법 개정)"
  - ❌ "personal information protection (Art. 12.8)" ↔ ❌ "ASEAN+3 적정성 평가 체계 구축 (개인정보보호법)"
  - ❌ "no local computing facility requirement (Art. 12.14)" ↔ ❌ "RCEP 회원국 간 전자서명 상호인정 기반 (전자서명법 개정)"

### ❌ depa-digital-economy — FAIL

- **Global Source**: https://www.mti.gov.sg/Trade/Digital-Economy-Agreements/The-Digital-Economy-Partnership-Agreement
- **Global Fetch**: OK (6923 chars)
- **Korean Source**: https://www.law.go.kr/법령/데이터기반행정활성화에관한법률
- **Korean Fetch**: OK (32589 chars)
- **Reason**: korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: true (6 terms: DEPA, Zealand, 2020, establishes, digital, trade)
- **Korean Content Support**: false (1 terms: 공공데이터)
- **Concept Pairs**:
  - ❌ "paperless trading & e-invoicing (Module 2)" ↔ ❌ "전자송장 법적 효력 및 국가 간 전자문서 유통 (전자문서법 개정)"
  - ❌ "data innovation (Module 5/8)" ↔ ❌ "공공데이터 개방·활용 및 데이터 표준화 (데이터기반행정법)"
  - ❌ "AI governance (Module 10)" ↔ ❌ "AI 기본법 제정 (DEPA AI 거버넌스 프레임워크 정합)"
  - ❌ "digital inclusion (Module 11)" ↔ ❌ "취약계층 디지털 접근성 보장 (디지털포용법 제정 추진)"

### ⚠️ korus-environment-chapter — REVIEW

- **Global Source**: https://ustr.gov/issue-areas/environment/bilateral-and-regional-trade-agreements
- **Global Fetch**: OK (8280 chars)
- **Korean Source**: https://www.law.go.kr/법령/환경정책기본법
- **Korean Fetch**: OK (96639 chars)
- **Reason**: korean support: Only 3/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (4 terms: KORUS, FTA, Chapter, enforce)
- **Korean Content Support**: partial (3 terms: 환경정책기본법, 환경영향평가, 대기환경보전법)
- **Concept Pairs**:
  - ❌ "public participation (Art. 20.7)" ↔ ❌ "환경영향평가 공공참여 절차 강화 (환경정책기본법 개정)"
  - ❌ "CITES cooperation (Art. 20.5)" ↔ ❌ "CITES 이행 강화 및 불법거래 처벌 상향 (야생생물보호법 개정)"
  - ❌ "MARPOL cooperation (Art. 20.5)" ↔ ❌ "MARPOL 이행 및 해양오염 방제체계 강화 (해양환경관리법 개정)"
  - ❌ "effective enforcement (Art. 20.3)" ↔ ✅ "대기오염물질 배출허용기준 강화 및 감시체계 국제표준화 (대기환경보전법 개정)"

### ⚠️ eu-korea-fta-procurement — REVIEW

- **Global Source**: https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/south-korea_en
- **Global Fetch**: OK (8758 chars)
- **Korean Source**: https://www.law.go.kr/법령/국가를당사자로하는계약에관한법률
- **Korean Fetch**: OK (56505 chars)
- **Reason**: korean support: Only 2/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (5 terms: EU-Korea, FTA, Chapter, WTO, additional)
- **Korean Content Support**: partial (2 terms: 정부조달, 이행을)
- **Concept Pairs**:
  - ❌ "GPA+ coverage extension (Art. 9.2)" ↔ ❌ "EU 공급업체 내국민대우 및 GPA+ 양허하한선 적용 (국가계약법 개정)"
  - ❌ "electronic procurement (Art. 9.7)" ↔ ❌ "KONEPS 영문 서비스 및 EU 공급업체 등록·입찰 접근성 (전자조달법 개정)"
  - ❌ "single access point (Art. 9.9)" ↔ ❌ "지방자치단체 조달에도 FTA 의무 적용 (지방계약법 개정)"
  - ✅ "innovation partnership access" ↔ ❌ "EU 공급업체 혁신조달 참여 허용 (조달사업법 개정)"

### ⚠️ korus-financial-services-chapter — REVIEW

- **Global Source**: https://ustr.gov/trade-agreements/free-trade-agreements/korus-fta
- **Global Fetch**: OK (5523 chars)
- **Korean Source**: https://www.law.go.kr/법령/보험업법
- **Korean Fetch**: OK (248360 chars)
- **Reason**: global support: Only 3/8 key terms found; korean support: Only 2/8 key terms found
- **Global Content Support**: partial (3 terms: KORUS, FTA, Korea)
- **Korean Content Support**: partial (2 terms: 한국은, 금융위원회의)
- **Concept Pairs**:
  - ❌ "cross-border reinsurance (Art. 13.5)" ↔ ❌ "미국 재보험사 국경간 재보험 서비스 허용 (보험업법 개정)"
  - ❌ "portfolio management services (Art. 13.5)" ↔ ❌ "미국 자산운용사 투자자문·일임업 진입 허용 (자본시장법 개정)"
  - ❌ "transparent regulation (Art. 13.8)" ↔ ❌ "규제의사결정 사전예고제 및 규제영향분석 의무화 (금융위)"
  - ❌ "SRO recognition (Art. 13.10)" ↔ ❌ "금감원 영문 규제정보 제공 및 외국계 금융사 설명회 정례화"

### ❌ basel3-lcr-fss-guidance — FAIL

- **Global Source**: https://www.bis.org/bcbs/basel3.htm
- **Global Fetch**: OK (1490 chars)
- **Korean Source**: https://www.law.go.kr/법령/은행업감독규정
- **Korean Fetch**: OK (462 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: partial (3 terms: Basel, III, banks)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ✅ "LCR ≥ 100% minimum requirement" ↔ ❌ "LCR 산정방법: 고유동성자산 ÷ 30일 순현금유출액 ≥ 100%"
  - ❌ "Level 1 HQLA (central bank reserves, sovereign)" ↔ ❌ "레벨1 HQLA: 현금·국채·한은예치금"
  - ❌ "Level 2A/2B HQLA with haircuts" ↔ ❌ "레벨2A(15% 할인)·레벨2B(50% 할인) HQLA 분류기준"
  - ❌ "phase-in from 60% to 100%" ↔ ❌ "2015년 60% → 2019년 100% 단계적 도입"

### ❌ basel3-nsfr-fss-guidance — FAIL

- **Global Source**: https://www.bis.org/bcbs/basel3.htm
- **Global Fetch**: OK (1490 chars)
- **Korean Source**: https://www.law.go.kr/법령/은행업감독규정
- **Korean Fetch**: OK (462 chars)
- **Reason**: korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: partial (2 terms: Basel, III)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "NSFR ≥ 100% minimum" ↔ ❌ "NSFR 산정방법: 가용안정자금 ÷ 필요안정자금 ≥ 100%"
  - ❌ "ASF factors by liability type" ↔ ❌ "ASF 가중치: 자본 100%, 소매예금 95%, 중소기업예금 90%"
  - ❌ "RSF factors by asset liquidity" ↔ ❌ "RSF 가중치: 현금 0%, 주택담보대출 65%, 중소기업대출 85%"
  - ❌ "quarterly reporting" ↔ ❌ "분기별 보고주기"

### ❌ iosco-market-conduct-fss — FAIL

- **Global Source**: https://www.iosco.org/about/?subsection=display_committee&cmtid=19
- **Global Fetch**: OK (9523 chars)
- **Korean Source**: https://www.law.go.kr/법령/자본시장조사업무규정
- **Korean Fetch**: OK (489 chars)
- **Reason**: korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: true (7 terms: IOSCO, Objectives, Principles, Securities, Regulation, 2017, Principle)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "detection of market manipulation" ↔ ❌ "시세조종·미공개정보이용·사기적 부정거래 유형별 적출기준"
  - ❌ "real-time market surveillance" ↔ ❌ "알고리즘 기반 실시간 이상거래 적출시스템"
  - ❌ "cross-border enforcement cooperation" ↔ ❌ "과징금·검찰고발·해외감독기관 공조 체계"
  - ❌ "digital engagement practices (2023)" ↔ ❌ "게이미피케이션·다크패턴 금지 (디지털 금융상품 판매행위 규제)"

### ⚠️ fatf-travel-rule-fiu-guidance — REVIEW

- **Global Source**: https://www.fatf-gafi.org/en/topics/virtual-assets.html
- **Global Fetch**: OK (21440 chars)
- **Korean Source**: https://www.law.go.kr/법령/특정금융거래정보의보고및이용등에관한법률시행령
- **Korean Fetch**: OK (80718 chars)
- **Reason**: korean support: Only 3/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (8 terms: FATF, Recommendation, updated, 2019, requires, virtual, asset, service)
- **Korean Content Support**: partial (3 terms: 금융정보분석원, 시행령, 가상자산)
- **Concept Pairs**:
  - ❌ "originator/beneficiary info for transfers >$1000" ↔ ❌ "100만원 이상 가상자산 이전 시 송신자·수신자 정보 수집·전송"
  - ✅ "VASP obligation to transmit information" ↔ ❌ "국내 VASP 간 CODE 시스템을 통한 정보공유"
  - ✅ "sunrise issue risk assessment" ↔ ❌ "해외 VASP 위험평가 의무 및 미이행 VASP 거래제한"
  - ✅ "beneficial ownership identification" ↔ ❌ "성명·가상자산 주소·주민등록번호 등 정보 수집"

### ⚠️ gdpr-breach-notification-pipc — REVIEW

- **Global Source**: https://gdpr.eu/what-is-data-breach/
- **Global Fetch**: OK (3005 chars)
- **Korean Source**: https://www.law.go.kr/법령/개인정보보호법
- **Korean Fetch**: OK (169830 chars)
- **Reason**: global support: Only 2/8 key terms found; korean support: Only 2/8 key terms found
- **Global Content Support**: partial (2 terms: GDPR, data)
- **Korean Content Support**: partial (2 terms: 개인정보, 침해사고)
- **Concept Pairs**:
  - ❌ "72-hour notification to authority (Art. 33)" ↔ ❌ "침해사고 인지 후 72시간 이내 PIPC 신고 의무"
  - ❌ "communication to data subjects (Art. 34)" ↔ ❌ "1천명 이상 정보주체 대상 침해 시 개별통지 의무"
  - ❌ "risk assessment criteria (EDPB 01/2021)" ↔ ❌ "침해사고 위험도 평가기준(민감도·규모·2차 피해 가능성)"
  - ❌ "administrative fines up to 4% turnover" ↔ ❌ "과징금 부과기준(매출액 3% 이하)"

### ❌ basel3-leverage-ratio-fsc — FAIL

- **Global Source**: https://www.bis.org/bcbs/basel3.htm
- **Global Fetch**: OK (1490 chars)
- **Korean Source**: https://www.law.go.kr/법령/은행업감독규정
- **Korean Fetch**: OK (462 chars)
- **Reason**: korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: true (4 terms: Basel, III, banks, minimum)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "minimum 3% Tier 1 / exposure" ↔ ❌ "레버리지비율 산정방법: 기본자본 ÷ 총익스포저 ≥ 3%"
  - ❌ "total exposure measure components" ↔ ❌ "총익스포저 산입항목(대차대조표·파생상품·SFT·부외항목)"
  - ❌ "G-SIB additional leverage buffer" ↔ ❌ "D-SIB 추가 레버리지 완충자본(1%p)"
  - ❌ "quarterly disclosure" ↔ ❌ "분기별 보고주기"

### ❌ basel3-large-exposures-fsc — FAIL

- **Global Source**: https://www.bis.org/bcbs/publ/d283.htm
- **Global Fetch**: OK (1046 chars)
- **Korean Source**: https://www.law.go.kr/법령/은행업감독규정
- **Korean Fetch**: OK (462 chars)
- **Reason**: global content doesn't support claim; korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: false (1 terms: bank)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "25% Tier 1 single counterparty limit" ↔ ❌ "동일인 익스포저 한도: 자기자본의 25% 이내"
  - ❌ "aggregation of all exposures" ↔ ❌ "익스포저 산정범위(대출·지급보증·파생상품·출자지분 등)"
  - ❌ "credit risk mitigation recognition" ↔ ❌ "신용위험 경감기법(담보·보증·신용파생상품) 인정기준"
  - ❌ "connected counterparties" ↔ ❌ "대주주 및 특수관계인 익스포저 한도(자기자본 10% 이내)"

### ⚠️ gdpr-cross-border-transfer-pipc — REVIEW

- **Global Source**: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en
- **Global Fetch**: OK (11802 chars)
- **Korean Source**: https://www.law.go.kr/법령/개인정보보호법
- **Korean Fetch**: OK (169830 chars)
- **Reason**: global support: Only 3/8 key terms found; korean support: Only 2/8 key terms found
- **Global Content Support**: partial (3 terms: transfers, personal, data)
- **Korean Content Support**: partial (2 terms: 개인정보, 국외이전)
- **Concept Pairs**:
  - ❌ "adequacy decision (Art. 45)" ↔ ❌ "EU 적정성 결정(2021)에 따른 상호주의적 이전 간소화"
  - ❌ "appropriate safeguards / SCCs (Art. 46)" ↔ ❌ "표준계약조항(SCC) 기반 이전절차"
  - ❌ "transfer impact assessment (Schrems II)" ↔ ❌ "이전영향평가(Transfer Impact Assessment) 의무"
  - ❌ "suspension power of authority" ↔ ❌ "국외이전 중지명령 제도(제3국 보호수준 미달 시)"

### ❌ fsb-climate-stress-test-fsc — FAIL

- **Global Source**: https://www.ngfs.net/en
- **Global Fetch**: OK (3518 chars)
- **Korean Source**: https://www.fsc.go.kr
- **Korean Fetch**: OK (14619 chars)
- **Reason**: korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: partial (3 terms: Financial, Risks, NGFS)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "NGFS scenarios (Orderly/Disorderly/Hot House)" ↔ ❌ "NGFS 3대 시나리오 기반 분석체계"
  - ❌ "30-year analysis horizon" ↔ ❌ "2050년까지 30년 장기 분석기간"
  - ❌ "sectoral granularity" ↔ ❌ "5개 핵심 산업부문(철강·석유화학·자동차·전력·반도체)별 평가"
  - ❌ "physical risk assessment" ↔ ❌ "물리적 리스크(홍수·태풍·해수면 상승) 지역별·자산별 영향분석"

### ⚠️ imdrf-udi-mfds-notice — REVIEW

- **Global Source**: https://www.imdrf.org/documents/udi-system-application-guide
- **Global Fetch**: OK (5808 chars)
- **Korean Source**: https://www.law.go.kr/법령/의료기기법
- **Korean Fetch**: OK (156947 chars)
- **Reason**: global support: Only 3/8 key terms found; korean support: Only 3/8 key terms found
- **Global Content Support**: partial (3 terms: IMDRF, UDI, Device)
- **Korean Content Support**: partial (3 terms: 의료기기, 체계를, 국내에)
- **Concept Pairs**:
  - ❌ "UDI-DI (Device Identifier) + UDI-PI" ↔ ❌ "UDI 코드 구성체계(UDI-DI 14자리 + UDI-PI 최대 20자리)"
  - ❌ "risk-based phased implementation" ↔ ❌ "의료기기 등급별 단계적 적용(4등급→1등급, 2020–2023)"
  - ❌ "HRI and AIDC representation" ↔ ❌ "UDI 표시방법(HRI·AIDC 병행, 재사용 기기 직접표시)"
  - ❌ "GUDID database registration" ↔ ❌ "UDI 정보의 IMDIS 등록 및 공개 의무"

### ❌ ich-gcp-mfds-notice — FAIL

- **Global Source**: https://www.ich.org/page/efficacy-guidelines
- **Global Fetch**: OK (100296 chars)
- **Korean Source**: https://www.law.go.kr/법령/의약품임상시험관리기준
- **Korean Fetch**: OK (498 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (7 terms: ICH, Good, Clinical, Practice, GCP, Guideline, 2016)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "IRB composition and operation" ↔ ❌ "IRB 구성·운영 기준(위원 5인 이상, 비과학계 1인 이상)"
  - ❌ "informed consent requirements" ↔ ❌ "피험자 서면동의 원칙 및 취약피험자 보호"
  - ✅ "risk-based quality management (R2)" ↔ ❌ "위험기반 모니터링 및 이상반응 보고 의무"
  - ✅ "electronic records (R2)" ↔ ❌ "전자기록·전자서명 인정기준(Data Integrity 요건)"

### ❌ itu-radio-kcc-notice — FAIL

- **Global Source**: https://www.itu.int/en/ITU-R/Pages/default.aspx
- **Global Fetch**: OK (29384 chars)
- **Korean Source**: https://www.law.go.kr/법령/전파법
- **Korean Fetch**: OK (208319 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (7 terms: ITU, Radio, Regulations, 2020, edition, establish, international)
- **Korean Content Support**: false (1 terms: 기술기준)
- **Concept Pairs**:
  - ✅ "ITU RR Article 5 Table of Frequency Allocations" ↔ ❌ "ITU RR 제5조 기반 국내 주파수 분배표"
  - ❌ "ITU-R transmitter emission recommendations" ↔ ❌ "송신기 스퓨리어스 발사강도 등 ITU-R 권고 반영"
  - ✅ "ITU RR Article 11 satellite coordination" ↔ ✅ "ITU RR 제11조 기반 위성망 국제등록 및 조정절차"
  - ✅ "ISM band allocations" ↔ ❌ "ISM 기기·RFID·무선전력전송 등 전파응용설비 허가기준"

### ⚠️ iaea-radiation-safety-nssc-notice — REVIEW

- **Global Source**: https://www.iaea.org/publications/8930/radiation-protection-and-safety-of-radiation-sources-international-basic-safety-standards
- **Global Fetch**: OK (21900 chars)
- **Korean Source**: https://www.law.go.kr/법령/원자력안전법
- **Korean Fetch**: OK (181561 chars)
- **Reason**: korean support: Only 2/8 key terms found
- **Global Content Support**: true (8 terms: IAEA, General, Safety, Requirements, GSR, Part, Radiation, Protection)
- **Korean Content Support**: partial (2 terms: 방사선, 안전관리)
- **Concept Pairs**:
  - ❌ "occupational dose limit 20 mSv/year" ↔ ❌ "방사선작업종사자 선량한도(연간 50 mSv, 5년 100 mSv)"
  - ❌ "public dose limit 1 mSv/year" ↔ ❌ "일반인 선량한도(연간 1 mSv)"
  - ❌ "classification of areas" ↔ ❌ "방사선관리구역 구분기준(제한·감시·준위관리구역)"
  - ❌ "exemption and clearance levels" ↔ ❌ "방사성핵종별 면제·해제 준위 (자체처분 기준)"

### ❌ who-water-quality-me-notice — FAIL

- **Global Source**: https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/water-safety-and-quality/drinking-water-quality-guidelines
- **Global Fetch**: OK (57125 chars)
- **Korean Source**: https://www.law.go.kr/법령/먹는물수질기준및검사등에관한고시
- **Korean Fetch**: OK (543 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (6 terms: WHO, Guidelines, Drinking-Water, Quality, GDWQ, edition)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "arsenic guideline 10 μg/L" ↔ ❌ "비소 최대허용농도 0.01 mg/L (10 μg/L)"
  - ❌ "lead guideline 10 μg/L" ↔ ❌ "납 최대허용농도 0.01 mg/L (10 μg/L)"
  - ❌ "E. coli not detectable in 100 mL" ↔ ❌ "총대장균군 불검출 (100 mL 기준)"
  - ✅ "Water Safety Plan framework" ↔ ❌ "물안전계획(WSP) 도입 및 운영지침"

### ❌ who-air-quality-me-notice — FAIL

- **Global Source**: https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health
- **Global Fetch**: OK (9642 chars)
- **Korean Source**: https://www.law.go.kr/법령/대기환경기준
- **Korean Fetch**: OK (453 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (7 terms: WHO, Global, Air, Quality, Guidelines, AQG, provide)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "PM2.5 annual 5 μg/m³ (AQG level)" ↔ ❌ "PM2.5 연간 15 μg/m³ (WHO IT-2 수준, AQG로 강화 검토 중)"
  - ❌ "O₃ 8-hour 100 μg/m³ (AQG level)" ↔ ❌ "O₃ 8시간 100 μg/m³ (WHO AQG 수준)"
  - ✅ "interim targets for progressive action" ↔ ❌ "WHO IT-1/IT-2 수준 채택 및 단계적 강화 로드맵"
  - ✅ "short-term action for high pollution" ↔ ❌ "미세먼지 계절관리제(12~3월) 및 비상저감조치 발령기준"

### ⚠️ nsg-export-control-nrc-notice — REVIEW

- **Global Source**: https://www.nuclearsuppliersgroup.org/en/guidelines
- **Global Fetch**: OK (2357 chars)
- **Korean Source**: https://www.law.go.kr/법령/대외무역법
- **Korean Fetch**: OK (97226 chars)
- **Reason**: korean support: Only 2/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (6 terms: Nuclear, Suppliers, Group, NSG, Guidelines, Part)
- **Korean Content Support**: partial (2 terms: 전략물자관리원은, 수출통제)
- **Concept Pairs**:
  - ❌ "NSG Part 1 trigger list items" ↔ ❌ "NSG Part 1 트리거리스트(핵물질·원자로·농축·재처리 장비) 수출허가 심사"
  - ❌ "NSG Part 2 dual-use items" ↔ ❌ "NSG Part 2 이중용도 품목(산업장비·계측기·소프트웨어) 수출허가 심사"
  - ❌ "supplier government assurances" ↔ ✅ "최종사용자 증명 및 정부간 보증 요건"
  - ❌ "catch-all controls" ↔ ❌ "Catch-all 통제(NSG 리스트 미포함 품목 핵확산 위험 평가)"

### ❌ unep-apell-me-notice — FAIL

- **Global Source**: https://www.unep.org/explore-topics/disasters-conflicts/what-we-do/preparedness-and-response/apell
- **Global Fetch**: OK (16880 chars)
- **Korean Source**: https://www.law.go.kr/법령/화학물질관리법
- **Korean Fetch**: OK (8475 chars)
- **Reason**: korean content doesn't support claim
- **Global Content Support**: true (4 terms: UNEP, Preparedness, APELL, programme)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ✅ "APELL community-level preparedness" ↔ ❌ "화학사고 대비·대응체계(비상연락망, 주민대피계획, 방제장비)"
  - ✅ "OECD safety reporting" ↔ ❌ "화학사고 예방관리계획서 작성대상 및 기준"
  - ❌ "land-use planning around hazardous installations" ↔ ❌ "장외영향평가서 작성기준(사고시나리오, 영향범위, 주민보호)"
  - ❌ "public communication and participation" ↔ ❌ "지역사회 고지의무(주민설명회, 정보공개)"

### ❌ codex-gsfa-mfds-notice — FAIL

- **Global Source**: https://www.fao.org/fao-who-codexalimentarius/codex-texts/dbs/gsfa/en/
- **Global Fetch**: OK (14417 chars)
- **Korean Source**: https://www.law.go.kr/법령/식품첨가물공전
- **Korean Fetch**: OK (462 chars)
- **Reason**: korean content doesn't support claim; no concept pairs matched
- **Global Content Support**: true (8 terms: Codex, General, Standard, Food, Additives, GSFA, CODEX, STAN)
- **Korean Content Support**: false (0 terms: )
- **Concept Pairs**:
  - ❌ "GSFA food category system (16 main categories)" ↔ ❌ "Codex GSFA 식품분류체계와 정합된 품목별 사용기준"
  - ❌ "maximum use levels based on ADI" ↔ ❌ "품목별 최대사용량 및 사용제한 (ADI 기반)"
  - ❌ "JECFA scientific risk assessment" ↔ ❌ "JECFA 평가결과(ADI 설정·재평가) 반영 절차"
  - ❌ "GMP and technological justification" ↔ ❌ "식품첨가물 기준·규격(성분규격, 순도시험, 보존기준)"

### ⚠️ basel-waste-me-notice — REVIEW

- **Global Source**: https://www.basel.int/Implementation/TechnicalMatters/DevelopmentofTechnicalGuidelines/Ewaste/tabid/2377/Default.aspx
- **Global Fetch**: OK (72903 chars)
- **Korean Source**: https://www.law.go.kr/법령/전기전자제품및자동차의자원순환에관한법률
- **Korean Fetch**: OK (81826 chars)
- **Reason**: korean support: Only 2/8 key terms found; some concept pairs not fully matched
- **Global Content Support**: true (8 terms: Basel, Convention, Technical, Guidelines, Environmentally, Sound, Management, E-Waste)
- **Korean Content Support**: partial (2 terms: 재활용, 촉진에)
- **Concept Pairs**:
  - ❌ "hazardous substance thresholds (RoHS-aligned)" ↔ ❌ "유해물질 함량 기준(납·수은·카드뮴·6가크롬·브롬계난연제 등 6대 물질)"
  - ✅ "PIC procedure for transboundary movement" ↔ ❌ "E-Waste 수출입 시 바젤협약 PIC 절차 이행(수출통보→동의→이동서류)"
  - ❌ "ESM standards for treatment/recycling" ↔ ❌ "재활용시설 ESM 기준(파쇄·선별·유가금속 회수 공정)"
  - ❌ "waste/non-waste distinction" ↔ ❌ "재활용 의무대상 품목(27종) 및 재활용률 목표(65~80%)"

