#!/usr/bin/env python3
"""2023 Day 2: which plausible mistakes do the example and the input notice?

Part 1: each mistake is a wrong test of a game. Printed: the sum of the IDs on the example and on the input (right: 8 and 2317).
Part 2: each mistake is a wrong power of a game. Printed: the sum of the powers (right: 2286 and 74804).

    python3 2023/day02/reference/mistakes.py [file ...]     # default: the example and the input
"""
import itertools
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import BAG, lines_of, parse, possible, shown  # noqa: E402
from part2 import fewest  # noqa: E402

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


def each(color_numbers):
    """the power from a rule for one color: the list of its numbers per handful -> a number"""
    return lambda hands: math.prod(color_numbers([shown(hand)[c] for hand in hands]) for c in BAG)


POWERS = {
    "right": lambda hands: math.prod(fewest(hands)),
    "each number by itself, a color named twice in a handful not added": lambda hands: math.prod(max([n for hand in hands for n, d in hand if d == c] or [0]) for c in BAG),
    "a color that was never shown counts as 1": each(lambda ns: max(ns) or 1),
    "added, not multiplied": lambda hands: sum(fewest(hands)),
    "the cubes of the whole game together": each(sum),
    "the smallest number shown of each color": each(lambda ns: min([n for n in ns if n] or [0])),
    "the first handful only": each(lambda ns: ns[0]),
    "the last handful only": each(lambda ns: ns[-1]),
    "the handful with the most cubes": lambda hands: math.prod(shown(max(hands, key=lambda h: sum(n for n, _ in h)))[c] for c in BAG),
    "one more of each color": each(lambda ns: max(ns) + 1),
    "the possible games of part 1 only": lambda hands: math.prod(fewest(hands)) if possible(hands) else 0,
}

if __name__ == "__main__":
    files = sys.argv[1:] or ["2023/day02/example", "2023/day02/input"]
    texts = []
    for name in files:
        with open(name, newline="") as f:
            texts.append([parse(line) for line in lines_of(f.read())])
    print("Part 1")
    for name, test in TESTS.items():
        print("%-68s" % name, *["%8d" % sum(i for i, hands in games if test(hands)) for games in texts])
    print("Part 2")
    for name, value in POWERS.items():
        print("%-68s" % name, *["%8d" % sum(value(hands) for _, hands in games) for games in texts])
