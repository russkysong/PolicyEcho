'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import type { EnrichedPattern } from '@/lib/pattern-enrichment';
import { ECHO_CATEGORIES } from '@/lib/echo-categories';
import dynamic from 'next/dynamic';
import { BarChart3, ShieldCheck, Target } from 'lucide-react';

// Lazy — keeps recharts (~250 kB) out of the /ledger first-load bundle.
const TimelineBarChart = dynamic(() => import('@/components/TimelineBarChart'), {
  ssr: false,
  loading: () => <div className="h-[220px] animate-pulse rounded-xl bg-ink-800/30" />,
});
import EpistemicBanner from '@/components/EpistemicBanner';
import EchoHeroCard from '@/components/EchoHeroCard';
import TierBadge from '@/components/TierBadge';

const TIER_RANK: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

function Breadcrumb() {
  const { isEnglish } = useLocale();
  return (
    <nav className="flex items-center gap-2 text-xs mb-5">
      <Link href="/" className="text-ink-500 hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
      <span className="text-ink-800">/</span>
      <span className="text-ink-500">{isEnglish ? 'Ledger' : '원장'}</span>
    </nav>
  );
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function textTerms(text: string, terms: string[]): string[] {
  const lower = text.toLowerCase();
  return [...new Set(terms.filter(term => term.length > 1 && lower.includes(term.toLowerCase())))]
    .sort((a, b) => b.length - a.length)
    .slice(0, 10);
}

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const matcher = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  return (
    <>
      {text.split(matcher).map((part, index) => {
        const matched = terms.some(term => term.toLowerCase() === part.toLowerCase());
        if (!matched) return <span key={`${part}-${index}`}>{part}</span>;
        return (
          <mark key={`${part}-${index}`} className="rounded-sm bg-signal-secondary/15 px-1 py-0.5 text-signal-secondary ring-1 ring-signal-secondary/15">
            {part}
          </mark>
        );
      })}
    </>
  );
}

export interface NetworkStat {
  network: string;
  count: number;
  percentage: number;
  patterns: string[];
}

export default function LedgerContent({
  hero,
  networkAnalysis,
}: {
  hero: EnrichedPattern | null;
  networkAnalysis: NetworkStat[];
}) {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();

  // ── Core Metrics ─────────────────────────────────
  const verifiedCount = patterns.filter(p => p.sourceVerified).length;
  const tierACount = patterns.filter(p => p.confidenceTier === 'A').length;
  const tierBCount = patterns.filter(p => p.confidenceTier === 'B').length;

  // ── Category Breakdown ──────────────────────────
  const categoryBreakdown = useMemo(() => {
    const result: Array<{ id: string; labelEn: string; labelKo: string; count: number; tierA: number; tierB: number; tierC: number; tierD: number; verified: number }> = [];
    for (const cat of ECHO_CATEGORIES) {
      const catPatterns = patterns.filter(p => p.echoCategory === cat.id);
      if (catPatterns.length === 0) continue;
      result.push({
        id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, count: catPatterns.length,
        tierA: catPatterns.filter(p => p.confidenceTier === 'A').length,
        tierB: catPatterns.filter(p => p.confidenceTier === 'B').length,
        tierC: catPatterns.filter(p => p.confidenceTier === 'C').length,
        tierD: catPatterns.filter(p => p.confidenceTier === 'D').length,
        verified: catPatterns.filter(p => p.sourceVerified).length,
      });
    }
    return result;
  }, [patterns]);

  // ── Origin Distribution ──────────────────────────
  const originDist = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patterns) {
      for (const o of p.echoOrigin) counts.set(o, (counts.get(o) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [patterns]);

  // ── Influence Mechanism Distribution ─────────────
  const mechanismDist = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patterns) {
      for (const m of p.influenceMechanism) counts.set(m, (counts.get(m) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [patterns]);

  // ── Top 5 Strongest Echoes ──────────────────────
  const topEchoes = useMemo(() => {
    return patterns
      .map(p => ({ ...p, strength: p.echoStrength }))
      .sort((a, b) => (TIER_RANK[a.confidenceTier] - TIER_RANK[b.confidenceTier]) || (b.strength - a.strength))
      .slice(0, 5);
  }, [patterns]);

  const exactEchoes = useMemo(() => {
    return patterns
      .map(p => {
        const conceptTerms = p.matchedConcepts.flatMap(c => [c.global, c.korean]);
        const fallbackTerms = p.relatedKeywords.slice(0, 12);
        const terms = conceptTerms.length > 0 ? conceptTerms : fallbackTerms;
        return {
          ...p,
          strength: p.echoStrength,
          globalTerms: textTerms(p.globalText, terms),
          globalKoTerms: textTerms(p.globalTextKo, terms),
          koreanTerms: textTerms(p.koreanText, terms),
          conceptTerms: [...new Set(terms)].slice(0, 8),
        };
      })
      .sort((a, b) => {
        const conceptDelta = b.matchedConcepts.length - a.matchedConcepts.length;
        if (conceptDelta !== 0) return conceptDelta;
        return b.strength - a.strength;
      })
      .slice(0, 8);
  }, [patterns]);

  // ── Year Timeline ──
  const timelineData = useMemo(() => {
    const yearCounts: Record<number, number> = {};
    for (const p of patterns) {
      const range = p.yearRange || p.date;
      const years = range.match(/\b(19|20)\d{2}\b/g);
      if (years) {
        const start = parseInt(years[0]);
        const end = parseInt(years[years.length - 1]);
        for (let y = start; y <= end; y++) {
          yearCounts[y] = (yearCounts[y] || 0) + 1;
        }
      }
    }
    return Object.entries(yearCounts)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([year, count]) => ({ year: Number(year), count }));
  }, [patterns]);

  // ── Origin→Category Flow ──
  const originCategoryFlow = useMemo(() => {
    const topOrigins = originDist.slice(0, 6).map(([o]) => o);
    const topCats = categoryBreakdown.slice(0, 5).map(c => c.id);
    const matrix: Record<string, Record<string, number>> = {};
    for (const o of topOrigins) matrix[o] = {};
    for (const p of patterns) {
      const pOrigins = p.echoOrigin.filter(o => topOrigins.includes(o));
      const cat = p.echoCategory;
      if (!topCats.includes(cat)) continue;
      for (const o of pOrigins) {
        matrix[o][cat] = (matrix[o][cat] || 0) + 1;
      }
    }
    return { origins: topOrigins, categories: topCats, matrix };
  }, [patterns, originDist, categoryBreakdown]);

  // ── Coverage Gaps ──
  const coverageGaps = useMemo(() => {
    return ECHO_CATEGORIES
      .map(cat => {
        const catPatterns = patterns.filter(p => p.echoCategory === cat.id);
        if (catPatterns.length === 0) return { id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, gap: 'empty' as const, count: 0 };
        const noConcepts = catPatterns.filter(p => p.matchedConcepts.length === 0).length;
        const noConf = catPatterns.filter(p => p.confidence === 0).length;
        const unverified = catPatterns.filter(p => !p.sourceVerified).length;
        if (noConcepts === catPatterns.length) return { id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, gap: 'no-concepts' as const, count: catPatterns.length };
        if (unverified > 0 || noConf > 0) return { id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, gap: 'partial' as const, count: catPatterns.length, unverified, noConf, noConcepts };
        return null;
      })
      .filter(Boolean) as Array<{ id: string; labelEn: string; labelKo: string; gap: string; count: number; unverified?: number; noConf?: number; noConcepts?: number }>;
  }, [patterns]);

  // ── Soft Law Types ──
  const softLawTypes = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patterns) {
      if (p.softLawType) counts.set(p.softLawType, (counts.get(p.softLawType) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [patterns]);

  const maxOriginCount = originDist.length > 0 ? originDist[0][1] : 1;
  const maxMechCount = mechanismDist.length > 0 ? mechanismDist[0][1] : 1;

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]"
    >
      <header className="px-4 sm:px-6 pt-8 sm:pt-12 pb-6 sm:pb-8 max-w-7xl mx-auto">
        <Breadcrumb />
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
            {isEnglish ? 'The echo ledger' : '에코 원장'}
          </span>
        </div>
        <h1 className="max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-100 leading-tight sm:leading-[1.1]">
          {isEnglish ? (
            <>Every echo, <span className="text-signal-primary">side by side</span>.</>
          ) : (
            <>모든 패턴, <span className="text-signal-primary">나란히</span>.</>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-readable-sm text-ink-400">
          {isEnglish
            ? 'The global signal on the left, the Korean implementation on the right, matched wording highlighted between them — strongest evidence first, every claim linked to its primary source.'
            : '왼쪽에 글로벌 신호, 오른쪽에 한국 실행, 그 사이에 매칭된 문구를 강조 — 가장 강한 증거부터, 모든 주장은 1차 출처와 연결.'}
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 space-y-6 sm:space-y-8"
      >
        {hero && (
          <div className="max-w-5xl">
            <EchoHeroCard pattern={hero} />
          </div>
        )}
        <EpistemicBanner />

        {/* ── 1. Key Metrics ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {[
            { label: isEnglish ? 'Patterns' : '패턴', value: loading ? '—' : patterns.length, sub: isEnglish ? 'total tracked' : '총 추적', icon: Target },
            { label: isEnglish ? 'Verified' : '검증됨', value: loading ? '—' : verifiedCount, sub: isEnglish ? `of ${loading ? '…' : patterns.length}` : `${loading ? '…' : patterns.length}건 중`, icon: ShieldCheck },
            { label: isEnglish ? 'Tier A' : 'A등급', value: loading ? '—' : tierACount, sub: isEnglish ? 'verified echoes' : '검증된 패턴', icon: ShieldCheck },
            { label: isEnglish ? 'Tier B' : 'B등급', value: loading ? '—' : tierBCount, sub: isEnglish ? 'probable echoes' : '유력한 패턴', icon: BarChart3 },
          ].map(m => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="evidence-card p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 mb-3"
                >
                  <Icon className="w-4 h-4 text-ink-600" />
                  <div className="text-sm text-ink-500 font-medium"
                  >{m.label}</div>
                </div>
                <div className="text-2xl font-bold text-ink-100 font-mono-num"
                >{m.value}</div>
                <div className="text-sm text-ink-600 font-mono mt-1"
                >{m.sub}</div>
              </div>
            );
          })}
        </div>

        {/* ── 2. Exact Echo Ledger ── */}
        <section className="surface-elevated overflow-hidden"
        >
          <div className="px-4 sm:px-6 py-5 border-b border-ink-800/60"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <h2 className="text-base font-semibold text-ink-100"
                >
                  {isEnglish ? 'Exact Echo Ledger' : '정확한 패턴 원장'}
                </h2>
                <p className="text-sm text-ink-500 mt-1 max-w-2xl leading-relaxed"
                >
                  {isEnglish
                    ? 'Left: original global signal. Right: echoed Korean implementation. Amber marks matched phrases or concepts.'
                    : '왼쪽: 원 글로벌 신호. 오른쪽: 반향된 한국 실행 문구. 노란색은 매칭된 구문·개념입니다.'}
                </p>
              </div>
              <span className="text-xs text-ink-600 font-mono"
              >{exactEchoes.length} {isEnglish ? 'priority echoes' : '우선 패턴'}</span>
            </div>
          </div>

          <div className="divide-y divide-ink-800/40"
          >
            {loading && Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="p-4 sm:p-6 animate-pulse space-y-4">
                <div className="h-4 w-1/2 rounded bg-ink-800/60" />
                <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                  <div className="h-24 rounded-xl bg-ink-800/30" />
                  <div className="hidden lg:block" />
                  <div className="h-24 rounded-xl bg-ink-800/30" />
                </div>
              </div>
            ))}
            {!loading && exactEchoes.map(p => (
              <article key={p.id} className="p-4 sm:p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between"
                >
                  <div className="min-w-0"
                  >
                    <Link href={`/pattern/${p.id}`} className="font-medium text-ink-100 hover:text-signal-primary transition-colors leading-snug"
                    >{p.echoTitle || p.topic}</Link>
                    <div className="mt-2 flex flex-wrap gap-1.5"
                    >
                      {p.echoOrigin.slice(0, 3).map(origin => (
                        <span key={origin} className="badge badge-success"
                        >{origin}</span>
                      ))}
                      {p.softLawType && (
                        <span className="badge badge-muted"
                        >{p.softLawType}</span>
                      )}
                      <TierBadge tier={p.confidenceTier} />
                    </div>
                  </div>
                  <span className="text-xs text-ink-600 md:text-right font-mono"
                  >{p.yearRange}</span>
                </div>

                <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
                >
                  <div className="rounded-xl border border-ink-800/60 bg-ink-950/60 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider"
                    >
                      <span className="text-signal-primary"
                      >{isEnglish ? 'Original' : '원문'}</span>
                      <span className="text-ink-700"
                      >LEFT</span>
                    </div>
                    <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-ink-200"
                    >
                      <HighlightedText text={p.globalText} terms={p.globalTerms} />
                    </p>
                    {!isEnglish && (
                      <p className="mt-3 border-l border-ink-800 pl-3 text-sm leading-relaxed text-ink-500"
                      >
                        <HighlightedText text={p.globalTextKo} terms={p.globalKoTerms} />
                      </p>
                    )}
                  </div>

                  <div className="hidden items-center justify-center lg:flex"
                  >
                    <span className="rounded-full border border-signal-success/20 bg-signal-success/10 px-2.5 py-1 text-[11px] font-mono text-signal-success"
                    >ECHO</span>
                  </div>

                  <div className="rounded-xl border border-ink-800/60 bg-ink-950/60 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider"
                    >
                      <span className="text-signal-secondary"
                      >{isEnglish ? 'Korean implementation' : '한국 실행'}</span>
                      <span className="text-ink-700"
                      >RIGHT</span>
                    </div>
                    <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-ink-200"
                    >
                      <HighlightedText text={p.koreanText} terms={p.koreanTerms} />
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5"
                >
                  <span className="mr-1 text-[11px] font-mono uppercase text-ink-600"
                  >{isEnglish ? 'Matched' : '매칭'}</span>
                  {p.conceptTerms.map(term => (
                    <span key={term} className="rounded bg-ink-800/60 px-2 py-1 text-xs text-ink-400 border border-ink-800/40"
                    >{term}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Secondary Analytics ── */}
        <details className="group surface-elevated"
        >
          <summary className="cursor-pointer list-none px-4 sm:px-6 py-5"
          >
            <div className="flex items-center justify-between gap-4"
            >
              <div>
                <h2 className="text-base font-semibold text-ink-100"
                >{isEnglish ? 'Secondary Analytics' : '보조 분석'}</h2>
                <p className="text-sm text-ink-500 mt-1 leading-relaxed"
                >
                  {isEnglish ? 'Timeline, category breakdown, flows, gaps, and network coverage.' : '타임라인, 카테고리, 흐름, 결함, 네트워크 커버리지.'}
                </p>
              </div>
              <span className="text-xs text-ink-600 font-mono group-open:hidden"
              >OPEN</span>
              <span className="hidden text-xs text-ink-600 font-mono group-open:inline"
              >CLOSE</span>
            </div>
          </summary>

          <div className="border-t border-ink-800/60 px-4 sm:px-6 py-5 sm:py-6 space-y-6 sm:space-y-8"
          >
            {/* Echo Timeline */}
            <section className="surface p-4 sm:p-5"
            >
              <h2 className="text-base font-semibold text-ink-100 mb-1"
              >
                {isEnglish ? 'Echo Activity Timeline' : '패턴 활동 타임라인'}
              </h2>
              <p className="text-sm text-ink-500 mb-5 leading-relaxed"
              >
                {isEnglish
                  ? 'How many patterns are active in each year, based on their year ranges.'
                  : '각 연도에 활성인 패턴 수, 연도 범위 기준.'}
              </p>
              <TimelineBarChart data={timelineData} />
            </section>

            {/* Category Breakdown */}
            <section className="surface p-4 sm:p-5"
            >
              <h2 className="text-base font-semibold text-ink-100 mb-1"
              >
                {isEnglish ? 'Category Breakdown' : '카테고리 분석'}
              </h2>
              <p className="text-sm text-ink-500 mb-5 leading-relaxed"
              >
                {isEnglish
                  ? 'Evidence-tier mix per governance domain.'
                  : '거버넌스 도메인별 증거 등급 구성.'}
              </p>
              <div className="space-y-4"
              >
                {categoryBreakdown.map(cat => (
                  <div key={cat.id} className="grid gap-2 sm:gap-4 md:grid-cols-[160px_1fr_64px] md:items-center"
                  >
                    <Link href={`/tracker?category=${cat.id}`}
                      className="text-sm text-ink-300 hover:text-signal-primary font-medium transition-colors md:truncate"
                    >
                      {isEnglish ? cat.labelEn : cat.labelKo}
                    </Link>
                    <div className="flex gap-2 items-center"
                    >
                      <div className="flex-1 h-3.5 bg-ink-800 rounded-full overflow-hidden flex"
                      >
                        {cat.tierA > 0 && <div className="h-full bg-signal-success" style={{ width: `${(cat.tierA / cat.count) * 100}%` }} title={`A ${cat.tierA}`} />}
                        {cat.tierB > 0 && <div className="h-full bg-signal-secondary" style={{ width: `${(cat.tierB / cat.count) * 100}%` }} title={`B ${cat.tierB}`} />}
                        {cat.tierC > 0 && <div className="h-full bg-signal-warning" style={{ width: `${(cat.tierC / cat.count) * 100}%` }} title={`C ${cat.tierC}`} />}
                        {cat.tierD > 0 && <div className="h-full bg-ink-600" style={{ width: `${(cat.tierD / cat.count) * 100}%` }} title={`D ${cat.tierD}`} />}
                      </div>
                      <span className="text-xs text-ink-600 font-mono w-12 shrink-0 font-mono-num"
                      >{cat.verified} ✓</span>
                    </div>
                    <div className="text-sm text-ink-400 font-mono font-mono-num md:text-right"
                    >{cat.count}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-xs text-ink-600"
              >
                <span className="flex items-center gap-1.5"
                ><span className="w-3 h-3 bg-signal-success rounded-full inline-block" /> {isEnglish ? 'Tier A' : 'A등급'}</span>
                <span className="flex items-center gap-1.5"
                ><span className="w-3 h-3 bg-signal-secondary rounded-full inline-block" /> {isEnglish ? 'Tier B' : 'B등급'}</span>
                <span className="flex items-center gap-1.5"
                ><span className="w-3 h-3 bg-signal-warning rounded-full inline-block" /> {isEnglish ? 'Tier C' : 'C등급'}</span>
                <span className="flex items-center gap-1.5"
                ><span className="w-3 h-3 bg-ink-600 rounded-full inline-block" /> {isEnglish ? 'Tier D' : 'D등급'}</span>
                <span>✓ = {isEnglish ? 'verified' : '검증'}</span>
              </div>
            </section>

            {/* Top 5 Strongest Echoes */}
            <section className="surface p-4 sm:p-5"
            >
              <h2 className="text-base font-semibold text-ink-100 mb-1"
              >
                {isEnglish ? 'Strongest Echoes' : '가장 강한 패턴'}
              </h2>
              <p className="text-sm text-ink-500 mb-5 leading-relaxed"
              >
                {isEnglish
                  ? 'Top 5 by evidence tier — the best-documented cases of global→Korean translation.'
                  : '증거 등급 상위 5개 — 글로벌→한국 번역이 가장 잘 기록된 사례.'}
              </p>
              <div className="space-y-2"
              >
                {topEchoes.map((p, i) => (
                  <Link key={p.id} href={`/pattern/${p.id}`}
                    className="flex flex-col gap-3 p-4 rounded-xl border border-ink-800/60 hover:border-signal-primary/25 hover:bg-ink-800/30 transition-all group sm:flex-row sm:items-center sm:gap-5"
                  >
                    <span className="text-ink-600 font-mono text-base w-8 font-mono-num"
                    >#{i + 1}</span>
                    <div className="flex-1 min-w-0"
                    >
                      <p className="text-ink-100 font-medium text-sm"
                      >{p.echoTitle || p.topic}</p>
                      {p.matchedConcepts.length > 0 && (
                      <p className="text-sm text-ink-500 mt-1 line-clamp-2"
                        >
                          {p.matchedConcepts[0].global} → {p.matchedConcepts[0].korean}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 shrink-0"
                    >
                      <TierBadge tier={p.confidenceTier} showLabel />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Origin→Category Heatmap */}
            <section className="surface p-4 sm:p-5"
            >
              <h2 className="text-base font-semibold text-ink-100 mb-1"
              >
                {isEnglish ? 'Origin → Category Flow' : '기원 → 카테고리 흐름'}
              </h2>
              <p className="text-sm text-ink-500 mb-5 leading-relaxed"
              >
                {isEnglish
                  ? 'Which global institutions influence which Korean governance domains? Darker = more patterns.'
                  : '어떤 글로벌 기관이 어떤 한국 거버넌스 도메인에 영향을 미치는가? 진할수록 더 많은 패턴.'}
              </p>
              <div className="overflow-x-auto"
              >
                <table className="w-full text-sm"
                >
                  <thead>
                    <tr>
                      <th className="text-left text-[11px] text-ink-600 font-mono uppercase pb-3 pr-4"
                      >{isEnglish ? 'Origin ↓  Category →' : '기원 ↓  카테고리 →'}</th>
                      {originCategoryFlow.categories.map(catId => {
                        const cat = ECHO_CATEGORIES.find(c => c.id === catId);
                        return <th key={catId} className="text-center text-[11px] text-ink-500 font-mono pb-3 px-2"
                        >{cat ? (isEnglish ? cat.labelEn : cat.labelKo) : catId}</th>;
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {originCategoryFlow.origins.map(origin => (
                      <tr key={origin}
                      >
                        <td className="text-ink-400 font-mono pr-4 py-2 truncate max-w-[160px] text-sm"
                        >{origin}</td>
                        {originCategoryFlow.categories.map(catId => {
                          const val = originCategoryFlow.matrix[origin]?.[catId] || 0;
                          const maxVal = 5;
                          const opacity = val === 0 ? 0 : Math.min(val / maxVal, 1) * 0.8 + 0.15;
                          return (
                            <td key={catId} className="text-center py-2 px-2"
                            >
                              <div
                                className="w-10 h-10 rounded-lg mx-auto flex items-center justify-center text-sm font-mono"
                                style={{ backgroundColor: val === 0 ? 'rgb(12,18,32)' : `rgba(56,189,248,${opacity})` }}
                              >
                                <span className={val === 0 ? 'text-ink-700' : val >= 3 ? 'text-ink-950' : 'text-white'}>{val || ''}</span>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Two-column: Origins + Mechanisms */}
            <div className="grid gap-4 lg:grid-cols-2"
            >
              <section className="surface p-4 sm:p-5"
              >
                <h2 className="text-base font-semibold text-ink-100 mb-1"
                >
                  {isEnglish ? 'Origin Distribution' : '기원 분포'}
                </h2>
                <p className="text-sm text-ink-500 mb-4 leading-relaxed"
                >
                  {isEnglish
                    ? 'Which global institutions drive the most Korean echoes?'
                    : '어떤 글로벌 기관이 가장 많은 한국 패턴을 유도하는가?'}
                </p>
                <div className="space-y-3"
                >
                  {originDist.map(([origin, count]) => (
                    <div key={origin} className="grid gap-1 sm:grid-cols-[6rem_1fr_2rem] sm:items-center sm:gap-3"
                    >
                      <span className="text-sm text-ink-400 truncate font-mono"
                      >{origin}</span>
                      <div className="flex-1 h-2.5 bg-ink-800 rounded-full overflow-hidden"
                      >
                        <div className="h-full bg-signal-primary rounded-full" style={{ width: `${(count / maxOriginCount) * 100}%` }} />
                      </div>
                      <span className="text-sm text-ink-400 font-mono sm:text-right font-mono-num"
                      >{count}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="surface p-4 sm:p-5"
              >
                <h2 className="text-base font-semibold text-ink-100 mb-1"
                >
                  {isEnglish ? 'Influence Mechanisms' : '영향 메커니즘'}
                </h2>
                <p className="text-sm text-ink-500 mb-4 leading-relaxed"
                >
                  {isEnglish
                    ? 'How does global governance language enter Korean policy?'
                    : '글로벌 거버넌스 문구는 어떻게 한국 정책에 들어오는가?'}
                </p>
                <div className="space-y-3"
                >
                  {mechanismDist.map(([mech, count]) => (
                    <div key={mech} className="grid gap-1 sm:grid-cols-[8rem_1fr_2rem] sm:items-center sm:gap-3"
                    >
                      <span className="text-sm text-ink-400 truncate"
                      >{mech}</span>
                      <div className="flex-1 h-2.5 bg-ink-800 rounded-full overflow-hidden"
                      >
                        <div className="h-full bg-signal-secondary rounded-full" style={{ width: `${(count / maxMechCount) * 100}%` }} />
                      </div>
                      <span className="text-sm text-ink-400 font-mono sm:text-right font-mono-num"
                      >{count}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Two-column: Coverage Gaps + Soft Law */}
            <div className="grid gap-4 lg:grid-cols-2"
            >
              <section className="surface border-signal-warning/20 p-4 sm:p-5"
              >
                <h2 className="text-base font-semibold text-ink-100 mb-1"
                >
                  {isEnglish ? 'Coverage Gaps' : '커버리지 결함'}
                </h2>
                <p className="text-sm text-ink-500 mb-4 leading-relaxed"
                >
                  {isEnglish
                    ? 'Where matched concepts, verification, or confidence data are missing.'
                    : '매칭 개념·검증·신뢰도 데이터가 누락된 곳.'}
                </p>
                {coverageGaps.length === 0 ? (
                  <p className="text-sm text-ink-500"
                  >{isEnglish ? 'No gaps detected.' : '결함 없음.'}</p>
                ) : (
                  <div className="space-y-2"
                  >
                    {coverageGaps.map(gap => (
                      <div key={gap.id} className="flex flex-wrap items-center gap-2 sm:gap-3 p-3 rounded-lg border border-ink-800/60 bg-ink-900/30"
                      >
                        <span className="text-sm text-ink-300 font-medium"
                        >{isEnglish ? gap.labelEn : gap.labelKo}</span>
                        <span className="text-xs text-ink-600 font-mono"
                        >{gap.count} {isEnglish ? 'patterns' : '패턴'}</span>
                        <div className="flex-1" />
                        <div className="flex gap-1.5"
                        >
                          {gap.gap === 'no-concepts' && (
                            <span className="badge badge-warning"
                            >no concepts</span>
                          )}
                          {gap.gap === 'partial' && (
                            <>
                              {(gap.unverified ?? 0) > 0 && <span className="badge badge-warning"
                              >{gap.unverified} unverified</span>}
                              {(gap.noConf ?? 0) > 0 && <span className="badge badge-warning"
                              >{gap.noConf} no conf</span>}
                              {(gap.noConcepts ?? 0) > 0 && <span className="badge badge-warning"
                              >{gap.noConcepts} no MC</span>}
                            </>
                          )}
                          {gap.gap === 'empty' && (
                            <span className="badge badge-muted"
                            >empty</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="surface p-4 sm:p-5"
              >
                <h2 className="text-base font-semibold text-ink-100 mb-1"
                >
                  {isEnglish ? 'Soft Law Classification' : '소프트 로 분류'}
                </h2>
                <p className="text-sm text-ink-500 mb-4 leading-relaxed"
                >
                  {isEnglish
                    ? 'What type of international instrument drives each echo?'
                    : '각 패턴을 유도하는 국제 규범 유형은?'}
                </p>
                <div className="space-y-3"
                >
                  {softLawTypes.map(([type, count]) => (
                    <div key={type} className="flex items-center gap-3"
                    >
                      <span className="text-sm text-ink-400 flex-1 truncate"
                      >{type}</span>
                      <span className="text-sm text-ink-400 font-mono font-mono-num"
                      >{count}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Kelly Network Coverage */}
            <section className="surface p-4 sm:p-5"
            >
              <h2 className="text-base font-semibold text-ink-100 mb-1"
              >
                {isEnglish ? 'Kelly Network Coverage' : 'Kelly 네트워크 커버리지'}
              </h2>
              <p className="text-sm text-ink-500 mb-5 leading-relaxed"
              >
                {isEnglish
                  ? 'Which of the ten Kelly governance network lanes appear most in tracked patterns.'
                  : '추적 패턴에서 Kelly 10개 거버넌스 네트워크 레인 중 어느 것이 가장 많이 나타나는지.'}
              </p>
              <div className="space-y-3"
              >
                {networkAnalysis.slice(0, 10).map(net => (
                  <div key={net.network} className="grid gap-1 sm:grid-cols-[10rem_1fr_3rem] sm:items-center sm:gap-4"
                  >
                    <div className="text-ink-400 text-sm font-mono"
                    >{net.network}</div>
                    <div className="flex-1 h-3 bg-ink-800 rounded-full overflow-hidden"
                    >
                      <div className="h-full bg-signal-success rounded-full" style={{ width: `${net.percentage}%` }} />
                    </div>
                    <div className="sm:text-right"
                    >
                      <span className="text-ink-300 font-mono text-sm font-mono-num"
                      >{net.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </details>
      </div>
    </div>
  );
}
