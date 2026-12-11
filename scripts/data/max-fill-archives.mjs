/**
 * Maximum-effort archive fill for primary sources still missing snapshots.
 *
 * For each miss URL:
 *  1) If it is already a web.archive.org URL → use it as its own archive;
 *     also attach that snap to the underlying live URL when parseable.
 *  2) Try Wayback "available" API on the URL + www/slash/http variants.
 *  3) Try CDX for status 200 snapshots of the same path.
 *  4) Never write a cross-path "adjacent" fallback here (honesty).
 *
 * Usage (repo root):
 *   node scripts/data/max-fill-archives.mjs
 *   node scripts/data/max-fill-archives.mjs --limit 40
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');
const OUT = path.join(root, 'data', 'source-archives.json');
const PATTERNS = path.join(root, 'data', 'patterns-export.json');

const UA = 'PolicyEcho-max-fill-archives/1.0 (+https://russkysong.com/policyecho)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const LIMIT = (() => {
  const i = process.argv.indexOf('--limit');
  return i >= 0 ? Number(process.argv[i + 1]) || 0 : 0;
})();

function lookupKey(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./i, '').toLowerCase();
    const pathPart = (u.pathname.replace(/\/+$/, '') || '/').toLowerCase();
    return `${host}${pathPart}${u.search}`.toLowerCase();
  } catch {
    return String(url || '').toLowerCase();
  }
}

function variants(url) {
  // Keep the set small — full cartesian product was stalling on slow IA hosts.
  const out = new Set([url]);
  try {
    const u = new URL(url);
    const bare = u.hostname.replace(/^www\./i, '');
    const withWww = u.hostname.startsWith('www.') ? u.hostname : `www.${bare}`;
    const pathSlash = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
    const pathTrim = u.pathname.replace(/\/+$/, '') || '/';
    for (const h of new Set([u.hostname, bare, withWww])) {
      out.add(`${u.protocol}//${h}${pathTrim}${u.search}`);
      out.add(`${u.protocol}//${h}${pathSlash}${u.search}`);
    }
  } catch {
    /* keep original */
  }
  return [...out].slice(0, 6);
}

function parseWaybackLive(url) {
  const m = String(url).match(
    /web\.archive\.org\/web\/\d+(?:id_|if_)?\/(https?:\/\/\S+)/i,
  );
  return m ? m[1].replace(/[)\]>,.]+$/, '') : null;
}

function pathOf(url) {
  try {
    return decodeURIComponent(new URL(url).pathname).replace(/\/+$/, '') || '/';
  } catch {
    return '';
  }
}

function isExactEnough(live, archivedOriginal) {
  if (!live || !archivedOriginal) return false;
  const a = pathOf(live).toLowerCase();
  const b = pathOf(archivedOriginal).toLowerCase();
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.endsWith(b) || b.endsWith(a)) return true;
  const last = (p) => p.split('/').filter(Boolean).pop() || '';
  return Boolean(last(a) && last(a) === last(b));
}

async function fetchJson(url, attempt = 0) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': UA, Accept: 'application/json' },
    });
    if ((r.status === 429 || r.status >= 500) && attempt < 2) {
      await sleep(1200 * (attempt + 1));
      return fetchJson(url, attempt + 1);
    }
    if (!r.ok) return { error: r.status };
    return { data: await r.json() };
  } catch (e) {
    if (attempt < 1) {
      await sleep(800);
      return fetchJson(url, attempt + 1);
    }
    return { error: String(e?.message || e) };
  } finally {
    clearTimeout(t);
  }
}

async function available(url) {
  const api = `https://archive.org/wayback/available?url=${encodeURIComponent(url)}`;
  const { data, error } = await fetchJson(api);
  if (error) return { error };
  const snap = data?.archived_snapshots?.closest;
  if (snap?.available && snap.url) {
    return {
      snapshot: String(snap.url).replace(/^http:/, 'https:'),
      ts: snap.timestamp,
      original: parseWaybackLive(snap.url) || url,
    };
  }
  return { none: true };
}

async function cdx(url) {
  const q = new URLSearchParams({
    url,
    output: 'json',
    fl: 'timestamp,statuscode,original',
    filter: 'statuscode:200',
    limit: '8',
    collapse: 'digest',
  });
  const api = `https://web.archive.org/cdx/search/cdx?${q}`;
  const { data, error } = await fetchJson(api);
  if (error || !Array.isArray(data) || data.length < 2) return [];
  return data.slice(1).map((row) => ({
    ts: row[0],
    status: row[1],
    original: row[2],
    snapshot: `https://web.archive.org/web/${row[0]}/${row[2]}`,
  }));
}

function collectMissUrls(patterns, map) {
  const byNorm = new Map();
  for (const [k, v] of Object.entries(map)) {
    if (!v) continue;
    const n = lookupKey(k);
    if (!byNorm.has(n)) byNorm.set(n, k);
  }
  const has = (url) => {
    if (!url) return true;
    if (map[url]) return true;
    return byNorm.has(lookupKey(url));
  };
  const set = new Set();
  for (const p of patterns) {
    if (p.globalSource && !has(p.globalSource)) set.add(p.globalSource);
    if (p.koreanSource && !has(p.koreanSource)) set.add(p.koreanSource);
  }
  return [...set].sort();
}

function flush(map) {
  const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
  fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n');
}

const patterns = JSON.parse(fs.readFileSync(PATTERNS, 'utf8'));
const map = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};

let misses = collectMissUrls(patterns, map);
if (LIMIT > 0) misses = misses.slice(0, LIMIT);

console.log(`Max-fill: ${misses.length} unique missing primary URLs\n`);

let found = 0;
let selfWb = 0;
let none = 0;
let failed = 0;

for (let i = 0; i < misses.length; i++) {
  const url = misses[i];
  process.stdout.write(`[${i + 1}/${misses.length}] `);

  // Already a Wayback URL → self-archive + live underlying
  if (url.includes('web.archive.org/web/')) {
    map[url] = url.replace(/^http:/, 'https:');
    selfWb++;
    found++;
    const live = parseWaybackLive(url);
    if (live && !map[live]) {
      map[live] = map[url];
      console.log(`SELF+LIVE  ${live.slice(0, 70)}`);
    } else {
      console.log(`SELF       ${url.slice(0, 80)}`);
    }
    if ((i + 1) % 5 === 0) flush(map);
    await sleep(200);
    continue;
  }

  let hit = null;

  // available API on a few variants (stop early)
  for (const v of variants(url)) {
    const r = await available(v);
    await sleep(250);
    if (r.snapshot && isExactEnough(url, r.original || v)) {
      hit = { snapshot: r.snapshot, ts: r.ts, via: `available` };
      break;
    }
  }

  // one CDX pass on the original URL only
  if (!hit) {
    const rows = await cdx(url);
    await sleep(300);
    const exact = rows.find((row) => isExactEnough(url, row.original));
    if (exact) {
      hit = { snapshot: exact.snapshot, ts: exact.ts, via: `cdx` };
    }
  }

  if (hit) {
    map[url] = hit.snapshot;
    found++;
    console.log(`OK  ${hit.ts || ''}  ${url.slice(0, 70)}  (${hit.via})`);
  } else {
    // mark empty so normal backfill can skip unless --recheck
    if (!(url in map)) map[url] = '';
    none++;
    console.log(`NONE  ${url.slice(0, 90)}`);
  }

  if ((i + 1) % 5 === 0) flush(map);
  await sleep(350);
}

flush(map);
const real = Object.values(map).filter(Boolean).length;
console.log(
  `\nDone. new/found=${found} (selfWayback=${selfWb}) none=${none} failed=${failed}; snapshots=${real}; keys=${Object.keys(map).length}`,
);
