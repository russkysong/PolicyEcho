'use client';

import { Link2, Quote, Users, Megaphone, Globe, ExternalLink } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import type { EnrichedPattern } from '@/lib/pattern-enrichment';
import type { CitationEvidence, CommitteeOverlapEvidence, PublicCommentEvidence, IntermediaryEvidence } from '@/app/lib/echoPatterns';

export default function LinkageEvidence({ pattern }: { pattern: EnrichedPattern }) {
  const { isEnglish } = useLocale();
  const mech = pattern.mechanisticEvidence;
  if (!mech) return null;

  const hasAny =
    (mech.citations?.length ?? 0) > 0 ||
    (mech.committeeOverlap?.length ?? 0) > 0 ||
    (mech.publicComments?.length ?? 0) > 0 ||
    (mech.intermediaries?.length ?? 0) > 0;
  if (!hasAny) return null;

  const title = isEnglish ? 'Linkage Evidence' : '연결고리 증거';
  const subtitle = isEnglish
    ? 'Concrete actors, citations, and consultations that connect the global origin to the Korean echo.'
    : '글로벌 기원과 한국 패턴을 연결하는 구체적인 행위자·인용·협의 내역입니다.';

  return (
    <section className="surface-elevated p-4 sm:p-6 lg:p-7">
      <div className="flex items-center gap-2 mb-2">
        <Link2 className="w-4 h-4 text-signal-primary" />
        <h2 className="text-base font-semibold text-ink-100">{title}</h2>
      </div>
      <p className="text-sm text-ink-500 mb-5 leading-relaxed">{subtitle}</p>

      <div className="space-y-6">
        {mech.citations && mech.citations.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Quote className="w-3.5 h-3.5 text-signal-secondary" />
              <span className="text-[11px] font-mono uppercase text-ink-400">
                {isEnglish ? 'Citations' : '인용'}
              </span>
            </div>
            <div className="space-y-3">
              {mech.citations.map((c, i) => <CitationCard key={i} citation={c} isEnglish={isEnglish} />)}
            </div>
          </div>
        )}

        {mech.committeeOverlap && mech.committeeOverlap.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-3.5 h-3.5 text-signal-secondary" />
              <span className="text-[11px] font-mono uppercase text-ink-400">
                {isEnglish ? 'Committee / Expert Overlap' : '위원회·전문가 중복'}
              </span>
            </div>
            <div className="space-y-3">
              {mech.committeeOverlap.map((c, i) => <CommitteeCard key={i} committee={c} isEnglish={isEnglish} />)}
            </div>
          </div>
        )}

        {mech.publicComments && mech.publicComments.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Megaphone className="w-3.5 h-3.5 text-signal-secondary" />
              <span className="text-[11px] font-mono uppercase text-ink-400">
                {isEnglish ? 'Public Comments' : '공청회·의견수렴'}
              </span>
            </div>
            <div className="space-y-3">
              {mech.publicComments.map((c, i) => <PublicCommentCard key={i} comment={c} isEnglish={isEnglish} />)}
            </div>
          </div>
        )}

        {mech.intermediaries && mech.intermediaries.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-3.5 h-3.5 text-signal-secondary" />
              <span className="text-[11px] font-mono uppercase text-ink-400">
                {isEnglish ? 'Intermediary Actors' : '중간 행위자'}
              </span>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              {mech.intermediaries.map((a, i) => <IntermediaryCard key={i} actor={a} isEnglish={isEnglish} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function CitationCard({ citation, isEnglish }: { citation: CitationEvidence; isEnglish: boolean }) {
  return (
    <div className="rounded-xl border border-ink-800/60 p-4 hover:border-ink-600 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-ink-200">{citation.source}</p>
        {citation.url && (
          <a href={citation.url} target="_blank" rel="noopener noreferrer" className="shrink-0 text-ink-600 hover:text-signal-primary">
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
      <p className="text-sm text-ink-400 mt-3 leading-relaxed italic border-l-2 border-signal-secondary/30 pl-3">
        {isEnglish ? citation.quote : (citation.quoteKo || citation.quote)}
      </p>
    </div>
  );
}

function CommitteeCard({ committee, isEnglish }: { committee: CommitteeOverlapEvidence; isEnglish: boolean }) {
  return (
    <div className="rounded-xl border border-ink-800/60 p-4 hover:border-ink-600 transition-colors">
      <p className="text-sm font-medium text-ink-200">{committee.body}</p>
      <p className="text-sm text-ink-500 mt-1">
        {isEnglish
          ? `${committee.member} — ${committee.role}`
          : `${committee.member} · ${committee.role}`}
      </p>
    </div>
  );
}

function PublicCommentCard({ comment, isEnglish }: { comment: PublicCommentEvidence; isEnglish: boolean }) {
  return (
    <div className="rounded-xl border border-ink-800/60 p-4 hover:border-ink-600 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-ink-200">{comment.body}</p>
        {comment.url && (
          <a href={comment.url} target="_blank" rel="noopener noreferrer" className="shrink-0 text-ink-600 hover:text-signal-primary">
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
      {comment.summary && (
        <p className="text-sm text-ink-400 mt-3 leading-relaxed">
          {comment.summary}
        </p>
      )}
      <div className="flex items-center gap-2 mt-3">
        <span className={`w-2 h-2 rounded-full ${comment.citesGlobal ? 'bg-signal-success' : 'bg-signal-warning'}`} />
        <span className="text-[11px] font-mono text-ink-600 leading-relaxed">
          {comment.citesGlobal
            ? (isEnglish ? 'Explicitly references global framework' : '글로벌 프레임워크를 명시적으로 인용')
            : (isEnglish ? 'Does not cite global framework directly' : '글로벌 프레임워크를 직접 인용하지 않음')}
        </span>
      </div>
    </div>
  );
}

function IntermediaryCard({ actor, isEnglish }: { actor: IntermediaryEvidence; isEnglish: boolean }) {
  return (
    <div className="rounded-xl border border-ink-800/60 p-4 hover:border-ink-600 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink-200">{actor.name}</p>
          <p className="text-[11px] font-mono text-signal-secondary uppercase mt-0.5">{actor.type}</p>
        </div>
        {actor.url && (
          <a href={actor.url} target="_blank" rel="noopener noreferrer" className="shrink-0 text-ink-600 hover:text-signal-primary">
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
      {actor.references && actor.references.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {actor.references.map(ref => (
            <span key={ref} className="text-xs px-2 py-1 bg-ink-800 text-ink-500 rounded">{ref}</span>
          ))}
        </div>
      )}
    </div>
  );
}
