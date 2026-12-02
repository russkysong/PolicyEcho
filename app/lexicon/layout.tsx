import type { Metadata } from 'next';

// page.tsx is a client component, so route metadata lives in this layout.
export const metadata: Metadata = {
  title: 'Lexicon | PolicyEcho',
  description:
    'The loaded vocabulary of global governance, decoded — what each agenda term sounds like versus what it actually encodes, grouped by rhetorical tactic.',
};

export default function LexiconLayout({ children }: { children: React.ReactNode }) {
  return children;
}
