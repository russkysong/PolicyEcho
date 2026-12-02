import type { EnrichedPattern } from '@/lib/pattern-enrichment';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import EchoEvidenceBriefView from '@/components/EchoEvidenceBriefView';

/** Server-rendered evidence brief — included in static HTML and curl responses. */
export default function EchoEvidenceBriefSSR({ pattern }: { pattern: EnrichedPattern }) {
  const brief = buildEchoEvidenceBrief(pattern);
  return <EchoEvidenceBriefView brief={brief} locale="en" />;
}