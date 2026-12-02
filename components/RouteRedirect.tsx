'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

/* Client-side redirect stub for renamed routes. Static export can't do server
   redirects, so the old URL renders this: JS replaces the history entry on
   mount, and a visible link covers the no-JS / slow case. */
export function RouteRedirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return (
    <div className="min-h-[50vh] flex items-center justify-center px-6">
      <Link href={to} className="text-sm font-mono text-signal-primary hover:underline">
        This page moved — continue to {to} →
      </Link>
    </div>
  );
}
