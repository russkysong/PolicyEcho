'use client';

import { ExternalLink, GitBranch } from 'lucide-react';
import type { AgendaArc, AgendaArcStageSide } from '@/lib/agenda-arc';
import { AGENDA_ARC_SIDE_LABELS, AGENDA_ARC_STAGE_LABELS } from '@/lib/agenda-arc';

interface AgendaArcViewProps {
  arc: AgendaArc & { provenance?: 'curated' | 'structured' | 'derived' };
  isEnglish: boolean;
}

function sideBadgeClass(side: AgendaArcStageSide): string {
  if (side === 'korean') return 'border-signal-secondary/40 text-signal-secondary';
  if (side === 'bridge') return 'border-ink-600 text-ink-400';
  return 'border-signal-primary/30 text-signal-primary/90';
}

export default function AgendaArcView({ arc, isEnglish }: AgendaArcViewProps) {
  const provenance = arc.provenance ?? 'curated';
  const badge =
    provenance === 'derived'
      ? { className: 'border-ink-700 text-ink-500', en: 'Derived', ko: '추론' }
      : provenance === 'structured'
        ? {
            className: 'border-signal-secondary/40 text-signal-secondary',
            en: 'Structured',
            ko: '구조화',
          }
        : {
            className: 'border-signal-primary/30 text-signal-primary/90',
            en: 'Curated',
            ko: '큐레이션',
          };

  const blurb =
    provenance === 'derived'
      ? {
          en: 'Built live from origin, soft-law type, timeline, and sources — not a new research claim. Global vs Korean purpose are observed framings — not proof of coordination.',
          ko: '기존 출처·연성규범·타임라인 필드로 즉석 구성한 경로입니다. 글로벌·한국 목적은 관찰된 프레이밍이며 공모의 증거가 아닙니다.',
        }
      : provenance === 'structured'
        ? {
            en: 'Corpus backfill from each pattern’s existing timeline and primary sources. Global vs Korean purpose compare stated rationales — not intent.',
            ko: '각 패턴의 기존 타임라인·1차 출처로 구축한 코퍼스 백필입니다. 글로벌·한국 목적은 표명된 이유의 비교이며 의도가 아닙니다.',
          }
        : {
            en: 'Global purpose, Korean purpose, and precursor stages. Reasoning echo is discourse observation — not proof of coordination.',
            ko: '글로벌 목적·한국 목적·법 이전 전구 단계. 추론 에코는 담론 관찰이며 공모의 증거가 아닙니다.',
          };

  // Global column follows UI language. Korean column always leads with domestic
  // KO rationale (the Korean *why*), with an EN gloss when it adds Latin text.
  const globalPurpose = isEnglish ? arc.purpose : arc.purposeKo ?? arc.purpose;
  const koreanPrimary = arc.koreanPurposeKo ?? arc.koreanPurpose;
  const koreanGlossEn =
    arc.koreanPurpose &&
    arc.koreanPurposeKo &&
    arc.koreanPurpose !== arc.koreanPurposeKo &&
    !arc.koreanPurpose.startsWith(arc.koreanPurposeKo.slice(0, 24))
      ? arc.koreanPurpose
      : undefined;
  const reasoningEcho = isEnglish
    ? arc.reasoningEcho ?? arc.reasoningEchoKo
    : arc.reasoningEchoKo ?? arc.reasoningEcho;

  return (
    <section className="surface-elevated p-4 sm:p-6 lg:p-7">
      <div className="flex items-start gap-3 mb-2">
        <GitBranch className="w-4 h-4 text-signal-primary mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold text-ink-100">
              {isEnglish ? 'Agenda Arc' : '의제 경로'}
            </h2>
            <span
              className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${badge.className}`}
            >
              {isEnglish ? badge.en : badge.ko}
            </span>
          </div>
          <p className="text-xs text-ink-600 mt-1 leading-relaxed">
            {isEnglish ? blurb.en : blurb.ko}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded border border-ink-800/80 p-3 sm:p-4">
          <span className="text-[11px] font-mono text-ink-600 uppercase">
            {isEnglish ? 'Global purpose' : '글로벌 목적'}
          </span>
          <p className="text-sm text-ink-300 mt-2 leading-relaxed">{globalPurpose}</p>
        </div>
        <div className="rounded border border-ink-800/80 p-3 sm:p-4">
          <span className="text-[11px] font-mono text-ink-600 uppercase">
            {isEnglish ? 'Korean purpose' : '한국 목적'}
          </span>
          <p className="text-sm text-ink-300 mt-2 leading-relaxed">
            {koreanPrimary ||
              (isEnglish
                ? 'Domestic rationale not yet extracted — see Korean primary source.'
                : '국내 목적이 아직 추출되지 않음 — 한국 1차 출처 참조.')}
          </p>
          {isEnglish && koreanGlossEn && (
            <p className="text-xs text-ink-500 mt-2 leading-relaxed">{koreanGlossEn}</p>
          )}
        </div>
      </div>

      {reasoningEcho && (
        <div className="mt-4 rounded border border-signal-primary/20 bg-ink-950/40 px-3 py-3 sm:px-4">
          <span className="text-[11px] font-mono text-signal-primary/80 uppercase">
            {isEnglish ? 'Reasoning echo' : '추론 에코'}
          </span>
          <p className="text-sm text-ink-400 mt-2 leading-relaxed">{reasoningEcho}</p>
        </div>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <span className="text-[11px] font-mono text-ink-600 uppercase">
            {isEnglish ? 'Started where' : '출발지'}
          </span>
          <p className="text-sm text-ink-300 mt-2 leading-relaxed">
            {isEnglish ? arc.startedWhere : arc.startedWhereKo ?? arc.startedWhere}
          </p>
        </div>
        <div>
          <span className="text-[11px] font-mono text-ink-600 uppercase">
            {isEnglish ? 'Started how' : '시작 방식'}
          </span>
          <p className="text-sm text-ink-300 mt-2 leading-relaxed">
            {isEnglish ? arc.startedHow : arc.startedHowKo ?? arc.startedHow}
          </p>
        </div>
      </div>

      {arc.stages.length > 0 && (
        <ol className="mt-6 space-y-0 border-l border-ink-800/80 ml-2">
          {arc.stages.map((stage, i) => {
            const label = AGENDA_ARC_STAGE_LABELS[stage.kind];
            const title = isEnglish ? stage.title : stage.titleKo ?? stage.title;
            const summary = isEnglish ? stage.summary : stage.summaryKo ?? stage.summary;
            const side = stage.side;
            const sideLabel = side ? AGENDA_ARC_SIDE_LABELS[side] : null;
            return (
              <li key={`${stage.kind}-${i}`} className="relative pl-5 pb-5 last:pb-0">
                <span className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border border-signal-primary/40 bg-ink-950" />
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wide text-signal-primary/90">
                    {isEnglish ? label.en : label.ko}
                  </span>
                  {sideLabel && side && (
                    <span
                      className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${sideBadgeClass(side)}`}
                    >
                      {isEnglish ? sideLabel.en : sideLabel.ko}
                    </span>
                  )}
                  {stage.year && (
                    <span className="text-[10px] font-mono text-ink-600">{stage.year}</span>
                  )}
                  {stage.where && (
                    <span className="text-[10px] text-ink-500 truncate max-w-full">{stage.where}</span>
                  )}
                </div>
                <div className="text-sm font-medium text-ink-200">{title}</div>
                <p className="text-sm text-ink-500 mt-1 leading-relaxed">{summary}</p>
                {stage.sourceUrl && (
                  <a
                    href={stage.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-xs text-signal-primary hover:underline"
                  >
                    {isEnglish ? 'Primary source' : '1차 출처'}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
