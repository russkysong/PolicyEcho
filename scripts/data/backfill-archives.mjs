/**
 * Backfill verified Wayback Machine snapshots for every primary-source URL.
 *
 * Queries the Internet Archive availability API and writes the *verified*
 * snapshot URLs to data/source-archives.json (originalUrl -> snapshotUrl).
 * Only URLs that actually have a capture are written, so the UI can show an
 * "archived" link that truly resolves to a snapshot (never a save prompt).
 * Topic-adjacent fallbacks (different path, same policy family) are marked by
 * hand in data/source-archive-match.json so the UI can say "related archive".
 *
 * Polite + resumable: skips URLs already recorded, backs off on 429/5xx, and
 * flushes to disk every few lookups so partial runs are kept.
 *
 * Run: npm run backfill-archives
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');
const OUT = path.join(root, 'data', 'source-archives.json');

const UA = 'PolicyEcho-archive-backfill/1.0 (+https://russkysong.com/policyecho)';
const re = /https?:\/\/[^\s'"`)]+/g;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function collectUrls() {
  const set = new Set();
  for (const rel of ['app/lib/echoPatterns.ts', 'lib/patterns.ts']) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    let m;
    while ((m = re.exec(text))) {
      const u = m[0].replace(/[,;.]+$/, '');
      if (u.includes('web.archive.org')) continue;
      set.add(u);
    }
  }
  return [...set].sort();
}

async function lookup(url, attempt = 0) {
  const api = `https://archive.org/wayback/available?url=${encodeURIComponent(url)}`;
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(api, { signal: ctrl.signal, headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (r.status === 429 || r.status >= 500) {
      if (attempt < 4) { await sleep(2500 * (attempt + 1)); return lookup(url, attempt + 1); }
      return { status: r.status };
    }
    const j = await r.json();
    const snap = j?.archived_snapshots?.closest;
    if (snap?.available && snap.url) return { snapshot: snap.url.replace(/^http:/, 'https:'), ts: snap.timestamp };
    return { none: true };
  } catch (e) {
    if (attempt < 3) { await sleep(1500 * (attempt + 1)); return lookup(url, attempt + 1); }
    return { error: String(e?.message || e) };
  } finally {
    clearTimeout(id);
  }
}

function flush(map) {
  const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
  fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n');
}

// `--recheck` re-queries URLs previously found to have no capture (the '' entries),
// in case the Internet Archive has crawled them since. Normal runs skip them, so
// the build-time backfill only hits the network for genuinely new source URLs.
const RECHECK = process.argv.includes('--recheck');

const urls = collectUrls();
const map = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
let found = 0, missing = 0, failed = 0, skipped = 0, i = 0;

console.log(`Checking ${urls.length} source URLs against the Wayback Machine${RECHECK ? ' (rechecking misses)' : ''}…\n`);
for (const url of urls) {
  i++;
  // Skip anything already checked (a real snapshot, or '' = confirmed no capture),
  // unless --recheck and it was a miss.
  if (url in map && (map[url] || !RECHECK)) { skipped++; continue; }
  const r = await lookup(url);
  if (r.snapshot) { map[url] = r.snapshot; found++; console.log(`OK    ${r.ts}  ${url}`); }
  else if (r.none) { map[url] = ''; missing++; console.log(`NONE                    ${url}`); }
  else { failed++; console.log(`FAIL  ${r.status ?? r.error}  ${url}`); }
  if (i % 8 === 0) flush(map);
  await sleep(800);
}

flush(map);
const real = Object.values(map).filter(Boolean).length;
console.log(`\n${real} verified snapshots in data/source-archives.json (new ${found}, none ${missing}, failed ${failed}, skipped ${skipped}); ${Object.keys(map).length} URLs tracked.`);
process.exitCode = failed > 0 ? 1 : 0;
