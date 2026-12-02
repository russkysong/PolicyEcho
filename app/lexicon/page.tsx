'use client';

import { Suspense, useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, ExternalLink, ArrowRight } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import {
  agendaLexicon,
  tacticLabels,
  TACTICS,
  searchLexicon,
  type Tactic,
} from '@/lib/agendaLexicon';

function Breadcrumb() {
  const { isEnglish } = useLocale();
  return (
    <nav className="flex items-center gap-2 text-xs mb-5">
      <Link href="/" className="text-ink-500 hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
      <span className="text-ink-800">/</span>
      <span className="text-ink-500">{isEnglish ? 'Lexicon' : '어휘집'}</span>
    </nav>
  );
}

function LexiconContent() {
  const { isEnglish } = useLocale();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialTactic = searchParams.get('cat') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [activeTactic, setActiveTactic] = useState<Tactic | 'all'>(
    initialTactic === 'all' ? 'all' : (initialTactic as Tactic)
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (activeTactic !== 'all') params.set('cat', activeTactic);
    const url = params.toString() ? `?${params.toString()}` : '';
    window.history.replaceState({}, '', `/lexicon${url}`);
  }, [query, activeTactic]);

  const filtered = useMemo(() => {
    let entries = query.trim() ? searchLexicon(query) : agendaLexicon;
    if (activeTactic !== 'all') {
      entries = entries.filter(e => e.tactic === activeTactic);
    }
    return entries;
  }, [query, activeTactic]);

  const grouped = useMemo(() => {
    return TACTICS
      .map(t => ({ tactic: t, entries: filtered.filter(e => e.tactic === t) }))
      .filter(g => g.entries.length > 0);
  }, [filtered]);

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]">
      <header className="px-4 sm:px-6 pt-8 sm:pt-12 pb-6 sm:pb-8 max-w-7xl mx-auto">
        <Breadcrumb />
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
            {isEnglish ? 'Lexicon' : '어휘집'}
          </span>
        </div>
        <h1 className="max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-100 leading-tight sm:leading-[1.1]">
          {isEnglish ? (
            <>The words do the <span className="text-signal-primary">quiet work</span>.</>
          ) : (
            <><span className="text-signal-primary">조용한 일</span>은 단어가 한다.</>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-readable-sm text-ink-400">
          {isEnglish
            ? 'The loaded vocabulary of global governance, decoded. What each term sounds like, what it actually encodes, and the tell to look for — grouped by the rhetorical move it makes.'
            : '글로벌 거버넌스의 함축적 어휘를 해독한다. 각 용어가 어떻게 들리는지, 실제로 무엇을 함축하는지, 그리고 찾아야 할 신호 — 그것이 쓰는 수사적 수법별로 분류.'}
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 space-y-6 sm:space-y-8">
        {/* Search + Filter */}
        <div className="space-y-5">
          <div className="relative field">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-600" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={isEnglish ? 'Search words or their decodes...' : '단어나 해독 내용을 검색하세요...'}
              className="w-full bg-ink-900/60 border border-ink-800/60 rounded-xl px-4 sm:px-5 py-4 pl-12 text-ink-100 text-base placeholder:text-ink-600 focus:outline-none focus:border-signal-primary/50 transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveTactic('all')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-all duration-150 ease-out-strong active:scale-[0.97] ${
                activeTactic === 'all'
                  ? 'bg-signal-primary/10 text-signal-primary border-signal-primary/30'
                  : 'bg-ink-900 text-ink-500 border-ink-800/60 hover:border-ink-600'
              }`}
            >
              {isEnglish ? 'All' : '전체'}
            </button>
            {TACTICS.map(t => (
              <button
                key={t}
                onClick={() => setActiveTactic(t)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-all duration-150 ease-out-strong active:scale-[0.97] ${
                  activeTactic === t
                    ? 'bg-signal-primary/10 text-signal-primary border-signal-primary/30'
                    : 'bg-ink-900 text-ink-500 border-ink-800/60 hover:border-ink-600'
                }`}
              >
                {isEnglish ? tacticLabels[t].en : tacticLabels[t].ko}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-600 font-mono">
          <span>{filtered.length} {isEnglish ? 'terms' : '개 용어'}</span>
          {query.trim() && <span>· {isEnglish ? 'filtered from' : '전체 중'} {agendaLexicon.length}</span>}
        </div>

        {/* Grouped by tactic */}
        <div className="space-y-8 sm:space-y-10">
          {grouped.map(({ tactic, entries }) => (
            <section key={tactic} className="space-y-5">
              <div className="flex flex-col gap-1.5 pb-3 border-b border-ink-800/60 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div className="flex items-baseline gap-3">
                  <h2 className="text-lg font-semibold text-ink-100">
                    {isEnglish ? tacticLabels[tactic].en : tacticLabels[tactic].ko}
                  </h2>
                  <span className="text-xs text-ink-600 font-mono">{entries.length}</span>
                </div>
                <p className="text-sm text-ink-500 sm:max-w-xl sm:text-right leading-snug">
                  {isEnglish ? tacticLabels[tactic].move_en : tacticLabels[tactic].move_ko}
                </p>
              </div>

              <div className="space-y-5">
                {entries.map(entry => (
                  <article key={entry.id} className="surface-elevated p-4 sm:p-6 hover:border-ink-700/60 transition-all">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-semibold text-ink-100">{entry.term_en}</h3>
                      <span className="text-sm text-signal-success font-medium">{entry.term_ko}</span>
                      {entry.replaced_en && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-500">
                          <ArrowRight className="w-3.5 h-3.5 rotate-180 text-ink-600" />
                          {isEnglish ? entry.replaced_en : (entry.replaced_ko ?? entry.replaced_en)}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 grid gap-4 lg:grid-cols-2">
                      <div className="surface p-4 sm:p-5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500">
                          {isEnglish ? 'Sounds like' : '들리기로는'}
                        </span>
                        <p className="text-readable-sm text-ink-400 mt-3">
                          {isEnglish ? entry.surface_en : entry.surface_ko}
                        </p>
                      </div>
                      <div className="surface p-4 sm:p-5 border-signal-secondary/20 bg-signal-secondary/[0.03]">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-signal-secondary">
                          {isEnglish ? 'Actually encodes' : '실제 함의'}
                        </span>
                        <p className="text-readable-sm text-ink-200 mt-3">
                          {isEnglish ? entry.encoded_en : entry.encoded_ko}
                        </p>
                      </div>
                    </div>

                    {(entry.example_en || entry.example_ko) && (
                      <div className="mt-4 border-l-2 border-ink-800 pl-4">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-ink-600">
                          {isEnglish ? 'Where it surfaces' : '어디에 나타나는가'}
                        </span>
                        <p className="text-sm text-ink-500 mt-2 leading-relaxed">
                          {isEnglish ? (entry.example_en ?? entry.example_ko) : (entry.example_ko ?? entry.example_en)}
                        </p>
                      </div>
                    )}

                    {((entry.related_patterns && entry.related_patterns.length > 0) || (entry.sources && entry.sources.length > 0)) && (
                      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex flex-wrap gap-2 items-center">
                          {entry.related_patterns && entry.related_patterns.length > 0 && (
                            <>
                              <span className="text-[11px] text-ink-600 font-mono uppercase mr-1">
                                {isEnglish ? 'Patterns' : '패턴'}
                              </span>
                              {entry.related_patterns.map(pid => (
                                <Link key={pid} href={`/pattern/${pid}`}
                                  className="text-sm px-3 py-1 bg-ink-800 text-ink-400 rounded border border-ink-700 hover:border-signal-primary hover:text-signal-primary transition-colors"
                                >
                                  {pid}
                                </Link>
                              ))}
                            </>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          {entry.sources && entry.sources.map(src => (
                            <a key={src.url} href={src.url} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-signal-primary transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              {src.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="surface-elevated p-6 sm:p-10 text-center">
            <p className="text-ink-300 font-medium text-sm">{isEnglish ? 'No matching terms' : '일치하는 용어 없음'}</p>
            <p className="text-ink-600 text-sm mt-2">{isEnglish ? 'Try a different search or filter.' : '다른 검색어나 필터를 시도하세요.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LexiconPage() {
  return (
    <Suspense>
      <LexiconContent />
    </Suspense>
  );
}
