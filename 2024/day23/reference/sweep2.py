#!/usr/bin/env python3
"""2024 Day 23, part 2: compare both bundles with the brute force on random networks.

    python3 2024/day23/reference/sweep2.py [runs] [seed]        # 300 runs, under a minute; no difference expected

At most 12 names, so that every subset can be tried (`part2.brute`, checked against `part2.largest`). Random networks mostly have several
largest sets, so two files in three get a set planted that is meant to be the largest. A tie is right if the program says so and names two
different sets of the largest size. Repeated, reversed and x-x lines are added. Each run is limited to 20 s.
"""
import itertools
import os
import random
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

import gen
import part2

HERE = os.path.dirname(os.path.abspath(__file__))
BUNDLES = [os.path.join(HERE, "..", "js", b) for b in ("part2.js", "part2.opt.js")]
TIE = re.compile(r"no single largest party: (\S+) and (\S+)$")


def draw(rng):
    names = rng.sample([a + b for a in "akz" for b in "abkyz"], rng.randint(2, 12))
    lines = gen.network(rng, names, rng.choice([0.2, 0.4, 0.6, 0.8, 1.0]))
    if rng.random() < 0.67:
        lines += gen.network(rng, rng.sample(names, rng.randint(2, len(names))), 1.0)
    for _ in range(rng.randint(0, 4)):
        if lines:
            a, b = rng.choice(lines).split("-")
            lines.insert(rng.randrange(len(lines) + 1), rng.choice([f"{a}-{b}", f"{b}-{a}", f"{a}-{a}"]))
    return lines or [f"{names[0]}-{names[1]}"]


def right(out, want):
    if len(want) == 1:
        return out == want[0]
    m = TIE.match(out)
    return bool(m) and m[1] != m[2] and m[1] in want and m[2] in want


def run(job):
    lines, folder, i = job
    want = part2.brute(lines)
    if want != part2.largest(lines):
        return "references differ", want, lines
    path = os.path.join(folder, str(i))
    with open(path, "w") as f:
        f.write("".join(l + "\n" for l in lines))
    for b in BUNDLES:
        try:
            out = subprocess.run(["node", b, path], capture_output=True, text=True, timeout=20).stdout.strip()
        except subprocess.TimeoutExpired:
            out = "timeout"
        if not right(out, want):
            return ("refused" if out.startswith("refused") else "wrong"), f"{out} for {want} ({os.path.basename(b)})", lines
    return "one" if len(want) == 1 else "several", want, lines


if __name__ == "__main__":
    runs, seed = (int(sys.argv[1]) if len(sys.argv) > 1 else 300), (int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    rng = random.Random(seed)
    with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(4) as pool:
        results = list(pool.map(run, [(draw(rng), folder, i) for i in range(runs)]))
    kinds = {}
    for kind, what, lines in results:
        kinds[kind] = kinds.get(kind, 0) + 1
        if kind not in ("one", "several"):
            print(kind, what, " ".join(lines))
    print(kinds)
    sys.exit(0 if set(kinds) <= {"one", "several"} else 1)
