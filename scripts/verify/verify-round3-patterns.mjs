/**
 * Verification pass for Round 3 patterns (indices 315-354 in draft_patterns.json).
 * 
 * For each pattern:
 * 1. Fetch globalSource via r.jina.ai (handles 403s)
 * 2. Fetch koreanSource via r.jina.ai
 * 3. Check if content supports globalText/koreanText claims
 * 4. Verify matchedConcepts pairs
 * 5. Output PASS / REVIEW / FAIL
 * 
 * Usage: node scripts/verify/verify-round3-patterns.mjs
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

function extractKeyTerms(text, maxTerms = 8) {
  // Extract meaningful terms from text for fuzzy matching
  const cleaned = text
    .replace(/[\[\](){}"',.!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = cleaned.split(' ');
  // Get significant words (3+ chars, not common stopwords)
  const stopwords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'has', 'its', 'not', 'but', 'all', 'can', 'may', 'also', 'such', 'each', 'which', 'their', 'have', 'been', 'were', 'they', 'will', 'would', 'shall', 'should']);
  const significant = words.filter(w => w.length >= 3 && !stopwords.has(w.toLowerCase()));
  // Return unique terms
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
  
  // At least 60% of subterms must match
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

  // Fetch both sources
  console.log(`  [${pattern.id}] Fetching sources...`);
  const [globalResult, koreanResult] = await Promise.all([
    fetchViaJina(pattern.globalSource),
    fetchViaJina(pattern.koreanSource),
  ]);

  result.globalFetch = globalResult.error ? `ERROR: ${globalResult.error}` : `OK (${globalResult.content.length} chars)`;
  result.koreanFetch = koreanResult.error ? `ERROR: ${koreanResult.error}` : `OK (${koreanResult.content.length} chars)`;

  if (globalResult.error && koreanResult.error) {
    result.verdict = 'FAIL';
    result.reason = `Both sources failed: global=${globalResult.error}, korean=${koreanResult.error}`;
    return result;
  }

  if (globalResult.error) {
    result.verdict = 'REVIEW';
    result.reason = `Global source failed: ${globalResult.error}`;
    // Still try to verify Korean side
  }

  if (koreanResult.error) {
    result.verdict = 'REVIEW';
    result.reason = `Korean source failed: ${koreanResult.error}`;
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

  // Determine verdict
  if (result.verdict !== 'PENDING') {
    // Already set to REVIEW or FAIL
  } else {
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
  console.log('=== PolicyEcho Round 3 Verification Pass ===\n');
  
  // Load data
  const draftPatterns = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  const existingPatterns = JSON.parse(fs.readFileSync(EXPORT_PATH, 'utf8'));
  const existingIds = new Set(existingPatterns.map(p => p.id));
  
  // Round 3 patterns are the last 40 (indices 315-354)
  const round3Patterns = draftPatterns.slice(315, 355);
  console.log(`Loaded ${round3Patterns.length} Round 3 patterns for verification\n`);
  
  // Also load existing rejected patterns
  let rejectedPatterns = [];
  if (fs.existsSync(REJECTED_PATH)) {
    try {
      rejectedPatterns = JSON.parse(fs.readFileSync(REJECTED_PATH, 'utf8'));
    } catch { rejectedPatterns = []; }
  }
  
  const results = [];
  const newRejected = [];
  
  // Process with concurrency limit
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
        // Find the pattern in draft
        const pattern = round3Patterns.find(p => p.id === r.id);
        if (pattern) {
          newRejected.push({ ...pattern, rejectReason: r.reason });
        }
      }
    }
    
    // Small delay between batches to avoid rate limiting
    if (i + CONCURRENCY < round3Patterns.length) {
      await sleep(2000);
    }
  }
  
  // Counts
  const passCount = results.filter(r => r.verdict === 'PASS').length;
  const reviewCount = results.filter(r => r.verdict === 'REVIEW').length;
  const failCount = results.filter(r => r.verdict === 'FAIL').length;
  
  console.log(`\n=== Summary ===`);
  console.log(`PASS: ${passCount}, REVIEW: ${reviewCount}, FAIL: ${failCount}`);
  
  // Update draft_patterns.json with verification status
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
  
  // Remove FAIL patterns from draft
  const failIds = new Set(results.filter(r => r.verdict === 'FAIL').map(r => r.id));
  const cleanedDraft = draftPatterns.filter(p => !failIds.has(p.id));
  
  fs.writeFileSync(DRAFT_PATH, JSON.stringify(cleanedDraft, null, 2));
  console.log(`\nUpdated draft_patterns.json: ${cleanedDraft.length} patterns (removed ${failIds.size} FAIL)`);
  
  // Append to rejected_patterns.json
  if (newRejected.length > 0) {
    const allRejected = [...rejectedPatterns, ...newRejected];
    fs.writeFileSync(REJECTED_PATH, JSON.stringify(allRejected, null, 2));
    console.log(`Updated rejected_patterns.json: ${allRejected.length} total rejected`);
  }
  
  // Generate report
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
  let report = `# Round 3 Verification Report\n`;
  report += `Generated: ${now}\n`;
  report += `Patterns verified: ${results.length}\n\n`;
  
  report += `## Summary\n\n`;
  report += `| Verdict | Count |\n`;
  report += `|---------|-------|\n`;
  report += `| PASS | ${passCount} |\n`;
  report += `| REVIEW | ${reviewCount} |\n`;
  report += `| FAIL | ${failCount} |\n\n`;
  
  report += `## Detailed Results\n\n`;
  
  for (const r of results) {
    report += `### ${r.verdict === 'PASS' ? '✅' : r.verdict === 'REVIEW' ? '⚠️' : '❌'} ${r.id} — ${r.verdict}\n\n`;
    report += `- **Global Source**: ${r.globalSource}\n`;
    report += `- **Global Fetch**: ${r.globalFetch}\n`;
    report += `- **Korean Source**: ${r.koreanSource}\n`;
    report += `- **Korean Fetch**: ${r.koreanFetch}\n`;
    if (r.reason) report += `- **Reason**: ${r.reason}\n`;
    
    if (r.globalSupport) {
      report += `- **Global Content Support**: ${r.globalSupport.supported} (${r.globalSupport.matchedTerms?.length || 0} terms matched: ${(r.globalSupport.matchedTerms || []).join(', ')})\n`;
    }
    if (r.koreanSupport) {
      report += `- **Korean Content Support**: ${r.koreanSupport.supported} (${r.koreanSupport.matchedTerms?.length || 0} terms matched: ${(r.koreanSupport.matchedTerms || []).join(', ')})\n`;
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
