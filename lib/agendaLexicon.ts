/**
 * Agenda Lexicon
 * The loaded vocabulary of global governance — the words that do quiet work.
 * Each entry decodes a term: what it sounds like vs. what it actually encodes,
 * grouped by the rhetorical tactic it uses. A final "method" group holds this
 * site's own analytical vocabulary.
 */

export type Tactic =
  | 'normalization'
  | 'sovereignty-shift'
  | 'moral-leverage'
  | 'euphemism'
  | 'inevitability'
  | 'method';

export interface LexiconEntry {
  id: string;
  /** The loaded word or phrase */
  term_en: string;
  term_ko: string;
  tactic: Tactic;
  /** "Sounds like…" — the innocent reading */
  surface_en: string;
  surface_ko: string;
  /** "Actually encodes…" — the forensic decode, ending in the tell to look for */
  encoded_en: string;
  encoded_ko: string;
  /** Swap only: the older word this one quietly displaced */
  replaced_en?: string;
  replaced_ko?: string;
  /** Where it surfaces — a real occurrence in a global doc or Korean practice */
  example_en?: string;
  example_ko?: string;
  /** Pattern IDs that reference this term */
  related_patterns?: string[];
  /** Primary source links */
  sources?: { label: string; url: string }[];
  last_updated: string;
}

/** Display order + labels for the six groups. `method` is the site's own decoder ring, not an agenda tactic. */
export const TACTICS: Tactic[] = [
  'normalization',
  'sovereignty-shift',
  'moral-leverage',
  'euphemism',
  'inevitability',
  'method',
];

export const tacticLabels: Record<Tactic, { en: string; ko: string; move_en: string; move_ko: string }> = {
  normalization: {
    en: 'Normalization',
    ko: '정상화 프레이밍',
    move_en: 'Makes the temporary or exceptional sound like the permanent baseline.',
    move_ko: '일시적·예외적인 것을 상시 기준처럼 들리게 만든다.',
  },
  'sovereignty-shift': {
    en: 'Sovereignty-shift',
    ko: '주권 이동',
    move_en: 'Swaps agreements between nations for a single planetary frame that needs no vote.',
    move_ko: '국가 간 합의를 표결이 필요 없는 단일 지구 단위 틀로 바꾼다.',
  },
  'moral-leverage': {
    en: 'Moral leverage',
    ko: '도덕적 지렛대',
    move_en: 'Puts a protected group in front of a measure so dissent looks heartless.',
    move_ko: '보호 대상 집단을 앞세워 반대가 냉정해 보이게 만든다.',
  },
  euphemism: {
    en: 'Euphemism',
    ko: '완곡어법',
    move_en: 'A clean word for a contested action.',
    move_ko: '논쟁적 행위에 깨끗한 단어를 씌운다.',
  },
  inevitability: {
    en: 'Inevitability',
    ko: '불가피성 프레이밍',
    move_en: 'Frames a policy choice as an unstoppable direction — debate shifts from whether to how fast.',
    move_ko: '정책 선택을 멈출 수 없는 방향으로 포장한다 — 논쟁이 "할지"에서 "얼마나 빨리"로 옮겨간다.',
  },
  method: {
    en: 'Method terms',
    ko: '방법 용어',
    move_en: "This site's own analytical vocabulary — the decoder ring, not an agenda tactic.",
    move_ko: '이 사이트가 쓰는 분석 용어 — 의제 전술이 아니라 해독 도구.',
  },
};

export const agendaLexicon: LexiconEntry[] = [
  // ── Normalization ──────────────────────────────────────────
  {
    id: 'new-normal',
    term_en: 'new normal',
    term_ko: '뉴노멀',
    tactic: 'normalization',
    surface_en: 'A society adjusting to changed, lasting circumstances.',
    surface_ko: '바뀐 상황에 사회가 적응한다는 뜻.',
    encoded_en:
      'Recasts emergency measures as the standing baseline, so powers taken "for the duration" quietly outlive the emergency that justified them. Tell: look for the sunset clause that never arrives.',
    encoded_ko:
      '비상 조치를 상시 기준으로 재정의해, "한시적"이라던 권한이 그 근거였던 비상사태보다 오래 살아남게 만든다. 신호: 끝내 오지 않는 일몰 조항을 보라.',
    example_en: 'Used across 2020–22 pandemic guidance to describe distancing, tracing, and passes as lasting features.',
    example_ko: '2020–22년 방역 지침에서 거리두기·역학추적·패스를 지속적 요소로 서술할 때 쓰였다.',
    related_patterns: ['covid-1'],
    last_updated: '2026-07-11',
  },
  {
    id: 'resilience',
    term_en: 'resilience',
    term_ko: '회복력',
    tactic: 'normalization',
    surface_en: 'The capacity to recover from shocks.',
    surface_ko: '충격에서 회복하는 능력.',
    encoded_en:
      'Reframes permanent crisis-readiness as a virtue, licensing standing budgets, agencies, and controls against shocks that have not happened. Tell: resilience against what, decided by whom?',
    encoded_ko:
      '상시적 위기 대비를 미덕으로 포장해, 아직 오지 않은 충격을 명분으로 상설 예산·기구·통제를 정당화한다. 신호: 무엇에 대한 회복력인지, 누가 정하는가?',
    last_updated: '2026-07-11',
  },
  {
    id: 'preparedness',
    term_en: 'preparedness',
    term_ko: '대비태세',
    tactic: 'normalization',
    surface_en: 'Being ready for the next crisis.',
    surface_ko: '다음 위기에 대비한다는 뜻.',
    encoded_en:
      'Converts hypothetical future emergencies into present-day authority and infrastructure — the readiness apparatus becomes permanent whether or not the crisis arrives. Tell: the standing capability is the point, not the event.',
    encoded_ko:
      '가상의 미래 비상사태를 현재의 권한과 인프라로 전환한다 — 위기가 오든 안 오든 대비 기구는 상설로 남는다. 신호: 사건이 아니라 상설 역량 자체가 목적이다.',
    related_patterns: ['covid-1'],
    last_updated: '2026-07-11',
  },

  // ── Sovereignty-shift ──────────────────────────────────────
  {
    id: 'global',
    term_en: 'global',
    term_ko: '글로벌',
    tactic: 'sovereignty-shift',
    replaced_en: 'international',
    replaced_ko: '국제',
    surface_en: 'A bigger, more modern word for "international."',
    surface_ko: '"국제"의 더 크고 현대적인 표현처럼 들린다.',
    encoded_en:
      '"International" means agreements between sovereign states that each must ratify. "Global" quietly removes the states — a single planetary frame that needs no vote and answers to no electorate. Tell: ask who ratified it.',
    encoded_ko:
      '"국제"는 각국이 비준해야 하는 주권국가 간 합의를 뜻한다. "글로벌"은 그 국가들을 조용히 지운다 — 표결도, 유권자에 대한 책임도 없는 단일 지구 단위 틀. 신호: 누가 비준했는지 물어보라.',
    last_updated: '2026-07-11',
  },
  {
    id: 'global-governance',
    term_en: 'global governance',
    term_ko: '글로벌 거버넌스',
    tactic: 'sovereignty-shift',
    surface_en: 'Coordinating problems that cross borders.',
    surface_ko: '국경을 넘는 문제를 조율한다는 뜻.',
    encoded_en:
      '"Governance" without "government" — binding effects without a legislature, an election, or a citizen who can vote it out. Tell: where is the ballot that can reverse it?',
    encoded_ko:
      '"정부(government)" 없는 "거버넌스" — 입법부도, 선거도, 그것을 표로 되돌릴 시민도 없이 구속력만 작동한다. 신호: 그것을 되돌릴 투표는 어디에 있는가?',
    related_patterns: ['matrix-1'],
    last_updated: '2026-07-11',
  },
  {
    id: 'harmonization',
    term_en: 'harmonization',
    term_ko: '조화 / 정합성',
    tactic: 'sovereignty-shift',
    surface_en: 'Making rules consistent across countries.',
    surface_ko: '국가 간 규칙을 일관되게 맞춘다는 뜻.',
    encoded_en:
      'Consistency in one direction only — national law is bent to match an external standard, never the reverse. Tell: which text moved, and which one set the target?',
    encoded_ko:
      '한 방향으로만의 일관성 — 국내법이 외부 기준에 맞춰 휘어지며, 그 반대는 없다. 신호: 어느 조문이 움직였고, 어느 쪽이 목표를 정했는가?',
    last_updated: '2026-07-11',
  },

  // ── Moral leverage ─────────────────────────────────────────
  {
    id: 'future-generations',
    term_en: 'future generations',
    term_ko: '미래세대',
    tactic: 'moral-leverage',
    surface_en: 'Concern for the people who come after us.',
    surface_ko: '우리 뒤에 올 사람들에 대한 배려.',
    encoded_en:
      'Invokes people who cannot be consulted to justify binding the people who can — present constraints are locked in on behalf of a constituency that can never object. Tell: a stakeholder who cannot vote is one who cannot say no.',
    encoded_ko:
      '의견을 물을 수 없는 사람들을 끌어와, 의견을 낼 수 있는 사람들을 구속하는 근거로 삼는다 — 결코 반대할 수 없는 집단을 대신해 현재의 제약이 못박힌다. 신호: 투표할 수 없는 이해관계자는 거부할 수도 없다.',
    last_updated: '2026-07-11',
  },
  {
    id: 'the-vulnerable',
    term_en: 'the (most) vulnerable',
    term_ko: '취약계층',
    tactic: 'moral-leverage',
    surface_en: 'The people most exposed to harm.',
    surface_ko: '피해에 가장 노출된 사람들.',
    encoded_en:
      'A sympathetic group placed in front of a measure so that opposing the measure reads as abandoning them — even when the measure\'s main effects fall elsewhere. Tell: check whether the policy\'s reach matches the group it names.',
    encoded_ko:
      '동정적 집단을 조치 앞에 세워, 조치에 반대하면 그들을 버리는 것처럼 보이게 한다 — 정작 조치의 주된 효과는 다른 곳에 미치더라도. 신호: 정책의 적용 범위가 내세운 집단과 일치하는지 확인하라.',
    last_updated: '2026-07-11',
  },
  {
    id: 'leave-no-one-behind',
    term_en: 'leave no one behind',
    term_ko: '누구도 소외되지 않게',
    tactic: 'moral-leverage',
    surface_en: 'Include everyone in progress.',
    surface_ko: '모두를 진보에 포함시킨다는 뜻.',
    encoded_en:
      'Reframes universal enrollment as compassion — participation becomes effectively mandatory because opting out is recast as being "left behind." Tell: inclusion you cannot decline is enrollment.',
    encoded_ko:
      '전원 등록을 연민으로 재포장한다 — 빠지는 것이 "소외"로 규정되면서 참여가 사실상 의무가 된다. 신호: 거부할 수 없는 포용은 등록이다.',
    last_updated: '2026-07-11',
  },

  // ── Euphemism ──────────────────────────────────────────────
  {
    id: 'stakeholder',
    term_en: 'stakeholder',
    term_ko: '이해관계자',
    tactic: 'euphemism',
    replaced_en: 'citizen / shareholder',
    replaced_ko: '시민 / 주주',
    surface_en: 'Anyone with an interest in an outcome gets a voice.',
    surface_ko: '결과에 이해가 걸린 사람은 누구나 목소리를 낸다는 뜻.',
    encoded_en:
      'Dissolves two accountable roles — the voter and the owner — into an undefined pool that unelected bodies get to assemble and speak for. Tell: who selects the stakeholders?',
    encoded_ko:
      '책임을 지는 두 역할 — 유권자와 소유자 — 를 정의되지 않은 집합으로 녹여, 선출되지 않은 기구가 그들을 소집하고 대변하게 만든다. 신호: 누가 이해관계자를 고르는가?',
    related_patterns: ['esg-1'],
    last_updated: '2026-07-11',
  },
  {
    id: 'misinformation',
    term_en: 'misinformation / disinformation',
    term_ko: '허위정보 / 가짜뉴스',
    tactic: 'euphemism',
    surface_en: 'False or misleading information.',
    surface_ko: '거짓되거나 오도하는 정보.',
    encoded_en:
      'A category broad enough to cover error, dissent, and inconvenient fact alike, handing whoever defines it a lever over permissible speech. Tell: ask who adjudicates truth, and how you appeal.',
    encoded_ko:
      '오류·이견·불편한 사실을 한데 담을 만큼 넓은 범주로, 이를 정의하는 자에게 허용 가능한 발언에 대한 지렛대를 쥐여준다. 신호: 누가 진실을 판정하며, 어떻게 이의를 제기하는가?',
    last_updated: '2026-07-11',
  },
  {
    id: 'online-safety',
    term_en: 'online safety',
    term_ko: '온라인 안전',
    tactic: 'euphemism',
    surface_en: 'Protecting users from harm on the internet.',
    surface_ko: '인터넷에서 이용자를 피해로부터 보호한다는 뜻.',
    encoded_en:
      '"Safety" expands from protection against clear harms to control over lawful content, because almost anything can be argued to threaten someone\'s safety. Tell: safety from harm, or safety from disagreement?',
    encoded_ko:
      '"안전"이 명백한 피해에 대한 보호에서 합법적 콘텐츠에 대한 통제로 확장된다 — 거의 무엇이든 누군가의 안전을 위협한다고 주장할 수 있기 때문이다. 신호: 피해로부터의 안전인가, 이견으로부터의 안전인가?',
    last_updated: '2026-07-11',
  },
  {
    id: 'whole-of-society',
    term_en: 'whole-of-society',
    term_ko: '범사회적',
    tactic: 'euphemism',
    surface_en: 'Everyone pulling together on a shared problem.',
    surface_ko: '공동의 문제에 사회 전체가 함께 나선다는 뜻.',
    encoded_en:
      'Extends state coordination into media, business, and private life, so measures reach where law alone could not — and no single actor answers for the whole. Tell: what can "society" be told to do that a government could not order directly?',
    encoded_ko:
      '국가의 조율을 언론·기업·사생활로 확장해, 법만으로는 닿지 못할 곳까지 조치가 미치게 한다 — 그리고 전체에 대해 책임지는 단일 주체는 없다. 신호: 정부가 직접 명령할 수 없는 무엇을 "사회"에게는 시킬 수 있는가?',
    last_updated: '2026-07-11',
  },
  {
    id: 'human-centered',
    term_en: 'human-centered',
    term_ko: '인간 중심',
    tactic: 'euphemism',
    surface_en: 'Putting people first in policy or technology.',
    surface_ko: '정책·기술에서 사람을 우선한다는 뜻.',
    encoded_en:
      'A reassurance attached to expansive systems — AI, digital ID — that names no specific limit: it signals good intent while committing to nothing enforceable. Tell: find the binding constraint; "human-centered" is rarely one.',
    encoded_ko:
      'AI·디지털 신분증 같은 확장적 시스템에 붙는 안심용 수식 — 구체적 한계는 명시하지 않는다: 선의를 표방할 뿐 강제할 수 있는 약속은 없다. 신호: 구속력 있는 제약을 찾아보라 — "인간 중심"은 거의 그런 제약이 아니다.',
    related_patterns: ['ai-1'],
    last_updated: '2026-07-11',
  },

  // ── Inevitability ──────────────────────────────────────────
  {
    id: 'transition',
    term_en: 'transition',
    term_ko: '전환',
    tactic: 'inevitability',
    surface_en: 'Moving from one state to a better one.',
    surface_ko: '한 상태에서 더 나은 상태로 옮겨간다는 뜻.',
    encoded_en:
      'Names the destination as already decided and leaves only the path open for discussion — debate is redirected from "whether" to "how fast." Tell: the endpoint is asserted, not argued.',
    encoded_ko:
      '목적지는 이미 정해진 것으로 규정하고 경로만 논의 대상으로 남긴다 — 논쟁이 "할지"에서 "얼마나 빨리"로 옮겨간다. 신호: 종착점은 논증되지 않고 단정된다.',
    related_patterns: ['esg-1'],
    last_updated: '2026-07-11',
  },
  {
    id: 'roadmap',
    term_en: 'roadmap',
    term_ko: '로드맵',
    tactic: 'inevitability',
    surface_en: 'A plan with steps and dates.',
    surface_ko: '단계와 일정이 있는 계획.',
    encoded_en:
      'Presents contested goals as mere logistics — publishing the schedule implies the destination is settled and only timing remains. Tell: a roadmap answers "when," never "whether."',
    encoded_ko:
      '논쟁적 목표를 단순한 실행 계획처럼 제시한다 — 일정을 공표하는 것 자체가 목적지는 확정되고 시점만 남았다는 신호를 준다. 신호: 로드맵은 "언제"에 답할 뿐 "할지"에는 답하지 않는다.',
    last_updated: '2026-07-11',
  },
  {
    id: 'transformation',
    term_en: 'transformation',
    term_ko: '대전환',
    tactic: 'inevitability',
    surface_en: 'Deep, systemic change.',
    surface_ko: '깊고 구조적인 변화.',
    encoded_en:
      'Scales the ambition past any single vote or law — "transformation" is too big to be enacted or repealed by ordinary politics, so it proceeds through standards and targets instead. Tell: change no election can authorize is change no election can stop.',
    encoded_ko:
      '야망을 단일 표결이나 법률 너머로 키운다 — "대전환"은 통상적 정치로 제정하거나 폐지하기엔 너무 커서, 대신 기준과 목표를 통해 진행된다. 신호: 어떤 선거도 승인할 수 없는 변화는 어떤 선거도 멈출 수 없다.',
    last_updated: '2026-07-11',
  },

  // ── Method terms (this site's own vocabulary) ──────────────
  {
    id: 'soft-law',
    term_en: 'Soft Law',
    term_ko: '연성법 (소프트 로)',
    tactic: 'method',
    surface_en: 'Non-binding international guidance.',
    surface_ko: '구속력 없는 국제 지침.',
    encoded_en:
      'Rules that are "non-binding" on paper but binding in effect — enforced through standards, ratings, and market access rather than legislation. This site treats soft law as the main channel by which global norms reach Korean practice without a Korean vote.',
    encoded_ko:
      '문서상으로는 "구속력 없음"이지만 효과상으로는 구속하는 규칙 — 입법이 아니라 기준·평가·시장 접근을 통해 관철된다. 이 사이트는 연성법을, 글로벌 규범이 한국의 표결 없이 한국의 관행에 도달하는 주된 통로로 본다.',
    last_updated: '2026-07-11',
  },
  {
    id: 'norm-diffusion',
    term_en: 'Norm Diffusion',
    term_ko: '규범 확산',
    tactic: 'method',
    surface_en: 'How a norm spreads from one place to others.',
    surface_ko: '규범이 한 곳에서 다른 곳으로 퍼지는 방식.',
    encoded_en:
      'The academic name for the process this site tracks — a rule originating in a global body reappearing, often near-verbatim, in national law. The Diffusion view adds the regional timing: who among Korea\'s peers moved first.',
    encoded_ko:
      '이 사이트가 추적하는 과정의 학술적 명칭 — 글로벌 기구에서 나온 규칙이 국내법에 종종 거의 그대로 다시 나타나는 현상. 확산 뷰는 여기에 역내 시차를 더한다: 한국의 이웃국 중 누가 먼저 움직였는가.',
    last_updated: '2026-07-11',
  },
  {
    id: 'echo-pattern',
    term_en: 'Echo Pattern',
    term_ko: '에코 패턴',
    tactic: 'method',
    surface_en: "This site's unit of evidence.",
    surface_ko: '이 사이트의 증거 단위.',
    encoded_en:
      'A specific global instrument paired with the Korean law, rule, or agency practice that mirrors its wording — each carrying a confidence tier and links to primary sources. Everything on the site reduces to echo patterns.',
    encoded_ko:
      '특정 글로벌 규범과, 그 문구를 그대로 반영한 한국의 법·규칙·기관 관행을 짝지은 것 — 각각 신뢰 등급과 1차 출처 링크를 갖는다. 사이트의 모든 것은 에코 패턴으로 환원된다.',
    last_updated: '2026-07-11',
  },
];

/** Substring search across term, surface, and encoded text (both languages). */
export function searchLexicon(query: string): LexiconEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return agendaLexicon;
  return agendaLexicon.filter((e) =>
    `${e.term_en} ${e.term_ko} ${e.replaced_en ?? ''} ${e.surface_en} ${e.surface_ko} ${e.encoded_en} ${e.encoded_ko}`
      .toLowerCase()
      .includes(q),
  );
}
