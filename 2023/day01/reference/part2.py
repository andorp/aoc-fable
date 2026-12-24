#!/usr/bin/env python3
"""2023 Day 1, part 2: the calibration values, where one ... nine also count as digits.

Two ways, which must agree:
  - at every index of the line, does one of the nineteen spellings start there? O(line * spellings);
  - `str.find` and `str.rfind` of every spelling in the line: the smallest and the largest index win.
Spelled digits may share letters: "twone" is 21. A search for non-overlapping matches (`re.findall`) reads 22, and gives 57325 on our input.
Refusals as in part1.py.

    python3 2023/day01/reference/part2.py 2023/day01/cases/example2    # 281
    python3 2023/day01/reference/part2.py 2023/day01/input             # 57345
"""
import sys

WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]
VALUE = {**{str(d): d for d in range(10)}, **{w: d for d, w in enumerate(WORDS, 1)}}


def by_index(line):
    found = [d for i in range(len(line)) for s, d in VALUE.items() if line.startswith(s, i)]
    return 10 * found[0] + found[-1] if found else None


def by_spelling(line):
    first = [(line.find(s), d) for s, d in VALUE.items() if s in line]
    last = [(line.rfind(s), d) for s, d in VALUE.items() if s in line]
    return 10 * min(first)[1] + max(last)[1] if first else None


def answer(text):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    total = 0
    for at, line in enumerate(lines, 1):
        value = by_index(line)
        assert value == by_spelling(line), line
        if value is None:
            return 'refused: line %d has no digit: "%s"' % (at, line)
        total += value
    return str(total)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day01/input", newline="") as f:
        print(answer(f.read()))
