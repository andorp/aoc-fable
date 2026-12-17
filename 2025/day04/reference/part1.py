#!/usr/bin/env python3
"""2025 Day 4, part 1: the rolls of paper with fewer than four rolls in the eight positions around them.

The literal rule: the rolls as a set of positions, and for every roll the number of its eight
neighbours in the set. O(8 n) for n rolls: 97,000 lookups on our input, about 0.05 s.

    python3 2025/day04/reference/part1.py 2025/day04/example          # 13
    python3 2025/day04/reference/part1.py 2025/day04/input            # 1533
    python3 2025/day04/reference/part1.py 2025/day04/example --trace  # the diagram with the x marks
"""
import sys

def read(path):
    rows = open(path, newline="").read().replace("\r\n", "\n").rstrip("\n").split("\n")   # a blank line inside is not a row
    if not rows[0] or set("".join(rows)) - set(".@") or len(set(map(len, rows))) != 1:
        sys.exit("not a diagram of . and @ with rows of one length")
    return rows

def accessible(rows):
    rolls = {(r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == "@"}
    steps = [(dr, dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1) if (dr, dc) != (0, 0)]
    return {(r, c) for r, c in rolls if sum((r + dr, c + dc) in rolls for dr, dc in steps) < 4}

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    rows = read(paths[0] if paths else "2025/day04/input")
    free = accessible(rows)
    if "--trace" in sys.argv:
        for r, row in enumerate(rows):
            print("".join("x" if (r, c) in free else x for c, x in enumerate(row)))
    print(len(free))
