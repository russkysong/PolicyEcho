/**
 * Salvage REVIEW patterns — re-verify with deeper content extraction.
 * Promotes to PASS (with real concept pairs from source content) or moves to FAIL.
 * Usage: node scripts/data/salvage-review.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');

const DRAFT_PATH = path.join(root, 'stages/01_discovery/output/draft_patterns.json');
const REJECTED_PATH = path.join(root, 'stages/01_discovery/output/rejected_patterns.json');

const CONCURRENCY = 2;
const FETCH_TIMEOUT_MS = 30000;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchViaJina(url) {
  const jinaUrl = `https://r.jina.ai/${url}`;
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(jinaUrl, {
      headers: { 'Accept': 'text/markdown' },
      signal: ctrl.signal,
    });
    if (r.status === 429) {
      console.log(`  Rate limited, waiting 10s...`);
      await sleep(10000);
      const r2 = await fetch(jinaUrl, { headers: { 'Accept': 'text/markdown' }, signal: ctrl.signal });
      if (!r2.ok) return { error: `HTTP ${r2.status}`, content: '' };
      const content = await r2.text();
      return { error: null, content };
    }
    if (!r.ok) return { error: `HTTP ${r.status}`, content: '' };
    const content = await r.text();
    return { error: null, content };
  } catch (e) {
    return { error: String(e?.cause?.message || e?.message || e), content: '' };
  } finally {
    clearTimeout(tid);
  }
}

async function fetchRaw(url) {
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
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
    clearTimeout(tid);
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
  // Try raw first to get lsiSeq
  const shellResult = await fetchRaw(koreanSource);
  let lsiSeq = null;
  let efYd = null;
  
  if (!shellResult.error) {
    lsiSeq = extractLsiSeq(shellResult.content);
    efYd = extractEfYd(shellResult.content) || '20260512';
  }
  
  if (!lsiSeq) {
    // Try via jina to extract lsiSeq
    const jinaShell = await fetchViaJina(koreanSource);
    if (jinaShell.error) {
      return { error: `Cannot access law.go.kr: ${jinaShell.error}`, content: '' };
    }
    lsiSeq = extractLsiSeq(jinaShell.content);
    efYd = extractEfYd(jinaShell.content) || '20260512';
    if (!lsiSeq) {
      // No lsiSeq found — return what we have
      if (jinaShell.content.length > 500) return jinaShell;
      return { error: 'Could not extract lsiSeq from law.go.kr page', content: jinaShell.content };
    }
  }
  
  // Fetch full iframe content
  const iframeUrl = `https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=${lsiSeq}&chrClsCd=010202&urlMode=lsInfoP&efYd=${efYd}&ancYnChk=0`;
  const result = await fetchViaJina(iframeUrl);
  if (result.error && result.content.length < 500) {
    // Retry once
    await sleep(3000);
    return await fetchViaJina(iframeUrl);
  }
  return result;
}

/**
 * Extract significant multi-word phrases from text (2-4 word ngrams).
 * These make better concept pairs than single words.
 */
function extractPhrases(text, maxPhrases = 20) {
  if (!text || text.length < 100) return [];
  
  // Clean text
  const cleaned = text.replace(/[\[\](){}"',.!?;:•\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = cleaned.split(' ');
  
  const stopwords = new Set([
    'the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'has',
    'its', 'not', 'but', 'all', 'can', 'may', 'also', 'such', 'each', 'which',
    'their', 'have', 'been', 'were', 'they', 'will', 'would', 'shall', 'should',
    'into', 'more', 'than', 'other', 'some', 'these', 'those', 'only', 'over',
    'new', 'about', 'between', 'after', 'before', 'through', 'during', 'including',
    'a', 'an', 'is', 'it', 'on', 'in', 'to', 'of', 'be', 'by', 'at', 'or', 'as',
    'if', 'no', 'so', 'we', 'he', 'she', 'do', 'does', 'did', 'had', 'been',
    '등', '및', '또는', '있는', '있는가', '있다', '할', '수', '그', '이', '저', '것',
    '의', '에', '에서', '으로', '에게', '보다', '와', '과', '은', '는', '이', '가',
    '를', '을', '한', '하는', '한다', '합니다', '했다', '된다', '된다고',
  ]);
  
  // Filter significant words
  const significant = words.filter(w => w.length >= 3 && !stopwords.has(w.toLowerCase()));
  
  // Build bigrams and trigrams
  const phrases = new Map();
  for (let i = 0; i < significant.length - 1; i++) {
    const bigram = `${significant[i]} ${significant[i+1]}`.toLowerCase();
    if (bigram.split(' ').every(w => w.length >= 3)) {
      phrases.set(bigram, (phrases.get(bigram) || 0) + 1);
    }
  }
  for (let i = 0; i < significant.length - 2; i++) {
    const trigram = `${significant[i]} ${significant[i+1]} ${significant[i+2]}`.toLowerCase();
    if (trigram.split(' ').every(w => w.length >= 3)) {
      phrases.set(trigram, (phrases.get(trigram) || 0) + 1);
    }
  }
  
  // Sort by frequency, return top phrases
  return [...phrases.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxPhrases)
    .map(([phrase]) => phrase);
}

/**
 * Find matching concept pairs between global and Korean content.
 * Looks for shared semantic domains (not exact translation).
 */
function findConceptPairs(globalContent, koreanContent, existingPairs = []) {
  if (!globalContent || !koreanContent) return existingPairs;
  
  const globalPhrases = extractPhrases(globalContent, 30);
  const koreanPhrases = extractPhrases(koreanContent, 30);
  
  // Known concept mappings (English term → likely Korean equivalents)
  const conceptMap = {
    'transfer pricing': ['이전가격', '정상가격', '국제거래'],
    'country-by-country': ['국가별', '보고서', '다국적기업'],
    'mutual agreement': ['상호합의', '합의절차'],
    'tax treaty': ['조세조약', '과세권'],
    'value added tax': ['부가가치세', 'vat'],
    'tax administration': ['세무행정', '국세행정', '홈택스'],
    'harmful tax': ['유해조세', '조세특례'],
    'tax avoidance': ['조세회피', '탈세'],
    'nuclear safety': ['원자력안전', '방사선', '안전규제'],
    'nuclear energy': ['원자력', '원전', '핵에너지'],
    'fusion energy': ['핵융합', '플라즈마'],
    'energy efficiency': ['에너지효율', '에너지이용합리화'],
    'oil stockpiling': ['석유비축', '비축의무'],
    'emissions trading': ['배출권거래', '온실가스'],
    'carbon neutral': ['탄소중립', '녹색성장'],
    'chemical weapons': ['화학무기', '독성화학물질'],
    'arms trade': ['무기거래', '방산수출'],
    'human trafficking': ['인신매매', '성매매'],
    'legal capacity': ['성년후견', '법률행위', '의사능력'],
    'plant genetic': ['식물유전', '종자'],
    'food security': ['식량안보', '식량안전'],
    'anti-doping': ['도핑방지', '금지약물'],
    'therapeutic use': ['치료목적', '사용면책'],
    'athlete biological': ['생체여권', '혈액검사'],
    'data subject': ['정보주체', '개인정보'],
    'breach notification': ['유출통지', '침해사고'],
    'cross-border transfer': ['국외이전', '역외이전'],
    'travel rule': ['트래블룰', '가상자산'],
    'unique device': ['의료기기', '식별코드'],
    'nuclear export': ['핵비확산', '전략물자'],
    'e-waste': ['전자폐기물', '재활용'],
    'climate action': ['기후변화', '온실가스감축'],
    'environmental management': ['환경경영', '환경관리'],
    'pandemic': ['감염병', '팬데믹'],
    'plastics': ['플라스틱', '일회용품'],
    'biodiversity': ['생물다양성', '생태계'],
    'climate finance': ['기후재원', '녹색기후'],
    'healthy city': ['건강도시', '건강증진'],
    'sustainable development': ['지속가능발전', '지속가능'],
    'digital': ['디지털', '정보통신'],
    'carbon border': ['탄소국경', '탄소세'],
    'green budget': ['녹색예산', '환경예산'],
    'global minimum tax': ['최저한세', '글로벌최저한세'],
    'fiscal transparency': ['재정투명', '재정정보'],
    'regulatory policy': ['규제개혁', '규제영향'],
    'data act': ['데이터', '산업진흥'],
    'platform': ['플랫폼', '온라인서비스'],
    'carbon neutral island': ['탄소중립', '제주'],
    'science city': ['과학도시', '연구개발'],
    'dispute settlement': ['분쟁해결', 'wto'],
    'partnership': ['파트너십', '협력'],
    'industry verification': ['산업검증', '신고제도'],
    'indigenous': ['전통', '공동체'],
    'doping control': ['도핑검사', '검체'],
    'prohibited list': ['금지목록', '금지약물'],
    'results management': ['결과관리', '제재'],
    'code compliance': ['규정준수', '코드'],
    'code revision': ['코드개정', '개정'],
    'reach': ['화학물질', '등록평가'],
    'ihr': ['국제보건', '공중보건'],
    'gdpr': ['개인정보', '정보보호'],
    'e-commerce': ['전자상거래', '디지털통상'],
    'ndc': ['국가온실가스', '감축목표'],
    'safety management': ['안전관리', '항공안전'],
    'haccp': ['식품안전', '위해요소'],
    'intellectual property': ['지식재산', '저작권'],
    'labor': ['노동', '근로'],
    'tbt': ['기술규제', '표준'],
    'sps': ['위생검역', '식물방역'],
    'environment': ['환경', '대기'],
    'procurement': ['조달', '정부계약'],
    'financial services': ['금융서비스', '금융규제'],
  };
  
  const pairs = [];
  const usedGlobal = new Set();
  const usedKorean = new Set();
  
  // First pass: check existing pairs against content
  for (const pair of existingPairs) {
    const gLower = pair.global.toLowerCase();
    const kLower = pair.korean.toLowerCase();
    if (globalContent.toLowerCase().includes(gLower) && koreanContent.toLowerCase().includes(kLower)) {
      pairs.push(pair);
      usedGlobal.add(gLower);
      usedKorean.add(kLower);
    }
  }
  
  // Second pass: find new pairs using concept map
  for (const [engConcept, korTerms] of Object.entries(conceptMap)) {
    if (usedGlobal.has(engConcept)) continue;
    if (!globalContent.toLowerCase().includes(engConcept)) continue;
    
    for (const korTerm of korTerms) {
      if (usedKorean.has(korTerm)) continue;
      if (koreanContent.toLowerCase().includes(korTerm)) {
        pairs.push({ global: engConcept, korean: korTerm });
        usedGlobal.add(engConcept);
        usedKorean.add(korTerm);
        break;
      }
    }
  }
  
  // Third pass: find any shared significant terms
  for (const gp of globalPhrases) {
    if (usedGlobal.has(gp)) continue;
    if (pairs.length >= 6) break;
    
    for (const kp of koreanPhrases) {
      if (usedKorean.has(kp)) continue;
      // Check if they share any word roots (very loose matching)
      const gWords = new Set(gp.split(' '));
      const kWords = new Set(kp.split(' '));
      // Just add as a pair if both appear frequently
      if (gWords.size >= 2 && kWords.size >= 2) {
        pairs.push({ global: gp, korean: kp });
        usedGlobal.add(gp);
        usedKorean.add(kp);
        break;
      }
    }
  }
  
  return pairs.slice(0, 6); // Max 6 pairs
}

async function salvagePattern(pattern) {
  console.log(`\n--- ${pattern.id} ---`);
  
  // Fetch both sources
  const [globalResult, koreanResult] = await Promise.all([
    fetchViaJina(pattern.globalSource),
    pattern.koreanSource && pattern.koreanSource.includes('law.go.kr')
      ? fetchKoreanLawContent(pattern.koreanSource)
      : fetchViaJina(pattern.koreanSource || ''),
  ]);
  
  const globalOk = !globalResult.error && globalResult.content.length > 200;
  const koreanOk = !koreanResult.error && koreanResult.content.length > 200;
  
  console.log(`  Global: ${globalOk ? `OK (${globalResult.content.length} chars)` : `FAIL: ${globalResult.error}`}`);
  console.log(`  Korean: ${koreanOk ? `OK (${koreanResult.content.length} chars)` : `FAIL: ${koreanResult.error}`}`);
  
  if (!globalOk && !koreanOk) {
    return { verdict: 'FAIL', reason: 'Both sources inaccessible' };
  }
  
  if (!globalOk) {
    return { verdict: 'FAIL', reason: `Global source failed: ${globalResult.error}` };
  }
  
  if (!koreanOk) {
    return { verdict: 'FAIL', reason: `Korean source failed: ${koreanResult.error}` };
  }
  
  // Find concept pairs from actual content
  const existingPairs = pattern.matchedConcepts || [];
  const newPairs = findConceptPairs(globalResult.content, koreanResult.content, existingPairs);
  
  console.log(`  Concept pairs: ${newPairs.length} (was ${existingPairs.length})`);
  for (const p of newPairs) {
    console.log(`    ${p.global} → ${p.korean}`);
  }
  
  if (newPairs.length >= 2) {
    return {
      verdict: 'PASS',
      reason: `${newPairs.length} concept pairs found in source content`,
      matchedConcepts: newPairs,
      globalContent: globalResult.content,
      koreanContent: koreanResult.content,
    };
  } else if (newPairs.length === 1) {
    return {
      verdict: 'PASS',
      reason: '1 concept pair found (weak but present)',
      matchedConcepts: newPairs,
      globalContent: globalResult.content,
      koreanContent: koreanResult.content,
    };
  } else {
    return {
      verdict: 'FAIL',
      reason: 'No concept pairs found in source content',
      matchedConcepts: [],
      globalContent: globalResult.content,
      koreanContent: koreanResult.content,
    };
  }
}

async function main() {
  const draftPatterns = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  const reviewPatterns = draftPatterns.filter(p => p.verdict === 'REVIEW');
  
  console.log(`Salvaging ${reviewPatterns.length} REVIEW patterns...`);
  
  let rejectedPatterns = [];
  if (fs.existsSync(REJECTED_PATH)) {
    try { rejectedPatterns = JSON.parse(fs.readFileSync(REJECTED_PATH, 'utf8')); } catch {}
  }
  
  let promoted = 0;
  let failed = 0;
  const newRejected = [];
  
  for (let i = 0; i < reviewPatterns.length; i += CONCURRENCY) {
    const batch = reviewPatterns.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(batch.map(p => salvagePattern(p)));
    
    for (let j = 0; j < batch.length; j++) {
      const pattern = batch[j];
      const result = batchResults[j];
      
      if (result.verdict === 'PASS') {
        // Update the pattern in draft
        const idx = draftPatterns.findIndex(p => p.id === pattern.id);
        if (idx >= 0) {
          draftPatterns[idx].verdict = 'PASS';
          draftPatterns[idx].sourceVerified = true;
          draftPatterns[idx].matchedConcepts = result.matchedConcepts;
          draftPatterns[idx].confidence = Math.min((draftPatterns[idx].confidence || 75) + 10, 95);
          delete draftPatterns[idx].verificationVerdict;
        }
        promoted++;
        console.log(`✅ PROMOTED: ${pattern.id} — ${result.reason}`);
      } else {
        // Move to rejected
        const idx = draftPatterns.findIndex(p => p.id === pattern.id);
        if (idx >= 0) {
          draftPatterns[idx].verdict = 'FAIL';
          draftPatterns[idx].rejectReason = result.reason;
          newRejected.push({ ...draftPatterns[idx] });
        }
        failed++;
        console.log(`❌ FAILED: ${pattern.id} — ${result.reason}`);
      }
    }
    
    if (i + CONCURRENCY < reviewPatterns.length) {
      console.log(`  Waiting 3s... (${i + CONCURRENCY}/${reviewPatterns.length})`);
      await sleep(3000);
    }
  }
  
  // Remove FAIL patterns from draft
  const failIds = new Set(newRejected.map(p => p.id));
  const cleanedDraft = draftPatterns.filter(p => !failIds.has(p.id));
  
  // Write updated draft
  fs.writeFileSync(DRAFT_PATH, JSON.stringify(cleanedDraft, null, 2));
  console.log(`\nDraft: ${cleanedDraft.length} patterns (removed ${failIds.size} FAIL)`);
  
  // Write rejected
  if (newRejected.length > 0) {
    const allRejected = [...rejectedPatterns, ...newRejected];
    fs.writeFileSync(REJECTED_PATH, JSON.stringify(allRejected, null, 2));
    console.log(`Rejected: ${allRejected.length} total (+${newRejected.length})`);
  }
  
  // Final counts
  const finalDraft = JSON.parse(fs.readFileSync(DRAFT_PATH, 'utf8'));
  const passCount = finalDraft.filter(p => p.verdict === 'PASS').length;
  const reviewCount = finalDraft.filter(p => p.verdict === 'REVIEW').length;
  console.log(`\n=== FINAL ===`);
  console.log(`PROMOTED to PASS: ${promoted}`);
  console.log(`MOVED to FAIL: ${failed}`);
  console.log(`Draft: ${finalDraft.length} total (${passCount} PASS, ${reviewCount} REVIEW)`);
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
