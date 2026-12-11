/**
 * Fix null Korean adoption years.
 * For lsiSeq-based URLs: fetch via r.jina.ai and extract enforcement date.
 * For non-law.go.kr URLs: extract from date field.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');
const DRAFT_PATH = path.join(root, 'stages/01_discovery/output/draft_patterns.json');

const CONCURRENCY = 3;
const FETCH_TIMEOUT_MS = 25000;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchViaJina(url) {
  const jinaUrl = `https://r.jina.ai/${url}`;
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(jinaUrl, {
      headers: { 'Accept': 'text/markdown' },
      signal: ctrl.signal,
    });
    if (!r.ok) return null;
    return await r.text();
  } catch (e) {
    return null;
  } finally {
    clearTimeout(id);
  }
}

function extractEnforcementYear(content) {
  // Korean enforcement date patterns
  // 시행 2025. 1. 1.  or  시행 2025년 1월 1일
  const patterns = [
    /시행\s*(\d{4})[년.\s]\s*\d{1,2}[월.\s]/,
    /부칙\s*.*?\n.*?시행.*?(\d{4})/,
    /제\d+조\(시행일\).*?(\d{4})/,
    /시행일.*?(\d{4})/,
    /공포.*?(\d{4})/,
    /제정\s*(\d{4})/,
    /개정\s*(\d{4})/,
  ];
  
  for (const pat of patterns) {
    const m = content.match(pat);
    if (m) return parseInt(m[1]);
  }
  
  // Also try to find the most recent year mentioned near "시행" or "부칙"
  const sihaengIdx = content.indexOf('시행');
  if (sihaengIdx > 0) {
    const snippet = content.slice(sihaengIdx, sihaengIdx + 200);
    const yearMatch = snippet.match(/\b(20\d{2})\b/);
    if (yearMatch) return parseInt(yearMatch[1]);
  }
  
  return null;
}

function extractYearFromDateField(dateStr) {
  const years = [...dateStr.matchAll(/\b(20\d{2}|19\d{2})\b/g)].map(m => parseInt(m[1]));
  if (years.length === 0) return null;
  // The latest year is usually the Korean adoption
  return Math.max(...years);
}

async function main() {
  console.log('=== Fixing null Korean adoption years ===\n');
  
  const patterns = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  
  const nullKorean = patterns.filter(p => p.korean_adoption_year === null);
  console.log(`Patterns with null korean_adoption_year: ${nullKorean.length}`);
  
  const lsiSeqPatterns = nullKorean.filter(p => p.koreanSource.includes('lsiSeq'));
  const otherPatterns = nullKorean.filter(p => !p.koreanSource.includes('lsiSeq'));
  
  console.log(`  lsiSeq-based: ${lsiSeqPatterns.length}`);
  console.log(`  non-law.go.kr: ${otherPatterns.length}`);
  
  // Phase 1: Fix lsiSeq URLs by fetching via r.jina.ai
  console.log('\n--- Phase 1: lsiSeq URLs ---');
  
  // Group by unique URL
  const urlMap = new Map();
  for (const p of lsiSeqPatterns) {
    const url = p.koreanSource;
    if (!urlMap.has(url)) urlMap.set(url, []);
    urlMap.get(url).push(p);
  }
  
  const uniqueUrls = [...urlMap.keys()];
  console.log(`Unique lsiSeq URLs: ${uniqueUrls.length}`);
  
  const yearCache = {};
  let done = 0;
  
  for (let i = 0; i < uniqueUrls.length; i += CONCURRENCY) {
    const batch = uniqueUrls.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map(async (url) => {
      // Add efYd parameter for better results
      const fetchUrl = url.includes('efYd=') ? url : `${url}&efYd=20260512&ancYnChk=0`;
      const content = await fetchViaJina(fetchUrl);
      if (!content) return { url, year: null };
      const year = extractEnforcementYear(content);
      return { url, year };
    }));
    
    for (const { url, year } of results) {
      yearCache[url] = year;
      done++;
      if (year) {
        process.stdout.write(`  [${done}/${uniqueUrls.length}] lsiSeq=${url.match(/lsiSeq=(\d+)/)?.[1]} → ${year}\n`);
      } else {
        process.stdout.write(`  [${done}/${uniqueUrls.length}] lsiSeq=${url.match(/lsiSeq=(\d+)/)?.[1]} → NULL\n`);
      }
    }
    
    if (i + CONCURRENCY < uniqueUrls.length) await sleep(1500);
  }
  
  // Apply to patterns
  let lsiSeqFixed = 0;
  for (const p of lsiSeqPatterns) {
    const year = yearCache[p.koreanSource];
    if (year) {
      p.korean_adoption_year = year;
      lsiSeqFixed++;
    }
  }
  console.log(`  Fixed: ${lsiSeqFixed}/${lsiSeqPatterns.length}`);
  
  // Phase 2: Fix non-law.go.kr URLs from date field
  console.log('\n--- Phase 2: non-law.go.kr URLs ---');
  let otherFixed = 0;
  for (const p of otherPatterns) {
    const year = extractYearFromDateField(p.date || '');
    if (year) {
      p.korean_adoption_year = year;
      otherFixed++;
      console.log(`  [${p.id}] → ${year} (from date field)`);
    } else {
      console.log(`  [${p.id}] → NULL (no year in date field)`);
    }
  }
  console.log(`  Fixed: ${otherFixed}/${otherPatterns.length}`);
  
  // Recompute lag_years
  let lagFixed = 0;
  for (const p of patterns) {
    if (p.global_adoption_year && p.korean_adoption_year) {
      p.lag_years = p.korean_adoption_year - p.global_adoption_year;
      lagFixed++;
    }
  }
  
  // Write back
  fs.writeFileSync(DRAFT_PATH, JSON.stringify(patterns, null, 2));
  
  // Final stats
  const stillNull = patterns.filter(p => p.korean_adoption_year === null).length;
  const withLag = patterns.filter(p => p.lag_years !== null);
  const lags = withLag.map(p => p.lag_years);
  const avgLag = lags.reduce((a, b) => a + b, 0) / lags.length;
  
  console.log(`\n=== Final Stats ===`);
  console.log(`Total patterns: ${patterns.length}`);
  console.log(`Still null korean_adoption_year: ${stillNull}`);
  console.log(`Patterns with lag_years: ${withLag.length}`);
  console.log(`Average lag: ${avgLag.toFixed(1)} years`);
  console.log(`Range: ${Math.min(...lags)} to ${Math.max(...lags)} years`);
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
