/**
 * Agenda-arc resolution:
 * curated (echo row OR curated batch) → structured overlay → live structure/derive.
 * Korean purpose fields are merge-filled onto curated arcs when missing.
 */

import type { AgendaArc } from '@/lib/agenda-arc';
import type { EchoPattern } from '@/app/lib/echoPatterns';
import type { Pattern } from '@/lib/patterns';
import { CURATED_AGENDA_ARCS } from '@/lib/agenda-arcs-curated-batch';
import { CURATED_AGENDA_ARCS_REMAINDER } from '@/lib/agenda-arcs-curated-remainder';
import {
  mergeKoreanPurposeFields,
  structureFromEcho,
  structureFromPattern,
} from '@/lib/structure-agenda-arc';
import structuredOverlay from '@/data/agenda-arcs-structured.json';

export type AgendaArcProvenance = 'curated' | 'structured' | 'derived';

export type ResolvedAgendaArc = AgendaArc & {
  provenance: AgendaArcProvenance;
};

type OverlayFile = {
  generatedAt: string;
  count: number;
  arcs: Record<string, AgendaArc>;
};

const overlay = structuredOverlay as OverlayFile;

export function deriveAgendaArc(ep: EchoPattern, pattern?: Pattern): ResolvedAgendaArc {
  return {
    ...structureFromEcho(ep, pattern),
    provenance: 'derived',
  };
}

export function deriveAgendaArcFromPattern(p: Pattern): ResolvedAgendaArc {
  return {
    ...structureFromPattern(p),
    provenance: 'derived',
  };
}

function curatedFromBatch(patternId?: string, echoId?: string): AgendaArc | undefined {
  if (patternId && CURATED_AGENDA_ARCS[patternId]) return CURATED_AGENDA_ARCS[patternId];
  if (echoId && CURATED_AGENDA_ARCS[echoId]) return CURATED_AGENDA_ARCS[echoId];
  if (patternId && CURATED_AGENDA_ARCS_REMAINDER[patternId]) {
    return CURATED_AGENDA_ARCS_REMAINDER[patternId];
  }
  if (echoId && CURATED_AGENDA_ARCS_REMAINDER[echoId]) {
    return CURATED_AGENDA_ARCS_REMAINDER[echoId];
  }
  return undefined;
}

function withKoreanFields(
  arc: AgendaArc,
  provenance: AgendaArcProvenance,
  ep?: EchoPattern,
  pattern?: Pattern,
): ResolvedAgendaArc {
  return {
    ...mergeKoreanPurposeFields(arc, pattern, ep),
    provenance,
  };
}

export function resolveAgendaArc(
  ep: EchoPattern | undefined,
  pattern?: Pattern,
): ResolvedAgendaArc | undefined {
  if (ep?.agenda_arc) {
    return withKoreanFields(ep.agenda_arc, 'curated', ep, pattern);
  }
  const batch = curatedFromBatch(pattern?.id, ep?.id);
  if (batch) {
    return withKoreanFields(batch, 'curated', ep, pattern);
  }
  const key = pattern?.id ?? ep?.id;
  if (key && overlay.arcs[key]) {
    return withKoreanFields(overlay.arcs[key], 'structured', ep, pattern);
  }
  if (ep) return deriveAgendaArc(ep, pattern);
  return undefined;
}

export function resolveAgendaArcForPattern(
  ep: EchoPattern | undefined,
  pattern: Pattern,
): ResolvedAgendaArc {
  return resolveAgendaArc(ep, pattern) ?? deriveAgendaArcFromPattern(pattern);
}
