import { patterns } from '@/lib/patterns';

export interface PatternAlert {
  id: string;
  patternId: string;
  topic: string;
  alertType: 'new_match' | 'increased_matches' | 'new_keyword_hit';
  message: string;
  billCount: number;
  triggerKeywords: string[];
  detectedAt: string;
  severity: 'low' | 'medium' | 'high';
}

/**
 * Pattern frequency analysis — which Kelly network lanes appear most
 * Pure local computation, no API calls.
 */
export function analyzePatternNetworks(): {
  network: string;
  count: number;
  percentage: number;
  patterns: string[];
}[] {
  const networkCounts = new Map<string, { count: number; patterns: string[] }>();
  
  for (const pattern of patterns) {
    for (const tag of pattern.agendaTags) {
      if (!networkCounts.has(tag)) {
        networkCounts.set(tag, { count: 0, patterns: [] });
      }
      const entry = networkCounts.get(tag)!;
      entry.count++;
      entry.patterns.push(pattern.topic);
    }
  }
  
  const total = patterns.length;
  const sorted = [...networkCounts.entries()]
    .sort((a, b) => b[1].count - a[1].count)
    .map(([network, data]) => ({
      network,
      count: data.count,
      percentage: Math.round((data.count / total) * 100),
      patterns: data.patterns,
    }));
  
  return sorted;
}
