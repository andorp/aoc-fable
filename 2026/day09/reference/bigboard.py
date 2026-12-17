"""Day 9 part 2, scale test boards: one closed loop on a large square board.

Tiling the input doesn't work for part 2 (four copies of a loop are four
loops), so this draws one: a random spanning tree of an m x m grid (Wilson's
algorithm would do; a randomized depth-first search is enough), and the
outline of the tree, walked around in the 2m x 2m grid of half-cells, is a
single loop through every tile. Obstructions: a few tree cells are left out
of the tree (then their four half-cells are '#'). Then traces are damaged at
random (probability p), but only where no neighbour above or to the left is
damaged already, and the board is kept only if part2.py repairs it with no
guessing, as the puzzle's boards are. (With damage at random everywhere,
propagation already got stuck on every board tried at 140 x 140 with 30%
damage, and at 240 x 240 with 20%.)

    python3 2026/day09/reference/bigboard.py 221 0.6 > /tmp/big    # a 442 x 442 board, 10x the input
    python3 2026/day09/reference/part2.py /tmp/big --stats
"""
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part2 import SHAPES, solve  # noqa: E402


def tree(m, rnd, holes):
    """Edges of a random spanning tree over the m x m cells not in `holes` (connected)."""
    start = next((r, c) for r in range(m) for c in range(m) if (r, c) not in holes)
    seen, edges, stack = {start}, set(), [start]
    while stack:
        r, c = stack[-1]
        nbs = [(r + dr, c + dc) for dr, dc in ((-1, 0), (0, 1), (1, 0), (0, -1))
               if 0 <= r + dr < m and 0 <= c + dc < m and (r + dr, c + dc) not in seen and (r + dr, c + dc) not in holes]
        if not nbs:
            stack.pop()
            continue
        q = rnd.choice(nbs)
        seen.add(q)
        edges.add(frozenset(((r, c), q)))
        stack.append(q)
    return seen, edges


def board(m, p, rnd):
    holes = {(rnd.randrange(m), rnd.randrange(m)) for _ in range(m * m // 50)}
    cells, edges = tree(m, rnd, holes)
    n = 2 * m
    conn = [[set() for _ in range(n)] for _ in range(n)]  # directions 0 up, 1 right, 2 down, 3 left

    def link(a, b, d):
        conn[a[0]][a[1]].add(d)
        conn[b[0]][b[1]].add((d + 2) % 4)
    for r in range(m):
        for c in range(m):
            if (r, c) not in cells:
                continue
            tl, tr, bl, br = (2 * r, 2 * c), (2 * r, 2 * c + 1), (2 * r + 1, 2 * c), (2 * r + 1, 2 * c + 1)
            # each side of a tree cell without a tree edge is walked along; with one, the walk crosses over
            if frozenset(((r, c), (r - 1, c))) not in edges:
                link(tl, tr, 1)
            if frozenset(((r, c), (r + 1, c))) not in edges:
                link(bl, br, 1)
            if frozenset(((r, c), (r, c - 1))) not in edges:
                link(tl, bl, 2)
            if frozenset(((r, c), (r, c + 1))) not in edges:
                link(tr, br, 2)
            if frozenset(((r, c), (r, c + 1))) in edges:
                link(tr, (2 * r, 2 * c + 2), 1)
                link(br, (2 * r + 1, 2 * c + 2), 1)
            if frozenset(((r, c), (r + 1, c))) in edges:
                link(bl, (2 * r + 2, 2 * c), 2)
                link(br, (2 * r + 2, 2 * c + 1), 2)
    # damage a tile only if no neighbour is damaged already: then the neighbours alone give its shape,
    # and propagation doesn't get stuck on a large board (with random damage of 20% it did at 240 x 240)
    damaged = set()
    for r in range(n):
        for c in range(n):
            if conn[r][c] and rnd.random() < p and not {(r - 1, c), (r, c - 1)} & damaged:
                damaged.add((r, c))
    rows = []
    for r in range(n):
        row = ''
        for c in range(n):
            s = conn[r][c]
            if not s:
                row += '#'
                continue
            shape = next(k for k, v in SHAPES.items() if {d for d in range(4) if v[d]} == s)
            row += '.' if (r, c) in damaged else shape
        rows.append(row)
    return rows


if __name__ == '__main__':
    m, p = int(sys.argv[1]), float(sys.argv[2])
    rnd = random.Random(int(sys.argv[3]) if len(sys.argv) > 3 else 9)
    for attempt in range(20):
        rows = board(m, p, rnd)
        sols, branches = solve(rows, max_branches=0)
        if len(sols) == 1 and branches == 0:
            print('\n'.join(rows))
            sys.exit(0)
    print('no board without guessing in 20 attempts; try a smaller p', file=sys.stderr)
    sys.exit(1)
