#!/usr/bin/env node
// Round 7: cleanup leftovers the earlier dedup rounds left behind.
//   A. Fix duplicate echoPattern id `oecd-ai-001`: two objects share the id (live
//      obj#0 slug=oecd-ai-principles; orphan obj#1 slug=oecd-ai-principles-korea-ai-
//      framework-act). Port obj#1's 3 distinct concepts to obj#0, then delete obj#1.
//      Fixes a latent bug (an array reorder would silently swap oecd-ai-1's echo).
//   B. Delete 35 unique-id orphan echoPatterns that no live pattern resolves to
//      (leftover -001 echoes from patterns deleted in rounds 1-3; round 6 caught
//      2 such, this completes the sweep). Provably safe: an orphan is never any
//      pattern's first topic-match, so deleting it cannot change a live resolution.
//   DRY_RUN=1 node scripts/merge/_merge7-orphans.mjs   # preview
//   node scripts/merge/_merge7-orphans.mjs             # apply
import fs from 'node:fs';
const DRY = process.env.DRY_RUN === '1';

const ORPHANS = [
  'tcfd-001','recommender-001','unesco-ai-001','digital-vat-001','tnfd-001','dpi-002',
  'ilo-supply-001','smart-city-002','dfft-002','ai-copyright-001','bcbs-001','cbam-002',
  'digital-compact-001','algorithm-bias-001','gpai-001','green-deal-001','ilo-labor-001',
  'data-privacy-002','just-transition-001','ungp-001','fit-for-55-001','montreal-ai-001',
  'data-transfer-001','just-energy-001','csddd-002','oecd-ai-work-001','critical-minerals-001',
  'digital-id-interop-001','ai-safety-001','ai-seoul-001','crma-001','bletchley-001',
  'oecd-due-diligence-001','ai-safety-institutes-001','disaster-sendai-001',
];

const URL_FRAGMENT = /https?|www|\/\//i;
const isReal = (c) => !URL_FRAGMENT.test(c.global) && !URL_FRAGMENT.test(c.korean);
const key = (c) => c.global + '||' + c.korean;

// span of the Nth object with a given id (1-based). For the duplicate oecd-ai-001
// obj#1, id is the first field so the opening `{` sits immediately before it —
// objectSpan's walk-back works. objectSpan(text, id, n) finds the nth occurrence.
function objectSpan(text, id, n = 1) {
  const re = new RegExp(`id:\\s*["']${id}["']`, 'g');
  let m, idx = -1, seen = 0;
  while ((m = re.exec(text)) !== null) { seen++; if (seen === n) { idx = m.index; break; } }
  if (idx < 0) return null;
  let i = idx - 1; while (i >= 0 && /\s/.test(text[i])) i--;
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
function readConceptsInSpan(text, span) {
  const body = text.slice(span[0], span[1]);
  const mc = body.match(/matched_concepts:\s*\[([\s\S]*?)\]\s*,/);
  const out = [];
  if (mc) { const re = /global:\s*["']([\s\S]*?)["']\s*,\s*korean:\s*["']([\s\S]*?)["']/g; let mm; while ((mm = re.exec(mc[1]))) out.push({ global: mm[1], korean: mm[2] }); }
  return out;
}
function lineOf(t, p) { return t.slice(0, p).split('\n').length; }
function deleteSpan(text, span) {
  let end = span[1] + 1; if (text[end] === ',') end++; if (text[end] === '\n') end++;
  return text.slice(0, span[0]) + text.slice(end);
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
const before = (epText.match(/id:\s*["']/g) || []).length;
console.log(`=== DRY=${DRY} ===  before: echoPatterns=${before}`);

// A. fix duplicate oecd-ai-001: port obj#1 (2nd occurrence) concepts to obj#0 (1st), delete obj#1
const obj1Span = objectSpan(epText, 'oecd-ai-001', 2);
if (!obj1Span) console.log('A: obj#1 (2nd oecd-ai-001) NOT FOUND');
else {
  const obj1Concepts = readConceptsInSpan(epText, obj1Span).filter(isReal);
  const r = appendConcepts(epText, 'oecd-ai-001', obj1Concepts);   // appends to obj#0 (1st match)
  if (r.err) console.log('A: port obj#1 -> oecd-ai-001: ERROR', r.err);
  else { epText = r.text; console.log(`A: port obj#1 (${obj1Concepts.length} concepts) -> oecd-ai-001 obj#0: +${r.appended}`); }
  // re-locate obj#1 (2nd oecd-ai-001) after the append shifted text, then delete
  const span2 = objectSpan(epText, 'oecd-ai-001', 2);
  if (span2) { console.log(`A: del orphan obj#1 @ ${lineOf(epText, span2[0])}-${lineOf(epText, span2[1])}`); epText = deleteSpan(epText, span2); }
  else console.log('A: obj#1 span not re-located after port (ERROR)');
}

// B. delete 35 unique-id orphans
let del = 0;
for (const id of ORPHANS) {
  const span = objectSpan(epText, id);
  if (!span) { console.log(`B: ${id}: NOT FOUND (already gone?)`); continue; }
  console.log(`B: del ${id} @ ${lineOf(epText, span[0])}-${lineOf(epText, span[1])}`);
  epText = deleteSpan(epText, span);
  del++;
}

const after = (epText.match(/id:\s*["']/g) || []).length;
console.log(`\nafter: echoPatterns=${after} (-${before - after}); orphans deleted=${del}`);

if (DRY) console.log('DRY RUN — no writes.');
else { fs.writeFileSync('app/lib/echoPatterns.ts', epText); console.log('WROTE app/lib/echoPatterns.ts'); }