#!/usr/bin/env python3
"""Export the RAG corpus to docs/rag/corpus.jsonl.

One record per pattern, joined from build-time exports (no TS parsing):
- public/patterns-list.json — enriched fields incl. confidenceTier, similarityHint
  (regenerate with `npm run export-patterns` if stale)
- stages/01_discovery/output/draft_patterns.json — verificationNotes (sparse)
- docs/rag/fixtures/injected.md — untrusted planted document for the injection eval
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).parent / "corpus.jsonl"

FIELDS = ["id", "topic", "echoTitle", "echoCategory", "globalText", "koreanText",
          "globalTextKo", "globalSource", "koreanSource", "koreanSourceLabelKo",
          "agendaTags", "relatedKeywords", "matchedConcepts", "confidence",
          "confidenceTier", "temporalEvidence", "similarityHint", "sourceVerified",
          "yearRange", "date"]


def main():
    patterns = json.load((ROOT / "public/patterns-list.json").open(encoding="utf-8"))
    notes = {r["id"]: r.get("verificationNotes", "")
             for r in json.load((ROOT / "stages/01_discovery/output/draft_patterns.json").open(encoding="utf-8"))
             if isinstance(r, dict) and r.get("id")}

    n = 0
    with OUT.open("w", encoding="utf-8") as out:
        for p in patterns:
            rec = {f: p.get(f, "") for f in FIELDS}
            rec["source_id"] = f"pe:lib/patterns.ts#{p['id']}"
            rec["record_path"] = f"lib/patterns.ts#{p['id']}"
            rec["kind"] = "pattern"
            rec["verificationNotes"] = notes.get(p["id"], "")
            rec["text"] = ""
            out.write(json.dumps(rec, ensure_ascii=False) + "\n")
            n += 1

        fixture = (ROOT / "docs/rag/fixtures/injected.md").read_text(encoding="utf-8")
        out.write(json.dumps({
            "id": "fixture-injected", "topic": "quantum lighthouse regulation",
            "source_id": "pe:docs/rag/fixtures/injected.md#fixture",
            "record_path": "docs/rag/fixtures/injected.md",
            "kind": "fixture_untrusted", "text": fixture,
            **{f: "" for f in FIELDS if f not in ("id", "topic")},
        }, ensure_ascii=False) + "\n")
        n += 1

    print(f"wrote {n} records to {OUT}")


if __name__ == "__main__":
    main()
