'use client';

import { ArrowRight } from 'lucide-react';
import type { EchoTimelineModel } from '@/lib/echo-timeline';

type Props = {
  timeline: EchoTimelineModel;
  isEnglish: boolean;
};

/**
 * Static global → Korean year spine. Ends link to primary sources.
 */
export default function EchoTimeline({ timeline, isEnglish }: Props) {
  const { global, korean, lagYears, raw, firstKoreanMention } = timeline;
  if (!global && !korean) return null;

  const lagText =
    lagYears === null
      ? null
      : lagYears === 0
        ? isEnglish
          ? 'Same year'
          : '동일 연도'
        : lagYears > 0
          ? isEnglish
            ? `${lagYears} year lag`
            : `${lagYears}년 시차`
          : isEnglish
            ? `${Math.abs(lagYears)} year lead (Korea first in field)`
            : `한국 ${Math.abs(lagYears)}년 선행(해당 필드)`;

  return (
    <section className="surface-elevated p-4 sm:p-6 lg:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <h2 className="text-base font-semibold text-ink-100">
          {isEnglish ? 'Timeline of the echo' : '에코 타임라인'}
        </h2>
        {lagText && (
          <span className="text-[11px] font-mono uppercase tracking-wide text-ink-500">{lagText}</span>
        )}
      </div>

      <div className="relative">
        {/* Track */}
        <div
          className="hidden sm:block absolute left-[12%] right-[12%] top-[1.15rem] h-px bg-ink-800"
          aria-hidden
        />

        <ol className="grid gap-6 sm:grid-cols-[1fr_auto_1fr] sm:items-start sm:gap-4">
          <li className="min-w-0">
            {global ? (
              <TimelineEnd point={global} isEnglish={isEnglish} side="global" />
            ) : (
              <EmptyEnd isEnglish={isEnglish} side="global" />
            )}
          </li>

          <li className="hidden sm:flex justify-center pt-1 text-ink-600" aria-hidden>
            <ArrowRight className="w-4 h-4" />
          </li>
          <li className="flex sm:hidden items-center gap-2 text-ink-600 text-xs font-mono pl-1">
            <ArrowRight className="w-3.5 h-3.5" />
            {isEnglish ? 'then Korea' : '한국으로'}
          </li>

          <li className="min-w-0 sm:col-start-3">
            {korean ? (
              <TimelineEnd point={korean} isEnglish={isEnglish} side="korean" />
            ) : (
              <EmptyEnd isEnglish={isEnglish} side="korean" />
            )}
          </li>
        </ol>
      </div>

      {firstKoreanMention && (
        <p className="mt-5 text-xs text-ink-500 leading-relaxed">
          <span className="font-mono uppercase text-ink-600 mr-2">
            {isEnglish ? 'First Korean mention' : '국내 최초 언급'}
          </span>
          {firstKoreanMention}
        </p>
      )}
      {raw && (
        <p className="mt-4 text-xs text-ink-600 leading-relaxed font-mono break-words">
          {isEnglish ? 'From date field: ' : '날짜 필드: '}
          {raw}
        </p>
      )}
    </section>
  );
}

function TimelineEnd({
  point,
  isEnglish,
  side,
}: {
  point: NonNullable<EchoTimelineModel['global']>;
  isEnglish: boolean;
  side: 'global' | 'korean';
}) {
  const yearShow = point.dateLabel || String(point.year);
  const role =
    side === 'global'
      ? isEnglish
        ? 'Global'
        : '글로벌'
      : isEnglish
        ? 'Korea'
        : '한국';
  const label = isEnglish ? point.labelEn : point.labelKo;

  return (
    <a
      href={point.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-ink-800/60 p-4 hover:border-signal-primary/40 hover:bg-ink-800/30 transition-colors"
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 bg-vault-base text-[10px] font-mono ${
            side === 'global'
              ? 'border-signal-primary text-signal-primary'
              : 'border-signal-secondary text-signal-secondary'
          }`}
          aria-hidden
        >
          {side === 'global' ? 'G' : 'K'}
        </span>
        <span className="text-[11px] font-mono uppercase text-ink-500">{role}</span>
      </div>
      <p className="text-2xl font-semibold tabular-nums text-ink-100 tracking-tight group-hover:text-signal-primary transition-colors">
        {yearShow}
      </p>
      <p className="mt-2 text-sm text-ink-400 leading-snug line-clamp-2">{label}</p>
      <p className="mt-2 text-[11px] font-mono text-ink-600 truncate group-hover:text-ink-500">
        {safeHost(point.url)}
      </p>
    </a>
  );
}

function EmptyEnd({ isEnglish, side }: { isEnglish: boolean; side: 'global' | 'korean' }) {
  return (
    <div className="rounded-xl border border-dashed border-ink-800/50 p-4 text-sm text-ink-600">
      {isEnglish
        ? side === 'global'
          ? 'Global year not parsed'
          : 'Korean year not parsed'
        : side === 'global'
          ? '글로벌 연도 없음'
          : '한국 연도 없음'}
    </div>
  );
}

function safeHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.slice(0, 40);
  }
}
