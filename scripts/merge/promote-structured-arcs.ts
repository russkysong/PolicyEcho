/**
 * Promote every remaining non-hand-curated Agenda Arc into
 * data/agenda-arcs-curated-remainder.json as curated provenance.
 *
 * Uses structureFromPattern / structureFromEcho (dual global + Korean purpose,
 * stage sides, reasoning echo) from existing fields only — no new claims.
 *
 * Run: npx tsx scripts/merge/promote-structured-arcs.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { patterns } from '../../lib/patterns';
import { echoPatterns, type EchoPattern } from '../../app/lib/echoPatterns';
import { CURATED_AGENDA_ARCS } from '../../lib/agenda-arcs-curated-batch';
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

function splitArrow(topic: string): { globalSide: string; koreaSide: string } | null {
  const parts = topic.split(/\s*→\s*|\s*->\s*/).map((p) => p.trim()).filter(Boolean);
  if (parts.length < 2) return null;
  return { globalSide: parts[0], koreaSide: parts[parts.length - 1] };
}

/** Prefer a concise global-purpose line from the topic arrow when Latin-script. */
function globalPurposeFromTopic(topic: string, origin: string, fallback: string): string {
  const split = splitArrow(topic);
  if (!split) return fallback;
  // Avoid Hangul inside the English purpose line (use structured fallback instead).
  if (/[가-힣]/.test(split.koreaSide) || /[가-힣]/.test(split.globalSide)) {
    return fallback;
  }
  return `Carry ${origin} rules into domestic effect: align ${split.koreaSide} under ${split.globalSide}.`;
}

const alreadyCurated = new Set([
  ...Object.keys(CURATED_AGENDA_ARCS),
  ...echoPatterns.filter((ep) => ep.agenda_arc).map((ep) => ep.id),
]);

const arcs: Record<string, AgendaArc> = {};

for (const p of patterns) {
  const ep = findEcho(p.id, p.topic);
  if (ep?.agenda_arc || CURATED_AGENDA_ARCS[p.id] || alreadyCurated.has(p.id)) {
    continue;
  }

  const structured = ep ? structureFromEcho(ep, p) : structureFromPattern(p);
  const origin = p.agendaTags[0] || structured.startedWhere || 'International body';
  const startedHow =
    p.date.includes('→') || p.date.includes('->') ? p.date : structured.startedHow;

  arcs[p.id] = {
    ...structured,
    purpose: globalPurposeFromTopic(p.topic, origin, structured.purpose),
    // purposeKo stays global-side KO from globalTextKo (structure) — never koreanText
    startedWhere: structured.startedWhere || origin,
    startedHow,
  };
}

const outPath = path.join(process.cwd(), 'data', 'agenda-arcs-curated-remainder.json');
const payload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  count: Object.keys(arcs).length,
  note:
    'Promoted with dual global/Korean purpose, stage sides, and reasoning echo from existing pattern fields only. Hand-curated batch and echo agenda_arc still win. Not a claim of coordination.',
  arcs,
};

fs.writeFileSync(outPath, JSON.stringify(payload), 'utf-8');
console.log(`Wrote ${outPath}: ${payload.count} curated-remainder arcs.`);
