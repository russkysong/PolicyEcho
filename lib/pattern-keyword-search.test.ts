import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PatternKeywordIndex } from '@/lib/pattern-keyword-search';
import type { PatternListItem } from '@/lib/patterns-list';

const records: PatternListItem[] = JSON.parse(
  readFileSync(join(__dirname, '../public/patterns-list.json'), 'utf-8'),
);
const index = new PatternKeywordIndex(records);

describe('PatternKeywordIndex', () => {
  it('ranks multi-word queries by overlapping tokens (not contiguous substring)', () => {
    const hits = index.search('CBDC Korea', 5);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].record.id).toMatch(/cbdc/i);
  });

  it('finds patterns via searchAliases discourse terms', () => {
    const withSoros = records.filter((r) =>
      (r.searchAliases ?? []).some((a) => a.toLowerCase().includes('soros')),
    );
    expect(withSoros.length).toBeGreaterThan(0);

    const hits = index.search('Soros', 10);
    const hitIds = new Set(hits.map((h) => h.record.id));
    expect(withSoros.some((r) => hitIds.has(r.id))).toBe(true);
  });

  it('returns empty for stopword-only or empty queries', () => {
    expect(index.search('the and of')).toEqual([]);
    expect(index.search('   ')).toEqual([]);
  });

  it('scoreAll keys match search ids', () => {
    const hits = index.search('climate disclosure', 15);
    const scores = index.scoreAll('climate disclosure');
    for (const h of hits) {
      expect(scores.get(h.record.id)?.score).toBe(h.score);
    }
  });
});
