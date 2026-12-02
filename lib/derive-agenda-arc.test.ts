import { describe, expect, it } from 'vitest';
import { deriveAgendaArc, deriveAgendaArcFromPattern, resolveAgendaArc } from '@/lib/derive-agenda-arc';
import type { EchoPattern } from '@/app/lib/echoPatterns';
import type { Pattern } from '@/lib/patterns';

const sample: EchoPattern = {
  id: 'test-arc-1',
  topic: 'Test Topic',
  slug: 'test-arc',
  category: 'finance',
  original: {
    text: 'The OECD issues transfer pricing guidelines that set the arm’s-length principle for multinationals. Later chapters refine documentation.',
    language: 'en',
  },
  echo: {
    text: '국제조세조정에 관한 법률이 이전가격 규정을 두고 OECD 지침에 정합한다.',
    language: 'ko',
  },
  matched_concepts: [{ global: 'arm’s-length', korean: '정상가격' }],
  origin: ['OECD'],
  korean_agency: ['국세청 (NTS)'],
  sources: [
    { label: 'OECD Transfer Pricing Guidelines', url: 'https://www.oecd.org/tax/transfer-pricing/' },
    { label: '국제조세조정에 관한 법률', url: 'https://www.law.go.kr/법령/국제조세조정에관한법률' },
  ],
  year_range: '2017 OECD TP Guidelines → 2020 Korea alignment → 2023 enforcement practice',
  soft_law_type: 'OECD Guidelines + Domestic Legislation',
  influence_mechanism: ['policy learning', 'standard-setting'],
  tags: ['oecd', 'tax'],
  verified: true,
  confidence: 90,
  last_updated: '2026-07-20',
};

describe('deriveAgendaArc', () => {
  it('structures purpose, origin, how, and stages from curated fields', () => {
    const arc = deriveAgendaArc(sample);
    expect(arc.provenance).toBe('derived');
    expect(arc.purpose).toMatch(/OECD|transfer pricing|arm/i);
    expect(arc.startedWhere).toContain('OECD');
    expect(arc.stages.length).toBeGreaterThanOrEqual(2);
  });

  it('prefers curated agenda_arc when present', () => {
    const curated = {
      ...sample,
      agenda_arc: {
        purpose: 'Curated purpose only',
        startedWhere: 'Curated where',
        startedHow: 'Curated how',
        stages: [{ kind: 'capability' as const, title: 'Cap', summary: 'S' }],
      },
    };
    const resolved = resolveAgendaArc(curated)!;
    expect(resolved.provenance).toBe('curated');
    expect(resolved.purpose).toBe('Curated purpose only');
  });

  it('falls back to Pattern fields when no EchoPattern', () => {
    const pattern: Pattern = {
      id: 'solo-1',
      topic: 'Solo',
      globalText: 'A global standard arrives first. Detail follows.',
      globalTextKo: '글로벌 표준이 먼저 온다.',
      koreanText: '한국이 뒤따른다.',
      agendaTags: ['OECD'],
      relatedKeywords: [],
      globalSource: 'https://example.com/g',
      koreanSource: 'https://www.law.go.kr/x',
      koreanSourceLabelKo: '관련 법률',
      date: '2020 global → 2024 Korea',
      similarityHint: 'OECD → Korea',
      sourceVerified: true,
    };
    const arc = deriveAgendaArcFromPattern(pattern);
    expect(arc.provenance).toBe('derived');
    expect(arc.stages.length).toBeGreaterThanOrEqual(2);
  });
});
