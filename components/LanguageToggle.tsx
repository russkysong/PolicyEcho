'use client';

import { useLocale, type AppLocale } from '@/lib/locale-context';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  const btn = (value: AppLocale, label: string) => (
    <button
      type="button"
      onClick={() => setLocale(value)}
      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-primary/40 ${
        locale === value
          ? 'bg-signal-primary/12 text-signal-primary border border-signal-primary/25'
          : 'bg-transparent text-ink-500 hover:text-ink-300 border border-transparent'
      }`}
      aria-pressed={locale === value}
    >
      {label}
    </button>
  );

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-xl border border-ink-800 bg-ink-900/80 p-0.5 ${className}`}
      role="group"
      aria-label="Display language mode"
    >
      {btn('english', 'EN')}
      {btn('bilingual', 'KO')}
    </div>
  );
}
