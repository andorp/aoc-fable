"""2024 Day 18: random spaces, both bundles against part1.py.

    python3 2024/day18/reference/sweep.py [files] [seed]     # default: 200 files, a few seconds

Coordinates up to 1 to 12. Half of the files are mazes, walls with a few bytes missing or added; in the others 10% to 45% of the places are hit, a few
of them twice, and only some of the listed bytes fall. Every 20th file has a byte on
the start or the exit. The sweep counts the files with a way, without one, and those whose fewest steps are more than the straight
2 * top. A refusal counts as a difference, and so does a run of more than 20 s.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from gen import scattered, serpentine
from part1 import INF, fewest


def make(rng, i):
    top = rng.randint(1, 12)
    if i % 2:
        hit = serpentine(top)               # a maze: walls with one gap, some bytes missing or added, sometimes a gap closed
        rng.shuffle(hit)
        hit = hit[: len(hit) - rng.randint(0, 3)] + scattered(rng, top, rng.uniform(0, 0.03))
        return hit, top, len(hit) - (rng.random() < 0.3 and len(hit) > 0)
    hit = scattered(rng, top, rng.uniform(0.1, 0.45))
    if i % 20 == 0:
        hit.insert(0, rng.choice(((0, 0), (top, top))))
    return hit, top, rng.randint((len(hit) + 1) // 2, len(hit))


def run(bundle, name, top, count):
    try:
        r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle), name, str(top), str(count)], capture_output=True, text=True, timeout=20)
        return r.stdout.strip() or r.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "no answer in 20 s"


def check(case):
    hit, top, count = case
    n = fewest(hit, top, count)
    want = "no way" if n == INF else str(n)
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("".join("%d,%d\n" % b for b in hit))
        f.flush()
        got = [(b, run(b, f.name, top, count)) for b in ("part1.js", "part1.opt.js")]
    return n, top, [(b, g, want, hit, top, count) for b, g in got if g != want]


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, [make(rng, i) for i in range(files)]))
    bad = [b for r in results for b in r[2]]
    print(files, "files:", sum(r[0] != INF for r in results), "with a way,", sum(r[0] == INF for r in results), "without,",
          sum(r[0] != INF and r[0] > 2 * r[1] for r in results), "with a detour; runs that differ:", len(bad), "of", 2 * files)
    for b in bad[:3]:
        print("  ", b)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
