#!/usr/bin/env python3
"""2025 Day 4, part 2: how many rolls can be removed, if the accessible ones are removed again and again.

The literal process, in the puzzle's rounds: find every roll with fewer than four rolls around it (part 1's
rule), remove them all, and start again until there is none. O(8 n) for each round: 83 rounds and 12,086
rolls on our input, about 0.6 s. It shares nothing with the worklist in part2.fab but the rule.

    python3 2025/day04/reference/part2.py 2025/day04/example           # 43
    python3 2025/day04/reference/part2.py 2025/day04/input             # 9206
    python3 2025/day04/reference/part2.py 2025/day04/example --trace   # the puzzle's diagrams, round by round
    python3 2025/day04/reference/part2.py 2025/day04/example --rounds  # the round in which each roll goes
"""
import os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import read, accessible

def without(rows, gone):
    return ["".join("." if (r, c) in gone else x for c, x in enumerate(row)) for r, row in enumerate(rows)]

def rounds(rows):
    """the rolls that go, as one set for each round"""
    out = []
    while True:
        free = accessible(rows)
        if not free:
            return out
        out.append(free)
        rows = without(rows, free)

def one_at_a_time(rows, rng):
    """remove one accessible roll after the other, in a random order (for small diagrams)"""
    n = 0
    while True:
        free = sorted(accessible(rows))
        if not free:
            return n
        rows = without(rows, {rng.choice(free)})
        n += 1

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    rows = read(paths[0] if paths else "2025/day04/input")
    done = rounds(rows)
    if "--trace" in sys.argv:
        now = rows
        for free in done:
            print("Remove %d:" % len(free))
            print("\n".join("".join("x" if (r, c) in free else x for c, x in enumerate(row)) for r, row in enumerate(now)) + "\n")
            now = without(now, free)
    if "--rounds" in sys.argv:
        when = {p: k for k, free in enumerate(done) for p in free}
        for r, row in enumerate(rows):
            print(" ".join("%2s" % when.get((r, c), x) for c, x in enumerate(row)))
    print(sum(map(len, done)))
