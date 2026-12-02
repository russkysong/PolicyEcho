import { describe, it, expect } from 'vitest';
import { analyzePatternNetworks } from '@/lib/pattern-alerts';

describe('Pattern Alerts', () => {
  it('analyzes network coverage', () => {
    const analysis = analyzePatternNetworks();
    expect(analysis.length).toBeGreaterThan(0);
    
    // Each entry should have required fields
    for (const net of analysis) {
      expect(net).toHaveProperty('network');
      expect(net).toHaveProperty('count');
      expect(net).toHaveProperty('percentage');
      expect(net).toHaveProperty('patterns');
      expect(net.count).toBeGreaterThanOrEqual(0);
      expect(net.percentage).toBeGreaterThanOrEqual(0);
      expect(net.percentage).toBeLessThanOrEqual(100);
    }
    
    // Each network percentage is (count / total patterns) — patterns can belong to multiple networks, so sum may exceed 100%
    const totalPercentage = analysis.reduce((sum, n) => sum + n.percentage, 0);
    expect(totalPercentage).toBeGreaterThanOrEqual(100);
  });

  it('sorts networks by count descending', () => {
    const analysis = analyzePatternNetworks();
    for (let i = 0; i < analysis.length - 1; i++) {
      expect(analysis[i].count).toBeGreaterThanOrEqual(analysis[i + 1].count);
    }
  });

  it('has valid pattern lists for each network', () => {
    const analysis = analyzePatternNetworks();
    for (const net of analysis) {
      expect(net.patterns.length).toBe(net.count);
      expect(Array.isArray(net.patterns)).toBe(true);
    }
  });
});
