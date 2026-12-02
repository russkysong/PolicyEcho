#!/usr/bin/env node
// Resolve law.go.kr search-query Korean source URLs to canonical name-path
// permalinks (https://www.law.go.kr/법령/{법령명}). The law name is already in
// the search URL's `query` param, so no web search is needed — we rebuild the
// official Korean-address permalink and verify it via the r.jina.ai reader
// (a valid name returns Title:<법령명>; a miss returns "오류페이지").
//
// Usage: node scripts/data/resolve-korean-law-urls.mjs [path-to-draft_patterns.json]
// ponytail: limited concurrency + one retry; good enough for ~71 one-off rows.

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = process.argv[2] ||
  'stages/01_discovery/output/draft_patterns.json';
const CONCURRENCY = 2;

// Match URLs that need rebuilding: search queries AND fabricated lsiSeq/admRul
// deep-links (numeric IDs the agent can't reliably obtain — rebuild from name).
const isSearch = (u = '') =>
  /[?&](query|q|search)=/i.test(u) ||
  /lsSc\.do|lsAstSc|lsInfoP\.do|lsiSeq=|admRulSc|lumLsLinkPop/i.test(u);

// Law name = the `query` param (the exact term the agent searched).
function lawName(url, labelKo = '') {
  const m = url.match(/[?&]query=([^&]+)/i);
  if (m) return decodeURIComponent(m[1].replace(/\+/g, ' ')).trim();
  // fallback: text after "국가법령정보센터 -", minus any "(...)" note
  return labelKo.replace(/^.*?-\s*/, '').replace(/\s*\(.*\)\s*$/, '').trim();
}

const permalink = (name, kind = '법령') =>
  `https://www.law.go.kr/${kind}/` + encodeURIComponent(name);

// Fetch one permalink and classify: 'ok' | 'notfound' | 'unknown' (retry-able).
async function probe(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch('https://r.jina.ai/' + url, {
        headers: { 'User-Agent': 'Mozilla/5.0', 'x-timeout': '20' },
        signal: AbortSignal.timeout(40000),
      });
      const body = (await res.text()).slice(0, 4000);
      const title = (body.match(/Title:\s*(.*)/) || [])[1]?.trim() || '';
      if (/오류페이지|찾을 수 없습니다/.test(body)) return { state: 'notfound', title };
      if (title && !/오류/.test(title)) return { state: 'ok', title };
      // empty/partial render — wait and retry before giving up
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    } catch {
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
  return { state: 'unknown', title: '' };
}

// Try statute path, then treaty path (조약) for things like CWC/NATO/WTO.
async function verify(name) {
  for (const kind of ['법령', '조약', '자치법규', '행정규칙']) {
    const url = permalink(name, kind);
    const { state, title } = await probe(url);
    if (state === 'ok') return { ok: true, url, title };
    if (state === 'unknown' && kind === '법령') continue; // try treaty too
  }
  return { ok: false, url: permalink(name), title: 'unverified' };
}

const data = JSON.parse(readFileSync(FILE, 'utf8'));
const patterns = Array.isArray(data) ? data : data.patterns;
const targets = patterns.filter((p) => isSearch(p.koreanSource));

console.log(`${patterns.length} patterns, ${targets.length} to resolve\n`);

const resolved = [];
const manual = [];

for (let i = 0; i < targets.length; i += CONCURRENCY) {
  const slice = targets.slice(i, i + CONCURRENCY);
  await Promise.all(
    slice.map(async (p) => {
      const name = lawName(p.koreanSource, p.koreanSourceLabelKo);
      if (!name) { manual.push({ id: p.id, reason: 'no law name in URL' }); return; }
      const { ok, url, title } = await verify(name);
      if (ok) {
        p.koreanSource = url;
        resolved.push({ id: p.id, name });
      } else {
        manual.push({ id: p.id, name, reason: `unverified (title: ${title})` });
      }
    })
  );
  process.stdout.write(`  ${Math.min(i + CONCURRENCY, targets.length)}/${targets.length}\r`);
}

writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

console.log(`\n\nresolved: ${resolved.length}   manual: ${manual.length}`);
if (manual.length) {
  console.log('\nNeeds manual check:');
  manual.forEach((m) => console.log(`  ${m.id} — ${m.reason}`));
}
