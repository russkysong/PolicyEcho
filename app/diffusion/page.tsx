'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import type { DiffusionPathType } from '@/lib/patterns';
import DiffusionArrow, { PATH_META, pathLabel } from '@/components/DiffusionArrow';
import EpistemicBanner from '@/components/EpistemicBanner';

const ORDER: DiffusionPathType[] = ['korea-leads', 'relay', 'parallel', 'mixed'];

const BLURB: Record<DiffusionPathType, { en: string; ko: string }> = {
  'korea-leads': { en: 'Korea is the regional first-mover; the arrow points outward.', ko: '한국이 역내 선도자 — 화살표가 바깥으로 향한다.' },
  relay: { en: 'The norm relays through a peer (often Japan) before reaching Korea.', ko: '규범이 이웃국(주로 일본)을 거쳐 한국에 도달한다.' },
  parallel: { en: 'Korea and peers adopt independently from a common trigger.', ko: '공통 계기로 한국과 이웃국이 독립적으로 수용한다.' },
  mixed: { en: 'No single line — different peers lead on different fronts.', ko: '단일 경로가 없음 — 사안별로 선도국이 다르다.' },
};

export default function DiffusionPage() {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();

  const groups = useMemo(() => {
    const withD = patterns.filter((p) => p.diffusion);
    const byType: Record<DiffusionPathType, typeof withD> = { 'korea-leads': [], relay: [], parallel: [], mixed: [] };
    for (const p of withD) byType[p.diffusion!.pathType].push(p);
    return byType;
  }, [patterns]);

  const total = ORDER.reduce((n, t) => n + groups[t].length, 0);

  return (
    <div className="min-h-[calc(100dvh-3.5rem)] max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-10">
      <nav className="flex items-center gap-2 text-xs mb-5">
        <Link href="/" className="text-ink-500 hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
        <span className="text-ink-800">/</span>
        <span className="text-ink-500">{isEnglish ? 'Diffusion' : '확산'}</span>
      </nav>

      <header className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-100 tracking-tight leading-tight">
          {isEnglish ? 'Regional Diffusion' : '역내 확산'}
        </h1>
        <p className="text-ink-500 text-readable-sm mt-4 max-w-3xl">
          {isEnglish
            ? 'A second layer on top of each global→Korea echo: did Korea’s close East-Asian peers (Japan, Taiwan, Singapore, China) also echo the same global instrument, and when? This reconstructs the actual transmission path — a directed arrow with lead/lag — rather than treating Korea as an isolated recipient.'
            : '각 글로벌→한국 패턴 위에 얹는 두 번째 층: 한국의 가까운 이웃국(일본·대만·싱가포르·중국)도 같은 글로벌 규범을 수용했는가, 언제인가? 한국을 고립된 수용자로 보지 않고 실제 전파 경로 — 시차를 가진 방향성 화살표 — 를 재구성한다.'}
        </p>
        <p className="text-xs font-mono text-ink-600 uppercase mt-3">
          {loading
            ? (isEnglish ? 'Pilot · loading…' : '파일럿 · 로딩…')
            : (isEnglish ? `Pilot · ${total} patterns` : `파일럿 · ${total}개 패턴`)}
        </p>
      </header>

      <EpistemicBanner />

      {/* Path-type summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 my-6 sm:my-8">
        {ORDER.map((t) => (
          <div key={t} className="surface-elevated p-4">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${PATH_META[t].dot}`} />
              <span className="text-sm font-medium text-ink-200">{pathLabel(t, isEnglish)}</span>
            </div>
            <div className="text-2xl font-bold text-ink-100 font-mono-num mt-2">{groups[t].length}</div>
            <p className="text-xs text-ink-600 leading-snug mt-1">{isEnglish ? BLURB[t].en : BLURB[t].ko}</p>
          </div>
        ))}
      </div>

      {/* Groups */}
      <div className="space-y-8 sm:space-y-10">
        {loading && (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="surface-elevated p-5 lg:p-6 animate-pulse space-y-3">
                <div className="h-4 w-1/2 rounded bg-ink-800/60" />
                <div className="h-10 rounded-lg bg-ink-800/30" />
              </div>
            ))}
          </div>
        )}
        {ORDER.filter((t) => groups[t].length > 0).map((t) => (
          <section key={t}>
            <div className="flex items-center gap-2 mb-4">
              <span className={`w-2.5 h-2.5 rounded-full ${PATH_META[t].dot}`} />
              <h2 className="text-lg font-semibold text-ink-100">{pathLabel(t, isEnglish)}</h2>
              <span className="text-xs font-mono text-ink-600">{groups[t].length}</span>
            </div>
            <div className="space-y-4">
              {groups[t].map((p) => (
                <div key={p.id} className="surface-elevated p-4 sm:p-5 lg:p-6">
                  <Link href={`/pattern/${p.id}`} className="text-sm sm:text-[0.9375rem] font-medium text-ink-200 hover:text-signal-primary transition-colors leading-snug">
                    {p.topic}
                  </Link>
                  <div className="mt-3">
                    <DiffusionArrow diffusion={p.diffusion!} compact />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
