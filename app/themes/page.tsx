'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import { Layers, Sparkles } from 'lucide-react';
import themesData from '@/data/themes.json';

interface ThemeCluster {
  id: number;
  label: string;
  representativeId?: string;
  size: number;
  topTerms: string[];
  patternIds: string[];
}

interface ThemesFile {
  method: string;
  model?: string;
  k: number;
  silhouette?: number;
  clusters: ThemeCluster[];
  note?: string;
}

const themes = themesData as ThemesFile;

function Breadcrumb() {
  const { isEnglish } = useLocale();
  return (
    <nav className="flex items-center gap-2 text-xs mb-5">
      <Link href="/" className="text-ink-500 hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
      <span className="text-ink-800">/</span>
      <span className="text-ink-500">{isEnglish ? 'Themes' : '테마'}</span>
    </nav>
  );
}

export default function ThemesPage() {
  const { isEnglish } = useLocale();
  const { patterns } = usePatternList();

  const patternMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of patterns) m.set(p.id, p.topic);
    return m;
  }, [patterns]);

  const available = themes.clusters.length > 0;

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]">
      <header className="px-4 sm:px-6 pt-8 sm:pt-12 pb-6 sm:pb-8 max-w-7xl mx-auto">
        <Breadcrumb />
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
            {isEnglish ? 'Semantic themes' : '의미 테마'}
          </span>
        </div>
        <h1 className="max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-100 leading-tight sm:leading-[1.1]">
          {isEnglish ? (
            <>Patterns, grouped by <span className="text-signal-primary">meaning</span>.</>
          ) : (
            <><span className="text-signal-primary">의미</span>로 묶은 패턴.</>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-readable-sm text-ink-400">
          {isEnglish
            ? 'Each pattern is embedded with a multilingual model and clustered by semantic similarity. These are computed groupings — an exploration aid, not sourced claims.'
            : '각 패턴을 다국어 임베딩 모델로 벡터화한 뒤 의미 유사도로 군집화했습니다. 계산된 묶음이며, 1차 출처 주장이 아니라 탐색 보조 도구입니다.'}
        </p>
        {available && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="badge badge-muted">{themes.k} {isEnglish ? 'themes' : '테마'}</span>
            {themes.method && themes.method !== 'none' && <span className="badge badge-muted">{themes.method}</span>}
            {themes.model && <span className="badge badge-muted">{themes.model}</span>}
            {patterns.length > 0 && <span className="badge badge-muted">{patterns.length} {isEnglish ? 'patterns' : '패턴'}</span>}
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        {!available ? (
          <div className="surface-elevated p-5 sm:p-8 text-center">
            <Layers className="w-8 h-8 text-ink-600 mx-auto mb-3" />
            <p className="text-readable-sm text-ink-400">
              {isEnglish
                ? 'Themes are unavailable. Run the embeddings + clustering build step: npm run embeddings && npm run cluster-themes.'
                : '테마를 사용할 수 없습니다. 임베딩·군집화 빌드 단계를 실행하세요: npm run embeddings && npm run cluster-themes.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {themes.clusters.map((cluster) => (
              <section key={cluster.id} className="surface-elevated p-4 sm:p-5 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-signal-primary shrink-0" />
                      <span className="text-[11px] font-mono uppercase tracking-wider text-signal-muted">
                        {isEnglish ? 'Theme' : '테마'} {cluster.id + 1}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold text-ink-100 leading-snug">{cluster.label}</h2>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-ink-500 font-mono-num">{cluster.size}</span>
                </div>

                {cluster.topTerms.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {cluster.topTerms.slice(0, 6).map((term) => (
                      <span
                        key={term}
                        className="rounded bg-ink-800/60 px-2 py-1 text-xs text-ink-400 border border-ink-800/40 font-mono"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5 mt-auto">
                  {cluster.patternIds.map((id) => {
                    const topic = patternMap.get(id);
                    if (!topic) return null;
                    return (
                      <Link
                        key={id}
                        href={`/pattern/${id}`}
                        className="flex items-start gap-2 rounded-md px-2 py-2 text-sm text-ink-300 hover:text-signal-primary hover:bg-ink-800/40 transition-colors"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-ink-600 shrink-0" />
                        <span className="line-clamp-2">{topic}</span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
