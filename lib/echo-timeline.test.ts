import { describe, expect, it } from 'vitest';
import {
  buildEchoTimeline,
  extractYearHits,
  parseEchoYears,
} from '@/lib/echo-timeline';

describe('extractYearHits', () => {
  it('extracts years with optional month/day labels', () => {
    const hits = extractYearHits('Signed 2020.03.15 then 2024 Korea');
    expect(hits.map((h) => ({ year: h.year, dateLabel: h.dateLabel }))).toEqual([
      { year: 2020, dateLabel: '2020.03.15' },
      { year: 2024, dateLabel: undefined },
    ]);
  });

  it('ignores years outside the forensic window', () => {
    expect(extractYearHits('1980 legacy · 2040 future')).toEqual([]);
  });
});

describe('parseEchoYears', () => {
  it('prefers an explicit temporal pack over free text', () => {
    expect(
      parseEchoYears('2010 → 2020', undefined, { globalYear: 1970, koreanYear: 1984 }),
    ).toEqual({
      globalYear: 1970,
      globalDateLabel: undefined,
      koreanYear: 1984,
      koreanDateLabel: undefined,
    });
  });

  it('splits arrow forms into global then Korean', () => {
    // Years must fall in extractYearHits window (1990–2035).
    expect(parseEchoYears('2020 framework → 2024 Korea statute')).toEqual({
      globalYear: 2020,
      globalDateLabel: undefined,
      koreanYear: 2024,
      koreanDateLabel: undefined,
    });
  });

  it('uses first and last year when there is no arrow', () => {
    expect(parseEchoYears('Paris 2015 Seoul 2020 NDC 2023')).toMatchObject({
      globalYear: 2015,
      koreanYear: 2023,
    });
  });

  it('mirrors a single year onto both sides', () => {
    expect(parseEchoYears('2021 framework')).toMatchObject({
      globalYear: 2021,
      koreanYear: 2021,
    });
  });
});

describe('buildEchoTimeline', () => {
  it('computes lagYears from explicit packs', () => {
    const model = buildEchoTimeline({
      date: 'ignored when explicit set',
      globalSource: 'https://example.org/global',
      koreanSource: 'https://law.go.kr/법령/예',
      explicit: { globalYear: 1970, koreanYear: 1984, firstKoreanMention: '1984 accession' },
    });
    expect(model.global?.year).toBe(1970);
    expect(model.korean?.year).toBe(1984);
    expect(model.lagYears).toBe(14);
    expect(model.firstKoreanMention).toBe('1984 accession');
    expect(model.global?.url).toBe('https://example.org/global');
    expect(model.korean?.url).toBe('https://law.go.kr/법령/예');
  });

  it('returns null lag when only one side is known', () => {
    const model = buildEchoTimeline({
      globalSource: 'https://example.org/g',
      koreanSource: 'https://example.org/k',
      explicit: { globalYear: 2000 },
    });
    expect(model.global?.year).toBe(2000);
    expect(model.korean).toBeNull();
    expect(model.lagYears).toBeNull();
  });
});
