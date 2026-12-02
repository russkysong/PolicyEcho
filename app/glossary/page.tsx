import type { Metadata } from 'next';
import { RouteRedirect } from '@/components/RouteRedirect';

export const metadata: Metadata = { title: 'Moved to Lexicon | PolicyEcho', robots: { index: false } };

export default function GlossaryRedirect() {
  return <RouteRedirect to="/lexicon" />;
}
