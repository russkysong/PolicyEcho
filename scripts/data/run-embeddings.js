#!/usr/bin/env node
/**
 * Wrapper that runs the Python embedding script if python3 is available,
 * otherwise writes a placeholder so the build can proceed with the
 * vocabulary-overlap heuristic fallback.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'data');
const outputPath = path.join(dataDir, 'semantic-similarities.json');
const vectorsPath = path.join(dataDir, 'pattern-vectors.json');
const neighborsPath = path.join(dataDir, 'semantic-neighbors.json');
const MODEL = 'intfloat/multilingual-e5-small';

function writePlaceholder() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  const placeholder = {
    model: MODEL,
    count: 0,
    patterns: [],
    note: 'Skipped: python3 or embedding dependencies not available. Install Python and run "pip install -r scripts/check/requirements-embeddings.txt" to generate real embeddings.',
  };
  fs.writeFileSync(outputPath, JSON.stringify(placeholder, null, 2), 'utf-8');
  // Empty vectors/neighbors files so the consumers import cleanly (they degrade gracefully).
  fs.writeFileSync(vectorsPath, JSON.stringify({ model: MODEL, dim: 0, count: 0, patterns: [] }, null, 2), 'utf-8');
  fs.writeFileSync(neighborsPath, JSON.stringify({ model: MODEL, k: 0, patterns: [] }, null, 2), 'utf-8');
  console.log(`Wrote placeholder ${outputPath}, ${vectorsPath}, ${neighborsPath}; real embeddings require python3 + torch + sentence-transformers.`);
}

function python3Available() {
  try {
    execSync('python3 --version', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

if (!python3Available()) {
  console.log('WARNING: python3 not found. Skipping real embedding computation.');
  writePlaceholder();
  process.exit(0);
}

try {
  execSync('python3 scripts/data/compute-embeddings.py', { stdio: 'inherit' });
} catch (e) {
  console.error('Embedding computation failed. Writing placeholder to allow build to continue.');
  writePlaceholder();
}
