/**
 * Pilot set for echo-evidence enrichment — tier-A/B patterns with verified
 * mechanistic citations. Used by validation tests and the Echo Evidence Brief UI.
 */

export const PILOT_PATTERN_IDS = [
  'cbdc-1',
  'ai-1',
  'deepfake-1',
  'fatf-crypto-1',
  'oecd-beps-1',
  'who-fctc-1',
  'imo-sulphur-1',
  'basel-banking-1',
  'imdrf-medical-1',
  'wco-safe-1',
  'oecd-crs-1',
  'eu-ai-office-1',
  'automotive-cyber-1',
  'competition-pcpa-1',
] as const;

export type PilotPatternId = (typeof PILOT_PATTERN_IDS)[number];

/** Hosts treated as Korean primary-source domains for pilot citation checks. */
const KOREAN_PRIMARY_HOSTS = [
  'law.go.kr',
  'bok.or.kr',
  'fsc.go.kr',
  'fss.or.kr',
  'mof.go.kr',
  'mofa.go.kr',
  'mnd.go.kr',
  'motir.go.kr',
  'nabo.go.kr',
  'nis.go.kr',
  'mohw.go.kr',
  'molit.go.kr',
  'mfds.go.kr',
  'customs.go.kr',
  'nts.go.kr',
  'korea.kr',
  'ftc.go.kr',
  'kisa.or.kr',
  'kofiu.go.kr',
  'ts2020.kr',
  'moleg.go.kr',
  'opinion.lawmaking.go.kr',
  'likms.assembly.go.kr',
  'assembly.go.kr',
];

export function isKoreanPrimaryUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return KOREAN_PRIMARY_HOSTS.some(h => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}