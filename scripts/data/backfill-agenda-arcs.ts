/**
 * Build data/agenda-arcs-structured.json for every pattern lacking a hand-curated agenda_arc.
 *
 * Uses only fields already on Pattern / EchoPattern (timelines, origins, sources, bodies).
 * Run: npx tsx scripts/data/backfill-agenda-arcs.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { patterns } from '../../lib/patterns';
import { echoPatterns, type EchoPattern } from '../../app/lib/echoPatterns';
import { CURATED_AGENDA_ARCS } from '../../lib/agenda-arcs-curated-batch';
import { CURATED_AGENDA_ARCS_REMAINDER } from '../../lib/agenda-arcs-curated-remainder';
import { structureFromEcho, structureFromPattern } from '../../lib/structure-agenda-arc';
import type { AgendaArc } from '../../lib/agenda-arc';

function normalizeTopic(topic: string): string {
  return topic.toLowerCase().replace(/[^a-z0-9가-힣\s]/g, '').replace(/\s+/g, ' ').trim();
}

function findEcho(patternId: string, topic: string): EchoPattern | undefined {
  const direct = echoPatterns.find((ep) => ep.id === patternId);
  if (direct) return direct;
  const norm = normalizeTopic(topic);
  return echoPatterns.find((ep) => {
    const key = normalizeTopic(ep.topic);
    return key === norm || key.includes(norm) || norm.includes(key);
  });
}

const outPath = path.join(process.cwd(), 'data', 'agenda-arcs-structured.json');

const arcs: Record<string, AgendaArc> = {};
let skippedCurated = 0;

for (const p of patterns) {
  const ep = findEcho(p.id, p.topic);
  if (ep?.agenda_arc || CURATED_AGENDA_ARCS[p.id] || CURATED_AGENDA_ARCS_REMAINDER[p.id]) {
    skippedCurated += 1;
    continue;
  }
  arcs[p.id] = ep ? structureFromEcho(ep, p) : structureFromPattern(p);
}

const payload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  count: Object.keys(arcs).length,
  skippedCurated,
  note:
    'Structured from existing pattern/echo fields only. Hand-curated agenda_arc on echoPatterns wins at resolve time. Not a claim of coordination.',
  arcs,
};

fs.writeFileSync(outPath, JSON.stringify(payload), 'utf-8');
console.log(
  `Wrote ${outPath}: ${payload.count} structured arcs (skipped ${skippedCurated} hand-curated).`,
);
