/**
 * Verification pass v2 for Round 3 patterns.
 * Fixes the law.go.kr iframe issue: fetches permalink page first to extract lsiSeq,
 * then fetches the actual law content via the iframe URL.
 * 
 * Usage: node scripts/verify/verify-round3-v2.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');

const DRAFT_PATH = path.join(root, 'stages/01_discovery/output/draft_patterns.json');
const EXPORT_PATH = path.join(root, 'data/patterns-export.json');
const REPORT_PATH = path.join(root, 'stages/01_discovery/output/verification_report_round3.md');
const REJECTED_PATH = path.join(root, 'stages/01_discovery/output/rejected_patterns.json');

const CONCURRENCY = 2;
const FETCH_TIMEOUT_MS = 30000;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchViaJina(url, acceptHeader = 'text/markdown') {
  const jinaUrl = `https://r.jina.ai/${url}`;
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(jinaUrl, {
      headers: { 'Accept': acceptHeader },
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
  // Look for lsiSeq in iframe src: lsiSeq=XXXXX
  const m = html.match(/lsiSeq=(\d+)/);
  return m ? m[1] : null;
}

function extractEfYd(html) {
  const m = html.match(/efYd=(\d+)/);
  return m ? m[1] : null;
}

async function fetchKoreanLawContent(koreanSource) {
  // Step 1: Fetch the permalink page to get lsiSeq
  const shellResult = await fetchRaw(koreanSource);
  if (shellResult.error) {
    // Try r.jina.ai as fallback for the shell page
    const jinaShell = await fetchViaJina(koreanSource);
    if (jinaShell.error) {
      return { error: `Cannot access law.go.kr: ${shellResult.error}`, content: '' };
    }
    // r.jina.ai might have rendered the iframe - check content length
    if (jinaShell.content.length > 1000) {
      return jinaShell;
    }
    // Try to extract lsiSeq from the jina content
    const lsiSeq = extractLsiSeq(jinaShell.content);
    if (lsiSeq) {
      const efYd = extractEfYd(jinaShell.content) || '20260512';
      const iframeUrl = `https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}&chrClsCd=010202&urlMode=lsInfoP&efYd=${efYd}&ancYnChk=0`;
      return await fetchViaJina(iframeUrl);
    }
    return { error: 'Could not extract lsiSeq from law.go.kr page', content: jinaShell.content };
  }
  
  const lsiSeq = extractLsiSeq(shellResult.content);
  if (!lsiSeq) {
    // Maybe the page doesn't use iframe - try r.jina.ai directly
    const jinaResult = await fetchViaJina(koreanSource);
    return jinaResult;
  }
  
  const efYd = extractEfYd(shellResult.content) || '20260512';
  const iframeUrl = `https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}&chrClsCd=010202&urlMode=lsInfoP&efYd=${efYd}&ancYnChk=0`;
  
  // Step 2: Fetch the iframe content via r.jina.ai
  return await fetchViaJina(iframeUrl);
}

function extractKeyTerms(text, maxTerms = 8) {
  const cleaned = text
    .replace(/[\[\](){}"',.!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = cleaned.split(' ');
  const stopwords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'has', 'its', 'not', 'but', 'all', 'can', 'may', 'also', 'such', 'each', 'which', 'their', 'have', 'been', 'were', 'they', 'will', 'would', 'shall', 'should']);
  const significant = words.filter(w => w.length >= 3 && !stopwords.has(w.toLowerCase()));
  return [...new Set(significant)].slice(0, maxTerms);
}

function fuzzyMatch(term, content) {
  if (!term || !content) return false;
  const lowerContent = content.toLowerCase();
  const lowerTerm = term.toLowerCase();
  
  // Direct match
  if (lowerContent.includes(lowerTerm)) return true;
  
  // Try matching significant substrings (4+ chars)
  const subTerms = lowerTerm.split(/\s+/).filter(t => t.length >= 4);
  if (subTerms.length === 0) return false;
  
  const matched = subTerms.filter(t => lowerContent.includes(t));
  return matched.length / subTerms.length >= 0.6;
}

function checkContentSupport(patternText, sourceContent) {
  if (!sourceContent || sourceContent.length < 50) return { supported: false, reason: 'Source content too short or empty' };
  
  const keyTerms = extractKeyTerms(patternText);
  if (keyTerms.length === 0) return { supported: false, reason: 'No extractable key terms from pattern text' };
  
  const lowerContent = sourceContent.toLowerCase();
  const matched = keyTerms.filter(t => lowerContent.includes(t.toLowerCase()));
  const ratio = matched.length / keyTerms.length;
  
  if (ratio >= 0.5) return { supported: true, matchedTerms: matched, ratio };
  if (ratio >= 0.25) return { supported: 'partial', matchedTerms: matched, ratio, reason: `Only ${matched.length}/${keyTerms.length} key terms found` };
  return { supported: false, matchedTerms: matched, ratio, reason: `Only ${matched.length}/${keyTerms.length} key terms found` };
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

  // Check ID uniqueness
  if (existingIds.has(pattern.id)) {
    result.verdict = 'FAIL';
    result.reason = `ID collision: ${pattern.id} already exists in patterns-export.json`;
    return result;
  }

  // Fetch global source
  console.log(`  [${pattern.id}] Fetching global...`);
  const globalResult = await fetchViaJina(pattern.globalSource);
  result.globalFetch = globalResult.error ? `ERROR: ${globalResult.error}` : `OK (${globalResult.content.length} chars)`;

  // Fetch Korean source (with iframe handling for law.go.kr)
  console.log(`  [${pattern.id}] Fetching Korean...`);
  let koreanResult;
  if (pattern.koreanSource.includes('law.go.kr')) {
    koreanResult = await fetchKoreanLawContent(pattern.koreanSource);
  } else {
    koreanResult = await fetchViaJina(pattern.koreanSource);
  }
  result.koreanFetch = koreanResult.error ? `ERROR: ${koreanResult.error}` : `OK (${koreanResult.content.length} chars)`;

  // Check for errors
  if (globalResult.error && koreanResult.error) {
    result.verdict = 'FAIL';
    result.reason = `Both sources failed: global=${globalResult.error}, korean=${koreanResult.error}`;
    return result;
  }

  if (globalResult.error) {
    result.verdict = 'REVIEW';
    result.reason = `Global source failed: ${globalResult.error}`;
  }

  if (koreanResult.error) {
    if (result.verdict === 'REVIEW') {
      result.verdict = 'FAIL';
      result.reason += `; Korean source also failed: ${koreanResult.error}`;
    } else {
      result.verdict = 'REVIEW';
      result.reason = `Korean source failed: ${koreanResult.error}`;
    }
  }

  // Check content support
  if (!globalResult.error) {
    result.globalSupport = checkContentSupport(pattern.globalText, globalResult.content);
  }
  if (!koreanResult.error) {
    result.koreanSupport = checkContentSupport(pattern.koreanText, koreanResult.content);
  }

  // Check matchedConcepts
  if (pattern.matchedConcepts && Array.isArray(pattern.matchedConcepts)) {
    for (const pair of pattern.matchedConcepts) {
      const globalMatch = !globalResult.error && pair.global 
        ? fuzzyMatch(pair.global, globalResult.content) 
        : null;
      const koreanMatch = !koreanResult.error && pair.korean 
        ? fuzzyMatch(pair.korean, koreanResult.content) 
        : null;
      result.conceptChecks.push({
        global: pair.global,
        korean: pair.korean,
        globalMatch,
        koreanMatch,
      });
    }
  }

  // Determine verdict if not already set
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
    } else if ((globalOk || globalPartial) && (koreanOk || koreanPartial) && conceptPartial) {
      result.verdict = 'REVIEW';
      const reasons = [];
      if (!globalOk) reasons.push(`global support: ${result.globalSupport?.reason || 'partial'}`);
      if (!koreanOk) reasons.push(`korean support: ${result.koreanSupport?.reason || 'partial'}`);
      if (!conceptOk) reasons.push('some concept pairs not fully matched');
      result.reason = (result.reason ? result.reason + '; ' : '') + reasons.join('; ');
    } else if (globalOk && koreanOk) {
      // Both sources OK but concepts weak
      result.verdict = 'REVIEW';
      result.reason = 'Sources accessible and content supported, but concept pairs not fully verifiable';
    } else if ((globalOk || globalPartial) && (koreanOk || koreanPartial)) {
      result.verdict = 'REVIEW';
      const reasons = [];
      if (!globalOk) reasons.push(`global support: ${result.globalSupport?.reason || 'partial'}`);
      if (!koreanOk) reasons.push(`korean support: ${result.koreanSupport?.reason || 'partial'}`);
      result.reason = (result.reason ? result.reason + '; ' : '') + reasons.join('; ');
    } else {
      result.verdict = 'FAIL';
      const reasons = [];
      if (!globalOk && !globalPartial) reasons.push(`global content doesn't support claim`);
      if (!koreanOk && !koreanPartial) reasons.push(`korean content doesn't support claim`);
      if (!conceptPartial) reasons.push('no concept pairs matched');
      result.reason = (result.reason ? result.reason + '; ' : '') + reasons.join('; ');
    }
  }

  return result;
}

async function main() {
  console.log('=== PolicyEcho Round 3 Verification Pass v2 ===');
  console.log('(Fixed: law.go.kr iframe handling)\n');
  
  const draftPatterns = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  const existingPatterns = JSON.parse(fs.readFileSync(EXPORT_PATH, 'utf8'));
  const existingIds = new Set(existingPatterns.map(p => p.id));
  
  // Round 3 patterns are the last 40 (indices 315-354)
  const round3Patterns = draftPatterns.slice(315, 355);
  console.log(`Loaded ${round3Patterns.length} Round 3 patterns for verification\n`);
  
  let rejectedPatterns = [];
  if (fs.existsSync(REJECTED_PATH)) {
    try {
      rejectedPatterns = JSON.parse(fs.readFileSync(REJECTED_PATH, 'utf8'));
    } catch { rejectedPatterns = []; }
  }
  
  const results = [];
  const newRejected = [];
  
  for (let i = 0; i < round3Patterns.length; i += CONCURRENCY) {
    const batch = round3Patterns.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(
      batch.map(p => verifyPattern(p, existingIds))
    );
    
    for (const r of batchResults) {
      results.push(r);
      const icon = r.verdict === 'PASS' ? '✅' : r.verdict === 'REVIEW' ? '⚠️' : '❌';
      console.log(`${icon} [${r.id}] ${r.verdict}: ${r.reason || 'OK'}`);
      
      if (r.verdict === 'FAIL') {
        const pattern = round3Patterns.find(p => p.id === r.id);
        if (pattern) {
          newRejected.push({ ...pattern, rejectReason: r.reason });
        }
      }
    }
    
    if (i + CONCURRENCY < round3Patterns.length) {
      await sleep(2000);
    }
  }
  
  const passCount = results.filter(r => r.verdict === 'PASS').length;
  const reviewCount = results.filter(r => r.verdict === 'REVIEW').length;
  const failCount = results.filter(r => r.verdict === 'FAIL').length;
  
  console.log(`\n=== Summary ===`);
  console.log(`PASS: ${passCount}, REVIEW: ${reviewCount}, FAIL: ${failCount}`);
  
  // Update draft_patterns.json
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
  
  // Remove FAIL patterns
  const failIds = new Set(results.filter(r => r.verdict === 'FAIL').map(r => r.id));
  const cleanedDraft = draftPatterns.filter(p => !failIds.has(p.id));
  
  fs.writeFileSync(DRAFT_PATH, JSON.stringify(cleanedDraft, null, 2));
  console.log(`\nUpdated draft_patterns.json: ${cleanedDraft.length} patterns (removed ${failIds.size} FAIL)`);
  
  // Update rejected
  if (newRejected.length > 0) {
    const allRejected = [...rejectedPatterns, ...newRejected];
    fs.writeFileSync(REJECTED_PATH, JSON.stringify(allRejected, null, 2));
    console.log(`Updated rejected_patterns.json: ${allRejected.length} total rejected`);
  }
  
  // Generate report
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
  let report = `# Round 3 Verification Report (v2 — iframe fix)\n`;
  report += `Generated: ${now}\n`;
  report += `Patterns verified: ${results.length}\n\n`;
  
  report += `## Summary\n\n`;
  report += `| Verdict | Count |\n`;
  report += `|---------|-------|\n`;
  report += `| PASS | ${passCount} |\n`;
  report += `| REVIEW | ${reviewCount} |\n`;
  report += `| FAIL | ${failCount} |\n\n`;
  
  report += `## Methodology Note\n`;
  report += `Korean law.go.kr sources were fetched using a two-step process: (1) fetch the permalink page to extract lsiSeq, (2) fetch the iframe content page via r.jina.ai. This gives access to the full law text, not just the landing page.\n\n`;
  
  report += `## Detailed Results\n\n`;
  
  for (const r of results) {
    report += `### ${r.verdict === 'PASS' ? '✅' : r.verdict === 'REVIEW' ? '⚠️' : '❌'} ${r.id} — ${r.verdict}\n\n`;
    report += `- **Global Source**: ${r.globalSource}\n`;
    report += `- **Global Fetch**: ${r.globalFetch}\n`;
    report += `- **Korean Source**: ${r.koreanSource}\n`;
    report += `- **Korean Fetch**: ${r.koreanFetch}\n`;
    if (r.reason) report += `- **Reason**: ${r.reason}\n`;
    
    if (r.globalSupport) {
      report += `- **Global Content Support**: ${r.globalSupport.supported} (${r.globalSupport.matchedTerms?.length || 0} terms: ${(r.globalSupport.matchedTerms || []).join(', ')})\n`;
    }
    if (r.koreanSupport) {
      report += `- **Korean Content Support**: ${r.koreanSupport.supported} (${r.koreanSupport.matchedTerms?.length || 0} terms: ${(r.koreanSupport.matchedTerms || []).join(', ')})\n`;
    }
    
    if (r.conceptChecks.length > 0) {
      report += `- **Concept Pairs**:\n`;
      for (const c of r.conceptChecks) {
        const gIcon = c.globalMatch === true ? '✅' : c.globalMatch === false ? '❌' : '⬜';
        const kIcon = c.koreanMatch === true ? '✅' : c.koreanMatch === false ? '❌' : '⬜';
        report += `  - ${gIcon} "${c.global}" ↔ ${kIcon} "${c.korean}"\n`;
      }
    }
    report += `\n`;
  }
  
  fs.writeFileSync(REPORT_PATH, report);
  console.log(`\nReport written to: ${REPORT_PATH}`);
}

main().catch(e => {
  console.error('Fatal error:', e);
  process.exit(1);
});
