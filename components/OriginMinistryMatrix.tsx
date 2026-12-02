'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { originFamily, ministryOf } from '@/lib/provenance-taxonomy';
import type { ConfidenceTier } from '@/lib/confidence-tier';
import { ExternalLink } from 'lucide-react';

const TIER_HEX: Record<ConfidenceTier, string> = {
  A: '#34d399',
  B: '#fbbf24',
  C: '#f59e0b',
  D: '#64748b',
};

interface Cell {
  count: number;
  tierCounts: Record<string, number>;
  patterns: EnrichedPattern[];
}

function dominantTier(tc: Record<string, number>): ConfidenceTier {
  let best: ConfidenceTier = 'D';
  let n = -1;
  for (const t of ['A', 'B', 'C', 'D'] as ConfidenceTier[]) if ((tc[t] ?? 0) > n) { best = t; n = tc[t] ?? 0; }
  return best;
}

function buildMatrix() {
  // family → ministryShort → Cell
  const grid = new Map<string, Map<string, Cell>>();
  const rowTot = new Map<string, number>();
  const colTot = new Map<string, number>();
  const colName = new Map<string, string>(); // short → full en
  let included = 0;

  const cell = (fam: string, min: string): Cell => {
    let row = grid.get(fam);
    if (!row) { row = new Map(); grid.set(fam, row); }
    let c = row.get(min);
    if (!c) { c = { count: 0, tierCounts: {}, patterns: [] }; row.set(min, c); }
    return c;
  };

  for (const p of enrichedPatterns) {
    const originRaw = p.echoOrigin[0];
    const agencyRaw = p.koreanAgency[0];
    if (!originRaw || !agencyRaw) continue;
    const min = ministryOf(agencyRaw);
    if (!min) continue;
    const fam = originFamily(originRaw);
    const c = cell(fam, min.short);
    c.count += 1;
    c.tierCounts[p.confidenceTier] = (c.tierCounts[p.confidenceTier] ?? 0) + 1;
    c.patterns.push(p);
    rowTot.set(fam, (rowTot.get(fam) ?? 0) + 1);
    colTot.set(min.short, (colTot.get(min.short) ?? 0) + 1);
    colName.set(min.short, min.en);
    included += 1;
  }

  // Cap columns to top 14 by volume; fold the rest into "Other".
  const topCols = [...colTot.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k]) => k);
  const keepCols = new Set(topCols);
  if (keepCols.size < colTot.size) {
    for (const [, row] of grid) {
      let otherCount = 0;
      const otherTiers: Record<string, number> = {};
      const otherPatterns: EnrichedPattern[] = [];
      for (const [min, c] of [...row]) {
        if (!keepCols.has(min)) {
          otherCount += c.count;
          for (const [t, n] of Object.entries(c.tierCounts)) otherTiers[t] = (otherTiers[t] ?? 0) + n;
          otherPatterns.push(...c.patterns);
          row.delete(min);
        }
      }
      if (otherCount > 0) row.set('Other', { count: otherCount, tierCounts: otherTiers, patterns: otherPatterns });
    }
    colName.set('Other', 'Other ministries');
  }

  const rows = [...rowTot.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
  const cols = [...topCols];
  if (keepCols.size < colTot.size) cols.push('Other');
  const max = Math.max(1, ...[...grid.values()].flatMap((r) => [...r.values()].map((c) => c.count)));

  return { grid, rows, cols, colName, max, included, total: enrichedPatterns.length };
}

export function OriginMinistryMatrix() {
  const { isEnglish } = useLocale();
  const { grid, rows, cols, colName, max, included, total } = useMemo(() => buildMatrix(), []);
  const [sel, setSel] = useState<{ family?: string; ministry?: string } | null>(null);
  const [selectedPatternId, setSelectedPatternId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!sel) return [] as EnrichedPattern[];
    const out: EnrichedPattern[] = [];
    for (const [fam, row] of grid) {
      if (sel.family && fam !== sel.family) continue;
      for (const [min, c] of row) {
        if (sel.ministry && min !== sel.ministry) continue;
        out.push(...c.patterns);
      }
    }
    return out;
  }, [grid, sel]);

  const selectedPattern = useMemo(
    () => filtered.find((p) => p.id === selectedPatternId) ?? filtered[0] ?? null,
    [filtered, selectedPatternId]
  );

  const pick = (family?: string, ministry?: string) => {
    const same = sel?.family === family && sel?.ministry === ministry;
    setSel(same ? null : { family, ministry });
    setSelectedPatternId(null);
  };

  const isColSel = (m: string) => sel && !sel.family && sel.ministry === m;
  const isRowSel = (f: string) => sel && sel.family === f && !sel.ministry;

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(280px,0.42fr)]">
      <div className="relative overflow-hidden rounded-xl border border-ink-800/60 bg-vault-base p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[11px] font-mono uppercase tracking-wider text-signal-primary">
            {isEnglish ? 'Origin family → Korean ministry' : '기원 그룹 → 한국 부처'}
          </p>
          <p className="text-caption font-mono text-ink-600">
            {isEnglish ? `${included} of ${total} handoffs` : `${total}건 중 ${included}건 연결`}
          </p>
        </div>

        <div className="overflow-x-auto scrollbar-hide">
          <table className="border-separate" style={{ borderSpacing: 3 }}>
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-vault-base" />
                {cols.map((m) => (
                  <th key={m} className="px-1 pb-1 align-bottom">
                    <button
                      type="button"
                      onClick={() => pick(undefined, m)}
                      title={colName.get(m)}
                      className={`text-[10px] font-mono font-semibold transition-colors ${
                        isColSel(m) ? 'text-signal-primary' : 'text-ink-500 hover:text-ink-200'
                      }`}
                    >
                      {m}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((f) => {
                const row = grid.get(f);
                return (
                  <tr key={f}>
                    <th className="sticky left-0 z-10 bg-vault-base pr-2 text-right">
                      <button
                        type="button"
                        onClick={() => pick(f, undefined)}
                        className={`whitespace-nowrap text-[11px] font-semibold transition-colors ${
                          isRowSel(f) ? 'text-signal-primary' : 'text-ink-400 hover:text-ink-100'
                        }`}
                      >
                        {f}
                      </button>
                    </th>
                    {cols.map((m) => {
                      const c = row?.get(m);
                      const active = sel && (sel.family === f || !sel.family) && (sel.ministry === m || !sel.ministry) && (sel.family === f || sel.ministry === m);
                      if (!c) {
                        return <td key={m}><div className="h-9 w-12 rounded-sm border border-ink-900/60" /></td>;
                      }
                      const tier = dominantTier(c.tierCounts);
                      const intensity = 0.15 + 0.85 * (c.count / max);
                      return (
                        <td key={m}>
                          <button
                            type="button"
                            onClick={() => pick(f, m)}
                            title={`${f} → ${colName.get(m)}: ${c.count}`}
                            className="flex h-9 w-12 items-center justify-center rounded-sm text-xs font-mono font-semibold text-vault-base transition-all hover:ring-1 hover:ring-ink-100"
                            style={{
                              background: TIER_HEX[tier],
                              opacity: sel && !active ? 0.25 : intensity,
                              outline: active ? '1.5px solid #f1f5f9' : 'none',
                            }}
                          >
                            {c.count}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-caption text-ink-500">
          <span className="font-mono uppercase tracking-wider text-ink-600">{isEnglish ? 'Evidence' : '증거'}</span>
          {(['A', 'B', 'C', 'D'] as ConfidenceTier[]).map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: TIER_HEX[t] }} />
              <span className="font-mono">{t}</span>
            </span>
          ))}
          <span className="text-ink-600">· {isEnglish ? 'brighter = more patterns · click a cell, row, or column' : '밝을수록 패턴 많음 · 셀·행·열 클릭'}</span>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="surface-elevated flex h-full max-h-[720px] flex-col overflow-hidden">
        <div className="border-b border-ink-800/60 bg-ink-950/35 p-4">
          <p className="text-[11px] font-mono uppercase tracking-wider text-signal-primary">
            {isEnglish ? 'Selected handoff' : '선택 연결'}
          </p>
          <h4 className="mt-1 text-lg font-semibold text-ink-100">
            {sel
              ? `${sel.family ?? (isEnglish ? 'All origins' : '전체 기원')} → ${sel.ministry ? colName.get(sel.ministry) : isEnglish ? 'All ministries' : '전체 부처'}`
              : isEnglish ? 'Click a cell' : '셀을 클릭하세요'}
          </h4>
          <p className="mt-2 text-readable-sm text-ink-400">
            {sel
              ? isEnglish ? `${filtered.length} pattern${filtered.length === 1 ? '' : 's'}.` : `${filtered.length}개 패턴.`
              : isEnglish
                ? 'Each cell counts patterns that travel from a global origin family to a Korean ministry. Click a cell, row header, or column header to filter.'
                : '각 셀은 글로벌 기원에서 한국 부처로 이어지는 패턴 수입니다. 셀·행·열을 클릭해 필터링하세요.'}
          </p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-4">
          {selectedPattern && (
            <div className="mb-3 rounded-lg border border-signal-primary/15 bg-signal-primary/[0.04] p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-semibold leading-snug text-ink-100 line-clamp-2">
                  {selectedPattern.echoTitle || selectedPattern.topic}
                </div>
                <Link
                  href={`/pattern/${selectedPattern.id}`}
                  className="shrink-0 rounded-md border border-signal-primary/20 bg-signal-primary/10 p-1.5 text-signal-primary transition-colors hover:bg-signal-primary/15"
                  aria-label={isEnglish ? 'Open pattern detail' : '패턴 상세 열기'}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPatternId(p.id)}
                className={`block w-full rounded-lg border p-3 text-left transition-all ${
                  selectedPattern?.id === p.id
                    ? 'border-signal-primary/30 bg-signal-primary/[0.07]'
                    : 'border-ink-800/60 bg-ink-900/40 hover:border-signal-primary/25 hover:bg-ink-800/40'
                }`}
              >
                <p className="text-sm font-semibold leading-snug text-ink-100 line-clamp-2">{p.topic}</p>
                <p className="mt-1 line-clamp-2 text-readable-sm text-ink-500">
                  {isEnglish ? p.globalText : p.koreanText}
                </p>
              </button>
            ))}
            {!sel && <p className="text-readable-sm text-ink-600 text-center py-10">{isEnglish ? 'No cell selected.' : '선택된 셀 없음.'}</p>}
          </div>
        </div>
      </aside>
    </div>
  );
}
