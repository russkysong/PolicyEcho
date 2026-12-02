import { expect, it } from 'vitest';
import { buildPatternLawMappings } from './korean-law-explorer-build';

it('includes a named primary statute even when the description omits its name', () => {
  const mapping = buildPatternLawMappings().find(m => m.patternId === 'covid-1');
  expect(mapping?.laws.some(l => l.cleanName === '감염병의예방및관리에관한법률')).toBe(true);
});

it('resolves an explicit numeric primary law link from the existing statute index', () => {
  const mapping = buildPatternLawMappings().find(m => m.patternId === 'cybersecurity-1');
  expect(mapping?.laws.some(l => l.cleanName === '정보통신망이용촉진및정보보호등에관한법률')).toBe(true);
});
import { enrichedPatterns } from './pattern-enrichment';

it('retains every pattern even when a law has not been identified', () => {
  const mappings = buildPatternLawMappings();
  expect(mappings.map(m => m.patternId).sort()).toEqual(enrichedPatterns.map(p => p.id).sort());
  expect(mappings.find(m => m.patternId === 'nk-provocation-1')?.laws).toEqual([]);
});
