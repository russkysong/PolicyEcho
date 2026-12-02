#!/usr/bin/env node
// Merge the 4 re-verify result batches into data/reverify-overrides.json, an
// { id -> { confidence, verified, matchedConcepts } } map that pattern-enrichment
// layers on top of echoData for the 96 patterns that had no echo layer. Only
// entries the agents actually raised (confidence > 0) become overrides; ones left
// at 0 need no override (0 is already the default).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const dir = 'stages/01_discovery/output';
const out = {};
let total = 0, raised = 0;
for (let i = 1; i <= 4; i++) {
  const f = `${dir}/reverify_results_${i}.json`;
  if (!existsSync(f)) { console.log(`MISSING ${f}`); continue; }
  const arr = JSON.parse(readFileSync(f, 'utf8'));
  for (const r of arr) {
    total++;
    if (!r || !r.id) continue;
    // Only apply genuinely-supported results (verified + meaningful confidence).
    // Low/wrong-source/unverifiable ones stay 0 and are surfaced in the audit report.
    if (typeof r.confidence === 'number' && r.confidence >= 30 && r.sourceVerified === true) {
      out[r.id] = {
        confidence: Math.min(92, Math.max(0, r.confidence)),
        verified: r.sourceVerified === true,
        matchedConcepts: Array.isArray(r.matchedConcepts)
          ? r.matchedConcepts.filter(c => c && c.global && c.korean).map(c => ({ global: c.global, korean: c.korean }))
          : [],
      };
      raised++;
    }
  }
}
writeFileSync('data/reverify-overrides.json', JSON.stringify(out, null, 2) + '\n');
console.log(`processed ${total} results; ${raised} raised above 0 → data/reverify-overrides.json (${Object.keys(out).length} overrides)`);
// quick confidence distribution
const buckets = { '1-40': 0, '50-70': 0, '80+': 0, 'other': 0 };
for (const v of Object.values(out)) {
  const c = v.confidence;
  if (c <= 40) buckets['1-40']++; else if (c <= 70) buckets['50-70']++; else if (c >= 80) buckets['80+']++; else buckets.other++;
}
console.log('distribution:', JSON.stringify(buckets));
