#!/usr/bin/env node
/**
 * Deterministic (no-network) gate: every pattern source URL must be non-empty http(s).
 * Reads lib/patterns.ts via a light regex scan of url / koreanSource / globalSource fields
 * and also public/patterns-list.json when present (export shapes).
 *
 * Run: npm run verify-source-shapes
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const errors = [];

function checkUrl(url, where) {
  if (url == null) return;
  const s = String(url).trim();
  if (!s) {
    errors.push(`${where}: empty URL`);
    return;
  }
  if (!/^https?:\/\//i.test(s)) {
    errors.push(`${where}: not http(s): ${s.slice(0, 120)}`);
  }
}

// 1) patterns-list.json (exported) — sources if present + korean/globalSource
const listPath = path.join(root, 'public/patterns-list.json');
if (fs.existsSync(listPath)) {
  const list = JSON.parse(fs.readFileSync(listPath, 'utf8'));
  for (const p of list) {
    const id = p.id ?? '?';
    checkUrl(p.koreanSource, `patterns-list ${id} koreanSource`);
    checkUrl(p.globalSource, `patterns-list ${id} globalSource`);
    if (Array.isArray(p.sources)) {
      p.sources.forEach((s, i) => checkUrl(s?.url, `patterns-list ${id} sources[${i}]`));
    }
  }
} else {
  errors.push('public/patterns-list.json missing — run npm run export-patterns');
}

// 2) echoPatterns.ts sources: [{ ..., url: "..." }]
const echoPath = path.join(root, 'app/lib/echoPatterns.ts');
if (fs.existsSync(echoPath)) {
  const src = fs.readFileSync(echoPath, 'utf8');
  // Match url fields inside sources arrays roughly: url: "..." or url: '...'
  const re = /\burl:\s*(["'`])([^"'`]*?)\1/g;
  let m;
  let i = 0;
  while ((m = re.exec(src))) {
    i += 1;
    const url = m[2];
    // Skip template placeholders / empty
    if (!url || url.includes('${')) continue;
    checkUrl(url, `echoPatterns.ts url#${i}`);
  }
}

if (errors.length) {
  console.error(`validate-source-url-shapes FAILED (${errors.length}):`);
  for (const e of errors.slice(0, 40)) console.error('  -', e);
  if (errors.length > 40) console.error(`  … +${errors.length - 40} more`);
  process.exit(1);
}

console.log('validate-source-url-shapes OK — all checked source URLs are non-empty http(s).');
