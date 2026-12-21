"""2024 Day 10, part 1: the sum of the scores of all trailheads.

A hiking trail starts at height 0, ends at height 9, and goes up by exactly 1 at each
step, up, down, left or right. A trailhead's score is the number of 9s it reaches. The
reference follows the puzzle's words: from every 0, in reading order, a depth-first
search over the cells it can climb to (a set, so a cell is visited once per
trailhead), and the 9s among them are counted. O(trailheads * cells) in the worst
case, O(sum of the reached sets) in practice (5,797 cells over 317 trailheads on our
input). The FableScript program goes the other way: the set of 9s reachable from
every cell, from the top down.

A `.` is an impassable tile (the puzzle's small examples use it); any other character
that is not a digit is an error. Ragged rows are read as they are.

Run from the repository root:

    python3 2024/day10/reference/part1.py 2024/day10/example   # 36
    python3 2024/day10/reference/part1.py 2024/day10/input     # 760 (our input)
"""
import sys


def rows_of(text):
    rows = text.split('\n')
    while rows and rows[-1] == '':
        rows.pop()
    for row in rows:
        for ch in row:
            if ch != '.' and not ch.isdigit():
                raise ValueError("not a height: %r" % ch)
    return rows


def height(rows, r, c):
    if 0 <= r < len(rows) and 0 <= c < len(rows[r]) and rows[r][c] != '.':
        return int(rows[r][c])
    return None


def score(rows, r0, c0):
    """The 9s reachable from (r0, c0) by steps that go up by exactly 1."""
    seen = {(r0, c0)}
    stack = [(r0, c0)]
    while stack:
        r, c = stack.pop()
        h = height(rows, r, c)
        for q in ((r - 1, c), (r, c + 1), (r + 1, c), (r, c - 1)):
            if q not in seen and height(rows, *q) == h + 1:
                seen.add(q)
                stack.append(q)
    return sum(1 for (r, c) in seen if height(rows, r, c) == 9)


def scores(rows):
    return [score(rows, r, c) for r in range(len(rows)) for c in range(len(rows[r])) if height(rows, r, c) == 0]


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day10/input"
    print(sum(scores(rows_of(open(path).read()))))


if __name__ == "__main__":
    main()
