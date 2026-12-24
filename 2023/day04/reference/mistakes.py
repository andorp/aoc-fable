#!/usr/bin/env python3
"""2023 Day 4: which plausible mistakes do the example and the input notice?

Each mistake is a wrong value of a card. Printed: the sum on the example and on the input (right: 13 and 22897).

    python3 2023/day04/reference/mistakes.py [file ...]     # default: the example and the input
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import lines_of, parse, points  # noqa: E402


def matches(w, h):
    return len(set(w) & set(h))


MISTAKES = {
    "right": lambda i, w, h: points(w, h),
    "the two lists exchanged": lambda i, w, h: points(h, w),
    "a number that you have twice counts twice": lambda i, w, h: 2 ** (n - 1) if (n := sum(x in w for x in h)) else 0,
    "a number that wins twice counts twice": lambda i, w, h: 2 ** (n - 1) if (n := sum(x in h for x in w)) else 0,
    "every pair of equal numbers counts": lambda i, w, h: 2 ** (n - 1) if (n := sum(x == y for x in w for y in h)) else 0,
    "a card without a match is worth 1": lambda i, w, h: 2 ** (n - 1) if (n := matches(w, h)) else 1,
    "a card without a match is worth 1/2": lambda i, w, h: 2 ** (matches(w, h) - 1),
    "the first match is worth 2": lambda i, w, h: 2 ** n if (n := matches(w, h)) else 0,
    "a point per match": lambda i, w, h: matches(w, h),
    "2 points for every match after the first": lambda i, w, h: max(2 * matches(w, h) - 1, 0),
    "each match is worth one more than the one before": lambda i, w, h: matches(w, h) * (matches(w, h) + 1) // 2,
    "8 points at most": lambda i, w, h: min(points(w, h), 8),
    "the first five winning numbers only": lambda i, w, h: points(w[:5], h),
    "the first eight numbers that you have only": lambda i, w, h: points(w, h[:8]),
    "the last number that you have is lost": lambda i, w, h: points(w, h[:-1]),
    "the first number that you have is lost": lambda i, w, h: points(w, h[1:]),
    "the last winning number is lost": lambda i, w, h: points(w[:-1], h),
    "the first winning number is lost": lambda i, w, h: points(w[1:], h),
    "one-digit numbers are lost": lambda i, w, h: points([x for x in w if x > 9], h),
    "a winning number that is part of the text of a number you have": lambda i, w, h: points(w, [x for x in w if any(str(x) in str(y) for y in h)]),
    "the card's ID is a winning number": lambda i, w, h: points([i] + w, h),
}

if __name__ == "__main__":
    texts = []
    for name in sys.argv[1:] or ["2023/day04/example", "2023/day04/input"]:
        with open(name, newline="") as f:
            texts.append([parse(line) for line in lines_of(f.read())])
    for name, value in MISTAKES.items():
        print("%-64s" % name, *["%10g" % sum(value(*card) for card in cards) for cards in texts])
