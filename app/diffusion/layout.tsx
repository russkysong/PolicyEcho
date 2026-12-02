import type { Metadata } from 'next';

// page.tsx is a client component, so route metadata lives in this layout.
export const metadata: Metadata = {
  title: 'Diffusion | PolicyEcho',
  description:
    'How governance agendas spread regionally before reaching Korea — diffusion paths, timing, and vocabulary overlap across jurisdictions.',
};

export default function DiffusionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
