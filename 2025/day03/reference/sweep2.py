#!/usr/bin/env python3
"""2025 Day 3, part 2: random lists of banks, both bundles against the references.

Banks of 12 to 18 batteries, checked against the literal rule (every choice of twelve), and of up to 150,
checked against the greedy choice, which must also agree with the literal rule on the short ones. They are drawn
like sweep.py's: few different ratings (ties), the largest one late, and banks going up or down. One list in
ten has a bank of 2 to 11 batteries somewhere, which must be refused. An answer that isn't the reference's
is reported as WRONG, a refusal of a good list as REFUSED.

    python3 2025/day03/reference/sweep2.py          # 300 lists
    python3 2025/day03/reference/sweep2.py 20
"""
import os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part2 import greedy, literal

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")
BUNDLES = ("part2.js", "part2.opt.js")

def bank(n):
    ratings = random.sample("123456789", random.choice((1, 2, 3, 9)))
    ds = [random.choice(ratings) for _ in range(n)]
    kind = random.random()
    if kind < 0.3:                      # the largest rating near the twelfth place from the end only
        top = random.randint(2, 9)
        ds = [str(random.randint(1, top - 1)) for _ in range(n)]
        ds[max(0, min(n - 1, n - 12 + random.randint(-1, 1)))] = str(top)
    elif kind < 0.4:
        ds.sort()
    elif kind < 0.5:
        ds.sort(reverse=True)
    return "".join(ds)

def main():
    random.seed(20251203)
    total = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    jobs, short, long, ties, few = [], 0, 0, 0, 0
    with tempfile.TemporaryDirectory() as d:
        for i in range(total):
            banks = [bank(random.choice((12, 12, 13, 14, 15, 18))) for _ in range(random.randint(1, 8))]
            for b in banks:
                assert greedy(b, 12) == literal(b, 12), b
                ties += len(set(b)) < 3
            short += len(banks)
            more = [bank(random.randint(19, 150)) for _ in range(random.randint(0, 8))]
            long += len(more)
            banks += more
            want = str(sum(greedy(b, 12) for b in banks))
            if random.random() < 0.1:
                banks.insert(random.randint(0, len(banks)), bank(random.choice((2, 10, 11, 11))))
                want, few = "refused", few + 1
            path = os.path.join(d, "banks%d" % i)
            with open(path, "w") as f:
                f.write("\n".join(banks) + "\n")
            jobs += [(name, path, want) for name in BUNDLES]
        def run(job):
            p = subprocess.run(["node", os.path.join(JS, job[0]), job[1]], capture_output=True, text=True)
            return p.stdout.strip() or p.stderr.strip()[:200]
        with ThreadPoolExecutor(6) as pool:
            got = list(pool.map(run, jobs))
        bad = [(j, g) for j, g in zip(jobs, got) if g.split(":")[0] != j[2]]
        refused = [x for x in bad if x[1].startswith("refused")]
        for (name, path, want), g in bad[:10]:
            print("REFUSED" if g.startswith("refused") else "WRONG", name, g, "for", want, open(path).read().split())
    print("%d lists, %d of them with a short bank (refused), %d banks checked literally (%d with one or two ratings), %d long ones: %d wrong, %d refused"
          % (total, few, short, ties, long, len(bad) - len(refused), len(refused)))

if __name__ == "__main__":
    main()
