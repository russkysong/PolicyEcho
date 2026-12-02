'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, TrendingUp, AlertTriangle, Radio, Target, Clock } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import {
  predictedPatterns,
  predictedCategoryLabel,
  LIKELIHOOD_RANK,
  type PredictedLikelihood,
  type PredictedPattern,
} from '@/app/lib/predictedPatterns';

function hostLabel(url: string): string {
  try {
    return decodeURIComponent(new URL(url).hostname.replace(/^www\./, ''));
  } catch {
    return url.slice(0, 32);
  }
}

/* Colour-graded likelihood badge — very high = amber high-signal, stepping down to muted. */
const LIKELIHOOD_META: Record<
  PredictedLikelihood,
  { labelEn: string; labelKo: string; cls: string }
> = {
  'very high': {
    labelEn: 'Very high',
    labelKo: '매우 높음',
    cls: 'text-signal-secondary bg-signal-secondary/12 border-signal-secondary/35',
  },
  high: {
    labelEn: 'High',
    labelKo: '높음',
    cls: 'text-signal-warning bg-signal-warning/10 border-signal-warning/30',
  },
  medium: {
    labelEn: 'Medium',
    labelKo: '중간',
    cls: 'text-ink-300 bg-ink-800/60 border-ink-700/60',
  },
};

const LIKELIHOOD_ORDER: PredictedLikelihood[] = ['very high', 'high', 'medium'];

function Breadcrumb() {
  const { isEnglish } = useLocale();
  return (
    <nav className="flex items-center gap-2 text-xs mb-5">
      <Link href="/" className="text-ink-500 hover:text-signal-primary">
        {isEnglish ? 'Home' : '홈'}
      </Link>
      <span className="text-ink-800">/</span>
      <span className="text-ink-500">{isEnglish ? 'Forecast' : '예측'}</span>
    </nav>
  );
}

function SourceLinks({
  label,
  urls,
}: {
  label: string;
  urls: string[];
}) {
  if (urls.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono leading-relaxed">
      <span className="inline-flex items-center gap-1.5 text-ink-600 uppercase tracking-wider">
        <ExternalLink className="w-3 h-3" />
        {label}
      </span>
      {urls.map((url, i) => (
        <a
          key={`${url}-${i}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-signal-primary hover:underline break-all"
        >
          {hostLabel(url)}
        </a>
      ))}
    </div>
  );
}

function LikelihoodBadge({ likelihood }: { likelihood: PredictedLikelihood }) {
  const { isEnglish } = useLocale();
  const meta = LIKELIHOOD_META[likelihood];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2 py-1 rounded border ${meta.cls}`}
      title={isEnglish ? 'Forecast likelihood — not a probability, an analyst estimate.' : '예측 가능성 — 확률이 아닌 분석가 추정치.'}
    >
      <TrendingUp className="w-3 h-3" />
      {isEnglish ? meta.labelEn : meta.labelKo}
    </span>
  );
}

function ForecastCard({ pattern }: { pattern: PredictedPattern }) {
  const { isEnglish } = useLocale();
  const p = pattern.prediction;

  return (
    <article className="evidence-card p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col items-start gap-3 mb-4 sm:flex-row sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-secondary/70" />
            {isEnglish ? 'Forecast' : '예측'}
          </span>
          <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500">
            {predictedCategoryLabel(pattern.echoCategory, isEnglish)}
          </span>
        </div>
        <LikelihoodBadge likelihood={p.likelihood} />
      </div>

      <h3 className="text-base sm:text-lg font-bold text-ink-100 leading-snug mb-4">
        {pattern.topic}
      </h3>

      {/* Global trend */}
      <div className="mb-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-1.5">
          {isEnglish ? 'Global trend' : '글로벌 추세'}
        </div>
        <p className="text-sm sm:text-[0.9375rem] text-ink-300 leading-relaxed">{pattern.globalTrend}</p>
        {pattern.echoOrigin.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {pattern.echoOrigin.map(origin => (
              <span key={origin} className="badge badge-secondary">
                {origin}
              </span>
            ))}
          </div>
        )}
        <div className="mt-2.5">
          <SourceLinks label={isEnglish ? 'Trend sources' : '추세 출처'} urls={pattern.globalEvidence} />
        </div>
      </div>

      {/* De facto adoption — the compelling "already here via foreign rails" evidence */}
      <div className="mb-4 rounded-xl border border-signal-primary/25 bg-signal-primary/[0.05] p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-signal-primary mb-2">
          <Radio className="w-3 h-3" />
          {isEnglish ? 'Already happening — via foreign rails' : '이미 진행 중 — 해외 경로로'}
        </div>
        <p className="text-sm sm:text-[0.9375rem] text-ink-200 leading-relaxed">{pattern.defactoAdoption}</p>
        <div className="mt-2.5">
          <SourceLinks
            label={isEnglish ? 'De-facto evidence' : '사실상 증거'}
            urls={pattern.defactoEvidence}
          />
        </div>
      </div>

      {/* Domestic gap — what Korean law hasn't done */}
      <div className="mb-4 rounded-xl border border-ink-800/60 bg-ink-950/50 p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-500 mb-2">
          <AlertTriangle className="w-3 h-3" />
          {isEnglish ? 'The domestic gap' : '국내 공백'}
        </div>
        <p className="text-sm sm:text-[0.9375rem] text-ink-300 leading-relaxed">{pattern.domesticGapText}</p>
        <div className="mt-2.5">
          <SourceLinks
            label={isEnglish ? 'Gap sources' : '공백 출처'}
            urls={pattern.domesticGapEvidence}
          />
        </div>
      </div>

      {/* Prediction block */}
      <div className="pt-4 border-t border-ink-900/60">
        <div className="text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-2.5">
          {isEnglish ? 'The forecast — reasoning' : '예측 — 근거'}
        </div>
        <p className="text-sm sm:text-[0.9375rem] text-ink-300 leading-relaxed">{p.rationale}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-ink-800/60 bg-ink-900/30 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-1.5">
              <Target className="w-3 h-3" />
              {isEnglish ? 'Expected vector' : '예상 경로'}
            </div>
            <p className="text-sm text-ink-400 leading-relaxed">{p.expectedVector}</p>
          </div>
          <div className="rounded-lg border border-ink-800/60 bg-ink-900/30 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-1.5">
              <Clock className="w-3 h-3" />
              {isEnglish ? 'Estimated window' : '예상 시기'}
            </div>
            <p className="text-sm text-ink-200 font-mono">{p.estimatedWindow}</p>
          </div>
        </div>

        {p.watchSignals.length > 0 && (
          <div className="mt-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-2">
              {isEnglish ? 'Watch signals' : '주시 신호'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {p.watchSignals.map((signal, i) => (
                <span
                  key={i}
                  className="rounded bg-ink-800/60 px-2.5 py-1.5 text-xs text-ink-400 border border-ink-800/40 leading-snug"
                >
                  {signal}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function ForecastContent() {
  const { isEnglish } = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const p of predictedPatterns) seen.add(p.echoCategory);
    return [...seen];
  }, []);

  const counts = useMemo(() => {
    const map = new Map<PredictedLikelihood, number>();
    for (const p of predictedPatterns) {
      const k = p.prediction.likelihood;
      map.set(k, (map.get(k) ?? 0) + 1);
    }
    return map;
  }, []);

  const visible = useMemo(() => {
    const filtered =
      activeCategory === 'all'
        ? predictedPatterns
        : predictedPatterns.filter(p => p.echoCategory === activeCategory);
    return [...filtered].sort(
      (a, b) => LIKELIHOOD_RANK[a.prediction.likelihood] - LIKELIHOOD_RANK[b.prediction.likelihood]
    );
  }, [activeCategory]);

  // Group the visible set by likelihood, very high first.
  const groups = useMemo(() => {
    return LIKELIHOOD_ORDER.map(level => ({
      level,
      items: visible.filter(p => p.prediction.likelihood === level),
    })).filter(g => g.items.length > 0);
  }, [visible]);

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]">
      <header className="px-4 sm:px-6 pt-8 sm:pt-12 pb-6 sm:pb-8 max-w-7xl mx-auto">
        <Breadcrumb />
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-signal-secondary" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
            {isEnglish ? 'Not-yet echoes' : '아직 아닌 패턴'}
          </span>
        </div>
        <h1 className="max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-100 leading-tight sm:leading-[1.1]">
          {isEnglish ? (
            <>
              What Korean law hasn’t codified <span className="text-signal-secondary">yet</span>.
            </>
          ) : (
            <>
              한국 법이 <span className="text-signal-secondary">아직</span> 성문화하지 않은 것.
            </>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-readable-sm text-ink-400">
          {isEnglish
            ? 'The practice is already here — arriving through foreign platforms and global standards. Korean domestic law hasn’t caught up. That gap is what these forecasts read as codification pressure.'
            : '관행은 이미 여기 있습니다 — 해외 플랫폼과 글로벌 표준을 통해 들어옵니다. 한국 국내법은 아직 따라잡지 못했습니다. 그 공백이 성문화 압력으로 읽힙니다.'}
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 space-y-5 sm:space-y-6">
        {/* Epistemic caveat — these are forecasts, not confirmed law. */}
        <div className="rounded-xl border border-signal-warning/25 bg-signal-warning/[0.04] p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-signal-warning shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-ink-200 leading-relaxed font-medium">
              {isEnglish
                ? 'These are forecasts, not law.'
                : '이것들은 예측이며, 법이 아닙니다.'}
            </p>
            <p className="text-sm text-ink-400 leading-relaxed mt-1">
              {isEnglish
                ? `None of the ${predictedPatterns.length} items below is enacted Korean law. Each is a hypothesis that a global trend — already reaching Koreans through foreign rails — will eventually be codified domestically. Every prediction shows its reasoning, evidence, and the signals to watch. Open the sources and judge the gap yourself.`
                : `아래 ${predictedPatterns.length}개 항목 중 어느 것도 제정된 한국 법이 아닙니다. 각 항목은 이미 해외 경로로 한국인에게 도달한 글로벌 추세가 국내에서 성문화될 것이라는 가설입니다. 모든 예측은 근거·증거·주시 신호를 함께 제시합니다. 출처를 열어 공백을 직접 판단하세요.`}
            </p>
          </div>
        </div>

        {/* Likelihood summary */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {LIKELIHOOD_ORDER.map(level => {
            const meta = LIKELIHOOD_META[level];
            return (
              <div key={level} className="evidence-card p-4">
                <div className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2 py-1 rounded border ${meta.cls} mb-2`}>
                  {isEnglish ? meta.labelEn : meta.labelKo}
                </div>
                <div className="text-2xl font-bold text-ink-100 font-mono">{counts.get(level) ?? 0}</div>
                <div className="text-sm text-ink-600 font-mono mt-1">
                  {isEnglish ? 'forecasts' : '예측'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Category filter — mirrors the tracker tab styling */}
        <div className="surface p-1.5 w-fit max-w-full overflow-x-auto">
          <div className="flex gap-1">
            {['all', ...categories].map(cat => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'bg-signal-primary/10 text-signal-primary border border-signal-primary/20'
                      : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800/40 border border-transparent'
                  }`}
                >
                  {cat === 'all'
                    ? isEnglish
                      ? 'All'
                      : '전체'
                    : predictedCategoryLabel(cat, isEnglish)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped forecast cards */}
        {groups.map(group => {
          const meta = LIKELIHOOD_META[group.level];
          return (
            <section key={group.level} className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2 py-1 rounded border ${meta.cls}`}>
                  {isEnglish ? meta.labelEn : meta.labelKo} {isEnglish ? 'likelihood' : '가능성'}
                </span>
                <span className="text-xs text-ink-600 font-mono">
                  {group.items.length} {isEnglish ? 'forecasts' : '예측'}
                </span>
                <div className="flex-1 h-px bg-ink-900/60" />
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                {group.items.map(p => (
                  <ForecastCard key={p.id} pattern={p} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
