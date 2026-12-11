import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/lib/locale-context';
import { KoreanLawExplorer } from './KoreanLawExplorer';

const lawMappings = JSON.parse(
  readFileSync(join(process.cwd(), 'public/law-mappings.json'), 'utf8'),
);

function renderExplorer() {
  return render(
    <LocaleProvider>
      <KoreanLawExplorer />
    </LocaleProvider>,
  );
}

async function search(term: string) {
  const input = await screen.findByRole('searchbox');
  fireEvent.change(input, { target: { value: term } });
}

describe('KoreanLawExplorer search', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ json: async () => lawMappings })),
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it('finds a law by its Korean name', async () => {
    renderExplorer();
    await waitFor(() => expect(screen.getAllByText('인공지능기본법').length).toBeGreaterThan(0));
    await search('인공지능');
    expect(screen.queryByText(/No laws match your filter/)).toBeNull();
    expect(screen.getAllByText('인공지능기본법').length).toBeGreaterThan(0);
  });

  it('finds laws from an English query through the patterns that cite them', async () => {
    renderExplorer();
    await waitFor(() => expect(screen.getAllByText('인공지능기본법').length).toBeGreaterThan(0));
    await search('artificial intelligence');
    expect(screen.queryByText(/No laws match your filter/)).toBeNull();
    expect(screen.getAllByText('인공지능기본법').length).toBeGreaterThan(0);
  });
});
