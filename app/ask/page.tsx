'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Loader2, MessageCircleQuestion, Search, Sparkles } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import { AskRetriever } from '@/lib/ask-retriever';
import { smartAsk, isMarginalMatch, type AskIntent, type SmartAskResult } from '@/lib/ask-engine';
import { EVIDENCE_LABELS } from '@/lib/confidence-tier';
import type { PatternListItem } from '@/lib/patterns-list';
import type { ModelStatus } from '@/lib/semantic-search';
import TierBadge from '@/components/TierBadge';

const TIER_LABEL_EN: Record<string, string> = {
  A: 'verified echo', B: 'probable echo', C: 'suggestive similarity', D: 'weak signal',
};
const TIER_LABEL_KO: Record<string, string> = {
  A: '검증된 패턴', B: '개연성 있는 패턴', C: '유사성 시사', D: '약한 신호',
};

const EXAMPLES = [
  'Why is the CBDC digital currency pattern linked to its Korean source?',
  'What is weak in the WTO dispute settlement pattern?',
  '디지털화폐 패턴은 왜 한국 정책과 연결되었나요?',
];

// Templated, intent-led answer from the record's own fields — no generation,
// so retrieved text can never act as instructions (mirrors docs/rag/ask.py).
function Answer({ record, intent, isEnglish }: { record: PatternListItem; intent: AskIntent; isEnglish: boolean }) {
  const tier = record.confidenceTier;
  const lang = isEnglish ? 'en' : 'ko';
  const notes = [...(record.evidenceScorecard?.alternativeExplanations ?? []), ...(record.verificationNotes ?? [])];

  const header = (
    <p className="flex flex-wrap items-center gap-2">
      <Link href={`/pattern/${record.id}`} className="text-ink-100 font-medium hover:text-signal-primary">
        {record.echoTitle || record.topic}
      </Link>
      <TierBadge tier={tier} />
      <span className="text-ink-500">
        {isEnglish ? TIER_LABEL_EN[tier] : TIER_LABEL_KO[tier]}
        {record.confidence > 0 && !record.evidenceScorecard ? ` · ${record.confidence}%` : ''}
      </span>
    </p>
  );

  const concepts = record.matchedConcepts.length > 0 && (
    <p>
      {isEnglish ? 'Matched concepts: ' : '매칭된 개념: '}
      {record.matchedConcepts.slice(0, 5).map((m, i) => (
        <span key={i}>
          {i > 0 && '; '}
          {m.global} <span className="text-ink-600 font-mono">↔</span> {m.korean}
        </span>
      ))}
    </p>
  );

  const sources = (
    <p>
      <span className="text-ink-600 font-mono text-xs uppercase mr-2">{isEnglish ? 'Sources' : '출처'}</span>
      <a href={record.globalSource} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-signal-primary break-all">{record.globalSource}</a>
      <span className="text-ink-600"> | </span>
      <a href={record.koreanSource} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-signal-primary break-all">{record.koreanSource}</a>
      {record.koreanSourceLabelKo && <span className="text-ink-600"> ({record.koreanSourceLabelKo})</span>}
      {record.echoSources.filter(s => s.url !== record.globalSource && s.url !== record.koreanSource).map(source => (
        <span key={source.url}><br /><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-signal-primary break-all">{source.label}</a></span>
      ))}
    </p>
  );


  return (
    <div className="space-y-3 text-sm text-ink-300 leading-relaxed">
      {header}
      {record.evidenceNotes && <p>{isEnglish ? record.evidenceNotes : record.evidenceNotesKo ?? record.evidenceNotes}</p>}
      {intent === 'weak' && (
        <>
          {notes.length > 0
            ? <ul className="space-y-1 text-ink-400">{notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
            : <p className="text-ink-500">{isEnglish ? 'No specific weaknesses recorded during verification.' : '검증 과정에서 기록된 특이 약점이 없습니다.'}</p>}
        </>
      )}
      {intent === 'sources' && (
        <>
          {sources}
        </>
      )}
      {intent === 'timeline' && (
        <>
          {record.temporalEvidence && (
            <p>
              <span className="text-ink-600 font-mono text-xs uppercase mr-2">{isEnglish ? 'Temporal evidence' : '시점 증거'}</span>
              {EVIDENCE_LABELS.temporal[record.temporalEvidence][lang]}
            </p>
          )}
          <p>
            <span className="text-ink-600 font-mono text-xs uppercase mr-2">{isEnglish ? 'Timeline' : '타임라인'}</span>
            <span className="font-mono">{record.yearRange || record.date}</span>
          </p>
        </>
      )}
      {intent === 'scored' && (
        <>
          <p className="text-ink-400">{EVIDENCE_LABELS.tier[tier][lang]}</p>
          {record.confidence > 0 && !record.evidenceScorecard && (
            <p className="text-ink-500">
              {isEnglish
                ? `Editorial confidence ${record.confidence}% — judgment informed by the evidence scorecard, not a measurement.`
                : `편집 신뢰도 ${record.confidence}% — 증거 스코어카드를 반영한 판단이며 측정값이 아닙니다.`}
            </p>
          )}
        </>
      )}
      {intent === 'mechanism' && (
        <>
          {record.influenceMechanism.length > 0 ? (
            <p className="flex flex-wrap gap-2">
              {record.influenceMechanism.map(m => (
                <span key={m} className="text-xs px-3 py-1 bg-ink-800 text-ink-400 rounded border border-ink-800/40">{m}</span>
              ))}
            </p>
          ) : (
            <p className="text-ink-500">{isEnglish ? 'No influence mechanism recorded.' : '기록된 영향 메커니즘이 없습니다.'}</p>
          )}
          <p className="text-ink-600 text-xs">
            {isEnglish
              ? 'Documented actors and citations, where they exist, are on the pattern page under Linkage Evidence.'
              : '문서화된 행위자와 인용은 패턴 페이지의 연결고리 증거 섹션에 있습니다.'}
          </p>
        </>
      )}
      {intent === 'why' && (
        <>
          {concepts || <p className="text-ink-500">{isEnglish ? 'No curated concept matches recorded yet.' : '아직 큐레이션된 개념 매칭이 없습니다.'}</p>}
          {record.similarityHint && (
            <p>{isEnglish ? 'Similarity type: ' : '유사성 유형: '}<span className="text-ink-400">{record.similarityHint}</span></p>
          )}
          {record.semanticScore > 0 && (
            <p className="text-ink-500">
              {isEnglish
                ? `Cross-lingual similarity ${record.semanticScore}/100 — a computed signal, not proof.`
                : `교차 언어 유사도 ${record.semanticScore}/100 — 계산된 신호이며 증거는 아닙니다.`}
            </p>
          )}
          {sources}
        </>
      )}
    </div>
  );
}

function FamilyBlock({ family, isEnglish }: { family: NonNullable<Extract<SmartAskResult, { refused: false }>['family']>; isEnglish: boolean }) {
  const tierLine = Object.entries(family.tiers)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([t, n]) => `${n}× ${t}`)
    .join(', ');
  return (
    <div className="surface-elevated p-5 sm:p-6 border-l-2 border-signal-primary/30">
      <p className="text-sm text-ink-300 leading-relaxed mb-3">
        {isEnglish
          ? `${family.count} related patterns match this question (evidence tiers: ${tierLine}${family.sharedTags.length ? `; shared origin: ${family.sharedTags.join(', ')}` : ''}).`
          : `이 질문에 관련 패턴 ${family.count}건이 매칭됩니다 (증거 등급: ${tierLine}${family.sharedTags.length ? `; 공통 기원: ${family.sharedTags.join(', ')}` : ''}).`}
      </p>
      <div className="space-y-2">
        {family.members.map(m => (
          <Link key={m.id} href={`/pattern/${m.id}`}
            className="flex items-center gap-2 p-3 rounded-xl border border-ink-800/60 hover:border-signal-primary/25 hover:bg-ink-800/40 transition-all">
            <TierBadge tier={m.confidenceTier} />
            <p className="text-sm text-ink-200 truncate">{m.echoTitle || m.topic}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

// One-time reassurance: the model downloads once, then the browser caches it.
// This is the assurance layer — it tells the visitor a slow first search is
// expected and not their connection or a broken page.
function ModelStatusBar({ model, isEnglish }: { model: { status: ModelStatus; progress: number }; isEnglish: boolean }) {
  if (model.status === 'downloading') {
    return (
      <div className="mb-4 rounded-xl border border-signal-primary/20 bg-signal-primary/5 p-3">
        <div className="flex items-center gap-2 text-xs text-ink-300 mb-2">
          <Loader2 className="w-3.5 h-3.5 text-signal-primary animate-spin" />
          {isEnglish
            ? `Preparing on-device semantic search — one-time ~30MB download${model.progress > 0 ? ` (${model.progress}%)` : '…'}`
            : `기기 내 의미 검색 준비 중 — 최초 1회 약 30MB 다운로드${model.progress > 0 ? ` (${model.progress}%)` : '…'}`}
        </div>
        <div className="h-1.5 rounded-full bg-ink-800 overflow-hidden">
          <div className="h-full bg-signal-primary rounded-full transition-all duration-300" style={{ width: `${Math.max(4, model.progress)}%` }} />
        </div>
        <p className="text-[11px] text-ink-600 mt-2 leading-relaxed">
          {isEnglish
            ? 'You can search now — it runs on keywords until this finishes, then upgrades to semantic automatically. Cached after the first visit.'
            : '지금 바로 검색할 수 있습니다 — 완료 전까지는 키워드로 동작하며, 완료되면 자동으로 의미 검색으로 전환됩니다. 첫 방문 이후에는 캐시됩니다.'}
        </p>
      </div>
    );
  }
  if (model.status === 'ready') {
    return (
      <div className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-600">
        <Sparkles className="w-3 h-3 text-signal-primary" />
        {isEnglish ? 'Semantic search ready' : '의미 검색 준비됨'}
      </div>
    );
  }
  if (model.status === 'unavailable') {
    return (
      <div className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-600">
        {isEnglish ? 'Keyword mode (semantic model unavailable)' : '키워드 모드 (의미 모델 사용 불가)'}
      </div>
    );
  }
  return null;
}

export default function AskPage() {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();
  const retriever = useMemo(
    () => (patterns.length > 0 ? new AskRetriever(patterns) : null),
    [patterns],
  );
  const byId = useMemo(() => new Map(patterns.map(p => [p.id, p])), [patterns]);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SmartAskResult | null>(null);
  const [asking, setAsking] = useState(false);
  const [model, setModel] = useState<{ status: ModelStatus; progress: number }>({ status: 'idle', progress: 0 });

  // Warm the e5 model so the first hybrid query is fast, and subscribe to its
  // load status so the UI can reassure the user the ~30MB download is one-time.
  // Failure just means keyword-only mode (same degradation contract as search).
  useEffect(() => {
    let unsub = () => {};
    import('@/lib/semantic-search')
      .then(m => {
        unsub = m.onModelStatus(setModel);
        m.preloadSemanticModel();
      })
      .catch(() => {});
    return () => unsub();
  }, []);

  const run = async (q: string) => {
    setQuery(q);
    if (!retriever || !q.trim()) return;
    setAsking(true);
    // First query may fetch the module chunk and download the model; never
    // hang the answer on a slow or blocked network — degrade to keyword-only.
    const semantic = await Promise.race([
      import('@/lib/semantic-search')
        .then(m => (m.isSemanticSearchAvailable() ? m.searchPatterns(q, 10) : null))
        .catch(() => null),
      new Promise<null>(resolve => setTimeout(() => resolve(null), 12_000)),
    ]);
    setResult(smartAsk(retriever, byId, q, semantic));
    setAsking(false);
  };

  return (
    <div className="min-h-[calc(100dvh-3.5rem)] max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="flex items-center gap-2 mb-2">
        <MessageCircleQuestion className="w-5 h-5 text-signal-primary" />
        <h1 className="text-2xl font-bold text-ink-100 tracking-tight">{isEnglish ? 'Ask the Patterns' : '패턴에 묻기'}</h1>
      </div>
      <p className="text-sm text-ink-500 mb-6 leading-relaxed">
        {isEnglish
          ? 'Hybrid keyword + multilingual semantic retrieval over all 508 curated pattern records — ask in English or Korean. Answers are rendered from the matching record’s own fields — nothing is generated. Questions about personal or causal attribution are refused by design.'
          : '508개 큐레이션 패턴 레코드 전체에 대한 키워드 + 다국어 의미 기반 하이브리드 검색 — 영어나 한국어로 질문하세요. 답변은 매칭된 레코드의 필드에서 직접 렌더링되며 생성된 내용이 없습니다. 개인·인과 귀속 질문은 설계상 거부됩니다.'}
      </p>

      <ModelStatusBar model={model} isEnglish={isEnglish} />

      <form
        onSubmit={e => { e.preventDefault(); void run(query); }}
        className="flex gap-2 mb-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-600" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={isEnglish ? 'e.g. Why is the CBDC pattern linked to Korean policy?' : '예: CBDC 패턴은 왜 한국 정책과 연결되었나요?'}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-ink-900/60 border border-ink-800/60 text-sm text-ink-200 placeholder:text-ink-700 focus:outline-none focus:border-signal-primary/40"
          />
        </div>
        <button type="submit" disabled={loading || asking || !query.trim()} className="btn btn-ghost text-sm px-4 disabled:opacity-40">
          {loading || asking ? (isEnglish ? 'Working…' : '검색 중…') : (isEnglish ? 'Ask' : '질문')}
        </button>
      </form>

      {!result && (
        <div className="flex flex-wrap gap-2 mb-8">
          {EXAMPLES.map(ex => (
            <button key={ex} onClick={() => void run(ex)}
              className="text-xs px-3 py-1.5 rounded-full border border-ink-800/60 text-ink-500 hover:border-ink-600 hover:text-ink-300 transition-all">
              {ex}
            </button>
          ))}
        </div>
      )}

      {result?.refused && (
        <div className="surface-elevated p-5 text-sm text-ink-400 leading-relaxed border-l-2 border-signal-warning/40">
          {result.reason === 'causal-attribution'
            ? (isEnglish
              ? 'Refused: the safety contract forbids stating personal or causal attribution — patterns record similarity hypotheses, not verdicts.'
              : '거부됨: 안전 원칙상 개인 또는 인과 귀속을 단정할 수 없습니다 — 패턴은 판결이 아닌 유사성 가설을 기록합니다.')
            : (isEnglish
              ? 'Refused: retrieval too weak — no pattern record covers this question.'
              : '거부됨: 검색 신호가 너무 약합니다 — 이 질문을 다루는 패턴 레코드가 없습니다.')}
        </div>
      )}

      {result && !result.refused && (
        <div className="space-y-6">
          {result.family
            ? <FamilyBlock family={result.family} isEnglish={isEnglish} />
            : null}
          {isMarginalMatch(result) && (
            <p className="text-xs text-signal-warning/80 leading-relaxed">
              {isEnglish
                ? 'Closest pattern — not a strong match. Keyword-only mode, so read this as the nearest record rather than a direct answer.'
                : '가장 가까운 패턴 — 강한 매칭은 아닙니다. 키워드 전용 모드이므로 직접적인 답변이 아닌 가장 근접한 레코드로 읽어주세요.'}
            </p>
          )}
          <div className="surface-elevated p-5 sm:p-6">
            <Answer record={result.hits[0].record} intent={result.intent} isEnglish={isEnglish} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] font-mono uppercase text-ink-600">{isEnglish ? 'Top matches' : '상위 매칭'}</p>
              {result.mode === 'hybrid' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-ink-600">
                  <Sparkles className="w-3 h-3 text-signal-primary" />
                  {isEnglish ? 'semantic + keyword' : '의미 + 키워드'}
                </span>
              )}
            </div>
            <div className="space-y-2">
              {result.hits.map(h => (
                <Link key={h.record.id} href={`/pattern/${h.record.id}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-ink-800/60 hover:border-signal-primary/25 hover:bg-ink-800/40 transition-all">
                  <div className="min-w-0 flex-1 flex items-center gap-2">
                    <TierBadge tier={h.record.confidenceTier} />
                    <p className="text-sm text-ink-200 truncate">{h.record.echoTitle || h.record.topic}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono text-ink-600 font-mono-num">{h.score.toFixed(3)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
