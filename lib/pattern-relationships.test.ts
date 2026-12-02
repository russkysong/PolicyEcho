import { describe, it, expect } from 'vitest';
import {
  buildPatternRelationships,
  detectPatternClusters,
  getRelatedPatterns,
  calculateEchoStrength,
  detectTemporalPatterns,
} from '@/lib/pattern-relationships';

describe('Pattern Relationships', () => {
  it('builds relationships above threshold', () => {
    const rels = buildPatternRelationships(0.1);
    expect(rels.length).toBeGreaterThan(0);
    // Patterns with similar topics should relate
    const digitalRels = rels.filter(r => 
      r.sourceTopic.toLowerCase().includes('digital') || 
      r.targetTopic.toLowerCase().includes('digital') ||
      r.sourceTopic.toLowerCase().includes('cbdc') ||
      r.targetTopic.toLowerCase().includes('cbdc')
    );
    expect(digitalRels.length).toBeGreaterThan(0);
  });

  it('detects clusters', () => {
    const clusters = detectPatternClusters(0.15);
    expect(clusters.length).toBeGreaterThan(0);
    // Each cluster should have at least 2 patterns
    for (const cluster of clusters) {
      expect(cluster.patterns.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('gets related patterns for specific ID', () => {
    const related = getRelatedPatterns('cbdc-1', 0.1);
    expect(Array.isArray(related)).toBe(true);
    // CBDC should relate to digital identity or AI
    const hasDigitalRel = related.some(r => 
      r.targetTopic.toLowerCase().includes('digital') || 
      r.sourceTopic.toLowerCase().includes('digital')
    );
    expect(hasDigitalRel).toBe(true);
  });

  it('calculates echo strength', () => {
    const mockPattern = {
      id: 'test-1',
      topic: 'Test Pattern',
      globalText: 'Global text',
      globalTextKo: '글로벌 텍스트',
      koreanText: '한국 텍스트',
      agendaTags: ['Advocacy networks', 'Research networks'],
      relatedKeywords: ['keyword1', 'keyword2', 'keyword3'],
      searchAliases: ['alias1'],
      globalSource: 'https://example.com/global',
      koreanSource: 'https://example.com/korean',
      koreanSourceLabelKo: '한국 출처',
      date: '2021 → 2023',
      similarityHint: 'Test hint',
      sourceVerified: true,
    };
    
    const strength = calculateEchoStrength(mockPattern);
    expect(strength.score).toBeGreaterThanOrEqual(0);
    expect(strength.score).toBeLessThanOrEqual(100);
    expect(strength.factors.length).toBeGreaterThan(0);
    expect(strength.factors.some(f => f.name === 'sourceVerified')).toBe(true);
  });

  it('detects temporal patterns', () => {
    const temporal = detectTemporalPatterns();
    expect(temporal.length).toBeGreaterThan(0);
    for (const t of temporal) {
      expect(t.year).toBeGreaterThanOrEqual(1900);
      expect(t.year).toBeLessThanOrEqual(2100);
      expect(t.decade).toBeDefined();
    }
  });
});
