'use client';

import { ShieldCheck, AlertTriangle, Activity, FileText, Calendar, Link2, Sparkles } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import { EVIDENCE_LABELS } from '@/lib/confidence-tier';
import type { EnrichedPattern } from '@/lib/pattern-enrichment';

type TierStyle = {
  badge: string;
  border: string;
  icon: React.ReactNode;
};

function tierStyle(tier: string): TierStyle {
  switch (tier) {
    case 'A':
      return {
        badge: 'bg-signal-success/10 text-signal-success border-signal-success/30',
        border: 'border-signal-success/20',
        icon: <ShieldCheck className="w-4 h-4" />,
      };
    case 'B':
      return {
        badge: 'bg-signal-secondary/10 text-signal-secondary border-signal-secondary/30',
        border: 'border-signal-secondary/20',
        icon: <Activity className="w-4 h-4" />,
      };
    case 'C':
      return {
        badge: 'bg-signal-warning/10 text-signal-warning border-signal-warning/30',
        border: 'border-signal-warning/20',
        icon: <AlertTriangle className="w-4 h-4" />,
      };
    default:
      return {
        badge: 'bg-ink-800 text-ink-400 border-ink-700',
        border: 'border-ink-800/60',
        icon: <AlertTriangle className="w-4 h-4" />,
      };
  }
}

function dimensionColor(value: string): string {
  switch (value) {
    case 'strong':
    case 'global-first':
    case 'citation':
      return 'text-signal-success bg-signal-success/10 border-signal-success/20';
    case 'moderate':
    case 'same-period':
    case 'committee':
    case 'agency-reference':
      return 'text-signal-secondary bg-signal-secondary/10 border-signal-secondary/20';
    case 'weak':
    case 'unclear':
    case 'none':
    case 'korea-first':
      return 'text-ink-400 bg-ink-800 border-ink-700';
    default:
      return 'text-ink-400 bg-ink-800 border-ink-700';
  }
}

export default function EvidenceScorecard({ pattern }: { pattern: EnrichedPattern }) {
  const { isEnglish } = useLocale();
  const { evidenceScorecard, confidenceTier } = pattern;
  const style = tierStyle(confidenceTier);
  const tierLabel = EVIDENCE_LABELS.tier[confidenceTier];

  const dimensions = [
    {
      key: 'semantic',
      icon: <FileText className="w-3.5 h-3.5" />,
      labelEn: 'Semantic',
      labelKo: '의미',
      value: evidenceScorecard.semantic,
      valueLabel: EVIDENCE_LABELS.semantic[evidenceScorecard.semantic],
    },
    {
      key: 'temporal',
      icon: <Calendar className="w-3.5 h-3.5" />,
      labelEn: 'Temporal',
      labelKo: '시점',
      value: evidenceScorecard.temporal,
      valueLabel: EVIDENCE_LABELS.temporal[evidenceScorecard.temporal],
    },
    {
      key: 'linkage',
      icon: <Link2 className="w-3.5 h-3.5" />,
      labelEn: 'Linkage',
      labelKo: '연결',
      value: evidenceScorecard.linkage,
      valueLabel: EVIDENCE_LABELS.linkage[evidenceScorecard.linkage],
    },
  ];

  return (
    <section className={`surface-elevated p-4 sm:p-6 lg:p-7 border ${style.border}`}>
      <div className="flex flex-col items-start gap-4 mb-5 sm:flex-row sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink-100">
            {isEnglish ? 'Evidence Scorecard' : '증거 평가표'}
          </h2>
          <p className="text-sm text-ink-500 mt-1 max-w-2xl leading-relaxed">
            {isEnglish
              ? 'Three lenses — wording, timing, documented link. Not a single proof score.'
              : '표현·시점·문서 연결 세 렌즈. 단일 증명 점수가 아닙니다.'}
          </p>
        </div>
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${style.badge}`}>
          {style.icon}
          <span className="font-mono">{tierLabel.en.split(' — ')[0]}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {dimensions.map(d => (
          <div key={d.key} className="rounded-xl border border-ink-800/60 bg-ink-900/30 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-2">
              {d.icon}
              {isEnglish ? d.labelEn : d.labelKo}
            </div>
            <span className={`inline-block text-sm font-medium px-2 py-0.5 rounded border ${dimensionColor(d.value)}`}>
              {isEnglish ? d.valueLabel.en : d.valueLabel.ko}
            </span>
          </div>
        ))}
      </div>

      {pattern.semanticDiffusion.method === 'multilingual-embedding' && (
        <div className="rounded-xl border border-signal-secondary/20 bg-signal-secondary/[0.03] p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-signal-secondary" />
            <span className="text-sm font-semibold text-ink-300">
              {isEnglish ? 'Multilingual semantic similarity' : '다국어 의미 유사성'}
            </span>
          </div>
          {pattern.semanticDiffusion.rawCosine && (
            <div className="flex flex-wrap items-center gap-2 mb-2 text-[11px] font-mono text-ink-600">
              <span>{isEnglish ? 'cosine similarity (method detail)' : '코사인 유사도 (방법 세부)'}</span>
              <span className="text-ink-400">{pattern.semanticDiffusion.rawCosine.toFixed(3)}</span>
            </div>
          )}
          <p className="text-sm text-ink-500 leading-relaxed">
            {pattern.semanticDiffusion.methodNote}
          </p>

          {pattern.semanticDiffusion.alignedSentences && pattern.semanticDiffusion.alignedSentences.length > 0 && (
            <div className="mt-3 space-y-2">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-ink-600">
                {isEnglish ? 'Aligned sentences' : '정렬된 문장'}
              </h4>
              {pattern.semanticDiffusion.alignedSentences.slice(0, 3).map((pair, i) => (
                <div key={i} className="rounded-lg border border-ink-800/60 bg-ink-950/40 p-2.5">
                  <p className="text-sm text-ink-300 leading-relaxed mb-1">{pair.global}</p>
                  <div className="flex items-center justify-center gap-2 py-0.5">
                    <div className="h-px flex-1 bg-ink-800" />
                    <span className="text-[11px] font-mono text-ink-600">{isEnglish ? 'aligned' : '정렬'}</span>
                    <div className="h-px flex-1 bg-ink-800" />
                  </div>
                  <p className="text-sm text-ink-300 leading-relaxed mt-1">{pair.korean}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {evidenceScorecard.alternativeExplanations.length > 0 && (
        <details className="rounded-xl border border-ink-800/60 bg-ink-900/30 p-4 group">
          <summary className="list-none cursor-pointer text-sm font-semibold text-ink-300 flex items-center justify-between gap-2 [&::-webkit-details-marker]:hidden">
            <span>{isEnglish ? 'Could also be…' : '다른 가능성…'}</span>
            <span className="text-[11px] font-mono text-ink-500 group-open:hidden">{isEnglish ? 'show' : '펼치기'}</span>
            <span className="text-[11px] font-mono text-ink-500 hidden group-open:inline">{isEnglish ? 'hide' : '접기'}</span>
          </summary>
          <ul className="space-y-1.5 mt-3">
            {evidenceScorecard.alternativeExplanations.map((explanation, i) => (
              <li key={i} className="text-sm text-ink-500 leading-relaxed flex items-start gap-2">
                <span className="text-ink-500 mt-0.5">•</span>
                {explanation}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
