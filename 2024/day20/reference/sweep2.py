#!/usr/bin/env python3
"""2024 Day 20 part 2: random racetracks and lengths of a cheat, both bundles and part2.py against brute.py.

    python3 2024/day20/reference/sweep2.py [files] [seed]     # default: 200 files, about half a minute

On a small map 20 moves lead everywhere, and the end of the window is never tested. So the longest cheat is drawn too (1 to 20), and a quarter of the maps are
strips of 45 to 70 places, wider than a window. The least saving is one that a cheat really has, or next to it. It counts the maps without a way, those where nothing
counts, those where a cheat of exactly the greatest length counts (so that a window one too short would differ) and those where one more picosecond would add a cheat.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import brute
from gen import loops, scattered, single, text
from part1 import savings
from part2 import count


def make(rng, i):
    if i % 4 == 0:
        g = single(rng.choice((9, 13)), rng)
    elif i % 4 == 1:
        g = loops(rng.choice((5, 7, 9, 11)), rng, rng.choice((0, 0.05, 0.15)))
    elif i % 4 == 2:
        g = scattered(rng.randint(2, 9), rng.randint(1, 9), rng, rng.uniform(0.1, 0.6))
        if rng.random() < 0.3 and g[-1][-1] in ".#":
            g[-1].pop()
    else:
        w = rng.randint(45, 70)
        g = scattered(w, rng.randint(2, 3), rng, rng.uniform(0.05, 0.2))
        if rng.random() < 0.5:
            g = [list(r) for r in zip(*g)]
    rows = text(g).splitlines()
    most = rng.choice((1, 2, 3, 4, 6, 9, 14, 20, 20))
    saved = sorted(savings(rows, most)[1].values()) or [1]
    return rows, most, max(1, rng.choice(saved) + rng.choice((-1, 0, 0, 1)))


def run(bundle, name, least, most):
    try:
        r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle), name, str(least), str(most)], capture_output=True, text=True, timeout=20)
        return r.stdout.strip() or r.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "timeout"


def one(job):
    i, rows, most, least, folder = job
    name = os.path.join(folder, "%d" % i)
    with open(name, "w") as f:
        f.write("\n".join(rows) + "\n")
    n = count(rows, most, least)
    edge = n is not None and count(rows, most - 1, least) < n
    more = n is not None and count(rows, most + 1, least) > n
    ref = "no way" if n is None else str(n)
    return i, most, least, brute.count(rows, most, least), ref, run("part2.js", name, least, most), run("part2.opt.js", name, least, most), edge, more


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    bad = none = zero = edges = mores = refused = 0
    with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(8) as pool:
        for i, most, least, want, ref, plain, opt, edge, more in pool.map(one, [(i, *make(rng, i), folder) for i in range(files)]):
            none, zero, edges, mores = none + (want == "no way"), zero + (want == "0"), edges + edge, mores + more
            refused += "refused" in plain
            if not want == ref == plain == opt:
                bad += 1
                print("DIFFERENT: file", i, "most", most, "least", least, "brute", want, "reference", ref, "plain", plain, "opt", opt)
    print("%d maps: %d without a way, %d where nothing counts, %d with a cheat of the greatest length, %d where a longer one would count, %d refused, %d different"
          % (files, none, zero, edges, mores, refused, bad))
    sys.exit(bad > 0)


if __name__ == "__main__":
    main()
