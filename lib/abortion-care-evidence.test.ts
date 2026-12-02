import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import EchoEvidenceBriefSSR from '@/components/EchoEvidenceBriefSSR';
import { buildEchoEvidenceBrief } from './echo-evidence-brief';
import { exportPatternsCsv, exportPatternsJson, generatePatternMarkdown } from './export-utils';
import { getEnrichedPattern } from './pattern-enrichment';
import { suggestConcepts } from './concept-suggester';

const id = 'who-abortion-care-medical-1';

describe('Abortion-care primary evidence', () => {
  it('compares the WHO recommendation with the attached government plan', () => {
    const p = getEnrichedPattern(id)!;
    expect(p.globalText).toContain('Recommendation 27');
    expect(p.koreanText).toContain('허가·심사');
    expect(p.koreanText).toContain('63일(9주)');
    expect(p.koreanText).toContain('2년간');
    expect(p.matchedConcepts).not.toEqual(expect.arrayContaining([
      expect.objectContaining({ korean: expect.stringMatching(/전재|저작권/) }),
    ]));
    expect(p.quoteBank!.korean.every(q => !/전재하여 제공|공공누리/.test(q.text))).toBe(true);
    expect(p.quoteBank!.korean.some(q => q.url?.includes('fileId=198554343') && q.ref?.includes('p. 2'))).toBe(true);
  });

  it('records publication order and keeps the NHRCK bridge separate from adoption', () => {
    const p = getEnrichedPattern(id)!;
    expect(p.echoTimeline?.global?.dateLabel).toBe('2022.03.08');
    expect(p.echoTimeline?.korean?.dateLabel).toBe('2026.09.16');
    expect(p.confidenceTier).toBe('C');
    expect(p.evidenceScorecard.semantic).toBe('moderate');
    expect(p.echoData?.notes).toContain('does not cite WHO or the NHRCK recommendation');
    const stages = p.agendaArc!.stages;
    expect(stages.every(s => Boolean(s.sourceUrl))).toBe(true);
    expect(stages.find(s => s.where === 'NHRCK')?.summary).toContain('WHO');
    expect(stages.some(s => s.year?.includes('2017'))).toBe(false);
  });

  it('exports substantive evidence, the bridge and the limits of the dated plan', () => {
    const md = generatePatternMarkdown(id, true)!;
    expect(md).toContain('NHRCK');
    expect(md).toContain('2026.09.16');
    expect(md).toContain('under examination');
    expect(md).not.toContain('84%');
    expect(md).not.toContain('2027');
    expect(md).not.toMatch(/공공누리|전재하여 제공/);
  });

  it('carries the curated assessment and primary links into CSV and JSON downloads', () => {
    const row = JSON.parse(exportPatternsJson()).find((p: { id: string }) => p.id === id);
    expect(row.confidenceTier).toBe('C');
    expect(row.evidenceScorecard.linkage).toBe('none');
    expect(row.evidenceNotes).toContain('under examination');
    expect(row.sources.some((s: { url: string }) => s.url.includes('fileId=198554343'))).toBe(true);
    const [header, ...rows] = exportPatternsCsv(true).split('\n');
    expect(header).toContain('confidence_tier,evidence_scorecard,evidence_notes,sources');
    const csvRecord = rows.find(row => row.startsWith(id + ','));
    expect(csvRecord).toContain(',C,');
    expect(csvRecord).toContain('under examination');
    expect(csvRecord).toContain('fileId=198554343');
  });
});

describe('Evidence coherence safeguards', () => {
  it('does not manufacture a chronology when timing is unknown', () => {
    const base = getEnrichedPattern(id)!;
    const pattern = { ...base, evidenceScorecard: { ...base.evidenceScorecard, temporal: 'unclear' as const } };
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern }));
    expect(html).toContain('Timing unclear');
    expect(html).not.toContain('Global agenda precedes');
  });

  it('rejects sentence-length matches without shared concepts', () => {
    expect(suggestConcepts('Aim to is not a duty.', '보도자료 본문은 이 캐시에 없다.')).toEqual([]);
    expect(suggestConcepts('Digital privacy protects personal information.', '디지털 개인정보 보호 정책을 시행합니다.').length).toBeGreaterThan(0);
  });

  it('renders source notes without blanket source-status labels', () => {
    const brief = buildEchoEvidenceBrief(getEnrichedPattern(id)!);
    const html = renderToStaticMarkup(createElement(EchoEvidenceBriefSSR, { pattern: getEnrichedPattern(id)! }));
    expect(html).not.toContain(['un', 'verified'].join(''));
    expect(brief.summaryEn).not.toContain('wording has not been verified');
  });
});
