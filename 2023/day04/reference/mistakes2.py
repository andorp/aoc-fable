#!/usr/bin/env python3
"""2023 Day 4, part 2: what plausible misreadings of the rule print.

Each mistake is run on the files given; `*` marks a number that differs from the right one. A mistake without a `*` on the example and the input is one that only a pin or a
case can hold.

    python3 2023/day04/reference/mistakes2.py 2023/day04/example 2023/day04/input 2023/day04/cases/*
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import lines_of, parse  # noqa: E402
from part2 import instances, matches  # noqa: E402


def once(ws):
    """copies win nothing"""
    n = len(ws)
    return n + sum(min(w, n - 1 - i) for i, w in enumerate(ws))


def skip(ws):
    """the first card below is left out"""
    have = [1] * len(ws)
    for i, n in enumerate(ws):
        for j in range(i + 2, min(i + 2 + n, len(ws))):
            have[j] += have[i]
    return sum(have)


def past_the_end(ws):
    """copies past the end count as cards"""
    have = [1] * len(ws) + [0] * max(ws, default=0)
    for i, n in enumerate(ws):
        for j in range(i + 1, i + 1 + n):
            have[j] += have[i]
    return sum(have)


def by_number(cards):
    """'below' by the printed number"""
    at = {int(c[0]): i for i, c in enumerate(cards)}
    have = [1] * len(cards)
    for i, c in enumerate(cards):
        for k in range(1, matches(c) + 1):
            j = at.get(int(c[0]) + k)
            if j is not None:
                have[j] += have[i]
    return sum(have)


COUNTS = {
    "copies win nothing": once,
    "the originals are not counted": lambda ws: sum(instances(ws)) - len(ws),
    "one card too few": lambda ws: sum(instances([max(w - 1, 0) for w in ws])),
    "one card too many": lambda ws: sum(instances([w + 1 if w else 0 for w in ws])),
    "the first card below is left out": skip,
    "copies past the end count": past_the_end,
    "points instead of matches": lambda ws: sum(instances([2 ** (w - 1) if w else 0 for w in ws])),
    "from the last card up": lambda ws: sum(instances(ws[::-1])),
}
MISTAKES = {name: (lambda cards, f=f: f([matches(c) for c in cards])) for name, f in COUNTS.items()}
MISTAKES["a repeated number is several matches"] = lambda cards: sum(instances([sum(n in c[1] for n in c[2]) for c in cards]))
MISTAKES["below by the printed number"] = by_number

if __name__ == "__main__":
    for path in sys.argv[1:]:
        with open(path, newline="") as f:
            cards = [parse(line) for line in lines_of(f.read())]
        if None in cards:
            continue
        right = sum(instances([matches(c) for c in cards]))
        print("%s: %d" % (path, right))
        for name, g in MISTAKES.items():
            v = g(cards)
            print("  %s %-40s %d" % ("*" if v != right else " ", name, v))
