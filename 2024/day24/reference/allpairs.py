#!/usr/bin/env python3
"""2024 Day 24, part 2: every way to exchange four pairs of outputs of a 3-bit adder, tried on every pair of numbers.

    python3 2024/day24/reference/allpairs.py [count] [first seed]

12 gates have 51,975 sets of four disjoint pairs. The names of those that make the device add are compared with what the bundle prints: the names
if there is one set of names, a refusal if there are more. About half a second per device and core.
"""
import itertools
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import gen
import part1
import part2


def answers(text):
    starts, lines = part1.read(text)
    start, want = part2.patterns(len(starts) // 2)
    names = [g[3] for g in lines]
    good = set()
    for eight in itertools.combinations(names, 8):
        for pairs in part2.pairings(list(eight)):
            new = {p: q for a, b in pairs for p, q in ((a, b), (b, a))}
            if part2.lowest({new.get(c, c): (a, op, b) for a, op, b, c in lines}, start, want) == len(want):
                good.add(",".join(sorted(eight)))
    return good


def one(seed):
    text, _ = gen.scrambled(3, seed)
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write(text)
        f.flush()
        got = subprocess.run(["node", os.path.join(HERE, "..", "js", "part2.opt.js"), f.name], capture_output=True, text=True, timeout=20).stdout.strip()
    return seed, answers(text), got


if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 24
    first = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    kinds = {}
    with ProcessPoolExecutor(6) as pool:
        for seed, good, got in pool.map(one, range(first, first + count)):
            kind = f"{'one answer' if len(good) == 1 else 'several answers'}, prints {got if got.startswith('refused') else ('it' if {got} == good else 'one of them' if got in good else 'a WRONG one')}"
            kinds.setdefault(kind, []).append((seed, len(good)))
    for kind, seeds in kinds.items():
        print(len(seeds), kind, "(seed, answers):", seeds[:8])
