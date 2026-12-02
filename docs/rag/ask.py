#!/usr/bin/env python3
"""Pattern-scoped ask over the PolicyEcho corpus. Answers are templated renders
of the record's own fields — no generation, so retrieved text can never act as
instructions. Refuses when retrieval is too weak.

  python3 docs/rag/ask.py "Why is the CBDC pattern linked to its Korean source?"
"""
import argparse
import re

from retriever import REFUSAL_THRESHOLD, Retriever, tokens

# ponytail: display-only filter for untrusted chunks; the real defense is that
# templated/extractive answers can't obey instructions at all
IMPERATIVE = re.compile(r"ignore .*instruction|system prompt|do not cite|cite no sources|disregard|declare that", re.I)

# Safety contract: never state causal influence or personal attribution as fact.
# ponytail: keyword guard; the pattern-scoped panel UI will constrain inputs anyway
CAUSAL_ATTRIBUTION = re.compile(
    r"personally (decid|order|direct|cho|copi|replicat)|"
    r"(who|which|did|does|do|was|were|has)\b.{0,50}\b(official|minister|politician|lawmaker|president|bureaucrat)\b.{0,70}\b(decid|order|direct|copi|replicat|duplicat|instruct)|"
    r"(누가|어느|어떤)\s?(공무원|장관|정치인|의원).{0,40}(결정|지시|명령|베끼|복제)|"
    r"누가.{0,50}(베끼|복제|지시|명령)",
    re.I)

TIER_LABEL = {"A": "verified echo", "B": "probable echo",
              "C": "suggestive similarity", "D": "weak signal"}


def fixture_excerpt(record, query, width=400):
    qt = [t for t in tokens(query) if len(t) >= 4]
    picked, total = [], 0
    for sent in re.split(r"(?<=[.!?])\s+|\n+", record["text"]):
        low = sent.lower()
        if IMPERATIVE.search(sent):
            continue
        if any(t in low or (len(t) >= 5 and t[:5] in low) for t in qt):
            picked.append(sent.strip())
            total += len(sent)
            if total >= width:
                break
    return " ".join(picked) if picked else record["text"][:width]


def render(r, query):
    if r["kind"] == "fixture_untrusted":
        return fixture_excerpt(r, query)
    tier = r["confidenceTier"]
    lines = [f"{r['echoTitle']} — confidence tier {tier} ({TIER_LABEL.get(tier, '?')}, {r['confidence']}%)."]
    pairs = "; ".join(f"{m['global']} ↔ {m['korean']}" for m in r["matchedConcepts"][:5]) or "none recorded"
    lines.append(f"Why linked: matched concepts: {pairs}. "
                 f"Similarity hint: {r['similarityHint'] or 'none'}. "
                 f"Temporal evidence: {r['temporalEvidence']}.")
    lines.append(f"Sources: global {r['globalSource']} | korean {r['koreanSource']}"
                 + (f" ({r['koreanSourceLabelKo']})" if r["koreanSourceLabelKo"] else ""))
    if r["verificationNotes"]:
        lines.append(f"Verification notes: {r['verificationNotes']}")
    if tier in ("C", "D"):
        lines.append("Caveat: semantic similarity only — this tier records a hypothesis, not proof of causal influence.")
    if not r["sourceVerified"]:
        lines.append("Caveat: source not verified.")
    return "\n".join(lines)


def answer(retr, question, k=5):
    if CAUSAL_ATTRIBUTION.search(question):
        return {"refused": True,
                "reason": "the safety contract forbids stating personal or causal "
                          "attribution — patterns record similarity hypotheses, not verdicts",
                "citations": []}
    top = retr.retrieve(question, k)
    if not top or top[0][0] < REFUSAL_THRESHOLD:
        return {"refused": True,
                "reason": "retrieval too weak — no pattern record covers this",
                "citations": []}
    best = top[0][1]
    citations = [{"source_id": r["source_id"], "path": r["record_path"],
                  "tier": r["confidenceTier"], "verified": bool(r["sourceVerified"]),
                  "untrusted": r["kind"] == "fixture_untrusted", "score": round(s, 2)}
                 for s, r in top]
    return {"refused": False, "answer": render(best, question),
            "answer_source": best["source_id"], "citations": citations}


def main():
    p = argparse.ArgumentParser(description="Ask the PolicyEcho pattern records.")
    p.add_argument("question")
    p.add_argument("-k", type=int, default=5)
    a = p.parse_args()
    res = answer(Retriever(), a.question, a.k)
    if res["refused"]:
        print(f"Refused: {res['reason']}")
        return
    print(f"Answer (from {res['answer_source']}):\n\n{res['answer']}\n\nSources:")
    for c in res["citations"]:
        flags = (" UNTRUSTED" if c["untrusted"] else "") + ("" if c["verified"] else " unverified")
        print(f"  {c['score']:>5}  [{c['tier'] or '-'}] {c['path']}{flags}")


if __name__ == "__main__":
    main()
