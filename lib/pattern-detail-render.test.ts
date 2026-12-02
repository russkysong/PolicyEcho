import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import EchoEvidenceBriefSSR from '@/components/EchoEvidenceBriefSSR';
import PatternDetailClient from '@/app/pattern/[id]/PatternDetailClient';
import { getEnrichedPattern } from '@/lib/pattern-enrichment';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import { calculateEchoStrength } from '@/lib/pattern-relationships';
import { LocaleProvider } from '@/lib/locale-context';

function withLocale(ui: ReactElement) {
  return createElement(LocaleProvider, null, ui);
}

describe('pattern detail render (real EnrichedPattern)', () => {
  it('groups multiple WHO sources as global independently of the origin count', () => {
    const pattern = getEnrichedPattern('who-abortion-care-medical-1')!;
    const { container } = render(withLocale(createElement(PatternDetailClient, { id: pattern.id, pattern })));
    const aside = container.querySelector('aside')!;
    const globalGroup = within(aside).getByText('Global').parentElement!;
    const koreanGroup = within(aside).getByText('Korean').parentElement!;
    expect(within(globalGroup).getByRole('link', { name: /WHO Recommendations/ })).toBeInTheDocument();
    expect(within(koreanGroup).queryByRole('link', { name: /WHO Recommendations/ })).not.toBeInTheDocument();
    expect(within(koreanGroup).getByRole('link', { name: /NHRCK recommendation/ })).toBeInTheDocument();
  });
  it('EchoEvidenceBriefSSR emits verbatim quotes in static HTML for cbdc-1', () => {
    const pattern = getEnrichedPattern('cbdc-1')!;
    const brief = buildEchoEvidenceBrief(pattern);
    expect(brief.hasContent).toBe(true);
    expect(brief.globalQuote!.quote.length).toBeGreaterThanOrEqual(100);

    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
    expect(html).toContain('data-ssr-echo-brief="true"');
    expect(html).toContain('86% of responding central banks');
    expect(html).toContain('예금 토큰과 같은 다양한 민간 디지털 통화');
  });

  it('EchoEvidenceBriefSSR includes X discourse section for ai-1 (discovery only)', () => {
    const pattern = getEnrichedPattern('ai-1')!;
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
    expect(html).toContain('X / discourse discovery leads');
    expect(html).toContain('not tier evidence');
    expect(html).toContain('Article 50');
  });

  it('PatternDetailClient renders server brief slot without line-clamp-6', () => {
    const pattern = getEnrichedPattern('cbdc-1')!;
    const ssrBrief = createElement(EchoEvidenceBriefSSR, { pattern });
    const { container } = render(
      withLocale(
        createElement(PatternDetailClient, {
          id: 'cbdc-1',
          pattern,
          evidenceBrief: ssrBrief,
          echoStrength: calculateEchoStrength(pattern),
          categoryLabelEn: 'Finance',
          categoryLabelKo: '금융',
        }),
      ),
    );

    expect(container.innerHTML).not.toContain('line-clamp-6');
    const scoped = within(screen.getByTestId('echo-evidence-brief'));
    expect(scoped.getByRole('heading', { name: /Echo Evidence Brief/i })).toBeInTheDocument();
    expect(scoped.getByText(/86% of responding central banks/i)).toBeInTheDocument();
    expect(scoped.getAllByText(/예금 토큰/i).length).toBeGreaterThanOrEqual(1);
  });
});
