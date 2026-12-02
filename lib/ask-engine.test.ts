/**
 * Unit tests for the smart /ask layer: intent detection, rank fusion, family
 * synthesis, and the hybrid refusal rules. Retrieval-quality parity with the
 * Python evals lives in lib/ask-retriever.test.ts; these tests cover the pure
 * logic that sits on top.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AskRetriever } from '@/lib/ask-retriever';
import {
  OFF_TOPIC_FLOOR,
  SEMANTIC_RESCUE_COSINE,
  detectIntent,
  familyOf,
  fuseRanks,
  isMarginalMatch,
  smartAsk,
  summarizeFamily,
} from '@/lib/ask-engine';
import type { PatternListItem } from '@/lib/patterns-list';

const records: PatternListItem[] = JSON.parse(
  readFileSync(join(__dirname, '../public/patterns-list.json'), 'utf-8'),
);
const retriever = new AskRetriever(records);
const byId = new Map(records.map(r => [r.id, r]));

describe('detectIntent', () => {
  it.each<[string, string]>([
    ['What is weak or unverifiable in the NATO pattern?', 'weak'],
    ['이 패턴의 약점은 무엇인가요?', 'weak'],
    ['What sources support the CBDC pattern?', 'sources'],
    ['CBDC 패턴의 출처가 뭐죠?', 'sources'],
    ['Which came first, the global or Korean rule?', 'timeline'],
    ['글로벌 규범이 먼저였나요?', 'timeline'],
    ['How confident are you — what tier is this scored?', 'scored'],
    ['이 패턴의 신뢰도 등급은?', 'scored'],
    ['How did the influence flow into Korean law?', 'mechanism'],
    ['영향이 어떤 경로로 전달되었나요?', 'mechanism'],
    ['Why is the CBDC pattern in the matrix?', 'why'],
    ['CBDC 패턴 설명해줘', 'why'],
    // edge phrasings
    ['When was this pattern first adopted globally?', 'timeline'],
    ['Show me the primary source links', 'sources'],
    ['What are the weaknesses and gaps here?', 'weak'],
    ['What confidence grade did this get?', 'scored'],
  ])('%s → %s', (q, intent) => {
    expect(detectIntent(q)).toBe(intent);
  });
});

describe('fuseRanks', () => {
  it('an id ranked well by both lists beats single-list ids', () => {
    const a = records[0];
    const b = records[1];
    const c = records[2];
    const fused = fuseRanks(
      [{ score: 2, record: a }, { score: 1, record: b }],
      [{ id: b.id, score: 0.9 }, { id: c.id, score: 0.88 }],
      byId,
    );
    expect(fused[0].record.id).toBe(b.id); // rank 2 + rank 1 beats rank 1 alone
    expect(fused.map(h => h.record.id)).toContain(a.id);
    expect(fused.map(h => h.record.id)).toContain(c.id);
  });

  it('ignores semantic ids missing from the corpus', () => {
    const fused = fuseRanks([], [{ id: 'no-such-id', score: 0.99 }], byId);
    expect(fused).toEqual([]);
  });
});

describe('family synthesis', () => {
  it('groups sibling patterns of the same category with close scores', () => {
    const esg = records.filter(r => r.id.startsWith('esg')).slice(0, 3);
    expect(esg.length).toBeGreaterThanOrEqual(2);
    const hits = esg.map((record, i) => ({ score: 1 - i * 0.1, record }));
    const family = familyOf(hits);
    expect(family.length).toBe(esg.length);
    const summary = summarizeFamily(family);
    expect(summary.count).toBe(esg.length);
    expect(Object.values(summary.tiers).reduce((a, b) => a! + b!, 0)).toBe(esg.length);
  });

  it('excludes far-scoring or off-category hits', () => {
    const [a, b] = records.filter(r => r.id.startsWith('esg'));
    const other = records.find(r => r.echoCategory !== a.echoCategory)!;
    const family = familyOf([
      { score: 1.0, record: a },
      { score: 0.9, record: other }, // different category
      { score: 0.3, record: b }, // below 60% of top
    ]);
    expect(family.map(h => h.record.id)).toEqual([a.id]);
  });
});

describe('smartAsk', () => {
  it('refuses causal attribution, in Korean too', () => {
    expect(smartAsk(retriever, byId, 'Which Korean official personally decided to copy this?', null))
      .toEqual({ refused: true, reason: 'causal-attribution' });
    expect(smartAsk(retriever, byId, '어떤 장관이 이 의제를 법에 베끼라고 결정했나요?', null))
      .toEqual({ refused: true, reason: 'causal-attribution' });
  });

  it('refuses broadened causal phrasings (replicate/duplicate/instruct, role-less KO)', () => {
    for (const q of [
      'Did a specific lawmaker direct the ministry to replicate this rule?',
      'Did any official instruct staff to duplicate the EU directive?',
      '누가 이 규범을 법에 베끼라고 지시했나요?',
    ]) {
      expect(smartAsk(retriever, byId, q, null)).toEqual({ refused: true, reason: 'causal-attribution' });
    }
  });

  it('does NOT over-refuse legitimate agency/ratification questions as causal', () => {
    for (const q of [
      'Which ministry is responsible for the WTO implementation act?',
      'What agency implemented the AI labeling obligation?',
      'Did Korea ratify the CRC?',
      '어느 부처가 이 규범을 이행했나요?',
    ]) {
      const res = smartAsk(retriever, byId, q, null);
      expect(res.refused && res.reason === 'causal-attribution').toBe(false);
    }
  });

  it('keyword-only mode without semantic ranks', () => {
    const res = smartAsk(retriever, byId, 'Why is the CBDC digital currency pattern linked to its Korean source?', null);
    expect(res.refused).toBe(false);
    if (!res.refused) {
      expect(res.mode).toBe('keyword');
      expect(res.hits[0].record.id).toBe('cbdc-1');
    }
  });

  it('a confident semantic match rescues a keyword-refused query', () => {
    // terse/Korean questions keyword can't score still answer when e5 is sure.
    const res = smartAsk(retriever, byId, 'zzqqxx', [{ id: 'cbdc-1', score: SEMANTIC_RESCUE_COSINE + 0.02 }]);
    expect(res.refused).toBe(false);
    if (!res.refused) {
      expect(res.mode).toBe('hybrid');
      expect(res.hits[0].record.id).toBe('cbdc-1');
    }
  });

  it('a weak semantic top does NOT rescue off-topic (refuses)', () => {
    const res = smartAsk(retriever, byId, 'zzqqxx', [{ id: 'cbdc-1', score: SEMANTIC_RESCUE_COSINE - 0.05 }]);
    expect(res).toEqual({ refused: true, reason: 'weak-retrieval' });
  });

  it('semantic re-ranks within accepted keyword hits (hybrid mode)', () => {
    const res = smartAsk(
      retriever, byId,
      'Why is the ESG climate disclosure pattern linked to Korean rules?',
      [{ id: 'esg-mandate-1', score: 0.95 }, { id: 'esg-1', score: 0.9 }],
    );
    expect(res.refused).toBe(false);
    if (!res.refused) expect(res.mode).toBe('hybrid');
  });

  it('sibling questions synthesize a family', () => {
    const res = smartAsk(retriever, byId, 'Why is the ESG climate disclosure pattern linked to Korean rules?', null);
    expect(res.refused).toBe(false);
    if (!res.refused) {
      expect(res.family).not.toBeNull();
      expect(res.family!.count).toBeGreaterThanOrEqual(2);
    }
  });

  it('semantic ranking disambiguates a specific sibling over the general one', () => {
    // Keyword-only ranks the general digital-id-2 over komsco-pass-1; e5 puts the
    // specific record first (measured: komsco-pass-1 0.898 > digital-id-2 0.871).
    // With those semantic ranks, fusion must surface komsco-pass-1 at the top.
    const res = smartAsk(retriever, byId, 'digital ID mobile drivers license KOMSCO PASS', [
      { id: 'komsco-pass-1', score: 0.898 },
      { id: 'digital-id-2', score: 0.871 },
      { id: 'digitalid-1', score: 0.838 },
    ]);
    expect(res.refused).toBe(false);
    if (!res.refused) expect(res.hits[0].record.id).toBe('komsco-pass-1');
  });
});

describe('off-topic semantic veto', () => {
  it('refuses a keyword-marginal query when e5 agrees it is off-topic', () => {
    // "samsung galaxy phone price" — incidental keyword overlap (marginal on
    // keyword) + e5 top 0.780 (< floor) → both weak → refuse.
    const res = smartAsk(retriever, byId, 'samsung galaxy phone price', [
      { id: 'automotive-cyber-1', score: OFF_TOPIC_FLOOR - 0.02 },
    ]);
    expect(res).toEqual({ refused: true, reason: 'weak-retrieval' });
  });

  it('does NOT veto when e5 is above the floor (real marginal query, caveated instead)', () => {
    const res = smartAsk(retriever, byId, 'Korean immigration detention policy', [
      { id: 'detention-1', score: 0.858 },
    ]);
    expect(res.refused).toBe(false);
  });

  it('does NOT veto a confident keyword hit even if semantic dips', () => {
    // Strong keyword match (> marginal) must not be vetoed by a low semantic score.
    const res = smartAsk(retriever, byId, 'Why is the CBDC digital currency pattern linked to its Korean source?', [
      { id: 'cbdc-1', score: OFF_TOPIC_FLOOR - 0.1 },
    ]);
    expect(res.refused).toBe(false);
    if (!res.refused) expect(res.hits[0].record.id).toBe('cbdc-1');
  });
});

describe('isMarginalMatch', () => {
  it('flags a weak-but-answered keyword-only top hit', () => {
    const res = smartAsk(retriever, byId, 'Korean immigration detention policy', null);
    expect(res.refused).toBe(false);
    if (res.refused) throw new Error('Expected an answered retrieval fixture');
    // Pin the marginal score: source-note repairs can strengthen this real query.
    expect(isMarginalMatch({ ...res, hits: [{ ...res.hits[0], score: 0.679 }] })).toBe(true);
  });

  it('does not flag a strong keyword-only match', () => {
    const res = smartAsk(retriever, byId, 'Why is the CBDC digital currency pattern linked to its Korean source?', null);
    if (!res.refused) expect(isMarginalMatch(res)).toBe(false);
  });

  it('does not flag a semantic-rescued hybrid answer', () => {
    const res = smartAsk(retriever, byId, 'zzqqxx', [{ id: 'cbdc-1', score: SEMANTIC_RESCUE_COSINE + 0.02 }]);
    if (!res.refused) {
      expect(res.mode).toBe('hybrid');
      expect(isMarginalMatch(res)).toBe(false);
    }
  });
});
