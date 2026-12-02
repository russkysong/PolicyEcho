import { describe, expect, it } from 'vitest';
import { CURATED_AGENDA_ARCS } from '@/lib/agenda-arcs-curated-batch';
import { resolveAgendaArc } from '@/lib/derive-agenda-arc';

describe('CURATED_AGENDA_ARCS batch', () => {
  it('covers the high-confidence promotion set', () => {
    expect(Object.keys(CURATED_AGENDA_ARCS).length).toBeGreaterThanOrEqual(20);
    expect(CURATED_AGENDA_ARCS['oecd-transfer-pricing-1']?.stages.length).toBeGreaterThanOrEqual(2);
    expect(CURATED_AGENDA_ARCS['fsb-crypto-1']?.stages.some((s) => s.kind === 'capability')).toBe(
      true,
    );
  });

  it('resolves batch entries as curated', () => {
    const resolved = resolveAgendaArc(undefined, {
      id: 'oecd-transfer-pricing-1',
      topic: 'OECD TP',
      globalText: 'The OECD Transfer Pricing Guidelines set the arm’s-length principle.',
      globalTextKo: 'OECD 이전가격 지침',
      koreanText: '국제조세조정에 관한 법률이 이전가격 규정을 둔다.',
      agendaTags: ['OECD'],
      relatedKeywords: [],
      globalSource: 'https://example.com',
      koreanSource: 'https://example.com',
      koreanSourceLabelKo: 'x',
      date: '2020',
      similarityHint: 'arm’s-length echo',
      sourceVerified: true,
    });
    expect(resolved?.provenance).toBe('curated');
    expect(resolved?.purpose).toMatch(/arm/i);
    expect(resolved?.koreanPurpose).toBeTruthy();
    expect(resolved?.koreanPurposeKo).toMatch(/이전가격|국제조세/);
    expect(resolved?.reasoningEcho).toBeTruthy();
  });

  it('resolves promoted remainder entries as curated', () => {
    const resolved = resolveAgendaArc(undefined, {
      id: 'covid-1',
      topic: 'WHO PHEIC → Korea',
      globalText: 'x',
      globalTextKo: 'x',
      koreanText: 'x',
      agendaTags: ['WHO'],
      relatedKeywords: [],
      globalSource: 'https://example.com',
      koreanSource: 'https://example.com',
      koreanSourceLabelKo: 'x',
      date: '2020',
      similarityHint: 'x',
      sourceVerified: true,
    });
    expect(resolved?.provenance).toBe('curated');
    expect(resolved?.stages.length).toBeGreaterThanOrEqual(1);
  });
});
