"""2024 Day 15, part 2: random warehouses, both bundles against part2.py, and part2.py against a simulation built differently.

    python3 2024/day15/reference/sweep2.py [files] [seed]     # default: 200 files, a few seconds

part2.py keeps a set of boxes and collects the pushed ones before anything moves. `slow` here keeps the drawing itself, one character
a place, and moves things by recursion: to move what is on a place, first move what is on the place ahead, and with a half of a box
its other half; if something is stuck, the drawing from before is put back. A quarter of the maps are sweep.py's; the
others are made for trees: 5 to 12 rows and columns inside a wall, few walls, up to a quarter boxes, and 100 to 400 times one to five
moves the same way (on sweep.py's maps alone, 200 files had one or two trees). The sweep says how many attempts
pushed two boxes of the same row at once (a tree), and how many vertical pushes `slow` had to undo, since a half of some box
had moved before a wall was met (one half of a single box is enough): those are new in part 2. Refusals are counted separately: there should be none.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import WAY, read
from part2 import run, total
from sweep import make


def shove(g, r, c, d, moved):
    """moves what is on (r, c) one step in g; False if it can't (g is then half done). moved: the places that were moved"""
    x = g.get((r, c), "#")
    if x == "#":
        return False
    if x == ".":
        return True
    dr, dc = WAY[d]
    halves = [c] if x == "@" or dr == 0 else [c, c + 1] if x == "[" else [c - 1, c]
    for k in halves:
        if not shove(g, r + dr, k + dc, d, moved):
            return False
        moved.add((r, k, g[r, k]))
        g[r + dr, k + dc], g[r, k] = g[r, k], "."
    return True


def slow(text):
    rows, _, moves = read(text)
    twice = {"#": "##", "O": "[]", ".": "..", "@": "@."}
    g = {(r, c): x for r, row in enumerate(rows) for c, x in enumerate("".join(twice[x] for x in row))}
    trees = half = 0
    for d in moves:
        ((r, c),) = [p for p, x in g.items() if x == "@"]
        before, moved = dict(g), set()
        ok = shove(g, r, c, d, moved)
        lefts = [r for r, c, x in moved if x == "["]
        if ok:
            trees += d in "^v" and len(lefts) > len(set(lefts))
        else:
            half += d in "^v" and len(lefts) > 0
            g = before
    return g, trees, half


def trees(rng):
    h, w = rng.randint(5, 12), rng.randint(5, 12)
    box, wall = rng.uniform(0.1, 0.25), rng.uniform(0, 0.03)
    rows = [["O" if rng.random() < box else "#" if rng.random() < wall else "." for _ in range(w)] for _ in range(h)]
    rows[rng.randrange(h)][rng.randrange(w)] = "@"
    rows = [["#"] * (w + 2)] + [["#"] + row + ["#"] for row in rows] + [["#"] * (w + 2)]
    moves = "".join(rng.choice("^v<>") * rng.randint(1, 5) for _ in range(rng.randint(100, 400)))
    return "\n".join("".join(row) for row in rows) + "\n\n" + moves + "\n"


def check(text):
    g, trees, half = slow(text)
    want = str(sum(100 * r + c for (r, c), x in g.items() if x == "["))
    out = [] if str(total(run(text)[1])) == want else [("part2.py", text, str(total(run(text)[1])), want)]
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write(text)
        f.flush()
        for b in ("part2.js", "part2.opt.js"):
            r = subprocess.run(["node", os.path.join(HERE, "..", "js", b), f.name], capture_output=True, text=True)
            got = r.stdout.strip() or r.stderr.strip()[:200]
            if got != want:
                out.append((b, text, got, want))
    return trees, half, out


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(6) as pool:
        results = list(pool.map(check, [make(rng) if k % 4 == 0 else trees(rng) for k in range(files)]))
    bad = [b for r in results for b in r[2]]
    print(files, "files; attempts that pushed two boxes in a row at once:", sum(r[0] for r in results),
          "- stuck up or down after a half had moved:", sum(r[1] for r in results),
          "- runs that differ:", len(bad), "of", 3 * files, "- refused:", sum(b[2].startswith("refused") for b in bad))
    for b in bad[:3]:
        print(*b, sep="\n")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
