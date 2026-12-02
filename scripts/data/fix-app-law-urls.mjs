#!/usr/bin/env node
// Fix fabricated law.go.kr deep-links (lsInfoP.do?lsId/lsiSeq, lsSc.do) that
// shipped into the APP data (echoPatterns.ts / patterns.ts). Two shapes:
//   1) sources: [{ label: "<law name>", url: "<bad>" }]       — label IS the name
//   2) koreanSource: '<bad>',  koreanSourceLabelKo: '<label>' — name from the label
// For each, rebuild the canonical /법령/<name> permalink and VERIFY it resolves
// (r.jina.ai title check) before replacing. Unverifiable names are left + reported.
//
// Usage: node scripts/data/fix-app-law-urls.mjs

import { readFileSync, writeFileSync } from 'node:fs';

const FILES = ['app/lib/echoPatterns.ts', 'lib/patterns.ts'];
const Q = `['"]`;
const BADURL = `https:\\/\\/(?:www\\.)?law\\.go\\.kr\\/(?:LSW\\/)?(?:lsInfoP\\.do|lsSc\\.do|lsAstSc\\.do)\\?[^'"]*`;
// shape 1: { label: "X", url: "bad" }
const PAIR = new RegExp(`label:\\s*${Q}([^'"]+)${Q}\\s*,\\s*url:\\s*${Q}(${BADURL})${Q}`, 'g');
// shape 2: koreanSource: 'bad', <newline> koreanSourceLabelKo: 'label'
const KS = new RegExp(`koreanSource:\\s*${Q}(${BADURL})${Q}\\s*,\\s*\\n\\s*koreanSourceLabelKo:\\s*${Q}([^'"]+)${Q}`, 'g');

const permalink = (name, kind = '법령') =>
  `https://www.law.go.kr/${kind}/` + encodeURIComponent(name);

// Strip label chrome to the bare law name.
const lawNameFromLabel = (label) =>
  label.replace(/국가법령정보센터/g, '').replace(/\(.*?\)/g, '')
    .replace(/[·\-|]/g, ' ').replace(/\s+/g, ' ').trim();

const RENAME = {
  '전원개발에 관한 특례법': '전원개발촉진법',
  '탄소중립 녹색성장 기본법': '탄소중립기본법',
  '개인정보 보호법 제28조의8': '개인정보 보호법',
  'LMO법': '유전자변형생물체법',
  '국제조세조정에 관한 법률 제36조': '국제조세조정에 관한 법률',
};

async function probe(url) {
  for (let a = 0; a < 3; a++) {
    try {
      const res = await fetch('https://r.jina.ai/' + url, {
        headers: { 'User-Agent': 'Mozilla/5.0', 'x-timeout': '20' },
        signal: AbortSignal.timeout(40000),
      });
      const body = (await res.text()).slice(0, 4000);
      const title = (body.match(/Title:\s*(.*)/) || [])[1]?.trim() || '';
      if (/오류페이지|찾을 수 없습니다/.test(body)) return false;
      if (title && !/오류/.test(title)) return true;
      await new Promise((r) => setTimeout(r, 1500 * (a + 1)));
    } catch { await new Promise((r) => setTimeout(r, 1500 * (a + 1))); }
  }
  return null;
}

const resolved = new Map(); // rawName -> permalink|null
async function resolveName(rawName) {
  if (resolved.has(rawName)) return resolved.get(rawName);
  const name = lawNameFromLabel(rawName);
  let hit = null;
  outer:
  for (const cand of [RENAME[name] ?? name, name]) {
    if (!cand) continue;
    for (const kind of ['법령', '조약', '자치법규', '행정규칙']) {
      const url = permalink(cand, kind);
      if (await probe(url)) { hit = url; break outer; }
    }
  }
  resolved.set(rawName, hit);
  return hit;
}

// 1) collect every distinct name attached to a bad url
const texts = Object.fromEntries(FILES.map((f) => [f, readFileSync(f, 'utf8')]));
const names = new Set();
for (const src of Object.values(texts)) {
  for (const m of src.matchAll(PAIR)) names.add(m[1]);
  for (const m of src.matchAll(KS)) names.add(m[2]);
}
console.log(`distinct law names on bad urls: ${names.size}`);

// 2) resolve+verify each once
let i = 0;
for (const n of names) { await resolveName(n); process.stdout.write(`  ${++i}/${names.size}\r`); }

// 3) rewrite
let replaced = 0; const manual = new Set();
for (const [file, src] of Object.entries(texts)) {
  let out = src.replace(PAIR, (whole, label, badUrl) => {
    const good = resolved.get(label);
    if (good) { replaced++; return whole.replace(badUrl, good); }
    manual.add(`${file} :: ${label}`); return whole;
  });
  out = out.replace(KS, (whole, badUrl, label) => {
    const good = resolved.get(label);
    if (good) { replaced++; return whole.replace(badUrl, good); }
    manual.add(`${file} :: ${label}`); return whole;
  });
  writeFileSync(file, out);
}

console.log(`\nreplaced: ${replaced}   unresolved: ${manual.size}`);
if (manual.size) { console.log('\nUnresolved (left as-is):'); for (const m of manual) console.log('  ' + m); }
