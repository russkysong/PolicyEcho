'use client';

import { useLocale } from '@/lib/locale-context';
import type { PatternDiffusion, DiffusionPathType } from '@/lib/patterns';

const COUNTRY: Record<string, { flag: string; en: string; ko: string }> = {
  KR: { flag: '🇰🇷', en: 'Korea', ko: '한국' },
  JP: { flag: '🇯🇵', en: 'Japan', ko: '일본' },
  TW: { flag: '🇹🇼', en: 'Taiwan', ko: '대만' },
  SG: { flag: '🇸🇬', en: 'Singapore', ko: '싱가포르' },
  CN: { flag: '🇨🇳', en: 'China', ko: '중국' },
};

export const PATH_META: Record<DiffusionPathType, { en: string; ko: string; cls: string; dot: string }> = {
  'korea-leads': { en: 'Korea leads', ko: '한국 선도', cls: 'text-signal-success border-signal-success/30 bg-signal-success/10', dot: 'bg-signal-success' },
  relay: { en: 'Relay', ko: '릴레이 확산', cls: 'text-signal-warning border-signal-warning/30 bg-signal-warning/10', dot: 'bg-signal-warning' },
  parallel: { en: 'Parallel', ko: '병렬 수용', cls: 'text-signal-primary border-signal-primary/30 bg-signal-primary/10', dot: 'bg-signal-primary' },
  mixed: { en: 'Mixed', ko: '혼합', cls: 'text-signal-secondary border-signal-secondary/30 bg-signal-secondary/10', dot: 'bg-signal-secondary' },
};

export function pathLabel(t: DiffusionPathType, isEnglish: boolean) {
  return isEnglish ? PATH_META[t].en : PATH_META[t].ko;
}

/** Regional diffusion arrow: Korea + close peers on a shared year axis. */
export default function DiffusionArrow({ diffusion, compact = false }: { diffusion: PatternDiffusion; compact?: boolean }) {
  const { isEnglish } = useLocale();
  const meta = PATH_META[diffusion.pathType];

  // Points on the time axis: Korea + peers that actually echoed and have a year.
  const points = [
    { code: 'KR', year: diffusion.koreaYear, isKorea: true, instrument: '' },
    ...diffusion.peers
      .filter((p) => p.echoed && p.year != null)
      .map((p) => ({ code: p.country, year: p.year as number, isKorea: false, instrument: p.instrument })),
  ].sort((a, b) => a.year - b.year);

  const years = points.map((p) => p.year);
  const min = Math.min(...years);
  const max = Math.max(...years);
  const span = max - min;
  const baseOf = (y: number) => (span > 0 ? 6 + ((y - min) / span) * 88 : 50);
  // Spread dots that share a year so they don't stack on top of each other.
  const yearCounts = years.reduce<Record<number, number>>((m, y) => ((m[y] = (m[y] ?? 0) + 1), m), {});
  const seen: Record<number, number> = {};
  const posOf = (y: number) => {
    const n = yearCounts[y];
    const i = (seen[y] = (seen[y] ?? -1) + 1);
    const offset = n > 1 ? (i - (n - 1) / 2) * 7 : 0;
    return Math.max(4, Math.min(96, baseOf(y) + offset));
  };

  const noEcho = diffusion.peers.filter((p) => !p.echoed || p.year == null);

  return (
    <section className={compact ? '' : 'surface-elevated p-4 sm:p-6 lg:p-7'}>
      <div className="flex flex-col items-start gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className={compact ? 'text-sm font-semibold text-ink-200' : 'text-base font-semibold text-ink-100'}>
          {isEnglish ? 'Regional Diffusion' : '역내 확산'}
          <span className="ml-2 text-[11px] font-mono text-ink-600 uppercase">JP · TW · SG · CN</span>
        </h2>
        <span className={`shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${meta.cls}`}>
          {pathLabel(diffusion.pathType, isEnglish)}
        </span>
      </div>

      {/* Year axis with arrowhead (time flows left → right) */}
      <div className="relative mx-1 mt-2 mb-8" style={{ height: points.length > 1 ? 64 : 48 }}>
        <div className="absolute left-0 right-0 top-3 h-px bg-ink-800" />
        <div className="absolute right-0 top-3 -translate-y-1/2 text-ink-700 text-xs font-mono">▶</div>
        {points.map((p) => {
          const c = COUNTRY[p.code];
          const left = posOf(p.year);
          return (
            <div
              key={p.code}
              className="absolute flex flex-col items-center"
              style={{ left: `${left}%`, top: 0, transform: 'translateX(-50%)' }}
              title={p.instrument || undefined}
            >
              <span
                className={`block rounded-full ring-2 ring-vault-surface ${p.isKorea ? `w-3.5 h-3.5 ${meta.dot}` : 'w-2.5 h-2.5 bg-ink-500'}`}
                style={{ marginTop: p.isKorea ? 1 : 2 }}
              />
              <span className="mt-1.5 whitespace-nowrap text-center leading-tight">
                <span className="block text-sm">{c.flag}</span>
                <span className={`block font-mono-num text-xs ${p.isKorea ? 'text-ink-200 font-semibold' : 'text-ink-500'}`}>
                  {p.year}
                </span>
              </span>
            </div>
          );
        })}
      </div>

      {/* Peers with no echo in this set */}
      {noEcho.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-[11px] font-mono text-ink-600 uppercase">{isEnglish ? 'No echo' : '미수용'}</span>
          {noEcho.map((p) => {
            const c = COUNTRY[p.country];
            return (
              <span
                key={p.country}
                title={p.instrument || undefined}
                className="text-xs px-2 py-0.5 rounded border border-ink-800/60 text-ink-600"
              >
                {c.flag} {isEnglish ? c.en : c.ko}
              </span>
            );
          })}
        </div>
      )}

      <p className="text-sm text-ink-400 leading-relaxed border-l border-ink-800 pl-4">{diffusion.arrow}</p>
    </section>
  );
}
