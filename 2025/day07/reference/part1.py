"""2025 Day 7, part 1: how many times the tachyon beam is split.

The reference computes the puzzle's rules as they are stated, as the least set of
cells a beam reaches, with a worklist (no row-by-row sweep, which is what the
FableScript program does):

  - a beam enters at S;
  - from a cell that is not a splitter it moves down one cell, if there is one;
  - a beam that reaches a splitter stops, and new beams start at the cells
    immediately left and right of it, if they are on the grid.

A cell is reached at most once (the set), so two beams that meet are one beam. The
answer is the number of splitters reached. Each cell is processed at most once, and pushed at most
three times (from above, left and right): O(rows * columns).

Adjacent splitters (^^) are read like any other cell: a beam started next to a
splitter on a splitter reaches it. Neither the example nor the input has any.

Run from the repository root:

    python3 2025/day07/reference/part1.py 2025/day07/example   # 21
    python3 2025/day07/reference/part1.py 2025/day07/input     # 1587 (our input)
"""
import sys


def rows_of(lines):
    rows = [l.rstrip('\r') for l in lines]
    while rows and rows[-1] == '':
        rows.pop()
    return rows


def reach(rows):
    """The places a beam reaches: the least set with every S, closed under the rules."""
    def at(r, c):
        if 0 <= r < len(rows) and 0 <= c < len(rows[r]):
            return rows[r][c]
        return None

    reached = set()
    work = [(r, c) for r, row in enumerate(rows) for c, x in enumerate(row) if x == 'S']
    while work:
        p = work.pop()
        if p in reached or at(*p) is None:
            continue
        reached.add(p)
        r, c = p
        if at(r, c) == '^':
            work += [(r, c - 1), (r, c + 1)]
        else:
            work.append((r + 1, c))
    return reached


def splits(lines):
    rows = rows_of(lines)
    return sum(1 for (r, c) in reach(rows) if rows[r][c] == '^')


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2025/day07/input'
    print(splits(open(path).read().split('\n')))
