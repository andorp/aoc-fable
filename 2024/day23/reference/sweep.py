#!/usr/bin/env python3
"""2024 Day 23, part 1: compare both bundles with the brute force on random networks.

    python3 2024/day23/reference/sweep.py [runs] [seed]        # 300 runs, under a minute; no difference expected

Few names, drawn so that t is common as a first and as a second letter; repeated lines, reversed copies and computers
connected to themselves are added. The oracle is `brute` (every three computers), checked against `count` as well.
Each run is limited to 20 s, so that a hang is a difference. Refusals are counted apart from wrong answers; none is expected.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

import gen
import part1

HERE = os.path.dirname(os.path.abspath(__file__))
BUNDLES = [os.path.join(HERE, "..", "js", b) for b in ("part1.js", "part1.opt.js")]


def draw(rng):
    letters = rng.sample("abcsuvyz", rng.randint(1, 4)) + ["t"]
    pool = [a + b for a in letters for b in letters]
    names = rng.sample(pool, min(len(pool), rng.randint(2, 14)))
    lines = gen.network(rng, names, rng.choice([0.2, 0.5, 0.8, 1.0]))
    for _ in range(rng.randint(0, 4)):
        if lines:
            a, b = rng.choice(lines).split("-")
            lines.insert(rng.randrange(len(lines) + 1), rng.choice([f"{a}-{b}", f"{b}-{a}", f"{a}-{a}"]))
    return lines


def run(job):
    lines, folder, i = job
    want = part1.brute(lines)
    if want != part1.count(lines):
        return "references differ", want, lines
    path = os.path.join(folder, str(i))
    with open(path, "w") as f:
        f.write("".join(l + "\n" for l in lines))
    for b in BUNDLES:
        try:
            out = subprocess.run(["node", b, path], capture_output=True, text=True, timeout=20).stdout.strip()
        except subprocess.TimeoutExpired:
            out = "timeout"
        if out != str(want):
            return ("refused" if out.startswith("refused") else "wrong"), f"{out} for {want} ({os.path.basename(b)})", lines
    return "same", want, lines


if __name__ == "__main__":
    runs, seed = (int(sys.argv[1]) if len(sys.argv) > 1 else 300), (int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    rng = random.Random(seed)
    with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(4) as pool:
        results = list(pool.map(run, [(draw(rng), folder, i) for i in range(runs)]))
    kinds = {}
    for kind, what, lines in results:
        kinds[kind] = kinds.get(kind, 0) + 1
        if kind != "same":
            print(kind, what, " ".join(lines))
    print(kinds, "answers above 0:", sum(1 for k, w, _ in results if k == "same" and w > 0))
    sys.exit(0 if set(kinds) == {"same"} else 1)
