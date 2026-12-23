#!/usr/bin/env python3
"""2024 Day 21 part 2: part 1's sum with 25 robots at directional keypads.

    python3 2024/day21/reference/part2.py 2024/day21/example            # 154115708116294
    python3 2024/day21/reference/part2.py 2024/day21/input [robots]     # 195969155897936 with 25 robots
    python3 2024/day21/reference/part2.py 2024/day21/input [robots] --rules

Another technique than part1.py, as a second opinion where brute.py can't go (its states grow by a factor of 5 per robot). One fixed route per pair of
buttons (all `<` first, then `v` and `^`, then `>`, or the other way round if that meets the gap), and a count of neighbouring pairs in place of the sequence:
each robot replaces every pair by the pairs of its route. O(robots * 25 pairs). No minimum is taken anywhere, so the fixed order is an assumption; sweep.py
compares it with part1.py, which takes the minimum.

`--rules` prints what other fixed rules give, and what doubles would make of the sum.
"""
import sys
from collections import Counter

DOOR = {c: (x, y) for y, row in enumerate(("789", "456", "123", " 0A")) for x, c in enumerate(row)}
ARROWS = {c: (x, y) for y, row in enumerate((" ^A", "<v>")) for x, c in enumerate(row)}


def route(pad, a, b, rule="left first"):
    (x, y), (u, v) = pad[a], pad[b]
    across, along = (">" if u > x else "<") * abs(u - x), ("v" if v > y else "^") * abs(v - y)
    first = {"left first": u < x, "across first": True, "along first": False}[rule]
    if (u, y) == pad[" "]:
        first = False
    if (x, v) == pad[" "]:
        first = True
    return (across + along if first else along + across) + "A"


def fewest(code, robots, rule="left first"):
    pairs = Counter(zip("A" + code, code))
    for pad in [DOOR] + [ARROWS] * robots:
        after = Counter()
        for (a, b), n in pairs.items():
            r = route(pad, a, b, rule)
            for p in zip("A" + r, r):
                after[p] += n
        pairs = after
    return sum(pairs.values())


def main():
    a = [x for x in sys.argv[1:] if x != "--rules"]
    codes = open(a[0] if a else "2024/day21/input").read().split()
    robots = int(a[1]) if len(a) > 1 else 25
    print(sum(fewest(c, robots) * int(c[:-1]) for c in codes))
    if "--rules" in sys.argv:
        for rule in ("across first", "along first"):
            print("%s: %d" % (rule, sum(fewest(c, robots, rule) * int(c[:-1]) for c in codes)))
        print("in doubles: %d" % sum(float(fewest(c, robots)) * int(c[:-1]) for c in codes))
        print("lengths: %s" % [fewest(c, robots) for c in codes])


if __name__ == "__main__":
    main()
