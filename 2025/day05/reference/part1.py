#!/usr/bin/env python3
"""2025 Day 5, part 1: how many of the available ingredient IDs are fresh, that is in at least one of
the fresh ID ranges (both ends included).

The literal rule: for every ID, look at every range. O(n r) for n IDs and r ranges: 177,000
comparisons of pairs on our input (1000 IDs, 177 ranges), about 0.03 s. The FableScript program
sorts and merges the ranges instead; this one shares nothing with it.

    python3 2025/day05/reference/part1.py 2025/day05/example          # 3
    python3 2025/day05/reference/part1.py 2025/day05/input            # 617
    python3 2025/day05/reference/part1.py 2025/day05/example --trace  # each ID, fresh or spoiled

The database must be: lines "a-b" (digits only), one empty line, lines of digits. Anything else is
refused, as the FableScript program refuses it (a range whose end is below its start is allowed:
it holds no ID).
"""
import re
import sys

def read(path):
    text = open(path, newline="").read().replace("\r\n", "\n").rstrip("\n")
    lines = text.split("\n") if text else []      # empty lines at the end are not lines
    if "" not in lines:
        sys.exit("refused: no empty line between the ranges and the IDs")
    cut = lines.index("")
    ranges, ids = lines[:cut], lines[cut + 1:]
    if not all(re.fullmatch(r"[0-9]+-[0-9]+", l) for l in ranges) or not all(re.fullmatch(r"[0-9]+", l) for l in ids):
        sys.exit("refused: not a database of ranges and IDs")
    return [tuple(map(int, l.split("-"))) for l in ranges], [int(l) for l in ids]

def fresh(ranges, x):
    return any(lo <= x <= hi for lo, hi in ranges)

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    ranges, ids = read(paths[0] if paths else "2025/day05/input")
    if "--trace" in sys.argv:
        for x in ids:
            print(x, "fresh" if fresh(ranges, x) else "spoiled")
    print(sum(fresh(ranges, x) for x in ids))
