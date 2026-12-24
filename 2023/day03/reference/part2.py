#!/usr/bin/env python3
"""2023 Day 3, part 2: the sum of the gear ratios. A gear is a * with exactly two part numbers next to it, its ratio their product.

Every number writes itself down at each * around it (the places around a number are a rectangle). Then the *s with two entries count.
O(size of the text). A number next to a * is next to a symbol, so it is a part number. (The FableScript program goes the other way: each * looks at its
eight neighbours.) Lines are read and refused as in part1.py.

    python3 2023/day03/reference/part2.py 2023/day03/example    # 467835
    python3 2023/day03/reference/part2.py 2023/day03/input      # 82818007
"""
import collections
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import answer as part1_answer, lines_of, numbers  # noqa: E402


def around(lines):
    """the numbers next to each *, by its place"""
    found = collections.defaultdict(list)
    for r, a, b, v in numbers(lines):
        for q in range(max(r - 1, 0), min(r + 2, len(lines))):
            for c in range(max(a - 1, 0), min(b + 1, len(lines[q]))):
                if lines[q][c] == "*":
                    found[q, c].append(v)
    return found


def answer(text):
    first = part1_answer(text)
    if first.startswith("refused"):
        return first
    return str(sum(ns[0] * ns[1] for ns in around(lines_of(text)).values() if len(ns) == 2))


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day03/input", newline="") as f:
        print(answer(f.read()))
