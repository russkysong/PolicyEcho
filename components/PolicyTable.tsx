'use client';

import Link from 'next/link';
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from '@/lib/locale-context';
import { type PatternListItem } from '@/lib/patterns-list';
import { usePatternList } from '@/lib/use-pattern-list';
import { ECHO_CATEGORIES, archivedSnapshot } from '@/lib/echo-categories';
import { Search, ArrowUpRight, Calendar, Tag, Download, PenLine, Globe, Landmark, History } from 'lucide-react';
import TierBadge from '@/components/TierBadge';
import { EmptyState } from '@/components/EmptyState';
import { triggerDownload } from '@/lib/download';
import { PatternKeywordIndex } from '@/lib/pattern-keyword-search';
import { highlightQuery } from '@/lib/highlight-query';
import { EvidenceCardSkeleton } from '@/components/SkeletonCard';

type PolicyTableProps = {
  /** Optional initial query (e.g. deep-link). Prefer URL `?q=` when present. */
  seedQuery?: string;
};

const kellyFilters = [
  { id: 'all', labelEn: 'All', labelKo: '전체' },
  { id: 'Advocacy networks', labelEn: 'Advocacy', labelKo: '옹호' },
  { id: 'Research networks', labelEn: 'Research', labelKo: '연구' },
  { id: 'Litigation networks', labelEn: 'Litigation', labelKo: '소송' },
  { id: 'Civil-society networks', labelEn: 'Civil Society', labelKo: '시민사회' },
  { id: 'Faith-based networks', labelEn: 'Faith', labelKo: '신앙' },
  { id: 'Social enterprise', labelEn: 'Enterprise', labelKo: '사회기업' },
  { id: 'State networks', labelEn: 'State', labelKo: '국가' },
  { id: 'Intergovernmental networks', labelEn: 'Intergov', labelKo: '정부간' },
  { id: 'Hybrid networks', labelEn: 'Hybrid', labelKo: '하이브리드' },
  { id: 'Funding & infrastructure', labelEn: 'Funding', labelKo: '자금' },
];

/** Above-the-fold category pills; remainder behind “More filters”. */
const PRIMARY_CATEGORY_IDS = ['finance', 'ai', 'esg', 'climate'] as const; // Design critique P1: keep fold short
const PRIMARY_NETWORK_IDS = ['all', 'Advocacy networks', 'Research networks', 'State networks', 'Intergovernmental networks', 'Funding & infrastructure'] as const;

type FilterMode = 'category' | 'network';

function catLabel(id: string, isEnglish: boolean): string {
  const c = ECHO_CATEGORIES.find(c => c.id === id);
  return c ? (isEnglish ? c.labelEn : c.labelKo) : id;
}

function CatBadge({ id }: { id: string }) {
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
      {catLabel(id, true)}
    </span>
  );
}

function catColorVar(id: string): string {
  const map: Record<string, string> = {
    finance: 'var(--color-cat-finance)',
    ai: 'var(--color-cat-ai)',
    esg: 'var(--color-cat-esg)',
    climate: 'var(--color-cat-climate)',
    'digital-id': 'var(--color-cat-digitalid)',
    immigration: 'var(--color-cat-immigration)',
    tax: 'var(--color-cat-tax)',
    trade: 'var(--color-cat-trade)',
    health: 'var(--color-cat-health)',
    labor: 'var(--color-cat-labor)',
    rights: 'var(--color-cat-rights)',
    security: 'var(--color-cat-security)',
    education: 'var(--color-cat-education)',
    environment: 'var(--color-cat-environment)',
    other: 'var(--color-cat-other)',
  };
  return map[id] ?? map.other;
}

export function PolicyTable({ seedQuery }: PolicyTableProps) {
  const { isEnglish } = useLocale();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') ?? 'all';
  // Query lives in the TopBar; Tracker reads `?q=` (and optional seedQuery deep-link).
  const urlQuery = searchParams.get('q') ?? seedQuery ?? '';

  const [filter, setFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [query, setQuery] = useState(urlQuery);
  const [filterMode, setFilterMode] = useState<FilterMode>('category');
  const [sortBy, setSortBy] = useState<'topic' | 'confidence' | 'category'>('topic');
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  const { patterns, loading } = usePatternList();
  const keywordIndex = useMemo(() => new PatternKeywordIndex(patterns), [patterns]);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const normalizedQuery = query.trim();
  const filtered = useMemo(() => {
    let result = patterns;
    if (filter !== 'all') result = result.filter(p => p.agendaTags.includes(filter));
    if (categoryFilter !== 'all') result = result.filter(p => p.echoCategory === categoryFilter);

    const scores = normalizedQuery ? keywordIndex.scoreAll(normalizedQuery) : null;
    if (scores) {
      result = result.filter(p => scores.has(p.id));
    }

    result = [...result].sort((a, b) => {
      if (scores) {
        const sa = scores.get(a.id)!;
        const sb = scores.get(b.id)!;
        if (sb.score !== sa.score) return sb.score - sa.score;
        if (sb.matched !== sa.matched) return sb.matched - sa.matched;
        // Relevance first; confidence as tie-break among equal keyword scores
        if (b.confidence !== a.confidence) return b.confidence - a.confidence;
      }
      if (sortBy === 'confidence') return b.confidence - a.confidence;
      if (sortBy === 'category') return a.echoCategory.localeCompare(b.echoCategory);
      return a.topic.localeCompare(b.topic);
    });
    return result;
  }, [patterns, filter, categoryFilter, normalizedQuery, sortBy, keywordIndex]);

  const updateURL = (newQuery: string, newCategory: string) => {
    const params = new URLSearchParams();
    if (newQuery) params.set('q', newQuery);
    if (newCategory !== 'all') params.set('category', newCategory);
    const url = params.toString() ? `?${params.toString()}` : '';
    window.history.replaceState({}, '', `/tracker${url}`);
  };

  const pillClass = (active: boolean) =>
    `px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all duration-150 ease-out-strong active:scale-[0.97] ${
      active
        ? 'bg-signal-primary/10 text-signal-primary border border-signal-primary/20'
        : 'bg-ink-900/60 text-ink-500 border border-ink-800 hover:text-ink-300 hover:border-ink-700'
    }`;

  return (
    <div className="space-y-2.5">
      {/* Sort + mode + CSV — single chrome row (design critique: first card above fold) */}
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
          <div className="inline-flex items-center p-0.5 rounded-lg border border-ink-800/60 bg-ink-950/40 w-fit mr-1">
            <button
              type="button"
              onClick={() => setFilterMode('category')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all duration-150 ${
                filterMode === 'category'
                  ? 'bg-signal-primary/10 text-signal-primary'
                  : 'text-ink-500 hover:text-ink-300'
              }`}
            >
              {isEnglish ? 'Cat.' : '분류'}
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('network')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all duration-150 ${
                filterMode === 'network'
                  ? 'bg-signal-primary/10 text-signal-primary'
                  : 'text-ink-500 hover:text-ink-300'
              }`}
            >
              {isEnglish ? 'Network' : '네트워크'}
            </button>
          </div>
          {(['topic', 'confidence', 'category'] as const).map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setSortBy(s)}
              className={pillClass(sortBy === s)}
            >
              {s === 'topic'
                ? (isEnglish ? 'Topic' : '주제')
                : s === 'confidence'
                  ? (isEnglish ? 'Conf.' : '신뢰도')
                  : (isEnglish ? 'Cat.' : '분류')}
            </button>
          ))}
          <button
            type="button"
            onClick={async () => {
              const { exportPatternsCsv } = await import('@/lib/export-utils');
              const csv = exportPatternsCsv(isEnglish);
              triggerDownload('policyecho-patterns.csv', csv, 'text/csv;charset=utf-8;');
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-ink-900/60 text-ink-500 border border-ink-800 hover:text-ink-300 hover:border-ink-700 transition-all"
            title={isEnglish ? 'Export CSV' : 'CSV보내기'}
          >
            <Download className="w-3.5 h-3.5" />
            CSV
          </button>
        </div>
        <p className="text-ink-400 text-[11px] font-mono tabular-nums">
          {isEnglish
            ? `${filtered.length} of ${patterns.length} shown`
            : `${patterns.length}개 중 ${filtered.length}개`}
        </p>
      </div>

      {/* Filter pills — All + top categories above the fold; rest behind More filters */}
      {filterMode === 'category' && (() => {
        const primary = ECHO_CATEGORIES.filter(c => (PRIMARY_CATEGORY_IDS as readonly string[]).includes(c.id));
        const rest = ECHO_CATEGORIES.filter(c => !(PRIMARY_CATEGORY_IDS as readonly string[]).includes(c.id));
        const selectedInRest = rest.some(c => c.id === categoryFilter);
        const expand = showMoreFilters || selectedInRest;
        return (
          <div className="space-y-2">
            <div className="flex gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => { setCategoryFilter('all'); updateURL(query, 'all'); }}
                className={pillClass(categoryFilter === 'all')}
              >
                {isEnglish ? 'All' : '전체'}
              </button>
              {primary.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => { setCategoryFilter(cat.id); updateURL(query, cat.id); }}
                  className={pillClass(categoryFilter === cat.id)}
                >
                  {isEnglish ? cat.labelEn : cat.labelKo}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowMoreFilters(v => !v)}
                className={pillClass(expand && showMoreFilters)}
                aria-expanded={expand}
              >
                {expand && showMoreFilters
                  ? (isEnglish ? 'Fewer filters' : '필터 접기')
                  : (isEnglish ? 'More filters' : '필터 더보기')}
              </button>
            </div>
            {expand && (
              <div className="flex gap-1.5 flex-wrap">
                {rest.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => { setCategoryFilter(cat.id); updateURL(query, cat.id); }}
                    className={pillClass(categoryFilter === cat.id)}
                  >
                    {isEnglish ? cat.labelEn : cat.labelKo}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })()}
      {filterMode === 'network' && (() => {
        const primary = kellyFilters.filter(f => (PRIMARY_NETWORK_IDS as readonly string[]).includes(f.id));
        const rest = kellyFilters.filter(f => !(PRIMARY_NETWORK_IDS as readonly string[]).includes(f.id));
        const selectedInRest = rest.some(f => f.id === filter);
        const expand = showMoreFilters || selectedInRest;
        return (
          <div className="space-y-2">
            <div className="flex gap-1.5 flex-wrap">
              {primary.map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={pillClass(filter === f.id)}
                >
                  {isEnglish ? f.labelEn : f.labelKo}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowMoreFilters(v => !v)}
                className={pillClass(expand && showMoreFilters)}
                aria-expanded={expand}
              >
                {expand && showMoreFilters
                  ? (isEnglish ? 'Fewer filters' : '필터 접기')
                  : (isEnglish ? 'More filters' : '필터 더보기')}
              </button>
            </div>
            {expand && (
              <div className="flex gap-1.5 flex-wrap">
                {rest.map(f => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={pillClass(filter === f.id)}
                  >
                    {isEnglish ? f.labelEn : f.labelKo}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* Pattern cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 stagger-enter" aria-busy={loading || undefined} aria-label={loading ? (isEnglish ? 'Loading' : '로딩 중') : undefined}>
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <EvidenceCardSkeleton key={i} animate={i < 8} />
          ))
        ) : (
          <>
            {filtered.length === 0 && (
              <div className="lg:col-span-2">
                <EmptyState
                  icon={Search}
                  title={isEnglish ? 'No echoes found' : '패턴을 찾을 수 없습니다'}
                  description={isEnglish ? 'Try adjusting your search or filters.' : '검색어나 필터를 조정해보세요.'}
                />
              </div>
            )}
            {filtered.map(item => (
              <PatternCard key={item.id} pattern={item} isEnglish={isEnglish} query={normalizedQuery} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function hostLabel(url: string): string {
  try { const u = new URL(url); return u.hostname.replace(/^www\./, ''); } catch { return url.slice(0, 35); }
}

/** A live primary-source link with an archived (Wayback) fallback beside it. */
function SourceChip({ label, url, archived, isEnglish }: { label: string; url: string; archived?: string; isEnglish: boolean }) {
  const arch = archived ?? archivedSnapshot(url);
  return (
    <span className="inline-flex items-center gap-1 min-w-0">
      <a href={url} target="_blank" rel="noopener noreferrer" title={label}
        className="flex items-center gap-1 text-[11px] text-ink-500 hover:text-signal-primary transition-colors truncate max-w-[150px]">
        <ArrowUpRight className="w-3 h-3 shrink-0" />
        <span className="truncate">{label}</span>
      </a>
      {arch && (
        <a href={arch} target="_blank" rel="noopener noreferrer"
          title={isEnglish ? 'Archived snapshot' : '아카이브 스냅샷'} aria-label="archived snapshot"
          className="shrink-0 text-ink-700 hover:text-signal-primary transition-colors">
          <History className="w-3 h-3" />
        </a>
      )}
    </span>
  );
}

function PatternCard({
  pattern: item,
  isEnglish,
  query,
}: {
  pattern: PatternListItem;
  isEnglish: boolean;
  query: string;
}) {
  const color = catColorVar(item.echoCategory);
  const concepts = item.matchedConcepts.slice(0, 2);
  const extraConcepts = Math.max(0, item.matchedConcepts.length - 2);
  const title = item.echoTitle || item.topic;
  const globalSnippet = isEnglish ? item.globalText : item.koreanText;
  const koreaSnippet = isEnglish ? item.koreanText : item.globalText;

  return (
    <div className="evidence-card p-0 group overflow-hidden active:scale-[0.99]" style={{ borderLeftWidth: 3, borderLeftColor: color }}>
      <div className="p-5">
        {/* 1. Title primary */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <Link
            href={`/pattern/${item.id}`}
            className="text-base font-semibold text-ink-100 hover:text-signal-primary transition-colors line-clamp-2 leading-snug"
          >
            {highlightQuery(title, query)}
          </Link>
          <Link href={`/pattern/${item.id}`} className="shrink-0 mt-1" aria-label={isEnglish ? 'Open pattern' : '패턴 열기'}>
            <ArrowUpRight className="w-4 h-4 text-ink-700 group-hover:text-signal-primary transition-colors" />
          </Link>
        </div>

        {/* 2. Tier + category only */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <CatBadge id={item.echoCategory} />
          {item.confidence > 0 ? (
            <TierBadge tier={item.confidenceTier} />
          ) : (
            <span className="badge badge-warning inline-flex items-center gap-1">
              <PenLine className="w-3 h-3" /> Draft
            </span>
          )}
          {item.agendaArcStages != null && item.agendaArcStages > 0 && (
            <span
              className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border border-ink-800 text-ink-500"
              title={isEnglish ? 'Agenda arc stages' : '의제 경로 단계'}
            >
              {item.agendaArcStages} {isEnglish ? 'stages' : '단계'}
              {item.agendaArcProvenance === 'curated'
                ? ''
                : item.agendaArcProvenance === 'structured'
                  ? isEnglish
                    ? ' · structured'
                    : ' · 구조화'
                  : isEnglish
                    ? ' · derived'
                    : ' · 추론'}
            </span>
          )}
        </div>

        {/* Purpose line when available */}
        {(isEnglish ? item.purpose : item.purposeKo ?? item.purpose) && (
          <p className="text-[12px] text-ink-500 leading-snug mb-3 line-clamp-2">
            <span className="text-[10px] font-mono text-ink-600 uppercase mr-1.5">
              {isEnglish ? 'Purpose' : '목적'}
            </span>
            {highlightQuery(
              (isEnglish ? item.purpose : item.purposeKo ?? item.purpose) ?? '',
              query,
            )}
          </p>
        )}

        {/* 3. Matched concepts — max 2 */}
        {concepts.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {concepts.map((mc, i) => (
              <span key={i} className="text-[11px] px-2 py-0.5 bg-ink-800/60 text-ink-400 rounded border border-ink-800/60">
                {highlightQuery(`${mc.global} → ${mc.korean}`, query)}
              </span>
            ))}
            {extraConcepts > 0 && (
              <span className="text-[11px] px-2 py-0.5 bg-ink-800/60 text-ink-600 rounded border border-ink-800/60">
                +{extraConcepts}
              </span>
            )}
          </div>
        )}

        {/* 4. Proof block */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2 items-stretch mb-3 text-[13px] text-ink-400 leading-relaxed">
          <div className="rounded-lg bg-ink-950/40 border border-ink-800/40 p-3 line-clamp-4">
            <div className="flex items-center gap-1 text-[10px] font-mono text-signal-primary mb-1.5">
              <Globe className="w-3 h-3" />
              {isEnglish ? 'Global' : '글로벌'}
            </div>
            {highlightQuery(globalSnippet, query)}
          </div>
          <div className="hidden sm:flex flex-col items-center justify-center text-ink-600 px-0.5">
            <ArrowUpRight className="w-3.5 h-3.5 -rotate-45" />
          </div>
          <div className="rounded-lg bg-ink-950/40 border border-ink-800/40 p-3 line-clamp-4">
            <div className="flex items-center gap-1 text-[10px] font-mono text-signal-secondary mb-1.5">
              <Landmark className="w-3 h-3" />
              {isEnglish ? 'Korea' : '한국'}
            </div>
            {highlightQuery(koreaSnippet, query)}
          </div>
        </div>

        {/* 5. Quiet footer: meta + sources */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-3 border-t border-ink-800/40 text-[11px] text-ink-600">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {item.yearRange || item.date}
          </span>
          {item.influenceMechanism.length > 0 && (
            <span className="inline-flex items-center gap-1 min-w-0 truncate">
              <Tag className="w-3 h-3 shrink-0" />
              <span className="truncate">{item.influenceMechanism.slice(0, 2).join(', ')}</span>
            </span>
          )}
          <span className="flex items-center gap-2.5 min-w-0 sm:ml-auto">
            {item.echoSources.length > 0 ? (
              item.echoSources.slice(0, 2).map((src, i) => (
                <SourceChip key={i} label={src.label} url={src.url} archived={src.archived} isEnglish={isEnglish} />
              ))
            ) : (
              <>
                <SourceChip label={hostLabel(item.globalSource)} url={item.globalSource} isEnglish={isEnglish} />
                <SourceChip label={item.koreanSourceLabelKo || hostLabel(item.koreanSource)} url={item.koreanSource} isEnglish={isEnglish} />
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
