"""2025 Day 9 part 2 (Movie Theater): the largest rectangle with two red tiles as opposite corners
that holds only red or green tiles.

The red tiles, in the input's order, are the corners of a loop: each is joined to the next (and the
last to the first) by a straight line of green tiles, and the tiles enclosed by the loop are green
too. Every other tile is neither.

Technique: coordinate compression and a flood fill. The distinct columns x_0 < x_1 < ... cut the
plane into column classes: each x_k alone, the gap between x_k and x_k+1 when it holds a column
(x_k+1 > x_k + 1), and the two sides beyond. Rows likewise. An empty gap must not be a class: the
flood would pass through it between two lines on neighbouring columns (the first version of this
file did, and sweep2.py's brute force caught it). Within one class cell no line of the loop starts, ends or turns, so all its tiles are
alike. Draw the loop's lines on the grid of class cells, flood the cells reachable from the outer
frame without crossing a line: those are the tiles outside the loop. A rectangle with red corners
covers whole class cells, so it is good when a 2D prefix sum counts no outside cell in it: O(1) per
pair, O(n^2 + C) in all for n tiles and C <= 4n^2 class cells (496 tiles: 245,520 cells, 122,760
pairs, 0.26 s in Python).

This reads "inside" as what a flood from outside doesn't reach. The FableScript solution reads it
as a crossing count (a ray to the right crosses the loop an odd number of times); the two agree on
every loop that doesn't touch itself. sweep2.py checks this oracle against a flood over the tiles
themselves on small loops.

Run from the repository root:

    python3 2025/day09/reference/part2.py 2025/day09/example   # 24
    python3 2025/day09/reference/part2.py 2025/day09/input     # 1574717268

Prints "refused: fewer than two tiles", "refused: not a list of tiles (...)" like part1.py, and
"refused: two tiles in a row of the list are not on one row or column" when the puzzle's promise
("Tiles that are adjacent in your list will always be on either the same row or the same column")
doesn't hold.
"""
import bisect
import re
import sys


def classes(values):
    """The first value of each class, in order: below everything, each value alone, and the gap
    above it if the gap holds a value."""
    vs = sorted(set(values))
    starts = [vs[0] - 1]
    for k, v in enumerate(vs):
        if k > 0 and v > vs[k - 1] + 1:
            starts.append(vs[k - 1] + 1)
        starts.append(v)
    starts.append(vs[-1] + 1)
    return starts


def cls(v, starts):
    return bisect.bisect_right(starts, v) - 1


def best_area(tiles):
    n = len(tiles)
    xs, ys = classes(t[0] for t in tiles), classes(t[1] for t in tiles)
    w, h = len(xs), len(ys)
    line = [[False] * w for _ in range(h)]
    for i in range(n):
        (ax, ay), (bx, by) = tiles[i], tiles[(i + 1) % n]
        ca, cb = sorted((cls(ax, xs), cls(bx, xs)))
        ra, rb = sorted((cls(ay, ys), cls(by, ys)))
        for r in range(ra, rb + 1):
            for c in range(ca, cb + 1):
                line[r][c] = True
    out = [[False] * w for _ in range(h)]
    out[0][0] = True
    stack = [(0, 0)]
    while stack:
        r, c = stack.pop()
        for r2, c2 in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= r2 < h and 0 <= c2 < w and not out[r2][c2] and not line[r2][c2]:
                out[r2][c2] = True
                stack.append((r2, c2))
    pre = [[0] * (w + 1) for _ in range(h + 1)]
    for r in range(h):
        for c in range(w):
            pre[r + 1][c + 1] = pre[r][c + 1] + pre[r + 1][c] - pre[r][c] + out[r][c]
    best = 0
    for i in range(n):
        x1, y1 = tiles[i]
        for j in range(i + 1, n):
            x2, y2 = tiles[j]
            c1, c2 = sorted((cls(x1, xs), cls(x2, xs)))
            r1, r2 = sorted((cls(y1, ys), cls(y2, ys)))
            bad = pre[r2 + 1][c2 + 1] - pre[r1][c2 + 1] - pre[r2 + 1][c1] + pre[r1][c1]
            if bad == 0:
                best = max(best, (abs(x1 - x2) + 1) * (abs(y1 - y2) + 1))
    return best


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day09/input"
    with open(path) as f:
        lines = [line.rstrip("\n") for line in f]
    while lines and lines[-1] == "":
        lines.pop()
    if len(lines) < 2:
        print("refused: fewer than two tiles")
        return
    if not all(re.fullmatch(r"[0-9]+,[0-9]+", line) for line in lines):
        print("refused: not a list of tiles (column,row in digits on each line)")
        return
    tiles = [tuple(map(int, line.split(","))) for line in lines]
    n = len(tiles)
    if any(a[0] != b[0] and a[1] != b[1] for a, b in ((tiles[i], tiles[(i + 1) % n]) for i in range(n))):
        print("refused: two tiles in a row of the list are not on one row or column")
        return
    print(best_area(tiles))


if __name__ == "__main__":
    main()
