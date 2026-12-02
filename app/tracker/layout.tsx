import type { Metadata } from 'next';

// page.tsx is a client component, so route metadata lives in this layout.
export const metadata: Metadata = {
  title: 'Tracker | PolicyEcho',
  description:
    'Browse and search all tracked echo patterns — global governance agendas that resurface in Korean law, each linked to its primary sources and evidence tier.',
};

export default function TrackerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
