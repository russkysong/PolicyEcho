#!/usr/bin/env node
// Round 2: merge 12 more true-duplicate clusters found by the recognition audit.
//   DRY_RUN=1 node scripts/merge/_merge2-dedupe.mjs   # print, no writes
//   node scripts/merge/_merge2-dedupe.mjs             # apply
import fs from 'node:fs';
const DRY = process.env.DRY_RUN === '1';

// [keep, del, mode, echoId?]
//   mode='echo'     → append del's unique concepts to an echoPattern (own id, or ID_MAP target via echoId)
//   mode='reverify' → keep has no echoPattern; port via reverify-overrides (reverify overrides echoData,
//                     so this is the only safe route for keeps that currently rely on reverify)
// echoId defaults to keep; set it to the ID_MAP target when the keep borrows a -001 echoPattern.
const CLUSTERS = [
  ['oecd-ai-1', 'oecd-ai-principles-1', 'echo', 'oecd-ai-001'],        // del has no echo → delete only
  ['wco-safe-1', 'wco-safe-framework-1', 'echo', 'wco-safe-001'],
  ['outer-space-treaty-1', 'outer-space-treaty-2', 'reverify'],
  ['wipo-copyright-1', 'wipo-copyright-2', 'echo', 'wipo-copyright-001'],
  ['mtcr-export-control-1', 'mtcr-export-control-2', 'echo'],
  ['iais-insurance-ics-1', 'iais-icp-2', 'reverify'],
  ['uncitral-insolvency-1', 'uncitral-insolvency-2', 'reverify'],
  ['un-digital-compact-3', 'un-digital-compact-1', 'echo'],            // del has no echo → delete only
  ['iaea-nuclear-safety-1', 'iaea-nuclear-safety-standards-1', 'echo'],
  ['who-pandemic-agreement-1', 'who-pandemic-agreement-korea', 'echo', 'who-pandemic-agreement-001'],
  ['imf-fiscal-transparency-2', 'imf-fiscal-transparency-korea', 'echo'],
  ['cat-opcat-torture-1', 'cat-torture-1', 'reverify'],
];
const DEL_IDS = CLUSTERS.map(([, d]) => d);

const port = JSON.parse(fs.readFileSync('scripts/merge/_merge2-port-data.json', 'utf8'));
const URL_FRAGMENT = /https?|www|\/\//i;
const isReal = (c) => !URL_FRAGMENT.test(c.global) && !URL_FRAGMENT.test(c.korean);
const key = (c) => c.global + '||' + c.korean;

function readMatchedConcepts(epText, id) {
  const m = epText.match(new RegExp(`id:\\s*["']${id}["']`));
  if (!m) return null; // null = no echoPattern for this id
  const after = epText.slice(m.index);
  const mc = after.match(/matched_concepts:\s*\[([\s\S]*?)\]\s*,/);
  if (!mc) return [];
  const out = [];
  const re = /global:\s*["']([\s\S]*?)["']\s*,\s*korean:\s*["']([\s\S]*?)["']/g;
  let mm;
  while ((mm = re.exec(mc[1]))) out.push({ global: mm[1], korean: mm[2] });
  return out;
}

function objectSpan(text, id) {
  const m = text.match(new RegExp(`id:\\s*["']${id}["']`));
  if (!m) return null;
  let i = m.index - 1;
  while (i >= 0 && /\s/.test(text[i])) i--;
  if (text[i] !== '{') return null;
  const open = i;
  let depth = 0, inStr = false, q = null, j = open;
  while (j < text.length) {
    const c = text[j];
    if (inStr) { if (c === '\\') { j += 2; continue; } if (c === q) inStr = false; }
    else {
      if (c === '"' || c === "'") { inStr = true; q = c; }
      else if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) return [open, j]; }
    }
    j++;
  }
  return null;
}
function lineOf(text, pos) { return text.slice(0, pos).split('\n').length; }
function deleteObject(text, id) {
  const span = objectSpan(text, id);
  if (!span) return { text, removed: false };
  const [open, close] = span;
  let end = close + 1;
  if (text[end] === ',') end++;
  if (text[end] === '\n') end++;
  return { text: text.slice(0, open) + text.slice(end), removed: true, open, close };
}
function appendConcepts(epText, keepId, concepts) {
  if (!concepts.length) return { text: epText, appended: 0 };
  const m = epText.match(new RegExp(`id:\\s*["']${keepId}["']`));
  if (!m) return { text: epText, appended: 0, err: 'keep id not found' };
  const after = epText.slice(m.index);
  const mcStartRel = after.search(/matched_concepts:\s*\[/);
  if (mcStartRel < 0) return { text: epText, appended: 0, err: 'no matched_concepts' };
  const arrOpenRel = after.indexOf('[', mcStartRel);
  const arrOpenAbs = m.index + arrOpenRel;
  let depth = 0, inStr = false, q = null, j = arrOpenAbs, arrClose = -1;
  while (j < epText.length) {
    const c = epText[j];
    if (inStr) { if (c === '\\') { j += 2; continue; } if (c === q) inStr = false; }
    else {
      if (c === '"' || c === "'") { inStr = true; q = c; }
      else if (c === '[') depth++;
      else if (c === ']') { depth--; if (depth === 0) { arrClose = j; break; } }
    }
    j++;
  }
  if (arrClose < 0) return { text: epText, appended: 0, err: 'array not closed' };
  const inner = epText.slice(arrOpenAbs + 1, arrClose);
  const inserts = concepts.map(c => `{ global: "${c.global}", korean: "${c.korean}" }`).join(', ');
  const newInner = inner.trim() === '' ? ` ${inserts} ` : inner.replace(/\s*$/, '') + ', ' + inserts;
  return { text: epText.slice(0, arrOpenAbs) + '[' + newInner + ' ]' + epText.slice(arrClose + 1), appended: concepts.length };
}

let epText = fs.readFileSync('app/lib/echoPatterns.ts', 'utf8');
let ptText = fs.readFileSync('lib/patterns.ts', 'utf8');
const rvPath = 'data/reverify-overrides.json';
const rv = JSON.parse(fs.readFileSync(rvPath, 'utf8'));
const beforeEp = (epText.match(/id:\s*["']/g) || []).length;
const beforePt = (ptText.match(/id:\s*["']/g) || []).length;

console.log(`\n=== DRY=${DRY} ===  before: ep=${beforeEp} pt=${beforePt} rv=${Object.keys(rv).length}`);

let ported = 0;
for (const [keep, del, mode, echoId] of CLUSTERS) {
  const delData = port[del];
  const delConcepts = (delData?.matched_concepts || []).filter(isReal);
  if (!delData?.echo || !delConcepts.length) {
    console.log(`port ${keep} <- ${del}: del has no own concepts (phantom or empty) — delete only`);
    continue;
  }
  const target = echoId ?? keep;
  if (mode === 'echo') {
    const keepCs = readMatchedConcepts(epText, target) ?? [];
    if (echoId) console.log(`  (keep ${keep} borrows echoPattern ${echoId})`);
    const keepSet = new Set(keepCs.map(key));
    const uniq = delConcepts.filter(c => !keepSet.has(key(c)));
    if (!uniq.length) { console.log(`port ${keep} <- ${del}: all del concepts already present`); continue; }
    const r = appendConcepts(epText, target, uniq);
    if (r.err) { console.log(`port ${keep}: ERROR ${r.err}`); continue; }
    epText = r.text; ported += uniq.length;
    console.log(`port ${keep} (echo @ ${target}): +${uniq.length}`);
  } else {
    const existing = rv[keep]?.matchedConcepts || [];
    const keepSet = new Set(existing.map(key));
    const uniq = delConcepts.filter(c => !keepSet.has(key(c)));
    if (!uniq.length) { console.log(`port ${keep}: all in reverify already`); continue; }
    if (!rv[keep]) rv[keep] = { confidence: delData.confidence, verified: delData.verified, matchedConcepts: [] };
    rv[keep].matchedConcepts = [...existing, ...uniq];
    if (existing.length === 0) { rv[keep].confidence = delData.confidence; rv[keep].verified = delData.verified; }
    ported += uniq.length;
    console.log(`port ${keep} (reverify): +${uniq.length} (conf=${rv[keep].confidence})`);
  }
}
console.log(`total ported: ${ported}`);

let epDel = 0, ptDel = 0;
for (const id of DEL_IDS) {
  const r = deleteObject(epText, id);
  if (r.removed) { console.log(`del echo ${id}: ${lineOf(epText, r.open)}-${lineOf(epText, r.close)}`); epText = r.text; epDel++; }
  else console.log(`del echo ${id}: no echoPattern (ok)`);
  // remove reverify entry if present (phantom records borrow via topic-match; clean up)
  if (rv[id]) { console.log(`del rv ${id}: removed reverify entry`); delete rv[id]; }
}
for (const id of DEL_IDS) {
  const r = deleteObject(ptText, id);
  if (r.removed) { console.log(`del pattern ${id}: ${lineOf(ptText, r.open)}-${lineOf(ptText, r.close)}`); ptText = r.text; ptDel++; }
  else console.log(`del pattern ${id}: NOT FOUND (error)`);
}
const afterEp = (epText.match(/id:\s*["']/g) || []).length;
const afterPt = (ptText.match(/id:\s*["']/g) || []).length;
console.log(`\nafter: ep=${afterEp} (-${beforeEp - afterEp})  pt=${afterPt} (-${beforePt - afterPt})  rv=${Object.keys(rv).length}`);
console.log(`deletions: echo=${epDel} patterns=${ptDel}`);

if (DRY) console.log('DRY RUN — no writes.');
else {
  fs.writeFileSync('app/lib/echoPatterns.ts', epText);
  fs.writeFileSync('lib/patterns.ts', ptText);
  fs.writeFileSync(rvPath, JSON.stringify(rv, null, 2) + '\n');
  console.log('WROTE files.');
}