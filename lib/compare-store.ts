'use client';

import { useCallback, useState, useEffect } from 'react';

const STORAGE_KEY = 'policyecho-compare-ids';
const MAX_COMPARE = 3;

function readIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveIds(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_COMPARE)));
  } catch { /* ignore */ }
}

export function useCompareIds(): {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
  canAdd: boolean;
} {
  const [ids, setIds] = useState<string[]>([]);

  // Hydrate from localStorage on mount only
  useEffect(() => {
    const stored = readIds();
    if (stored.length > 0) setIds(stored);
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((current) => {
      if (current.includes(id)) {
        const next = current.filter((x) => x !== id);
        saveIds(next);
        return next;
      }
      if (current.length < MAX_COMPARE) {
        const next = [...current, id];
        saveIds(next);
        return next;
      }
      return current;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setIds((current) => {
      const next = current.filter((x) => x !== id);
      saveIds(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    saveIds([]);
    setIds([]);
  }, []);

  const isSelected = useCallback((id: string) => ids.includes(id), [ids]);
  const canAdd = ids.length < MAX_COMPARE;

  return { ids, toggle, remove, clear, isSelected, canAdd };
}
