#!/usr/bin/env python3
"""2025 Day 2, part 2: the sum of the IDs in the ranges that are some sequence of digits repeated
at least twice.

The literal rule: write out every ID of every range, and compare it with each of its beginnings
repeated to its length. O(number of IDs x digits): 2,480,889 IDs on our input, about 2 s.

With --parts it goes through the sequences instead, for each number of copies: part 1's walk over the
halves, then over the thirds, and so on. 222222 comes up for 2, 3 and 6 copies, so the IDs are
collected in a set. O(number of invalid IDs x digits). The sweep uses that for ranges too long to
write out, after checking it against the literal rule on the short ones.

    python3 2025/day02/reference/part2.py 2025/day02/example          # 4174379265
    python3 2025/day02/reference/part2.py 2025/day02/input            # 36862281418
    python3 2025/day02/reference/part2.py 2025/day02/input --parts    # 36862281418
    python3 2025/day02/reference/part2.py 2025/day02/example --trace  # range by range, like the puzzle
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import read

def copies(n):
    """how many times a sequence is repeated in n: every possibility, once left out"""
    s = str(n)
    return [len(s) // k for k in range(1, len(s)) if len(s) % k == 0 and s[:k] * (len(s) // k) == s]

def by_ids(lo, hi):
    return [n for n in range(lo, hi + 1) if copies(n)]

def by_parts(lo, hi):
    """for k copies: binary search for the first sequence whose ID is at least lo, then one after the other"""
    out = set()
    for k in range(2, len(str(hi)) + 1):
        repeated = lambda x: int(str(x) * k)
        a, b = 1, lo + 1                     # repeated(b) > lo
        while a < b:
            m = (a + b) // 2
            a, b = (a, m) if repeated(m) >= lo else (m + 1, b)
        while repeated(a) <= hi:
            out.add(repeated(a))
            a += 1
    return sorted(out)

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    find = by_parts if "--parts" in sys.argv else by_ids
    total = 0
    for lo, hi in read(paths[0] if paths else "2025/day02/input"):
        found = find(lo, hi)
        total += sum(found)
        if "--trace" in sys.argv:
            print("%d-%d: %d invalid: %s" % (lo, hi, len(found), " ".join(map(str, found[:8])) + (" ..." if len(found) > 8 else "")))
    print(total)
