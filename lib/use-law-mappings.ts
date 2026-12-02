'use client';

// Runtime fetch of the precomputed Korean-law mappings (public/law-mappings.json)
// so the ~220 kB payload stays out of the /laws first-load bundle. Cached at
// module level so it fetches once per session. Mirrors usePatternList().
import { useState, useEffect } from 'react';
import type { LawMappingsData } from '@/lib/korean-law-explorer';

let cache: LawMappingsData | null = null;
let inflight: Promise<LawMappingsData> | null = null;

function loadLawMappings(): Promise<LawMappingsData> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch('/law-mappings.json')
      .then((r) => r.json())
      .then((d: LawMappingsData) => { cache = d; return d; });
  }
  return inflight;
}

export function useLawMappings(): { data: LawMappingsData | null; loading: boolean } {
  const [data, setData] = useState<LawMappingsData | null>(cache);
  const [loading, setLoading] = useState(!cache);
  useEffect(() => {
    if (cache) { setData(cache); setLoading(false); return; }
    let alive = true;
    loadLawMappings().then((d) => { if (alive) { setData(d); setLoading(false); } });
    return () => { alive = false; };
  }, []);
  return { data, loading };
}
