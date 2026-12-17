"""Day 9 part 1, reference implementation: narrow each tile's possible shapes.

Independent of FableScript: every tile keeps the set of shapes it may still
have (a known trace: its own shape; a damaged one: all six; an obstruction:
none). A shape is struck out when, in some direction, no shape left in the
neighbour agrees with it about the shared side (off the board and an
obstruction never connect). Strike until nothing changes (AC-3 style, simply
rescanning the board), then add base time x position factor over the tiles
with exactly one shape left. A tile left with no shape is a contradiction:
the program says so instead of answering.

O(rounds x tiles x 6 x 4 x 6); a few seconds at most on 140 x 140.

    python3 2026/day09/reference/part1.py 2026/day09/example          # 290521
    python3 2026/day09/reference/part1.py 2026/day09/cases/tiny       # 50104
    python3 2026/day09/reference/part1.py 2026/day09/cases/larger     # 1853455
    python3 2026/day09/reference/part1.py 2026/day09/input            # 7949369805
    python3 2026/day09/reference/part1.py 2026/day09/cases/empty      # 0 (no tiles)
"""
import sys

# shape -> (up, right, down, left)
SHAPES = {
    '|': (1, 0, 1, 0),
    '-': (0, 1, 0, 1),
    'F': (0, 1, 1, 0),
    '7': (0, 0, 1, 1),
    'L': (1, 1, 0, 0),
    'J': (1, 0, 0, 1),
}
BASE = {'|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13}
STEPS = [(-1, 0), (0, 1), (1, 0), (0, -1)]  # up, right, down, left


def deduce(rows):
    h, w = len(rows), len(rows[0])
    poss = [[None if ch == '#' else ({ch} if ch in SHAPES else set(SHAPES))
             for ch in row] for row in rows]

    def sides(r, c, d):
        """The values the neighbour of (r, c) in direction d allows on the shared side."""
        rr, cc = r + STEPS[d][0], c + STEPS[d][1]
        if not (0 <= rr < h and 0 <= cc < w) or poss[rr][cc] is None:
            return {0}
        return {SHAPES[s][(d + 2) % 4] for s in poss[rr][cc]}

    changed = True
    while changed:
        changed = False
        for r in range(h):
            for c in range(w):
                if poss[r][c] is None:
                    continue
                keep = {s for s in poss[r][c]
                        if all(SHAPES[s][d] in sides(r, c, d) for d in range(4))}
                if keep != poss[r][c]:
                    poss[r][c] = keep
                    changed = True
    return poss


def print_time(rows):
    poss = deduce(rows)
    total = 0
    for r, row in enumerate(poss):
        for c, p in enumerate(row):
            if p is not None and len(p) == 0:
                return None
            if p is not None and len(p) == 1:
                total += BASE[next(iter(p))] * (1 + r + 1000 * c)
    return total


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2026/day09/input'
    rows = [line for line in open(path).read().splitlines() if line]
    t = print_time(rows) if rows else 0
    print('contradiction' if t is None else t)
