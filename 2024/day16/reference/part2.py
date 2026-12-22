#!/usr/bin/env python3
"""2024 Day 16, part 2: how many tiles are on at least one of the best ways through the maze.

Technique: two rounds of relaxation (a worklist, no heap), one from the start and one back from the end over the moves
reversed. A state (a tile and a facing) is on a best way when its two scores add up to the lowest one; a tile is when one of its four
states is. 2024/day16/part2.fab has one table and marks instead, so the two share no second half. O(states * improvements).

    python3 2024/day16/reference/part2.py [input] [--map]     # --map draws the tiles as O

Expected: 45 on 2024/day16/example, 64 on 2024/day16/cases/example2, 426 on 2024/day16/input.
A map the program should refuse gives a line starting with "refused"; a maze without a way, "no way".
"""
import os
import sys
from collections import deque

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import read, solve

FACINGS = [(0, 1), (1, 0), (0, -1), (-1, 0)]


def relax(first, moves):
    best = {s: 0 for s in first}
    todo = deque(first)
    while todo:
        s = todo.popleft()
        for t, k in moves(s):
            if best[s] + k < best.get(t, best[s] + k + 1):
                best[t] = best[s] + k
                todo.append(t)
    return best


def tiles(lines):
    """The tiles on a best way, or a word when there are none."""
    why = solve(lines)
    if not why.isdigit():
        return why
    cells = {(r, c): ch for r, l in enumerate(lines) for c, ch in enumerate(l) if ch != "#"}
    start = next(p for p in cells if cells[p] == "S")
    end = next(p for p in cells if cells[p] == "E")

    def steps(sign):
        def moves(s):
            (r, c), (dr, dc) = s
            q = (r + sign * dr, c + sign * dc)
            return [((q, (dr, dc)), 1)] * (q in cells) + [(((r, c), (dc, -dr)), 1000), (((r, c), (-dc, dr)), 1000)]
        return moves

    there = relax([(start, (0, 1))], steps(1))
    back = relax([(end, d) for d in FACINGS], steps(-1))
    low = back[(start, (0, 1))]
    assert str(low) == why
    return {p for (p, d), n in there.items() if n + back.get((p, d), low + 1) == low}


def count(lines):
    on = tiles(lines)
    return on if isinstance(on, str) else str(len(on))


if __name__ == "__main__":
    names = [a for a in sys.argv[1:] if a != "--map"]
    lines = read(names[0] if names else "2024/day16/input")
    if "--map" in sys.argv:
        on = tiles(lines)
        for r, l in enumerate(lines):
            print("".join("O" if (r, c) in on else ch for c, ch in enumerate(l)))
    print(count(lines))
