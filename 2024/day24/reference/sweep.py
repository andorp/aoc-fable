#!/usr/bin/env python3
"""2024 Day 24: compare both bundles of part 1 with the reference on random devices.

    python3 2024/day24/reference/sweep.py [count] [first seed]      # 400 devices from seed 1

Refusals are counted apart from wrong numbers. A device that the reference refuses must be refused, and one that it answers must be
answered. Each run has a time limit, so a program that hangs is reported too.
"""
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import gen
import part1

BUNDLES = [os.path.join(HERE, "..", "js", f) for f in ("part1.js", "part1.opt.js")]


def run(bundle, path):
    try:
        done = subprocess.run(["node", bundle, path], capture_output=True, text=True, timeout=20)
        return done.stdout.strip() or "crash: " + done.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "timeout"


def one(seed, folder):
    text = gen.small(seed)
    path = os.path.join(folder, str(seed))
    with open(path, "w") as f:
        f.write(text)
    want = part1.solve(text)
    got = [run(b, path) for b in BUNDLES]
    good = all(g.startswith("refused: ") if want is None else g == str(want) for g in got)
    return seed, want, got, good


if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 400
    first = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(6) as pool:
        rows = list(pool.map(lambda s: one(s, folder), range(first, first + count)))
    why = {}
    for seed, want, got, good in rows:
        if want is None:
            why[got[0]] = why.get(got[0], 0) + 1
        if not good:
            print(f"DIFFERENT seed {seed}: expected {want}, got {got}")
    print(f"{count} devices, {sum(w is not None for _, w, _, _ in rows)} with a number, {sum(not g for *_, g in rows)} different")
    for k, n in sorted(why.items()):
        print(f"  {n:4} {k}")
    sys.exit(any(not g for *_, g in rows))
