#!/usr/bin/env python3
"""2023 Day 6, part 1: the number of ways to beat the record in each race, multiplied together.

Every hold is tried, as the puzzle tells it: O(sum of the times). Above 100,000 milliseconds the count comes from the quadratic formula instead, with an integer
square root (`by_formula`): hold * (time - hold) > record exactly if |time - 2 hold| <= s, where s is the largest number with s^2 < time^2 - 4 record. sweep.py compares the two.
A text that isn't a line of times and a line of as many distances gives a line that starts with `refused`. Empty lines at the end are not lines.

    python3 2023/day06/reference/part1.py 2023/day06/example    # 288
    python3 2023/day06/reference/part1.py 2023/day06/input      # 512295
"""
import re
import sys
from math import isqrt, prod

ROW = r"%s:((?: +[0-9]+)*)"
REFUSED = "refused: the text is not a line of times and a line of as many distances"


def lines_of(text):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def races_of(text):
    """the pairs (time, record), or None"""
    rows = [re.fullmatch(ROW % name, line) for name, line in zip(("Time", "Distance"), lines_of(text))]
    if len(lines_of(text)) != 2 or None in rows:
        return None
    times, records = ([int(n) for n in row[1].split()] for row in rows)
    return list(zip(times, records)) if len(times) == len(records) else None


def by_hand(time, record):
    return sum(hold * (time - hold) > record for hold in range(time + 1))


def by_formula(time, record):
    square = time * time - 4 * record
    if square <= 0:
        return 0
    s = isqrt(square - 1)
    return s + 1 if (s - time) % 2 == 0 else s


def answer(text):
    races = races_of(text)
    if races is None:
        return REFUSED
    return str(prod((by_hand if t <= 100_000 else by_formula)(t, d) for t, d in races))


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day06/input", newline="") as f:
        print(answer(f.read()))
