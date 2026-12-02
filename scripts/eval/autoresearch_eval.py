#!/usr/bin/env python3
"""Immutable PolicyEcho quality metric for the autoresearch ratchet.

Agents must not edit this file. Wraps `npm test` only.
Full `npm run ci` stays a ship gate, not this loop.
"""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TIMEOUT_SEC = 600


def run(cmd: list[str]) -> tuple[int, str]:
    try:
        result = subprocess.run(
            cmd,
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=TIMEOUT_SEC,
        )
        return result.returncode, f"{result.stdout}{result.stderr}"
    except subprocess.TimeoutExpired:
        return 1, "EVAL_TIMEOUT\n"


def failed_count(out: str, status: int) -> int:
    if "EVAL_TIMEOUT" in out:
        return 1
    if status == 0:
        return 0
    match = re.search(r"(?:Tests|Test Files)\s+(\d+) failed", out)
    if match:
        return int(match.group(1))
    match = re.search(r"(\d+) failed", out)
    n = int(match.group(1)) if match else 0
    return n if n else 1


def main() -> int:
    status, out = run(["npm", "run", "test"])
    tests_failed = failed_count(out, status)
    val_score = 1000 * tests_failed
    print("---")
    print(f"val_score:          {val_score:.6f}")
    print(f"tests_failed:       {tests_failed}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
