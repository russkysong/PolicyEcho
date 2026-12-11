#!/usr/bin/env node
/**
 * Verification plan step 4: assert static export HTML contains plain-DOM
 * source notes (>100 chars) without parsing RSC/hydration JSON.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');
const scratch = process.env.SCRATCH_DIR
  || '/var/folders/26/n7zxw36n6x1f8dzlytk6jffm0000gn/T/grok-goal-341baabc33ad/implementer';
const sampleDir = path.join(scratch, 'pattern-detail-samples');

const PILOTS = ['cbdc-1', 'ai-1'];
const MIN_LEN = 100;

function stripScripts(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, '');
}

function extractQuotes(html) {
  const plain = stripScripts(html);
  const quotes = [];
  const re = /<p[^>]*data-source-note="(\w+)"[^>]*>([^<]+)<\/p>/g;
  let m;
  while ((m = re.exec(plain)) !== null) {
    quotes.push({ role: m[1], text: m[2].trim() });
  }
  return { plain, quotes };
}

fs.mkdirSync(sampleDir, { recursive: true });

let failed = false;
const report = [];

for (const id of PILOTS) {
  const htmlPath = path.join(root, 'out', 'pattern', `${id}.html`);
  if (!fs.existsSync(htmlPath)) {
    failed = true;
    report.push(`FAIL ${id}: missing ${htmlPath}`);
    continue;
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  const { plain, quotes } = extractQuotes(html);

  const txtPath = path.join(sampleDir, `${id}-plain.txt`);
  const lines = [
    `pattern=${id}`,
    `html_bytes=${html.length}`,
    `has_ssr_marker=${plain.includes('data-ssr-echo-brief="true"')}`,
    `has_title=${plain.includes('Echo Evidence Brief')}`,
    '',
    ...quotes.map(q => `[${q.role}] len=${q.text.length}\n${q.text}\n`),
  ];
  fs.writeFileSync(txtPath, lines.join('\n'));

  const global = quotes.find(q => q.role === 'global');
  const korean = quotes.find(q => q.role === 'korean');

  if (!plain.includes('data-ssr-echo-brief="true"')) {
    failed = true;
    report.push(`FAIL ${id}: no data-ssr-echo-brief in plain DOM`);
  }
  if (!global || global.text.length < MIN_LEN) {
    failed = true;
    report.push(`FAIL ${id}: global quote missing or <${MIN_LEN} chars`);
  }
  if (!korean || korean.text.length < MIN_LEN) {
    failed = true;
    report.push(`FAIL ${id}: korean quote missing or <${MIN_LEN} chars`);
  }
  if (!failed) {
    report.push(`OK ${id}: global=${global.text.length} korean=${korean.text.length} -> ${txtPath}`);
  }
}

const logPath = path.join(scratch, 'verify-echo-brief-export.log');
fs.writeFileSync(logPath, report.join('\n') + '\n');
console.log(report.join('\n'));

if (failed) process.exit(1);