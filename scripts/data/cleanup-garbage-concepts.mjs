#!/usr/bin/env node
// cleanup-garbage-concepts.mjs
// Remove URL-fragment entries from matchedConcepts and ensure at least 2 valid pairs.
// For patterns left with < 2 valid pairs, extract candidate terms from koreanText.
//
// Usage: node scripts/data/cleanup-garbage-concepts.mjs

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'stages/01_discovery/output/draft_patterns.json';

const data = JSON.parse(readFileSync(FILE, 'utf8'));
const patterns = Array.isArray(data) ? data : data.patterns;

let cleaned = 0;
let needsHumanReview = 0;

for (const p of patterns) {
  const concepts = p.matchedConcepts || [];
  const originalCount = concepts.length;

  // Filter out URL-fragment garbage
  const valid = concepts.filter(mc => {
    const k = (mc.korean || '').trim();
    const g = (mc.global || '').trim();
    return !k.startsWith('http') && !g.startsWith('http') && k.length > 0 && g.length > 0;
  });

  if (valid.length < originalCount) {
    p.matchedConcepts = valid;
    cleaned++;
  }

  // If we have < 2 valid pairs, try to extract from koreanText
  if (valid.length < 2) {
    const koreanText = p.koreanText || '';
    // Extract potential Korean terms: look for quoted terms, law names, key phrases
    const candidates = [];

    // Law names in 《》 or 「」
    const lawNames = koreanText.match(/[「《]([^》」]+)[》」]/g);
    if (lawNames) {
      for (const n of lawNames) {
        const clean = n.replace(/[「《》」]/g, '');
        if (clean.length >= 3) candidates.push(clean);
      }
    }

    // Significant Korean noun phrases (4+ chars, not already in matchedConcepts)
    const existingKorean = valid.map(mc => mc.korean);
    const phrases = koreanText.match(/[가-힣]{4,}(?:[가-힣\s]{0,8}[가-힣]{2,})?/g) || [];
    for (const phrase of phrases) {
      const trimmed = phrase.trim();
      if (trimmed.length >= 4 && !existingKorean.includes(trimmed) && !candidates.includes(trimmed)) {
        candidates.push(trimmed);
      }
    }

    // Add up to 2 candidates as new matchedConcepts pairs
    // For the global side, use the topic or agenda tag
    const globalFallback = p.topic || (p.agendaTags || [])[0] || 'global standard';
    for (let i = 0; i < Math.min(2, candidates.length); i++) {
      valid.push({
        global: globalFallback,
        korean: candidates[i]
      });
    }

    if (valid.length < 2) {
      needsHumanReview++;
    }

    p.matchedConcepts = valid;
  }
}

writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

console.log(`Cleaned URL fragments from ${cleaned} patterns`);
console.log(`Patterns still needing human review (< 2 valid pairs): ${needsHumanReview}`);
