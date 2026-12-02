'use client';

import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-[100dvh] bg-ink-950 text-ink-100 flex items-center justify-center p-6">
            <div className="max-w-md text-center space-y-4">
              <p className="text-signal-warning font-mono text-base">Something went wrong</p>
              <p className="text-ink-600 text-sm">{this.state.error?.message}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-xl border border-signal-success/30 text-signal-success text-sm hover:bg-signal-success/10 transition-colors"
              >
                Reload page
              </button>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
