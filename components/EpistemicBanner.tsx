'use client';

import { useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';

type Props = {
  className?: string;
  /** One-line compact chrome (Tracker fold). */
  compact?: boolean;
  /** Persist dismiss in sessionStorage under this key. */
  dismissKey?: string;
};

export default function EpistemicBanner({ className = '', compact = false, dismissKey }: Props) {
  const { isEnglish } = useLocale();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!dismissKey || typeof window === 'undefined') return;
    try {
      if (sessionStorage.getItem(dismissKey) === '1') setHidden(true);
    } catch {
      /* ignore */
    }
  }, [dismissKey]);

  if (hidden) return null;

  const copy = isEnglish
    ? 'Similarity-based hypotheses — not causation. Open the sources and judge the linkage yourself.'
    : '유사성 기반 가설이며 인과 증명이 아닙니다. 출처를 열고 연결을 직접 판단하세요.';

  function dismiss() {
    setHidden(true);
    if (!dismissKey || typeof window === 'undefined') return;
    try {
      sessionStorage.setItem(dismissKey, '1');
    } catch {
      /* ignore */
    }
  }

  if (compact) {
    return (
      <div
        className={`flex items-center gap-2 rounded-lg border border-signal-secondary/20 bg-signal-secondary/[0.03] px-3 py-1.5 text-[12px] text-ink-400 leading-snug ${className}`}
        role="note"
      >
        <Info className="w-3.5 h-3.5 text-signal-secondary shrink-0" />
        <p className="min-w-0 flex-1">{copy}</p>
        {dismissKey && (
          <button
            type="button"
            onClick={dismiss}
            className="shrink-0 p-0.5 rounded text-ink-600 hover:text-ink-300"
            aria-label={isEnglish ? 'Dismiss' : '닫기'}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-signal-secondary/20 bg-signal-secondary/[0.03] p-4 flex items-start gap-3 ${className}`}
    >
      <Info className="w-4 h-4 text-signal-secondary shrink-0 mt-0.5" />
      <div>
        <p className="text-sm text-ink-300 leading-relaxed">
          {isEnglish
            ? 'Echo patterns are similarity-based hypotheses, not proof of causation. Open the sources and evaluate the linkage yourself.'
            : '뻐꾸기 패턴은 유사성 기반 가설이며 인과성 증거는 아닙니다. 출처를 열어 연결고리를 직접 평가하세요.'}
        </p>
      </div>
    </div>
  );
}
