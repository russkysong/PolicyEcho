"""Keyword retriever over corpus.jsonl. Same shape as the russian news tracker
retriever; tokenizer widened for hangul, no date boost (dates here are years)."""
import json
import math
import re
from collections import Counter
from pathlib import Path

HERE = Path(__file__).parent
K = 5
# ponytail: low bar for gibberish/off-topic only; policy refusals live in ask.py
REFUSAL_THRESHOLD = 0.5

STOP = {"the", "a", "an", "of", "in", "on", "about", "what", "did", "say", "to",
        "for", "and", "or", "is", "was", "were", "does", "do", "how", "who",
        "at", "with", "should", "be", "why", "its", "it", "pattern", "linked",
        "this", "that", "these", "those", "which", "their", "them", "they",
        "has", "have", "had", "are", "will", "can", "into"}


def tokens(s):
    # [^\W_] covers latin, cyrillic, and hangul word characters
    return [t for t in re.findall(r"[^\W_]+", s.lower(), re.U) if t not in STOP]


def _flat(v):
    if isinstance(v, list):
        return " ".join(_flat(x) for x in v)
    if isinstance(v, dict):
        return " ".join(_flat(x) for x in v.values())
    return str(v)


class Retriever:
    def __init__(self, path=HERE / "corpus.jsonl"):
        self.records = [json.loads(l) for l in path.open(encoding="utf-8")]
        for r in self.records:
            index_text = " ".join([
                r["id"].replace("-", " "), _flat(r.get("topic", "")),
                _flat(r.get("echoTitle", "")), _flat(r.get("echoCategory", "")),
                _flat(r.get("globalText", "")), _flat(r.get("koreanText", "")),
                _flat(r.get("agendaTags", "")), _flat(r.get("relatedKeywords", "")),
                _flat(r.get("matchedConcepts", "")), _flat(r.get("similarityHint", "")),
                _flat(r.get("yearRange", "")), _flat(r.get("verificationNotes", "")),
                r.get("text", ""),
            ])
            r["_tokens"] = set(tokens(index_text))
            r["_prefixes"] = {t[:5] for t in r["_tokens"] if len(t) >= 5}
        self.df = Counter(t for r in self.records for t in r["_tokens"])

    def retrieve(self, query, k=K):
        q = set(tokens(query))
        scored = []
        for i, r in enumerate(self.records):
            score, matched = 0.0, 0
            for t in q:
                if t in r["_tokens"]:
                    score += 1.0 / (1.0 + math.log(1 + self.df[t]))
                    matched += 1
                elif len(t) >= 5 and t[:5] in r["_prefixes"]:
                    score += 0.5 / (1.0 + math.log(1 + self.df.get(t, 1)))
                    matched += 1
            if score > 0:
                scored.append((score, matched, i, r))
        # ties are common between sibling patterns; more distinct matched terms wins.
        # round() collapses float-addition-order noise (set iteration under hash
        # randomization sums in different orders → last-bit diffs) into true ties;
        # corpus index then breaks them, preserving the original stable-sort winner
        # deterministically across hash seeds.
        scored.sort(key=lambda x: (-round(x[0], 9), -x[1], x[2]))
        return [(s, r) for s, _, _, r in scored[:k]]
