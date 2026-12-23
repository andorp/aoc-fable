#!/usr/bin/env python3
"""2024 Day 20 part 2: how many cheats of at most 20 picoseconds save at least 100.

Part 1's two distance tables, and the 841 offsets of at most 20 moves. For each offset the table from S is laid over the table to E, moved by the offset, and all
sums are compared at once with numpy. O(841 * places of the map), about a tenth of a second for the input. (Part 1's `savings` with 20 gives the same in 6 s, one pair at a time.)

    python3 2024/day20/reference/part2.py 2024/day20/example 50    # 285
    python3 2024/day20/reference/part2.py 2024/day20/example 72    # 29
    python3 2024/day20/reference/part2.py 2024/day20/input         # 1033983

Arguments: the input, the least saving to count (default 100), the longest cheat (default 20).
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import distances, read

FAR = 10 ** 9


def count(rows, most, least):
    """The number of cheats, or None if there is no way from S to E."""
    at = {ch: next((r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == ch) for ch in "SE"}
    there, back = distances(rows, at["S"]), distances(rows, at["E"])
    if at["E"] not in there:
        return None
    h, w = len(rows), max(map(len, rows))
    a, b = np.full((h, w), FAR), np.full((h, w), FAR)
    for table, d in ((a, there), (b, back)):
        for p, n in d.items():
            table[p] = n
    limit, total = there[at["E"]] - least, 0
    for dr in range(-min(most, h - 1), min(most, h - 1) + 1):
        far = min(most - abs(dr), w - 1)
        for dc in range(-far, far + 1):
            start = a[max(0, -dr):h - max(0, dr), max(0, -dc):w - max(0, dc)]
            stop = b[max(0, dr):h - max(0, -dr), max(0, dc):w - max(0, -dc)]
            total += int((start + stop + abs(dr) + abs(dc) <= limit).sum())
    return total


if __name__ == "__main__":
    n = count(read(sys.argv[1] if len(sys.argv) > 1 else "2024/day20/input"), int(sys.argv[3]) if len(sys.argv) > 3 else 20, int(sys.argv[2]) if len(sys.argv) > 2 else 100)
    print("no way" if n is None else n)
