"""2024 Day 15: random warehouses, both bundles against part1.py.

    python3 2024/day15/reference/sweep.py [files] [seed]     # default: 200 files, a few seconds

Maps of 1 to 9 rows and columns, half of them without the wall around, some with rows of different lengths, up to half of
the places boxes, 0 to 120 moves over several lines. The sweep says how many attempts pushed two boxes or more and how many
were stuck behind a box: those are what can go wrong. Refusals are counted separately: there should be none.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import run, total


def make(rng):
    h, w = rng.randint(1, 9), rng.randint(1, 9)
    box, wall = rng.uniform(0, 0.5), rng.uniform(0, 0.2)
    rows = [["O" if rng.random() < box else "#" if rng.random() < wall else "." for _ in range(w)] for _ in range(h)]
    if rng.random() < 0.3:
        rows = [row[:rng.randint(1, w)] for row in rows]
    r = rng.randrange(h)
    rows[r][rng.randrange(len(rows[r]))] = "@"
    if rng.random() < 0.5:
        rows = [["#"] * (w + 2)] + [["#"] + row + ["#"] for row in rows] + [["#"] * (w + 2)]
    moves = "".join(rng.choice("^v<>") for _ in range(rng.randint(0, 120)))
    cut = rng.randint(1, max(1, len(moves)))
    return "\n".join("".join(row) for row in rows) + "\n\n" + "\n".join(moves[i:i + cut] for i in range(0, len(moves), cut)) + "\n"


def check(text):
    stats = {}
    want = str(total(run(text, stats)[1]))
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write(text)
        f.flush()
        out = []
        for b in ("part1.js", "part1.opt.js"):
            r = subprocess.run(["node", os.path.join(HERE, "..", "js", b), f.name], capture_output=True, text=True)
            got = r.stdout.strip() or r.stderr.strip()[:200]
            if got != want:
                out.append((b, text, got, want))
    return stats, out


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)]))
    bad = [b for r in results for b in r[1]]
    count = lambda ok, least: sum(n for r in results for (o, k), n in r[0].items() if o == ok and k >= least)
    print(files, "files; attempts that pushed two boxes or more:", count(True, 2), "- stuck behind a box:", count(False, 1),
          "- runs that differ:", len(bad), "of", 2 * files, "- refused:", sum(b[2].startswith("refused") for b in bad))
    for b in bad[:3]:
        print(*b, sep="\n")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
