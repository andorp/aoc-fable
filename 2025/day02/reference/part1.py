#!/usr/bin/env python3
"""2025 Day 2, part 1: the sum of the IDs in the ranges that are some sequence of digits twice.

The literal rule: write out every ID of every range, and compare its two halves. O(number of
IDs): 2,480,889 on our input, about 0.6 s.

With --halves it goes through the halves instead: the IDs wanted are 11, 22, ..., 99, 1010, ...,
in this order, one for each half 1, 2, 3, ... O(number of invalid IDs). The sweep uses that for
ranges too long to write out.

    python3 2025/day02/reference/part1.py 2025/day02/example          # 1227775554
    python3 2025/day02/reference/part1.py 2025/day02/input            # 19605500130
    python3 2025/day02/reference/part1.py 2025/day02/input --halves   # 19605500130
    python3 2025/day02/reference/part1.py 2025/day02/example --trace  # range by range, like the puzzle
"""
import re, sys

def read(path):
    out = []
    for piece in "".join(line.strip() for line in open(path)).split(","):
        m = re.fullmatch(r"([1-9][0-9]*)-([1-9][0-9]*)", piece)
        if not m:
            sys.exit("not a range: %r" % piece)
        out.append((int(m[1]), int(m[2])))
    return out

def twice(n):
    s = str(n)
    return len(s) % 2 == 0 and s[:len(s) // 2] == s[len(s) // 2:]

def by_ids(lo, hi):
    return [n for n in range(lo, hi + 1) if twice(n)]

def by_halves(lo, hi):
    """binary search for the first half whose double is at least lo, then one half after the other"""
    double = lambda h: int(str(h) * 2)
    a, b = 1, lo + 1                     # double(b) > lo
    while a < b:
        m = (a + b) // 2
        a, b = (a, m) if double(m) >= lo else (m + 1, b)
    out = []
    while double(a) <= hi:
        out.append(double(a))
        a += 1
    return out

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    find = by_halves if "--halves" in sys.argv else by_ids
    total = 0
    for lo, hi in read(paths[0] if paths else "2025/day02/input"):
        found = find(lo, hi)
        total += sum(found)
        if "--trace" in sys.argv:
            print("%d-%d: %d invalid: %s" % (lo, hi, len(found), " ".join(map(str, found[:8])) + (" ..." if len(found) > 8 else "")))
    print(total)
