import type { Metadata } from 'next';
import GalleryContent from './GalleryContent';

export const metadata: Metadata = {
  title: 'Gallery — Ways to see echoes | PolicyEcho',
  description:
    'Browse PolicyEcho patterns as a swipe deck, evidence-tier walls, origin mosaics, or a year strip — different lenses on the same forensic corpus.',
  openGraph: {
    title: 'Gallery — Ways to see echoes | PolicyEcho',
    description: 'Browse PolicyEcho patterns as a swipe deck, evidence-tier walls, origin mosaics, or a year strip.',
  },
};

export default function GalleryPage() {
  return <GalleryContent />;
}
