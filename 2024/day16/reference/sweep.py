"""2024 Day 16: random mazes, both bundles against part1.py.

    python3 2024/day16/reference/sweep.py [files] [seed]     # default: 300 files, about 10 seconds

Mazes of 1 to 12 rows and columns, up to half of the tiles walls, some with a wall around, some with rows of different
lengths; one in ten has a second S or E, or lacks one. Counted apart: mazes with a score, mazes with no way through, mazes
the reference refuses too, and refusals of a maze that has an answer, which would be a gap in the tests of the certificate.
"""
import os
import random
import subprocess
import sys
import tempfile
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import solve


def make(rng):
    h, w = rng.randint(1, 12), rng.randint(2, 12)
    wall = rng.uniform(0, 0.5)
    rows = [["#" if rng.random() < wall else "." for _ in range(w)] for _ in range(h)]
    if rng.random() < 0.3:
        rows = [row[:rng.randint(1, w)] for row in rows]
    places = [(r, c) for r, row in enumerate(rows) for c in range(len(row))]
    marks = "SE" if rng.random() < 0.9 else rng.choice(["SSE", "SEE", "S", "E"])
    for (r, c), x in zip(rng.sample(places, min(len(marks), len(places))), marks):
        rows[r][c] = x
    if rng.random() < 0.5:
        rows = [["#"] * (w + 2)] + [["#"] + row + ["#"] for row in rows] + [["#"] * (w + 2)]
    return ["".join(row) for row in rows]


def check(rows):
    want = solve(rows)
    kind = want if want == "no way" else "refused" if want.startswith("refused") else "score"
    bad = []
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("\n".join(rows) + "\n")
        f.flush()
        for b in ("part1.js", "part1.opt.js"):
            r = subprocess.run(["node", os.path.join(HERE, "..", "js", b), f.name], capture_output=True, text=True)
            got = r.stdout.strip() or r.stderr.strip()[:200]
            if got != want and not (kind == "refused" and got.startswith("refused")):
                bad.append((b, "\n".join(rows), got, want))
    return kind, bad


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)]))
    bad = [b for _, bs in results for b in bs]
    print(files, "mazes:", dict(Counter(k for k, _ in results)), "- runs that differ:", len(bad), "of", 2 * files,
          "- of these refused:", sum(b[2].startswith("refused") for b in bad))
    for b in bad[:3]:
        print(*b, sep="\n")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
