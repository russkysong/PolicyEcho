import { patterns } from '@/lib/patterns';
import { buildPatternRelationships, calculateEchoStrength } from '@/lib/pattern-relationships';

export interface PatternInsight {
  patternId: string;
  topic: string;
  echoStrength: number;
  relatedPatternCount: number;
  networkLanes: string[];
  keywordDiversity: number;
  hasSourceUrl: boolean;
  isVerified: boolean;
  riskIndicators: string[];
}

/**
 * Generate insights for all patterns — used by dashboard and API routes
 */
export function generatePatternInsights(): PatternInsight[] {
  const relationships = buildPatternRelationships(0.15);
  
  return patterns.map(pattern => {
    const strength = calculateEchoStrength(pattern);
    const relatedCount = relationships.filter(r => 
      r.sourceId === pattern.id || r.targetId === pattern.id
    ).length;
    
    const riskIndicators: string[] = [];
    
    // Detect risk indicators
    if (!pattern.sourceVerified) {
      riskIndicators.push('unverified');
    }
    if (!pattern.koreanSource?.startsWith('http')) {
      riskIndicators.push('missing-korean-source');
    }
    if (pattern.relatedKeywords.length < 3) {
      riskIndicators.push('low-keyword-coverage');
    }
    if (pattern.agendaTags.length < 2) {
      riskIndicators.push('single-network-lane');
    }
    
    return {
      patternId: pattern.id,
      topic: pattern.topic,
      echoStrength: strength.score,
      relatedPatternCount: relatedCount,
      networkLanes: pattern.agendaTags,
      keywordDiversity: pattern.relatedKeywords.length,
      hasSourceUrl: pattern.koreanSource?.startsWith('http') || false,
      isVerified: pattern.sourceVerified,
      riskIndicators,
    };
  }).sort((a, b) => b.echoStrength - a.echoStrength);
}

/**
 * Get patterns that need attention (have risk indicators)
 */
export function getPatternsNeedingAttention(): PatternInsight[] {
  return generatePatternInsights().filter(p => p.riskIndicators.length > 0);
}

/**
 * Get the most connected patterns (hubs in the network)
 */
export function getHubPatterns(limit = 5): PatternInsight[] {
  return generatePatternInsights()
    .filter(p => p.relatedPatternCount > 0)
    .sort((a, b) => b.relatedPatternCount - a.relatedPatternCount)
    .slice(0, limit);
}
