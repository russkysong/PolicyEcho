import { patterns, type Pattern } from '@/lib/patterns';

export interface PatternRelationship {
  sourceId: string;
  targetId: string;
  sourceTopic: string;
  targetTopic: string;
  sharedAgendaTags: string[];
  sharedKeywords: string[];
  similarityScore: number; // 0-1
  relationshipType: 'agenda' | 'keyword' | 'network' | 'temporal';
}

export interface PatternCluster {
  id: string;
  name: string;
  patterns: string[]; // pattern IDs
  dominantAgendaTags: string[];
  dominantKeywords: string[];
}

/**
 * Calculate Jaccard similarity between two string arrays
 */
function jaccardSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a.map(s => s.toLowerCase()));
  const setB = new Set(b.map(s => s.toLowerCase()));
  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  return intersection.size / union.size;
}

/**
 * Calculate cosine similarity between two patterns based on keyword overlap
 */
function patternSimilarity(p1: Pattern, p2: Pattern): number {
  const agendaSim = jaccardSimilarity(p1.agendaTags, p2.agendaTags);
  const keywordSim = jaccardSimilarity(p1.relatedKeywords, p2.relatedKeywords);
  const aliasSim = jaccardSimilarity(p1.searchAliases || [], p2.searchAliases || []);
  
  // Weighted combination
  return (agendaSim * 0.4 + keywordSim * 0.4 + aliasSim * 0.2);
}

/**
 * Build relationship graph between patterns
 */
export function buildPatternRelationships(threshold = 0.15): PatternRelationship[] {
  const relationships: PatternRelationship[] = [];
  
  for (let i = 0; i < patterns.length; i++) {
    for (let j = i + 1; j < patterns.length; j++) {
      const p1 = patterns[i];
      const p2 = patterns[j];
      
      const similarity = patternSimilarity(p1, p2);
      if (similarity < threshold) continue;
      
      const sharedAgendas = p1.agendaTags.filter(tag => 
        p2.agendaTags.some(t => t.toLowerCase() === tag.toLowerCase())
      );
      
      const sharedKeywords = p1.relatedKeywords.filter(kw => 
        p2.relatedKeywords.some(k => k.toLowerCase() === kw.toLowerCase())
      );
      
      let relationshipType: PatternRelationship['relationshipType'] = 'keyword';
      if (sharedAgendas.length > 0) relationshipType = 'agenda';
      if (similarity > 0.5) relationshipType = 'network';
      
      relationships.push({
        sourceId: p1.id,
        targetId: p2.id,
        sourceTopic: p1.topic,
        targetTopic: p2.topic,
        sharedAgendaTags: sharedAgendas,
        sharedKeywords: sharedKeywords,
        similarityScore: similarity,
        relationshipType,
      });
    }
  }
  
  return relationships.sort((a, b) => b.similarityScore - a.similarityScore);
}

/**
 * Detect pattern clusters using simple connected-components
 */
export function detectPatternClusters(threshold = 0.2): PatternCluster[] {
  const relationships = buildPatternRelationships(threshold);
  const visited = new Set<string>();
  const clusters: PatternCluster[] = [];
  
  for (const pattern of patterns) {
    if (visited.has(pattern.id)) continue;
    
    // BFS to find connected component
    const component = new Set<string>();
    const queue = [pattern.id];
    
    while (queue.length > 0) {
      const current = queue.shift()!;
      if (component.has(current)) continue;
      component.add(current);
      visited.add(current);
      
      // Find neighbors
      for (const rel of relationships) {
        if (rel.sourceId === current && !component.has(rel.targetId)) {
          queue.push(rel.targetId);
        } else if (rel.targetId === current && !component.has(rel.sourceId)) {
          queue.push(rel.sourceId);
        }
      }
    }
    
    if (component.size > 1) {
      const clusterPatterns = patterns.filter(p => component.has(p.id));
      const allAgendas = clusterPatterns.flatMap(p => p.agendaTags);
      const allKeywords = clusterPatterns.flatMap(p => p.relatedKeywords);
      
      // Find dominant tags (appear in >50% of patterns)
      const agendaCounts = new Map<string, number>();
      const keywordCounts = new Map<string, number>();
      
      for (const tag of allAgendas) {
        agendaCounts.set(tag, (agendaCounts.get(tag) || 0) + 1);
      }
      for (const kw of allKeywords) {
        keywordCounts.set(kw, (keywordCounts.get(kw) || 0) + 1);
      }
      
      const halfSize = clusterPatterns.length / 2;
      const dominantAgendas = [...agendaCounts.entries()]
        .filter(([, count]) => count >= halfSize)
        .map(([tag]) => tag);
      
      const dominantKeywords = [...keywordCounts.entries()]
        .filter(([, count]) => count >= halfSize)
        .map(([kw]) => kw);
      
      clusters.push({
        id: `cluster-${clusters.length + 1}`,
        name: dominantAgendas[0] || dominantKeywords[0] || `Cluster ${clusters.length + 1}`,
        patterns: [...component],
        dominantAgendaTags: dominantAgendas,
        dominantKeywords: dominantKeywords,
      });
    }
  }
  
  return clusters;
}

/**
 * Get related patterns for a given pattern ID
 */
export function getRelatedPatterns(patternId: string, threshold = 0.15): PatternRelationship[] {
  const all = buildPatternRelationships(threshold);
  return all.filter(r => r.sourceId === patternId || r.targetId === patternId)
    .sort((a, b) => b.similarityScore - a.similarityScore);
}

/**
 * Calculate pattern "echo strength" — how well-documented the Korea connection is
 */
export function calculateEchoStrength(pattern: Pattern): {
  score: number;
  factors: { name: string; value: number; max: number }[];
} {
  const factors = [
    { name: 'sourceVerified', value: pattern.sourceVerified ? 1 : 0, max: 1 },
    { name: 'hasKoreanSource', value: pattern.koreanSource?.startsWith('http') ? 1 : 0, max: 1 },
    { name: 'hasGlobalSource', value: pattern.globalSource?.startsWith('http') ? 1 : 0, max: 1 },
    { name: 'hasDate', value: pattern.date?.length > 4 ? 1 : 0, max: 1 },
    { name: 'keywordDiversity', value: Math.min(pattern.relatedKeywords.length / 5, 1), max: 1 },
    { name: 'agendaTags', value: Math.min(pattern.agendaTags.length / 3, 1), max: 1 },
  ];
  
  const totalScore = factors.reduce((sum, f) => sum + (f.value / f.max), 0) / factors.length;
  
  return {
    score: Math.round(totalScore * 100),
    factors,
  };
}

/**
 * Detect temporal patterns — patterns that share similar date ranges
 */
export function detectTemporalPatterns(): {
  patternId: string;
  year: number | null;
  decade: number | null;
}[] {
  return patterns.map(p => {
    const yearMatch = p.date.match(/\b(19|20)\d{2}\b/);
    const year = yearMatch ? parseInt(yearMatch[0], 10) : null;
    const decade = year ? Math.floor(year / 10) * 10 : null;
    
    return { patternId: p.id, year, decade };
  }).filter(p => p.year !== null);
}
