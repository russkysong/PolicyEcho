#!/usr/bin/env node
/**
 * Wrapper that runs the Python clustering script if python3 is available,
 * otherwise writes a placeholder themes.json so the static build can proceed.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'data');
const outputPath = path.join(dataDir, 'themes.json');

function writePlaceholder() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  const placeholder = {
    method: 'none',
    k: 0,
    clusters: [],
    note: 'Skipped: python3 or scikit-learn not available. Install Python deps to generate themes.',
  };
  fs.writeFileSync(outputPath, JSON.stringify(placeholder, null, 2), 'utf-8');
  console.log(`Wrote placeholder ${outputPath}; clustering requires python3 + scikit-learn.`);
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
  console.log('WARNING: python3 not found. Skipping theme clustering.');
  writePlaceholder();
  process.exit(0);
}

try {
  execSync('python3 scripts/data/cluster-themes.py', { stdio: 'inherit' });
} catch (e) {
  console.error('Theme clustering failed. Writing placeholder to allow build to continue.');
  writePlaceholder();
}
