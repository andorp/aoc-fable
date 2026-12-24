#!/usr/bin/env python3
"""2023 Day 3, part 2: which plausible mistakes do the example, the input and our cases notice?

Each mistake is a wrong rule for a gear or for its ratio. Printed: the sum on each file (right: 467835 and 82818007).
The first row is a second reading that shares nothing with part2.py: each * walks from its neighbouring digits to the ends of their numbers.

    python3 2023/day03/reference/mistakes2.py [file ...]     # default: the example and the input
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mistakes import ALL, at  # noqa: E402
from part1 import SYMBOLS, lines_of, numbers  # noqa: E402


def digits_at(lines, r, c, ways=ALL):
    return [(r + dr, c + dc) for dr, dc in ways if at(lines, r + dr, c + dc) in "0123456789"]


def whole(lines, r, c):
    """the number that has a digit at (r, c): its place and value"""
    a = c
    while at(lines, r, a - 1) in "0123456789":
        a -= 1
    b = c
    while at(lines, r, b) in "0123456789":
        b += 1
    return (r, a), int(lines[r][a:b])


def stars(lines, signs="*"):
    return [(r, c) for r, line in enumerate(lines) for c, x in enumerate(line) if x in signs]


def around(lines, r, c, ways=ALL):
    return [v for _, v in sorted({whole(lines, *q) for q in digits_at(lines, r, c, ways)})]


def by_walk(lines, ways=ALL, signs="*", good=lambda ns: len(ns) == 2, worth=math.prod):
    return sum(worth(ns) for r, c in stars(lines, signs) for ns in [around(lines, r, c, ways)] if good(ns))


def per_digit(lines):
    """every digit next to a * counts as a number of its own"""
    return sum(math.prod(ns) for r, c in stars(lines) for ns in [[whole(lines, *q)[1] for q in digits_at(lines, r, c)]] if len(ns) == 2)


def by_value(lines):
    """two numbers are the same number if they have the same value"""
    return sum(math.prod(ns) for r, c in stars(lines) for ns in [set(around(lines, r, c))] if len(ns) == 2)


def one_per_row(lines):
    """the row above (and below) gives one number at most, the first one"""
    total = 0
    for r, c in stars(lines):
        left, right = around(lines, r, c, [(0, -1)]), around(lines, r, c, [(0, 1)])
        ns = around(lines, r, c, [w for w in ALL if w[0] < 0])[:1] + left + right + around(lines, r, c, [w for w in ALL if w[0] > 0])[:1]
        total += math.prod(ns) if len(ns) == 2 else 0
    return total


def used_once(lines):
    """a number belongs to one gear only, the first one"""
    used, total = set(), 0
    for r, c in stars(lines):
        ns = {whole(lines, *q) for q in digits_at(lines, r, c)}
        if len(ns) == 2 and not ns & used:
            used |= ns
            total += math.prod(v for _, v in ns)
    return total


RULES = {
    "right (each * walks from its neighbours)": by_walk,
    "at least two, the first two multiplied": lambda ls: by_walk(ls, good=lambda ns: len(ns) >= 2, worth=lambda ns: ns[0] * ns[1]),
    "at least two, all multiplied": lambda ls: by_walk(ls, good=lambda ns: len(ns) >= 2),
    "one or two": lambda ls: by_walk(ls, good=lambda ns: 1 <= len(ns) <= 2),
    "two different values": by_value,
    "two digits, not two numbers": per_digit,
    "one number per row above and below": one_per_row,
    "a number belongs to one gear only": used_once,
    "each different ratio once": lambda ls: sum({math.prod(ns) for r, c in stars(ls) for ns in [around(ls, r, c)] if len(ns) == 2}),
    "added, not multiplied": lambda ls: by_walk(ls, worth=sum),
    "any symbol": lambda ls: by_walk(ls, signs=SYMBOLS),
    "no diagonals": lambda ls: by_walk(ls, [w for w in ALL if 0 in w]),
    "a gear needs a number on each side": lambda ls: sum(math.prod(ns) for r, c in stars(ls) for ns in [around(ls, r, c)]
                                                        if len(ns) == 2 and all(around(ls, r, c, [w for w in ALL if w[1] * s > 0]) for s in (-1, 1))),
}
for way in ALL:
    RULES["no look (%+d, %+d)" % way] = lambda ls, way=way: by_walk(ls, [w for w in ALL if w != way])

if __name__ == "__main__":
    texts = []
    for name in sys.argv[1:] or ["2023/day03/example", "2023/day03/input"]:
        with open(name, newline="") as f:
            texts.append(lines_of(f.read()))
    for name, rule in RULES.items():
        print("%-42s" % name, *["%10d" % rule(lines) for lines in texts])
