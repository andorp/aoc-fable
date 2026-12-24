#!/usr/bin/env python3
"""2023 Day 3, part 1: the sum of the numbers of a schematic that are next to a symbol, diagonals included.

The symbols come first: every place around a symbol is put in a set. Then a regular expression finds the numbers of each line, and a number counts
if one of its places is in the set. O(size of the text). (The FableScript program goes the other way: it asks each digit for its neighbours.)
A symbol is any visible ASCII character that is no letter, no digit and no period. The first line with another character is named: then a line that
starts with `refused` is printed. Lines may have different lengths, and an empty line is a line without places.

    python3 2023/day03/reference/part1.py 2023/day03/example    # 4361
    python3 2023/day03/reference/part1.py 2023/day03/input      # 539637
"""
import re
import string
import sys

SYMBOLS = set(string.punctuation) - {"."}
LINE = re.compile("[0-9.%s]*" % re.escape("".join(sorted(SYMBOLS))))


def lines_of(text):
    lines = text.split("\n")
    if lines[-1] == "":
        lines.pop()
    return [l[:-1] if l.endswith("\r") else l for l in lines]


def numbers(lines):
    """(row, first column, column after the last, value) of every number"""
    return [(r, m.start(), m.end(), int(m[0])) for r, line in enumerate(lines) for m in re.finditer("[0-9]+", line)]


def part_numbers(lines):
    near = {(r + dr, c + dc) for r, line in enumerate(lines) for c, x in enumerate(line) if x in SYMBOLS for dr in (-1, 0, 1) for dc in (-1, 0, 1)}
    return [n for n in numbers(lines) if any((n[0], c) in near for c in range(n[1], n[2]))]


def answer(text):
    lines = lines_of(text)
    for at, line in enumerate(lines, 1):
        if not LINE.fullmatch(line):
            return 'refused: line %d is no line of a schematic: "%s"' % (at, line)
    return str(sum(n[3] for n in part_numbers(lines)))


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day03/input", newline="") as f:
        print(answer(f.read()))
