import type { Metadata } from 'next';
import { RouteRedirect } from '@/components/RouteRedirect';

export const metadata: Metadata = { title: 'Moved to Ledger | PolicyEcho', robots: { index: false } };

export default function InsightsRedirect() {
  return <RouteRedirect to="/ledger" />;
}
