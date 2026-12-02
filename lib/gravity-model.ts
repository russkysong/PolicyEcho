/**
 * Gravity Model of Legal Diffusion
 *
 * Predicts the likelihood that Korea adopts a global governance norm
 * based on Korea's relational attributes with the norm's origin.
 *
 * Inspired by: Bradford, Chilton & Linos (2024) — Dynamic Diffusion
 * (Journal of International Economic Law)
 *
 * Proximity factors (normalized 0–1):
 *   - Treaty membership overlap
 *   - Trade volume / economic ties
 *   - Geographic / cultural proximity
 *   - Regulatory tradition alignment
 *   - Historical pattern of prior echoes
 *
 * DATA-DRIVEN (Phase 2+): Profiles are loaded from data/gravity-profiles.json
 * which contains real treaty, trade, and echo-count data for ~50 bodies.
 * See docs/GRAVITY_MODEL_ROADMAP.md for methodology and data sources.
 */

import gravityProfiles from '@/data/gravity-profiles.json';

interface OriginProfile {
  id: string;
  name: string;
  nameKo: string;
  treatyOverlap: number;      // 0–1: shared treaty memberships
  tradeProximity: number;     // 0–1: economic integration
  culturalProximity: number;  // 0–1: language, colonial history, alliance
  regulatoryAlignment: number; // 0–1: prior adoption of origin's norms
  priorEchoCount: number;     // raw count of prior echoes from this origin
  treatyOverlapNote?: string;
  tradeProximityNote?: string;
  culturalProximityNote?: string;
  regulatoryAlignmentNote?: string;
}

// Type-safe cast of the JSON import
const ORIGIN_PROFILES: Record<string, OriginProfile> = gravityProfiles as Record<string, OriginProfile>;

function matchOrigin(originTag: string): OriginProfile | undefined {
  const key = originTag.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // Direct match
  if (ORIGIN_PROFILES[key]) return ORIGIN_PROFILES[key];
  
  // Fuzzy match: check if key contains a profile id or vice versa
  for (const [id, profile] of Object.entries(ORIGIN_PROFILES)) {
    if (key.includes(id) || id.includes(key)) return profile;
  }
  
  return undefined;
}

export interface GravityScore {
  origin: string;
  originName: string;
  originNameKo: string;
  score: number; // 0–100
  factors: {
    treatyOverlap: number;
    tradeProximity: number;
    culturalProximity: number;
    regulatoryAlignment: number;
    priorEchoBonus: number;
  };
}

export function computeGravityScore(originTags: string[]): GravityScore[] {
  const results: GravityScore[] = [];
  for (const tag of originTags) {
    const profile = matchOrigin(tag);
    if (!profile) {
      // Unknown origin — assign neutral baseline
      results.push({
        origin: tag,
        originName: tag,
        originNameKo: tag,
        score: 35,
        factors: { treatyOverlap: 0.3, tradeProximity: 0.3, culturalProximity: 0.2, regulatoryAlignment: 0.2, priorEchoBonus: 0 },
      });
      continue;
    }

    const priorEchoBonus = Math.min(profile.priorEchoCount * 0.02, 0.25); // cap at 0.25

    const weighted =
      profile.treatyOverlap * 0.25 +
      profile.tradeProximity * 0.25 +
      profile.culturalProximity * 0.10 +
      profile.regulatoryAlignment * 0.25 +
      priorEchoBonus;

    results.push({
      origin: tag,
      originName: profile.name,
      originNameKo: profile.nameKo,
      score: Math.round(weighted * 100),
      factors: {
        treatyOverlap: Math.round(profile.treatyOverlap * 100),
        tradeProximity: Math.round(profile.tradeProximity * 100),
        culturalProximity: Math.round(profile.culturalProximity * 100),
        regulatoryAlignment: Math.round(profile.regulatoryAlignment * 100),
        priorEchoBonus: Math.round(priorEchoBonus * 100),
      },
    });
  }
  return results.sort((a, b) => b.score - a.score);
}

/**
 * Predict which patterns (by origin) are most likely to echo next.
 */
export function predictNextEchoes(pendingOrigins: string[]): GravityScore[] {
  return computeGravityScore(pendingOrigins);
}
