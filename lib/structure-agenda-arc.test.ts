import { describe, expect, it } from 'vitest';
import { structureAgendaArc, structureFromPattern } from '@/lib/structure-agenda-arc';
import type { Pattern } from '@/lib/patterns';

describe('structureAgendaArc', () => {
  it('expands arrow timelines into ordered stages with endpoint sources', () => {
    const arc = structureAgendaArc({
      id: 'oecd-transfer-pricing-1',
      topic: 'OECD Transfer Pricing Guidelines → Korea',
      globalText:
        'The OECD Transfer Pricing Guidelines set the arm’s-length principle for multinationals. Updates refine documentation.',
      globalTextKo: 'OECD 이전가격 지침은 정상가격 원칙을 정한다.',
      koreanText: '국제조세조정에 관한 법률이 이전가격 규정을 둔다.',
      origin: ['OECD'],
      agencies: ['국세청'],
      softLawType: 'OECD Guidelines + Domestic Legislation',
      mechanisms: ['policy learning'],
      timeline: '1995 OECD TP Guidelines → 2022 OECD update → 2023 Korea TP documentation rules',
      globalSource: 'https://www.oecd.org/tax/transfer-pricing/',
      koreanSource: 'https://www.law.go.kr/법령/국제조세조정에관한법률',
      koreanSourceLabel: '국제조세조정에 관한 법률',
      similarityHint: 'arm’s-length → 이전가격',
    });
    expect(arc.stages.length).toBeGreaterThanOrEqual(3);
    expect(arc.stages[0].sourceUrl).toContain('oecd.org');
    expect(arc.stages[arc.stages.length - 1].sourceUrl).toContain('law.go.kr');
    expect(arc.purpose).toMatch(/arm|Transfer Pricing|OECD/i);
    expect(arc.purposeKo).toMatch(/이전가격|정상가격/);
    expect(arc.koreanPurposeKo).toMatch(/국제조세조정|이전가격/);
    expect(arc.koreanPurpose).toBeTruthy();
    expect(arc.koreanPurpose).not.toMatch(/Korean instruments frame the echo as/i);
    expect(arc.reasoningEcho).toMatch(/Observed framing|arm|Transfer Pricing/i);
    expect(arc.reasoningEcho).not.toMatch(/policy implementation\. Not a claim/i);
    expect(arc.stages.some((s) => s.side === 'global')).toBe(true);
    expect(arc.stages.some((s) => s.side === 'korean')).toBe(true);
  });

  it('prepends capability only when pattern text already states it', () => {
    const withAi = structureAgendaArc({
      id: 'ai-x',
      topic: 'AI labeling',
      globalText: 'Artificial intelligence systems generate media that regulators later label.',
      koreanText: '인공지능 라벨링',
      origin: ['EU'],
      agencies: ['과기부'],
      timeline: '2024 EU AI Act → 2025 Korea AI Basic Act',
      globalSource: 'https://example.com/g',
      koreanSource: 'https://www.law.go.kr/x',
    });
    expect(withAi.stages[0].kind).toBe('capability');

    const taxOnly = structureAgendaArc({
      id: 'tax-x',
      topic: 'VAT',
      globalText: 'OECD VAT guidelines address cross-border services.',
      koreanText: '부가가치세법',
      origin: ['OECD'],
      agencies: ['국세청'],
      timeline: '2016 OECD VAT Guidelines → 2015 Korea electronic services VAT',
      globalSource: 'https://example.com/g',
      koreanSource: 'https://www.law.go.kr/x',
    });
    expect(taxOnly.stages.some((s) => s.kind === 'capability')).toBe(false);
  });

  it('structures from Pattern date chains', () => {
    const pattern: Pattern = {
      id: 'wada-code-1',
      topic: 'WADA Code → Korea Anti-Doping Act',
      globalText: 'The WADA World Anti-Doping Code sets global anti-doping standards.',
      globalTextKo: 'WADA 코드',
      koreanText: '국민체육진흥법 등 도핑 금지 체계',
      agendaTags: ['WADA'],
      relatedKeywords: [],
      globalSource: 'https://www.wada-ama.org/',
      koreanSource: 'https://www.law.go.kr/x',
      koreanSourceLabelKo: '관련 법률',
      date: '2003 WADA Code first adopted → 2006 KADA established → 2021 Korea Anti-Doping Act',
      similarityHint: 'WADA → KADA',
      sourceVerified: true,
    };
    const arc = structureFromPattern(pattern);
    expect(arc.stages.length).toBeGreaterThanOrEqual(3);
    expect(arc.koreanPurposeKo).toMatch(/도핑|국민체육/);
    expect(arc.reasoningEcho).toMatch(/WADA → KADA|Observed framing/i);
  });

  it('omits purposeKo when globalTextKo is a copy of koreanText', () => {
    const korean =
      '대한민국은 IMF FSAP 평가를 정기적으로 수검하고 있으며, 금융시스템 안정성을 인정받았다.';
    const arc = structureAgendaArc({
      id: 'imf-fsap-collision',
      topic: 'IMF FSAP → Korea',
      globalText:
        "The IMF's Financial Sector Assessment Program provides in-depth analysis of a country's financial system.",
      globalTextKo: korean,
      koreanText: korean,
      origin: ['IMF'],
      agencies: ['금융위원회'],
      timeline: '2013 IMF FSAP → 2020 Korea FSAP update',
      globalSource: 'https://www.imf.org/',
      koreanSource: 'https://www.law.go.kr/x',
      similarityHint: 'FSAP → 금융부문평가',
    });
    expect(arc.purposeKo).toBeUndefined();
    expect(arc.koreanPurposeKo).toMatch(/FSAP|금융/);
    expect(arc.reasoningEcho).toMatch(/FSAP|Observed framing/i);
  });

  it('ignores thin similarity hints and still marks a Korean stage', () => {
    const arc = structureAgendaArc({
      id: 'thin-hint',
      topic: 'Global standard → Korea Act',
      globalText: 'A global soft-law instrument sets cross-border standards for market actors.',
      globalTextKo: '글로벌 연성규범이 시장 행위자 기준을 정한다.',
      koreanText: '국내법은 해당 기준을 반영하여 사업자 의무와 감독 권한을 규정한다.',
      origin: ['OECD'],
      agencies: ['기획재정부'],
      timeline: '2020 Global standard → 2022 Korea Act',
      globalSource: 'https://example.com/g',
      koreanSource: 'https://www.law.go.kr/x',
      koreanSourceLabel: '관련 법률',
      similarityHint: 'policy implementation',
    });
    expect(arc.reasoningEcho).not.toMatch(/policy implementation/i);
    expect(arc.reasoningEcho).toMatch(/Global standard|Korea Act|framing/i);
    expect(arc.koreanPurpose).not.toMatch(/frame the echo as/i);
    expect(arc.stages.some((s) => s.side === 'korean')).toBe(true);
  });
});
