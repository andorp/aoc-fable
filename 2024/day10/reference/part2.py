"""2024 Day 10, part 2: the sum of the ratings of all trailheads.

A trailhead's rating is the number of distinct hiking trails that begin there: paths
that start at height 0, end at height 9, and go up by exactly 1 at each step, up,
down, left or right. The reference follows the puzzle's words: from every 0, in
reading order, it walks every trail with a depth-first search, without memo, and
counts the ends. A trail has exactly ten positions and at most three ways on from
each, so a trailhead has at most 4 * 3**8 = 26,244 trails: O(trailheads * 3**8) at
worst (0.1 s on our input). `--dp` counts them the other way, from the 9s down (the
number of trails from a cell is the sum over its neighbours one higher), O(cells),
which is what the FableScript program does; `main` asserts that the two agree.

A `.` is an impassable tile (the puzzle's small examples use it); any other character
that is not a digit is an error. Ragged rows are read as they are.

Run from the repository root:

    python3 2024/day10/reference/part2.py 2024/day10/example   # 81
    python3 2024/day10/reference/part2.py 2024/day10/input     # our input's answer
"""
import sys

sys.path.insert(0, __file__.rsplit('/', 1)[0])
from part1 import rows_of, height  # noqa: E402

STEPS = ((-1, 0), (0, 1), (1, 0), (0, -1))


def rating(rows, r, c):
    """The trails from (r, c), walked one by one."""
    h = height(rows, r, c)
    if h == 9:
        return 1
    return sum(rating(rows, r + dr, c + dc) for dr, dc in STEPS if height(rows, r + dr, c + dc) == h + 1)


def ratings(rows):
    return [rating(rows, r, c) for r in range(len(rows)) for c in range(len(rows[r])) if height(rows, r, c) == 0]


def ratings_dp(rows):
    """The number of trails up to a 9 from every cell, from height 9 down."""
    n = {}
    for lv in range(9, -1, -1):
        for r in range(len(rows)):
            for c in range(len(rows[r])):
                if height(rows, r, c) == lv:
                    n[r, c] = 1 if lv == 9 else sum(n.get((r + dr, c + dc), 0) for dr, dc in STEPS
                                                     if height(rows, r + dr, c + dc) == lv + 1)
    return [n[r, c] for r in range(len(rows)) for c in range(len(rows[r])) if height(rows, r, c) == 0]


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day10/input"
    rows = rows_of(open(path).read())
    rs = ratings(rows)
    assert rs == ratings_dp(rows), "the walk and the dynamic program disagree"
    print(sum(rs))


if __name__ == "__main__":
    main()
