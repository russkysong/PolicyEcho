#!/usr/bin/env node
/**
 * Verification plan step 4: capture HTML evidence with plain-DOM blockquotes.
 * Reads static export (out/pattern/*.html) or curls dev server; writes excerpt
 * files grep-able without RSC/JSON parsing.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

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

function extractBriefSection(plain) {
  const start = plain.indexOf('data-ssr-echo-brief="true"');
  if (start < 0) return null;
  const slice = plain.slice(Math.max(0, start - 200), start + 12000);
  return slice;
}

function extractQuotes(plain) {
  const quotes = [];
  const re = /<blockquote[^>]*data-verbatim-quote="(\w+)"[^>]*>([^<]+)<\/blockquote>/g;
  let m;
  while ((m = re.exec(plain)) !== null) {
    quotes.push({ role: m[1], text: m[2].trim() });
  }
  return quotes;
}

async function loadHtml(id) {
  const staticPath = path.join(root, 'out', 'pattern', `${id}.html`);
  if (fs.existsSync(staticPath)) {
    return { source: 'static-export', html: fs.readFileSync(staticPath, 'utf8') };
  }
  try {
    const html = execSync(`curl -sS "http://localhost:3010/pattern/${id}"`, {
      encoding: 'utf8',
      timeout: 120000,
    });
    return { source: 'dev-curl', html };
  } catch {
    return null;
  }
}

fs.mkdirSync(sampleDir, { recursive: true });
const report = [];
let failed = false;

for (const id of PILOTS) {
  const loaded = await loadHtml(id);
  if (!loaded) {
    failed = true;
    report.push(`FAIL ${id}: no static export and dev curl unavailable`);
    continue;
  }

  const { source, html } = loaded;
  const plain = stripScripts(html);
  const quotes = extractQuotes(plain);
  const briefSection = extractBriefSection(plain);

  const htmlOut = path.join(sampleDir, `${id}-${source}.html`);
  const excerptOut = path.join(sampleDir, `${id}-dom-excerpt.txt`);
  const plainOut = path.join(sampleDir, `${id}-plain.txt`);

  fs.writeFileSync(htmlOut, html);

  const excerptLines = [
    `pattern=${id}`,
    `source=${source}`,
    `html_bytes=${html.length}`,
    `has_ssr_marker=${plain.includes('data-ssr-echo-brief="true"')}`,
    `has_echo_title=${plain.includes('Echo Evidence Brief')}`,
    '',
    '--- blockquotes (plain DOM, scripts stripped) ---',
    ...quotes.map(q => `[${q.role}] len=${q.text.length}\n${q.text}\n`),
    '',
    '--- brief section snippet (first 2000 chars) ---',
    (briefSection || '(missing)').slice(0, 2000),
  ];
  fs.writeFileSync(excerptOut, excerptLines.join('\n'));
  fs.writeFileSync(plainOut, excerptLines.slice(0, excerptLines.indexOf('--- brief section snippet')).join('\n'));

  const global = quotes.find(q => q.role === 'global');
  const korean = quotes.find(q => q.role === 'korean');

  if (!global || global.text.length < MIN_LEN || !korean || korean.text.length < MIN_LEN) {
    failed = true;
    report.push(`FAIL ${id}: quotes missing or short (global=${global?.text.length ?? 0} korean=${korean?.text.length ?? 0})`);
  } else {
    report.push(`OK ${id} via ${source}: global=${global.text.length} korean=${korean.text.length}`);
    report.push(`  html=${htmlOut}`);
    report.push(`  excerpt=${excerptOut}`);
  }
}

const logPath = path.join(scratch, 'capture-html-evidence.log');
fs.writeFileSync(logPath, report.join('\n') + '\n');
console.log(report.join('\n'));
if (failed) process.exit(1);