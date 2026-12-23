#!/usr/bin/env python3
"""2024 Day 20, both parts, by the rules alone, without a distance table: an oracle for small maps.

For every track place that a race can come to, the collision is switched off there: every route of up to so many moves through anything is walked, a move at a time (as the set of places they come to),
and each place of track it ends on is raced from to E with a search of its own. A cheat is the pair of the two places, whatever its routes.
O(places^2): for maps of up to a few hundred places.

    python3 2024/day20/reference/brute.py 2024/day20/example 1        # 44
    python3 2024/day20/reference/brute.py 2024/day20/example 50 20    # 285
"""
import sys
from functools import lru_cache


def race(rows, a, b):
    """The fewest picoseconds from a to b over track, one ring of places after the other; None if there is no way."""
    ring, seen, n = {a}, {a}, 0
    while ring:
        if b in ring:
            return n
        ring = {q for p in ring for q in moves(p) if tile(rows, q) in tuple(".SE")} - seen
        seen |= ring
        n += 1
    return None


def tile(rows, p):
    return rows[p[0]][p[1]] if 0 <= p[0] < len(rows) and 0 <= p[1] < len(rows[p[0]]) else "#"


def moves(p):
    return ((p[0] - 1, p[1]), (p[0] + 1, p[1]), (p[0], p[1] - 1), (p[0], p[1] + 1))


def count(rows, most, least):
    places = [(r, c) for r, row in enumerate(rows) for c in range(len(row)) if row[c] != "#"]
    s = next(p for p in places if tile(rows, p) == "S")
    e = next(p for p in places if tile(rows, p) == "E")
    fair = race(rows, s, e)
    if fair is None:
        return "no way"
    cheats = set()
    rest = lru_cache(None)(lambda q: race(rows, q, e))
    for p in places:
        a = race(rows, s, p)
        if a is None:
            continue
        ends, routes = [(0, p)], {p}
        for k in range(1, most + 1):
            routes = {q for x in routes for q in moves(x)}
            ends += [(k, q) for q in routes]
        for k, q in ends:
            b = rest(q) if tile(rows, q) != "#" else None
            if b is not None and a + k + b + least <= fair:
                cheats.add((p, q))
    return str(len(cheats))


if __name__ == "__main__":
    print(count(open(sys.argv[1]).read().splitlines(), int(sys.argv[3]) if len(sys.argv) > 3 else 2, int(sys.argv[2])))
