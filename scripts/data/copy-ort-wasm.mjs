// Copy the onnxruntime-web runtime into public/ort/ so the browser loads it
// from this site instead of cdn.jsdelivr.net (blocked by the CSP).
// The jsep/jspi builds are skipped: jsep is over the 25 MiB Pages file limit
// and neither is needed for CPU inference.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
// The package's exports map hides package.json, so resolve the entry and walk up to the package root.
const entry = require.resolve('onnxruntime-web');
const root = entry.slice(0, entry.lastIndexOf(`${path.sep}onnxruntime-web${path.sep}`) + `${path.sep}onnxruntime-web`.length);
const dist = path.join(root, 'dist');
const out = path.join(process.cwd(), 'public', 'ort');
mkdirSync(out, { recursive: true });

const wanted = /^ort-wasm-simd-threaded(\.asyncify)?\.(mjs|wasm)$/;
const files = readdirSync(dist).filter((f) => wanted.test(f));
if (files.length !== 4) throw new Error(`expected 4 onnxruntime-web files, found: ${files.join(', ')}`);
for (const f of files) copyFileSync(path.join(dist, f), path.join(out, f));
console.log(`copy-ort-wasm: ${files.length} files -> public/ort/`);
