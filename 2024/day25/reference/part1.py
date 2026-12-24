#!/usr/bin/env python3
"""2024 Day 25, part 1: how many pairs of a lock and a key fit together without overlapping in any column.

Brute force, twice, by the two descriptions that the puzzle gives: no place is `#` in both schematics (compared as text, no heights), and in no column
is the sum of the two heights more than the space of five. They must agree. O(locks * keys * places). A schematic that is listed twice is two locks, or
two keys. The reader insists on the puzzle's format, and prints a line that starts with `refused` for anything else.

    python3 2024/day25/reference/part1.py 2024/day25/example    # 3
    python3 2024/day25/reference/part1.py 2024/day25/input      # 2950
"""
import sys


def read(text):
    """the locks and the keys, each as seven lines of text, or None if the text is anything else"""
    lines = text.replace("\r\n", "\n").split("\n")
    while lines and lines[-1] == "":
        lines.pop()
    if not lines:  # an empty text: no locks and no keys
        return [], []
    locks, keys = [], []
    for block in "\n".join(lines).split("\n\n"):
        rows = block.split("\n")
        if len(rows) != 7 or any(len(r) != 5 or set(r) - {"#", "."} for r in rows):
            return None
        for column in zip(*rows):
            if "#." in "".join(column).strip(".") or column[0] == column[6]:
                return None
        if rows[0] == "#####" and rows[6] == ".....":
            locks.append(rows)
        elif rows[0] == "....." and rows[6] == "#####":
            keys.append(rows)
        else:
            return None
    return locks, keys


def overlap(lock, key):
    return any(a == b == "#" for r, s in zip(lock, key) for a, b in zip(r, s))


def heights(rows):
    return [sum(c == "#" for c in column) - 1 for column in zip(*rows)]


def count(locks, keys):
    by_places = sum(not overlap(l, k) for l in locks for k in keys)
    hl, hk = [heights(l) for l in locks], [heights(k) for k in keys]
    assert by_places == sum(all(a + b <= 5 for a, b in zip(l, k)) for l in hl for k in hk)
    return by_places


def answer(text):
    r = read(text)
    return "refused" if r is None else str(count(*r))


if __name__ == "__main__":
    print(answer(open(sys.argv[1] if len(sys.argv) > 1 else "2024/day25/input").read()))
