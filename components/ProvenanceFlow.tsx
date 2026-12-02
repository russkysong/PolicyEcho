'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ResponsiveContainer, Sankey } from 'recharts';
import { useLocale } from '@/lib/locale-context';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { NETWORK_CATEGORY_MAP } from '@/lib/matrix-korea-proof';
import { originFamily, ministryOf, domainLabel } from '@/lib/provenance-taxonomy';
import type { ConfidenceTier } from '@/lib/confidence-tier';
import { ExternalLink } from 'lucide-react';

// ── Column model ────────────────────────────────────────────
const COLS = ['origin', 'mechanism', 'ministry', 'domain'] as const;
const COL_TITLES: Record<string, { en: string; ko: string }> = {
  origin: { en: 'Global origin', ko: '글로벌 기원' },
  mechanism: { en: 'Mechanism', ko: '전달 방식' },
  ministry: { en: 'Korean ministry', ko: '한국 부처' },
  domain: { en: 'Domain', ko: '영역' },
};

const TIER_HEX: Record<ConfidenceTier, string> = {
  A: '#34d399', // signal-success
  B: '#fbbf24', // signal-secondary
  C: '#f59e0b', // signal-warning
  D: '#64748b', // signal-muted
};

const TIER_LABEL: Record<ConfidenceTier, string> = { A: 'Strong', B: 'Moderate', C: 'Limited', D: 'Weak' };

// Per-column identity accent (distinct from the tier hues) — applied to headers
// and node labels so the four stages read as columns without recoloring nodes.
const COL_ACCENT: Record<string, string> = {
  origin: '#38bdf8', // sky
  mechanism: '#a78bfa', // violet
  ministry: '#22d3ee', // cyan
  domain: '#f472b6', // pink
};

// Mechanism buckets — collapse ~20 raw values into a legible ~7 (+ Other).
const MECH_GROUPS: { key: string; ko: string; match: string[] }[] = [
  { key: 'Policy learning', ko: '정책 학습', match: ['policy learning'] },
  { key: 'Standard-setting', ko: '표준 설정', match: ['standard-setting', 'international standards'] },
  { key: 'Norm diffusion', ko: '규범 확산', match: ['norm diffusion'] },
  { key: 'Regulatory emulation', ko: '규제 모방', match: ['regulatory emulation', 'emulation', 'institutional emulation', 'regulatory competition'] },
  { key: 'Coercive harmonization', ko: '강압적 조화', match: ['coercion via standards', 'coercive harmonization', 'coercive alignment', 'market pressure'] },
  { key: 'Epistemic community', ko: '인식공동체', match: ['epistemic community', 'transnational networks', 'institutional monitoring'] },
  { key: 'Treaty / legal', ko: '조약·법적', match: ['treaty pressure', 'treaty-driven alignment', 'legal harmonization', 'judicial dialogue'] },
];
function mechBucket(raw: string): { key: string; ko: string } {
  const r = raw.toLowerCase();
  for (const g of MECH_GROUPS) if (g.match.includes(r)) return { key: g.key, ko: g.ko };
  return { key: 'Other', ko: '기타' };
}

// domain → Kelly lane(s) (reverse of NETWORK_CATEGORY_MAP)
const CATEGORY_TO_LANES: Record<string, string[]> = (() => {
  const m: Record<string, string[]> = {};
  for (const [lane, cats] of Object.entries(NETWORK_CATEGORY_MAP)) {
    for (const c of cats) (m[c] ??= []).push(lane);
  }
  return m;
})();

interface PathRow {
  pattern: EnrichedPattern;
  origin: string;
  mechanism: string;
  ministry: string; // short code
  ministryEn: string;
  domain: string; // category key
  tier: ConfidenceTier;
}

interface FlowNode {
  name: string; // unique: `${col}|${bucket}`
  col: string;
  bucket: string;
  labelKo?: string;
  count: number;
  tierCounts: Record<string, number>;
}

function dominantTier(tc: Record<string, number>): ConfidenceTier {
  let best: ConfidenceTier = 'D';
  let n = -1;
  for (const t of ['A', 'B', 'C', 'D'] as ConfidenceTier[]) if ((tc[t] ?? 0) > n) { best = t; n = tc[t] ?? 0; }
  return best;
}

function buildFlow() {
  const rows: PathRow[] = [];
  for (const p of enrichedPatterns) {
    const originRaw = p.echoOrigin[0];
    const agencyRaw = p.koreanAgency[0];
    const mechRaw = p.influenceMechanism[0];
    // Conserved flow: only patterns with all three aggregatable stages.
    if (!originRaw || !agencyRaw || !mechRaw) continue;
    const min = ministryOf(agencyRaw);
    if (!min) continue;
    rows.push({
      pattern: p,
      origin: originFamily(originRaw),
      mechanism: mechBucket(mechRaw).key,
      ministry: min.short,
      ministryEn: min.en,
      domain: p.echoCategory || 'other',
      tier: p.confidenceTier,
    });
  }

  // Cap the ministry column to the top 20 by volume; rest → "Other". The tail
  // is genuinely long (~56 distinct ministries), so some Other is unavoidable;
  // 20 keeps every shown ministry to a clean short code and shrinks Other to ~23%.
  const minTotals = new Map<string, number>();
  for (const r of rows) minTotals.set(r.ministry, (minTotals.get(r.ministry) ?? 0) + 1);
  const topMinistries = new Set([...minTotals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([k]) => k));
  for (const r of rows) if (!topMinistries.has(r.ministry)) r.ministry = 'Other';

  const nodeMap = new Map<string, FlowNode>();
  const ensure = (col: string, bucket: string, labelKo?: string): FlowNode => {
    const key = `${col}|${bucket}`;
    let n = nodeMap.get(key);
    if (!n) { n = { name: key, col, bucket, labelKo, count: 0, tierCounts: {} }; nodeMap.set(key, n); }
    return n;
  };

  const linkMap = new Map<string, { source: string; target: string; value: number; tierCounts: Record<string, number> }>();
  const bump = (tc: Record<string, number>, t: string) => { tc[t] = (tc[t] ?? 0) + 1; };
  const addLink = (s: string, t: string, tier: string) => {
    const key = `${s}=>${t}`;
    let l = linkMap.get(key);
    if (!l) { l = { source: s, target: t, value: 0, tierCounts: {} }; linkMap.set(key, l); }
    l.value += 1; bump(l.tierCounts, tier);
  };

  for (const r of rows) {
    const mechKo = mechBucket(r.pattern.influenceMechanism[0] ?? '').ko;
    const chain = [
      ensure('origin', r.origin),
      ensure('mechanism', r.mechanism, mechKo),
      ensure('ministry', r.ministry),
      ensure('domain', r.domain, domainLabel(r.domain, false)),
    ];
    for (const n of chain) { n.count += 1; bump(n.tierCounts, r.tier); }
    for (let i = 0; i < chain.length - 1; i++) addLink(chain[i].name, chain[i + 1].name, r.tier);
  }

  // Order nodes by column then descending count for stable indices.
  const order = ['origin', 'mechanism', 'ministry', 'domain'];
  const nodes = [...nodeMap.values()].sort((a, b) => order.indexOf(a.col) - order.indexOf(b.col) || b.count - a.count);
  const idx = new Map(nodes.map((n, i) => [n.name, i]));
  // Draw weak-evidence links first so strong (tier A) flows render on top and
  // stand out of the bulk amber, per the "where is evidence strong?" intent.
  const drawOrder: Record<string, number> = { D: 0, C: 1, B: 2, A: 3 };
  const links = [...linkMap.values()]
    .map((l) => ({
      source: idx.get(l.source)!,
      target: idx.get(l.target)!,
      value: l.value,
      tier: dominantTier(l.tierCounts),
    }))
    .sort((a, b) => drawOrder[a.tier] - drawOrder[b.tier]);

  return { nodes, links, rows, included: rows.length, total: enrichedPatterns.length };
}

// ── Custom Sankey renderers ─────────────────────────────────
function bucketLabel(node: FlowNode, isEnglish: boolean): string {
  if (node.col === 'domain') return isEnglish ? domainLabel(node.bucket, true) : node.labelKo ?? node.bucket;
  if (node.col === 'mechanism' && !isEnglish && node.labelKo) return node.labelKo;
  return node.bucket;
}

export function ProvenanceFlow() {
  const { isEnglish } = useLocale();
  const { nodes, links, rows, included, total } = useMemo(() => buildFlow(), []);
  const [selected, setSelected] = useState<{ col: string; bucket: string } | null>(null);
  const [selectedPatternId, setSelectedPatternId] = useState<string | null>(null);
  const [hover, setHover] = useState<{ node: FlowNode; x: number; y: number } | null>(null);

  const isSelectedNode = (n: FlowNode) => selected && n.col === selected.col && n.bucket === selected.bucket;

  // recharts routes node events to the Sankey-level handlers (type 'node'),
  // passing the node datum on el.payload — not to inner element handlers.
  const handleSankeyClick = (el: { payload?: FlowNode }, type: string) => {
    if (type !== 'node') return;
    const node = el?.payload;
    if (!node?.col) return;
    setSelected((prev) => (prev && prev.col === node.col && prev.bucket === node.bucket ? null : { col: node.col, bucket: node.bucket }));
    setSelectedPatternId(null);
  };
  const handleSankeyEnter = (el: { payload?: FlowNode }, type: string, e?: { clientX?: number; clientY?: number }) => {
    if (type !== 'node') return;
    const node = el?.payload;
    if (!node?.col) return;
    setHover({ node, x: e?.clientX ?? 0, y: e?.clientY ?? 0 });
  };
  const handleSankeyLeave = () => setHover(null);

  const filtered = useMemo(() => {
    if (!selected) return [] as PathRow[];
    return rows.filter((r) => (r as unknown as Record<string, string>)[selected.col] === selected.bucket);
  }, [rows, selected]);

  const selectedPattern = useMemo(
    () => filtered.find((r) => r.pattern.id === selectedPatternId)?.pattern ?? filtered[0]?.pattern ?? null,
    [filtered, selectedPatternId]
  );

  const data = useMemo(() => ({ nodes, links }), [nodes, links]);

  // recharts calls these with computed geometry + the node/link payload.
  const renderNode = (props: { x: number; y: number; width: number; height: number; payload: FlowNode & { value?: number } }) => {
    const { x, y, width, height, payload } = props;
    const node = nodes.find((n) => n.name === payload.name) ?? payload;
    const tier = dominantTier(node.tierCounts);
    const active = isSelectedNode(node);
    const dim = selected && !active;
    const isRight = node.col === 'domain';
    const label = bucketLabel(node, isEnglish);
    return (
      <g className="cursor-pointer">
        <rect
          x={x}
          y={y}
          width={width}
          height={Math.max(height, 2)}
          fill={TIER_HEX[tier]}
          fillOpacity={dim ? 0.3 : 0.92}
          stroke={active ? '#f1f5f9' : 'transparent'}
          strokeWidth={active ? 1.5 : 0}
          rx={1.5}
        />
        {height >= 8 && (
          <text
            x={isRight ? x - 6 : x + width + 6}
            y={y + height / 2}
            textAnchor={isRight ? 'end' : 'start'}
            dominantBaseline="middle"
            style={{ fontSize: '10px', fontWeight: 600, pointerEvents: 'none', fill: dim ? '#475569' : COL_ACCENT[node.col] ?? '#e2e8f0' }}
          >
            {label}
            <tspan className="fill-ink-600" style={{ fontSize: '9px' }}> {node.count}</tspan>
          </text>
        )}
      </g>
    );
  };

  const renderLink = (props: {
    sourceX: number; targetX: number; sourceY: number; targetY: number;
    sourceControlX: number; targetControlX: number; linkWidth: number;
    payload: { tier: ConfidenceTier; source: { name: string }; target: { name: string } };
  }) => {
    const { sourceX, targetX, sourceY, targetY, sourceControlX, targetControlX, linkWidth, payload } = props;
    const touches = selected
      ? [payload.source?.name, payload.target?.name].includes(`${selected.col}|${selected.bucket}`)
      : false;
    // Weight opacity by evidence tier so the dominant tier-B amber recedes and
    // strong (A) / notable (D gap) flows read against it.
    const TIER_OPACITY: Record<ConfidenceTier, number> = { A: 0.6, B: 0.14, C: 0.22, D: 0.12 };
    const opacity = selected ? (touches ? 0.6 : 0.05) : TIER_OPACITY[payload.tier];
    return (
      <path
        d={`M${sourceX},${sourceY} C${sourceControlX},${sourceY} ${targetControlX},${targetY} ${targetX},${targetY}`}
        fill="none"
        stroke={TIER_HEX[payload.tier]}
        strokeWidth={Math.max(linkWidth, 1)}
        strokeOpacity={opacity}
      />
    );
  };

  const selDomainLanes = selected?.col === 'domain' ? CATEGORY_TO_LANES[selected.bucket] ?? [] : [];

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(300px,0.42fr)]">
      <div className="relative overflow-hidden rounded-xl border border-ink-800/60 bg-vault-base p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-mono uppercase tracking-wider text-signal-primary">
            {isEnglish ? 'Origin → Mechanism → Ministry → Domain' : '기원 → 전달 방식 → 부처 → 영역'}
          </p>
          <p className="text-caption font-mono text-ink-600">
            {isEnglish ? `${included} of ${total} with full provenance` : `${total}건 중 ${included}건 전체 경로 확인`}
          </p>
        </div>

        {/* Column headers */}
        <div className="mb-1 grid grid-cols-4 text-caption font-mono uppercase tracking-wider">
          {COLS.map((c, i) => (
            <span
              key={c}
              className={i === 3 ? 'text-right' : i === 0 ? 'text-left' : 'text-center'}
              style={{ color: COL_ACCENT[c] }}
            >
              {isEnglish ? COL_TITLES[c].en : COL_TITLES[c].ko}
            </span>
          ))}
        </div>

        <div style={{ width: '100%', height: 800 }}>
          <ResponsiveContainer>
            <Sankey
              data={data}
              nodePadding={8}
              nodeWidth={10}
              iterations={64}
              margin={{ top: 8, right: 96, bottom: 8, left: 72 }}
              node={renderNode as never}
              link={renderLink as never}
              onClick={handleSankeyClick as never}
              onMouseEnter={handleSankeyEnter as never}
              onMouseLeave={handleSankeyLeave as never}
            />
          </ResponsiveContainer>
        </div>

        {/* Hover tooltip — count + evidence-tier breakdown without clicking */}
        {hover && (
          <div
            className="pointer-events-none fixed z-50 rounded-lg border border-ink-700 bg-ink-950/95 px-3 py-2 shadow-xl backdrop-blur-sm"
            style={{ left: hover.x + 14, top: hover.y + 14 }}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider" style={{ color: COL_ACCENT[hover.node.col] }}>
                {isEnglish ? COL_TITLES[hover.node.col].en : COL_TITLES[hover.node.col].ko}
              </span>
            </div>
            <div className="mt-0.5 text-sm font-semibold text-ink-100">
              {hover.node.col === 'domain' ? domainLabel(hover.node.bucket, isEnglish) : bucketLabel(hover.node, isEnglish)}
              <span className="ml-1.5 font-mono text-xs text-ink-500">{hover.node.count}</span>
            </div>
            <div className="mt-1.5 flex items-center gap-2.5">
              {(['A', 'B', 'C', 'D'] as ConfidenceTier[]).map((t) => (
                <span key={t} className="inline-flex items-center gap-1 text-[11px]" title={TIER_LABEL[t]}>
                  <span className="inline-block h-2 w-2 rounded-sm" style={{ background: TIER_HEX[t] }} />
                  <span className="font-mono text-ink-400">{hover.node.tierCounts[t] ?? 0}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tier legend */}
        <div className="mt-2 flex flex-wrap items-center gap-3 text-caption text-ink-500">
          <span className="font-mono uppercase tracking-wider text-ink-600">{isEnglish ? 'Evidence' : '증거'}</span>
          {(['A', 'B', 'C', 'D'] as ConfidenceTier[]).map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: TIER_HEX[t] }} />
              <span className="font-mono">{t}</span>
            </span>
          ))}
          <span className="text-ink-600">· {isEnglish ? 'thickness = pattern count · click a node to trace' : '두께 = 패턴 수 · 노드 클릭 시 추적'}</span>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="surface-elevated flex h-full max-h-[860px] flex-col overflow-hidden">
        <div className="border-b border-ink-800/60 bg-ink-950/35 p-4">
          <p className="text-[11px] font-mono uppercase tracking-wider text-signal-primary">
            {selected ? (isEnglish ? COL_TITLES[selected.col].en : COL_TITLES[selected.col].ko) : isEnglish ? 'Selected node' : '선택 노드'}
          </p>
          <h4 className="mt-1 text-xl font-semibold text-ink-100">
            {selected
              ? selected.col === 'domain'
                ? domainLabel(selected.bucket, isEnglish)
                : selected.bucket
              : isEnglish ? 'Click any node' : '노드를 클릭하세요'}
          </h4>
          <p className="mt-2 text-readable-sm text-ink-400">
            {selected
              ? isEnglish
                ? `${filtered.length} pattern${filtered.length === 1 ? '' : 's'} pass through this node.`
                : `${filtered.length}개 패턴이 이 노드를 통과합니다.`
              : isEnglish
                ? 'Select a node in any column to filter the patterns that flow through it and trace their provenance.'
                : '어느 열에서든 노드를 선택하면 통과하는 패턴을 필터링하고 경로를 추적합니다.'}
          </p>
          {selDomainLanes.length > 0 && (
            <div className="mt-3">
              <div className="text-caption font-mono uppercase tracking-wider text-ink-600 mb-1">{isEnglish ? 'Kelly lanes' : '켈리 네트워크'}</div>
              <div className="flex flex-wrap gap-1">
                {selDomainLanes.map((l) => (
                  <span key={l} className="rounded border border-signal-secondary/25 bg-signal-secondary/10 px-1.5 py-0.5 text-[10px] text-signal-secondary">
                    {l.replace(' networks', '')}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-4">
          {selectedPattern && (
            <div className="mb-4 rounded-xl border border-signal-primary/15 bg-signal-primary/[0.04] p-3.5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="text-sm font-semibold leading-snug text-ink-100">
                  {selectedPattern.echoTitle || selectedPattern.topic}
                </div>
                <Link
                  href={`/pattern/${selectedPattern.id}`}
                  className="shrink-0 rounded-md border border-signal-primary/20 bg-signal-primary/10 p-2 text-signal-primary transition-colors hover:bg-signal-primary/15"
                  aria-label={isEnglish ? 'Open pattern detail' : '패턴 상세 열기'}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="space-y-2">
                {[
                  { label: isEnglish ? 'Global origin' : '글로벌 기원', value: originFamily(selectedPattern.echoOrigin[0] ?? '') + (selectedPattern.echoOrigin[0] ? ` · ${selectedPattern.echoOrigin[0]}` : '') },
                  { label: isEnglish ? 'Mechanism' : '전달 방식', value: isEnglish ? mechBucket(selectedPattern.influenceMechanism[0] ?? '').key : mechBucket(selectedPattern.influenceMechanism[0] ?? '').ko },
                  { label: isEnglish ? 'Korean ministry' : '한국 부처', value: ministryOf(selectedPattern.koreanAgency[0] ?? '')?.en ?? (isEnglish ? 'Not mapped' : '미매핑') },
                  { label: isEnglish ? 'Domain → Kelly lane(s)' : '영역 → 켈리 네트워크', value: `${domainLabel(selectedPattern.echoCategory, isEnglish)} · ${(CATEGORY_TO_LANES[selectedPattern.echoCategory] ?? []).map((l) => l.replace(' networks', '')).join(', ') || '—'}` },
                ].map((row, i, arr) => (
                  <div key={row.label} className="grid grid-cols-[18px_1fr] gap-2">
                    <div className="flex flex-col items-center">
                      <span className="mt-1 h-2 w-2 rounded-full bg-signal-primary" />
                      {i < arr.length - 1 && <span className="mt-1 h-full min-h-4 w-px bg-ink-800" />}
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-ink-600">{row.label}</div>
                      <div className="mt-0.5 text-[13px] leading-snug text-ink-200">{row.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {filtered.map((r) => (
              <button
                key={r.pattern.id}
                type="button"
                onClick={() => setSelectedPatternId(r.pattern.id)}
                className={`block w-full rounded-lg border p-3 text-left transition-all ${
                  selectedPattern?.id === r.pattern.id
                    ? 'border-signal-primary/30 bg-signal-primary/[0.07]'
                    : 'border-ink-800/60 bg-ink-900/40 hover:border-signal-primary/25 hover:bg-ink-800/40'
                }`}
              >
                <p className="text-sm font-semibold leading-snug text-ink-100 line-clamp-2">{r.pattern.topic}</p>
                <p className="mt-1 line-clamp-2 text-readable-sm text-ink-500">
                  {isEnglish ? r.pattern.globalText : r.pattern.koreanText}
                </p>
              </button>
            ))}
            {selected && filtered.length === 0 && (
              <p className="text-readable-sm text-ink-600 text-center py-6">{isEnglish ? 'No patterns.' : '패턴 없음.'}</p>
            )}
            {!selected && (
              <p className="text-readable-sm text-ink-600 text-center py-10">{isEnglish ? 'No node selected.' : '선택된 노드 없음.'}</p>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
