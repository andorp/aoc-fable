#!/usr/bin/env python3
"""2025 Day 5, part 2: how many IDs the fresh ranges consider fresh, that is the size of their union.

Coordinate compression, sharing nothing with the FableScript program (which sorts and merges): cut the
number line at every start a and every b + 1, and test each elementary piece [x, y) against every range.
A piece lies wholly inside a range or wholly outside it. O(r^2) for r ranges: 354 cuts times 177
ranges on our input, well under a second. A range whose end is below its start holds nothing.

    python3 2025/day05/reference/part2.py 2025/day05/example          # 14
    python3 2025/day05/reference/part2.py 2025/day05/input            # 338258295736104
    python3 2025/day05/reference/part2.py 2025/day05/example --trace  # each piece, in or out

The file is read and checked as in part 1 (part1.py): the IDs must be there and well formed, though
they don't count.
"""
import sys
from part1 import read

def fresh_total(ranges, trace=False):
    cuts = sorted({a for a, b in ranges if a <= b} | {b + 1 for a, b in ranges if a <= b})
    total = 0
    for x, y in zip(cuts, cuts[1:]):
        inside = any(a <= x and y - 1 <= b for a, b in ranges)
        if trace:
            print("%d-%d %s" % (x, y - 1, "in" if inside else "out"))
        if inside:
            total += y - x
    return total

def main():
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "2025/day05/input"
    ranges, ids = read(path)
    print(fresh_total(ranges, "--trace" in sys.argv))

if __name__ == "__main__":
    main()
