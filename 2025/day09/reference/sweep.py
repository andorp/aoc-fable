"""Random sweep for 2025 Day 9 part 1: compare both bundles, in both modes, with part1.py.

Draws small sets of tiles in a few shapes that stress the staircase certificate:
  - uniform: tiles anywhere in a small square (many ties, repeated tiles, equal columns and rows);
  - diagonal: tiles near a line from lower left to upper right (the best pair down-right);
  - anti: tiles near a line from upper left to lower right (the best pair up-right, long staircases);
  - line: all tiles in one row or one column (flat rectangles, area = width · 1).
Each input runs with `node js/part1.js` and `node js/part1.opt.js`, with and without `every`, and
the four outputs must equal the reference's. A refusal counts separately: the certificate is
proven sound, not complete, so a refusal on a valid input is a bug in the plain program.

    python3 2025/day09/reference/sweep.py [count] [seed]     # default 300 inputs, seed 9

Build the bundles first (scripts/build-js.py 2025/day09). Expected: "0 differ, 0 refused".
"""
import os
import random
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
DAY = os.path.join(ROOT, "2025", "day09")


def tiles(rng):
    shape = rng.choice(["uniform", "diagonal", "anti", "line"])
    n = rng.randint(2, 40)
    size = rng.choice([3, 10, 100, 100000])
    out = []
    for _ in range(n):
        t = rng.randint(0, size)
        jitter = rng.randint(0, max(1, size // 10))
        if shape == "uniform":
            out.append((rng.randint(0, size), rng.randint(0, size)))
        elif shape == "diagonal":
            out.append((t, min(size, t + jitter)))
        elif shape == "anti":
            out.append((t, max(0, size - t - jitter)))
        else:
            out.append((t, 7) if rng.random() < 0.5 else (7, t))
    if shape == "line":
        column = rng.random() < 0.5
        out = [(7, y) if column else (x, 7) for (x, y) in out]
    return shape, out


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout.strip()


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 9)
    differ = refused = 0
    shapes = {}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "tiles")
        for _ in range(count):
            shape, ts = tiles(rng)
            shapes[shape] = shapes.get(shape, 0) + 1
            with open(path, "w") as f:
                f.write("".join("%d,%d\n" % t for t in ts))
            want = run(["python3", os.path.join(DAY, "reference", "part1.py"), path])
            for js in ("part1.js", "part1.opt.js"):
                for extra in ([], ["every"]):
                    got = run(["node", os.path.join(DAY, "js", js), path] + extra)
                    if got.startswith("refused") and not want.startswith("refused"):
                        refused += 1
                        print("refused (%s, %s %s): %s" % (shape, js, " ".join(extra), ts))
                    elif got != want:
                        differ += 1
                        print("differ (%s, %s %s): want %s, got %s: %s" % (shape, js, " ".join(extra), want, got, ts))
    print("%d inputs %s: %d differ, %d refused" % (count, shapes, differ, refused))


if __name__ == "__main__":
    main()
