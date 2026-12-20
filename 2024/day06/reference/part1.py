"""2024 Day 6, part 1: how many distinct positions the guard visits before she leaves the map.

The literal simulation: stand at (r, c) facing d; if the cell ahead is off the map, she leaves; if it
is an obstruction (#), turn right; otherwise step forward. The positions are collected in a set.
A state (position, direction) seen twice means a loop: then she never leaves and the question has no
answer, so it says so. O(states) = O(4 · cells) steps, each O(1) with a set.

    python3 2024/day06/reference/part1.py 2024/day06/example   # 41
    python3 2024/day06/reference/part1.py 2024/day06/input     # 4883

The guard is written ^, >, v or < (the puzzle shows ^ only); anything else but # is free floor.
Rows may differ in length: a place past the end of its row is off the map.
"""
import sys

DIRS = {"^": (-1, 0), ">": (0, 1), "v": (1, 0), "<": (0, -1)}
ORDER = [(-1, 0), (0, 1), (1, 0), (0, -1)]


def rows_of(text):
    rows = text.split("\n")
    while rows and rows[-1] == "":
        rows.pop()
    return rows


def answer(text):
    rows = rows_of(text)
    guards = [(r, c, DIRS[ch]) for r, row in enumerate(rows) for c, ch in enumerate(row) if ch in DIRS]
    if len(guards) != 1:
        return "refused: not exactly one guard"
    r, c, d = guards[0]

    def cell(r, c):
        if r < 0 or r >= len(rows) or c < 0 or c >= len(rows[r]):
            return None
        return rows[r][c]

    seen, states = set(), set()
    while True:
        if (r, c, d) in states:
            return "refused: the guard never leaves"
        states.add((r, c, d))
        seen.add((r, c))
        nr, nc = r + d[0], c + d[1]
        x = cell(nr, nc)
        if x is None:
            return str(len(seen))
        if x == "#":
            d = ORDER[(ORDER.index(d) + 1) % 4]
        else:
            r, c = nr, nc


if __name__ == "__main__":
    print(answer(open(sys.argv[1] if len(sys.argv) > 1 else "2024/day06/input").read()))
