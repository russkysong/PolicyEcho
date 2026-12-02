#!/usr/bin/env tsx
/**
 * Integrate verified discovery drafts into the app's two pattern source files.
 *
 * Reads:  stages/01_discovery/output/draft_patterns.json
 * Writes (appends before the closing `];` of each array):
 *   - lib/patterns.ts          → patterns: Pattern[]      (base/search layer)
 *   - app/lib/echoPatterns.ts  → echoPatterns: EchoPattern[]  (rich echo layer)
 *
 * Each integrated draft gets one entry in BOTH files sharing the SAME `id`,
 * so lib/pattern-enrichment.ts merges them via `echoPatterns.find(ep => ep.id === pattern.id)`.
 *
 * Rules:
 *   - Only `verdict === "PASS"` drafts are integrated (the discovery verification gate).
 *   - DEDUP by id against ids already present in either target file.
 *   - Idempotent: re-running skips ids already integrated (so it won't double-append).
 *
 * Usage: npx tsx scripts/merge/integrate-draft-patterns.ts
 */

import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const DRAFTS = path.join(ROOT, 'stages/01_discovery/output/draft_patterns.json');
const PATTERNS_TS = path.join(ROOT, 'lib/patterns.ts');
const ECHO_TS = path.join(ROOT, 'app/lib/echoPatterns.ts');

const ECHO_CATEGORIES = new Set([
  'finance', 'ai', 'digital-id', 'esg', 'immigration', 'tax', 'climate', 'trade',
  'health', 'labor', 'rights', 'security', 'education', 'environment', 'other',
]);

// ── helpers ──────────────────────────────────────────────────

/** TS single-quoted string literal (for lib/patterns.ts style). */
function sq(s: string): string {
  return `'${String(s ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}
/** TS double-quoted string literal (for app/lib/echoPatterns.ts style). */
function dq(s: string): string {
  return `"${String(s ?? '').replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}
function sqArr(arr: string[]): string {
  return `[${(arr ?? []).map(sq).join(', ')}]`;
}
function dqArr(arr: string[]): string {
  return `[${(arr ?? []).map(dq).join(', ')}]`;
}

function existingIds(src: string): Set<string> {
  const ids = new Set<string>();
  for (const m of src.matchAll(/id:\s*['"]([^'"]+)['"]/g)) ids.add(m[1]);
  return ids;
}

/**
 * Insert `block` just before the LAST `];` (the array close).
 * If the last existing entry lacks a trailing comma (i.e. ends with `}` then `\n];`),
 * inject a comma so the appended literals don't fuse onto it.
 */
function appendBeforeArrayClose(src: string, marker: string, block: string): string {
  const idx = src.lastIndexOf(marker);
  if (idx === -1) throw new Error(`Could not find array close marker ${JSON.stringify(marker)}`);
  let head = src.slice(0, idx);
  // Ensure the preceding entry is comma-terminated.
  if (/}\s*$/.test(head) && !/},\s*$/.test(head)) {
    head = head.replace(/}(\s*)$/, '},$1');
  }
  return head + block + marker + src.slice(idx + marker.length);
}

// ── field synthesis (handles both rich and sparse draft shapes) ──

interface Draft {
  id: string;
  verdict?: string;
  topic?: string;
  network?: string;
  globalText: string;
  globalTextKo?: string;
  koreanText: string;
  original?: { text: string; language: string };
  echo?: { text: string; language: string };
  agendaTags?: string[];
  relatedKeywords?: string[];
  globalSource: string;
  koreanSource: string;
  koreanSourceLabelKo?: string;
  date?: string;
  yearRange?: string;
  sourceVerified?: boolean;
  confidence?: number;
  matchedConcepts?: { global: string; korean: string }[];
  echoCategory?: string;
  echoOrigin?: string[];
  koreanAgency?: string[];
}

function topicOf(d: Draft): string {
  if (d.topic) return d.topic;
  const mc = d.matchedConcepts?.[0];
  if (mc) return `${mc.global} → ${mc.korean}`;
  return d.id;
}
function originOf(d: Draft): string[] {
  const eo: any = d.echoOrigin;
  if (Array.isArray(eo) && eo.length) return eo;
  if (typeof eo === "string" && eo.length) return [eo];
  if (d.network) return [d.network];
  return [];
}
function tagsOf(d: Draft): string[] {
  const at: any = d.agendaTags;
  if (Array.isArray(at) && at.length) return at;
  if (typeof at === "string" && at.length) return [at];
  if (d.network) return [d.network];
  return [];
}
function keywordsOf(d: Draft): string[] {
  if (d.relatedKeywords && d.relatedKeywords.length) return d.relatedKeywords;
  // fall back to matched-concept terms so search still has something to match
  const kws: string[] = [];
  for (const mc of d.matchedConcepts ?? []) { kws.push(mc.global, mc.korean); }
  return kws;
}
function categoryOf(d: Draft): string {
  const c = d.echoCategory;
  return c && ECHO_CATEGORIES.has(c) ? c : 'other';
}
/**
 * One-line English similarity hint: topic + first matched-concept pair.
 * Rule: "<topic> | <firstConcept.global> → <firstConcept.korean>",
 * or just "<topic>" when no matched concepts exist.
 */
function similarityHint(d: Draft): string {
  const t = topicOf(d);
  const mc = d.matchedConcepts?.[0];
  return mc ? `${t} | ${mc.global} → ${mc.korean}` : t;
}

const INFLUENCE_MECHANISM = ['policy learning']; // most generic existing value

// ── pattern (base layer) literal ─────────────────────────────

function patternLiteral(d: Draft): string {
  const lines: string[] = [];
  lines.push('  {');
  lines.push(`    id: ${sq(d.id)},`);
  lines.push(`    topic: ${sq(topicOf(d))},`);
  lines.push(`    globalText: ${sq(d.globalText)},`);
  lines.push(`    globalTextKo: ${sq(d.globalTextKo ?? d.koreanText)},`);
  lines.push(`    koreanText: ${sq(d.koreanText)},`);
  lines.push(`    agendaTags: ${sqArr(tagsOf(d))},`);
  lines.push(`    relatedKeywords: ${sqArr(keywordsOf(d))},`);
  lines.push(`    globalSource: ${sq(d.globalSource)},`);
  lines.push(`    koreanSource: ${sq(d.koreanSource)},`);
  lines.push(`    koreanSourceLabelKo: ${sq(d.koreanSourceLabelKo ?? '')},`);
  lines.push(`    date: ${sq(d.date ?? d.yearRange ?? '')},`);
  lines.push(`    similarityHint: ${sq(similarityHint(d))},`);
  lines.push(`    sourceVerified: ${d.sourceVerified === true ? 'true' : 'false'},`);
  lines.push('  },');
  return lines.join('\n') + '\n';
}

// ── echoPattern (rich layer) literal ─────────────────────────

function echoLiteral(d: Draft): string {
  const origin = originOf(d);
  const tags = tagsOf(d);
  const mc = d.matchedConcepts ?? [];
  const sources = [
    { label: 'Global source', url: d.globalSource },
    { label: d.koreanSourceLabelKo || 'Korean source', url: d.koreanSource },
  ];

  const lines: string[] = [];
  lines.push('  {');
  lines.push(`    id: ${dq(d.id)},`);
  lines.push(`    topic: ${dq(topicOf(d))},`);
  lines.push(`    slug: ${dq(d.id)},`);
  lines.push(`    category: ${dq(categoryOf(d))},`);
  lines.push(`    original: { text: ${dq(d.original?.text ?? d.globalText)}, language: "en" },`);
  lines.push(`    echo: { text: ${dq(d.echo?.text ?? d.koreanText)}, language: "ko" },`);
  lines.push(`    matched_concepts: [${mc.map(c => `{ global: ${dq(c.global)}, korean: ${dq(c.korean)} }`).join(', ')}],`);
  lines.push(`    origin: ${dqArr(origin)},`);
  lines.push(`    korean_agency: ${dqArr(Array.isArray(d.koreanAgency) ? d.koreanAgency : d.koreanAgency ? [d.koreanAgency] : [])},`);
  lines.push(`    sources: [${sources.map(s => `{ label: ${dq(s.label)}, url: ${dq(s.url)} }`).join(', ')}],`);
  lines.push(`    year_range: ${dq(d.yearRange ?? d.date ?? '')},`);
  lines.push(`    soft_law_type: ${dq('')},`);
  lines.push(`    influence_mechanism: ${dqArr(INFLUENCE_MECHANISM)},`);
  lines.push(`    tags: ${dqArr(tags)},`);
  lines.push(`    verified: ${d.sourceVerified === true ? 'true' : 'false'},`);
  lines.push(`    confidence: ${Number.isFinite(d.confidence) ? d.confidence : 0},`);
  lines.push(`    last_updated: ${dq('2026-06-29')},`);
  lines.push('  },');
  return lines.join('\n') + '\n';
}

// ── main ─────────────────────────────────────────────────────

function main() {
  const drafts: Draft[] = JSON.parse(fs.readFileSync(DRAFTS, 'utf8'));
  const verified = drafts.filter(d => d.verdict === 'PASS');

  let patternsSrc = fs.readFileSync(PATTERNS_TS, 'utf8');
  let echoSrc = fs.readFileSync(ECHO_TS, 'utf8');

  const ptIds = existingIds(patternsSrc);
  const epIds = existingIds(echoSrc);

  const integrated: string[] = [];
  const skipped: { id: string; reason: string }[] = [];

  let patternBlock = '';
  let echoBlock = '';

  for (const d of verified) {
    if (ptIds.has(d.id) || epIds.has(d.id)) {
      skipped.push({ id: d.id, reason: 'id already present in a target file' });
      continue;
    }
    patternBlock += patternLiteral(d);
    echoBlock += echoLiteral(d);
    integrated.push(d.id);
    // track so duplicate ids within the same run are also caught
    ptIds.add(d.id);
    epIds.add(d.id);
  }

  const skippedNotPass = drafts.length - verified.length;

  if (integrated.length > 0) {
    // patterns.ts: array closes with `\n];` after the last entry's `},`
    patternsSrc = appendBeforeArrayClose(patternsSrc, '\n];', '\n' + patternBlock.replace(/\n$/, ''));
    fs.writeFileSync(PATTERNS_TS, patternsSrc, 'utf8');

    // echoPatterns.ts: array closes with `\n];`
    echoSrc = appendBeforeArrayClose(echoSrc, '\n];', '\n' + echoBlock.replace(/\n$/, ''));
    fs.writeFileSync(ECHO_TS, echoSrc, 'utf8');
  }

  console.log(`Drafts total:          ${drafts.length}`);
  console.log(`Verified (PASS):       ${verified.length}`);
  console.log(`Skipped (not PASS):    ${skippedNotPass}`);
  console.log(`Integrated:            ${integrated.length}`);
  console.log(`Skipped (dedup):       ${skipped.length}`);
  if (skipped.length) {
    console.log('Skipped ids:');
    for (const s of skipped) console.log(`  - ${s.id} (${s.reason})`);
  }
}

main();
