#!/usr/bin/env python3
"""2025 Day 3, part 1: random lists of banks, both bundles against the reference.

Banks of 2 to 120 batteries, drawn so that the interesting cases come up often: few different
ratings (ties), the largest rating only in the last place, and banks going up or down. An answer
that isn't the reference's is reported as WRONG, a refusal as REFUSED.

    python3 2025/day03/reference/sweep.py          # 300 lists
    python3 2025/day03/reference/sweep.py 20
"""
import os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import largest

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")
BUNDLES = ("part1.js", "part1.opt.js")

def bank():
    n = random.choice((2, 2, 3, 4, 5, 10, 30, 120))
    ratings = random.sample("123456789", random.choice((1, 2, 3, 9)))
    ds = [random.choice(ratings) for _ in range(n)]
    kind = random.random()
    if kind < 0.2:                      # the largest rating in the last place only
        top = random.randint(2, 9)
        ds = [str(random.randint(1, top - 1)) for _ in range(n - 1)] + [str(top)]
    elif kind < 0.3:
        ds.sort()
    elif kind < 0.4:
        ds.sort(reverse=True)
    return "".join(ds)

def main():
    random.seed(20251203)
    total = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    jobs, count, last, unsorted_matters = [], 0, 0, 0
    with tempfile.TemporaryDirectory() as d:
        for k in range(total):
            banks = [bank() for _ in range(random.randint(1, 40))]
            best = [largest(b) for b in banks]
            count += len(banks)
            last += sum(max(b) == b[-1] and b.count(b[-1]) == 1 for b in banks)
            unsorted_matters += sum(int("".join(sorted(b)[:-3:-1])) != n for b, n in zip(banks, best))
            path = os.path.join(d, "banks%d" % k)
            with open(path, "w") as f:
                f.write("\n".join(banks) + "\n")
            jobs += [(name, path, str(sum(best))) for name in BUNDLES]
        def run(job):
            p = subprocess.run(["node", os.path.join(JS, job[0]), job[1]], capture_output=True, text=True)
            return p.stdout.strip() or p.stderr.strip()[:200]
        with ThreadPoolExecutor(6) as pool:
            got = list(pool.map(run, jobs))
        bad = [(j, g) for j, g in zip(jobs, got) if g != j[2]]
        refused = [x for x in bad if x[1].startswith("refused")]
        for (name, path, want), g in bad[:10]:
            print("REFUSED" if g.startswith("refused") else "WRONG", name, g, "for", want, open(path).read().split())
    print("%d lists, %d banks, %d with the largest rating in the last place only, %d where the order matters: %d wrong, %d refused"
          % (total, count, last, unsorted_matters, len(bad) - len(refused), len(refused)))

if __name__ == "__main__":
    main()
