'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Layers,
  LayoutGrid,
  CalendarRange,
  Shield,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  ArrowRight,
  Filter,
} from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import TierBadge from '@/components/TierBadge';
import type { PatternListItem } from '@/lib/patterns-list';
import type { ConfidenceTier } from '@/lib/confidence-tier';
import { GalleryChipSkeletonGrid } from '@/components/SkeletonCard';

type GalleryMode = 'deck' | 'tiers' | 'mosaic' | 'years';

const MODES: Array<{
  id: GalleryMode;
  labelEn: string;
  labelKo: string;
  descEn: string;
  descKo: string;
  icon: typeof Layers;
}> = [
  {
    id: 'deck',
    labelEn: 'Deck',
    labelKo: '덱',
    descEn: 'One pattern at a time — swipe or arrow keys.',
    descKo: '한 장씩 — 스와이프 또는 화살표 키.',
    icon: Layers,
  },
  {
    id: 'tiers',
    labelEn: 'Evidence walls',
    labelKo: '증거 벽',
    descEn: 'A / B / C / D columns by confidence tier.',
    descKo: '신뢰도 등급 A·B·C·D 열.',
    icon: Shield,
  },
  {
    id: 'mosaic',
    labelEn: 'Origin mosaic',
    labelKo: '기원 모자이크',
    descEn: 'Tiles by global origin institution.',
    descKo: '글로벌 기원 기관별 타일.',
    icon: LayoutGrid,
  },
  {
    id: 'years',
    labelEn: 'Year strip',
    labelKo: '연도 띠',
    descEn: 'Scroll the corpus as a timeline of year ranges.',
    descKo: '연도 구간으로 코퍼스를 훑기.',
    icon: CalendarRange,
  },
];

const TIER_ORDER: ConfidenceTier[] = ['A', 'B', 'C', 'D'];

function titleOf(p: PatternListItem): string {
  return p.echoTitle || p.topic;
}

function extractYears(p: PatternListItem): number[] {
  const raw = `${p.yearRange ?? ''} ${p.date ?? ''}`;
  const years = [...raw.matchAll(/\b(19|20)\d{2}\b/g)].map((m) => Number(m[0]));
  return [...new Set(years)].sort((a, b) => a - b);
}

function PatternChip({ p, isEnglish }: { p: PatternListItem; isEnglish: boolean }) {
  return (
    <Link
      href={`/pattern/${p.id}`}
      className="group block rounded-lg border border-ink-800/80 bg-vault-surface/60 hover:border-signal-primary/40 hover:bg-signal-primary/5 transition-colors p-3 min-h-[88px] focus-ring"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <TierBadge tier={(p.confidenceTier as ConfidenceTier) || 'D'} />
        <span className="text-[10px] font-mono text-ink-600 truncate max-w-[40%]">
          {(p.echoOrigin ?? p.agendaTags ?? []).slice(0, 2).join(' · ') || '—'}
        </span>
      </div>
      <div className="text-sm font-medium text-ink-100 leading-snug line-clamp-2 group-hover:text-signal-primary transition-colors">
        {titleOf(p)}
      </div>
      <div className="mt-1 text-[11px] text-ink-500 line-clamp-1">
        {isEnglish ? p.globalText : p.koreanText || p.globalTextKo}
      </div>
    </Link>
  );
}

function DeckView({
  patterns,
  isEnglish,
}: {
  patterns: PatternListItem[];
  isEnglish: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [tierFilter, setTierFilter] = useState<ConfidenceTier | 'all'>('all');

  const pool = useMemo(() => {
    if (tierFilter === 'all') return patterns;
    return patterns.filter((p) => p.confidenceTier === tierFilter);
  }, [patterns, tierFilter]);

  useEffect(() => {
    setIdx(0);
  }, [tierFilter, pool.length]);

  const go = useCallback(
    (delta: number) => {
      if (!pool.length) return;
      setIdx((i) => (i + delta + pool.length) % pool.length);
    },
    [pool.length],
  );

  const shuffle = useCallback(() => {
    if (pool.length < 2) return;
    let next = Math.floor(Math.random() * pool.length);
    if (next === idx) next = (next + 1) % pool.length;
    setIdx(next);
  }, [pool.length, idx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'j') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'k') {
        e.preventDefault();
        go(-1);
      } else if (e.key === 'r') {
        e.preventDefault();
        shuffle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, shuffle]);

  // Touch swipe
  useEffect(() => {
    let startX = 0;
    const el = document.getElementById('gallery-deck-card');
    if (!el) return;
    const onStart = (e: TouchEvent) => {
      startX = e.touches[0]?.clientX ?? 0;
    };
    const onEnd = (e: TouchEvent) => {
      const endX = e.changedTouches[0]?.clientX ?? 0;
      const dx = endX - startX;
      if (Math.abs(dx) < 48) return;
      go(dx < 0 ? 1 : -1);
    };
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchend', onEnd);
    };
  }, [go, idx]);

  if (!pool.length) {
    return (
      <p className="text-sm text-ink-500 py-16 text-center">
        {isEnglish ? 'No patterns in this filter.' : '이 필터에 패턴이 없습니다.'}
      </p>
    );
  }

  const p = pool[Math.min(idx, pool.length - 1)];
  const global = isEnglish ? p.globalText : p.globalTextKo || p.globalText;
  const korean = p.koreanText;
  const concepts = (p.matchedConcepts ?? []).slice(0, 4);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Filter className="w-3.5 h-3.5 text-ink-500" />
        {(['all', ...TIER_ORDER] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tierFilter === t}
            onClick={() => setTierFilter(t)}
            className={`text-[11px] font-mono px-2 py-1 rounded border transition-colors focus-ring ${
              tierFilter === t
                ? 'border-signal-primary/40 text-signal-primary bg-signal-primary/10'
                : 'border-ink-800 text-ink-500 hover:text-ink-300'
            }`}
          >
            {t === 'all' ? (isEnglish ? 'All tiers' : '전체 등급') : t}
          </button>
        ))}
        <span className="ml-auto text-[11px] font-mono text-ink-600">
          {idx + 1} / {pool.length}
        </span>
      </div>

      <article
        id="gallery-deck-card"
        className="surface-elevated rounded-xl border border-ink-800/80 p-5 sm:p-7 select-none touch-pan-y"
      >
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <TierBadge tier={(p.confidenceTier as ConfidenceTier) || 'D'} showLabel />
          {(p.echoCategory || p.agendaTags?.[0]) && (
            <span className="badge badge-muted">{p.echoCategory || p.agendaTags?.[0]}</span>
          )}
          <span className="text-[11px] font-mono text-ink-600">{p.yearRange || p.date}</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-ink-100 leading-tight mb-5">
          {titleOf(p)}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-lg bg-ink-950/40 border border-ink-800/60 p-3.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-500 mb-2">
              {isEnglish ? 'Global' : '글로벌'}
            </div>
            <p className="text-sm text-ink-300 leading-relaxed">{global}</p>
          </div>
          <div className="rounded-lg bg-ink-950/40 border border-ink-800/60 p-3.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-500 mb-2">
              {isEnglish ? 'Korean echo' : '한국 에코'}
            </div>
            <p className="text-sm text-ink-300 leading-relaxed">{korean}</p>
          </div>
        </div>

        {concepts.length > 0 && (
          <div className="mb-5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-500 mb-2">
              {isEnglish ? 'Matched wording' : '매칭 표현'}
            </div>
            <ul className="space-y-1.5">
              {concepts.map((c, i) => (
                <li key={i} className="text-xs text-ink-400 flex gap-2">
                  <span className="text-signal-secondary shrink-0">↔</span>
                  <span>
                    <span className="text-ink-200">{c.global}</span>
                    <span className="text-ink-600"> · </span>
                    <span className="text-ink-200">{c.korean}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <Link href={`/pattern/${p.id}`} className="btn btn-primary text-sm inline-flex items-center gap-1.5">
            {isEnglish ? 'Full evidence' : '전체 증거'}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {p.globalSource && (
            <a
              href={p.globalSource}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost text-sm"
            >
              {isEnglish ? 'Global source' : '글로벌 출처'}
            </a>
          )}
          {p.koreanSource && (
            <a
              href={p.koreanSource}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost text-sm"
            >
              {isEnglish ? 'Korean source' : '한국 출처'}
            </a>
          )}
        </div>
      </article>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(-1)} aria-label={isEnglish ? 'Previous pattern' : '이전 패턴'} className="btn btn-ghost inline-flex items-center gap-1 min-h-[44px] focus-ring">
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          {isEnglish ? 'Prev' : '이전'}
        </button>
        <button type="button" onClick={shuffle} aria-label={isEnglish ? 'Shuffle patterns' : '패턴 섞기'} className="btn btn-ghost inline-flex items-center gap-1.5 min-h-[44px] focus-ring" title="R">
          <Shuffle className="w-4 h-4" aria-hidden="true" />
          {isEnglish ? 'Shuffle' : '섞기'}
        </button>
        <button type="button" onClick={() => go(1)} aria-label={isEnglish ? 'Next pattern' : '다음 패턴'} className="btn btn-ghost inline-flex items-center gap-1 min-h-[44px] focus-ring">
          {isEnglish ? 'Next' : '다음'}
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] text-ink-500 font-mono">
        {isEnglish ? 'Keys: ← → or J/K · R shuffle · swipe on mobile' : '키: ← → 또는 J/K · R 섞기 · 모바일 스와이프'}
      </p>
    </div>
  );
}

function TiersView({ patterns, isEnglish }: { patterns: PatternListItem[]; isEnglish: boolean }) {
  const byTier = useMemo(() => {
    const m: Record<ConfidenceTier, PatternListItem[]> = { A: [], B: [], C: [], D: [] };
    for (const p of patterns) {
      const t = (p.confidenceTier as ConfidenceTier) || 'D';
      (m[t] ?? m.D).push(p);
    }
    for (const t of TIER_ORDER) {
      m[t].sort((a, b) => (b.confidence ?? 0) - (a.confidence ?? 0));
    }
    return m;
  }, [patterns]);

  return (
    <div className="grid lg:grid-cols-4 gap-4">
      {TIER_ORDER.map((t) => (
        <section key={t} className="min-w-0">
          <header className="sticky top-14 z-10 mb-3 flex items-center gap-2 py-2 bg-vault-bg/90 backdrop-blur">
            <TierBadge tier={t} showLabel />
            <span className="text-[11px] font-mono text-ink-600">{byTier[t].length}</span>
          </header>
          <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
            {byTier[t].slice(0, 40).map((p) => (
              <PatternChip key={p.id} p={p} isEnglish={isEnglish} />
            ))}
            {byTier[t].length > 40 && (
              <Link href={`/tracker`} className="block text-center text-xs text-signal-primary py-2">
                {isEnglish ? `+${byTier[t].length - 40} more in Tracker` : `트래커에서 +${byTier[t].length - 40}개`}
              </Link>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

function MosaicView({ patterns, isEnglish }: { patterns: PatternListItem[]; isEnglish: boolean }) {
  const [active, setActive] = useState<string | null>(null);

  const origins = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patterns) {
      const tags = (p.echoOrigin?.length ? p.echoOrigin : p.agendaTags) ?? [];
      for (const o of tags.length ? tags : ['—']) {
        counts.set(o, (counts.get(o) ?? 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [patterns]);

  const filtered = useMemo(() => {
    if (!active) return [];
    return patterns.filter((p) => {
      const tags = (p.echoOrigin?.length ? p.echoOrigin : p.agendaTags) ?? [];
      return tags.includes(active) || (!tags.length && active === '—');
    });
  }, [patterns, active]);

  const max = origins[0]?.[1] ?? 1;

  return (
    <div>
      <p className="text-sm text-ink-400 mb-4">
        {isEnglish
          ? 'Click an origin tile to open its pattern set.'
          : '기원 타일을 눌러 해당 패턴 묶음을 엽니다.'}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {origins.slice(0, 48).map(([name, count]) => {
          const intensity = 0.12 + (count / max) * 0.55;
          const selected = active === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setActive(selected ? null : name)}
              className={`rounded-lg border px-3 py-2 text-left transition-all min-w-[96px] ${
                selected
                  ? 'border-signal-primary text-signal-primary'
                  : 'border-ink-800 text-ink-200 hover:border-ink-600'
              }`}
              style={{
                backgroundColor: selected
                  ? 'rgba(56, 189, 248, 0.12)'
                  : `rgba(56, 189, 248, ${intensity * 0.35})`,
              }}
            >
              <div className="text-sm font-medium truncate max-w-[140px]">{name}</div>
              <div className="text-[10px] font-mono text-ink-500">{count}</div>
            </button>
          );
        })}
      </div>

      {active && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-ink-100">
              {active}{' '}
              <span className="text-ink-500 font-mono text-sm">({filtered.length})</span>
            </h3>
            <button type="button" className="text-xs text-ink-500 hover:text-ink-300" onClick={() => setActive(null)}>
              {isEnglish ? 'Clear' : '닫기'}
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {filtered.map((p) => (
              <PatternChip key={p.id} p={p} isEnglish={isEnglish} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function YearsView({ patterns, isEnglish }: { patterns: PatternListItem[]; isEnglish: boolean }) {
  const buckets = useMemo(() => {
    const map = new Map<number, PatternListItem[]>();
    for (const p of patterns) {
      const years = extractYears(p);
      const key = years.length ? years[years.length - 1] : 0;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [patterns]);

  const max = Math.max(...buckets.map(([, list]) => list.length), 1);

  return (
    <div className="space-y-8">
      <div className="overflow-x-auto pb-2">
        <div className="flex items-end gap-1.5 min-w-max h-36 px-1">
          {buckets.map(([year, list]) => {
            const h = Math.max(8, Math.round((list.length / max) * 120));
            return (
              <a
                key={year || 'unk'}
                href={`#year-${year || 'unk'}`}
                className="group flex flex-col items-center gap-1 w-10"
                title={`${year || '?'}: ${list.length}`}
              >
                <span className="text-[10px] font-mono text-ink-600 opacity-0 group-hover:opacity-100">
                  {list.length}
                </span>
                <div
                  className="w-7 rounded-t bg-signal-primary/70 group-hover:bg-signal-primary transition-colors"
                  style={{ height: h }}
                />
                <span className="text-[10px] font-mono text-ink-500 rotate-0">
                  {year || '—'}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {buckets.map(([year, list]) => (
        <section key={year || 'unk'} id={`year-${year || 'unk'}`} className="scroll-mt-20">
          <h3 className="text-sm font-mono text-ink-400 mb-3 border-b border-ink-900 pb-2">
            {year || (isEnglish ? 'Unparsed date' : '연도 미파싱')}{' '}
            <span className="text-ink-600">· {list.length}</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {list.slice(0, 24).map((p) => (
              <PatternChip key={p.id} p={p} isEnglish={isEnglish} />
            ))}
          </div>
          {list.length > 24 && (
            <p className="mt-2 text-xs text-ink-600">
              {isEnglish ? `Showing 24 of ${list.length}` : `${list.length}개 중 24개 표시`}
            </p>
          )}
        </section>
      ))}
    </div>
  );
}

export default function GalleryContent() {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();
  const [mode, setMode] = useState<GalleryMode>('deck');

  return (
    <div className="min-h-[calc(100dvh-3.5rem)] max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-10">
      <nav className="flex items-center gap-2 text-xs mb-5">
        <Link href="/" className="text-ink-500 hover:text-signal-primary">
          {isEnglish ? 'Home' : '홈'}
        </Link>
        <span className="text-ink-800">/</span>
        <span className="text-ink-500">{isEnglish ? 'Gallery' : '갤러리'}</span>
      </nav>

      <div className="inline-flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
        <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
          {isEnglish ? 'Ways of seeing' : '보는 방식'}
        </span>
      </div>

      <h1 className="max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-100 leading-tight sm:leading-[1.1]">
        {isEnglish ? (
          <>
            Same corpus. <span className="text-signal-primary">Different lenses.</span>
          </>
        ) : (
          <>
            같은 코퍼스. <span className="text-signal-primary">다른 렌즈.</span>
          </>
        )}
      </h1>
      <p className="mt-4 max-w-2xl text-readable-sm text-ink-400">
        {isEnglish
          ? 'Deck, evidence walls, origin mosaic, and year strip — browse without drowning in the table.'
          : '덱·증거 벽·기원 모자이크·연도 띠 — 표에 빠지지 않고 훑기.'}
        {patterns.length > 0 && (
          <span className="text-ink-500"> · {patterns.length} {isEnglish ? 'patterns' : '패턴'}</span>
        )}
      </p>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label={isEnglish ? 'Gallery view mode' : '갤러리 보기 방식'}
      >
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`gallery-panel-${m.id}`}
              id={`gallery-tab-${m.id}`}
              onClick={() => setMode(m.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors min-h-[44px] focus-ring ${
                active
                  ? 'border-signal-primary/40 bg-signal-primary/10 text-signal-primary'
                  : 'border-ink-800 text-ink-400 hover:text-ink-200 hover:border-ink-600'
              }`}
              title={isEnglish ? m.descEn : m.descKo}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              {isEnglish ? m.labelEn : m.labelKo}
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-xs text-ink-500 mb-8">
        {isEnglish ? MODES.find((m) => m.id === mode)?.descEn : MODES.find((m) => m.id === mode)?.descKo}
      </p>

      {loading && patterns.length === 0 ? (
        <GalleryChipSkeletonGrid count={12} animateCount={10} />
      ) : (
        <div
          role="tabpanel"
          id={`gallery-panel-${mode}`}
          aria-labelledby={`gallery-tab-${mode}`}
        >
          {mode === 'deck' ? (
            <DeckView patterns={patterns} isEnglish={isEnglish} />
          ) : mode === 'tiers' ? (
            <TiersView patterns={patterns} isEnglish={isEnglish} />
          ) : mode === 'mosaic' ? (
            <MosaicView patterns={patterns} isEnglish={isEnglish} />
          ) : (
            <YearsView patterns={patterns} isEnglish={isEnglish} />
          )}
        </div>
      )}

      <div className="mt-12 pt-6 border-t border-ink-900/60">
        <h2 className="text-sm font-semibold text-ink-300 mb-3">
          {isEnglish ? 'Other lenses already on the site' : '사이트에 이미 있는 다른 렌즈'}
        </h2>
        <div className="flex flex-wrap gap-2">
          {[
            { href: '/themes', en: 'Semantic themes', ko: '의미 테마' },
            { href: '/ask', en: 'Ask the corpus', ko: '코퍼스에 묻기' },
            { href: '/diffusion', en: 'Regional diffusion', ko: '역내 확산' },
            { href: '/laws', en: 'Korean law explorer', ko: '한국 법령 탐색' },
            { href: '/tracker', en: 'Tracker table', ko: '트래커 표' },
            { href: '/ledger', en: 'Echo ledger', ko: '에코 원장' },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs rounded-full border border-ink-800 px-3 py-1.5 text-ink-400 hover:text-signal-primary hover:border-signal-primary/30"
            >
              {isEnglish ? l.en : l.ko}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
