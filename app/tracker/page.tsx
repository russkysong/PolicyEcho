'use client';

import dynamic from 'next/dynamic';
import { Suspense, useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import { PolicyTable } from '@/components/PolicyTable';
import TrackerOverview from '@/components/TrackerOverview';
import EpistemicBanner from '@/components/EpistemicBanner';
import { Search, Globe, Network, BarChart3, LayoutGrid } from 'lucide-react';
import { usePatternList } from '@/lib/use-pattern-list';
import { AppShellSkeleton } from '@/components/SkeletonCard';

function TabLoading({ label }: { label: string }) {
  return (
    <AppShellSkeleton count={6} animateCount={8} label={label} className="min-h-[400px]" />
  );
}

// Tab-gated heavy views — loaded on demand so recharts stays out of first load.
const ProvenanceFlow = dynamic(() => import('@/components/ProvenanceFlow').then(m => m.ProvenanceFlow), {
  ssr: false,
  loading: () => <TabLoading label="Loading flow…" />,
});

const HistoricTimeline = dynamic(() => import('@/components/HistoricTimeline').then(m => m.HistoricTimeline), {
  ssr: false,
  loading: () => <TabLoading label="Loading timeline…" />,
});

const OriginMinistryMatrix = dynamic(() => import('@/components/OriginMinistryMatrix').then(m => m.OriginMinistryMatrix), {
  ssr: false,
  loading: () => <TabLoading label="Loading matrix…" />,
});

type TrackerTab = 'overview' | 'database' | 'map' | 'network' | 'timeline';

function buildTabItems(databaseCount?: number): Array<{ id: TrackerTab; labelEn: string; labelKo: string; icon: typeof Search; count?: number }> {
  return [
    { id: 'overview', labelEn: 'Overview', labelKo: '개요', icon: LayoutGrid },
    { id: 'database', labelEn: 'Database', labelKo: '데이터베이스', icon: Search, count: databaseCount },
    { id: 'map', labelEn: 'Provenance', labelKo: '기원 흐름', icon: Globe },
    { id: 'network', labelEn: 'Handoff Map', labelKo: '핸드오프', icon: Network },
    { id: 'timeline', labelEn: 'Timeline', labelKo: '타임라인', icon: BarChart3 },
  ];
}

function TabPanelHeader({
  titleEn,
  titleKo,
  descEn,
  descKo,
}: {
  titleEn: string;
  titleKo: string;
  descEn: string;
  descKo: string;
}) {
  const { isEnglish } = useLocale();
  return (
    <div>
      <h2 className="text-xl font-bold text-ink-100">{isEnglish ? titleEn : titleKo}</h2>
      <p className="text-ink-500 text-sm mt-1 max-w-3xl leading-relaxed">{isEnglish ? descEn : descKo}</p>
    </div>
  );
}

export default function TrackerPage() {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();
  const [activeTab, setActiveTab] = useState<TrackerTab>('database');

  const patternCount = loading ? undefined : patterns.length;
  const tabItems = buildTabItems(patternCount);

  function selectTab(id: TrackerTab) {
    setActiveTab(id);
  }

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]">
      {/* Header */}
      <header className="layout-data px-4 sm:px-6 pt-4 pb-3 lg:pt-5 lg:pb-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="badge badge-primary font-mono text-[10px] py-0.5">
                <span className="relative flex h-1.5 w-1.5 mr-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-signal-primary" />
                </span>
                {isEnglish ? 'Live database' : '실시간 데이터베이스'}
              </span>
              <span className="text-[11px] text-ink-600 font-mono">
                {patternCount ?? '…'} {isEnglish ? 'patterns' : '패턴'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-ink-100 tracking-tight leading-tight">
              {isEnglish ? 'Global → Korean Echo Patterns' : '글로벌 → 한국 패턴'}
            </h1>
          </div>
        </div>

        {/* Tabs */}
        <div className="surface p-1 mt-3 overflow-x-auto scrollbar-hide">
          <div className="flex gap-1 min-w-max">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ease-out-strong active:scale-[0.97] ${
                    active
                      ? 'bg-signal-primary/10 text-signal-primary border border-signal-primary/20'
                      : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{isEnglish ? tab.labelEn : tab.labelKo}</span>
                  {typeof tab.count === 'number' && (
                    <span className="ml-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-ink-800 text-ink-400">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="layout-data px-4 sm:px-6 pb-14 space-y-3">
        <EpistemicBanner compact dismissKey="pe-tracker-epistemic-v1" />

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <TrackerOverview onBrowseDatabase={() => selectTab('database')} />
        )}

        {/* ── DATABASE TAB ── */}
        {activeTab === 'database' && (
          <Suspense fallback={<TabLoading label="Loading database…" />}>
            <PolicyTable />
          </Suspense>
        )}

        {/* ── MAP TAB ── */}
        {activeTab === 'map' && (
          <div className="surface-elevated overflow-hidden">
            <div className="px-4 sm:px-5 py-4 border-b border-ink-800/60 bg-gradient-to-r from-signal-primary/[0.08] via-vault-elevated to-vault-elevated">
              <TabPanelHeader
                titleEn="Provenance Flow"
                titleKo="기원 흐름"
                descEn="How outside standards travel into Korean law: global origin → mechanism → Korean ministry → domain. Click any node to trace the patterns that flow through it."
                descKo="외부 기준이 한국 법으로 들어오는 경로: 글로벌 기원 → 전달 방식 → 한국 부처 → 영역. 노드를 클릭해 통과하는 패턴을 추적하세요."
              />
            </div>
            <div className="p-3 sm:p-4">
              <ProvenanceFlow />
            </div>
          </div>
        )}

        {/* ── NETWORK TAB ── */}
        {activeTab === 'network' && (
          <div className="surface-elevated overflow-hidden">
            <div className="px-4 sm:px-5 py-4 border-b border-ink-800/60 bg-gradient-to-r from-signal-secondary/[0.08] via-vault-elevated to-vault-elevated">
              <TabPanelHeader
                titleEn="Handoff Map"
                titleKo="핸드오프 지도"
                descEn="Which global origin family hands each agenda to which Korean ministry. Brighter cells carry more patterns; click a cell, row, or column to filter."
                descKo="어떤 글로벌 기원 그룹이 어떤 한국 부처로 의제를 넘기는지 보여줍니다. 밝은 셀일수록 패턴이 많으며, 셀·행·열을 클릭해 필터링하세요."
              />
            </div>
            <div className="p-3 sm:p-4">
              <OriginMinistryMatrix />
            </div>
          </div>
        )}

        {/* ── TIMELINE TAB ── */}
        {activeTab === 'timeline' && (
          <div className="surface-elevated overflow-hidden">
            <div className="px-4 sm:px-5 py-4 border-b border-ink-800/60">
              <TabPanelHeader
                titleEn="Timeline"
                titleKo="타임라인"
                descEn="Year-by-year activity of global governance echoes appearing in Korean law and agency practice."
                descKo="연도별로 글로벌 거버넌스 패턴이 한국 법·기관 관행에 나타난 활동을 보여줍니다."
              />
            </div>
            <div className="p-3 sm:p-4">
              <HistoricTimeline />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
