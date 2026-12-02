/** Goal deliverable: plain-DOM blockquote evidence view (harness round 5). */
import type { ReactNode } from 'react';
import { ArrowRight, Clock, Globe, Landmark } from 'lucide-react';
import type { EchoEvidenceBriefContent } from '@/lib/echo-evidence-brief';
import { EVIDENCE_LABELS } from '@/lib/confidence-tier';
import { highlightPaired } from '@/lib/highlight-paired';

type Locale = 'en' | 'ko';

export default function EchoEvidenceBriefView({
  brief,
  locale = 'en',
}: {
  brief: EchoEvidenceBriefContent;
  locale?: Locale;
}) {
  if (!brief.hasContent) {
    return (
      <section className="surface-elevated p-6" data-evidence-gap="true">
        <p className="text-sm text-ink-400">{locale === 'en'
          ? 'Primary passages are not recorded for both sides in this brief.'
          : '이 요약에는 양쪽의 1차 출처 구절이 모두 기록되어 있지 않습니다.'}</p>
      </section>
    );
  }

  const isEnglish = locale === 'en';
  const title = isEnglish ? 'Echo Evidence Brief' : '패턴 증거 요약';
  const subtitle = isEnglish
    ? 'Compare the recorded passages, document dates and institutional pathway.'
    : '기록된 구절과 문서 날짜, 기관별 경로를 비교합니다.';

  const globalQuote = brief.globalQuote!;
  const koreanQuote = brief.koreanQuote!;
  const temporalLabel = isEnglish
    ? EVIDENCE_LABELS.temporal[brief.temporal].en
    : EVIDENCE_LABELS.temporal[brief.temporal].ko;

  const pathwaySteps = isEnglish
    ? [
        { label: 'Global instrument', detail: globalQuote.source },
        { label: 'Temporal direction', detail: `${temporalLabel} · ${brief.timeline}` },
        { label: 'Korean instrument', detail: koreanQuote.source },
      ]
    : [
        { label: '글로벌 기준', detail: globalQuote.source },
        { label: '시간적 방향', detail: `${temporalLabel} · ${brief.timeline}` },
        { label: '한국 문서', detail: koreanQuote.source },
      ];

  return (
    <section
      className="surface-elevated p-6 lg:p-7 border-l-2 border-signal-primary/40"
      data-testid="echo-evidence-brief"
      data-ssr-echo-brief="true"
    >
      <h2 className="text-base font-semibold text-ink-100 mb-2">{title}</h2>
      <p className="text-xs text-ink-500 mb-5 leading-relaxed">{subtitle}</p>

      <p className="text-sm text-ink-300 leading-relaxed mb-6">
        {isEnglish ? brief.summaryEn : brief.summaryKo}
      </p>

      <EchoPathway steps={pathwaySteps} isEnglish={isEnglish} temporalLabel={temporalLabel} />

      {brief.matchedConcepts.length > 0 && (
        <VocabularyBridge concepts={brief.matchedConcepts} isEnglish={isEnglish} />
      )}

      <div className="rounded-xl border border-ink-800/60 bg-ink-950/30 p-4 mb-6">
        <span className="text-[10px] font-mono uppercase text-ink-500">
          {isEnglish ? 'Side-by-side echo comparison' : '쌍대 패턴 비교'}
        </span>
        <div className="grid gap-4 md:grid-cols-2 mt-4">
          <ComparisonColumn
            icon={<Globe className="w-3.5 h-3.5 text-signal-primary" />}
            label={isEnglish ? `Global (${brief.origin})` : `글로벌 (${brief.origin})`}
            text={brief.globalBody}
            concepts={brief.matchedConcepts}
            side="global"
            markClass="mark-global"
          />
          <ComparisonColumn
            icon={<Landmark className="w-3.5 h-3.5 text-signal-secondary" />}
            label={isEnglish ? `Korean echo (${brief.agency})` : `한국 패턴 (${brief.agency})`}
            text={brief.koreanBody}
            concepts={brief.matchedConcepts}
            side="korean"
            markClass="mark-korean"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 mb-6">
        <QuoteBlock
          label={isEnglish ? 'Global source note' : '글로벌 출처 메모'}
          source={globalQuote.source}
          url={globalQuote.url}
          quote={globalQuote.quote}
          dataQuote="global"
        />
        <QuoteBlock
          label={isEnglish ? 'Korean source note' : '한국 출처 메모'}
          source={koreanQuote.source}
          url={koreanQuote.url}
          quote={koreanQuote.quoteKo || koreanQuote.quote}
          dataQuote="korean"
        />
      </div>

      {brief.discourseLeads.length > 0 && (
        <div className="rounded-xl border border-signal-secondary/20 bg-signal-secondary/[0.03] p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold text-ink-200">
              {isEnglish ? 'X / discourse discovery leads' : 'X·담론 발견 맥락'}
            </span>
            <span className="text-[10px] font-mono text-signal-warning border border-signal-warning/30 rounded px-1.5 py-0.5">
              {isEnglish ? 'not tier evidence' : '등급 증거 아님'}
            </span>
          </div>
          <ul className="space-y-3">
            {brief.discourseLeads.map((lead, i) => (
              <li key={i} className="text-xs text-ink-400 leading-relaxed">
                <span className="font-mono text-ink-600 mr-2">[{lead.refs.join(', ')}]</span>
                {isEnglish ? lead.summaryEn : lead.summaryKo}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function EchoPathway({
  steps,
  isEnglish,
  temporalLabel,
}: {
  steps: { label: string; detail: string }[];
  isEnglish: boolean;
  temporalLabel: string;
}) {
  return (
    <div className="mb-6 rounded-xl border border-signal-primary/20 bg-signal-primary/[0.03] p-4">
      <span className="text-[10px] font-mono uppercase text-ink-500">
        {isEnglish ? 'Echo pathway' : '패턴 전파 경로'}
      </span>
      <ol className="mt-3 grid gap-3 sm:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.label} className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-ink-900 border border-ink-700 flex items-center justify-center text-[10px] font-mono text-signal-primary">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-mono uppercase text-ink-500">{step.label}</p>
              <p className="text-sm text-ink-200 leading-snug mt-1">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center gap-1.5 text-[10px] text-ink-500 font-mono">
        <Clock className="w-3 h-3" />
        {temporalLabel}
      </p>
    </div>
  );
}

function VocabularyBridge({
  concepts,
  isEnglish,
}: {
  concepts: { global: string; korean: string }[];
  isEnglish: boolean;
}) {
  return (
    <div className="mb-6 rounded-xl border border-signal-secondary/25 bg-signal-secondary/[0.04] p-4">
      <span className="text-[10px] font-mono uppercase text-ink-500">
        {isEnglish ? 'Vocabulary bridge (matched concepts)' : '어휘 다리 (매칭 개념)'}
      </span>
      <p className="text-xs text-ink-500 mt-2 mb-3 leading-relaxed">
        {isEnglish
          ? 'These term pairs are the visible echo signal — the same policy idea under different languages.'
          : '아래 용어 쌍이 눈에 보이는 패턴 신호입니다 — 다른 언어로 표현된 동일 정책 개념.'}
      </p>
      <div className="flex flex-wrap gap-2">
        {concepts.slice(0, 6).map((c, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ink-950/50 border border-ink-800/60 text-xs"
          >
            <span className="text-signal-primary font-medium">{c.global}</span>
            <ArrowRight className="w-3 h-3 text-ink-600 shrink-0" />
            <span className="text-signal-secondary font-medium">{c.korean}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ComparisonColumn({
  icon,
  label,
  text,
  concepts,
  side,
  markClass,
}: {
  icon: ReactNode;
  label: string;
  text: string;
  concepts: { global: string; korean: string }[];
  side: 'global' | 'korean';
  markClass: string;
}) {
  return (
    <div className="rounded-lg border border-ink-800/50 bg-ink-950/40 p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-ink-500 mb-2">
        {icon}
        {label}
      </div>
      <p className="text-sm text-ink-300 leading-relaxed">
        {highlightPaired(text, concepts, side, markClass)}
      </p>
    </div>
  );
}

function QuoteBlock({
  label,
  source,
  url,
  quote,
  dataQuote,
}: {
  label: string;
  source: string;
  url: string;
  quote: string;
  dataQuote: string;
}) {
  return (
    <div className="rounded-xl border border-ink-800/60 p-4">
      <span className="text-[10px] font-mono uppercase text-ink-500">{label}</span>
      <p className="text-sm font-medium text-ink-200 mt-3 mb-2">{source}</p>
      <p
        className="text-sm text-ink-400 leading-relaxed border-l-2 border-signal-secondary/30 pl-3"
        data-source-note={dataQuote}
      >
        {quote}
      </p>
      <p className="mt-3 text-[10px] font-mono text-ink-600 truncate">{url}</p>
    </div>
  );
}
