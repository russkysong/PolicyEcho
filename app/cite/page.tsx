import type { Metadata } from 'next';
import CiteContent from './CiteContent';

export const metadata: Metadata = {
  title: 'Cite | PolicyEcho',
  description: 'Recommended citation and BibTeX for PolicyEcho and individual echo patterns.',
  openGraph: {
    title: 'Cite | PolicyEcho',
    description: 'Recommended citation and BibTeX for PolicyEcho and individual echo patterns.',
  },
};

export default function CitePage() {
  return <CiteContent />;
}
