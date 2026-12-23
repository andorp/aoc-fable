#!/usr/bin/env python3
"""2024 Day 20 part 1: how many cheats of at most 2 picoseconds save at least 100.

A cheat is a pair (start, end) of track places at most 2 moves apart. The best race with it takes
dist(S, start) + moves + dist(end, E), with both distances from a breadth-first search over the track
(so nothing is assumed about there being a single path). Every pair of a track place and a place in the
diamond around it is tried: O(places * 13).

    python3 2024/day20/reference/part1.py 2024/day20/example 1     # 44 (all the cheats that save anything)
    python3 2024/day20/reference/part1.py 2024/day20/example 20    # 5
    python3 2024/day20/reference/part1.py 2024/day20/input         # 1530

Arguments: the input, then the least saving to count (default 100). With `--table` as a third argument it
also prints the table of the puzzle text: how many cheats save how much.
"""
import sys
from collections import Counter, deque


def read(path):
    rows = open(path).read().split("\n")
    if rows and rows[-1] == "":
        rows.pop()
    return rows


def distances(rows, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        for y, x in ((r - 1, c), (r, c + 1), (r + 1, c), (r, c - 1)):
            if 0 <= y < len(rows) and 0 <= x < len(rows[y]) and rows[y][x] != "#" and (y, x) not in dist:
                dist[y, x] = dist[r, c] + 1
                queue.append((y, x))
    return dist


def savings(rows, most):
    """The fastest time without a cheat (None if there is no way), and what each cheat that saves anything saves."""
    at = {ch: [(r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == ch] for ch in "SE"}
    (s,), (e,) = at["S"], at["E"]
    there, back = distances(rows, s), distances(rows, e)
    if e not in there:
        return None, {}
    fair = there[e]
    out = {}
    for (r, c), a in there.items():
        for dr in range(-most, most + 1):
            w = most - abs(dr)
            for dc in range(-w, w + 1):
                q = (r + dr, c + dc)
                if q in back:
                    saved = fair - (a + abs(dr) + abs(dc) + back[q])
                    if saved > 0:
                        out[(r, c), q] = saved
    return fair, out


def main():
    rows = read(sys.argv[1] if len(sys.argv) > 1 else "2024/day20/input")
    least = int(sys.argv[2]) if len(sys.argv) > 2 else 100
    if least == 0:
        print("refused: a cheat has to save something")
        return
    fair, out = savings(rows, 2)
    if fair is None:
        print("no way")
        return
    print(sum(1 for v in out.values() if v >= least))
    if "--table" in sys.argv:
        print("without a cheat:", fair)
        for saved, n in sorted(Counter(out.values()).items()):
            print(n, "save", saved)


if __name__ == "__main__":
    main()
