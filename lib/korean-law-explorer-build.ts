/**
 * Build-time Korean-law mapping computation.
 *
 * This is the ONLY module that maps over the full `enrichedPatterns` graph to
 * derive law references. It runs once in `scripts/data/export-patterns-json.ts` to
 * produce `data/law-mappings.json`. The runtime `korean-law-explorer.ts` reads
 * that JSON instead, so the /laws bundle never pulls in `enrichedPatterns`.
 */

import { enrichedPatterns } from '@/lib/pattern-enrichment';
import {
  extractLawRefs,
  canonicalLawName,
  lawGoKrSearchUrl,
  stableLawGoKrUrl,
  knownLawNameForId,
  type KoreanLawRef,
  type PatternLawMapping,
} from '@/lib/korean-law-explorer';

/** Classify a law name by status */
function classifyLawStatus(name: string, context: string): KoreanLawRef['status'] {
  const lowerContext = context.toLowerCase();
  if (lowerContext.includes('법안') || lowerContext.includes('발의') || lowerContext.includes('검토')) return 'bill';
  if (lowerContext.includes('개정')) return 'amendment';
  if (lowerContext.includes('가이드라인') || lowerContext.includes('가이드')) return 'guideline';
  if (lowerContext.includes('논의') || lowerContext.includes('검토')) return 'discussion';
  return 'enacted';
}

/** Build the complete pattern-to-law mapping */
export function buildPatternLawMappings(): PatternLawMapping[] {
  const lawIndex = new Map<string, KoreanLawRef>();

  return enrichedPatterns.map(pattern => {
    const echoText = pattern.echoData?.echo.text ?? pattern.koreanText;
    const koreanText = pattern.koreanText;
    const fullText = `${echoText} ${koreanText}`;

    let sourceLawName = '';
    try {
      const source = new URL(pattern.koreanSource);
      if (source.hostname === 'law.go.kr' || source.hostname === 'www.law.go.kr') {
        sourceLawName = decodeURIComponent(source.pathname).match(/^\/법령\/([^/]+)/)?.[1]?.trim()
          ?? knownLawNameForId(source.searchParams.get('lsId') ?? '') ?? '';
      }
    } catch { /* A malformed source cannot supply a statute name. */ }
    const lawNames = [...new Set([...extractLawRefs(fullText), ...(sourceLawName ? [sourceLawName] : [])].map(canonicalLawName))];

    // Also extract search terms from Korean text (agencies, key concepts)
    const searchTerms: string[] = [];
    if (pattern.koreanAgency.length > 0) {
      searchTerms.push(...pattern.koreanAgency.map(a => a.replace(/\s*\(.*\)\s*/, '').trim()));
    }
    if (pattern.matchedConcepts.length > 0) {
      searchTerms.push(...pattern.matchedConcepts.map(mc => mc.korean));
    }

    const laws: KoreanLawRef[] = lawNames.map(name => {
      const cleanName = name.replace(/^[「」]/g, '').trim();
      const status = classifyLawStatus(name, fullText);

      // Dedup across patterns
      const key = cleanName;
      if (!lawIndex.has(key)) {
        lawIndex.set(key, {
          name,
          cleanName,
          searchUrl: lawGoKrSearchUrl(cleanName),
          lawInfoUrl: stableLawGoKrUrl(cleanName),
          status,
          referencedBy: [],
        });
      }
      lawIndex.get(key)!.referencedBy.push(pattern.id);
      return lawIndex.get(key)!;
    });

    return {
      patternId: pattern.id,
      topic: pattern.topic,
      echoCategory: pattern.echoCategory,
      confidence: pattern.confidence,
      koreanAgency: pattern.koreanAgency,
      echoText,
      laws,
      searchTerms: [...new Set(searchTerms)].slice(0, 8),
      keywords: [...new Set([
        ...pattern.relatedKeywords,
        ...pattern.matchedConcepts.map(mc => mc.global),
      ].filter(Boolean))],
    };
  });
}

/** Get unique laws across all patterns */
export function getUniqueLaws(): KoreanLawRef[] {
  const mappings = buildPatternLawMappings();
  const lawMap = new Map<string, KoreanLawRef>();

  for (const m of mappings) {
    for (const law of m.laws) {
      if (!lawMap.has(law.cleanName)) {
        lawMap.set(law.cleanName, law);
      } else {
        // Merge references
        const existing = lawMap.get(law.cleanName)!;
        for (const pid of law.referencedBy) {
          if (!existing.referencedBy.includes(pid)) {
            existing.referencedBy.push(pid);
          }
        }
      }
    }
  }

  return [...lawMap.values()].sort((a, b) => b.referencedBy.length - a.referencedBy.length);
}

/** Get law stats */
export function getLawStats() {
  const mappings = buildPatternLawMappings();
  const uniqueLaws = getUniqueLaws();
  const patternsWithLaws = mappings.filter(m => m.laws.length > 0).length;

  const statusCounts = {
    enacted: uniqueLaws.filter(l => l.status === 'enacted').length,
    amendment: uniqueLaws.filter(l => l.status === 'amendment').length,
    bill: uniqueLaws.filter(l => l.status === 'bill').length,
    guideline: uniqueLaws.filter(l => l.status === 'guideline').length,
    discussion: uniqueLaws.filter(l => l.status === 'discussion').length,
  };

  return {
    totalLaws: uniqueLaws.length,
    patternsWithLaws,
    totalPatterns: enrichedPatterns.length,
    coveragePct: Math.round((patternsWithLaws / enrichedPatterns.length) * 100),
    statusCounts,
  };
}
