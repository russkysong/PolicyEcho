import { describe, expect, it } from 'vitest';
import patternQuoteBank from '@/data/pattern-quote-bank.json';
import { patterns } from '@/lib/patterns';
import { echoPatterns } from '@/app/lib/echoPatterns';

type QuotePack = {
  global: { text: string; ref?: string; url?: string }[];
  korean: { text: string; ref?: string; url?: string }[];
};

const quoteBank = patternQuoteBank as Record<string, QuotePack>;

/** Mirrors enrichment: prefer pattern id, then echo id. */
function resolveQuotePack(patternId: string, echoId?: string): QuotePack | undefined {
  return quoteBank[patternId] ?? (echoId ? quoteBank[echoId] : undefined);
}

describe('pattern-quote-bank', () => {
  const patternIds = new Set(patterns.map((p) => p.id));
  const echoIds = new Set(echoPatterns.map((ep) => ep.id));

  it('every quote-bank key is a patterns id or an echoPatterns id', () => {
    const orphans = Object.keys(quoteBank).filter(
      (key) => !patternIds.has(key) && !echoIds.has(key),
    );
    expect(orphans).toEqual([]);
  });

  it('packs have global/korean arrays with text', () => {
    for (const [id, pack] of Object.entries(quoteBank)) {
      expect(Array.isArray(pack.global), id).toBe(true);
      expect(Array.isArray(pack.korean), id).toBe(true);
      for (const q of [...pack.global, ...pack.korean]) {
        expect(typeof q.text, id).toBe('string');
        expect(q.text.length, id).toBeGreaterThan(0);
      }
    }
  });

  it('resolves dual ids the same way enrichment does (p.id then echoData.id)', () => {
    // Prefer list id when both packs exist.
    expect(quoteBank['ai-1']).toBeDefined();
    expect(quoteBank['ai-001']).toBeDefined();
    expect(resolveQuotePack('ai-1', 'ai-001')).toBe(quoteBank['ai-1']);

    // Fall through to echo id when list id has no pack.
    expect(resolveQuotePack('__missing_list_id__', 'ai-001')).toBe(quoteBank['ai-001']);
  });
});
