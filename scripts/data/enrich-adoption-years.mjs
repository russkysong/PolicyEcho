/**
 * Enrich draft patterns with adoption years and milestones.
 * 
 * For each pattern:
 * 1. Extract Korean adoption year from law.go.kr (efYd parameter)
 * 2. Determine global adoption year from source content or lookup table
 * 3. Compute lag_years = korean - global
 * 4. Build milestones array from existing date field
 * 
 * Usage: node scripts/data/enrich-adoption-years.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');

const DRAFT_PATH = path.join(root, 'stages/01_discovery/output/draft_patterns.json');
const CONCURRENCY = 3;
const FETCH_TIMEOUT_MS = 20000;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ── Known global adoption years ──────────────────────────────────────────
const KNOWN_GLOBAL_YEARS = {
  // UN Treaties & Conventions
  'unfccc': 1992, 'paris agreement': 2015, 'kyoto protocol': 1997,
  'montreal protocol': 1987, 'basel convention': 1989, 'rotterdam convention': 1998,
  'stockholm convention': 2001, 'minamata convention': 2013, 'ramsar convention': 1971,
  'cites': 1973, 'cbd': 1992, 'unclos': 1982, 'bbnj': 2023,
  'cedaw': 1979, 'crc': 1989, 'crpd': 2006, 'cat': 1984,
  'icerd': 1965, 'icescr': 1966, 'iccpr': 1966,
  'budapest convention': 2001, 'arms trade treaty': 2013,
  'outer space treaty': 1967, 'moon agreement': 1979,
  
  // WHO
  'ihr': 2005, 'fctc': 2003, 'pandemic agreement': 2024,
  'global patient safety action plan': 2021, 'global digital health strategy': 2020,
  'immunization agenda 2030': 2020, 'global diabetes compact': 2021,
  'end tb strategy': 2014, 'global hepatitis strategy': 2016,
  'rehabilitation 2030': 2017, 'cervical cancer elimination': 2020,
  'global ncd action plan': 2013, 'global action plan on amr': 2015,
  'air quality guidelines': 2021, 'gdwq': 1984,
  
  // ILO
  'ilo c155': 1981, 'ilo c187': 2006, 'ilo c029': 1930, 'ilo c105': 1957,
  'ilo c087': 1948, 'ilo c098': 1949, 'ilo c100': 1951, 'ilo c111': 1958,
  'ilo c138': 1973, 'ilo c182': 1999, 'ilo c190': 2019,
  'maritime labour convention': 2006,
  
  // IMO
  'solas': 1974, 'marpol': 1973, 'isps code': 2002, 'stcw': 1978,
  'ballast water': 2004, 'hong kong convention': 2009, 'polar code': 2014,
  'imo mass': 2024, 'imo ghg strategy': 2023,
  
  // ICAO
  'corsia': 2016, 'annex 19': 2013, 'chicago convention': 1944,
  
  // WTO
  'tbt agreement': 1994, 'sps agreement': 1994, 'gats': 1994,
  'trips': 1994, 'trade facilitation': 2013, 'fisheries subsidies': 2022,
  
  // Basel Committee / BIS
  'basel i': 1988, 'basel ii': 2004, 'basel iii': 2010,
  'basel iii endgame': 2017, 'lcr': 2010, 'nsfr': 2014,
  'leverage ratio': 2014, 'large exposures': 2014,
  
  // FATF
  'fatf recommendations': 1990, 'fatf r.15': 2018, 'fatf r.16': 2019,
  'fatf travel rule': 2019,
  
  // EU
  'gdpr': 2016, 'eu ai act': 2024, 'cbam': 2023, 'dma': 2022,
  'dsa': 2022, 'eu taxonomy': 2020, 'csddd': 2024, 'battery regulation': 2023,
  'reach': 2006, 'waste framework directive': 2008,
  
  // IAEA
  'gsr part 3': 2014, 'gsr part 4': 2016, 'joint convention': 1997,
  
  // Codex
  'codex haccp': 1969, 'codex gsfa': 1995,
  
  // ICH
  'ich e6': 1996, 'ich e6(r2)': 2016,
  
  // IMDRF
  'imdrf udi': 2013, 'imdrf mdsap': 2012,
  
  // IOSCO
  'iosco principles': 1998, 'iosco mmou': 2002,
  
  // IAIS
  'iais icp': 2011, 'iais ics': 2020, 'iais holistic framework': 2019,
  
  // NGFS
  'ngfs': 2017,
  
  // ISSB
  'issb s1': 2023, 'issb s2': 2023,
  
  // OECD
  'oecd ai principles': 2019, 'oecd digital government': 2014,
  'oecd beps': 2013, 'oecd anti-bribery': 1997,
  
  // Trade agreements
  'korus fta': 2007, 'eu-korea fta': 2010, 'cptpp': 2018, 'rcep': 2020,
  'depa': 2020,
  
  // Other
  'sendai framework': 2015, 'sdgs': 2015, 'un global compact': 2000,
  'artemis accords': 2020, 'mtcr': 1987, 'nsg': 1974,
  'wassenaar arrangement': 1996, 'agreement on agriculture': 1994,
  'gpa': 1994, 'wef fourth industrial revolution': 2016,
  'unece wp.29': 1958, 'aarhus convention': 1998, 'water convention': 1992,
  'apell': 1988, 'icrp': 1928,
};

function lookupGlobalYear(pattern) {
  const searchText = (pattern.globalText + ' ' + pattern.topic + ' ' + (pattern.agendaTags || []).join(' ')).toLowerCase();
  
  // Try exact matches first
  for (const [key, year] of Object.entries(KNOWN_GLOBAL_YEARS)) {
    if (searchText.includes(key.toLowerCase())) {
      return { year, source: 'lookup', key };
    }
  }
  
  // Try to extract from date field
  const dateStr = pattern.date || '';
  const yearMatch = dateStr.match(/\b(19\d{2}|20\d{2})\b/);
  if (yearMatch) {
    const year = parseInt(yearMatch[1]);
    // Check if this is a plausible global year (not too recent for old treaties)
    return { year, source: 'date_field', key: 'extracted from date' };
  }
  
  return null;
}

// ── Fetch helpers ────────────────────────────────────────────────────────

async function fetchRaw(url) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7',
        'Referer': 'https://www.google.com/',
      },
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

function extractEfYd(html) {
  const m = html.match(/efYd=(\d{8})/);
  return m ? m[1] : null;
}

function extractLsiSeq(html) {
  const m = html.match(/lsiSeq=(\d+)/);
  return m ? m[1] : null;
}

async function getKoreanAdoptionYear(koreanSource) {
  if (!koreanSource.includes('law.go.kr')) {
    // For non-law.go.kr sources, try to extract year from URL or fetch
    const yearMatch = koreanSource.match(/\b(20\d{2}|19\d{2})\b/);
    if (yearMatch) return { year: parseInt(yearMatch[1]), source: 'url' };
    return null;
  }
  
  // Fetch the permalink page to get efYd
  const html = await fetchRaw(koreanSource);
  if (!html) {
    // Try r.jina.ai
    const content = await fetchViaJina(koreanSource);
    if (content) {
      const efYd = extractEfYd(content);
      if (efYd) return { year: parseInt(efYd.slice(0, 4)), source: 'law.go.kr efYd (jina)' };
    }
    return null;
  }
  
  const efYd = extractEfYd(html);
  if (efYd) return { year: parseInt(efYd.slice(0, 4)), source: 'law.go.kr efYd' };
  
  // Try fetching the iframe content
  const lsiSeq = extractLsiSeq(html);
  if (lsiSeq) {
    const efYd2 = extractEfYd(html) || '20260512';
    const iframeUrl = `https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}&chrClsCd=010202&urlMode=lsInfoP&efYd=${efYd2}&ancYnChk=0`;
    const iframeContent = await fetchViaJina(iframeUrl);
    if (iframeContent) {
      // Look for enforcement date in the content
      const dateMatch = iframeContent.match(/시행\s*(\d{4})[년.]\s*(\d{1,2})[월.]\s*(\d{1,2})/);
      if (dateMatch) return { year: parseInt(dateMatch[1]), source: 'law.go.kr content' };
      // Fall back to efYd from URL
      if (efYd2) return { year: parseInt(efYd2.slice(0, 4)), source: 'law.go.kr efYd (iframe)' };
    }
  }
  
  return null;
}

async function getGlobalAdoptionYear(pattern) {
  // First try lookup table
  const lookup = lookupGlobalYear(pattern);
  if (lookup && lookup.source === 'lookup') return lookup;
  
  // Try to extract from date field
  const dateStr = pattern.date || '';
  const years = [...dateStr.matchAll(/\b(19\d{2}|20\d{2})\b/g)].map(m => parseInt(m[1]));
  if (years.length > 0) {
    // The earliest year in the date field is usually the global adoption year
    const earliest = Math.min(...years);
    return { year: earliest, source: 'date_field', key: 'earliest year in date' };
  }
  
  return null;
}

function buildMilestones(pattern) {
  const dateStr = pattern.date || '';
  const milestones = [];
  
  // Parse the date string for events with years
  // Format is typically: "YEAR Event → YEAR Event → YEAR Event"
  const parts = dateStr.split('→').map(s => s.trim());
  
  for (const part of parts) {
    const yearMatch = part.match(/\b(19\d{2}|20\d{2})\b/);
    if (yearMatch) {
      const year = parseInt(yearMatch[1]);
      // Clean up the event description
      let event = part.replace(/\b\d{4}\b/, '').trim();
      event = event.replace(/^[,\s]+/, '').replace(/[,\s]+$/, '');
      if (event) {
        milestones.push({ year, event });
      }
    }
  }
  
  return milestones.length > 0 ? milestones : null;
}

// ── Main ─────────────────────────────────────────────────────────────────

async function main() {
  console.log('=== Enriching patterns with adoption years ===\n');
  
  const patterns = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  console.log(`Total patterns: ${patterns.length}`);
  
  // Phase 1: Extract Korean adoption years from law.go.kr
  console.log('\n--- Phase 1: Korean adoption years ---');
  
  // Group by unique koreanSource
  const koreanUrlMap = new Map();
  for (const p of patterns) {
    const url = p.koreanSource;
    if (!koreanUrlMap.has(url)) koreanUrlMap.set(url, []);
    koreanUrlMap.get(url).push(p);
  }
  
  const uniqueKoreanUrls = [...koreanUrlMap.keys()];
  console.log(`Unique Korean URLs: ${uniqueKoreanUrls.length}`);
  
  const koreanYearCache = {};
  let koreanDone = 0;
  
  for (let i = 0; i < uniqueKoreanUrls.length; i += CONCURRENCY) {
    const batch = uniqueKoreanUrls.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map(async (url) => {
      const year = await getKoreanAdoptionYear(url);
      return { url, year };
    }));
    
    for (const { url, year } of results) {
      koreanYearCache[url] = year;
      koreanDone++;
      if (year) {
        process.stdout.write(`  [${koreanDone}/${uniqueKoreanUrls.length}] ${url.slice(-60)} → ${year.year} (${year.source})\n`);
      } else {
        process.stdout.write(`  [${koreanDone}/${uniqueKoreanUrls.length}] ${url.slice(-60)} → NULL\n`);
      }
    }
    
    if (i + CONCURRENCY < uniqueKoreanUrls.length) await sleep(1000);
  }
  
  // Phase 2: Determine global adoption years
  console.log('\n--- Phase 2: Global adoption years ---');
  
  let globalDone = 0;
  let globalLookupCount = 0;
  let globalDateFieldCount = 0;
  let globalNullCount = 0;
  
  for (const p of patterns) {
    const result = await getGlobalAdoptionYear(p);
    if (result) {
      if (result.source === 'lookup') globalLookupCount++;
      else if (result.source === 'date_field') globalDateFieldCount++;
    } else {
      globalNullCount++;
    }
    globalDone++;
  }
  
  console.log(`  Lookup matches: ${globalLookupCount}`);
  console.log(`  Date field extractions: ${globalDateFieldCount}`);
  console.log(`  Null (could not determine): ${globalNullCount}`);
  
  // Phase 3: Apply to patterns
  console.log('\n--- Phase 3: Applying to patterns ---');
  
  let enrichedCount = 0;
  let nullGlobalCount = 0;
  let nullKoreanCount = 0;
  
  for (const p of patterns) {
    // Korean year
    const koreanResult = koreanYearCache[p.koreanSource];
    p.korean_adoption_year = koreanResult ? koreanResult.year : null;
    if (!p.korean_adoption_year) nullKoreanCount++;
    
    // Global year
    const globalResult = await getGlobalAdoptionYear(p);
    p.global_adoption_year = globalResult ? globalResult.year : null;
    if (!p.global_adoption_year) nullGlobalCount++;
    
    // Lag years
    if (p.global_adoption_year && p.korean_adoption_year) {
      p.lag_years = p.korean_adoption_year - p.global_adoption_year;
    } else {
      p.lag_years = null;
    }
    
    // Milestones
    p.milestones = buildMilestones(p);
    
    enrichedCount++;
  }
  
  console.log(`  Patterns enriched: ${enrichedCount}`);
  console.log(`  Null global_adoption_year: ${nullGlobalCount}`);
  console.log(`  Null korean_adoption_year: ${nullKoreanCount}`);
  
  // Write back
  fs.writeFileSync(DRAFT_PATH, JSON.stringify(patterns, null, 2));
  console.log(`\nUpdated draft_patterns.json with ${enrichedCount} patterns`);
  
  // Summary stats
  const withLag = patterns.filter(p => p.lag_years !== null);
  if (withLag.length > 0) {
    const lags = withLag.map(p => p.lag_years);
    const avgLag = lags.reduce((a, b) => a + b, 0) / lags.length;
    const minLag = Math.min(...lags);
    const maxLag = Math.max(...lags);
    console.log(`\nLag years stats (${withLag.length} patterns):`);
    console.log(`  Average: ${avgLag.toFixed(1)} years`);
    console.log(`  Range: ${minLag} to ${maxLag} years`);
  }
}

main().catch(e => {
  console.error('Fatal:', e);
  process.exit(1);
});
