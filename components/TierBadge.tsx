'use client';

import { EVIDENCE_LABELS, type ConfidenceTier } from '@/lib/confidence-tier';
import { useLocale } from '@/lib/locale-context';

/* Strength is shown as an evidence tier (A strongest), never a percentage.
   Single source of truth for the tier chip used across the app. */
const TIER_CLASS: Record<string, string> = {
  A: 'text-signal-success bg-signal-success/10 border-signal-success/30',
  B: 'text-signal-secondary bg-signal-secondary/10 border-signal-secondary/30',
  C: 'text-signal-warning bg-signal-warning/10 border-signal-warning/30',
  D: 'text-ink-400 bg-ink-800/60 border-ink-700/60',
};

export default function TierBadge({
  tier,
  showLabel = false,
  className = '',
}: {
  tier: ConfidenceTier;
  showLabel?: boolean;
  className?: string;
}) {
  const { isEnglish } = useLocale();
  const full = isEnglish ? EVIDENCE_LABELS.tier[tier].en : EVIDENCE_LABELS.tier[tier].ko;
  const short = full.split(' — ')[0];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-mono font-semibold whitespace-nowrap ${TIER_CLASS[tier] ?? TIER_CLASS.D} ${className}`}
      title={full}
    >
      {tier}
      {showLabel && <span className="font-medium">{short}</span>}
    </span>
  );
}
