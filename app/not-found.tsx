'use client';

import Link from 'next/link';
import { Radar } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100dvh-3.5rem)] flex flex-col items-center justify-center px-4 sm:px-6 text-center">
      <div className="w-16 h-16 bg-signal-primary/10 rounded-2xl flex items-center justify-center mb-6 border border-signal-primary/20">
        <Radar className="w-8 h-8 text-signal-primary" />
      </div>
      <h1 className="text-4xl font-bold text-ink-100 tracking-tight mb-2">404</h1>
      <p className="text-ink-400 text-sm mb-8 max-w-sm">
        This signal has no echo. The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-signal-primary/10 border border-signal-primary/20 text-signal-primary text-sm font-semibold hover:bg-signal-primary/15 transition-colors"
      >
        ← Return to Dashboard
      </Link>
    </div>
  );
}
