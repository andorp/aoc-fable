#!/usr/bin/env python3
"""2024 Day 21 part 1: the sum of (fewest presses) * (numeric part) over the codes.

    python3 2024/day21/reference/part1.py 2024/day21/example            # 126384
    python3 2024/day21/reference/part1.py 2024/day21/input [robots]     # 157230 with 2 robots on directional keypads

The well-known recursion, memoized: the price of going from one button to another and pressing it, r keypads away from me, is the least over the shortest
paths without a gap (one or two: all of one arrow, then all of the other) of the price of typing that path and A, r - 1 keypads away. O(robots) after the
memo. It assumes that such paths are enough; brute.py assumes nothing and agrees for few robots.
"""
import sys
from functools import lru_cache

DOOR = {c: (x, y) for y, row in enumerate(("789", "456", "123", " 0A")) for x, c in enumerate(row)}
ARROWS = {c: (x, y) for y, row in enumerate((" ^A", "<v>")) for x, c in enumerate(row)}


def paths(pad, a, b):
    (x, y), (u, v) = pad[a], pad[b]
    across, along = (">" if u > x else "<") * abs(u - x), ("v" if v > y else "^") * abs(v - y)
    if (u, y) != pad[" "]:
        yield across + along + "A"
    if (x, v) != pad[" "]:
        yield along + across + "A"


@lru_cache(None)
def price(door, a, b, robots):
    if robots < 0:
        return 1
    return min(typing(p, robots - 1) for p in paths(DOOR if door else ARROWS, a, b))


def typing(word, robots, door=False):
    return sum(price(door, a, b, robots) for a, b in zip("A" + word, word))


def fewest(code, robots):
    return typing(code, robots, True)


def main():
    codes = open(sys.argv[1] if len(sys.argv) > 1 else "2024/day21/input").read().split()
    robots = int(sys.argv[2]) if len(sys.argv) > 2 else 2
    print(sum(fewest(c, robots) * int(c[:-1]) for c in codes))


if __name__ == "__main__":
    main()
