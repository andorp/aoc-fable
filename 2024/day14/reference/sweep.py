"""2024 Day 14: random robots, both bundles against the tile-by-tile walk of part1.py.

    python3 2024/day14/reference/sweep.py [files] [seed]     # default: 60 files, a few seconds

Small spaces (1 to 13 tiles a side, even and odd), 0 to 150 seconds, speeds up to three times round, 8 to 60 robots. A
quarter of the speeds are 0 or a multiple of the size, which end where they started. A misplaced robot changes the product
only if no count is 0, so the sweep says how many of its files have a factor above 0. Refusals are counted separately:
there should be none.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import factor


def speed(rng, size):
    return rng.randint(-2, 2) * size if rng.random() < 0.25 else rng.randint(-3 * size, 3 * size)


def make(rng):
    w, h = rng.randint(1, 13), rng.randint(1, 13)
    rs = [(rng.randrange(w), rng.randrange(h), speed(rng, w), speed(rng, h)) for _ in range(rng.randint(8, 60))]
    return rs, w, h, rng.randint(0, 150)


def check(case):
    rs, *numbers = case
    want = str(factor(rs, *numbers)[0])
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("".join("p=%d,%d v=%d,%d\n" % r for r in rs))
        f.flush()
        out = []
        for b in ("part1.js", "part1.opt.js"):
            r = subprocess.run(["node", os.path.join(HERE, "..", "js", b), f.name] + list(map(str, numbers)), capture_output=True, text=True)
            got = r.stdout.strip() or r.stderr.strip()[:200]
            if got != want:
                out.append((b, numbers, rs, got, want))
    return want, out


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(4) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)]))
    bad = [b for r in results for b in r[1]]
    print(files, "files,", sum(r[0] != "0" for r in results), "with a factor above 0; runs that differ:", len(bad), "of", 2 * files,
          "- refused:", sum(b[3].startswith("refused") for b in bad))
    for b in bad[:3]:
        print("  ", b)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
