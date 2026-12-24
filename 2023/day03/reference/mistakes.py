#!/usr/bin/env python3
"""2023 Day 3: which plausible mistakes do the example and the input notice?

Each mistake is a wrong rule for "this number is a part number", or a wrong sum. Printed: the sum on each file (right: 4361 and 539637).
The first row is a second reading that shares nothing with part1.py: digit by digit, each digit asked for its eight neighbours.

    python3 2023/day03/reference/mistakes.py [file ...]     # default: the example and the input
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import SYMBOLS, lines_of, numbers, part_numbers  # noqa: E402

ALL = [(dr, dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1) if (dr, dc) != (0, 0)]


def at(lines, r, c):
    return lines[r][c] if 0 <= r < len(lines) and 0 <= c < len(lines[r]) else "."


def by_digits(lines, ways=ALL, symbols=SYMBOLS, places=lambda a, b: range(a, b)):
    return sum(v for r, a, b, v in numbers(lines) if any(at(lines, r + dr, c + dc) in symbols for c in places(a, b) for dr, dc in ways))


def by_hand(lines):
    """no regular expression: walk each row, one state (value so far, near a symbol so far)"""
    total = 0
    for r, line in enumerate(lines):
        value, near = 0, False
        for c, x in enumerate(line + "."):
            if x in "0123456789":
                value, near = 10 * value + int(x), near or any(at(lines, r + dr, c + dc) in SYMBOLS for dr, dc in ALL)
            else:
                total, value, near = total + (value if near else 0), 0, False
    return total


def wrapped(lines):
    """the text as one line: a number at the end of a row goes on in the next"""
    text, width = "".join(lines), max(map(len, lines), default=0)
    if any(len(line) != width for line in lines):
        return -1
    total = 0
    for m in re.finditer("[0-9]+", text):
        if any(at(lines, i // width + dr, i % width + dc) in SYMBOLS for i in range(m.start(), m.end()) for dr, dc in ALL):
            total += int(m[0])
    return total


def per_symbol(lines):
    """for each symbol the numbers around it: a number next to two symbols counts twice"""
    return sum(v for r, line in enumerate(lines) for c, x in enumerate(line) if x in SYMBOLS for q, a, b, v in numbers(lines) if abs(q - r) <= 1 and a - 1 <= c <= b)


RULES = {
    "right (a walk with a state per row)": by_hand,
    "right (each digit asks its neighbours)": by_digits,
    "no diagonals": lambda ls: by_digits(ls, [w for w in ALL if 0 in w]),
    "the same row only": lambda ls: by_digits(ls, [(0, -1), (0, 1)]),
    "the rows above and below only": lambda ls: by_digits(ls, [w for w in ALL if w[0]]),
    "the first digit only": lambda ls: by_digits(ls, places=lambda a, b: [a]),
    "the last digit only": lambda ls: by_digits(ls, places=lambda a, b: [b - 1]),
    "the first and the last digit only": lambda ls: by_digits(ls, places=lambda a, b: [a, b - 1]),
    "each different number once": lambda ls: sum({n[3] for n in part_numbers(ls)}),
    "once per symbol": per_symbol,
    "a number goes on in the next row": wrapped,
    "a number at the end of a row is lost": lambda ls: sum(n[3] for n in part_numbers(ls) if n[2] < len(ls[n[0]])),
    "every number": lambda ls: sum(n[3] for n in numbers(ls)),
}
for way in ALL:
    RULES["no look (%+d, %+d)" % way] = lambda ls, way=way: by_digits(ls, [w for w in ALL if w != way])
for s in "#$%&*+-/=@":
    RULES["%s is no symbol" % s] = lambda ls, s=s: by_digits(ls, symbols=SYMBOLS - {s})

if __name__ == "__main__":
    texts = []
    for name in sys.argv[1:] or ["2023/day03/example", "2023/day03/input"]:
        with open(name, newline="") as f:
            texts.append(lines_of(f.read()))
    for name, rule in RULES.items():
        print("%-42s" % name, *["%9d" % rule(lines) for lines in texts])
