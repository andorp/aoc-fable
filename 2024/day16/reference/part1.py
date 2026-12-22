#!/usr/bin/env python3
"""2024 Day 16, part 1: the lowest score of a reindeer through the maze.

Technique: rounds of relaxation (Bellman-Ford with a worklist), not Dijkstra, so that the oracle shares no
search order with 2024/day16/part1.fab. A state is a tile and a facing; from it a step forward costs 1 and a
quarter turn 1000. Whenever a state's score improves, it goes back on the worklist. O(states * improvements).

    python3 2024/day16/reference/part1.py [input]

Expected: 7036 on 2024/day16/example, 11048 on 2024/day16/cases/example2, 74392 on 2024/day16/input.
A map the program should refuse gives a line starting with "refused"; a maze without a way, "no way".
"""
import sys
from collections import deque


def solve(lines):
    if any(ch not in "#.SE" for l in lines for ch in l):
        return "refused: not a map"
    cells = {(r, c): ch for r, l in enumerate(lines) for c, ch in enumerate(l)}
    starts = [p for p, ch in cells.items() if ch == "S"]
    ends = [p for p, ch in cells.items() if ch == "E"]
    if len(starts) != 1 or len(ends) != 1:
        return "refused: not one S and one E"
    first = (starts[0], (0, 1))
    best = {first: 0}
    todo = deque([first])
    while todo:
        s = todo.popleft()
        (r, c), (dr, dc) = s
        n = best[s]
        moves = [(((r, c), (dc, -dr)), n + 1000), (((r, c), (-dc, dr)), n + 1000)]
        q = (r + dr, c + dc)
        if cells.get(q, "#") != "#":
            moves.append(((q, (dr, dc)), n + 1))
        for t, m in moves:
            if m < best.get(t, m + 1):
                best[t] = m
                todo.append(t)
    done = [n for (p, d), n in best.items() if p == ends[0]]
    return str(min(done)) if done else "no way"


def read(path):
    lines = [l.rstrip("\r") for l in open(path).read().split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


if __name__ == "__main__":
    print(solve(read(sys.argv[1] if len(sys.argv) > 1 else "2024/day16/input")))
