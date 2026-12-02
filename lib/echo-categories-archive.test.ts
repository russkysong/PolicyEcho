import { beforeAll, describe, expect, it, vi } from 'vitest';

/** Mark one real archive row adjacent so match-quality path is exercisable. */
const ADJACENT_LIVE = 'https://www.wipo.int/copyright/en/';

vi.mock('@/data/source-archive-match.json', () => ({
  default: {
    [ADJACENT_LIVE]: 'adjacent',
  },
}));

describe('archive helpers', () => {
  let archivedSnapshot: typeof import('@/lib/echo-categories').archivedSnapshot;
  let archiveMatchQuality: typeof import('@/lib/echo-categories').archiveMatchQuality;
  let sourceArchives: Record<string, string>;

  beforeAll(async () => {
    sourceArchives = (await import('@/data/source-archives.json')).default as Record<
      string,
      string
    >;
    const mod = await import('@/lib/echo-categories');
    archivedSnapshot = mod.archivedSnapshot;
    archiveMatchQuality = mod.archiveMatchQuality;
  });

  it('resolves an exact map key to its Wayback snapshot', () => {
    const live = Object.keys(sourceArchives).find((u) => u !== ADJACENT_LIVE)!;
    expect(archivedSnapshot(live)).toBe(sourceArchives[live]);
    expect(archiveMatchQuality(live)).toBe('exact');
  });

  it('matches www / trailing-slash equivalents via normalization', () => {
    const withWww = Object.keys(sourceArchives).find((u) =>
      /^https?:\/\/www\./i.test(u),
    );
    expect(withWww).toBeTruthy();
    const bare = withWww!.replace(/^(https?:\/\/)www\./i, '$1');
    if (bare !== withWww && !sourceArchives[bare]) {
      expect(archivedSnapshot(bare)).toBe(sourceArchives[withWww!]);
      expect(archiveMatchQuality(bare)).toBe('exact');
    }
  });

  it('treats a Wayback primary URL as self-archived', () => {
    const snap = 'https://web.archive.org/web/20240101000000/https://example.org/doc';
    expect(archivedSnapshot(snap)).toBe(snap);
    expect(archiveMatchQuality(snap)).toBe('exact');
  });

  it('returns undefined when no archive is recorded', () => {
    expect(archivedSnapshot('https://example.invalid/no-capture')).toBeUndefined();
    expect(archiveMatchQuality('https://example.invalid/no-capture')).toBeUndefined();
  });

  it('returns adjacent when source-archive-match marks the resolved key', () => {
    expect(sourceArchives[ADJACENT_LIVE]).toBeTruthy();
    expect(archivedSnapshot(ADJACENT_LIVE)).toBe(sourceArchives[ADJACENT_LIVE]);
    expect(archiveMatchQuality(ADJACENT_LIVE)).toBe('adjacent');
  });
});
