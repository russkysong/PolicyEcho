/**
 * Shared token + IDF keyword search over pattern list items.
 *
 * Same scoring model as AskRetriever (exact token + 5-char prefix soft match),
 * with a broader haystack that includes searchAliases, agencies, and both
 * language bodies — so Tracker and ⌘K stay consistent with discourse terms.
 */

import { tokens } from '@/lib/ask-retriever';
import type { PatternListItem } from '@/lib/patterns-list';

export type KeywordHit = {
  score: number;
  matched: number;
  record: PatternListItem;
};

type Indexed = {
  record: PatternListItem;
  toks: Set<string>;
  prefixes: Set<string>;
};

/** Fields indexed for Tracker / ⌘K / Ask alias coverage. */
export function patternIndexText(r: PatternListItem): string {
  return [
    r.id.replace(/-/g, ' '),
    r.topic,
    r.echoTitle ?? '',
    r.echoCategory,
    r.globalText,
    r.globalTextKo,
    r.koreanText,
    r.date,
    r.similarityHint,
    r.koreanSourceLabelKo,
    r.agendaTags.join(' '),
    r.relatedKeywords.join(' '),
    (r.searchAliases ?? []).join(' '),
    r.matchedConcepts.map((m) => `${m.global} ${m.korean}`).join(' '),
    r.koreanAgency.join(' '),
    r.influenceMechanism.join(' '),
    r.softLawType,
    (r.verificationNotes ?? []).join(' '),
    r.purpose ?? '',
    r.purposeKo ?? '',
    r.startedWhere ?? '',
  ].join(' ');
}

export class PatternKeywordIndex {
  private indexed: Indexed[];
  private df = new Map<string, number>();

  constructor(records: PatternListItem[]) {
    this.indexed = records.map((r) => {
      const toks = new Set(tokens(patternIndexText(r)));
      const prefixes = new Set(
        [...toks].filter((t) => t.length >= 5).map((t) => t.slice(0, 5)),
      );
      return { record: r, toks, prefixes };
    });
    for (const { toks } of this.indexed) {
      for (const t of toks) this.df.set(t, (this.df.get(t) ?? 0) + 1);
    }
  }

  /** Score every pattern; omit zero-score entries. */
  scoreAll(query: string): Map<string, { score: number; matched: number }> {
    const out = new Map<string, { score: number; matched: number }>();
    for (const hit of this.search(query, Number.POSITIVE_INFINITY)) {
      out.set(hit.record.id, { score: hit.score, matched: hit.matched });
    }
    return out;
  }

  search(query: string, k = 20): KeywordHit[] {
    const q = new Set(tokens(query));
    if (q.size === 0) return [];

    const scored: KeywordHit[] = [];
    for (const { record, toks, prefixes } of this.indexed) {
      let score = 0;
      let matched = 0;
      for (const t of q) {
        if (toks.has(t)) {
          score += 1.0 / (1.0 + Math.log(1 + (this.df.get(t) ?? 0)));
          matched += 1;
        } else if (t.length >= 5 && prefixes.has(t.slice(0, 5))) {
          score += 0.5 / (1.0 + Math.log(1 + (this.df.get(t) ?? 1)));
          matched += 1;
        }
      }
      if (score > 0) scored.push({ score, matched, record });
    }
    scored.sort((a, b) => b.score - a.score || b.matched - a.matched);
    return Number.isFinite(k) ? scored.slice(0, k) : scored;
  }
}
