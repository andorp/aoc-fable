#!/usr/bin/env python3
"""2024 Day 20 part 1: random racetracks, both bundles and part1.py against brute.py.

    python3 2024/day20/reference/sweep.py [files] [seed]     # default: 200 files, well under a minute

A third of the maps are single paths, a third mazes with loops and dead ends, a third walls thrown at random without a border, some of them with a row cut
short. The least saving is drawn at and next to one that a cheat really has. It counts the maps without a way, those where no cheat counts, those
where a place is off every fastest race (so that "the fair time less the distance from the start" is not the distance to the end), and refusals.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from brute import count
from gen import loops, scattered, single, text
from part1 import distances, savings


def make(rng, i):
    if i % 3 == 0:
        g = single(rng.choice((5, 9, 13)), rng)
    elif i % 3 == 1:
        g = loops(rng.choice((5, 7, 9, 11)), rng, rng.choice((0, 0.05, 0.15)))
    else:
        g = scattered(rng.randint(2, 9), rng.randint(1, 9), rng, rng.uniform(0.1, 0.6))
        if rng.random() < 0.3 and g[-1][-1] in ".#":
            g[-1].pop()
    rows = text(g).splitlines()
    saved = sorted(savings(rows, 2)[1].values()) or [1]
    return rows, max(1, rng.choice(saved) + rng.choice((-1, 0, 0, 1)))


def run(bundle, name, least):
    try:
        r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle), name, str(least)], capture_output=True, text=True, timeout=20)
        return r.stdout.strip() or r.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "timeout"


def one(job):
    i, rows, least, folder = job
    name = os.path.join(folder, "%d" % i)
    with open(name, "w") as f:
        f.write("\n".join(rows) + "\n")
    want = count(rows, 2, least)
    fair, out = savings(rows, 2)
    ref = "no way" if fair is None else str(sum(1 for v in out.values() if v >= least))
    s = next((r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == "S")
    e = next((r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == "E")
    there, back = distances(rows, s), distances(rows, e)
    off = fair is not None and any(there[p] + back[p] != fair for p in there)
    return i, least, want, ref, run("part1.js", name, least), run("part1.opt.js", name, least), off


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    bad = none = zero = off = refused = 0
    with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(8) as pool:
        for i, least, want, ref, plain, opt, o in pool.map(one, [(i, *make(rng, i), folder) for i in range(files)]):
            none, zero, off = none + (want == "no way"), zero + (want == "0"), off + o
            refused += "refused" in plain
            if not want == ref == plain == opt:
                bad += 1
                print("DIFFERENT: file", i, "least", least, "brute", want, "reference", ref, "plain", plain, "opt", opt)
    print("%d maps: %d without a way, %d where nothing counts, %d with a place off the fastest races, %d refused, %d different" % (files, none, zero, off, refused, bad))
    sys.exit(bad > 0)


if __name__ == "__main__":
    main()
