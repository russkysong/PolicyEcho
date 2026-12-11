/**
 * Data-quality gates for PolicyEcho.
 * Run: npm run check-data
 *
 * 1) lib/patterns.ts id count === public/patterns-list.json length
 * 2) No Korean source may be a bare ministry homepage (path empty or /)
 * 3) README / CONTEXT must not claim a stale pattern count (regex 111/117)
 * 4) Every patterns-list id has a key in data/pattern-temporal.json
 * 5) Dual-side Wayback coverage for globalSource + koreanSource (exceptions file)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const errors = [];

const patternsTs = fs.readFileSync(path.join(root, 'lib/patterns.ts'), 'utf8');
const ids = [...patternsTs.matchAll(/^\s+id:\s*'([^']+)'/gm)].map((m) => m[1]);
const unique = new Set(ids);
if (ids.length !== unique.size) {
  errors.push(`Duplicate pattern ids in lib/patterns.ts (${ids.length} vs ${unique.size} unique)`);
}

const listPath = path.join(root, 'public/patterns-list.json');
if (!fs.existsSync(listPath)) {
  errors.push('public/patterns-list.json missing — run npm run export-patterns');
} else {
  const list = JSON.parse(fs.readFileSync(listPath, 'utf8'));
  if (list.length !== ids.length) {
    errors.push(
      `Pattern count mismatch: lib/patterns.ts has ${ids.length} ids, patterns-list.json has ${list.length}. Run npm run export-patterns.`,
    );
  }
  const listIds = new Set(list.map((p) => p.id));
  for (const id of ids) {
    if (!listIds.has(id)) errors.push(`Export missing id: ${id}`);
  }

  const MINISTRY_HOSTS = [
    'mof.go.kr',
    'mohw.go.kr',
    'ftc.go.kr',
    'bok.or.kr',
    'motie.go.kr',
    'mois.go.kr',
    'moj.go.kr',
    'fsc.go.kr',
    'me.go.kr',
    'msit.go.kr',
    'kisa.or.kr',
    'kdi.re.kr',
    'khnp.co.kr',
    'mofa.go.kr',
    'mcee.go.kr',
    'molit.go.kr',
    'mafra.go.kr',
    'moel.go.kr',
    'customs.go.kr',
    'kofiu.go.kr',
    'nssc.go.kr',
    'assembly.go.kr',
  ];

  function isHomepageKorean(url) {
    if (!url || typeof url !== 'string') return true;
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^www\./, '');
      const pathOnly = (u.pathname || '/').replace(/\/+$/, '') || '/';
      if (pathOnly === '/' && MINISTRY_HOSTS.some((h) => host === h || host.endsWith('.' + h))) {
        return true;
      }
      if (host.endsWith('law.go.kr') && pathOnly === '/') return true;
      return false;
    } catch {
      return true;
    }
  }

  const weak = list.filter((p) => isHomepageKorean(p.koreanSource));
  if (weak.length) {
    errors.push(
      `${weak.length} patterns still use ministry/law homepage Korean sources: ${weak
        .slice(0, 8)
        .map((p) => p.id)
        .join(', ')}${weak.length > 8 ? '…' : ''}`,
    );
  }

  // Every list id must have an explicit temporal pack (EchoTimeline precision).
  const temporalPath = path.join(root, 'data/pattern-temporal.json');
  if (!fs.existsSync(temporalPath)) {
    errors.push('data/pattern-temporal.json missing');
  } else {
    const temporal = JSON.parse(fs.readFileSync(temporalPath, 'utf8'));
    const missingTemporal = list.map((p) => p.id).filter((id) => !temporal[id]);
    if (missingTemporal.length) {
      errors.push(
        `${missingTemporal.length} patterns missing from pattern-temporal.json: ${missingTemporal
          .slice(0, 12)
          .join(', ')}${missingTemporal.length > 12 ? '…' : ''}`,
      );
    }
  }

  // Dual-side Wayback: both primary URLs must resolve to a committed snapshot
  // (or be self-archived Wayback URLs). Exceptions: data/source-archive-exceptions.json
  const archivesPath = path.join(root, 'data/source-archives.json');
  const exceptionsPath = path.join(root, 'data/source-archive-exceptions.json');
  if (!fs.existsSync(archivesPath)) {
    errors.push('data/source-archives.json missing');
  } else {
    const archiveMap = JSON.parse(fs.readFileSync(archivesPath, 'utf8'));
    let exceptions = { patternIds: [] };
    if (fs.existsSync(exceptionsPath)) {
      exceptions = JSON.parse(fs.readFileSync(exceptionsPath, 'utf8'));
    }
    const exceptIds = new Set(exceptions.patternIds ?? []);

    function archiveLookupKey(url) {
      try {
        const u = new URL(url);
        const host = u.hostname.replace(/^www\./i, '').toLowerCase();
        let pth = u.pathname;
        for (let i = 0; i < 3; i++) {
          try {
            const d = decodeURIComponent(pth);
            if (d === pth) break;
            pth = d;
          } catch {
            break;
          }
        }
        pth = (pth.replace(/\/+$/, '') || '/').toLowerCase();
        return `${host}${pth}${u.search}`.toLowerCase();
      } catch {
        return String(url).toLowerCase();
      }
    }

    const archiveByNorm = new Map();
    for (const [key, snapshot] of Object.entries(archiveMap)) {
      if (!snapshot) continue;
      const n = archiveLookupKey(key);
      if (!archiveByNorm.has(n)) archiveByNorm.set(n, snapshot);
    }

    function hasArchive(url) {
      if (!url || typeof url !== 'string') return false;
      if (/web\.archive\.org\/web\/\d+/i.test(url)) return true;
      if (archiveMap[url]) return true;
      return archiveByNorm.has(archiveLookupKey(url));
    }

    const missingDual = list.filter(
      (p) => !exceptIds.has(p.id) && (!hasArchive(p.globalSource) || !hasArchive(p.koreanSource)),
    );
    if (missingDual.length) {
      errors.push(
        `${missingDual.length} patterns lack dual-side Wayback archives: ${missingDual
          .slice(0, 10)
          .map((p) => p.id)
          .join(', ')}${missingDual.length > 10 ? '…' : ''} (add captures or list in source-archive-exceptions.json)`,
      );
    }
  }
}

// Stale count claims in docs (common drift)
for (const rel of ['README.md', 'CONTEXT.md']) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) continue;
  const t = fs.readFileSync(p, 'utf8');
  if (/\b11[17]\s+patterns?\b/i.test(t) || /\b111\s+curated\b/i.test(t)) {
    errors.push(`${rel} still claims 111/117 patterns — update to live export count (${ids.length})`);
  }
}

// Write count stamp for docs automation (stable when count unchanged)
const countPath = path.join(root, 'data/pattern-count.json');
const stamp = { count: ids.length };
let prev = null;
try {
  prev = JSON.parse(fs.readFileSync(countPath, 'utf8'));
} catch {
  /* first write */
}
if (!prev || prev.count !== stamp.count) {
  stamp.generatedAt = new Date().toISOString();
  fs.writeFileSync(countPath, JSON.stringify(stamp, null, 2) + '\n');
}

if (errors.length) {
  console.error('check-pattern-quality FAILED:\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(
  `check-pattern-quality OK — ${ids.length} patterns, export in sync, temporal + dual archives complete, no homepage Korean sources.`,
);
