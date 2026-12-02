'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { type PatternListItem } from '@/lib/patterns-list';
import { usePatternList } from '@/lib/use-pattern-list';
import { ECHO_CATEGORIES } from '@/lib/echo-categories';
import TierBadge from '@/components/TierBadge';
import { EVIDENCE_LABELS, type TemporalEvidence } from '@/lib/confidence-tier';
import { highlightPaired } from '@/lib/highlight-paired';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  AlertTriangle,
  Search,
  Globe,
  Landmark,
  Activity,
  BarChart3,
  TrendingUp,
  FileCheck,
  Clock,
} from 'lucide-react';
import { FeaturedCardSkeleton, StatCardSkeleton } from '@/components/SkeletonCard';

/* ── Types ─────────────────────────────────────────────────── */

type TrackerStat = {
  label: string;
  value: string | number;
  sub: string;
  accent: 'primary' | 'secondary' | 'success' | 'warning';
};

/* ── Helpers ─────────────────────────────────────────────────── */

function catLabel(id: string, isEnglish: boolean): string {
  const c = ECHO_CATEGORIES.find(c => c.id === id);
  return c ? (isEnglish ? c.labelEn : c.labelKo) : id;
}

function CatBadge({ id }: { id: string }) {
  const { isEnglish } = useLocale();
  const colorMap: Record<string, string> = {
    finance: 'text-cat-finance border-cat-finance/25 bg-cat-finance/8',
    ai: 'text-cat-ai border-cat-ai/25 bg-cat-ai/8',
    esg: 'text-cat-esg border-cat-esg/25 bg-cat-esg/8',
    climate: 'text-cat-climate border-cat-climate/25 bg-cat-climate/8',
    'digital-id': 'text-cat-digital-id border-cat-digital-id/25 bg-cat-digital-id/8',
    immigration: 'text-cat-immigration border-cat-immigration/25 bg-cat-immigration/8',
    tax: 'text-cat-tax border-cat-tax/25 bg-cat-tax/8',
    trade: 'text-cat-trade border-cat-trade/25 bg-cat-trade/8',
    health: 'text-cat-health border-cat-health/25 bg-cat-health/8',
    labor: 'text-cat-labor border-cat-labor/25 bg-cat-labor/8',
    rights: 'text-cat-rights border-cat-rights/25 bg-cat-rights/8',
    security: 'text-cat-security border-cat-security/25 bg-cat-security/8',
    education: 'text-cat-education border-cat-education/25 bg-cat-education/8',
    environment: 'text-cat-environment border-cat-environment/25 bg-cat-environment/8',
    other: 'text-cat-other border-cat-other/25 bg-cat-other/8',
  };
  return (
    <span className={`cat-badge ${colorMap[id] ?? colorMap.other}`}>
      {catLabel(id, isEnglish)}
    </span>
  );
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\.?\s+\S*$/, '…');
}

function TemporalChip({ temporal, isEnglish }: { temporal: TemporalEvidence; isEnglish: boolean }) {
  const colorMap: Record<TemporalEvidence, string> = {
    'global-first': 'text-signal-success border-signal-success/25 bg-signal-success/8',
    'same-period': 'text-signal-secondary border-signal-secondary/25 bg-signal-secondary/8',
    unclear: 'text-ink-500 border-ink-700/40 bg-ink-900/40',
    'korea-first': 'text-signal-warning border-signal-warning/25 bg-signal-warning/8',
  };
  const label = isEnglish
    ? EVIDENCE_LABELS.temporal[temporal].en
    : EVIDENCE_LABELS.temporal[temporal].ko;
  const short = isEnglish
    ? ({ 'global-first': 'Global first', 'same-period': 'Same period', unclear: 'Timing unclear', 'korea-first': 'Korea first' } as const)[temporal]
    : ({ 'global-first': '글로벌 선행', 'same-period': '동시기', unclear: '시점 불명', 'korea-first': '한국 선행' } as const)[temporal];

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-mono ${colorMap[temporal]}`} title={label}>
      <Clock className="w-3 h-3 shrink-0" />
      {short}
    </span>
  );
}

/* ── Explainer: what is an echo pattern? ───────────────────── */

function ExplainerCard() {
  const { isEnglish } = useLocale();

  const steps = isEnglish
    ? [
        { num: '01', title: 'Global agenda sets the language', desc: 'A UN, EU, OECD, or BIS framework defines a policy concept and specific terminology.' },
        { num: '02', title: 'Matched concepts bridge the gap', desc: 'The same idea appears in Korean laws, guidelines, or agency programs under matching terms.' },
        { num: '03', title: 'Korean statute or agency adopts it', desc: 'The result is an echo: global language echoed into Korean law, traceable to a primary source.' },
      ]
    : [
        { num: '01', title: '글로벌 의제가 언어를 설정', desc: 'UN·EU·OECD·BIS 등의 프레임워크가 정책 개념과 구체적 용어를 정의합니다.' },
        { num: '02', title: '매칭 개념이 간극을 연결', desc: '동일한 아이디어가 한국 법률·지침·기관 프로그램에 일치하는 용어로 나타납니다.' },
        { num: '03', title: '한국 법령·기관이 이를 채택', desc: '결과는 패턴: 1차 출처로 추적 가능한 글로벌 언어의 한국법 반영입니다.' },
      ];

  return (
    <div className="gradient-border p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
        <Globe className="w-24 h-24 text-signal-primary" />
      </div>
      <div className="relative">
        <h2 className="text-xl lg:text-2xl font-bold text-ink-100 tracking-tight max-w-3xl">
          {isEnglish
            ? 'An echo pattern is a global policy idea that reappears, almost word-for-word, in Korean law.'
            : '뻐꾸기 패턴은 글로벌 정책 아이디어가 한국법에 거의 단어대로 재현되는 현상입니다.'}
        </h2>
        <p className="mt-3 text-sm text-ink-400 max-w-3xl leading-relaxed">
          {isEnglish
            ? 'The numbers below only matter because each one is backed by a concrete side-by-side match. See the examples first — the evidence is in the text.'
            : '아래 숫자는 모두 구체적인 쌍대 비교에 기반할 때만 의미가 있습니다. 예시를 먼저 보세요 — 증거는 본문 안에 있습니다.'}
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {steps.map(step => (
            <div
              key={step.num}
              className="rounded-xl border border-ink-800/60 bg-ink-900/30 p-4 hover:border-ink-700/80 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-signal-primary/10 text-signal-primary text-[10px] font-mono font-semibold">
                  {step.num}
                </span>
                <h3 className="text-sm font-semibold text-ink-200">{step.title}</h3>
              </div>
              <p className="text-xs text-ink-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Featured echo examples ────────────────────────────────── */

function FeaturedEchoes({ patterns }: { patterns: PatternListItem[] }) {
  const { isEnglish } = useLocale();

  const featured = useMemo(() => {
    const candidates = [...patterns]
      .filter(p => p.sourceVerified && p.confidence > 0 && p.globalText && p.koreanText)
      .sort((a, b) => {
        const aScore = a.semanticMethod === 'multilingual-embedding' ? a.semanticScore : a.diffusionScore;
        const bScore = b.semanticMethod === 'multilingual-embedding' ? b.semanticScore : b.diffusionScore;
        return bScore - aScore;
      });

    const distinct: PatternListItem[] = [];
    const seenCategories = new Set<string>();
    for (const p of candidates) {
      if (!seenCategories.has(p.echoCategory)) {
        distinct.push(p);
        seenCategories.add(p.echoCategory);
      }
      if (distinct.length >= 3) break;
    }
    return distinct.slice(0, 3);
  }, [patterns]);

  if (featured.length === 0) {
    return (
      <section className="surface-elevated p-6">
        <div className="flex items-center gap-2 text-ink-500 text-sm">
          <Search className="w-4 h-4" />
          {isEnglish ? 'No featured patterns available.' : '대표 패턴이 없습니다.'}
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="max-w-2xl">
          <h3 className="font-semibold text-ink-100 text-lg flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-signal-secondary" />
            {isEnglish ? 'Featured Echo Patterns' : '대표 패턴'}
          </h3>
          <p className="text-xs text-ink-500 mt-1">
            {isEnglish
              ? 'Compare the global text with the Korean text. Matched concepts show where the language overlaps.'
              : '글로벌 본문과 한국 본문을 비교하세요. 매칭 개념은 언어가 겹치는 지점을 보여줍니다.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 stagger-enter">
        {featured.map(pattern => (
          <FeaturedEchoCard key={pattern.id} pattern={pattern} />
        ))}
      </div>
    </section>
  );
}

function FeaturedEchoCard({ pattern }: { pattern: PatternListItem }) {
  const { isEnglish } = useLocale();

  return (
    <Link
      href={`/pattern/${pattern.id}`}
      className="group block gradient-border p-0 hover:shadow-panel-lg transition-all"
      aria-label={isEnglish ? `View echo pattern: ${pattern.echoTitle || pattern.topic}` : `패턴 보기: ${pattern.echoTitle || pattern.topic}`}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <CatBadge id={pattern.echoCategory} />
            <TierBadge tier={pattern.confidenceTier} showLabel />
            {pattern.sourceVerified ? (
              <span className="badge badge-muted inline-flex items-center gap-1" title={isEnglish ? 'Primary source URLs are present' : '1차 출처 URL 있음'}>
                <ShieldCheck className="w-3 h-3" />
                {isEnglish ? 'Sources linked' : '출처 연결'}
              </span>
            ) : (
              <span className="badge badge-warning inline-flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                {isEnglish ? 'Sources incomplete' : '출처 미비'}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h4 className="text-sm font-semibold text-ink-100 leading-snug mb-4 group-hover:text-signal-primary transition-colors line-clamp-2">
          {pattern.echoTitle || pattern.topic}
        </h4>
        {pattern.sourceFamilySiblings && pattern.sourceFamilySiblings.length > 0 && (
          <p className="text-[11px] font-mono text-ink-500 mb-3">
            {isEnglish
              ? `Same global source as ${pattern.sourceFamilySiblings.length} other pattern${pattern.sourceFamilySiblings.length === 1 ? '' : 's'}`
              : `동일 글로벌 출처 · 관련 패턴 ${pattern.sourceFamilySiblings.length}건`}
          </p>
        )}

        {(isEnglish ? pattern.purpose : pattern.purposeKo ?? pattern.purpose) && (
          <p className="text-xs text-ink-500 leading-snug mb-4 line-clamp-2">
            <span className="text-[10px] font-mono text-ink-600 uppercase mr-1.5">
              {isEnglish ? 'Purpose' : '목적'}
            </span>
            {isEnglish ? pattern.purpose : pattern.purposeKo ?? pattern.purpose}
          </p>
        )}

        {/* Side-by-side content with matched-concept highlights */}
        <div className="grid grid-cols-1 gap-3 mb-4">
          <div className="rounded-lg bg-ink-950/40 border border-ink-800/40 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-signal-primary mb-1.5">
              <Globe className="w-3 h-3" />
              {isEnglish ? 'Global Agenda' : '글로벌 의제'}
            </div>
            <p className="text-xs text-ink-300 leading-relaxed">
              {highlightPaired(pattern.globalText, pattern.matchedConcepts, 'global', 'mark-global')}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-ink-600 to-ink-600/50 min-w-[2rem]" />
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-ink-800/60 border border-ink-700/50 text-[10px] font-mono text-signal-secondary">
              {isEnglish ? 'echoes into' : '→ 한국'}
            </span>
            {pattern.temporalEvidence && (
              <TemporalChip temporal={pattern.temporalEvidence} isEnglish={isEnglish} />
            )}
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-ink-600 to-ink-600/50 min-w-[2rem]" />
          </div>

          <div className="rounded-lg bg-ink-950/40 border border-ink-800/40 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-signal-secondary mb-1.5">
              <Landmark className="w-3 h-3" />
              {isEnglish ? 'Korean Echo' : '한국 패턴'}
            </div>
            <p className="text-xs text-ink-300 leading-relaxed">
              {highlightPaired(pattern.koreanText, pattern.matchedConcepts, 'korean', 'mark-korean')}
            </p>
          </div>
        </div>

        {/* Scores */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {pattern.semanticMethod === 'multilingual-embedding' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-signal-primary/10 border border-signal-primary/20 text-[10px] text-signal-primary">
              {isEnglish ? 'Semantic' : '의미'} {pattern.semanticScore}%
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-ink-900/60 border border-ink-800 text-[10px] text-ink-400">
            {isEnglish ? 'Vocab' : '어휘'} {pattern.diffusionScore}%
          </span>
        </div>

        {/* Matched concepts */}
        {pattern.matchedConcepts.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {pattern.matchedConcepts.slice(0, 3).map((concept, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-ink-900/60 border border-ink-800 text-[10px] text-ink-400"
              >
                <span className="text-signal-primary">{concept.global}</span>
                <ArrowRight className="w-2.5 h-2.5 text-ink-600" />
                <span className="text-signal-secondary">{concept.korean}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="w-4 h-4 text-signal-primary" />
      </div>
    </Link>
  );
}

/* ── Compact stats strip ───────────────────────────────────── */

function CompactStats({ stats }: { stats: TrackerStat[] }) {
  const iconMap: Record<string, typeof Activity> = {
    Patterns: BarChart3,
    Verified: FileCheck,
    'Avg Confidence': Activity,
    Latest: TrendingUp,
    패턴: BarChart3,
    검증됨: FileCheck,
    '평균 신뢰도': Activity,
    최근: TrendingUp,
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 stagger-enter">
      {stats.map((stat, idx) => {
        const Icon = iconMap[stat.label] ?? Activity;
        return (
          <div
            key={stat.label}
            className="stat-card group"
            style={{ animationDelay: `${idx * 40}ms` }}
          >
            <div className="flex items-start justify-between mb-2">
              <Icon className={`w-4 h-4 text-signal-${stat.accent}`} />
              <span className="text-[10px] font-mono text-ink-600">{stat.sub}</span>
            </div>
            <div className={`value text-signal-${stat.accent}`}>{stat.value}</div>
            <div className="label">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Category tiles (content-first) ────────────────────────── */

function CategoryTiles({
  categoryCounts,
  onBrowse,
}: {
  categoryCounts: Map<string, number>;
  onBrowse: () => void;
}) {
  const { isEnglish } = useLocale();

  const descriptions: Record<string, { en: string; ko: string; example: string }> = {
    finance: {
      en: 'CBDC, stablecoins, AML, and cross-border tax rules echoed into Korean financial law.',
      ko: 'CBDC·스테이블코인·자금세탁방지·국제조세 규칙이 한국 금융법에 반영된 사례.',
      example: 'CBDC / Project Hangang',
    },
    ai: {
      en: 'EU AI Act, deepfake labeling, and algorithmic transparency mirrored in Korean AI law.',
      ko: 'EU AI법·딥페이크 라벨링·알고리즘 투명성이 한국 AI법에 반영된 사례.',
      example: 'AI labeling obligation',
    },
    esg: {
      en: 'Paris Agreement, ISSB, CSRD, and supply-chain due diligence echoed into Korean disclosure rules.',
      ko: '파리협정·ISSB·CSRD·공급망 실사가 한국 공시 규칙에 반영된 사례.',
      example: 'Carbon neutrality disclosure',
    },
    climate: {
      en: 'NGFS climate stress tests, CBAM, and green taxonomy echoed in Korean climate policy.',
      ko: 'NGFS 기후 스트레스 테스트·CBAM·녹색 분류법이 한국 기후 정책에 반영된 사례.',
      example: 'Climate stress test',
    },
    'digital-id': {
      en: 'Digital Public Infrastructure, mobile IDs, and cross-border data flow frameworks in Korean e-government.',
      ko: 'DPI·모바일 신분증·국경 간 데이터 이동 프레임워크가 한국 전자정부에 반영된 사례.',
      example: 'Mobile driver license',
    },
    immigration: {
      en: 'UNHCR guidance and the Global Compact on Refugees reflected in Korean detention and asylum policy.',
      ko: 'UNHCR 지침·글로벌 난민협약이 한국 구금·난민 정책에 반영된 사례.',
      example: 'Alternatives to detention',
    },
    tax: {
      en: 'OECD Pillar Two global minimum tax and digital VAT echoed into Korean tax law.',
      ko: 'OECD Pillar Two 글로벌 최저세·디지털 부가가치세가 한국 세법에 반영된 사례.',
      example: 'Global minimum tax',
    },
    trade: {
      en: 'EU battery regulation, critical raw materials, and US export controls shaping Korean industrial policy.',
      ko: 'EU 배터리규제·핵심원자재·미국 수출 통제가 한국 산업정책에 반영된 사례.',
      example: 'Critical minerals',
    },
    other: {
      en: 'Defense standards, aviation safety, disaster risk reduction, and other cross-cutting echoes.',
      ko: '국방 표준·항공안전·재난위험경감 등 기타 영역의 교차 패턴 사례.',
      example: 'NATO interoperability',
    },
  };

  const visibleCategories = ECHO_CATEGORIES.filter(cat => (categoryCounts.get(cat.id) || 0) > 0);

  return (
    <section className="surface-elevated p-6 lg:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h3 className="font-semibold text-ink-100 text-lg flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-signal-primary" />
            {isEnglish ? 'Echoes by Policy Area' : '정책 영역별 패턴'}
          </h3>
          <p className="text-xs text-ink-500 mt-1">
            {isEnglish
              ? 'Each category is a doorway into real global-to-Korean matches.'
              : '각 카테고리는 실제 글로벌→한국 매칭으로 들어가는 입구입니다.'}
          </p>
        </div>
        <button
          onClick={onBrowse}
          className="inline-flex items-center gap-1.5 self-start px-3 py-2 rounded-lg text-xs font-semibold bg-ink-900/60 text-ink-500 border border-ink-800 hover:text-ink-300 hover:border-ink-700 hover:bg-ink-800/60 transition-all"
        >
          <Search className="w-3.5 h-3.5" />
          {isEnglish ? 'Browse all' : '모두 보기'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 stagger-enter">
        {visibleCategories.map((cat, idx) => {
          const count = categoryCounts.get(cat.id) || 0;
          const desc = descriptions[cat.id] ?? {
            en: 'Tracked echo patterns in this category.',
            ko: '이 카테고리에서 추적 중인 패턴.',
            example: '',
          };
          return (
            <button
              key={cat.id}
              onClick={onBrowse}
              aria-label={isEnglish ? `Browse ${count} ${catLabel(cat.id, true)} echo patterns` : `${catLabel(cat.id, false)} ${count}개 패턴 보기`}
              className="text-left p-4 rounded-xl border border-ink-800 hover:border-signal-primary/25 transition-all bg-ink-900/40 hover:bg-ink-800/40 group relative overflow-hidden"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1 opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: `var(--color-cat-${cat.id.replace(/-/g, '')})` }}
              />
              <div className="pl-3">
                <div className="flex items-center justify-between mb-2">
                  <CatBadge id={cat.id} />
                  <span className="text-lg font-bold font-mono-num text-ink-100 group-hover:text-signal-primary transition-colors">
                    {count}
                  </span>
                </div>
                <p className="text-xs text-ink-400 leading-relaxed mb-2">
                  {isEnglish ? desc.en : desc.ko}
                </p>
                {desc.example && (
                  <div className="text-[10px] text-ink-600 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                    {isEnglish ? 'Example: ' : '예시: '}
                    <span className="text-ink-500">{desc.example}</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ── Echo ranking with snippets ────────────────────────────── */

function EchoRanking({
  patterns,
  patternStrengths,
}: {
  patterns: PatternListItem[];
  patternStrengths: Map<string, number>;
}) {
  const { isEnglish } = useLocale();

  const ranked = useMemo(() => {
    return [...patterns]
      .map(p => ({ ...p, strength: patternStrengths.get(p.id) || 0 }))
      .sort((a, b) => b.strength - a.strength)
      .slice(0, 10);
  }, [patterns, patternStrengths]);

  return (
    <section className="surface-elevated overflow-hidden">
      <div className="px-6 py-4 border-b border-ink-800/60 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-ink-100 text-lg flex items-center gap-2">
            <Activity className="w-4 h-4 text-signal-success" />
            {isEnglish ? 'Strongest Echoes' : '가장 강한 패턴'}
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            {isEnglish
              ? 'Ranked by source evidence quality. Each row shows the actual text match.'
              : '출처 증거 품질 기준 순위. 각 행에 실제 본문 매칭을 표시합니다.'}
          </p>
        </div>
        <span className="text-xs text-ink-600 font-mono">Top {ranked.length}</span>
      </div>
      <div className="divide-y divide-ink-800/40 stagger-enter">
        {ranked.map((p, idx) => (
          <Link
            key={p.id}
            href={`/pattern/${p.id}`}
            className="flex items-start gap-4 px-6 py-4 hover:bg-ink-800/30 transition-colors group cat-strip"
            style={{ color: `var(--color-cat-${p.echoCategory.replace(/-/g, '')})` }}
          >
            <span className="text-xs font-mono text-ink-600 w-6 text-right shrink-0 pt-0.5">
              #{idx + 1}
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <CatBadge id={p.echoCategory} />
                <span className="text-sm text-ink-200 font-medium truncate group-hover:text-signal-primary transition-colors">
                  {p.echoTitle || p.topic}
                </span>
                {p.sourceVerified ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-signal-success shrink-0" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-signal-warning shrink-0" />
                )}
                {p.confidence === 0 && (
                  <span className="text-[9px] font-mono text-signal-warning border border-signal-warning/20 rounded px-1 py-0.5">
                    {isEnglish ? 'Draft' : '초안'}
                  </span>
                )}
              </div>

              <p className="text-xs text-ink-500 leading-relaxed line-clamp-2 mb-2">
                <span className="text-ink-600 font-mono text-[10px] mr-1.5">
                  {isEnglish ? 'Global:' : '글로벌:'}
                </span>
                {highlightPaired(truncate(p.globalText, 360), p.matchedConcepts, 'global', 'mark-global')}
              </p>
              <p className="text-xs text-ink-500 leading-relaxed line-clamp-2 mb-3">
                <span className="text-ink-600 font-mono text-[10px] mr-1.5">
                  {isEnglish ? 'Korea:' : '한국:'}
                </span>
                {highlightPaired(truncate(p.koreanText, 360), p.matchedConcepts, 'korean', 'mark-korean')}
              </p>

              {p.matchedConcepts.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.matchedConcepts.slice(0, 3).map((concept, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-ink-900/60 border border-ink-800 text-[10px] text-ink-400"
                    >
                      <span className="text-signal-primary">{concept.global}</span>
                      <ArrowRight className="w-2.5 h-2.5 text-ink-600" />
                      <span className="text-signal-secondary">{concept.korean}</span>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 flex-wrap">
                <TierBadge tier={p.confidenceTier} />
                {p.temporalEvidence && (
                  <TemporalChip temporal={p.temporalEvidence} isEnglish={isEnglish} />
                )}
              </div>
            </div>

            <ArrowUpRight className="w-4 h-4 text-ink-700 group-hover:text-signal-primary transition-colors shrink-0 mt-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── Main component ────────────────────────────────────────── */

export default function TrackerOverview({ onBrowseDatabase }: { onBrowseDatabase: () => void }) {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();
  const verifiedCount = patterns.filter(p => p.sourceVerified).length;

  const patternStrengths = useMemo(() => {
    const s = new Map<string, number>();
    for (const p of patterns) s.set(p.id, p.echoStrength);
    return s;
  }, [patterns]);

  const categoryCounts = useMemo(() => {
    const c = new Map<string, number>();
    for (const p of patterns) c.set(p.echoCategory, (c.get(p.echoCategory) || 0) + 1);
    return c;
  }, [patterns]);

  const tierACount = patterns.filter(p => p.confidenceTier === 'A').length;
  const curatedArcCount = patterns.filter(p => p.agendaArcProvenance === 'curated').length;
  const structuredArcCount = patterns.filter(p => p.agendaArcProvenance === 'structured').length;
  const withPurposeCount = patterns.filter(p => Boolean(p.purpose)).length;

  const stats: TrackerStat[] = [
    {
      label: isEnglish ? 'Patterns' : '패턴',
      value: patterns.length,
      sub: isEnglish ? 'Tracked' : '추적 중',
      accent: 'primary',
    },
    {
      label: isEnglish ? 'Source-linked' : '출처 연결',
      value: verifiedCount,
      sub: isEnglish ? `URLs present · not proof` : `URL 있음 · 증명 아님`,
      accent: 'success',
    },
    {
      label: isEnglish ? 'Tier A' : 'A등급',
      value: tierACount,
      sub: isEnglish ? 'Strongest evidence only' : '최강 증거만',
      accent: 'secondary',
    },
    {
      label: isEnglish ? 'Agenda arcs' : '의제 경로',
      value: withPurposeCount,
      sub: isEnglish
        ? `${curatedArcCount} curated · ${structuredArcCount} structured`
        : `큐레이션 ${curatedArcCount} · 구조화 ${structuredArcCount}`,
      accent: 'warning',
    },
  ];

  return (
    <div className="space-y-10">
      <ExplainerCard />
      {loading ? (
        <div className="space-y-10" aria-busy="true" aria-label={isEnglish ? 'Loading' : '로딩 중'}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <FeaturedCardSkeleton key={i} animate={i < 8} />
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <StatCardSkeleton key={i} animate={i < 8} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <FeaturedEchoes patterns={patterns} />
          <CompactStats stats={stats} />
          <CategoryTiles categoryCounts={categoryCounts} onBrowse={onBrowseDatabase} />
          <EchoRanking patterns={patterns} patternStrengths={patternStrengths} />
        </>
      )}
    </div>
  );
}
