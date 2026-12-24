#!/usr/bin/env python3
"""2023 Day 6, part 2: the number of ways to beat the record in the one race that is left when the spaces on each line are ignored.

The formula of part1.py with an integer square root (`by_formula`), O(1) operations on long integers. With `--by-hand` every hold is tried as well, O(time):
a few seconds on the input. The columns mean nothing here, so the two lines may have different numbers of pieces, and spaces may stand anywhere behind the colon.
A text that isn't two such lines gives a line that starts with `refused`, and so does a line without any digit.

    python3 2023/day06/reference/part2.py 2023/day06/example             # 71503
    python3 2023/day06/reference/part2.py 2023/day06/input --by-hand   # 36530883, twice
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import part1  # noqa: E402

REFUSED = "refused: the text is not a line of times and a line of distances"
NO_NUMBER = "refused: a line has no number"


def race_of(text):
    """(time, record), or the refusal"""
    lines = part1.lines_of(text)
    rows = [re.fullmatch(name + ":([ 0-9]*)", line) for name, line in zip(("Time", "Distance"), lines)]
    if len(lines) != 2 or None in rows:
        return REFUSED
    digits = [row[1].replace(" ", "") for row in rows]
    return NO_NUMBER if "" in digits else (int(digits[0]), int(digits[1]))


def answer(text):
    race = race_of(text)
    return race if isinstance(race, str) else str(part1.by_formula(*race))


if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if a != "--by-hand"]
    with open(paths[0] if paths else "2023/day06/input", newline="") as f:
        text = f.read()
    print(answer(text))
    if "--by-hand" in sys.argv:
        print("by hand:", part1.by_hand(*race_of(text)))
