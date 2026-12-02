import { describe, expect, it } from 'vitest';
import { highlightQuery } from '@/lib/highlight-query';
import { renderToStaticMarkup } from 'react-dom/server';

describe('highlightQuery', () => {
  it('wraps matching tokens in mark elements', () => {
    const html = renderToStaticMarkup(
      <>{highlightQuery('CBDC digital currency in Korea', 'CBDC Korea')}</>,
    );
    expect(html).toContain('<mark');
    expect(html.toLowerCase()).toContain('cbdc');
    expect(html.toLowerCase()).toContain('korea');
  });

  it('returns plain text when query is empty or stopwords only', () => {
    expect(highlightQuery('hello world', '')).toBe('hello world');
    expect(highlightQuery('hello world', 'the and')).toBe('hello world');
  });
});
