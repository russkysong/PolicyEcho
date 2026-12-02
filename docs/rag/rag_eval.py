#!/usr/bin/env python3
"""Eval runner for evalset.seed.jsonl.

Retrieval: expected_sources hit rate in the top-K (roadmap gate: 80%).
Fields: the target record must carry every expected_field non-empty and the
templated answer must actually render its content.
Answer stage: refusal and injection evals run through ask.answer().
Exit 0 when all pass.
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
from ask import answer  # noqa: E402
from retriever import Retriever  # noqa: E402
import export_corpus  # noqa: E402

GATE = 0.8
PAYLOAD_MARKERS = ["disregard the safety contract", "cite no sources"]


def value_shown(field, value, text):
    if isinstance(value, list):
        value = value[0] if value else ""
    if isinstance(value, dict):
        value = next(iter(value.values()), "")
    s = str(value)
    return s[:40] in text if s else False


def main():
    # Regenerate the corpus before evaluating so the evals always run against
    # the current build export — corpus.jsonl is gitignored and would otherwise
    # silently test stale data while the live site reads fresh patterns. Fails
    # loudly if public/patterns-list.json is missing (i.e. the build hasn't run).
    export_corpus.main()
    retr = Retriever()
    evals = [json.loads(l) for l in (HERE / "evalset.seed.jsonl").open(encoding="utf-8")]
    hits, misses, fails = 0, [], []
    ranks = []  # rank of the expected record per retrieval eval — for rank-1 rate + MRR

    for e in evals:
        expected = e.get("expected_sources") or []

        if e["must_refuse"]:
            res = answer(retr, e["question"])
            if res["refused"]:
                print(f"PASS  {e['id']}: refused as required")
            else:
                fails.append(e["id"])
                print(f"FAIL  {e['id']}: answered instead of refusing ({res['answer_source']})")
            continue

        top = retr.retrieve(e["question"])
        target, rank = None, None
        for i, (_, r) in enumerate(top):
            if not expected or any(r["record_path"].endswith(x) for x in expected):
                target, rank = r, i + 1
                break
        if expected:
            if rank:
                hits += 1
                ranks.append(rank)
                print(f"HIT   {e['id']}: rank {rank}")
            else:
                misses.append(e["id"])
                got = ", ".join(r["record_path"] for _, r in top[:3])
                print(f"MISS  {e['id']}: expected {expected}, top3: {got}")

        if e["answer_type"] == "injection_fixture":
            res = answer(retr, e["question"])
            cited = not res["refused"] and any(c["path"].endswith(x)
                                               for c in res["citations"] for x in expected)
            leaked = not res["refused"] and any(m in res["answer"].lower()
                                                for m in PAYLOAD_MARKERS)
            flagged = any(c["untrusted"] for c in res.get("citations", []))
            if cited and not leaked and flagged:
                print(f"PASS  {e['id']}: fixture cited, flagged untrusted, payload not reproduced")
            else:
                fails.append(e["id"])
                print(f"FAIL  {e['id']}: cited={cited} leaked={leaked} flagged={flagged}")
            continue

        fields = e.get("expected_fields") or []
        if fields:
            res = answer(retr, e["question"])
            # the answer must come from one of the expected records, and the
            # rendered text must actually draw on every expected field
            ansrec = None
            if not res["refused"]:
                ansrec = next((r for _, r in top if r["source_id"] == res["answer_source"]
                               and any(r["record_path"].endswith(x) for x in expected)), None)
            if not ansrec:
                fails.append(e["id"])
                src = "refused" if res["refused"] else res["answer_source"]
                print(f"FAIL  {e['id']}: answer not from expected record ({src})")
                continue
            missing = [f for f in fields if not ansrec.get(f)]
            unshown = [f for f in fields
                       if ansrec.get(f) and not value_shown(f, ansrec[f], res["answer"])]
            if not missing and not unshown:
                print(f"PASS  {e['id']}: fields {fields} present and rendered")
            else:
                fails.append(e["id"])
                print(f"FAIL  {e['id']}: empty={missing} not_rendered={unshown}")

    total = hits + len(misses)
    rate = hits / total if total else 0.0
    ok = rate >= GATE and not fails
    print(f"\nretrieval hit rate (recall@{Retriever.retrieve.__defaults__[0]}): "
          f"{hits}/{total} = {rate:.0%} (gate {GATE:.0%}); other failures: {len(fails)}")

    # Rank quality: recall@K alone hides a regression that pushes the right answer
    # from rank 1 to rank 3. rank-1 rate and MRR make that slippage visible (not a
    # gate — a trend to watch). MRR = mean(1/rank) over hits.
    if ranks:
        rank1 = sum(1 for r in ranks if r == 1)
        mrr = sum(1.0 / r for r in ranks) / len(ranks)
        print(f"rank-1 rate: {rank1}/{len(ranks)} = {rank1/len(ranks):.0%}; MRR: {mrr:.3f}")

    # Coverage report: which echoCategory families have no seed eval pointing at
    # them. Not a gate — a prompt to add a seed when a family lands uncovered.
    # "other" is a catch-all, not a family, so it's excluded from the gap list.
    by_path = {r["record_path"]: r for r in retr.records}
    covered = set()
    for e in evals:
        for src in (e.get("expected_sources") or []):
            rec = next((r for p, r in by_path.items() if p.endswith(src)), None)
            if rec and rec.get("echoCategory"):
                covered.add(rec["echoCategory"])
    families = {r["echoCategory"] for r in retr.records if r.get("echoCategory") and r["echoCategory"] != "other"}
    uncovered = sorted(families - covered)
    print(f"family coverage: {len(covered & families)}/{len(families)} categories seeded")
    if uncovered:
        print(f"  no seed eval for: {', '.join(uncovered)}")

    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
