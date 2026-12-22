"""2024 Day 18, part 2: random spaces, both bundles against part2.py, and part2.py against part1.py.

    python3 2024/day18/reference/sweep2.py [files] [seed]     # default: 200 files, a few seconds

The spaces of sweep.py, with all their bytes, and more bytes after them in most files, so that the exit is cut off somewhere in the middle. Some bytes fall
twice. part2.py (union-find, backwards) has to agree with the definition: ask part1.py after one byte, after two, and so on, until there is no way.
The sweep counts the files that are never cut off, and those cut off by the first and by the last byte. A refusal counts as a difference, and so does a
run of more than 20 s.
"""
import os
import random
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from gen import scattered
from part1 import INF, fewest
from part2 import first_cut
from sweep import make, run


def more(rng, i):
    hit, top, _ = make(rng, i)
    if rng.random() < 0.8:
        hit = hit + scattered(rng, top, rng.uniform(0.1, 0.6))
    if rng.random() < 0.3 and hit:              # stop at the byte that cuts, or one before it
        k = first_cut(hit, top)
        hit = hit if k is None else hit[: k + rng.randint(0, 1)]
    return hit, top


def slowly(hit, top):
    return next((k for k in range(len(hit)) if fewest(hit, top, k + 1) == INF), None)


def check(case):
    hit, top = case
    k = first_cut(hit, top)
    assert k == slowly(hit, top), (hit, top)
    want = "never" if k is None else "%d,%d" % hit[k]
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("".join("%d,%d\n" % b for b in hit))
        f.flush()
        got = [(b, run(b, f.name, top, 0)) for b in ("part2.js", "part2.opt.js")]
    return k, len(hit), [(b, g, want, hit, top) for b, g in got if g != want]


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, [more(rng, i) for i in range(files)]))
    bad = [b for r in results for b in r[2]]
    print(files, "files:", sum(r[0] is None for r in results), "never cut off,", sum(r[0] == 0 for r in results), "by the first byte,",
          sum(r[0] is not None and r[0] == r[1] - 1 for r in results), "by the last; runs that differ:", len(bad), "of", 2 * files,
          "(refusals: %d)" % sum("refused" in b[1] for b in bad))
    for b in bad[:3]:
        print("  ", b)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
