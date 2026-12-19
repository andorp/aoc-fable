"""2024 Day 2 part 1 (Red-Nosed Reports): how many reports are safe.

Each line is a report, a list of levels (numbers) separated by single spaces. A report is safe when
(1) the levels are all increasing or all decreasing, and (2) any two adjacent levels differ by at
least one and at most three.

Technique: the two rules read literally, on purpose different from the FableScript solution (which
fixes the direction at the first pair and tests one combined condition per step): "all increasing"
and "all decreasing" are two separate passes over the adjacent pairs, and the differences a third.
O(levels), three passes per report.

Run from the repository root:

    python3 2024/day02/reference/part1.py 2024/day02/example   # 2
    python3 2024/day02/reference/part1.py 2024/day02/input     # 299

A report of one level is safe (both rules hold, there is no pair to break them). Prints
"refused: not a list of reports" when a line isn't numbers in digits separated by single spaces
(a blank line inside the input included), as the FableScript solution does. A number may have
leading zeros ("007" is 7). Blank lines at the end are ignored; an empty input has 0 safe reports.
"""
import re
import sys


def safe(levels):
    pairs = list(zip(levels, levels[1:]))
    increasing = all(a < b for a, b in pairs)
    decreasing = all(a > b for a, b in pairs)
    gentle = all(1 <= abs(a - b) <= 3 for a, b in pairs)
    return (increasing or decreasing) and gentle


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day02/input"
    with open(path) as f:
        lines = [line.rstrip("\n").rstrip("\r") for line in f]
    while lines and lines[-1] == "":
        lines.pop()
    reports = []
    for line in lines:
        if not re.fullmatch(r"[0-9]+( [0-9]+)*", line):
            print("refused: not a list of reports")
            return
        reports.append([int(w) for w in line.split(" ")])
    print(sum(1 for r in reports if safe(r)))


main()
