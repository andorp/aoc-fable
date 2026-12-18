"""Random sweep for 2025 Day 9 part 2: compare both bundles with a tile-by-tile brute force and part2.py.

Draws simple rectilinear loops: the boundary of a random polyomino (holes filled, no two corners
touching) on a grid of at most 7 x 7 cells, its corners spread out with steps of 1, 1, 2, 3, 5 or 10
between neighbouring columns (and rows), started at a random tile of the loop and walked either way.
Steps of 1 put two lines on neighbouring columns: a gap of width 0 between them, which compressed
coordinates must not treat as a class (a flood would leak through it).

The brute force knows nothing of compression: it marks every tile of every line, floods the outside
from a frame around the bounding box, and tests every tile of every pair's box. The coordinates stay
below about 70, so that is cheap.

Each loop runs with `node js/part2.js` and `node js/part2.opt.js`; both must print the brute force's
answer (and part2.py must agree with it). A refusal counts separately: the certificate is proven
sound, not complete, and lib/rectilinear.fab's rectangle test refuses a filled rectangle that a line
of the loop crosses or touches inside, or that is two tiles thick with no single line along it.

    python3 2025/day09/reference/sweep2.py [count] [seed] [steps]   # default 300 loops, seed 9, steps 1,1,2,3,5,10

With steps 2,3,5,10 no two columns (or rows) of corners are neighbours, as in the puzzle's input.

Build the bundles first (scripts/build-js.py 2025/day09). Expected: "300 loops, 0 differ, 84 runs
refused" with the defaults, every refusal the rectangle test's; with steps 2,3,5,10: 0 differ, 0
refused.
"""
import os
import random
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
DAY = os.path.join(ROOT, "2025", "day09")
STEPS = [1, 1, 2, 3, 5, 10]


def polyomino(rng, k, cells):
    start = (k // 2, k // 2)
    s = {start}
    while len(s) < cells:
        c = rng.choice(sorted(s))
        d = rng.choice([(1, 0), (-1, 0), (0, 1), (0, -1)])
        nc = (c[0] + d[0], c[1] + d[1])
        if 0 <= nc[0] < k and 0 <= nc[1] < k:
            s.add(nc)
    out, st = set(), [(-1, -1)]          # fill the holes: keep what the outside can't reach
    while st:
        c = st.pop()
        if c in out or c in s or not (-1 <= c[0] <= k and -1 <= c[1] <= k):
            continue
        out.add(c)
        for d in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            st.append((c[0] + d[0], c[1] + d[1]))
    return {(x, y) for x in range(k) for y in range(k) if (x, y) not in out}


def boundary(cells):
    """The corners of the polyomino's outline, in order; None if two corners touch."""
    e = {}
    for (x, y) in cells:
        for (a, b, n) in [((x, y), (x + 1, y), (x, y - 1)), ((x + 1, y), (x + 1, y + 1), (x + 1, y)),
                          ((x + 1, y + 1), (x, y + 1), (x, y + 1)), ((x, y + 1), (x, y), (x - 1, y))]:
            if n not in cells:
                e.setdefault(a, []).append(b)
    if any(len(v) > 1 for v in e.values()):
        return None
    a0 = min(e)
    loop, a = [a0], e[a0][0]
    while a != a0:
        loop.append(a)
        a = e[a][0]
    if len(loop) != len(e):
        return None
    n = len(loop)
    return [loop[i] for i in range(n)
            if not (loop[i - 1][0] == loop[i][0] == loop[(i + 1) % n][0]
                    or loop[i - 1][1] == loop[i][1] == loop[(i + 1) % n][1])]


def spread(rng, loop):
    def mk(vs):
        m, cur = {}, rng.randint(0, 3)
        for v in vs:
            m[v] = cur
            cur += rng.choice(STEPS)
        return m
    mx = mk(sorted(set(p[0] for p in loop)))
    my = mk(sorted(set(p[1] for p in loop)))
    return [(mx[x], my[y]) for (x, y) in loop]


def loop(rng):
    while True:
        k = rng.randint(2, 7)
        b = boundary(polyomino(rng, k, rng.randint(1, k * k)))
        if b and len(b) >= 4:
            pts = spread(rng, b)
            s = rng.randrange(len(pts))
            pts = pts[s:] + pts[:s]
            return pts[::-1] if rng.random() < 0.5 else pts


def brute(pts):
    """The largest filled rectangle, tile by tile."""
    w = max(p[0] for p in pts) + 2
    h = max(p[1] for p in pts) + 2
    green = set()
    for i, (ax, ay) in enumerate(pts):
        bx, by = pts[(i + 1) % len(pts)]
        for x in range(min(ax, bx), max(ax, bx) + 1):
            for y in range(min(ay, by), max(ay, by) + 1):
                green.add((x, y))
    out, st = set(), [(-1, -1)]
    while st:
        c = st.pop()
        if c in out or c in green or not (-1 <= c[0] <= w and -1 <= c[1] <= h):
            continue
        out.add(c)
        for d in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            st.append((c[0] + d[0], c[1] + d[1]))
    best = 0
    for i in range(len(pts)):
        for j in range(i + 1, len(pts)):
            (ax, ay), (bx, by) = pts[i], pts[j]
            a = (abs(ax - bx) + 1) * (abs(ay - by) + 1)
            if a > best and all((x, y) not in out for x in range(min(ax, bx), max(ax, bx) + 1)
                                for y in range(min(ay, by), max(ay, by) + 1)):
                best = a
    return str(best)


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT).stdout.strip().splitlines()[-1:] or [""]


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 9)
    if len(sys.argv) > 3:
        STEPS[:] = [int(x) for x in sys.argv[3].split(",")]
    differ, refused = 0, []
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "loop")
        for k in range(count):
            pts = loop(rng)
            with open(path, "w") as f:
                f.write("".join("%d,%d\n" % p for p in pts))
            want = brute(pts)
            ref = run(["python3", os.path.join(DAY, "reference", "part2.py"), path])[0]
            got = [run(["node", os.path.join(DAY, "js", js), path])[0] for js in ("part2.js", "part2.opt.js")]
            if ref != want:
                print("part2.py differs from the brute force on", pts, ref, want)
                differ += 1
            for g in got:
                if g.startswith("refused"):
                    refused.append((pts, g, want))
                elif g != want:
                    print("differs:", pts, g, "want", want)
                    differ += 1
    print("%d loops, %d differ, %d runs refused" % (count, differ, len(refused)))
    for pts, g, want in refused[::2]:
        print("  refused (answer %s): %s  %s" % (want, g, " ".join("%d,%d" % p for p in pts)))


if __name__ == "__main__":
    main()
