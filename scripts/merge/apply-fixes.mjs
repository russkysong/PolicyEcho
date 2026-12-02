#!/usr/bin/env node
// Apply fix_results.json to the app data:
//  - "fix": update globalSource/koreanSource/koreanSourceLabelKo in lib/patterns.ts
//    for that id, and add confidence+matchedConcepts to data/reverify-overrides.json.
//  - "remove": delete the pattern's record from lib/patterns.ts (brace-balanced).
// ponytail: brace-count to find each record; only touches the named ids.
import { readFileSync, writeFileSync } from 'node:fs';

const fixes = JSON.parse(readFileSync('stages/01_discovery/output/fix_results.json', 'utf8'));
let src = readFileSync('lib/patterns.ts', 'utf8');
const overrides = JSON.parse(readFileSync('data/reverify-overrides.json', 'utf8'));

// Find the [start,end) span of the record object containing `id: '<id>'`.
function recordSpan(text, id) {
  const idRe = new RegExp(`id:\\s*['"]${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`);
  const m = idRe.exec(text);
  if (!m) return null;
  // walk back to the opening brace of this object
  let open = text.lastIndexOf('{', m.index);
  // walk forward with brace balance from `open`
  let depth = 0, i = open;
  for (; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}') { depth--; if (depth === 0) { i++; break; } }
  }
  return { open, close: i };
}

function setField(recordText, field, value) {
  const re = new RegExp(`(${field}:\\s*)(['"])(?:\\\\.|(?!\\2).)*\\2`);
  const escaped = value.replace(/'/g, "\\'");
  if (re.test(recordText)) return recordText.replace(re, `$1'${escaped}'`);
  return recordText; // field absent — leave (rare)
}

const report = { fixed: [], removed: [], missing: [] };

// Do removals last (they shift offsets); process fixes first.
for (const f of fixes.filter(x => x.action === 'fix')) {
  const span = recordSpan(src, f.id);
  if (!span) { report.missing.push(f.id); continue; }
  let rec = src.slice(span.open, span.close);
  if (f.globalSource) rec = setField(rec, 'globalSource', f.globalSource);
  if (f.koreanSource) rec = setField(rec, 'koreanSource', f.koreanSource);
  if (f.koreanSourceLabelKo) rec = setField(rec, 'koreanSourceLabelKo', f.koreanSourceLabelKo);
  src = src.slice(0, span.open) + rec + src.slice(span.close);
  if (typeof f.confidence === 'number' && f.confidence > 0) {
    overrides[f.id] = {
      confidence: Math.min(92, f.confidence),
      verified: true,
      matchedConcepts: (f.matchedConcepts ?? []).filter(c => c && c.global && c.korean).map(c => ({ global: c.global, korean: c.korean })),
    };
  }
  report.fixed.push(f.id);
}

for (const f of fixes.filter(x => x.action === 'remove')) {
  const span = recordSpan(src, f.id);
  if (!span) { report.missing.push(f.id); continue; }
  // extend to swallow trailing comma + surrounding whitespace/newline
  let end = span.close;
  while (end < src.length && /[\s,]/.test(src[end])) { if (src[end] === ',') { end++; break; } end++; }
  src = src.slice(0, span.open) + src.slice(end);
  delete overrides[f.id];
  report.removed.push(f.id);
}

writeFileSync('lib/patterns.ts', src);
writeFileSync('data/reverify-overrides.json', JSON.stringify(overrides, null, 2) + '\n');
console.log('fixed:', report.fixed.join(', '));
console.log('removed:', report.removed.join(', '));
if (report.missing.length) console.log('MISSING (id not found):', report.missing.join(', '));
