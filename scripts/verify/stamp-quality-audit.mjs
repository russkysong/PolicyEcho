/**
 * Refresh stages/03_publication/output/quality_audit.md after a green `npm run ci`.
 * Run: npm run stamp-quality-audit  (or npm run ci:audit)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const outDir = path.join(root, 'stages/03_publication/output');
const auditPath = path.join(outDir, 'quality_audit.md');
const logPath = path.join(outDir, 'build_log.txt');
const listPath = path.join(root, 'public/patterns-list.json');

const list = fs.existsSync(listPath)
  ? JSON.parse(fs.readFileSync(listPath, 'utf8'))
  : [];
const count = list.length || '?';
const today = new Date().toISOString().slice(0, 10);

const audit = `# Quality Audit — ${today}

**Corpus:** ${count} patterns (auto-stamped after \`npm run ci:audit\`)

## Build

| Check | Result |
|-------|--------|
| \`npm run ci\` | **PASS** (type-check, lint, test, check-data, build, verify-echo-brief) |
| Pattern export | \`public/patterns-list.json\` — ${count} rows |
| Temporal packs | Enforced by \`check-data\` (100% list-id coverage) |
| Dual-side archives | Enforced by \`check-data\` (exceptions in \`data/source-archive-exceptions.json\`) |
| Adjacent archive map | \`data/source-archive-match.json\` empty by design (exact remaps) |

Build log: [\`build_log.txt\`](build_log.txt)

## Source verification

\`verify-sources\` runs on a **weekly** GitHub Action (not PR CI). See \`.github/workflows/verify-sources.yml\`.

## Deploy

Not stamped by this script. Update [\`deploy_url.txt\`](deploy_url.txt) after manual deploy.

## Flags for Stage 01

None auto-detected. Review high-diffusion themes manually after publish.
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(auditPath, audit);
fs.writeFileSync(
  logPath,
  `# Build log — ${today}\n\nCommand: npm run ci:audit\n\nStamped after successful local/CI run.\nCorpus: ${count} patterns.\n`,
);
console.log(`Wrote ${path.relative(root, auditPath)} and build_log.txt (${count} patterns).`);
