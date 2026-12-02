import { describe, it, expect } from 'vitest';
import { PILOT_PATTERN_IDS } from '@/lib/pilot-patterns';
import { validateAllPilotEvidence, validatePilotEvidence } from '@/lib/pilot-evidence';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import { getEnrichedPattern } from '@/lib/pattern-enrichment';

describe('pilot evidence completeness', () => {
  it('defines at least 12 pilot patterns', () => {
    expect(PILOT_PATTERN_IDS.length).toBeGreaterThanOrEqual(12);
  });

  it('each pilot has mechanistic citations spanning global and Korean sources', () => {
    const results = validateAllPilotEvidence();
    const failures = results.filter(r => !r.ok);
    expect(failures, failures.map(f => `${f.patternId}: ${f.errors.join('; ')}`).join('\n')).toEqual([]);
    for (const r of results) {
      expect(r.citationCount).toBeGreaterThanOrEqual(2);
      expect(r.hasGlobalQuote).toBe(true);
      expect(r.hasKoreanQuote).toBe(true);
    }
  });

  it('pilot detail briefs have substantive linkage content', () => {
    for (const id of PILOT_PATTERN_IDS) {
      const pattern = getEnrichedPattern(id);
      expect(pattern, `missing enriched pattern ${id}`).toBeDefined();
      const brief = buildEchoEvidenceBrief(pattern!);
      expect(brief.hasContent, `${id} brief too thin`).toBe(true);
      expect(brief.summaryEn.length).toBeGreaterThan(100);
      expect(brief.globalQuote?.quote.length).toBeGreaterThanOrEqual(100);
      expect((brief.koreanQuote?.quoteKo ?? brief.koreanQuote?.quote)?.length).toBeGreaterThanOrEqual(100);
    }
  });

  it('cbdc-1 resolves mechanistic evidence via echo id alias', () => {
    const r = validatePilotEvidence('cbdc-1');
    expect(r.ok).toBe(true);
  });
});