'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ExternalLink, Scale, BookOpen, Quote } from 'lucide-react';
import TrustPageLayout, { TrustRailBlock } from '@/components/TrustPageLayout';
import TierBadge from '@/components/TierBadge';
import EpistemicBanner from '@/components/EpistemicBanner';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import type { PatternListItem } from '@/lib/patterns-list';

/** Stable statute permalink for 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법. */
const AI_BASIC_ACT_URL = 'https://www.law.go.kr/lsInfoP.do?lsId=014820';
const AI_BASIC_ACT_LSID = '014820';

/** Flagship + satellite pattern ids that should surface even if Korean URL variants differ. */
const FEATURED_IDS = [
  'ai-high-impact-1',
  'ai-fria-1',
  'ai-local-rep-1',
  'ai-1',
  'ai-framework-1',
  'deepfake-1',
  'eu-ai-act-2',
  'eu-ai-act-korea',
  'eu-ai-office-1',
  'unesco-ai-ethics-1',
  'oecd-ai-1',
  'oecd-ai-principles-2',
  'g7-ai-governance-2',
] as const;

function isAiBasicActSource(url?: string): boolean {
  if (!url) return false;
  return url.includes(`lsId=${AI_BASIC_ACT_LSID}`) || /인공지능\s*기본법|인공지능발전과신뢰/i.test(url);
}

function rankPattern(p: PatternListItem): number {
  const tierRank: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };
  const featured = (FEATURED_IDS as readonly string[]).indexOf(p.id);
  const feat = featured === -1 ? 50 : featured;
  return feat * 10 + (tierRank[p.confidenceTier] ?? 9);
}

export default function AiBasicActDossier() {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();

  const related = useMemo(() => {
    const byId = new Map(patterns.map((p) => [p.id, p]));
    const picked = new Map<string, PatternListItem>();

    for (const id of FEATURED_IDS) {
      const p = byId.get(id);
      if (p) picked.set(id, p);
    }
    for (const p of patterns) {
      if (isAiBasicActSource(p.koreanSource)) picked.set(p.id, p);
      // High-signal AI Act / FRIA / local-rep wording without forcing every ai-* row
      if (
        p.echoCategory === 'ai' &&
        /high-?impact|high-?risk|fria|fundamental.?rights|local.?rep|authorised representative|국내\s*대리|고영향|기본권\s*영향/i.test(
          `${p.topic} ${p.globalText} ${p.koreanText}`,
        )
      ) {
        picked.set(p.id, p);
      }
    }
    return [...picked.values()].sort((a, b) => rankPattern(a) - rankPattern(b));
  }, [patterns]);

  const tierCounts = useMemo(() => {
    const c: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const p of related) c[p.confidenceTier] = (c[p.confidenceTier] ?? 0) + 1;
    return c;
  }, [related]);

  return (
    <TrustPageLayout
      breadcrumb={
        <nav className="flex items-center gap-2 text-xs text-ink-600 mb-5">
          <Link href="/" className="hover:text-signal-primary">{isEnglish ? 'Home' : '홈'}</Link>
          <span>/</span>
          <Link href="/gallery" className="hover:text-signal-primary">{isEnglish ? 'Gallery' : '갤러리'}</Link>
          <span>/</span>
          <span className="text-ink-500">{isEnglish ? 'AI Basic Act dossier' : '인공지능기본법 도сье'}</span>
        </nav>
      }
      title={
        <h1 className="text-2xl sm:text-3xl font-bold text-ink-100 tracking-tight leading-tight">
          {isEnglish ? (
            <>
              AI Basic Act <span className="text-signal-primary">dossier</span>
            </>
          ) : (
            <>
              <span className="text-signal-primary">인공지능기본법</span> 도сье
            </>
          )}
        </h1>
      }
      intro={
        <p className="mt-3 text-readable text-ink-400 max-w-3xl">
          {isEnglish
            ? 'A flagship cluster around Korea’s AI Basic Act (「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」, lsId 014820). Patterns below are similarity-based echo dyads — open primary sources and judge evidence tiers yourself.'
            : '한국 「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」(lsId 014820)을 중심으로 묶은 대표 클러스터입니다. 아래 패턴은 유사성 기반 에코 쌍이며, 1차 출처와 증거 등급을 직접 확인하세요.'}
        </p>
      }
      rail={
        <>
          <TrustRailBlock title={isEnglish ? 'Primary statute' : '1차 법령'}>
            <a
              href={AI_BASIC_ACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-sm text-signal-primary hover:underline"
            >
              <Scale className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                law.go.kr · lsId {AI_BASIC_ACT_LSID}
                <span className="block text-[11px] font-mono text-ink-500 mt-1">인공지능기본법</span>
              </span>
            </a>
          </TrustRailBlock>

          <TrustRailBlock title={isEnglish ? 'Evidence mix' : '증거 구성'}>
            <div className="flex flex-wrap gap-1.5">
              {(['A', 'B', 'C', 'D'] as const).map((t) => (
                <span key={t} className="inline-flex items-center gap-1 text-[11px] font-mono text-ink-400">
                  <TierBadge tier={t} />
                  {tierCounts[t] ?? 0}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-ink-500 leading-relaxed">
              {isEnglish
                ? 'Tier A = strongest documented echo. Tier C = suggestive similarity only.'
                : 'A등급 = 문서화된 연결이 강한 에코. C등급 = 암시적 유사성.'}
            </p>
          </TrustRailBlock>

          <TrustRailBlock title={isEnglish ? 'Trust pages' : '신뢰 페이지'}>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/methodology" className="inline-flex items-center gap-1.5 text-ink-300 hover:text-signal-primary">
                  <BookOpen className="w-3.5 h-3.5" />
                  {isEnglish ? 'Method' : '방법론'}
                </Link>
              </li>
              <li>
                <Link href="/cite" className="inline-flex items-center gap-1.5 text-ink-300 hover:text-signal-primary">
                  <Quote className="w-3.5 h-3.5" />
                  {isEnglish ? 'Cite' : '인용'}
                </Link>
              </li>
              <li>
                <Link href="/tracker?category=ai" className="text-ink-300 hover:text-signal-primary">
                  {isEnglish ? 'AI category in Tracker' : '트래커 AI 분류'}
                </Link>
              </li>
            </ul>
          </TrustRailBlock>

          <TrustRailBlock title={isEnglish ? 'Anti-conspiracy' : '음모론 배제'}>
            <p className="text-[12px] text-ink-500 leading-relaxed">
              {isEnglish
                ? 'Shared wording does not prove coordination, capture, or a single hidden hand. Parallel drafting, policy learning, and coincidence remain live alternatives — see Method rejection rules.'
                : '표현이 비슷하다고 해서 공모·포획·단일 배후를 증명하지 않습니다. 병행 입안·정책 학습·우연은 여전히 가능한 설명입니다.'}
            </p>
          </TrustRailBlock>
        </>
      }
    >
      <EpistemicBanner className="mb-6" />

      <section className="space-y-3 mb-8">
        <h2 className="text-sm font-semibold text-ink-200">
          {isEnglish ? 'What this dossier is for' : '이 페이지의 용도'}
        </h2>
        <ul className="text-sm text-ink-400 space-y-2 leading-relaxed list-disc pl-5">
          <li>
            {isEnglish
              ? 'Start from the statute permalink, then open each pattern’s primary sources (EUR-Lex, UNESCO, OECD, law.go.kr).'
              : '법령 퍼머링크에서 시작한 뒤 각 패턴의 1차 출처(EUR-Lex, UNESCO, OECD, law.go.kr)를 여세요.'}
          </li>
          <li>
            {isEnglish
              ? 'Compare evidence tiers before quoting. Prefer Tier A/B when writing; treat Tier C as a lead, not a finding.'
              : '인용 전에 증거 등급을 비교하세요. 글에는 A/B를 우선하고, C는 단서가 아닌 본론으로 쓰지 마세요.'}
          </li>
          <li>
            {isEnglish
              ? 'High-impact classification, FRIA-style duties, and local-representative rules are highlighted because they recur across EU AI Act ↔ Korea Act dyads — still not causal proof.'
              : '고영향 분류·기본권 영향평가·국내 대리인 규칙은 EU AI법↔한국법 쌍에서 자주 보이지만, 여전히 인과 증명은 아닙니다.'}
          </li>
        </ul>
      </section>

      <section>
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <h2 className="text-sm font-semibold text-ink-200">
            {isEnglish ? 'Related echo patterns' : '관련 에코 패턴'}
          </h2>
          <span className="text-[11px] font-mono text-ink-500">
            {loading ? '…' : `${related.length} ${isEnglish ? 'patterns' : '건'}`}
          </span>
        </div>

        <div className="space-y-2">
          {related.map((p) => (
            <Link
              key={p.id}
              href={`/pattern/${p.id}`}
              className="block surface p-4 hover:border-signal-primary/25 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <TierBadge tier={p.confidenceTier} />
                    <span className="text-[10px] font-mono uppercase text-ink-600">{p.echoCategory}</span>
                    {isAiBasicActSource(p.koreanSource) && (
                      <span className="text-[10px] font-mono text-signal-secondary">lsId 014820</span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-ink-100 group-hover:text-signal-primary leading-snug">
                    {p.echoTitle || p.topic}
                  </h3>
                  {p.matchedConcepts?.[0] && (
                    <p className="mt-2 text-[12px] text-ink-500 leading-snug line-clamp-2">
                      <span className="text-ink-600 font-mono mr-1">{isEnglish ? 'matched' : '매칭'}</span>
                      {p.matchedConcepts[0].global} → {p.matchedConcepts[0].korean}
                    </p>
                  )}
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-ink-700 group-hover:text-signal-primary shrink-0 mt-1" />
              </div>
            </Link>
          ))}
          {!loading && related.length === 0 && (
            <p className="text-sm text-ink-500">{isEnglish ? 'No related patterns loaded.' : '관련 패턴이 없습니다.'}</p>
          )}
        </div>
      </section>
    </TrustPageLayout>
  );
}
