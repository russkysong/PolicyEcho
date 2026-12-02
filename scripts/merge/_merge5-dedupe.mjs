#!/usr/bin/env node
// Round 5: two defensible sub-merges from the deferred borderline clusters, chosen
// because they have no tier downgrade or major text loss (the rest of those clusters
// are tier-vs-text tradeoffs left to curation).
//   1. tax-001 (thin reverify-only Pillar Two) -> oecd-beps-1 (tier A, ID_MAP -> oecd-beps-001).
//      Concepts sourced from reverify-overrides (tax-001 has no echoPattern).
//   2. ifrs-sustainability-1 (near-identical to issb-sustainability-1, both tier B conf 90)
//      -> issb-sustainability-1. Concepts sourced from its own echoPattern.
//   DRY_RUN=1 node scripts/merge/_merge5-dedupe.mjs   # preview
//   node scripts/merge/_merge5-dedupe.mjs             # apply
import fs from 'node:fs';
const DRY = process.env.DRY_RUN === '1';
const URL_FRAGMENT = /https?|www|\/\//i;
const isReal = (c) => !URL_FRAGMENT.test(c.global) && !URL_FRAGMENT.test(c.korean);
const key = (c) => c.global + '||' + c.korean;

function readEchoConcepts(text, id) {
  const m = text.match(new RegExp(`id:\\s*["']${id}["']`));
  if (!m) return null;
  const after = text.slice(m.index);
  const mc = after.match(/matched_concepts:\s*\[([\s\S]*?)\]\s*,/);
  const out = [];
  if (mc) { const re = /global:\s*["']([\s\S]*?)["']\s*,\s*korean:\s*["']([\s\S]*?)["']/g; let mm; while ((mm = re.exec(mc[1]))) out.push({ global: mm[1], korean: mm[2] }); }
  return out;
}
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
function lineOf(t, p) { return t.slice(0, p).split('\n').length; }
function deleteObject(text, id) {
  const s = objectSpan(text, id); if (!s) return { text, removed: false };
  let end = s[1] + 1; if (text[end] === ',') end++; if (text[end] === '\n') end++;
  return { text: text.slice(0, s[0]) + text.slice(end), removed: true, open: s[0], close: s[1] };
}
function appendConcepts(epText, keepId, concepts) {
  const m = epText.match(new RegExp(`id:\\s*["']${keepId}["']`));
  if (!m) return { text: epText, err: 'keep id not found' };
  const after = epText.slice(m.index);
  const arrOpenAbs = m.index + after.indexOf('[', after.search(/matched_concepts:\s*\[/));
  let depth = 0, inStr = false, q = null, j = arrOpenAbs, arrClose = -1;
  while (j < epText.length) {
    const c = epText[j];
    if (inStr) { if (c === '\\') { j += 2; continue; } if (c === q) inStr = false; }
    else { if (c === '"' || c === "'") { inStr = true; q = c; } else if (c === '[') depth++; else if (c === ']') { depth--; if (depth === 0) { arrClose = j; break; } } }
    j++;
  }
  if (arrClose < 0) return { text: epText, err: 'array not closed' };
  const inner = epText.slice(arrOpenAbs + 1, arrClose);
  const keepSet = new Set();
  const re = /global:\s*["']([\s\S]*?)["']\s*,\s*korean:\s*["']([\s\S]*?)["']/g; let mm;
  while ((mm = re.exec(inner))) keepSet.add(key({ global: mm[1], korean: mm[2] }));
  const uniq = concepts.filter(c => !keepSet.has(key(c)));
  if (!uniq.length) return { text: epText, appended: 0 };
  const inserts = uniq.map(c => `{ global: "${c.global}", korean: "${c.korean}" }`).join(', ');
  const newInner = inner.trim() === '' ? ` ${inserts} ` : inner.replace(/\s*$/, '') + ', ' + inserts;
  return { text: epText.slice(0, arrOpenAbs) + '[' + newInner + ' ]' + epText.slice(arrClose + 1), appended: uniq.length };
}

let epText = fs.readFileSync('app/lib/echoPatterns.ts', 'utf8');
let ptText = fs.readFileSync('lib/patterns.ts', 'utf8');
const rvPath = 'data/reverify-overrides.json';
const rv = JSON.parse(fs.readFileSync(rvPath, 'utf8'));
const beforeEp = (epText.match(/id:\s*["']/g) || []).length;
const beforePt = (ptText.match(/id:\s*["']/g) || []).length;
console.log(`\n=== DRY=${DRY} ===  before: ep=${beforeEp} pt=${beforePt} rv=${Object.keys(rv).length}`);

// 1. tax-001 (reverify concepts) -> oecd-beps-001 echoPattern (keep oecd-beps-1, tier A)
const taxConcepts = (rv['tax-001']?.matchedConcepts || []).filter(isReal);
let ported = 0;
if (taxConcepts.length) {
  const r = appendConcepts(epText, 'oecd-beps-001', taxConcepts);
  if (r.err) console.log(`port tax-001 -> oecd-beps-001: ERROR ${r.err}`);
  else { epText = r.text; ported += r.appended; console.log(`port tax-001 (reverify) -> echo @ oecd-beps-001: +${r.appended}`); }
}
// 2. ifrs-sustainability-1 (own echo) -> issb-sustainability-1 echoPattern
const ifrsConcepts = (readEchoConcepts(epText, 'ifrs-sustainability-1') || []).filter(isReal);
if (ifrsConcepts.length) {
  const r = appendConcepts(epText, 'issb-sustainability-1', ifrsConcepts);
  if (r.err) console.log(`port ifrs-sustainability-1 -> issb-sustainability-1: ERROR ${r.err}`);
  else { epText = r.text; ported += r.appended; console.log(`port ifrs-sustainability-1 (echo) -> echo @ issb-sustainability-1: +${r.appended}`); }
}
console.log(`total ported: ${ported}`);

// deletions
for (const id of ['tax-001', 'ifrs-sustainability-1']) {
  const r = deleteObject(epText, id);
  if (r.removed) { console.log(`del echo ${id}: ${lineOf(epText, r.open)}-${lineOf(epText, r.close)}`); epText = r.text; }
  else console.log(`del echo ${id}: no echoPattern (ok)`);
  if (rv[id]) { console.log(`del rv ${id}: removed reverify entry`); delete rv[id]; }
  const p = deleteObject(ptText, id);
  if (p.removed) { console.log(`del pattern ${id}: ${lineOf(ptText, p.open)}-${lineOf(ptText, p.close)}`); ptText = p.text; }
  else console.log(`del pattern ${id}: NOT FOUND (error)`);
}
const afterEp = (epText.match(/id:\s*["']/g) || []).length;
const afterPt = (ptText.match(/id:\s*["']/g) || []).length;
console.log(`\nafter: ep=${afterEp} (-${beforeEp - afterEp})  pt=${afterPt} (-${beforePt - afterPt})  rv=${Object.keys(rv).length}`);

if (DRY) console.log('DRY RUN — no writes.');
else {
  fs.writeFileSync('app/lib/echoPatterns.ts', epText);
  fs.writeFileSync('lib/patterns.ts', ptText);
  fs.writeFileSync(rvPath, JSON.stringify(rv, null, 2) + '\n');
  console.log('WROTE files.');
}