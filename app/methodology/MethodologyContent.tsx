'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { EVIDENCE_LABELS, type ConfidenceTier } from '@/lib/confidence-tier';
import TrustPageLayout, { TrustRailBlock } from '@/components/TrustPageLayout';

const TIERS: ConfidenceTier[] = ['A', 'B', 'C', 'D'];

const TIER_ONE_LINERS: Record<ConfidenceTier, { en: string; ko: string }> = {
  A: { en: 'Citation or documented linkage + global-first.', ko: '인용·문서화된 연결 + 글로벌 선행.' },
  B: { en: 'Agency/committee link + timing + semantic signal.', ko: '기관·위원회 연결 + 시점 + 의미 신호.' },
  C: { en: 'Suggestive overlap; plausible timing only.', ko: '시사적 중복; 타당한 시점 수준.' },
  D: { en: 'Weak / possibly coincidental signal.', ko: '약하거나 우연일 수 있는 신호.' },
};

export default function MethodologyContent() {
  const { isEnglish } = useLocale();

  const breadcrumb = (
    <nav className="flex items-center gap-2 text-xs mb-5">
      <Link href="/" className="text-ink-500 hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
      <span className="text-ink-800">/</span>
      <span className="text-ink-500">{isEnglish ? 'Methodology' : '방법론'}</span>
    </nav>
  );

  const title = (
    <>
      <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-ink-500 mb-3">
        {isEnglish ? 'Codebook' : '코드북'}
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-100 tracking-tight mb-4">
        {isEnglish ? 'How we verify an echo' : '에코를 어떻게 검증하는가'}
      </h1>
    </>
  );

  const intro = (
    <p className="text-ink-400 leading-relaxed">
      {isEnglish
        ? 'PolicyEcho records similarity-based hypotheses with primary sources — not proof of causation or secret coordination. Every claim should be clickable.'
        : 'PolicyEcho는 1차 출처와 함께 유사성 기반 가설을 기록합니다. 인과나 비밀 공조의 증명이 아닙니다. 모든 주장은 클릭 가능해야 합니다.'}
    </p>
  );

  const rail = (
    <>
      <TrustRailBlock title={isEnglish ? 'Tier legend' : '등급 범례'}>
        <ul className="space-y-2">
          {TIERS.map((t) => (
            <li key={t} className="flex gap-2 text-xs leading-snug">
              <span className="font-mono font-semibold text-signal-primary shrink-0">{t}</span>
              <span className="text-ink-400">{isEnglish ? TIER_ONE_LINERS[t].en : TIER_ONE_LINERS[t].ko}</span>
            </li>
          ))}
        </ul>
      </TrustRailBlock>

      <TrustRailBlock title={isEnglish ? 'How to use' : '사용법'}>
        <ul className="list-disc pl-4 space-y-1.5 text-xs text-ink-400 leading-snug">
          <li>{isEnglish ? 'Open both primary links before citing.' : '인용 전 양쪽 1차 링크를 여세요.'}</li>
          <li>{isEnglish ? 'Treat C/D as leads, not verdicts.' : 'C/D는 판정이 아니라 단서로 보세요.'}</li>
          <li>{isEnglish ? 'Prefer law.go.kr / official PDFs over summaries.' : '요약보다 law.go.kr·공식 PDF를 우선하세요.'}</li>
        </ul>
      </TrustRailBlock>

      <div className="flex flex-col gap-2 pt-1 border-t border-ink-800/60">
        <Link href="/gallery" className="text-xs text-signal-primary hover:underline">
          {isEnglish ? 'Browse Gallery →' : '갤러리 보기 →'}
        </Link>
        <Link href="/cite" className="text-xs text-signal-primary hover:underline">
          {isEnglish ? 'How to cite →' : '인용 방법 →'}
        </Link>
      </div>
    </>
  );

  return (
    <TrustPageLayout breadcrumb={breadcrumb} title={title} intro={intro} rail={rail}>
      <section className="space-y-3 mb-10">
        <h2 className="text-lg font-semibold text-ink-100">{isEnglish ? 'What counts as an echo' : '에코의 정의'}</h2>
        <ul className="list-disc pl-5 text-sm text-ink-300 space-y-2">
          <li>
            {isEnglish
              ? 'A global institution issues a standard, framework, convention, or recommendation.'
              : '글로벌 기관이 표준·프레임워크·협약·권고를 발표한다.'}
          </li>
          <li>
            {isEnglish
              ? 'Korea transposes or aligns via statute, decree, agency rule, national plan, or institutional change.'
              : '한국이 법령·시행령·기관 규칙·국가계획·기구 변화로 수용·정렬한다.'}
          </li>
          <li>
            {isEnglish
              ? 'Both sides have documented primary sources. Timing is usually global-first or concurrent.'
              : '양쪽에 문서화된 1차 출처가 있다. 시점은 대개 글로벌 선행 또는 동시.'}
          </li>
        </ul>
      </section>

      <section className="space-y-3 mb-10">
        <h2 className="text-lg font-semibold text-ink-100">{isEnglish ? 'Evidence tiers (A–D)' : '증거 등급 (A–D)'}</h2>
        <p className="text-sm text-ink-400">
          {isEnglish
            ? 'Tiers triangulate semantic alignment, temporal precedence, and mechanistic linkage. Semantic similarity alone never upgrades a tier.'
            : '등급은 의미 정렬·시간 선행·메커니즘 연결을 삼각 측량합니다. 의미 유사성만으로 등급을 올리지 않습니다.'}
        </p>
        <div className="space-y-3">
          {TIERS.map((t) => (
            <div key={t} className="rounded-lg border border-ink-800 bg-vault-surface/50 p-3">
              <div className="font-mono text-signal-primary text-sm mb-1">{t}</div>
              <p className="text-sm text-ink-300">
                {isEnglish ? EVIDENCE_LABELS.tier[t].en : EVIDENCE_LABELS.tier[t].ko}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 mb-10">
        <h2 className="text-lg font-semibold text-ink-100">{isEnglish ? 'Rejection rules' : '기각 규칙'}</h2>
        <ul className="list-disc pl-5 text-sm text-ink-300 space-y-2">
          <li>{isEnglish ? 'Dead, mismatched, or homepage-only Korean “proof” for a statute claim.' : '법령 주장에 죽은·잘못된·홈페이지뿐인 한국 출처.'}</li>
          <li>{isEnglish ? 'Matched concepts that do not appear in the cited texts.' : '인용 본문에 없는 매칭 개념.'}</li>
          <li>{isEnglish ? 'Causation or conspiracy language — we do not claim secret coordination.' : '인과·음모 언어 — 비밀 공조를 주장하지 않습니다.'}</li>
          <li>{isEnglish ? 'Purely domestic policy with no global lineage.' : '글로벌 계보 없는 순수 국내 정책.'}</li>
        </ul>
      </section>

      <section className="space-y-3 mb-10">
        <h2 className="text-lg font-semibold text-ink-100">{isEnglish ? 'Anti-conspiracy framing' : '반음모 프레이밍'}</h2>
        <blockquote className="border-l-2 border-signal-primary/40 pl-4 text-sm text-ink-300 italic">
          {isEnglish
            ? 'Similarity + timing + linkage evidence; no claim of secret coordination. Soft law can travel through observable institutional networks (standards, agencies, courts, funding) without a cabal.'
            : '유사성 + 시점 + 연결 증거이며, 비밀 공조 주장이 아닙니다. 연성법은 음모 없이도 관측 가능한 제도 네트워크(표준·기관·법원·자금)를 통해 이동할 수 있습니다.'}
        </blockquote>
        <p className="text-xs text-ink-500">
          {isEnglish
            ? 'Theoretical spine: James P. Kelly III’s ten governance networks — mapped on the home Matrix.'
            : '이론 축: James P. Kelly III의 10개 거버넌스 네트워크 — 홈 매트릭스에 매핑.'}
        </p>
      </section>

      <section className="space-y-3 mb-10">
        <h2 className="text-lg font-semibold text-ink-100">{isEnglish ? 'Corrections' : '정정'}</h2>
        <p className="text-sm text-ink-300">
          {isEnglish
            ? 'Wrong links, overclaims, or mislabeled statutes are fixed in the git history and noted in the changelog. Prefer honest tier D over a fabricated B.'
            : '잘못된 링크·과대 주장·법령 오표기는 git 이력과 변경 로그에 남깁니다. 조작된 B보다 정직한 D가 낫습니다.'}
        </p>
        <Link href="/changelog" className="text-sm text-signal-primary hover:underline">
          {isEnglish ? 'Open changelog →' : '변경 로그 열기 →'}
        </Link>
      </section>

      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/cite" className="btn btn-primary">{isEnglish ? 'How to cite' : '인용 방법'}</Link>
        <Link href="/gallery" className="btn btn-ghost">{isEnglish ? 'Gallery' : '갤러리'}</Link>
        <Link href="/ask" className="btn btn-ghost">{isEnglish ? 'Ask the corpus' : '코퍼스에 묻기'}</Link>
      </div>
    </TrustPageLayout>
  );
}
