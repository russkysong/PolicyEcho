import { describe, it, expect } from 'vitest';
import { generatePatternInsights, getHubPatterns, getPatternsNeedingAttention } from '@/lib/pattern-insights';

describe('Pattern Insights', () => {
  it('generates insights for all patterns', () => {
    const insights = generatePatternInsights();
    expect(insights.length).toBeGreaterThan(0);
    expect(insights[0]).toHaveProperty('patternId');
    expect(insights[0]).toHaveProperty('echoStrength');
    expect(insights[0]).toHaveProperty('relatedPatternCount');
    expect(insights[0]).toHaveProperty('networkLanes');
    expect(insights[0]).toHaveProperty('riskIndicators');
  });

  it('sorts by echo strength descending', () => {
    const insights = generatePatternInsights();
    for (let i = 0; i < insights.length - 1; i++) {
      expect(insights[i].echoStrength).toBeGreaterThanOrEqual(insights[i + 1].echoStrength);
    }
  });

  it('identifies hub patterns', () => {
    const hubs = getHubPatterns(5);
    expect(hubs.length).toBeLessThanOrEqual(5);
    expect(hubs.length).toBeGreaterThan(0);
    for (const hub of hubs) {
      expect(hub.relatedPatternCount).toBeGreaterThanOrEqual(0);
    }
  });

  it('finds patterns needing attention', () => {
    const attention = getPatternsNeedingAttention();
    expect(Array.isArray(attention)).toBe(true);
    for (const pattern of attention) {
      expect(pattern.riskIndicators.length).toBeGreaterThan(0);
      expect(pattern.riskIndicators).toEqual(
        expect.arrayContaining([
          expect.stringMatching(/^(unverified|missing-korean-source|low-keyword-coverage|single-network-lane)$/)
        ])
      );
    }
  });

  it('calculates keyword diversity correctly', () => {
    const insights = generatePatternInsights();
    const lowKeywordPatterns = insights.filter(i => i.keywordDiversity < 3);
    for (const pattern of lowKeywordPatterns) {
      expect(pattern.riskIndicators).toContain('low-keyword-coverage');
    }
  });
});
