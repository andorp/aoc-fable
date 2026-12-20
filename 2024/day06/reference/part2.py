"""2024 Day 6, part 2: how many places a new obstruction could go so that the guard walks in a loop.

A new obstruction goes on floor (`.`), not on the guard's starting place. For each such place p the
guard is simulated on the map with p blocked; she is stuck if a state (place, facing) repeats before
she leaves. Only places on her original route can change anything: elsewhere she never meets the
obstruction and leaves as before. So the candidates are the places of part 1's walk.

Fast version (`answer`): she walks the same way up to the moment she would first step onto p, so each
simulation starts there, and moves by jumps: for each row and column the sorted obstructions, a binary
search for the next one, and p handled apart. O(candidates · turns · log n).
Brute force (`brute`): every floor place, every step, O(places · states), for small maps (the sweep).

    python3 2024/day06/reference/part2.py 2024/day06/example   # 6
    python3 2024/day06/reference/part2.py 2024/day06/input     # 1655 (the brute force too)

Refusals as in part 1: not exactly one guard, or a guard who never leaves the map as it is.
"""
import bisect, sys

sys.path.insert(0, __import__("os").path.dirname(__file__))
from part1 import rows_of, DIRS, ORDER


def guard(rows):
    gs = [(r, c, DIRS[ch]) for r, row in enumerate(rows) for c, ch in enumerate(row) if ch in DIRS]
    return gs[0] if len(gs) == 1 else None


def cell(rows, r, c):
    if r < 0 or r >= len(rows) or c < 0 or c >= len(rows[r]):
        return None
    return rows[r][c]


def walk(rows, start, block=None):
    """The states in order, and whether she leaves (True) or loops (False)."""
    r, c, d = start
    seen, path = set(), []
    while True:
        if (r, c, d) in seen:
            return path, False
        seen.add((r, c, d))
        path.append((r, c, d))
        nr, nc = r + d[0], c + d[1]
        x = cell(rows, nr, nc)
        if x is None:
            return path, True
        if x == "#" or (nr, nc) == block:
            d = ORDER[(ORDER.index(d) + 1) % 4]
        else:
            r, c = nr, nc


def brute(text):
    rows = rows_of(text)
    g = guard(rows)
    if g is None:
        return "refused: not exactly one guard"
    if not walk(rows, g)[1]:
        return "refused: the guard never leaves"
    n = sum(1 for r, row in enumerate(rows) for c, ch in enumerate(row)
            if ch == "." and not walk(rows, g, (r, c))[1])
    return str(n)


def answer(text):
    rows = rows_of(text)
    g = guard(rows)
    if g is None:
        return "refused: not exactly one guard"
    path, leaves = walk(rows, g)
    if not leaves:
        return "refused: the guard never leaves"
    # obstructions by row and by column, sorted
    byrow, bycol = {}, {}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch == "#":
                byrow.setdefault(r, []).append(c)
                bycol.setdefault(c, []).append(r)

    def jump(r, c, d, p):
        """Where she stops going d from (r, c): the place before the next obstruction (p included), or None off the map."""
        dr, dc = d
        if dr == 0:
            row = rows[r]
            cols = byrow.get(r, [])
            if dc > 0:
                i = bisect.bisect_right(cols, c)
                stop = cols[i] if i < len(cols) else None
                if p[0] == r and p[1] > c and (stop is None or p[1] < stop):
                    stop = p[1]
                return None if stop is None else (r, stop - 1)
            i = bisect.bisect_left(cols, c) - 1
            stop = cols[i] if i >= 0 else None
            if p[0] == r and p[1] < c and (stop is None or p[1] > stop):
                stop = p[1]
            return None if stop is None else (r, stop + 1)
        rs = bycol.get(c, [])
        if dr > 0:
            i = bisect.bisect_right(rs, r)
            stop = rs[i] if i < len(rs) else None
            if p[1] == c and p[0] > r and (stop is None or p[0] < stop):
                stop = p[0]
            # a ragged map: a shorter row below ends the column
            for rr in range(r + 1, len(rows) if stop is None else stop):
                if c >= len(rows[rr]):
                    return None
            return None if stop is None else (stop - 1, c)
        i = bisect.bisect_left(rs, r) - 1
        stop = rs[i] if i >= 0 else None
        if p[1] == c and p[0] < r and (stop is None or p[0] > stop):
            stop = p[0]
        for rr in range(r - 1, -1 if stop is None else stop, -1):
            if c >= len(rows[rr]):
                return None
        return None if stop is None else (stop + 1, c)

    first, n = {}, 0
    for i, (r, c, d) in enumerate(path):
        first.setdefault((r, c), i)
    for (pr, pc), i in first.items():
        if i == 0 or rows[pr][pc] != ".":
            continue
        r, c, d = path[i - 1]             # the state that steps onto p
        seen = set()
        while True:
            if (r, c, d) in seen:
                n += 1
                break
            seen.add((r, c, d))
            d = ORDER[(ORDER.index(d) + 1) % 4]
            # she is in front of something: turn, then jump
            j = jump(r, c, d, (pr, pc))
            if j is None:
                break
            r, c = j
    return str(n)


if __name__ == "__main__":
    print(answer(open(sys.argv[1]).read()))
