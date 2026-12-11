import { describe, expect, it } from 'vitest';
import {
  lawGoKrLsIdUrl,
  lawGoKrPermalinkUrl,
  normalizeLawNameKey,
  stableLawGoKrUrl,
} from '@/lib/korean-law-explorer';

describe('stableLawGoKrUrl', () => {
  it('prefers curated lsId for AI Basic Act aliases', () => {
    expect(stableLawGoKrUrl('인공지능기본법')).toBe(
      'https://www.law.go.kr/lsInfoP.do?lsId=014820',
    );
    expect(stableLawGoKrUrl('「인공지능 기본법」')).toBe(
      'https://www.law.go.kr/lsInfoP.do?lsId=014820',
    );
  });

  it('falls back to /법령/ permalink for unknown titles', () => {
    expect(stableLawGoKrUrl('가상자산 이용자 보호 등에 관한 법률')).toBe(
      lawGoKrPermalinkUrl('가상자산 이용자 보호 등에 관한 법률'),
    );
    expect(stableLawGoKrUrl('가상자산 이용자 보호 등에 관한 법률')).toContain('/법령/');
  });

  it('builds lsId URLs cleanly', () => {
    expect(lawGoKrLsIdUrl('014820')).toBe(
      'https://www.law.go.kr/lsInfoP.do?lsId=014820',
    );
  });

  it('normalizes spaces and brackets for lookup', () => {
    expect(normalizeLawNameKey('「인공 지능 기본법」')).toBe('인공지능기본법');
  });
});

describe('extractLawRefs canonical aliases', () => {
  it('deduplicates a known short title and full title without inventing an unknown law', async () => {
    const { extractLawRefs } = await import('./korean-law-explorer');
    expect(extractLawRefs('감염병예방법 및 「감염병의예방및관리에관한법률」')).toEqual(['감염병의예방및관리에관한법률']);
    expect(extractLawRefs('「새로운가상법」')).toEqual(['새로운가상법']);
  });
});

describe('filterLawsByQuery', () => {
  const law = (name: string, referencedBy: string[]) => ({
    name, cleanName: name, searchUrl: '', lawInfoUrl: '', status: 'enacted' as const, referencedBy,
  });
  const mapping = (patternId: string, topic: string, searchTerms: string[] = []) => ({
    patternId, topic, echoCategory: 'ai', confidence: 80, koreanAgency: [], echoText: '', laws: [], searchTerms,
  });
  const laws = [law('인공지능기본법', ['ai-1']), law('개인정보 보호법', ['pipa-1'])];
  const mappings = [mapping('ai-1', 'EU AI Act → Korea AI Basic Act'), mapping('pipa-1', 'GDPR → PIPA', ['data protection'])];

  it('returns every law for an empty query', async () => {
    const { filterLawsByQuery } = await import('./korean-law-explorer');
    expect(filterLawsByQuery(laws, mappings, '  ')).toHaveLength(2);
  });

  it('matches Korean law names', async () => {
    const { filterLawsByQuery } = await import('./korean-law-explorer');
    expect(filterLawsByQuery(laws, mappings, '인공지능').map(l => l.name)).toEqual(['인공지능기본법']);
  });

  it('matches English queries through the patterns that cite a law', async () => {
    const { filterLawsByQuery } = await import('./korean-law-explorer');
    expect(filterLawsByQuery(laws, mappings, 'AI Act').map(l => l.name)).toEqual(['인공지능기본법']);
    expect(filterLawsByQuery(laws, mappings, 'Data Protection').map(l => l.name)).toEqual(['개인정보 보호법']);
  });

  it('returns nothing when neither the law nor its patterns match', async () => {
    const { filterLawsByQuery } = await import('./korean-law-explorer');
    expect(filterLawsByQuery(laws, mappings, 'maritime')).toEqual([]);
  });
});
