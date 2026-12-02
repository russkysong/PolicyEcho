import type { Metadata } from 'next';
import ForecastContent from './ForecastContent';

export const metadata: Metadata = {
  title: 'Forecast — Not-Yet Echoes | PolicyEcho',
  description:
    'Governance trends already reaching Koreans through foreign platforms and global standards that Korean domestic law has not yet codified — forecasts, with reasoning and evidence.',
};

export default function ForecastPage() {
  return <ForecastContent />;
}
