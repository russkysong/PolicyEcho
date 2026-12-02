import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import EchoEvidenceBriefSSR from '@/components/EchoEvidenceBriefSSR';
import { getEnrichedPattern } from '@/lib/pattern-enrichment';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import { PILOT_PATTERN_IDS } from '@/lib/pilot-patterns';

describe('EchoEvidenceBrief SSR HTML', () => {
  it('cbdc-1 static markup contains BIS and BOK source notes (>100 chars)', () => {
    const pattern = getEnrichedPattern('cbdc-1')!;
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));

    expect(html).toContain('data-ssr-echo-brief="true"');
    expect(html).toContain('Echo Evidence Brief');
    expect(html).not.toContain('data-verbatim-quote');
    expect(html).not.toContain('then adopted Korean text');
    expect(html).toContain('Global precedent precedes Korea');
    expect(html).toContain('Echo pathway');
    expect(html).toContain('Vocabulary bridge');
    expect(html).toContain('86% of responding central banks');
    expect(html).toContain('예금 토큰과 같은 다양한 민간 디지털 통화들을 아우를 수 있는 디지털화폐 네트워크를 시범 구축하였습니다');

    const globalMatch = html.match(/data-source-note="global"[^>]*>([^<]+)</);
    const koreanMatch = html.match(/data-source-note="korean"[^>]*>([^<]+)</);
    expect(globalMatch?.[1]?.trim().length).toBeGreaterThanOrEqual(100);
    expect(koreanMatch?.[1]?.trim().length).toBeGreaterThanOrEqual(100);
  });

  it('ai-1 static markup contains EU AI Act Article 50 source note', () => {
    const pattern = getEnrichedPattern('ai-1')!;
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));

    expect(html).toContain('Article 50(2)');
    expect(html).toContain('machine-readable format and detectable as artificially generated or manipulated');
  });

  it('all pilot patterns emit SSR brief with substantive global quotes', () => {
    for (const id of PILOT_PATTERN_IDS) {
      const pattern = getEnrichedPattern(id)!;
      const brief = buildEchoEvidenceBrief(pattern);
      expect(brief.hasContent, `${id} missing brief content`).toBe(true);

      const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
      expect(html, `${id} missing SSR marker`).toContain('data-ssr-echo-brief="true"');
      expect(html.length, `${id} SSR HTML too short`).toBeGreaterThan(500);
    }
  });
});
describe('Missing passage evidence', () => {
  it('shows an explicit gap when both primary passages are not recorded', () => {
    const base = getEnrichedPattern('nk-provocation-1')!;
    const pattern = { ...base, id: '__missing_primary_passages__', quoteBank: undefined, mechanisticEvidence: undefined };
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
    expect(html).toContain('Primary passages are not recorded for both sides');
  });
});

it('shows short source notes instead of declaring the passages missing', () => {
  const base = getEnrichedPattern('nk-provocation-1')!;
  const pattern = { ...base, id: '__short_source_notes__', quoteBank: {
    global: [{ text: 'Short global passage.', url: 'https://www.un.org/' }],
    korean: [{ text: '짧은 한국 원문.', url: 'https://www.law.go.kr/법령/개인정보보호법' }],
  }};
  const brief = buildEchoEvidenceBrief(pattern);
  expect(brief.hasContent).toBe(true);
  expect(brief.globalQuote?.quote).toBe('Short global passage.');
  expect(brief.koreanQuote?.quoteKo).toBe('짧은 한국 원문.');
});

it('preserves quote-bank sides when hosting domains differ from the evidence side', () => {
  const base = getEnrichedPattern('nk-provocation-1')!;
  const globalText = 'Global instrument reproduced by a Korean primary publisher.';
  const koreanText = 'Korean national statement hosted by an international organisation.';
  const pattern = { ...base, id: '__cross_host_source_notes__', quoteBank: {
    global: [{ text: globalText, url: 'https://www.law.go.kr/example' }],
    korean: [{ text: koreanText, url: 'https://www.opcw.org/example.pdf' }],
  }};
  const brief = buildEchoEvidenceBrief(pattern);
  expect(brief.hasContent).toBe(true);
  expect(brief.globalQuote?.quote).toBe(globalText);
  expect(brief.koreanQuote?.quote).toBe(koreanText);
});
