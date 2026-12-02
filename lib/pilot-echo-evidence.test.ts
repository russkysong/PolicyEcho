import { describe, it, expect } from 'vitest';
import {
  PILOT_CITATIONS,
  getPilotCitations,
  longestGlobalQuote,
  longestKoreanQuote,
} from './pilot-echo-evidence';
import { PILOT_PATTERN_IDS, isKoreanPrimaryUrl } from './pilot-patterns';

describe('pilot-echo-evidence (self-contained)', () => {
  it('recognises the verified industry ministry domain without lookalikes', () => {
    expect(isKoreanPrimaryUrl('https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170934/view')).toBe(true);
    expect(isKoreanPrimaryUrl('https://motir.go.kr.example.com/')).toBe(false);
  });

  it('recognises defence ministry and parliamentary budget sources without lookalikes', () => {
    expect(isKoreanPrimaryUrl('https://www.mnd.go.kr/mnd/193/subview.do')).toBe(true);
    expect(isKoreanPrimaryUrl('https://korea.nabo.go.kr/board/file/down.do?fid=33318059')).toBe(true);
    expect(isKoreanPrimaryUrl('https://mnd.go.kr.example.com/')).toBe(false);
    expect(isKoreanPrimaryUrl('https://notnabo.go.kr/')).toBe(false);
  });

  it('recognises Foreign Ministry and NIS primary domains without accepting lookalikes', () => {
    expect(isKoreanPrimaryUrl('https://www.mofa.go.kr/www/brd/m_4076/view.do?seq=370457')).toBe(true);
    expect(isKoreanPrimaryUrl('https://www.nis.go.kr/CM/1_4/view.do?seq=293')).toBe(true);
    expect(isKoreanPrimaryUrl('https://mofa.go.kr.example.com/')).toBe(false);
    expect(isKoreanPrimaryUrl('https://notnis.go.kr/')).toBe(false);
  });

  it('defines citations for all 14 pilot patterns', () => {
    for (const id of PILOT_PATTERN_IDS) {
      const cites = getPilotCitations(id);
      expect(cites.length, id).toBeGreaterThanOrEqual(2);
      expect(PILOT_CITATIONS[id].length).toBe(cites.length);
    }
  });

  it('each pilot has global and Korean quotes ≥100 chars for brief gate', () => {
    for (const id of PILOT_PATTERN_IDS) {
      const cites = getPilotCitations(id);
      const global = longestGlobalQuote(cites);
      const korean = longestKoreanQuote(cites);
      expect(global, `${id} global`).not.toBeNull();
      expect(korean, `${id} korean`).not.toBeNull();
      expect(global!.quote.trim().length, `${id} global len`).toBeGreaterThanOrEqual(100);
      expect((korean!.quoteKo ?? korean!.quote).trim().length, `${id} korean len`).toBeGreaterThanOrEqual(100);
    }
  });

  it('cbdc-1 source note distinguishes survey participation from currency issuance', () => {
    const global = longestGlobalQuote(getPilotCitations('cbdc-1'));
    expect(global!.quote).toContain('late-2020 survey');
    expect(global!.quote).toContain('does not establish a decision to issue');
    expect(global!.url).toMatch(/paper-114-.*\.pdf$/);
    expect(isKoreanPrimaryUrl(global!.url)).toBe(false);
  });

  it('fatf-crypto-1 korean quote cites Travel Rule expansion and law.go.kr', () => {
    const korean = longestKoreanQuote(getPilotCitations('fatf-crypto-1'));
    expect(korean!.url).toContain('law.go.kr');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('Travel Rule 확대(2027.1.1)');
    expect((korean!.quoteKo ?? korean!.quote).length).toBeGreaterThanOrEqual(200);
  });

  it('oecd-beps-1 quotes span IIR/UTPR and GloBE vocabulary', () => {
    const global = longestGlobalQuote(getPilotCitations('oecd-beps-1'));
    const korean = longestKoreanQuote(getPilotCitations('oecd-beps-1'));
    expect(global!.quote).toContain('Income Inclusion Rule (IIR)');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('IIR·UTPR');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('GloBE');
  });

  it('imdrf-medical-1 korean quote references IMDRF SaMD documents', () => {
    const korean = longestKoreanQuote(getPilotCitations('imdrf-medical-1'));
    expect((korean!.quoteKo ?? korean!.quote)).toContain('IMDRF SaMD WG N12');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('PCCP');
  });

  it('basel-banking-1 korean quote cites law.go.kr banking supervision rules', () => {
    const korean = longestKoreanQuote(getPilotCitations('basel-banking-1'));
    expect(korean!.url).toContain('law.go.kr');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('은행업감독규정');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('RCAP');
  });

  it('wco-safe-1 korean quote cites Customs Act AEO provisions', () => {
    const korean = longestKoreanQuote(getPilotCitations('wco-safe-1'));
    expect(korean!.url).toContain('law.go.kr');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('제243조의2');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('UNI-PASS');
  });

  it('competition-pcpa-1 korean quote cites legislative portal, not agency homepage', () => {
    const korean = longestKoreanQuote(getPilotCitations('competition-pcpa-1'));
    expect(korean!.url).toContain('opinion.lawmaking.go.kr');
    expect(korean!.url).not.toMatch(/ftc\.go\.kr\/?$/);
    expect((korean!.quoteKo ?? korean!.quote)).toContain('플랫폼경쟁촉진법');
    expect((korean!.quoteKo ?? korean!.quote)).toContain('DMA');
  });

  it('formerly-thin pilots avoid bare agency-homepage Korean URLs', () => {
    const homepageOnly = /^(https?:\/\/[^/]+\/?)$/;
    for (const id of ['basel-banking-1', 'wco-safe-1', 'competition-pcpa-1'] as const) {
      const korean = longestKoreanQuote(getPilotCitations(id));
      expect(korean!.url, id).not.toMatch(homepageOnly);
    }
  });
});