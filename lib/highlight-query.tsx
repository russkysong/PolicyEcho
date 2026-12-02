import { Fragment, type ReactNode } from 'react';
import { tokens } from '@/lib/ask-retriever';

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Highlight query tokens inside display text (Tracker cards, ⌘K rows).
 * Uses the same tokenizer as keyword search so marks match what scored.
 */
export function highlightQuery(
  text: string,
  query: string,
  className = 'mark-query',
): ReactNode {
  const qTokens = tokens(query);
  if (!text || qTokens.length === 0) return text;

  // Longest-first so "climate" does not swallow inside a longer matched run.
  const unique = [...new Set(qTokens)].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(${unique.map(escapeRe).join('|')})`, 'gi');

  const parts = text.split(re);
  if (parts.length === 1) return text;

  const lowerSet = new Set(unique.map((t) => t.toLowerCase()));
  return parts.map((part, i) => {
    if (part && lowerSet.has(part.toLowerCase())) {
      return (
        <mark key={i} className={className}>
          {part}
        </mark>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
