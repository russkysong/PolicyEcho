import type { Metadata } from 'next';
import MethodologyContent from './MethodologyContent';

export const metadata: Metadata = {
  title: 'Methodology | PolicyEcho',
  description:
    'How PolicyEcho scores soft-law → Korean-law echoes: evidence tiers A–D, rejection rules, hypothesis framing, and corrections policy.',
  openGraph: {
    title: 'Methodology | PolicyEcho',
    description: 'How PolicyEcho scores soft-law → Korean-law echoes: evidence tiers A–D, rejection rules, and corrections.',
  },
};

export default function MethodologyPage() {
  return <MethodologyContent />;
}
