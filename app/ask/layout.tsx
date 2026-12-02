import type { Metadata } from 'next';

// page.tsx is a client component, so route metadata lives in this layout.
export const metadata: Metadata = {
  title: 'Ask the Patterns | PolicyEcho',
  description:
    'Ask questions about echo patterns in English or Korean — hybrid keyword and semantic retrieval over all tracked records, answered from curated fields only.',
};

export default function AskLayout({ children }: { children: React.ReactNode }) {
  return children;
}
