'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import EchoHeroCard from '@/components/EchoHeroCard';
import EpistemicBanner from '@/components/EpistemicBanner';
import { type PatternListItem } from '@/lib/patterns-list';
import { usePatternList } from '@/lib/use-pattern-list';
import type { EnrichedPattern } from '@/lib/pattern-enrichment';
import { matrixKoreaRows, NETWORK_CATEGORY_MAP } from '@/lib/matrix-korea-proof';
import {
  Globe, Network, BarChart3, BookOpen, Landmark, LayoutGrid, ArrowRight, ExternalLink, ChevronDown,
} from 'lucide-react';

function hostLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.slice(0, 32);
  }
}

/* ── Secondary tools (the "go deeper" layer) ───────────────── */
const routes = [
  {
    href: '/gallery',
    titleEn: 'Gallery',
    titleKo: '갤러리',
    descEn: 'Deck, evidence walls, origin mosaic, and year strip — different lenses on the same corpus.',
    descKo: '덱·증거 벽·기원 모자이크·연도 띠 — 같은 코퍼스를 다른 렌즈로.',
    icon: LayoutGrid,
  },
  {
    href: '/tracker',
    titleEn: 'Echo Tracker',
    titleKo: '패턴 추적기',
    descEn: 'The full searchable database, every verified pattern, filterable by topic and network.',
    descKo: '검색 가능한 전체 데이터베이스, 주제·네트워크별로 거르는 모든 검증된 패턴.',
    icon: Globe,
  },
  {
    href: '/ledger',
    titleEn: 'Echo Ledger',
    titleKo: '에코 원장',
    descEn: 'Every global signal set beside its Korean implementation, matched wording highlighted, strongest evidence first.',
    descKo: '모든 글로벌 신호를 한국 실행과 나란히, 매칭 문구를 강조하여 강한 증거부터.',
    icon: BarChart3,
  },
  {
    href: '/#matrix',
    titleEn: 'Governance Matrix',
    titleKo: '거버넌스 매트릭스',
    descEn: 'Ten international networks mapped to the Korean agencies that implement them.',
    descKo: '10개 국제 네트워크와 이를 이행하는 한국 기관의 매핑.',
    icon: Network,
  },
  {
    href: '/laws',
    titleEn: 'Korean Law Explorer',
    titleKo: '한국 법령 탐색',
    descEn: 'Direct links to enacted statutes on law.go.kr. Read the source text yourself.',
    descKo: 'law.go.kr 시행 법령 직접 링크. 원문을 직접 확인하세요.',
    icon: Landmark,
  },
  {
    href: '/lexicon',
    titleEn: 'Lexicon',
    titleKo: '어휘집',
    descEn: 'The loaded vocabulary of global governance, decoded — what each term sounds like versus what it actually encodes.',
    descKo: '글로벌 거버넌스의 함축적 어휘 해독 — 각 용어가 들리는 바와 실제 함의의 차이.',
    icon: BookOpen,
  },
];

/* ── How-it-works steps ────────────────────────────────────── */
const steps = [
  {
    titleEn: 'Pin the global agenda',
    titleKo: '글로벌 의제를 고정',
    descEn: 'We start from a specific line in a UN, EU, BIS, or OECD document.',
    descKo: 'UN·EU·BIS·OECD 문서의 특정 문장에서 출발합니다.',
  },
  {
    titleEn: 'Find the Korean echo',
    titleKo: '한국의 패턴을 탐색',
    descEn: 'We locate the Korean law, bill, or agency practice that mirrors it.',
    descKo: '그것을 반영하는 한국의 법·법안·기관 관행을 찾습니다.',
  },
  {
    titleEn: 'Show the receipts',
    titleKo: '근거를 제시',
    descEn: 'We highlight the matching language and link every claim to its primary source.',
    descKo: '일치하는 표현을 강조하고 모든 주장을 1차 출처에 연결합니다.',
  },
];

/* ── The Kelly chain: 10 governance networks condensed to 5 moves ───────── */
const chain = [
  {
    titleEn: 'Seed',
    titleKo: '씨앗',
    descEn: 'Advocacy and research networks put an idea on the table and build the evidence for it.',
    descKo: '옹호·연구 네트워크가 아이디어를 제시하고 근거를 쌓습니다.',
  },
  {
    titleEn: 'Set',
    titleKo: '고정',
    descEn: 'Policy bodies and standard-setters freeze it into frameworks and soft-law standards.',
    descKo: '정책·기준 설정 기구가 이를 프레임워크와 연성법 표준으로 굳힙니다.',
  },
  {
    titleEn: 'Define',
    titleKo: '정의',
    descEn: 'Treaty bodies and expert committees fix the "correct" reading and train officials to it.',
    descKo: '조약기구·전문가 위원회가 「올바른」 해석을 고정하고 관료를 교육합니다.',
  },
  {
    titleEn: 'Embed',
    titleKo: '내재화',
    descEn: 'It becomes Korean statutes and agency rules — then scorecards grade the compliance.',
    descKo: '한국의 법령·기관 규칙이 되고, 채점표가 이행을 평가합니다.',
  },
  {
    titleEn: 'Lock in',
    titleKo: '고리 닫기',
    descEn: 'Courts, treaty bodies, and funding keep all of it in place.',
    descKo: '법원·조약기구·자금이 이 모든 것을 유지합니다.',
  },
];

/* ── Recurring diffusion mechanisms (plain-language, from the glossary) ──── */
const mechanisms = [
  {
    termEn: 'Soft law',
    termKo: '연성법',
    defEn: 'Non-binding guidelines and frameworks that still become the default.',
    defKo: '구속력은 없지만 사실상 기본값이 되는 가이드라인·프레임워크.',
  },
  {
    termEn: 'Epistemic communities',
    termKo: '인식 공동체',
    defEn: 'Expert networks — central bankers, regulators — that carry the same playbook across borders.',
    defKo: '중앙은행가·규제당국 등 같은 각본을 국경 너머로 옮기는 전문가 네트워크.',
  },
  {
    termEn: 'Emulation',
    termKo: '모방',
    defEn: 'Copying what peer countries and global bodies have already adopted.',
    defKo: '동료 국가·국제기구가 이미 채택한 것을 따라 함.',
  },
  {
    termEn: 'Coercion via standards',
    termKo: '표준을 통한 강제',
    defEn: '"Voluntary" standards that harden into audits and filings firms must pay for.',
    defKo: '기업이 비용을 치르는 감사·공시로 굳어지는 「자율」 표준.',
  },
  {
    termEn: 'Policy learning',
    termKo: '정책 학습',
    defEn: "Studying and importing another country's successful policy.",
    defKo: '다른 국가의 성공한 정책을 학습하여 도입.',
  },
  {
    termEn: 'Judicial dialogue',
    termKo: '사법 대화',
    defEn: 'Korean courts citing international rulings, embedding global norms into national law.',
    defKo: '한국 법원이 국제 판결을 인용하여 글로벌 규범을 국내법에 내재화.',
  },
];

/* ── Scroll-reveal hook (no deps) ─────────────────────────── */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setVisible(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Compact runner-up row ─────────────────────────────────── */
function RunnerRow({ pattern }: { pattern: PatternListItem }) {
  const { isEnglish } = useLocale();
  const src =
    pattern.echoSources[0] ??
    (pattern.koreanSource ? { label: hostLabel(pattern.koreanSource), url: pattern.koreanSource } : null);
  return (
    <div className="group flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-vault-highlight/40 transition-colors">
      <Link href={`/pattern/${pattern.id}`} className="flex items-center gap-3 min-w-0 flex-1">
        <span
          className={`shrink-0 inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-mono font-semibold border ${tierBadgeClass(pattern.confidenceTier)}`}
          title={isEnglish ? `Evidence tier ${pattern.confidenceTier}` : `증거 등급 ${pattern.confidenceTier}`}
        >
          {pattern.confidenceTier}
        </span>
        <span className="min-w-0 flex-1 text-[13px] leading-snug text-ink-300 group-hover:text-ink-100 transition-colors truncate">
          {pattern.echoTitle || pattern.topic}
        </span>
      </Link>
      {src && (
        <a
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          title={src.label}
          aria-label="primary source"
          className="shrink-0 text-ink-600 hover:text-signal-primary transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
      <Link
        href={`/pattern/${pattern.id}`}
        aria-label="open pattern"
        className="shrink-0 text-ink-600 group-hover:text-signal-primary transition-colors"
      >
        <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );
}

/* Evidence-tier ordering for featuring the best-documented echo first. */
const TIER_RANK: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

/* Tier → badge classes (A strongest). Strength is shown as a tier, never a percentage. */
function tierBadgeClass(tier: string): string {
  switch (tier) {
    case 'A': return 'text-signal-success bg-signal-success/10 border-signal-success/30';
    case 'B': return 'text-signal-secondary bg-signal-secondary/10 border-signal-secondary/30';
    case 'C': return 'text-signal-warning bg-signal-warning/10 border-signal-warning/30';
    default: return 'text-ink-400 bg-ink-800/60 border-ink-700/60';
  }
}

/* ── Component ───────────────────────────────────────────── */
export function HomeContent({ featured }: { featured: EnrichedPattern | null }) {
  useEffect(() => {
    // Play the silent walkthrough only while it is visible and motion is welcome.
    const preview = document.querySelector<HTMLVideoElement>('video[data-workflow-preview]');
    if (preview) {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let visible = false;
      const update = () => {
        if (visible && !motion.matches && !document.hidden) preview.play().catch(() => {});
        else preview.pause();
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      }, { threshold: 0.25 });
      observer.observe(preview);
      motion.addEventListener('change', update);
      document.addEventListener('visibilitychange', update);
      return () => {
        observer.disconnect();
        motion.removeEventListener('change', update);
        document.removeEventListener('visibilitychange', update);
        preview.pause();
      };
    }
  }, []);

  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();
  const [latestChange, setLatestChange] = useState<{ date: string; title: string } | null>(null);

  useEffect(() => {
    fetch('/changelog.json')
      .then((r) => r.json())
      .then((d: { date: string; title: string }[]) => {
        if (Array.isArray(d) && d[0]) setLatestChange({ date: d[0].date, title: d[0].title });
      })
      .catch(() => setLatestChange(null));
  }, []);

  /* Stats */
  const verifiedCount = patterns.filter(p => p.sourceVerified && p.confidence > 0).length;
  const agencyCount = useMemo(() => {
    const set = new Set<string>();
    patterns.forEach(p => p.koreanAgency.forEach(a => set.add(a.replace(/\s*\(.*\)$/, ''))));
    return set.size;
  }, [patterns]);
  const originCount = useMemo(() => {
    const set = new Set<string>();
    patterns.forEach(p => p.echoOrigin.forEach(o => o && set.add(o)));
    return set.size;
  }, [patterns]);

  /* Echo patterns per Kelly network lane — same category map the /matrix page uses. */
  const networkPatterns = useMemo(() => {
    const byLane: Record<string, PatternListItem[]> = {};
    for (const row of matrixKoreaRows) {
      const cats = NETWORK_CATEGORY_MAP[row.title] ?? [];
      byLane[row.title] = patterns.filter(p => cats.includes(p.echoCategory));
    }
    return byLane;
  }, [patterns]);

  /* Runner-up rows use the same ranking as the (build-time) featured hero, over the
     slim list. The slim globalText/koreanText already resolve echoData text, so the
     "highlight renders" filter matches the server pick; we drop the featured id to
     surface the next three. */
  const runners = useMemo(
    () =>
      [...patterns]
        .filter(p => {
          if (!p.sourceVerified || p.confidence <= 0 || p.matchedConcepts.length === 0) return false;
          const g = p.globalText.toLowerCase();
          const k = p.koreanText;
          return p.matchedConcepts.some(
            c => (c.global && g.includes(c.global.toLowerCase())) || (c.korean && k.includes(c.korean))
          );
        })
        .sort(
          (a, b) =>
            (TIER_RANK[a.confidenceTier] - TIER_RANK[b.confidenceTier]) ||
            (b.confidence - a.confidence) ||
            (b.diffusionScore - a.diffusionScore)
        )
        .filter(p => p.id !== featured?.id)
        .slice(0, 3),
    [patterns, featured]
  );

  return (
    <div className="min-h-[calc(100dvh-3.5rem)]">

      {/* ═══════ HERO ═══════ */}
      <section className="relative overflow-hidden border-b border-ink-900/60">
        <div className="absolute inset-0 bg-grid opacity-[0.12]" />
        <div className="absolute inset-0 bg-gradient-to-b from-vault-base/0 via-vault-base/70 to-vault-base" />

        <div className="relative layout-narrative px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20">
          {/* Two columns on large screens: copy left, stats panel fills the
              right (single column below lg — the copy would leave dead space
              beside it otherwise). */}
          <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12 lg:items-center">
            <div>
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-ink-500">
                  {isEnglish ? 'Forensic governance tracker' : '포렌식 거버넌스 추적'}
                </span>
              </div>

              {/* Headline */}
              <h1 className="max-w-3xl text-[2rem] sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-tight text-ink-100 leading-[1.12] sm:leading-[1.08]">
                {isEnglish ? (
                  <>
                    Global rules don&rsquo;t stop at borders.{' '}
                    <span className="text-ink-400">Watch them </span>
                    <span className="text-signal-primary">echo</span>
                    <span className="text-ink-400"> into Korean law.</span>
                  </>
                ) : (
                  <>
                    글로벌 규범은 국경에서 멈추지 않습니다.{' '}
                    <span className="text-ink-400">한국 법 속 </span>
                    <span className="text-signal-primary">뻐꾸기</span>
                    <span className="text-ink-400">를 추적하세요.</span>
                  </>
                )}
              </h1>

              {/* Subhead */}
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-ink-400 leading-relaxed">
                {isEnglish
                  ? 'PolicyEcho traces how UN, EU, BIS and OECD agendas surface almost word for word in Korean legislation. Every claim links to its primary source.'
                  : 'PolicyEcho는 UN·EU·BIS·OECD 의제가 거의 그대로 한국 법률에 나타나는 과정을 추적합니다. 모든 주장은 1차 출처와 연결됩니다.'}
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
                <Link href="/tracker" className="btn btn-solid gap-2 px-5 py-2.5 text-sm w-full sm:w-auto">
                  {isEnglish ? 'Explore the echoes' : '패턴 탐색하기'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#why" className="btn btn-secondary gap-2 px-5 py-2.5 text-sm w-full sm:w-auto">
                  {isEnglish ? 'Why it echoes' : '왜 뻐꾸기일까요'}
                </a>
              </div>
            </div>

            {/* Tracker stats — panel that anchors the right column */}
            <div className="surface p-5 sm:p-6">
              {/* Primary: verified ratio */}
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className={`text-4xl sm:text-5xl font-bold font-mono-num tracking-tight text-signal-secondary ${loading ? 'opacity-40' : ''}`}>
                  {loading ? '—' : patterns.filter(p => p.confidenceTier === 'A').length}
                </span>
                <span className="text-sm sm:text-base font-medium text-ink-200">
                  {isEnglish ? 'Tier A (strongest evidence)' : 'A등급 (최강 증거)'}
                </span>
                <span className="text-sm text-ink-500">
                  {loading
                    ? (isEnglish ? 'of … tracked' : '· 추적 의제 …건')
                    : (isEnglish
                      ? `of ${patterns.length} tracked · source-linked, not proven causation`
                      : `· 추적 ${patterns.length}건 · 출처 연결(인과 증명 아님)`)}
                </span>
              </div>
              {/* Secondary: the thesis as a flow — global body → Korean agency */}
              <div className="mt-3 pt-3 border-t border-ink-900/60 flex flex-wrap items-center gap-2 text-[13px] leading-relaxed font-mono text-ink-500">
                <span className="font-semibold text-signal-secondary">{loading ? '—' : originCount}</span>
                <span>{isEnglish ? 'global bodies' : '글로벌 기원'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-700" />
                <span className="font-semibold text-signal-primary">{loading ? '—' : agencyCount}</span>
                <span>{isEnglish ? 'Korean agencies' : '한국 기관'}</span>
              </div>
              {/* Compact strip under Tier A — featured chips + latest changelog */}
              <div className="mt-3 pt-3 border-t border-ink-900/60 space-y-2">
                {runners.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {runners.slice(0, 3).map((p) => (
                      <Link
                        key={p.id}
                        href={`/pattern/${p.id}`}
                        className="inline-flex items-center max-w-full truncate rounded-md border border-ink-800/70 bg-ink-950/40 px-2 py-1 text-[11px] text-ink-400 hover:text-signal-primary hover:border-signal-primary/30 transition-colors"
                      >
                        <span className="font-mono text-signal-secondary/80 mr-1.5 shrink-0">{p.confidenceTier}</span>
                        <span className="truncate">{p.echoTitle || p.topic}</span>
                      </Link>
                    ))}
                  </div>
                )}
                {latestChange && (
                  <Link
                    href="/changelog"
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-500 hover:text-signal-primary transition-colors"
                  >
                    <span className="text-ink-600">{isEnglish ? 'Latest' : '최근'}</span>
                    <span className="text-ink-400 truncate">{latestChange.title}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Featured echo — the hero artifact */}
        {featured && (
          <div className="relative layout-narrative px-4 sm:px-6 pb-14 sm:pb-16">
            <Reveal delay={100}>
              <EchoHeroCard pattern={featured} />
            </Reveal>

            <Reveal delay={160}>
              <EpistemicBanner className="mt-3" />
            </Reveal>

            {runners.length > 0 && (
              <Reveal delay={200} className="mt-4">
                <div className="surface px-2 py-2">
                  <div className="px-3 pt-1 pb-2 text-[11px] font-mono uppercase tracking-wider text-ink-500">
                    {isEnglish ? 'More strong echoes' : '다른 강한 패턴'}
                  </div>
                  {runners.map(p => (
                    <RunnerRow key={p.id} pattern={p} />
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        )}
      </section>

      {/* ═══════ WHY IT ECHOES ═══════ */}
      <section id="why" className="layout-narrative px-4 sm:px-6 py-14 sm:py-20 scroll-mt-20 border-b border-ink-900/60">
        <Reveal>
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
              {isEnglish ? 'Mechanism' : '작동 원리'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-ink-100 mb-3">
            {isEnglish ? 'Why does Korean law echo global agendas?' : '왜 글로벌 의제가 한국 법의 뻐꾸기가 될까요?'}
          </h2>
          <p className="text-readable text-ink-400 max-w-3xl">
            {isEnglish
              ? 'Soft law from UN, OECD, BIS, and EU bodies travels through expert and agency networks into Korean statutes — often almost word for word. Below: five moves that chain those networks together.'
              : 'UN·OECD·BIS·EU의 연성법이 전문가·기관 네트워크를 거쳐 한국 법령으로 옮겨 옵니다 — 종종 거의 그대로. 아래는 그 네트워크를 잇는 다섯 단계입니다.'}
            {' '}
            <Link href="/methodology" className="text-signal-primary hover:underline">
              {isEnglish ? 'Read the method →' : '방법론 보기 →'}
            </Link>
          </p>
        </Reveal>

        {/* Kelly chain — 5 moves */}
        <Reveal delay={80} className="mt-6">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {chain.map((s, i) => (
              <div key={i} className="surface p-4 h-full">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono text-signal-primary/50">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-semibold text-ink-100">{isEnglish ? s.titleEn : s.titleKo}</span>
                </div>
                <p className="text-readable-sm text-ink-500">{isEnglish ? s.descEn : s.descKo}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Soft law → statute flow (thin diagram, no prose) */}
        <Reveal delay={90} className="mt-5">
          <div
            className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-3 px-2 rounded-xl border border-ink-900/60 bg-vault-surface/40"
            aria-label={isEnglish ? 'Soft law to Korean statute pathway' : '연성법에서 한국 법령으로의 경로'}
          >
            {(isEnglish
              ? ['Soft law', 'Networks', 'Korean statute', 'Agency rule', 'Citizen']
              : ['연성법', '네트워크', '한국 법령', '기관 규칙', '국민']
            ).map((label, i, arr) => (
              <div key={label} className="inline-flex items-center gap-1.5 sm:gap-2">
                <span className="text-[11px] sm:text-xs font-mono font-medium text-ink-300 px-2 py-1 rounded-md border border-ink-800/70 bg-ink-950/50">
                  {label}
                </span>
                {i < arr.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-ink-600 shrink-0" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* The ten networks — inline accordion; tap a lane to expand its Korea proof */}
        <Reveal delay={110} className="mt-6">
          <div id="matrix" className="scroll-mt-20">
            <div className="flex items-baseline justify-between gap-3 mb-3">
              <h3 className="text-sm font-semibold text-ink-200">
                {isEnglish ? 'The ten networks — Korea evidence' : '10개 네트워크 — 한국 실증'}
              </h3>
              <span className="text-[11px] font-mono text-ink-400">
                {isEnglish ? 'tap to expand · patterns per lane' : '눌러서 펼치기 · 레인별 패턴'}
              </span>
            </div>
            {/* items-start: closed <details> must not stretch to the open sibling's
                row height — otherwise the empty stretched body looks like a blank
                expanded lane (Interpretive next to Explanatory, etc.). */}
            <div className="grid gap-1.5 sm:grid-cols-2 items-start">
              {matrixKoreaRows.map(row => {
                const pats = networkPatterns[row.title] ?? [];
                return (
                  <details
                    key={row.n}
                    className="group self-start w-full surface-elevated overflow-hidden transition-all duration-150 ease-out-strong hover:border-ink-700/60 open:border-signal-primary/25"
                  >
                    {/* Collapsed — the slim teaser row */}
                    <summary className="list-none cursor-pointer flex items-center gap-3 px-3 py-2.5 active:scale-[0.995] transition-transform [&::-webkit-details-marker]:hidden">
                      <span className="shrink-0 w-6 text-[11px] font-mono text-signal-primary/50 tabular-nums">
                        {String(row.n).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-semibold text-ink-100 group-open:text-signal-primary transition-colors truncate">
                          {row.title}
                        </div>
                        <div className="text-[11px] text-ink-400 line-clamp-2 leading-snug">{row.role}</div>
                      </div>
                      <span className="shrink-0 text-sm font-mono-num text-ink-400 tabular-nums">
                        {loading ? '—' : pats.length}
                      </span>
                      <ChevronDown className="shrink-0 w-4 h-4 text-ink-600 transition-transform duration-200 group-open:rotate-180" />
                    </summary>

                    {/* Expanded — compact Korea proof */}
                    <div className="border-t border-ink-800/60 px-3 py-4 space-y-4">
                      <div>
                        <span className="text-[11px] font-mono text-signal-success/80 uppercase tracking-wider">
                          {isEnglish ? 'Korea Proof' : '한국 실증'}
                        </span>
                        <p className="text-ink-300 text-readable-sm mt-2">{row.koreaProof}</p>
                        {!isEnglish && <p className="text-ink-400 text-readable-sm mt-2 border-l border-ink-700 pl-4">{row.koreaProofKo}</p>}
                      </div>

                      <div className="border border-signal-secondary/15 rounded-xl p-4 bg-signal-secondary/[0.03]">
                        <span className="text-[11px] font-mono text-signal-secondary uppercase tracking-wider">Therefore</span>
                        <p className="text-ink-300 text-sm mt-2 leading-relaxed">{row.therefore}</p>
                        {!isEnglish && <p className="text-ink-400 text-sm mt-2 leading-relaxed">{row.thereforeKo}</p>}
                      </div>

                      {pats.length > 0 && (
                        <div>
                          <span className="text-[11px] font-mono text-ink-500 uppercase tracking-wider">
                            {isEnglish ? 'Related echo patterns' : '관련 패턴'}
                          </span>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {pats.slice(0, 4).map(p => (
                              <Link
                                key={p.id}
                                href={`/pattern/${p.id}`}
                                className="text-sm px-3 py-1.5 bg-signal-success/10 text-signal-success rounded-lg border border-signal-success/20 hover:border-signal-success transition-colors active:scale-[0.97]"
                              >
                                {p.echoTitle || p.topic}
                              </Link>
                            ))}
                            {pats.length > 4 && (
                              <Link
                                href={`/tracker?category=${(NETWORK_CATEGORY_MAP[row.title] ?? [])[0] ?? ''}`}
                                className="text-sm px-3 py-1.5 text-ink-500 hover:text-signal-primary transition-colors"
                              >
                                {isEnglish ? `+${pats.length - 4} more` : `+${pats.length - 4}개 더`}
                              </Link>
                            )}
                          </div>
                        </div>
                      )}

                      <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-signal-primary transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />
                        {row.sourceLabel}
                      </a>
                    </div>
                  </details>
                );
              })}
            </div>
            <div className="mt-3 text-[11px] font-mono text-ink-500">
              {isEnglish ? '10 networks · 5 moves · James P. Kelly III' : '10개 네트워크 · 5단계 · James P. Kelly III'}
            </div>
          </div>
        </Reveal>

        {/* Recurring mechanisms */}
        <Reveal delay={140} className="mt-9">
          <h3 className="text-sm font-semibold text-ink-200 mb-1">
            {isEnglish ? 'The recurring mechanisms' : '반복되는 메커니즘'}
          </h3>
          <p className="text-readable-sm text-ink-500 mb-4 max-w-xl">
            {isEnglish
              ? 'The same handful of forces show up behind almost every echo.'
              : '거의 모든 패턴 뒤에는 같은 몇 가지 힘이 작동합니다.'}
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {mechanisms.map((m, i) => (
              <div key={i} className="surface p-4 flex gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-signal-primary shrink-0 mt-1.5" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink-100">{isEnglish ? m.termEn : m.termKo}</div>
                  <div className="text-[11px] font-mono text-ink-500 mb-1.5">{isEnglish ? m.termKo : m.termEn}</div>
                  <p className="text-readable-sm text-ink-500">{isEnglish ? m.defEn : m.defKo}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[11px] font-mono">
            <Link href="/lexicon" className="inline-flex items-center gap-1 text-signal-primary hover:gap-2 transition-all">
              {isEnglish ? 'Browse the agenda-wording lexicon' : '어휘집에서 의제 표현 보기'} <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ═══════ HOW WE VERIFY ═══════ */}
      <section id="how" className="layout-narrative px-4 sm:px-6 py-14 sm:py-20 scroll-mt-20 border-b border-ink-900/60">
        <Reveal>
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
              {isEnglish ? 'Method' : '방법'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-ink-100 mb-2">
            {isEnglish ? 'How we verify each echo' : '각 패턴을 검증하는 방법'}
          </h2>
          <p className="text-readable-sm text-ink-500 mb-8 max-w-xl">
            {isEnglish
              ? 'Three steps, fully sourced. You never have to take our word for it.'
              : '세 단계, 모두 출처 기반. 저희 말을 그냥 믿으실 필요가 없습니다.'}
          </p>
        </Reveal>

        <figure className="mb-8 max-w-3xl">
          <video data-workflow-preview controls muted loop playsInline preload="none"
            poster="/media/policy-workflow.jpg" width="960" height="540"
            className="block w-full h-auto rounded-xl border border-ink-800"
            aria-label={isEnglish ? 'PolicyEcho walkthrough: open a pattern, inspect evidence, and check primary sources' : 'PolicyEcho 사용 예시: 패턴 열기, 근거 검토, 1차 출처 확인'}>
            <source src="/media/policy-workflow.mp4" type="video/mp4" />
            <a href="/media/policy-workflow.mp4">{isEnglish ? 'Watch the walkthrough' : '사용 예시 보기'}</a>
          </video>
          <figcaption className="mt-3 text-sm text-ink-400">
            {isEnglish ? 'Open a pattern. Inspect the evidence. Check the primary sources.' : '패턴을 열고, 근거를 검토하고, 1차 출처를 확인하세요.'}
          </figcaption>
        </figure>

        <div className="grid gap-3 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="surface h-full p-5">
                <div className="text-2xl font-bold font-mono text-signal-primary/40 mb-3">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-sm font-semibold text-ink-100 mb-1.5">
                  {isEnglish ? step.titleEn : step.titleKo}
                </h3>
                <p className="text-readable-sm text-ink-500">
                  {isEnglish ? step.descEn : step.descKo}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════ GO DEEPER ═══════ */}
      <section className="layout-narrative px-4 sm:px-6 py-14 sm:py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-primary" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-ink-500">
              {isEnglish ? 'Tools' : '도구'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-ink-100 mb-2">
            {isEnglish ? 'Go deeper' : '더 깊이 보기'}
          </h2>
          <p className="text-readable-sm text-ink-500 mb-8 max-w-xl">
            {isEnglish
              ? 'Six tools on one database. Every pattern links back to primary sources.'
              : '하나의 데이터베이스, 여섯 가지 도구. 모든 패턴은 1차 출처로 이어집니다.'}
          </p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {routes.map((route, i) => {
            const Icon = route.icon;
            return (
              <Reveal key={route.href} delay={i * 70}>
                <Link
                  href={route.href}
                  className="group evidence-card p-5 border-ink-900/60 hover:border-signal-primary/30 h-full flex flex-col"
                >
                  <div className="flex items-start gap-3 mb-2.5">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-signal-primary/5 border border-signal-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-signal-primary" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-sm font-semibold text-ink-100 group-hover:text-signal-primary transition-colors pt-1.5">
                      {isEnglish ? route.titleEn : route.titleKo}
                    </h3>
                  </div>
                  <p className="text-readable-sm text-ink-500 flex-1">
                    {isEnglish ? route.descEn : route.descKo}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ═══════ PROOF STRIP ═══════ */}
      <section className="border-t border-ink-900/60">
        <div className="layout-narrative px-4 sm:px-6 py-10 sm:py-12">
          <Reveal>
            <p className="text-readable-sm text-ink-400 max-w-2xl">
              {isEnglish
                ? 'Every pattern links to the original global document and the matching Korean statute. You do not have to trust us. You only have to click.'
                : '모든 패턴은 원본 글로벌 문서와 일치하는 한국 법령에 연결됩니다. 저희를 믿을 필요가 없습니다. 클릭하기만 하면 됩니다.'}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-ink-900/60">
        <div className="layout-narrative px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="text-caption text-ink-600 font-mono">
            {loading ? '…' : patterns.length} patterns · {loading ? '…' : patterns.filter(p => p.confidenceTier === 'A').length} Tier A · {loading ? '…' : verifiedCount} source-linked · {loading ? '…' : agencyCount} agencies
          </span>
          <a
            href="https://russkysong.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-caption text-ink-600 hover:text-signal-primary transition-colors font-mono link-underline"
          >
            russkysong.com
          </a>
        </div>
      </footer>
    </div>
  );
}
