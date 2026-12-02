'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLocale } from '@/lib/locale-context';
import { Search, ChevronRight } from 'lucide-react';

const CommandPalette = dynamic(() => import('./CommandPalette').then((m) => m.CommandPalette), {
  ssr: false,
});

function getBreadcrumb(pathname: string, isEnglish: boolean): Array<{ label: string; href?: string }> {
  const crumbs: Array<{ label: string; href?: string }> = [];
  const map: Record<string, { en: string; ko: string }> = {
    '/': { en: 'Home', ko: '홈' },
    '/tracker': { en: 'Tracker', ko: '트래커' },
    '/matrix': { en: 'Matrix', ko: '매트릭스' },
    '/ledger': { en: 'Ledger', ko: '원장' },
    '/forecast': { en: 'Forecast', ko: '예측' },
    '/lexicon': { en: 'Lexicon', ko: '어휘집' },
    '/laws': { en: 'Laws', ko: '법령' },
  };

  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) {
    return [{ label: isEnglish ? 'Dashboard' : '대시보드' }];
  }

  crumbs.push({ label: isEnglish ? 'Home' : '홈', href: '/' });
  const root = '/' + parts[0];
  const rootMeta = map[root];
  if (rootMeta) {
    crumbs.push({ label: isEnglish ? rootMeta.en : rootMeta.ko, href: root });
  }
  if (parts.length > 1) {
    crumbs.push({ label: isEnglish ? 'Detail' : '상세' });
  }
  return crumbs;
}

function writeTrackerUrl(q: string, category: string | null) {
  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (category && category !== 'all') params.set('category', category);
  const qs = params.toString();
  return qs ? `/tracker?${qs}` : '/tracker';
}

export function TopBar() {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isEnglish } = useLocale();
  const crumbs = getBreadcrumb(pathname, isEnglish);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onTracker = pathname.startsWith('/tracker');
  const urlQuery = onTracker ? (searchParams.get('q') ?? '') : '';

  const [query, setQuery] = useState(urlQuery);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Keep TopBar in sync when Tracker URL `?q=` changes (back/forward, deep links).
  useEffect(() => {
    if (onTracker) setQuery(urlQuery);
  }, [onTracker, urlQuery]);

  const syncTrackerFilter = useCallback(
    (q: string) => {
      if (!onTracker) return;
      const category = searchParams.get('category');
      router.replace(writeTrackerUrl(q, category), { scroll: false });
    },
    [onTracker, router, searchParams],
  );

  function onQueryChange(value: string) {
    setQuery(value);
    setPaletteOpen(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (onTracker) {
      debounceRef.current = setTimeout(() => syncTrackerFilter(value), 160);
    }
  }

  function closePalette() {
    setPaletteOpen(false);
  }

  function goToTrackerSearch() {
    const trimmed = query.trim();
    const category = onTracker ? searchParams.get('category') : null;
    router.push(writeTrackerUrl(trimmed, category));
    closePalette();
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setPaletteOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <>
      {paletteOpen && (
        <CommandPalette
          open
          onClose={closePalette}
          query={query}
          onQueryChange={onQueryChange}
          hideInput
          onSubmitEmptySelection={goToTrackerSearch}
        />
      )}
      <header
        className={`sticky top-0 flex items-center gap-3 h-14 px-4 lg:px-6 border-b border-ink-900/60 bg-vault-base/90 backdrop-blur-md backdrop-saturate-150 ${
          paletteOpen ? 'z-[110]' : 'z-30'
        }`}
      >
        <nav className="flex items-center gap-1.5 min-w-0 shrink-0 max-w-[28%] sm:max-w-[36%] overflow-hidden">
          {crumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5 shrink-0">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-ink-700" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-[13px] font-medium text-ink-400 hover:text-signal-primary transition-colors truncate"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[13px] font-semibold text-ink-300 truncate">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Single site search — after breadcrumb, fills remaining width */}
        <div className="relative flex-1 min-w-0 max-w-2xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 w-4 h-4 -translate-y-1/2 text-ink-600" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onFocus={() => setPaletteOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                closePalette();
                (e.target as HTMLInputElement).blur();
              }
            }}
            placeholder={
              isEnglish
                ? 'Search patterns, terms, pages…'
                : '패턴·용어·페이지 검색…'
            }
            className="field field-with-icon w-full !py-2 text-sm"
            aria-label={isEnglish ? 'Search' : '검색'}
            autoComplete="off"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center h-5 px-1.5 rounded border border-ink-800/60 bg-ink-950/50 text-[10px] font-mono text-ink-600">
            ⌘K
          </kbd>
        </div>
      </header>
    </>
  );
}
