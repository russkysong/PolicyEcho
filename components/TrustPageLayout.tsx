'use client';

import type { ReactNode } from 'react';

/**
 * Shared two-column shell for Method / Cite / Changelog.
 * Left: readable main column. Right: sticky rail (≥lg); stacks on mobile.
 */
export default function TrustPageLayout({
  breadcrumb,
  title,
  intro,
  children,
  rail,
  railFirstOnMobile = false,
}: {
  breadcrumb?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  rail: ReactNode;
  /** When true, rail appears above main on small screens. */
  railFirstOnMobile?: boolean;
}) {
  return (
    <div className="min-h-[calc(100dvh-3.5rem)] max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {breadcrumb}
      <div className="mb-8 max-w-3xl">
        {title}
        {intro}
      </div>

      <div
        className={`grid gap-8 lg:grid-cols-[minmax(0,1fr)_16.5rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_18rem] items-start ${
          railFirstOnMobile ? 'grid-flow-dense' : ''
        }`}
      >
        <div className={`min-w-0 max-w-3xl ${railFirstOnMobile ? 'order-2 lg:order-1' : ''}`}>
          {children}
        </div>
        <aside
          className={`min-w-0 ${
            railFirstOnMobile ? 'order-1 lg:order-2' : ''
          } lg:sticky lg:top-20 lg:self-start`}
        >
          <div className="surface p-4 space-y-4 text-sm">{rail}</div>
        </aside>
      </div>
    </div>
  );
}

export function TrustRailBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-500 mb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}
