#!/usr/bin/env python3
"""2023 Day 4, part 1: the points of a pile of scratchcards.

Each line is matched as a whole by a regular expression. The matches of a card are the intersection of two sets of numbers, and n matches are worth 2^(n - 1)
points, 0 without a match. O(size of the text). A number that a card lists twice is one number. The first line that is no card is named: then a line that starts
with `refused` is printed. Empty lines at the end of the text are not lines.

    python3 2023/day04/reference/part1.py 2023/day04/example    # 13
    python3 2023/day04/reference/part1.py 2023/day04/input      # 22897
"""
import re
import sys

CARD = re.compile(r"Card +([0-9]+):((?: +[0-9]+)*) \|((?: +[0-9]+)*)")


def lines_of(text):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def parse(line):
    """(ID, winning numbers, numbers you have), or None"""
    m = CARD.fullmatch(line)
    return m and (int(m[1]), [int(n) for n in m[2].split()], [int(n) for n in m[3].split()])


def points(winning, have):
    n = len(set(winning) & set(have))
    return 2 ** (n - 1) if n else 0


def answer(text):
    total = 0
    for at, line in enumerate(lines_of(text), 1):
        card = parse(line)
        if card is None:
            return 'refused: line %d is not a card: "%s"' % (at, line)
        total += points(*card[1:])
    return str(total)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day04/input", newline="") as f:
        print(answer(f.read()))
