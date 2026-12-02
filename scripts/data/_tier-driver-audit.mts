// One-off: classify what actually drives each pattern's tier, straight from
// the enrichment module. Run: npx tsx scripts/data/_tier-driver-audit.mts
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';

const driver = (p: EnrichedPattern): string => {
  const sc = p.evidenceScorecard;
  if (sc.linkage === 'citation') return 'A: citation (mechanistic)';
  if (sc.linkage === 'committee') return 'B/C: committee (mechanistic)';
  if (sc.linkage === 'agency-reference') return 'B: agency-reference (URL heuristic)';
  // none
  return `${p.confidenceTier}: no-linkage`;
};

const buckets: Record<string, { count: number; ids: string[] }> = {};
for (const p of enrichedPatterns) {
  const d = driver(p);
  (buckets[d] ??= { count: 0, ids: [] }).count++;
  if (buckets[d].ids.length < 3) buckets[d].ids.push(p.id);
}

console.log(`total: ${enrichedPatterns.length}`);
for (const [d, b] of Object.entries(buckets).sort((a, b) => b[1].count - a[1].count)) {
  console.log(`${b.count.toString().padStart(4)}  ${d}  e.g. ${b.ids.join(', ')}`);
}

// Cross-check: tier distribution
const tier: Record<string, number> = {};
for (const p of enrichedPatterns) tier[p.confidenceTier] = (tier[p.confidenceTier] ?? 0) + 1;
console.log('\ntier dist:', tier);

// Honesty check: how many B-tier records have NO mechanistic evidence (pure URL heuristic)?
const bNoMech = enrichedPatterns.filter(
  p => p.confidenceTier === 'B' && !p.mechanisticEvidence,
).length;
const bWithMech = enrichedPatterns.filter(
  p => p.confidenceTier === 'B' && p.mechanisticEvidence,
).length;
console.log(`B-tier: ${bNoMech} URL-heuristic-only, ${bWithMech} with mechanistic evidence`);