#!/usr/bin/env python3
"""2025 Day 3, part 1: the largest two-digit number in each bank of batteries, added up.

The literal rule: for every bank, make the number of every two batteries, in the order they stand in,
and keep the largest. O(n^2) for a bank of n: 990,000 pairs on our input, about 0.2 s.

    python3 2025/day03/reference/part1.py 2025/day03/example          # 357
    python3 2025/day03/reference/part1.py 2025/day03/input            # 17092
    python3 2025/day03/reference/part1.py 2025/day03/example --trace  # bank by bank, like the puzzle
"""
import re, sys
from itertools import combinations

def read(path):
    banks = [line.strip() for line in open(path) if line.strip()]
    for bank in banks:
        if not re.fullmatch(r"[1-9]{2,}", bank):
            sys.exit("not a bank of at least two batteries: %r" % bank)
    return banks

def largest(bank):
    return max(int(a + b) for a, b in combinations(bank, 2))

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    total = 0
    for bank in read(paths[0] if paths else "2025/day03/input"):
        best = largest(bank)
        total += best
        if "--trace" in sys.argv:
            print(bank, best)
    print(total)
