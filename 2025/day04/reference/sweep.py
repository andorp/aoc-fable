#!/usr/bin/env python3
"""2025 Day 4, part 1: random diagrams, both bundles against the reference.

Diagrams of 1 to 40 rows and columns, sparse to full, so that rolls with exactly three and exactly
four rolls around them are common, and so are rolls at the edges (counted and printed). An answer that
isn't the reference's is reported as WRONG, a refusal as REFUSED.

    python3 2025/day04/reference/sweep.py          # 300 diagrams
    python3 2025/day04/reference/sweep.py 20
"""
import os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import accessible

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")
BUNDLES = ("part1.js", "part1.opt.js")

def main():
    random.seed(20251204)
    total = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    jobs, rolls, three, four, edge = [], 0, 0, 0, 0
    with tempfile.TemporaryDirectory() as d:
        for k in range(total):
            h, w = (random.choice((1, 2, 3, 5, 10, 40)) for _ in "hw")
            share = random.choice((0.2, 0.4, 0.5, 0.65, 0.9, 1))
            rows = ["".join("@" if random.random() < share else "." for _ in range(w)) for _ in range(h)]
            at = {(r, c) for r in range(h) for c in range(w) if rows[r][c] == "@"}
            for r, c in at:
                n = sum((r + i, c + j) in at for i in (-1, 0, 1) for j in (-1, 0, 1)) - 1
                three, four = three + (n == 3), four + (n == 4)
                edge += r in (0, h - 1) or c in (0, w - 1)
            rolls += len(at)
            path = os.path.join(d, "diagram%d" % k)
            with open(path, "w") as f:
                f.write("\n".join(rows) + "\n")
            jobs += [(name, path, str(len(accessible(rows)))) for name in BUNDLES]
        def run(job):
            p = subprocess.run(["node", os.path.join(JS, job[0]), job[1]], capture_output=True, text=True)
            return p.stdout.strip() or p.stderr.strip()[:200]
        with ThreadPoolExecutor(6) as pool:
            got = list(pool.map(run, jobs))
        bad = [(j, g) for j, g in zip(jobs, got) if g != j[2]]
        refused = [x for x in bad if x[1].startswith("refused")]
        for (name, path, want), g in bad[:10]:
            print("REFUSED" if g.startswith("refused") else "WRONG", name, g, "for", want)
            print(open(path).read())
    print("%d diagrams, %d rolls (%d with three around, %d with four, %d at an edge): %d wrong, %d refused"
          % (total, rolls, three, four, edge, len(bad) - len(refused), len(refused)))

if __name__ == "__main__":
    main()
