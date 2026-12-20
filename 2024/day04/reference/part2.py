"""2024 Day 4, part 2: how many times an X-MAS appears in the word search.

An X-MAS is two MAS in the shape of an X: the two diagonals through a centre each read
MAS, forwards or backwards. Every position is tried as the centre: O(cells), with a dict
of positions so that a step off the grid reads nothing. Rows may have different lengths.

    python3 2024/day04/reference/part2.py 2024/day04/example   # 9
    python3 2024/day04/reference/part2.py 2024/day04/input     # 1809
"""
import sys


def count(text):
    lines = text.split("\n")
    while lines and lines[-1] == "":
        lines.pop()
    at = {(r, c): ch for r, line in enumerate(lines) for c, ch in enumerate(line)}

    def word(cells):
        return "".join(at.get(p, "") for p in cells)

    n = 0
    for (r, c) in at:
        d1 = word([(r - 1, c - 1), (r, c), (r + 1, c + 1)])
        d2 = word([(r - 1, c + 1), (r, c), (r + 1, c - 1)])
        if d1 in ("MAS", "SAM") and d2 in ("MAS", "SAM"):
            n += 1
    return n


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day04/input"
    print(count(open(path).read()))
