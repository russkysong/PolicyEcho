/**
 * Generic batch verification script for draft patterns.
 * Usage: node scripts/verify/verify-batch.mjs [startIndex] [endIndex]
 * 
 * If no indices given, verifies all unverified patterns.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');

const DRAFT_PATH = path.join(root, 'stages/01_discovery/output/draft_patterns.json');
const EXPORT_PATH = path.join(root, 'data/patterns-export.json');
const REJECTED_PATH = path.join(root, 'stages/01_discovery/output/rejected_patterns.json');

const CONCURRENCY = 2;
const FETCH_TIMEOUT_MS = 30000;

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
    if (!r.ok) return { error: `HTTP ${r.status}`, content: '' };
    const content = await r.text();
    return { error: null, content };
  } catch (e) {
    return { error: String(e?.cause?.message || e?.message || e), content: '' };
  } finally {
    clearTimeout(id);
  }
}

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
    if (!r.ok) return { error: `HTTP ${r.status}`, content: '' };
    const content = await r.text();
    return { error: null, content };
  } catch (e) {
    return { error: String(e?.cause?.message || e?.message || e), content: '' };
  } finally {
    clearTimeout(id);
  }
}

function extractLsiSeq(html) {
  const m = html.match(/lsiSeq=(\d+)/);
  return m ? m[1] : null;
}

function extractEfYd(html) {
  const m = html.match(/efYd=(\d+)/);
  return m ? m[1] : null;
}

async function fetchKoreanLawContent(koreanSource) {
  const shellResult = await fetchRaw(koreanSource);
  if (shellResult.error) {
    const jinaShell = await fetchViaJina(koreanSource);
    if (jinaShell.error) {
      return { error: `Cannot access law.go.kr: ${shellResult.error}`, content: '' };
    }
    if (jinaShell.content.length > 1000) {
      return jinaShell;
    }
    const lsiSeq = extractLsiSeq(jinaShell.content);
    if (lsiSeq) {
      const efYd = extractEfYd(jinaShell.content) || '20260512';
      const iframeUrl = `https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}&chrClsCd=010202&urlMode=lsInfoP&efYd=${efYd}&ancYnChk=0`;
      return await fetchViaJina(iframeUrl);
    }
    return { error: 'Could not extract lsiSeq', content: jinaShell.content };
  }
  
  const lsiSeq = extractLsiSeq(shellResult.content);
  if (!lsiSeq) {
    const jinaResult = await fetchViaJina(koreanSource);
    return jinaResult;
  }
  
  const efYd = extractEfYd(shellResult.content) || '20260512';
  const iframeUrl = `https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}&chrClsCd=010202&urlMode=lsInfoP&efYd=${efYd}&ancYnChk=0`;
  return await fetchViaJina(iframeUrl);
}

function extractKeyTerms(text, maxTerms = 8) {
  const cleaned = text.replace(/[\[\](){}"',.!?;:]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = cleaned.split(' ');
  const stopwords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'has', 'its', 'not', 'but', 'all', 'can', 'may', 'also', 'such', 'each', 'which', 'their', 'have', 'been', 'were', 'they', 'will', 'would', 'shall', 'should']);
  const significant = words.filter(w => w.length >= 3 && !stopwords.has(w.toLowerCase()));
  return [...new Set(significant)].slice(0, maxTerms);
}

function fuzzyMatch(term, content) {
  if (!term || !content) return false;
  const lowerContent = content.toLowerCase();
  const lowerTerm = term.toLowerCase();
  if (lowerContent.includes(lowerTerm)) return true;
  const subTerms = lowerTerm.split(/\s+/).filter(t => t.length >= 4);
  if (subTerms.length === 0) return false;
  const matched = subTerms.filter(t => lowerContent.includes(t));
  return matched.length / subTerms.length >= 0.6;
}

function checkContentSupport(patternText, sourceContent) {
  if (!sourceContent || sourceContent.length < 50) return { supported: false, reason: 'Source too short' };
  const keyTerms = extractKeyTerms(patternText);
  if (keyTerms.length === 0) return { supported: false, reason: 'No key terms' };
  const lowerContent = sourceContent.toLowerCase();
  const matched = keyTerms.filter(t => lowerContent.includes(t.toLowerCase()));
  const ratio = matched.length / keyTerms.length;
  if (ratio >= 0.5) return { supported: true, matchedTerms: matched, ratio };
  if (ratio >= 0.25) return { supported: 'partial', matchedTerms: matched, ratio, reason: `${matched.length}/${keyTerms.length} terms` };
  return { supported: false, matchedTerms: matched, ratio, reason: `${matched.length}/${keyTerms.length} terms` };
}

async function verifyPattern(pattern, existingIds) {
  const result = {
    id: pattern.id,
    globalSource: pattern.globalSource,
    koreanSource: pattern.koreanSource,
    globalFetch: null,
    koreanFetch: null,
    globalSupport: null,
    koreanSupport: null,
    conceptChecks: [],
    verdict: 'PENDING',
    reason: '',
  };

  if (existingIds.has(pattern.id)) {
    result.verdict = 'FAIL';
    result.reason = 'ID collision with patterns-export.json';
    return result;
  }

  const [globalResult, koreanResult] = await Promise.all([
    fetchViaJina(pattern.globalSource),
    pattern.koreanSource.includes('law.go.kr') 
      ? fetchKoreanLawContent(pattern.koreanSource)
      : fetchViaJina(pattern.koreanSource),
  ]);

  result.globalFetch = globalResult.error ? `ERROR: ${globalResult.error}` : `OK (${globalResult.content.length} chars)`;
  result.koreanFetch = koreanResult.error ? `ERROR: ${koreanResult.error}` : `OK (${koreanResult.content.length} chars)`;

  if (globalResult.error && koreanResult.error) {
    result.verdict = 'FAIL';
    result.reason = `Both sources failed`;
    return result;
  }

  if (globalResult.error) {
    result.verdict = 'REVIEW';
    result.reason = `Global source failed: ${globalResult.error}`;
  }
  if (koreanResult.error) {
    result.verdict = result.verdict === 'REVIEW' ? 'FAIL' : 'REVIEW';
    result.reason = (result.reason ? result.reason + '; ' : '') + `Korean source failed: ${koreanResult.error}`;
  }

  if (!globalResult.error) result.globalSupport = checkContentSupport(pattern.globalText, globalResult.content);
  if (!koreanResult.error) result.koreanSupport = checkContentSupport(pattern.koreanText, koreanResult.content);

  if (pattern.matchedConcepts && Array.isArray(pattern.matchedConcepts)) {
    for (const pair of pattern.matchedConcepts) {
      result.conceptChecks.push({
        global: pair.global,
        korean: pair.korean,
        globalMatch: !globalResult.error && pair.global ? fuzzyMatch(pair.global, globalResult.content) : null,
        koreanMatch: !koreanResult.error && pair.korean ? fuzzyMatch(pair.korean, koreanResult.content) : null,
      });
    }
  }

  if (result.verdict === 'PENDING') {
    const globalOk = result.globalSupport?.supported === true;
    const koreanOk = result.koreanSupport?.supported === true;
    const globalPartial = result.globalSupport?.supported === 'partial';
    const koreanPartial = result.koreanSupport?.supported === 'partial';
    const conceptPairs = result.conceptChecks;
    const conceptOk = conceptPairs.length > 0 && conceptPairs.every(c => c.globalMatch !== false && c.koreanMatch !== false);
    const conceptPartial = conceptPairs.length > 0 && conceptPairs.some(c => c.globalMatch || c.koreanMatch);

    if (globalOk && koreanOk && conceptOk) {
      result.verdict = 'PASS';
    } else if ((globalOk || globalPartial) && (koreanOk || koreanPartial)) {
      result.verdict = 'REVIEW';
      const reasons = [];
      if (!globalOk) reasons.push(`global: ${result.globalSupport?.reason || 'partial'}`);
      if (!koreanOk) reasons.push(`korean: ${result.koreanSupport?.reason || 'partial'}`);
      if (!conceptOk && conceptPartial) reasons.push('concepts partial');
      result.reason = (result.reason ? result.reason + '; ' : '') + reasons.join('; ');
    } else {
      result.verdict = 'FAIL';
      const reasons = [];
      if (!globalOk && !globalPartial) reasons.push('global no support');
      if (!koreanOk && !koreanPartial) reasons.push('korean no support');
      if (!conceptPartial) reasons.push('no concept matches');
      result.reason = (result.reason ? result.reason + '; ' : '') + reasons.join('; ');
    }
  }

  return result;
}

async function main() {
  const args = process.argv.slice(2);
  const startIdx = args[0] ? parseInt(args[0]) : null;
  const endIdx = args[1] ? parseInt(args[1]) : null;

  const draftPatterns = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  const existingPatterns = JSON.parse(fs.readFileSync(EXPORT_PATH, 'utf8'));
  const existingIds = new Set(existingPatterns.map(p => p.id));

  let patternsToVerify;
  if (startIdx !== null && endIdx !== null) {
    patternsToVerify = draftPatterns.slice(startIdx, endIdx);
    console.log(`Verifying indices ${startIdx}-${endIdx-1}: ${patternsToVerify.length} patterns`);
  } else {
    patternsToVerify = draftPatterns.filter(p => !p.sourceVerified);
    console.log(`Verifying all ${patternsToVerify.length} unverified patterns`);
  }

  let rejectedPatterns = [];
  if (fs.existsSync(REJECTED_PATH)) {
    try { rejectedPatterns = JSON.parse(fs.readFileSync(REJECTED_PATH, 'utf8')); } catch {}
  }

  const results = [];
  const newRejected = [];

  for (let i = 0; i < patternsToVerify.length; i += CONCURRENCY) {
    const batch = patternsToVerify.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(batch.map(p => verifyPattern(p, existingIds)));
    
    for (const r of batchResults) {
      results.push(r);
      const icon = r.verdict === 'PASS' ? '✅' : r.verdict === 'REVIEW' ? '⚠️' : '❌';
      console.log(`${icon} [${r.id}] ${r.verdict}: ${r.reason || 'OK'}`);
      if (r.verdict === 'FAIL') {
        const pattern = patternsToVerify.find(p => p.id === r.id);
        if (pattern) newRejected.push({ ...pattern, rejectReason: r.reason });
      }
    }
    
    if (i + CONCURRENCY < patternsToVerify.length) await sleep(2000);
  }

  const passCount = results.filter(r => r.verdict === 'PASS').length;
  const reviewCount = results.filter(r => r.verdict === 'REVIEW').length;
  const failCount = results.filter(r => r.verdict === 'FAIL').length;
  console.log(`\nPASS: ${passCount}, REVIEW: ${reviewCount}, FAIL: ${failCount}`);

  // Update draft
  for (const r of results) {
    const idx = draftPatterns.findIndex(p => p.id === r.id);
    if (idx >= 0) {
      draftPatterns[idx].sourceVerified = r.verdict === 'PASS';
      draftPatterns[idx].verificationVerdict = r.verdict;
      if (r.verdict === 'REVIEW') {
        draftPatterns[idx].confidence = Math.min(draftPatterns[idx].confidence || 75, 65);
      }
    }
  }

  const failIds = new Set(results.filter(r => r.verdict === 'FAIL').map(r => r.id));
  const cleanedDraft = draftPatterns.filter(p => !failIds.has(p.id));
  fs.writeFileSync(DRAFT_PATH, JSON.stringify(cleanedDraft, null, 2));
  console.log(`Draft: ${cleanedDraft.length} patterns (removed ${failIds.size} FAIL)`);

  if (newRejected.length > 0) {
    const allRejected = [...rejectedPatterns, ...newRejected];
    fs.writeFileSync(REJECTED_PATH, JSON.stringify(allRejected, null, 2));
    console.log(`Rejected: ${allRejected.length} total`);
  }
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
