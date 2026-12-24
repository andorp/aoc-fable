#!/usr/bin/env python3
"""2023 Day 1, part 1: the sum of the calibration values, each made of the first and the last digit of a line.

Every line is read by a regular expression for a digit 0-9 (`\\d` and `str.isdigit` also accept the digits of other scripts). O(size of the text).
A line without a digit has no value: then a line that starts with `refused` is printed. Empty lines at the end of the text are not lines.

    python3 2023/day01/reference/part1.py 2023/day01/example    # 142
    python3 2023/day01/reference/part1.py 2023/day01/input      # 57346
"""
import re
import sys


def answer(text):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    total = 0
    for at, line in enumerate(lines, 1):
        digits = re.findall("[0-9]", line)
        if not digits:
            return 'refused: line %d has no digit: "%s"' % (at, line)
        total += int(digits[0] + digits[-1])
    return str(total)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day01/input", newline="") as f:
        print(answer(f.read()))
