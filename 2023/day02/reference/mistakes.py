#!/usr/bin/env python3
"""2023 Day 2, part 1: which plausible mistakes do the example and the input notice?

Each mistake is a wrong test of a game. Printed: the sum of the IDs on the example and on the input (right: 8 and 2317).

    python3 2023/day02/reference/mistakes.py [file ...]     # default: the example and the input
"""
import itertools
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import BAG, lines_of, parse, possible, shown  # noqa: E402

TESTS = {
    "right": possible,
    "the cubes of the whole game together": lambda hands: possible([sum(hands, [])]),
    "fewer than in the bag, not at most as many": lambda hands: possible(hands, {c: n - 1 for c, n in BAG.items()}),
    "each number by itself, a color named twice in a handful not added": lambda hands: all(n <= BAG[c] for hand in hands for n, c in hand),
    "39 cubes of any color": lambda hands: all(sum(shown(hand).values()) <= sum(BAG.values()) for hand in hands),
    "the first handful only": lambda hands: possible(hands[:1]),
    "the last handful only": lambda hands: possible(hands[-1:]),
    "some handful fits": lambda hands: any(possible([hand]) for hand in hands),
}
for numbers in list(itertools.permutations(BAG.values()))[1:]:
    TESTS["the bag with %d red, %d green, %d blue" % numbers] = lambda hands, bag=dict(zip(BAG, numbers)): possible(hands, bag)
for color in BAG:
    TESTS["%s not looked at" % color] = lambda hands, bag={c: n for c, n in BAG.items() if c != color}: possible(hands, bag)

if __name__ == "__main__":
    files = sys.argv[1:] or ["2023/day02/example", "2023/day02/input"]
    texts = []
    for name in files:
        with open(name, newline="") as f:
            texts.append([parse(line) for line in lines_of(f.read())])
    for name, test in TESTS.items():
        print("%-68s" % name, *["%6d" % sum(i for i, hands in games if test(hands)) for games in texts])
