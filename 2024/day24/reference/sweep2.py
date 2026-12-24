#!/usr/bin/env python3
"""2024 Day 24: test both bundles of part 2 on random adders with four exchanged pairs of outputs.

    python3 2024/day24/reference/sweep2.py [count per width] [first seed] [widths, as 3,5,8]

The generator knows which outputs it exchanged. An answer must be those names, and must repair the device for part2.py's `works`: every pair of
numbers up to 6 bits, 256 pairs above. Refusals are counted by message; "found no four swaps" is always reported as different, since there are four.
"more than one set" and "fewer than four swaps" are possible: on a narrow adder other exchanges may do as well, or fewer.
"""
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import gen
import part2

BUNDLES = [os.path.join(HERE, "..", "js", f) for f in ("part2.js", "part2.opt.js")]


def run(bundle, path):
    try:
        done = subprocess.run(["node", bundle, path], capture_output=True, text=True, timeout=20)
        return done.stdout.strip() or "crash: " + done.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "timeout"


def one(bits, seed, folder):
    text, names = gen.scrambled(bits, seed)
    path = os.path.join(folder, f"{bits}-{seed}")
    with open(path, "w") as f:
        f.write(text)
    got = [run(b, path) for b in BUNDLES]
    if got[0] != got[1]:
        return "DIFFERENT bundles", seed, got
    if got[0] == names:
        return ("the names" if part2.works(text, names) else "DIFFERENT: does not add"), seed, got
    if got[0].startswith("refused: more than one") or got[0].startswith("refused: fewer than four"):
        return got[0], seed, got
    return "DIFFERENT", seed, [names] + got


if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    first = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    widths = [int(w) for w in sys.argv[3].split(",")] if len(sys.argv) > 3 else [3, 4, 5, 8, 20, 45]
    bad = 0
    with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(6) as pool:
        for bits in widths:
            kinds = {}
            for kind, seed, got in pool.map(lambda s: one(bits, s, folder), range(first, first + count)):
                kinds[kind] = kinds.get(kind, 0) + 1
                if kind.startswith("DIFFERENT"):
                    bad += 1
                    print(f"  {kind}: {bits} bits, seed {seed}: {got}")
            print(f"{bits:3} bits: {kinds}", flush=True)
    sys.exit(bad > 0)
