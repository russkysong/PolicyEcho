import type { Metadata } from 'next';

// page.tsx is a client component, so route metadata lives in this layout.
export const metadata: Metadata = {
  title: 'Themes | PolicyEcho',
  description:
    'Thematic clusters of echo patterns — semantically grouped governance agendas showing which policy families echo into Korean law together.',
};

export default function ThemesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
