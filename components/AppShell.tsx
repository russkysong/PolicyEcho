'use client';

import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { SidebarNav } from './SidebarNav';
import { TopBar } from './TopBar';
import { KeyboardShortcuts } from './KeyboardShortcuts';

interface AppShellProps {
  children: ReactNode;
}

function TopBarFallback() {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-ink-900/60 bg-vault-base/90" />
  );
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-[100dvh] bg-ink-950 text-ink-200">
      <SidebarNav />
      <div className="flex flex-col flex-1 min-w-0">
        <Suspense fallback={<TopBarFallback />}>
          <TopBar />
        </Suspense>
        <main className="flex-1 min-w-0 overflow-x-hidden pb-16 lg:pb-0" data-page-transition>
          {children}
        </main>
      </div>
      <KeyboardShortcuts />
    </div>
  );
}
