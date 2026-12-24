#!/usr/bin/env python3
"""2023 Day 2, part 1: the sum of the IDs of the games that were possible with 12 red, 13 green and 14 blue cubes.

Each line is matched as a whole by a regular expression, then the cubes of each color are added up per handful. O(size of the text).
The first line that is no game is named: then a line that starts with `refused` is printed. Empty lines at the end of the text are not lines.

    python3 2023/day02/reference/part1.py 2023/day02/example    # 8
    python3 2023/day02/reference/part1.py 2023/day02/input      # 2317
"""
import re
import sys
from collections import Counter

BAG = {"red": 12, "green": 13, "blue": 14}
CUBES = "[0-9]+ (?:red|green|blue)"
HAND = "%s(?:, %s)*" % (CUBES, CUBES)
GAME = re.compile("Game ([0-9]+): (%s(?:; %s)*)" % (HAND, HAND))


def lines_of(text):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def parse(line):
    """(ID, handfuls), a handful being a list of (number, color), or None"""
    m = GAME.fullmatch(line)
    if not m:
        return None
    return int(m[1]), [[(int(n), c) for n, c in re.findall("([0-9]+) ([a-z]+)", hand)] for hand in m[2].split("; ")]


def shown(hand):
    total = Counter()
    for n, color in hand:
        total[color] += n
    return total


def possible(hands, bag=BAG):
    return all(shown(hand)[color] <= bag[color] for hand in hands for color in bag)


def answer(text):
    total = 0
    for at, line in enumerate(lines_of(text), 1):
        game = parse(line)
        if game is None:
            return 'refused: line %d is not a game: "%s"' % (at, line)
        if possible(game[1]):
            total += game[0]
    return str(total)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day02/input", newline="") as f:
        print(answer(f.read()))
