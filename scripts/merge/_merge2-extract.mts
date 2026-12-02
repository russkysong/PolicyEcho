import { echoPatterns } from '@/app/lib/echoPatterns';
import { writeFileSync } from 'node:fs';
const dels = [
  'oecd-ai-principles-1', 'wco-safe-framework-1', 'outer-space-treaty-2', 'wipo-copyright-2',
  'mtcr-export-control-2', 'iais-icp-2', 'uncitral-insolvency-2', 'un-digital-compact-1',
  'iaea-nuclear-safety-standards-1', 'who-pandemic-agreement-korea', 'imf-fiscal-transparency-korea',
  'cat-torture-1',
];
const byId = new Map(echoPatterns.map(e => [e.id, e]));
const out: Record<string, any> = {};
for (const id of dels) {
  const e = byId.get(id);
  if (!e) { out[id] = { echo: false }; continue; }
  out[id] = { echo: true, confidence: e.confidence, verified: e.verified, matched_concepts: e.matched_concepts ?? [] };
}
writeFileSync('scripts/merge/_merge2-port-data.json', JSON.stringify(out, null, 2));
for (const id of dels) {
  const d = out[id];
  console.log(`${id.padEnd(34)} echo=${d.echo} conf=${d.confidence ?? '-'} ver=${d.verified ?? '-'} cs=${(d.matched_concepts ?? []).length}`);
}