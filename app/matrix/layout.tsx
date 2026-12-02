import type { Metadata } from 'next';

// The matrix now lives on the dashboard (/#matrix); this route is a redirect stub.
export const metadata: Metadata = {
  title: 'Moved to dashboard | PolicyEcho',
  robots: { index: false },
};

export default function MatrixLayout({ children }: { children: React.ReactNode }) {
  return children;
}
