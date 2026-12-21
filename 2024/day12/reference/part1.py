"""2024 Day 12, part 1: the total price of fencing every region of a garden map.

A region is a maximal set of plots with the same letter joined by steps up, down, left or right.
Its price is its area (the number of plots) times its perimeter (the number of plot sides that
do not face a plot of the same region: the edge of the map, or another letter). The reference
follows the words: a flood fill (breadth-first, a set of visited plots) from every plot not yet
in a region, in reading order, and for each region the area and the perimeter counted over its
plots. O(plots). Rows may be ragged: a missing place is no plot. A map with any character other
than a capital letter is refused, as the FableScript program refuses it (it doesn't print back).

Run from the repository root:

    python3 2024/day12/reference/part1.py 2024/day12/example   # 1930
    python3 2024/day12/reference/part1.py 2024/day12/input     # 1431440 (our input)

With `--stats` it also prints the number of regions, the largest area, and the deepest
breadth-first tree (from the region's first plot in reading order).
"""
import sys
from collections import deque


def rows_of(text):
    rows = text.split('\n')
    while rows and rows[-1] == '':
        rows.pop()
    return rows


def plant(rows, r, c):
    if 0 <= r < len(rows) and 0 <= c < len(rows[r]):
        return rows[r][c]
    return None


def regions(rows):
    seen = set()
    out = []
    for r in range(len(rows)):
        for c in range(len(rows[r])):
            if (r, c) in seen:
                continue
            ch = rows[r][c]
            seen.add((r, c))
            queue = deque([((r, c), 0)])
            cells, depth = [], 0
            while queue:
                (y, x), d = queue.popleft()
                cells.append((y, x))
                depth = max(depth, d)
                for dy, dx in ((-1, 0), (0, 1), (1, 0), (0, -1)):
                    q = (y + dy, x + dx)
                    if q not in seen and plant(rows, *q) == ch:
                        seen.add(q)
                        queue.append((q, d + 1))
            out.append((ch, cells, depth))
    return out


def price(rows):
    total = 0
    for ch, cells, depth in regions(rows):
        perimeter = sum(1 for (y, x) in cells for dy, dx in ((-1, 0), (0, 1), (1, 0), (0, -1))
                        if plant(rows, y + dy, x + dx) != ch)
        total += len(cells) * perimeter
    return total


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else '2024/day12/input'
    rows = rows_of(open(path).read())
    if any(not ('A' <= ch <= 'Z') for row in rows for ch in row):
        print('refused: not a map of capital letters')
        sys.exit(0)
    print(price(rows))
    if '--stats' in sys.argv:
        rs = regions(rows)
        print('regions', len(rs), 'largest', max((len(c) for _, c, _ in rs), default=0),
              'deepest', max((d for _, _, d in rs), default=0))
