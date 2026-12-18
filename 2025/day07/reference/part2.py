"""2025 Day 7, part 2: how many timelines a single tachyon particle ends up on.

A timeline is a complete journey of the particle from S: it falls through empty space, and at
each splitter it goes either left or right (time splits). A journey is complete when the particle
leaves the diagram: below the last row, or beside a splitter at an edge. Timelines are different
when their choices are; two that end at the same place are still two.

The number of journeys from a place depends only on the place, so it is counted once per place,
from the bottom row up (dynamic programming, a count of paths in a DAG):

  - a free place (. or S): the count of the place below, or 1 if there is none;
  - a splitter: the count of each side, with 1 for a side off the diagram.

O(rows * columns) additions of numbers of up to ~43 bits. Two splitters side by side would let a
particle go back and forth forever (infinitely many journeys); then it prints `None` and the
FableScript program refuses. `count_brute` follows every journey one by one, exponential, for
small diagrams only (the sweep uses it as a second oracle).

Run from the repository root:

    python3 2025/day07/reference/part2.py 2025/day07/example   # 40
    python3 2025/day07/reference/part2.py 2025/day07/input     # 5748679033029 (our input)
"""
import sys
from functools import lru_cache


def rows_of(text):
    rows = [l.rstrip('\r') for l in text.split('\n')]
    while rows and rows[-1] == '':
        rows.pop()
    return rows


def cell(rows, r, c):
    if 0 <= r < len(rows) and 0 <= c < len(rows[r]):
        return rows[r][c]
    return None


def start(rows):
    return [(r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == 'S']


def count(rows):
    """Journeys from the S, or None if there is not exactly one S or two splitters are side by side."""
    s = start(rows)
    if len(s) != 1:
        return None
    for r, row in enumerate(rows):
        for c, x in enumerate(row):
            if x == '^' and '^' in (cell(rows, r, c - 1), cell(rows, r, c + 1)):
                return None
    below = []
    for r in range(len(rows) - 1, -1, -1):
        row = rows[r]
        here = [0] * len(row)
        for c, x in enumerate(row):
            if x != '^':
                here[c] = below[c] if c < len(below) else 1
        for c, x in enumerate(row):
            if x == '^':
                here[c] = (here[c - 1] if c > 0 else 1) + (here[c + 1] if c + 1 < len(row) else 1)
        if r == s[0][0]:
            return here[s[0][1]]
        below = here
    return None


def count_brute(rows, limit=10 ** 6):
    """Every journey followed one by one (for small diagrams). None if more than `limit` steps."""
    s = start(rows)
    if len(s) != 1:
        return None
    steps = 0
    stack = [s[0]]
    total = 0
    while stack:
        r, c = stack.pop()
        steps += 1
        if steps > limit:
            return None
        x = cell(rows, r, c)
        if x is None:
            total += 1
        elif x == '^':
            stack.append((r, c - 1) if c > 0 else (-1, -1))
            stack.append((r, c + 1))
        else:
            stack.append((r + 1, c))
    return total


if __name__ == "__main__":
    text = open(sys.argv[1] if len(sys.argv) > 1 else "2025/day07/input").read()
    print(count(rows_of(text)))
