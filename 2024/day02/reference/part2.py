"""2024 Day 2 part 2 (Red-Nosed Reports): how many reports are safe with the Problem Dampener.

A report counts as safe when it is safe by part 1's rules, or when removing a single level makes it
safe. Part 1's rules: (1) the levels are all increasing or all decreasing, and (2) any two adjacent
levels differ by at least one and at most three.

Technique: the sentence read literally, by brute force, on purpose different from the FableScript
solution (which finds the first bad step in each direction and tries only its two levels): every
report with one level removed is tested with part 1's three passes. O(n^2) per report of n levels,
fine for the input's reports of at most 8 levels (30 ms); an unsafe report of 20,000 levels
takes about a minute here (cases/long-out-last: 67 s), where the FableScript solution is linear.

Run from the repository root:

    python3 2024/day02/reference/part2.py 2024/day02/example   # 4
    python3 2024/day02/reference/part2.py 2024/day02/input     # 364

A report of one level is safe (part 1), and so is one of two levels (removing either leaves one).
The reading is part 1's: "refused: not a list of reports" when a line isn't numbers in digits
separated by single spaces; blank lines at the end are ignored; an empty input has 0 safe reports.
"""
import re
import sys


def safe(levels):
    pairs = list(zip(levels, levels[1:]))
    increasing = all(a < b for a, b in pairs)
    decreasing = all(a > b for a, b in pairs)
    gentle = all(1 <= abs(a - b) <= 3 for a, b in pairs)
    return (increasing or decreasing) and gentle


def dampened(levels):
    return safe(levels) or any(safe(levels[:i] + levels[i + 1:]) for i in range(len(levels)))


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
    print(sum(1 for r in reports if dampened(r)))


main()
