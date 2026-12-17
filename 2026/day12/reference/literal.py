#!/usr/bin/env python3
"""Day 12 part 1, literally: build the map, then breadth-first search on its tiles.

    python3 2026/day12/reference/literal.py 2026/day12/example 3    # 625 x 625 rooms, 3125 x 3125 tiles
    python3 2026/day12/reference/literal.py 2026/day12/input 1      # 361 x 361 rooms, 6859 x 6859 tiles

The second argument is the number of recursive expansions (default 0). No door is special here:
the search starts on every open tile of the leftmost column and ends on any open tile of the
rightmost one. It is the oracle for `part1.py`, whose four-doors-per-room reduction it doesn't
share, and compares the two. O(tiles): n^(2k + 4) of them, so only for few expansions.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import part1

def paste(rooms, which, rows):
    return [''.join(rooms[x][which][i] for x in row) for row in rows for i in range(len(rooms['T'][0]))]

def literal(rooms, expansions):
    rows = rooms['T'][0]
    for _ in range(expansions):
        rows = paste(rooms, 0, rows)
    w = len(rows[0]) * len(rooms['T'][0])
    tiles = bytearray(b'#' * (w + 1))          # a wall around, so no bound is tested
    for row in paste(rooms, 1, rows):
        tiles += row.encode() + b'#'
    tiles += b'#' * (w + 1)
    W, OPEN = w + 1, ord('.')
    front = [W * (r + 1) for r in range(w) if tiles[W * (r + 1)] == OPEN]
    for p in front:
        tiles[p] = 1
    steps = 0
    while front:
        if any(p % W == w - 1 for p in front):
            return steps
        nxt = []
        for p in front:
            for q in (p - W, p + 1, p + W, p - 1):
                if tiles[q] == OPEN:
                    tiles[q] = 1
                    nxt.append(q)
        front, steps = nxt, steps + 1
    return None

if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2026/day12/example'
    k = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    rooms, n = part1.load(path)
    a, b = literal(rooms, k), part1.solve(rooms, n, k)
    print(a, 'agrees' if a == b else 'DIFFERS: part1.py gives %s' % b)
    sys.exit(a != b)
