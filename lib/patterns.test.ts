import { describe, it, expect } from 'vitest';
import { patterns } from '@/lib/patterns';

describe('Pattern Data Integrity', () => {
  it('has valid pattern structure', () => {
    expect(patterns.length).toBeGreaterThan(0);
    
    for (const pattern of patterns) {
      expect(pattern).toHaveProperty('id');
      expect(pattern).toHaveProperty('topic');
      expect(pattern).toHaveProperty('globalText');
      expect(pattern).toHaveProperty('koreanText');
      expect(pattern).toHaveProperty('agendaTags');
      expect(pattern).toHaveProperty('relatedKeywords');
      expect(pattern).toHaveProperty('date');
      expect(pattern).toHaveProperty('sourceVerified');
      
      expect(typeof pattern.id).toBe('string');
      expect(pattern.id.length).toBeGreaterThan(0);
      expect(typeof pattern.topic).toBe('string');
      expect(pattern.topic.length).toBeGreaterThan(0);
    }
  });

  it('has unique IDs', () => {
    const ids = patterns.map(p => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('has agenda tags for all patterns', () => {
    for (const pattern of patterns) {
      expect(pattern.agendaTags.length).toBeGreaterThan(0);
      expect(pattern.agendaTags).toEqual(
        expect.arrayContaining([expect.any(String)])
      );
    }
  });

  it('has keywords for all patterns', () => {
    for (const pattern of patterns) {
      expect(pattern.relatedKeywords.length).toBeGreaterThan(0);
    }
  });

  it('has valid date formats', () => {
    for (const pattern of patterns) {
      expect(pattern.date).toBeTruthy();
      expect(typeof pattern.date).toBe('string');
      // Unknown dates stay explicit instead of inventing an enactment year.
      expect(pattern.date === 'Date not recorded' || /\d{4}/.test(pattern.date)).toBe(true);
    }
  });

  it('has source URLs or labels', () => {
    for (const pattern of patterns) {
      expect(pattern.koreanSource).toBeTruthy();
      expect(pattern.globalSource).toBeTruthy();
    }
  });
});
