import { HomeContent } from '@/components/HomeContent';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';

/* Evidence-tier ordering for featuring the best-documented echo first. */
const TIER_RANK: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

/* Candidates: verified, scored echoes whose matched terms actually appear in the text
   (so the highlight renders). Ranked by evidence tier first (A strongest), then
   confidence — the hero should be the best-documented case, not just the highest number.
   Computed at build time so HomeContent never pulls in enrichedPatterns. */
function pickFeatured(): EnrichedPattern | undefined {
  return [...enrichedPatterns]
    .filter(p => {
      if (!p.sourceVerified || p.confidence <= 0 || p.matchedConcepts.length === 0) return false;
      const g = (p.echoData?.original.text ?? p.globalText).toLowerCase();
      const k = p.echoData?.echo.text ?? p.koreanText;
      return p.matchedConcepts.some(
        c => (c.global && g.includes(c.global.toLowerCase())) || (c.korean && k.includes(c.korean))
      );
    })
    .sort(
      (a, b) =>
        (TIER_RANK[a.confidenceTier] - TIER_RANK[b.confidenceTier]) ||
        (b.confidence - a.confidence) ||
        (b.diffusionScore - a.diffusionScore)
    )[0];
}

export default function HomePage() {
  return <HomeContent featured={pickFeatured() ?? null} />;
}
