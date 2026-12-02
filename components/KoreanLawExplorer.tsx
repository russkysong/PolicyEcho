'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ExternalLink } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import { lawGoKrSearchUrl } from '@/lib/korean-law-explorer';
import { useLawMappings } from '@/lib/use-law-mappings';
import { ECHO_CATEGORIES } from '@/lib/echo-categories';

const STATUS_LABELS: Record<string, { en: string; ko: string }> = {
  enacted: { en: 'Enacted', ko: '제정법' },
  amendment: { en: 'Amendment', ko: '개정' },
  bill: { en: 'Bill', ko: '법안' },
  guideline: { en: 'Guideline', ko: '가이드라인' },
  discussion: { en: 'Discussion', ko: '논의 중' },
};

type ViewMode = 'by-law' | 'by-pattern';

function Breadcrumb() {
  const { isEnglish } = useLocale();
  return (
    <nav className="flex items-center gap-2 text-xs mb-5">
      <Link href="/" className="text-ink-500 hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
      <span className="text-ink-800">/</span>
      <span className="text-ink-500">{isEnglish ? 'Assembly' : '의회실록'}</span>
    </nav>
  );
}

export function KoreanLawExplorer() {
  const { isEnglish } = useLocale();
  const [viewMode, setViewMode] = useState<ViewMode>('by-law');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const { data, loading } = useLawMappings();
  const stats = data?.stats;
  const allLaws = useMemo(() => data?.uniqueLaws ?? [], [data?.uniqueLaws]);
  const patternMappings = useMemo(() => data?.mappings ?? [], [data?.mappings]);

  const filteredLaws = useMemo(() => {
    let laws = allLaws;
    if (statusFilter !== 'all') laws = laws.filter(l => l.status === statusFilter);
    if (categoryFilter !== 'all') {
      laws = laws.filter(l => l.referencedBy.some(pid => {
        const m = patternMappings.find(pm => pm.patternId === pid);
        return m?.echoCategory === categoryFilter;
      }));
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      laws = laws.filter(l => l.cleanName.toLowerCase().includes(q) || l.name.toLowerCase().includes(q));
    }
    return laws;
  }, [allLaws, statusFilter, categoryFilter, query, patternMappings]);

  const filteredPatterns = useMemo(() => {
    let mappings = patternMappings;
    if (categoryFilter !== 'all') mappings = mappings.filter(m => m.echoCategory === categoryFilter);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      mappings = mappings.filter(m =>
        m.topic.toLowerCase().includes(q) ||
        m.laws.some(l => l.cleanName.toLowerCase().includes(q)) ||
        m.searchTerms.some(t => t.toLowerCase().includes(q))
      );
    }
    return mappings;
  }, [patternMappings, categoryFilter, query]);

  const isActivePill = (active: boolean) => active
    ? 'bg-signal-success text-ink-950'
    : 'bg-ink-900 text-ink-500 hover:text-ink-300 hover:bg-ink-800 border border-ink-800/60';

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]">
      <header className="px-4 sm:px-6 pt-8 sm:pt-12 pb-6 sm:pb-8 max-w-7xl mx-auto">
        <Breadcrumb />
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
            {isEnglish ? 'Korean law explorer' : '한국 법령 탐색'}
          </span>
        </div>
        <h1 className="max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-100 leading-tight sm:leading-[1.1]">
          {isEnglish ? (
            <>Where the echo becomes <span className="text-signal-primary">law</span>.</>
          ) : (
            <>패턴이 <span className="text-signal-primary">법</span>이 되는 지점.</>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-readable-sm text-ink-400">
          {isEnglish
            ? 'Enacted Korean statutes that echo global governance norms — each linked to its echo pattern and to the official text on law.go.kr.'
            : '글로벌 거버넌스 규범을 반영한 시행 한국 법령 — 각 법령은 패턴과 law.go.kr 원문에 연결됩니다.'}
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 space-y-6 sm:space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: isEnglish ? 'Laws' : '법령', value: stats ? stats.totalLaws : '—', sub: 'tracked' },
            { label: isEnglish ? 'Coverage' : '커버리지', value: stats ? `${stats.coveragePct}%` : '—', sub: 'of patterns' },
            { label: isEnglish ? 'Enacted' : '제정법', value: stats ? stats.statusCounts.enacted : '—', sub: 'in force' },
            { label: isEnglish ? 'Bills / Pending' : '법안 / 논의', value: stats ? stats.statusCounts.bill + stats.statusCounts.discussion : '—', sub: 'pending' },
          ].map(s => (
            <div key={s.label} className="evidence-card p-4 sm:p-5">
              <div className="text-[11px] text-ink-600 font-mono uppercase">{s.label}</div>
              <div className="text-2xl font-bold text-ink-100 mt-2 font-mono-num">{s.value}</div>
              <div className="text-xs text-ink-700 font-mono mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-600" />
          <label className="sr-only" htmlFor="law-explorer-search">
            {isEnglish ? 'Search law names and patterns' : '법령명·패턴 검색'}
          </label>
          <input id="law-explorer-search" type="search" value={query} onChange={e => setQuery(e.target.value)}
            placeholder={isEnglish ? 'Search law names, patterns...' : '법령명·패턴 검색...'}
            className="w-full rounded-xl border border-ink-800/60 bg-ink-950 py-3.5 pl-12 pr-4 text-base text-ink-100 outline-none placeholder:text-ink-600 focus:border-signal-primary/50 transition-colors" />
        </div>

        {/* View toggle + filters */}
        <div className="flex flex-col gap-4">
          <div className="tab-bar w-fit" role="tablist" aria-label={isEnglish ? 'Law explorer view' : '법령 탐색 보기'}>
            <button type="button" role="tab" aria-selected={viewMode === 'by-law'}
              onClick={() => setViewMode('by-law')}
              className={viewMode === 'by-law' ? 'tab-bar-active' : 'tab-bar-item'}>
              {isEnglish ? 'By Law' : '법령별'}
            </button>
            <button type="button" role="tab" aria-selected={viewMode === 'by-pattern'}
              onClick={() => setViewMode('by-pattern')}
              className={viewMode === 'by-pattern' ? 'tab-bar-active' : 'tab-bar-item'}>
              {isEnglish ? 'By Pattern' : '패턴별'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setStatusFilter('all')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${isActivePill(statusFilter === 'all')}`}>
              {isEnglish ? 'All Status' : '전체 상태'}
            </button>
            {Object.entries(STATUS_LABELS).map(([key, label]) => (
              <button key={key} onClick={() => setStatusFilter(key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${isActivePill(statusFilter === key)}`}>
                {isEnglish ? label.en : label.ko}
              </button>
            ))}
            <span className="hidden text-ink-800 text-xs self-center sm:inline">|</span>
            <button onClick={() => setCategoryFilter('all')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${isActivePill(categoryFilter === 'all')}`}>
              {isEnglish ? 'All Categories' : '전체 카테고리'}
            </button>
            {ECHO_CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${isActivePill(categoryFilter === cat.id)}`}>
                {isEnglish ? cat.labelEn : cat.labelKo}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="surface-elevated p-5 h-20 animate-pulse" />
            ))}
          </div>
        )}

        {/* By Law */}
        {!loading && viewMode === 'by-law' && (
          <div className="space-y-3">
            {filteredLaws.length === 0 && (
              <div className="surface-elevated p-6 sm:p-10 text-center">
                <p className="text-ink-600">{isEnglish ? 'No laws match your filter.' : '필터와 일치하는 법령이 없습니다.'}</p>
              </div>
            )}
            {filteredLaws.map(law => {
              const sl = STATUS_LABELS[law.status] ?? STATUS_LABELS.enacted;
              return (
                <div key={law.cleanName} className="surface-elevated p-4 sm:p-5 hover:border-ink-700/60 transition-all">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-base font-semibold text-ink-100">{law.cleanName}</h3>
                        <span className="badge badge-muted">{isEnglish ? sl.en : sl.ko}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {law.referencedBy.map(pid => {
                          const m = patternMappings.find(pm => pm.patternId === pid);
                          if (!m) return null;
                          return (
                            <Link key={pid} href={`/pattern/${pid}`}
                              className="text-sm px-3 py-1 bg-ink-800 text-ink-400 rounded border border-ink-700 hover:text-signal-primary transition-colors">
                              {m.topic}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                    <a href={law.lawInfoUrl || law.searchUrl} target="_blank" rel="noopener noreferrer"
                      aria-label={isEnglish ? `Open ${law.cleanName} on law.go.kr` : `${law.cleanName} — law.go.kr에서 열기`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-ink-900 text-ink-600 hover:text-signal-primary hover:bg-ink-800 transition-colors shrink-0 border border-ink-800/60 focus-ring">
                      law.go.kr
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* By Pattern */}
        {!loading && viewMode === 'by-pattern' && (
          <div className="space-y-5">
            {filteredPatterns.length === 0 && (
              <div className="surface-elevated p-6 sm:p-10 text-center">
                <p className="text-ink-600">{isEnglish ? 'No matching patterns.' : '일치하는 패턴이 없습니다.'}</p>
              </div>
            )}
            {filteredPatterns.map(mapping => (
              <div key={mapping.patternId} className="surface-elevated p-4 sm:p-6 hover:border-ink-700/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Link href={`/pattern/${mapping.patternId}`} className="text-base font-semibold text-ink-100 hover:text-signal-primary transition-colors">
                    {mapping.topic}
                  </Link>
                </div>
                {mapping.koreanAgency.length > 0 && (
                  <p className="text-sm text-ink-600 mb-4 font-mono leading-relaxed">{mapping.koreanAgency.join(', ')}</p>
                )}
                <p className="text-sm text-ink-400 leading-relaxed mb-5 line-clamp-2 bg-ink-950/60 border border-ink-800/60 rounded-xl p-4">
                  {mapping.echoText}
                </p>
                {mapping.laws.length === 0 && (
                  <p className="text-sm text-ink-500 mb-4">{isEnglish ? 'No statute identified in the recorded sources; this may be a policy or guidance pattern.' : '기록된 출처에서 법령이 확인되지 않았습니다. 정책 또는 지침 패턴일 수 있습니다.'}</p>
                )}
                {mapping.laws.length > 0 && (
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono text-ink-600 uppercase">{isEnglish ? 'Referenced Laws' : '관련 법령'}</span>
                    {mapping.laws.map(law => {
                      const sl = STATUS_LABELS[law.status] ?? STATUS_LABELS.enacted;
                      return (
                        <div key={law.cleanName} className="flex flex-col gap-2 p-4 rounded-xl border border-ink-800/60 sm:flex-row sm:items-center sm:gap-4">
                          <span className="text-[11px] text-ink-600 font-mono uppercase shrink-0">{isEnglish ? sl.en : sl.ko}</span>
                          <span className="text-sm text-ink-200 font-medium flex-1 sm:truncate">{law.cleanName}</span>
                          <a href={law.lawInfoUrl || law.searchUrl} target="_blank" rel="noopener noreferrer"
                            aria-label={isEnglish ? `Open ${law.cleanName} on law.go.kr` : `${law.cleanName} — law.go.kr에서 열기`}
                            className="text-sm text-ink-600 hover:text-signal-primary shrink-0 flex items-center gap-1 focus-ring rounded">
                            law.go.kr <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                )}
                {mapping.searchTerms.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[11px] text-ink-700 font-mono uppercase self-center">{isEnglish ? 'Search' : '검색'}</span>
                    {mapping.searchTerms.map(term => (
                      <a key={term} href={lawGoKrSearchUrl(term)} target="_blank" rel="noopener noreferrer"
                        className="text-sm px-3 py-1 bg-ink-800 text-ink-400 rounded hover:text-signal-primary transition-colors border border-ink-800/40">{term}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* MCP note */}
        <div className="surface-elevated p-4 sm:p-6">
          <p className="text-sm text-ink-600 leading-relaxed">
            {isEnglish
              ? 'For richer law data (full text, articles, enforcement dates), connect the korean-law-mcp server.'
              : '법령 전문·조문·시행일 등 더 풍부한 데이터를 원하면 korean-law-mcp 서버를 연결하세요.'}
          </p>
          <a href="https://github.com/chrisryugj/korean-law-mcp" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 text-sm text-ink-600 hover:text-signal-primary transition-colors">
            chrisryugj/korean-law-mcp
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
