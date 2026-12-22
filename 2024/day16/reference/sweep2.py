"""2024 Day 16, part 2: random mazes, both bundles against part2.py, and part2.py against a brute force.

    python3 2024/day16/reference/sweep2.py [files] [seed]     # default: 300 files, about 10 seconds

The mazes are sweep.py's. Every maze with at most 9 open tiles is also counted by listing every way through it: all sequences of moves
that don't come back to a state and don't cost more than the best one so far. Counted apart: mazes with more than one best way
(as tile sets of more tiles than one way has), and refusals of a maze that has an answer.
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
from part2 import count, solve, tiles
from sweep import make


def every_way(lines):
    """The tiles on the cheapest ways, from a list of all ways. For tiny mazes."""
    cells = {(r, c): ch for r, l in enumerate(lines) for c, ch in enumerate(l) if ch != "#"}
    start = next(p for p in cells if cells[p] == "S")
    low, on = None, set()

    def go(p, d, n, path):
        nonlocal low, on
        if low is not None and n > low:
            return
        if cells[p] == "E":
            if low is None or n < low:
                low, on = n, set()
            on |= {q for q, _ in path}
            return
        (r, c), (dr, dc) = p, d
        for q, e, k in (((r + dr, c + dc), d, 1), (p, (dc, -dr), 1000), (p, (-dc, dr), 1000)):
            if q in cells and (q, e) not in path:
                go(q, e, n + k, path | {(q, e)})

    go(start, (0, 1), 0, frozenset({(start, (0, 1))}))
    return on


def check(rows):
    want = count(rows)
    kind = "tiles" if want.isdigit() else "no way" if want == "no way" else "refused"
    bad = []
    small = kind == "tiles" and sum(ch != "#" for l in rows for ch in l) <= 9
    if small and every_way(rows) != tiles(rows):
        bad.append(("every_way", "\n".join(rows), len(every_way(rows)), want))
    # a single best way of k tiles costs k - 1 steps and whole turns
    several = kind == "tiles" and int(want) - 1 > int(solve(rows)) % 1000
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("\n".join(rows) + "\n")
        f.flush()
        for b in ("part2.js", "part2.opt.js"):
            r = subprocess.run(["node", os.path.join(HERE, "..", "js", b), f.name], capture_output=True, text=True)
            got = r.stdout.strip() or r.stderr.strip()[:200]
            if got != want and not (kind == "refused" and got.startswith("refused")):
                bad.append((b, "\n".join(rows), got, want))
    return kind, small, several, bad


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)]))
    bad = [b for r in results for b in r[3]]
    print(files, "mazes:", dict(Counter(r[0] for r in results)), "- several best ways:", sum(r[2] for r in results), "- by brute force too:", sum(r[1] for r in results),
          "- runs that differ:", len(bad), "- of these refused:", sum(str(b[2]).startswith("refused") for b in bad))
    for b in bad[:3]:
        print(*b, sep="\n")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
