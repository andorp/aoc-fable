#!/usr/bin/env python3
"""2024 Day 20: made-up racetracks. A map can't be stacked to make it larger (it would have two starts), so the large ones are generated.

    python3 2024/day20/reference/gen.py single SIDE [seed]    # one path like the puzzle's, about half of the inner places (SIDE odd)
    python3 2024/day20/reference/gen.py loops SIDE [seed]     # a maze with some walls taken out: loops and dead ends
    python3 2024/day20/reference/gen.py open SIDE             # no walls inside: nothing to save
    python3 2024/day20/reference/gen.py row LENGTH            # one long row
    python3 2024/day20/reference/gen.py random W H [seed]     # no border, walls anywhere
"""
import random
import sys


def text(g):
    return "\n".join("".join(r) for r in g) + "\n"


def maze(side, rng):
    """A maze without loops on the odd places, by a walk that goes back when it is stuck."""
    g = [["#"] * side for _ in range(side)]
    stack = [(1, 1)]
    g[1][1] = "."
    while stack:
        r, c = stack[-1]
        ways = [(a, b) for a, b in ((-2, 0), (2, 0), (0, -2), (0, 2)) if 0 < r + a < side and 0 < c + b < side and g[r + a][c + b] == "#"]
        if not ways:
            stack.pop()
            continue
        a, b = rng.choice(ways)
        g[r + a // 2][c + b // 2] = g[r + a][c + b] = "."
        stack.append((r + a, c + b))
    return g


def loops(side, rng, taken=0.05):
    g = maze(side, rng)
    for r in range(1, side - 1):
        for c in range(1, side - 1):
            if g[r][c] == "#" and rng.random() < taken:
                g[r][c] = "."
    g[1][1], g[side - 2][side - 2] = "S", "E"
    return g


def single(side, rng):
    """One path without dead ends: around a maze of half the size, with a wall on its left hand all the way, cut open at the start."""
    half = (side - 1) // 4 * 2 + 1
    m = maze(max(half, 3), rng)
    # every place of the maze's rooms becomes 2 x 2 places of the path, joined where the maze is open
    n = (len(m) - 1) // 2
    size = 4 * n + 1
    g = [["#"] * size for _ in range(size)]
    links = set()
    for r in range(n):
        for c in range(n):
            a, b = 4 * r + 1, 4 * c + 1
            up, down = r > 0 and m[2 * r][2 * c + 1] == ".", r + 1 < n and m[2 * r + 2][2 * c + 1] == "."
            left, right = c > 0 and m[2 * r + 1][2 * c] == ".", c + 1 < n and m[2 * r + 1][2 * c + 2] == "."
            for y in (a, a + 2):
                for x in (b, b + 2):
                    g[y][x] = "."
            for on, p in ((not up, (a, b + 1)), (not down, (a + 2, b + 1)), (not left, (a + 1, b)), (not right, (a + 1, b + 2))):
                if on:
                    links.add(p)
            if down:
                links |= {(a + 3, b), (a + 3, b + 2)}
            if right:
                links |= {(a, b + 3), (a + 2, b + 3)}
    for y, x in links:
        g[y][x] = "."
    # the path is a circle; cut it next to (1, 1): one side is the start, the other the end
    g[1][1] = "S"
    if g[1][2] == ".":
        g[1][2] = "#"
        g[1][3] = "E"
    else:
        g[2][1] = "#"
        g[3][1] = "E"
    return g


def scattered(w, h, rng, walls):
    g = [["#" if rng.random() < walls else "." for _ in range(w)] for _ in range(h)]
    for ch, i in zip("SE", rng.sample(range(w * h), 2)):
        g[i // w][i % w] = ch
    return g


if __name__ == "__main__":
    kind, a = sys.argv[1], [int(x) for x in sys.argv[2:]]
    if kind in ("single", "loops"):
        sys.stdout.write(text((single if kind == "single" else loops)(a[0], random.Random(a[1] if len(a) > 1 else 0))))
    elif kind == "open":
        n = a[0]
        g = [["#" if r in (0, n - 1) or c in (0, n - 1) else "." for c in range(n)] for r in range(n)]
        g[1][1], g[n - 2][n - 2] = "S", "E"
        sys.stdout.write(text(g))
    elif kind == "row":
        sys.stdout.write("S" + "." * (a[0] - 2) + "E\n")
    else:
        sys.stdout.write(text(scattered(a[0], a[1], random.Random(a[2] if len(a) > 2 else 0), 0.4)))
