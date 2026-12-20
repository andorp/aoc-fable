"""2024 Day 4, part 1: how many times XMAS appears in the word search.

An occurrence is a start position and one of the eight directions, such that the
four letters read from the start, one step per letter in that direction, are X, M,
A, S. Every (position, direction) pair is tried: O(8 * 4 * cells), with a dict of
positions so that a step off the grid reads nothing. Rows may have different
lengths.

    python3 2024/day04/reference/part1.py 2024/day04/example   # 18
    python3 2024/day04/reference/part1.py 2024/day04/input     # 2390
"""
import sys

WAYS = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]


def count(text, word="XMAS"):
    lines = text.split("\n")
    while lines and lines[-1] == "":
        lines.pop()
    at = {(r, c): ch for r, line in enumerate(lines) for c, ch in enumerate(line)}
    n = 0
    for (r, c) in at:
        for dr, dc in WAYS:
            if all(at.get((r + k * dr, c + k * dc)) == word[k] for k in range(len(word))):
                n += 1
    return n


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day04/input"
    print(count(open(path).read()))
