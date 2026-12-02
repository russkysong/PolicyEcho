#!/usr/bin/env node
// Fix 19 environmental conventions miscategorized as `climate` -> `environment`.
// Each has its own echoPattern with category: "climate" (verified); the replacement
// is scoped to each record's object span so legit climate records are untouched.
//   DRY_RUN=1 node scripts/data/_category-fix.mjs   # preview
//   node scripts/data/_category-fix.mjs             # apply
import fs from 'node:fs';
const DRY = process.env.DRY_RUN === '1';
const IDS = [
  'ramsar-inventory-2', 'ramsar-restoration-2', 'ramsar-regional-center-2', 'ramsar-urban-wetlands-2',
  'basel-waste-management-1', 'basel-plastic-waste-1', 'stockholm-pops-management-1', 'stockholm-pfas-1',
  'rotterdam-pic-1', 'minamata-mercury-products-1', 'imo-ballast-water-1', 'imo-polar-code-2',
  'imo-marpol-1', 'imo-anti-fouling-1', 'bbnj-marine-genetic-2', 'bbnj-mpa-2', 'bbnj-eia-2',
  'unclos-marine-env-1', 'saicm-chemicals-1',
];
function objectSpan(text, id) {
  const m = text.match(new RegExp(`id:\\s*["']${id}["']`));
  if (!m) return null;
  let i = m.index - 1; while (i >= 0 && /\s/.test(text[i])) i--;
  if (text[i] !== '{') return null;
  const open = i; let depth = 0, inStr = false, q = null, j = open;
  while (j < text.length) {
    const c = text[j];
    if (inStr) { if (c === '\\') { j += 2; continue; } if (c === q) inStr = false; }
    else { if (c === '"' || c === "'") { inStr = true; q = c; } else if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) return [open, j]; } }
    j++;
  }
  return null;
}
let text = fs.readFileSync('app/lib/echoPatterns.ts', 'utf8');
let changed = 0;
for (const id of IDS) {
  const span = objectSpan(text, id);
  if (!span) { console.log(`${id}: object not found (ERROR)`); continue; }
  const rel = text.slice(span[0], span[1]).search(/category:\s*["']climate["']/);
  if (rel < 0) { console.log(`${id}: no category:"climate" in span (already environment? skip)`); continue; }
  const abs = span[0] + rel;
  text = text.slice(0, abs) + text.slice(abs).replace(/category:\s*["']climate["']/, 'category: "environment"');
  changed++; console.log(`${id}: climate -> environment`);
}
console.log(`\nchanged ${changed}/${IDS.length}`);
if (DRY) console.log('DRY RUN — no writes.');
else { fs.writeFileSync('app/lib/echoPatterns.ts', text); console.log('WROTE app/lib/echoPatterns.ts'); }