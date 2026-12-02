#!/usr/bin/env node
// Round 6: merge 10 more true-duplicate clusters from the 0.90-0.95 semantic band
// (true same-instrument pairs the recognition audit missed because both rank-1).
// Eval-protected filter applied — none of the keep/del ids are in evalset.seed.jsonl.
// Rule: keep the higher-tier record (agency-URL linkage is the scarce verification
// signal; narrative text is regenerable from sources), port matched_concepts, accept
// narrative loss. Two clusters deferred (oecd-crs tier-A-vs-rich-text; unfccc-ndc
// Act-vs-decree) — see dedup-merge-round6.md.
//   DRY_RUN=1 node scripts/merge/_merge6-dedupe.mjs   # preview
//   node scripts/merge/_merge6-dedupe.mjs             # apply
import fs from 'node:fs';
const DRY = process.env.DRY_RUN === '1';

// del: id to delete; keepEcho: echoPattern id to append concepts to (keep's own id,
//   or its ID_MAP target). source: 'echo' (read del's own echoPattern) or 'rv'
//   (read rv[del].matchedConcepts — reverify-only dels with no echoPattern).
//   sourceEcho: echoPattern id to read concepts from when del has no own echoPattern
//   (ID_MAP/topic-match target). delEchoAlso: orphaned echoPattern to delete after
//   porting (its sole consumer is `del`).
const OPS = [
  // 1. EU Data Act -> keep eu-data-act-korea (tier B)
  { del: 'eu-data-act-korea-1', keepEcho: 'eu-data-act-korea', source: 'echo' },
  { del: 'eu-data-act-1', keepEcho: 'eu-data-act-korea', source: 'rv' },       // reverify-only, conf 40
  // 2. EU AI Act -> keep eu-ai-act-2 (tier B, round-4 keep, cs=8)
  { del: 'eu-ai-act-korea-1', keepEcho: 'eu-ai-act-2', source: 'echo' },
  // 3. IMO MASS Code -> keep imo-autonomous-ships-3 (tier B)
  { del: 'imo-mass-korea-1', keepEcho: 'imo-autonomous-ships-3', source: 'echo' },
  // 4. EU DSA -> keep eu-dsa-2 (tier B conf 80, cs=4)
  { del: 'eu-dsa-korea-platform', keepEcho: 'eu-dsa-2', source: 'echo' },
  // 5. ITU radio/5G/6G -> keep itu-5g-1 (cs=4, conf 88). itu-radio-1 / telecom-6g-1
  //    have no own echoPattern — their concepts live in -001 echoPatterns they reach
  //    via topic-match; those -001 echoPatterns are sole-consumer orphans after delete.
  { del: 'itu-radio-1', keepEcho: 'itu-5g-1', source: 'echo', sourceEcho: 'itu-radio-001', delEchoAlso: 'itu-radio-001' },
  { del: 'telecom-6g-1', keepEcho: 'itu-5g-1', source: 'echo', sourceEcho: 'telecom-6g-001', delEchoAlso: 'telecom-6g-001' },
  // 6. OECD DAC ODA -> keep oecd-dac-oda-korea (own echo, cs=4)
  { del: 'oecd-dac-oda-1', keepEcho: 'oecd-dac-oda-korea', source: 'rv' },     // reverify-only
  // 7. Codex food -> keep codex-food-1 (ID_MAP -> codex-food-001)
  { del: 'codex-food-safety-1', keepEcho: 'codex-food-001', source: 'echo' },
  // 8. ISSB IFRS S1/S2 -> keep issb-sustainability-1 (tier B conf 90, cs=6)
  { del: 'issb-korea-disclosure-1', keepEcho: 'issb-sustainability-1', source: 'echo' },
  { del: 'issb-esg-disclosure-3', keepEcho: 'issb-sustainability-1', source: 'echo' },
  { del: 'issb-esg-korea', keepEcho: 'issb-sustainability-1', source: 'echo' },
  // 9. EU CBAM -> keep eu-cbam-2 (tier B, [climate])
  { del: 'eu-cbam-1', keepEcho: 'eu-cbam-2', source: 'echo' },
  // 10. UN Global Digital Compact -> keep un-digital-compact-3 (tier B, round-2 keep)
  { del: 'un-digital-compact-korea-1', keepEcho: 'un-digital-compact-3', source: 'echo' },
];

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

let ported = 0;
for (const op of OPS) {
  const delConcepts = (op.source === 'rv'
    ? (rv[op.del]?.matchedConcepts || [])
    : (readEchoConcepts(epText, op.sourceEcho || op.del) || [])
  ).filter(isReal);
  if (!delConcepts.length) { console.log(`port ${op.del}: no real concepts — delete only`); continue; }
  const r = appendConcepts(epText, op.keepEcho, delConcepts);
  if (r.err) { console.log(`port ${op.del} -> ${op.keepEcho}: ERROR ${r.err}`); continue; }
  epText = r.text; ported += r.appended;
  console.log(`port ${op.del} (${op.source}) -> echo @ ${op.keepEcho}: +${r.appended}`);
}
console.log(`total ported: ${ported}`);

let epDel = 0, ptDel = 0;
for (const op of OPS) {
  const r = deleteObject(epText, op.del);
  if (r.removed) { console.log(`del echo ${op.del}: ${lineOf(epText, r.open)}-${lineOf(epText, r.close)}`); epText = r.text; epDel++; }
  else console.log(`del echo ${op.del}: no echoPattern (ok — rv/phantom)`);
  if (op.delEchoAlso) {
    const r2 = deleteObject(epText, op.delEchoAlso);
    if (r2.removed) { console.log(`del orphan echo ${op.delEchoAlso}: ${lineOf(epText, r2.open)}-${lineOf(epText, r2.close)}`); epText = r2.text; epDel++; }
    else console.log(`del orphan echo ${op.delEchoAlso}: NOT FOUND`);
  }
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