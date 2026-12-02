#!/usr/bin/env node
// verify-korean-law-content.mjs
// Content-verify law.go.kr patterns by chaining:
//   1. Raw-fetch permalink → extract lsiSeq from HTML
//   2. Fetch lsInfoP.do?lsiSeq=... through r.jina.ai → get article text
//   3. Check Korean matchedConcepts terms appear in article text
//
// Usage: node scripts/verify/verify-korean-law-content.mjs
// ponytail: concurrency 2, 3-5s delays, 30s timeout, 429 → back off 60s

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'stages/01_discovery/output/draft_patterns.json';
const CONCURRENCY = 2;
const DELAY_MS = 3000;

const data = JSON.parse(readFileSync(FILE, 'utf8'));
const patterns = Array.isArray(data) ? data : data.patterns;

// Find law.go.kr patterns with confidence <= 65
const targets = patterns.filter(p => {
  const src = p.koreanSource || '';
  return src.includes('law.go.kr') && (p.confidence || 0) <= 65;
});

console.log(`${patterns.length} total, ${targets.length} law.go.kr patterns with confidence <= 65\n`);

// Extract law name from permalink URL
function lawNameFromUrl(url) {
  const m = url.match(/law\.go\.kr\/(법령|조약|자치법규|행정규칙)\/(.+)/);
  if (m) {
    try {
      return decodeURIComponent(m[2]).trim();
    } catch {
      return m[2].trim();
    }
  }
  return null;
}

// Extract lsiSeq from raw permalink HTML
async function extractLsiSeq(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml',
        },
        signal: AbortSignal.timeout(30000),
      });
      const html = await res.text();
      const m = html.match(/lsiSeq=(\d{4,7})/);
      if (m) return m[1];
      // Also try other patterns
      const m2 = html.match(/lsiSeq['"]?\s*[:=]\s*['"]?(\d{4,7})/);
      if (m2) return m2[1];
      const m3 = html.match(/lsiSeq[^0-9]*(\d{4,7})/);
      if (m3) return m3[1];
      return null;
    } catch (e) {
      if (attempt < 2) {
        await new Promise(r => setTimeout(r, 2000 * (attempt + 1)));
      }
    }
  }
  return null;
}

// Fetch article content through r.jina.ai
async function fetchArticleContent(lsiSeq) {
  const url = `https://r.jina.ai/https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'Accept': 'text/markdown',
          'User-Agent': 'Mozilla/5.0',
        },
        signal: AbortSignal.timeout(60000),
      });
      if (res.status === 429) {
        console.log(`  Rate limited (429), backing off 60s...`);
        await new Promise(r => setTimeout(r, 60000));
        continue;
      }
      if (!res.ok) {
        console.log(`  HTTP ${res.status} for lsiSeq=${lsiSeq}`);
        return null;
      }
      return await res.text();
    } catch (e) {
      if (attempt < 2) {
        await new Promise(r => setTimeout(r, 3000 * (attempt + 1)));
      }
    }
  }
  return null;
}

// Check if Korean terms from matchedConcepts appear in article text
function checkTerms(content, pattern) {
  const concepts = pattern.matchedConcepts || [];
  if (concepts.length === 0) return { found: 0, total: 0, details: [] };

  // Also check koreanText claim
  const koreanText = pattern.koreanText || '';
  const echoText = (pattern.echo || {}).text || '';

  const results = [];
  let found = 0;
  let total = 0;

  for (const pair of concepts) {
    const koreanTerm = (pair.korean || '').trim();
    // Skip garbage URL-fragment "terms"
    if (!koreanTerm || koreanTerm.startsWith('http') || koreanTerm.startsWith('https')) continue;
    total++;
    if (content.includes(koreanTerm)) {
      found++;
      results.push({ term: koreanTerm, found: true });
    } else {
      results.push({ term: koreanTerm, found: false });
    }
  }

  return { found, total, details: results };
}

// Check if key phrases from koreanText appear
function checkKoreanTextClaim(content, pattern) {
  const koreanText = pattern.koreanText || '';
  // Extract key phrases (look for quoted terms, law names, dates)
  const phrases = [];
  // Law names in 《》 or 「」
  const lawNames = koreanText.match(/[「《]([^》」]+)[》」]/g);
  if (lawNames) phrases.push(...lawNames.map(n => n.replace(/[「《》」]/g, '')));

  // Key terms: look for significant Korean noun phrases (3+ chars)
  const keyTerms = koreanText.match(/[가-힣]{3,}(?:[가-힣\s]{0,10}[가-힣]{2,})?/g);
  if (keyTerms) {
    // Take unique significant terms
    const unique = [...new Set(keyTerms)].filter(t => t.length >= 4);
    phrases.push(...unique.slice(0, 5));
  }

  let found = 0;
  for (const phrase of phrases) {
    if (content.includes(phrase)) found++;
  }

  return { found, total: phrases.length, phrases: phrases.slice(0, 5) };
}

let upgraded = 0;
let couldNotVerify = 0;
let skipped = 0;

for (let i = 0; i < targets.length; i += CONCURRENCY) {
  const slice = targets.slice(i, i + CONCURRENCY);
  const batchNum = Math.floor(i / CONCURRENCY) + 1;

  await Promise.all(slice.map(async (p) => {
    const lawName = lawNameFromUrl(p.koreanSource);
    if (!lawName) {
      console.log(`  ${p.id}: cannot extract law name from URL, skipping`);
      skipped++;
      return;
    }

    console.log(`  ${p.id}: extracting lsiSeq from ${p.koreanSource.substring(0, 60)}...`);

    const lsiSeq = await extractLsiSeq(p.koreanSource);
    if (!lsiSeq) {
      console.log(`    ✗ Could not extract lsiSeq`);
      couldNotVerify++;
      return;
    }

    console.log(`    lsiSeq=${lsiSeq}, fetching article content...`);

    const content = await fetchArticleContent(lsiSeq);
    if (!content) {
      console.log(`    ✗ Could not fetch article content`);
      couldNotVerify++;
      return;
    }

    // Check matchedConcepts
    const termResult = checkTerms(content, p);
    const claimResult = checkKoreanTextClaim(content, p);

    console.log(`    Terms: ${termResult.found}/${termResult.total} found, Claim phrases: ${claimResult.found}/${claimResult.total}`);

    if (termResult.total === 0) {
      // No valid Korean terms to check — garbage matchedConcepts
      console.log(`    ⚠ No valid Korean terms in matchedConcepts (likely URL fragments)`);
      couldNotVerify++;
      return;
    }

    const ratio = termResult.found / termResult.total;

    if (ratio >= 0.5) {
      // Terms present — upgrade confidence
      const oldConf = p.confidence || 0;
      const newConf = Math.min(92, Math.max(75, oldConf + 15));
      p.confidence = newConf;

      // Clear SPA verification note
      if (p.verificationNotes) {
        p.verificationNotes = p.verificationNotes.filter(n =>
          !n.includes('search-query URL') &&
          !n.includes('lsInfoP.do') &&
          !n.includes('Law text unverifiable') &&
          !n.includes('iframe limitation') &&
          !n.includes('content rendering limited') &&
          !n.includes('limited term verification')
        );
        p.verificationNotes.push(
          `[2026-06-30] Content verified: ${termResult.found}/${termResult.total} Korean matchedConcepts terms confirmed in law text via lsInfoP.do?lsiSeq=${lsiSeq}`
        );
      } else {
        p.verificationNotes = [
          `[2026-06-30] Content verified: ${termResult.found}/${termResult.total} Korean matchedConcepts terms confirmed in law text via lsInfoP.do?lsiSeq=${lsiSeq}`
        ];
      }

      p.verdict = 'PASS';
      console.log(`    ✓ UPGRADED: confidence ${oldConf} → ${newConf}`);
      upgraded++;
    } else if (ratio > 0) {
      // Partial match — small bump
      const oldConf = p.confidence || 0;
      const newConf = Math.min(75, oldConf + 5);
      p.confidence = newConf;

      if (p.verificationNotes) {
        p.verificationNotes = p.verificationNotes.filter(n =>
          !n.includes('search-query URL') &&
          !n.includes('lsInfoP.do') &&
          !n.includes('Law text unverifiable') &&
          !n.includes('iframe limitation') &&
          !n.includes('content rendering limited') &&
          !n.includes('limited term verification')
        );
        p.verificationNotes.push(
          `[2026-06-30] Partial content verification: ${termResult.found}/${termResult.total} Korean matchedConcepts terms confirmed via lsInfoP.do?lsiSeq=${lsiSeq}. Missing: ${termResult.details.filter(d => !d.found).map(d => d.term).join(', ')}`
        );
      }

      console.log(`    ~ Partial: confidence ${oldConf} → ${newConf}`);
      upgraded++;
    } else {
      // No terms found
      if (p.verificationNotes) {
        p.verificationNotes = p.verificationNotes.filter(n =>
          !n.includes('search-query URL') &&
          !n.includes('lsInfoP.do') &&
          !n.includes('Law text unverifiable') &&
          !n.includes('iframe limitation') &&
          !n.includes('content rendering limited') &&
          !n.includes('limited term verification')
        );
        p.verificationNotes.push(
          `[2026-06-30] Content verification attempted: 0/${termResult.total} Korean matchedConcepts terms found in law text via lsInfoP.do?lsiSeq=${lsiSeq}. Terms may be paraphrased or from a different document.`
        );
      }
      console.log(`    ✗ No terms found in content`);
      couldNotVerify++;
    }
  }));

  // Delay between batches
  if (i + CONCURRENCY < targets.length) {
    await new Promise(r => setTimeout(r, DELAY_MS));
  }

  const done = Math.min(i + CONCURRENCY, targets.length);
  console.log(`  [${done}/${targets.length}] batch ${batchNum} complete\n`);
}

// Write back
writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

console.log(`\n=== RESULTS ===`);
console.log(`Upgraded: ${upgraded}`);
console.log(`Could not verify: ${couldNotVerify}`);
console.log(`Skipped (no law name): ${skipped}`);
console.log(`Total processed: ${targets.length}`);
