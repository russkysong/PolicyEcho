import { describe, it, expect } from 'vitest';
import { originFamily, ministryOf, OTHER_FAMILY } from './provenance-taxonomy';

describe('originFamily', () => {
  it('collapses parenthetical variants of the same body', () => {
    expect(originFamily('OECD')).toBe('OECD');
    expect(originFamily('OECD (Organisation for Economic Co-operation and Development)')).toBe('OECD');
    expect(originFamily('EU')).toBe('EU');
    expect(originFamily('EU (European Union)')).toBe('EU');
  });

  it('groups the UN system under one family', () => {
    for (const raw of ['UN', 'UN (United Nations)', 'UNFCCC', 'UNESCO', 'UNDRR']) {
      expect(originFamily(raw)).toBe('UN');
    }
  });

  it('keeps token boundaries so short keywords do not over-match', () => {
    expect(originFamily('UNI-PASS')).toBe(OTHER_FAMILY); // "UN" must not swallow it
    expect(originFamily('WHO')).toBe('WHO'); // WHO is its own family, not UN
    expect(originFamily('USTR')).toBe('US / Alliance');
  });

  it('buckets unknown origins into Other', () => {
    expect(originFamily('Some Regional Body')).toBe(OTHER_FAMILY);
    expect(originFamily('')).toBe(OTHER_FAMILY);
  });
});

describe('ministryOf', () => {
  it('collapses agency variants to one canonical ministry', () => {
    const a = ministryOf('과학기술정보통신부');
    const b = ministryOf('과학기술정보통신부 (Ministry of Science and ICT)');
    expect(a?.en).toBe('Ministry of Science and ICT');
    expect(b?.en).toBe(a?.en);
    expect(a?.short).toBe('MSIT');
  });

  it('returns null for empty agency', () => {
    expect(ministryOf('')).toBeNull();
  });
});
