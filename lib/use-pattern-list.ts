'use client';

/**
 * Runtime loader for the slim pattern list. The list is served as a static
 * asset at `/patterns-list.json` (written by scripts/data/export-patterns-json.ts to
 * public/) and fetched once per session, so it never enters the list pages'
 * First Load JS bundle. A module-level cached promise dedupes the fetch across
 * every component that mounts the hook.
 */

import { useState, useEffect } from 'react';
import type { PatternListItem } from '@/lib/patterns-list';

let cache: PatternListItem[] | null = null;
let inflight: Promise<PatternListItem[]> | null = null;

function loadPatternList(): Promise<PatternListItem[]> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch('/patterns-list.json')
      .then((r) => r.json())
      .then((d: PatternListItem[]) => {
        cache = d;
        return d;
      });
  }
  return inflight;
}

export function usePatternList(): { patterns: PatternListItem[]; loading: boolean } {
  const [patterns, setPatterns] = useState<PatternListItem[]>(cache ?? []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) {
      setPatterns(cache);
      setLoading(false);
      return;
    }
    let alive = true;
    loadPatternList().then((d) => {
      if (alive) {
        setPatterns(d);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  return { patterns, loading };
}
