#!/usr/bin/env node
// Round 4: merge true-duplicate clusters the recognition audit missed (pairs where
// BOTH records rank-1, so no rank-2 collision flagged them). Found via semantic-
// neighbors similarity >= 0.95, cross-checked against the eval-protected id set
// (docs/rag/evalset.seed.jsonl) so no merge breaks the 24/24 parity gate.
//   DRY_RUN=1 node scripts/merge/_merge4-dedupe.mjs   # preview
//   node scripts/merge/_merge4-dedupe.mjs             # apply
import fs from 'node:fs';
const DRY = process.env.DRY_RUN === '1';

// del: id to delete; route: 'echo' (append concepts to keepEcho echoPattern),
//   'reverify' (append to keep's reverify-overrides), 'none' (phantom, delete only).
//   keepEcho: echoPattern id to append to (own id, or ID_MAP target). keep: reverify key.
const OPS = [
  // A: EU Critical Raw Materials Act → keep eu-critical-raw-materials-3 (tier B, richest korean)
  { del: 'eu-critical-raw-1', route: 'none' },                                   // phantom (borrows keep's echo)
  { del: 'eu-crma-korea-resources', route: 'echo', keepEcho: 'eu-critical-raw-materials-3' },
  // B: UN Cybercrime Treaty → keep un-cybercrime-treaty-1
  { del: 'un-cybercrime-1', route: 'none' },                                      // phantom
  // E: UNESCO AI Ethics → keep unesco-ai-ethics-1 (ID_MAP -> unesco-ai-ethics-001)
  { del: 'unesco-ai-ethics-2', route: 'echo', keepEcho: 'unesco-ai-ethics-001' },
  // F: UNFCCC Global Goal on Adaptation → keep unfccc-adaptation-1 (conf 88)
  { del: 'unfccc-adaptation-3', route: 'echo', keepEcho: 'unfccc-adaptation-1' },
  // I: FATF Rec 15 Virtual Assets → keep fatf-virtual-assets-3 (tier B)
  { del: 'fatf-virtual-assets-2', route: 'echo', keepEcho: 'fatf-virtual-assets-3' },
  // K: Codex GSFA food additives → keep codex-gsfa-mfds-notice (richer)
  { del: 'codex-food-additives-1', route: 'echo', keepEcho: 'codex-gsfa-mfds-notice' },
  // M: WADA Code → keep wada-code-1 (has echo, conf 95)
  { del: 'wada-doping-1', route: 'none' },                                        // no echo (pattern-field text only)
  // N: 1951 Refugee Convention → keep refugee-convention-1 (reverify, tier B, richest text)
  { del: 'unhcr-refugee-1', route: 'reverify', keep: 'refugee-convention-1' },
  // O: EU AI Act → keep eu-ai-act-2 (tier B, conf 88)
  { del: 'eu-ai-act-korea', route: 'echo', keepEcho: 'eu-ai-act-2' },
];

const URL_FRAGMENT = /https?|www|\/\//i;
const isReal = (c) => !URL_FRAGMENT.test(c.global) && !URL_FRAGMENT.test(c.korean);
const key = (c) => c.global + '||' + c.korean;

function readEchoMeta(text, id) {
  const m = text.match(new RegExp(`id:\\s*["']${id}["']`));
  if (!m) return null;
  const after = text.slice(m.index);
  const mc = after.match(/matched_concepts:\s*\[([\s\S]*?)\]\s*,/);
  const concepts = [];
  if (mc) {
    const re = /global:\s*["']([\s\S]*?)["']\s*,\s*korean:\s*["']([\s\S]*?)["']/g;
    let mm; while ((mm = re.exec(mc[1]))) concepts.push({ global: mm[1], korean: mm[2] });
  }
  const conf = after.match(/confidence:\s*(\d+)/);
  const ver = after.match(/verified:\s*(true|false)/);
  return { concepts, confidence: conf ? +conf[1] : 0, verified: ver ? ver[1] === 'true' : true };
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
  const m = epText.match(new RegExp(`id:\\s*["']${keepId}["']`));
  if (!m) return { text: epText, err: 'keep id not found' };
  const after = epText.slice(m.index);
  const arrOpenAbs = m.index + after.indexOf('[', after.search(/matched_concepts:\s*\[/));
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
  if (arrClose < 0) return { text: epText, err: 'array not closed' };
  const inner = epText.slice(arrOpenAbs + 1, arrClose);
  const keepSet = new Set();
  const re = /global:\s*["']([\s\S]*?)["']\s*,\s*korean:\s*["']([\s\S]*?)["']/g;
  let mm; while ((mm = re.exec(inner))) keepSet.add(key({ global: mm[1], korean: mm[2] }));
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

let ported = 0;
for (const op of OPS) {
  const meta = readEchoMeta(epText, op.del);
  const delConcepts = (meta?.concepts || []).filter(isReal);
  if (op.route === 'none') {
    console.log(`port ${op.del}: no-echo/phantom — delete only`);
    continue;
  }
  if (op.route === 'echo') {
    if (!delConcepts.length) { console.log(`port ${op.del}: no real concepts — delete only`); continue; }
    const r = appendConcepts(epText, op.keepEcho, delConcepts);
    if (r.err) { console.log(`port ${op.del} -> ${op.keepEcho}: ERROR ${r.err}`); continue; }
    epText = r.text; ported += r.appended;
    console.log(`port ${op.del} -> echo @ ${op.keepEcho}: +${r.appended}`);
  } else { // reverify
    if (!delConcepts.length) { console.log(`port ${op.del}: no real concepts — delete only`); continue; }
    const existing = rv[op.keep]?.matchedConcepts || [];
    const keepSet = new Set(existing.map(key));
    const uniq = delConcepts.filter(c => !keepSet.has(key(c)));
    if (!uniq.length) { console.log(`port ${op.del} -> rv ${op.keep}: all present`); continue; }
    if (!rv[op.keep]) rv[op.keep] = { confidence: meta.confidence, verified: meta.verified, matchedConcepts: [] };
    rv[op.keep].matchedConcepts = [...existing, ...uniq];
    if (existing.length === 0) { rv[op.keep].confidence = meta.confidence; rv[op.keep].verified = meta.verified; }
    ported += uniq.length;
    console.log(`port ${op.del} -> reverify @ ${op.keep}: +${uniq.length} (conf=${rv[op.keep].confidence})`);
  }
}
console.log(`total ported: ${ported}`);

let epDel = 0, ptDel = 0;
for (const op of OPS) {
  const r = deleteObject(epText, op.del);
  if (r.removed) { console.log(`del echo ${op.del}: ${lineOf(epText, r.open)}-${lineOf(epText, r.close)}`); epText = r.text; epDel++; }
  else console.log(`del echo ${op.del}: no echoPattern (ok)`);
  if (rv[op.del]) { console.log(`del rv ${op.del}: removed reverify entry`); delete rv[op.del]; }
}
for (const op of OPS) {
  const r = deleteObject(ptText, op.del);
  if (r.removed) { console.log(`del pattern ${op.del}: ${lineOf(ptText, r.open)}-${lineOf(ptText, r.close)}`); ptText = r.text; ptDel++; }
  else console.log(`del pattern ${op.del}: NOT FOUND (error)`);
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