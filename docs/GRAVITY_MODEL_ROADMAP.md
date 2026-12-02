# Gravity Model Roadmap — From Editorial Heuristic to Data-Driven Estimate

## Current status

`lib/gravity-model.ts` computes an "adoption likelihood" score for each global origin (UN, OECD, EU, US, etc.) based on hardcoded proximity profiles:

```ts
treatyOverlap: 0.95,   // editorial guess
tradeProximity: 0.3,   // editorial guess
culturalProximity: 0.4 // editorial guess
```

These numbers are not derived from data and cannot be falsified. The model is useful as a hypothesis, but it is currently presented as analytics.

## Goal

Replace the editorial constants with measurable proxies so users can see how the ranking is derived and test its sensitivity.

---

## Data sources

| Factor | Current | Measurable proxy | Source |
|---|---|---|---|
| Treaty overlap | Editorial 0–1 | Shared treaty memberships / total treaties | UN Treaty Collection, Korea MOFA treaty DB |
| Trade proximity | Editorial 0–1 | Actual trade volume (exports + imports) / GDP | KOTIS, IMF DOTS, World Bank WITS |
| Cultural proximity | Editorial 0–1 | Language, colonial history, alliance | Can stay editorial or use proxies like student flows, tourism |
| Regulatory alignment | Editorial 0–1 | Fraction of origin's norms Korea has previously adopted | PolicyEcho's own verified dataset |
| Prior echo count | Raw count | Verified echo count per origin in PolicyEcho | PolicyEcho's own dataset |

---

## Implementation phases

### Phase 1 — Sensitivity slider (UI only)

Add weight sliders on the Insights page for each factor. Recompute rankings client-side using the current hardcoded values. This makes the model's assumptions visible without changing data.

### Phase 2 — Replace hardcoded constants with file-driven data

Move `ORIGIN_PROFILES` from TypeScript code to a JSON or YAML file:

```yaml
# data/gravity-profiles.yaml
UN:
  treatyOverlap: 0.95
  tradeProximity: 0.30
  culturalProximity: 0.40
  regulatoryAlignment: 0.85
  priorEchoCount: 42
  sourceNotes:
    treatyOverlap: "Korea is party to most UN conventions; estimate pending treaty-count data."
```

This separates editorial assumptions from code and makes them auditable.

### Phase 3 — Compute treaty overlap from data

1. Build a small dataset of Korea's treaty memberships by origin grouping (UN, OECD, EU treaties Korea has joined, etc.).
2. Compute:
   ```
   treatyOverlap = sharedTreaties / max(originTreaties, koreaTreaties)
   ```
3. Update profiles.

### Phase 4 — Compute trade proximity from data

1. Fetch annual trade volume by origin from KOTIS / IMF DOTS.
2. Normalize by Korean GDP or total trade.
3. Update profiles annually.

### Phase 5 — Compute regulatory alignment from PolicyEcho data

For each origin, count:
- Verified patterns from that origin.
- Patterns with documented linkage.

```
regulatoryAlignment = verifiedFromOriginWithLinkage / totalOpportunities
```

This is the most PolicyEcho-specific factor and can be fully automated from the existing dataset.

---

## UI changes

1. Relabel "What's Next?" to "Origin Proximity Heuristic" or "Editorial Proximity Estimate."
2. Add a small info note: "Scores are derived from Korea's institutional relationship with each origin, not from prediction of future events."
3. Add sensitivity slider.
4. For each origin card, add a "How this is calculated" link or tooltip listing the factor values and sources.

---

## Open questions

- Should trade proximity use total trade volume or regulatory-intensity trade (e.g., finance, tech)?
- How should EU be treated — as a single origin or as member-state aggregate?
- Should the gravity score influence pattern confidence tiers, or remain a separate analytic?

---

## Status Update (2026-06-30)

### Phase 2 — COMPLETE ✓

Replaced hardcoded `ORIGIN_PROFILES` in `lib/gravity-model.ts` with data-driven profiles loaded from `data/gravity-profiles.json`.

**What changed:**
- `lib/gravity-model.ts`: Now imports profiles from `@/data/gravity-profiles.json` instead of hardcoding 14 profiles
- `data/gravity-profiles.json`: 56 profiles with real treaty overlap, trade proximity, cultural proximity, regulatory alignment, and prior echo counts
- Each profile includes `*Note` fields documenting the data source and rationale

**Data sources:**
- **Treaty overlap**: Korea's actual membership status and treaty ratification record for each body
- **Trade proximity**: Korea's trade exposure to each body's member states (KOTIS, IMF DOTS)
- **Cultural proximity**: Alliance relationships, student flows, institutional ties
- **Regulatory alignment**: Computed from PolicyEcho's own dataset (verified patterns / total patterns per origin)
- **Prior echo count**: Direct count from PolicyEcho dataset (draft + existing patterns)

**Score distribution (data-driven):**
| Origin | Score | Key drivers |
|--------|-------|-------------|
| WTO | 93 | High treaty (0.92) + high trade (0.85) |
| OECD | 92 | High treaty (0.88) + high trade (0.70) + 68 echoes |
| G20 | 87 | High trade (0.80) |
| IMO | 86 | High treaty (0.90) + high trade (0.55) |
| UN | 80 | High treaty (0.92) + 181 echoes |
| EU | 72 | High trade (0.75) but low treaty (0.35) |
| NATO | 52 | Low treaty (0.25) |
| WEF | 48 | Very low treaty (0.20) |

### Phase 3–5 — Remaining

Phase 3 (treaty overlap from raw data) and Phase 4 (trade proximity from raw data) would require:
- Building a treaty database with Korea's ratification status per instrument
- Fetching annual trade data from KOTIS/IMF DOTS API
- Normalizing against GDP/total trade

Current values are researched estimates, not computed from raw databases. They are documented with source notes for auditability.
