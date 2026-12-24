#!/usr/bin/env python3
"""2023 Day 2, part 2: for each game the fewest cubes of each color that make it possible, multiplied; the sum over the games.

The fewest is the largest number of that color in one handful, 0 if the color was never shown. Reading as in part1.py. O(size of the text).
`by_search` finds the same set without that idea, for small games: the bags are tried in the order of their number of cubes, and the first that makes
the game possible by part 1's rule wins (nothing smaller in one color works, or it would have come before).

    python3 2023/day02/reference/part2.py 2023/day02/example    # 2286
    python3 2023/day02/reference/part2.py 2023/day02/input      # 74804
"""
import itertools
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import BAG, lines_of, parse, possible, shown  # noqa: E402


def fewest(hands):
    return [max(shown(hand)[color] for hand in hands) for color in BAG]


def by_search(hands, limit=20):
    for numbers in sorted(itertools.product(range(limit), repeat=3), key=sum):
        if possible(hands, dict(zip(BAG, numbers))):
            return list(numbers)
    return None


def answer(text):
    total = 0
    for at, line in enumerate(lines_of(text), 1):
        game = parse(line)
        if game is None:
            return 'refused: line %d is not a game: "%s"' % (at, line)
        total += math.prod(fewest(game[1]))
    return str(total)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day02/input", newline="") as f:
        print(answer(f.read()))
