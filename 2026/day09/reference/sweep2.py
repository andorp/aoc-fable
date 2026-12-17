"""Day 9 part 2, reference check: part2.py's solver against brute force.

On small boards, enumerate every single closed loop through all live tiles
by depth-first search over paths (a Hamiltonian cycle search, no
propagation), keep those that agree with the known traces, and compare with
part2.py's solve(): the same number of repairs (counted up to two) and, when
there is one, the same print time. This exercises the solver's search
branch, which the puzzle's boards never reach, and its uniqueness count.

The boards: random Hamiltonian loops on small grids (3 to 5 wide, a few
obstructions), with traces damaged at random, and fully random boards
(mostly without a repair).

    python3 2026/day09/reference/sweep2.py           # 2000 boards, about 40 seconds
"""
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part2 import SHAPES, BASE, STEPS, solve, shape_at  # noqa: E402


def loops(rows, limit=3):
    """Every Hamiltonian cycle of the live tiles agreeing with the known shapes (up to `limit`)."""
    h, w = len(rows), len(rows[0])
    live = [(r, c) for r in range(h) for c in range(w) if rows[r][c] != '#']
    if not live:
        return []
    start, total, out = live[0], len(live), []

    def shape(p, a, b):  # the shape at p joining neighbours a and b
        dirs = [0] * 4
        for q in (a, b):
            dirs[STEPS.index((q[0] - p[0], q[1] - p[1]))] = 1
        return next(s for s, v in SHAPES.items() if v == tuple(dirs))

    def fits(p, a, b):
        ch = rows[p[0]][p[1]]
        return ch not in SHAPES or shape(p, a, b) == ch

    def nbs(p):
        for dr, dc in STEPS:
            q = (p[0] + dr, p[1] + dc)
            if 0 <= q[0] < h and 0 <= q[1] < w and rows[q[0]][q[1]] != '#':
                yield q

    path, on = [start], {start}

    def dfs():
        if len(out) >= limit:
            return
        p = path[-1]
        for q in nbs(p):
            if len(path) >= 2 and (q == path[-2] or not fits(p, path[-2], q)):
                continue
            # a cycle closes once; count it in one direction only (second tile before the last)
            if q == start and len(path) == total and total > 2 and path[1] < p and fits(start, path[1], p):
                out.append({path[i]: shape(path[i], path[i - 1], path[(i + 1) % total]) for i in range(total)})
                continue
            if q not in on:
                path.append(q)
                on.add(q)
                dfs()
                on.discard(q)
                path.pop()

    dfs()
    return out


def time_of(shapes):
    return sum(BASE[s] * (1 + r + 1000 * c) for (r, c), s in shapes.items())


def random_loop_board(rnd):
    """A board drawn from a random Hamiltonian loop of a small grid, damaged at random."""
    for attempt in range(100):
        n = rnd.randint(3, 5)
        rows = [''.join('#' if rnd.random() < 0.12 else '.' for c in range(n)) for r in range(n)]
        found = loops(rows, limit=1)
        if found:
            p = rnd.random()
            shapes = found[0]
            return [''.join(rows[r][c] if rows[r][c] == '#' or rnd.random() < p else shapes[(r, c)]
                            for c in range(n)) for r in range(n)]
    return ['F7', 'LJ']


def random_board(rnd):
    n = rnd.randint(2, 5)
    return [''.join(rnd.choice('..........#|-F7LJ') for c in range(n)) for r in range(n)]


if __name__ == '__main__':
    rnd = random.Random(2026)
    counts = {'unique': 0, 'several': 0, 'none': 0}
    for i in range(2000):
        rows = random_loop_board(rnd) if i % 2 == 0 else random_board(rnd)
        brute = loops(rows, limit=2)
        sols, branches = solve(rows)
        if len(brute) != len(sols):
            print('DIFFERENT count on', rows, len(brute), len(sols))
            sys.exit(1)
        if sols:
            cells, inc, ends, val = sols[0]
            mine = time_of({cells[j]: shape_at(inc, val, j) for j in range(len(cells))})
            if len(brute) == 1 and mine != time_of(brute[0]):
                print('DIFFERENT time on', rows, mine, time_of(brute[0]))
                sys.exit(1)
        counts['none' if not sols else 'unique' if len(sols) == 1 else 'several'] += 1
    print('2000 boards, part2.py agrees with brute force:', counts)
