// One-off: recognition health — for each pattern, retrieve by its own echoTitle
// and check rank-1 + top-5 self-hit. Run: npx tsx scripts/data/_recognition-audit.mts
import { AskRetriever } from '@/lib/ask-retriever';
import list from '@/public/patterns-list.json';

const records = list as any[];
const retr = new AskRetriever(records);
const byId = new Map(records.map(r => [r.id, r] as const));

let rank1 = 0, top5 = 0, unreachable = 0;
const notRank1: { id: string; rank: number; top: string; topTitle: string }[] = [];
const absent: string[] = [];

for (const r of records) {
  const q = r.echoTitle || r.topic;
  const hits = retr.retrieve(q, 5);
  if (hits.length === 0) { unreachable++; absent.push(r.id); continue; }
  const idx = hits.findIndex(h => h.record.id === r.id);
  if (idx === 0) rank1++;
  if (idx >= 0 && idx < 5) top5++;
  if (idx !== 0) notRank1.push({ id: r.id, rank: idx >= 0 ? idx + 1 : -1, top: hits[0].record.id, topTitle: hits[0].record.echoTitle || hits[0].record.topic });
}

console.log(`N=${records.length}`);
console.log(`rank-1 by own echoTitle: ${rank1}/${records.length} (${(100*rank1/records.length).toFixed(1)}%)`);
console.log(`top-5 self-hit:           ${top5}/${records.length} (${(100*top5/records.length).toFixed(1)}%)`);
console.log(`unreachable (0 hits):     ${unreachable}`);
if (absent.length) console.log('  absent:', absent.slice(0, 20).join(', '));
console.log(`not rank-1: ${notRank1.length}`);
for (const x of notRank1) console.log(`  ${x.id.padEnd(30)} rank=${x.rank}  outrankedBy=${x.top}  [${x.topTitle}]`);