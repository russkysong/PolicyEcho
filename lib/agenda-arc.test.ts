/**
 * Agenda Arc types — smoke test for stage label coverage.
 */
import { describe, expect, it } from 'vitest';
import {
  AGENDA_ARC_SIDE_LABELS,
  AGENDA_ARC_STAGE_LABELS,
  type AgendaArc,
  type AgendaArcStageKind,
  type AgendaArcStageSide,
} from '@/lib/agenda-arc';

const KINDS: AgendaArcStageKind[] = [
  'capability',
  'soft_law',
  'recommendation',
  'pilot',
  'legislation',
  'enforcement',
  'other',
];

const SIDES: AgendaArcStageSide[] = ['global', 'korean', 'bridge'];

describe('agenda-arc', () => {
  it('labels every stage kind in EN and KO', () => {
    for (const kind of KINDS) {
      expect(AGENDA_ARC_STAGE_LABELS[kind].en.length).toBeGreaterThan(0);
      expect(AGENDA_ARC_STAGE_LABELS[kind].ko.length).toBeGreaterThan(0);
    }
  });

  it('labels every stage side in EN and KO', () => {
    for (const side of SIDES) {
      expect(AGENDA_ARC_SIDE_LABELS[side].en.length).toBeGreaterThan(0);
      expect(AGENDA_ARC_SIDE_LABELS[side].ko.length).toBeGreaterThan(0);
    }
  });

  it('accepts a minimal arc shape used by echoPatterns', () => {
    const arc: AgendaArc = {
      purpose: 'Test purpose',
      koreanPurpose: 'Korean framing',
      startedWhere: 'Test origin',
      startedHow: 'Test how',
      stages: [
        {
          kind: 'capability',
          side: 'global',
          title: 'Tech arrives',
          summary: 'Cost drops.',
        },
      ],
    };
    expect(arc.stages[0].kind).toBe('capability');
    expect(arc.stages[0].side).toBe('global');
  });
});
