import { describe, expect, it } from 'vitest';
import { getEnrichedPattern } from './pattern-enrichment';
import { buildEchoEvidenceBrief } from './echo-evidence-brief';
import { EVIDENCE_LABELS } from './confidence-tier';

const ids = ['detention-1','nk-provocation-1','minamata-mercury-1','sendai-drr-1','unfccc-just-transition-1','un-energy-compacts-1','unfccc-renewable-1','iea-nuclear-renewables-1','irena-renewable-energy-1','un-plastics-treaty-korea-1','wada-prohibited-list-1','wada-abp-1','wada-compliance-1','imdrf-udi-mfds-notice','imo-solas-enforcement-decree','fsb-climate-stress-test-fsc','imf-fiscal-transparency-korea','cat-torture-1','who-water-quality-me-notice','eu-ai-act-korea','oecd-pillar2-globe-1','ottawa-mine-ban-1'];
describe('Previously missing primary source-note pairs', () => {
  it.each(ids)('%s exposes both recorded passages without certifying adoption', id => {
    const pattern = getEnrichedPattern(id)!;
    expect(pattern).toBeTruthy();
    const brief = buildEchoEvidenceBrief(pattern);
    expect(brief.hasContent).toBe(true);
    for (const quote of [brief.globalQuote, brief.koreanQuote]) {
      expect(quote?.quote.trim().length).toBeGreaterThan(0);
      expect(quote?.url).toMatch(/^https:\/\//);
    }
    expect(brief.temporal).toBe(pattern.evidenceScorecard.temporal);
    expect(brief.summaryEn).toContain(EVIDENCE_LABELS.temporal[brief.temporal].en);
  });
});
