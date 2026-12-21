"""2024 Day 11, part 1: how many stones after blinking 25 times.

Every blink replaces each stone, at the same time and in order, by the first rule that applies:
0 becomes 1; a number with an even number of digits splits into its left and right halves of
digits (leading zeros dropped: 1000 becomes 10 and 0); any other number is multiplied by 2024.

The reference follows the words: it builds the whole row after each blink, as a list, and counts
it at the end. The row grows by about 1.5 per blink, so 25 blinks of our 8 stones are about
200,000 stones: O(total stones) time and memory, under a second. `count` counts instead the
stones one stone becomes after k blinks, memoized by (number, k), which is what the FableScript
program does (O(distinct numbers * blinks)); `main` prints that, and asserts that the literal row
agrees whenever it is affordable (at most 30 blinks).

An optional second argument is the number of blinks (default 25).

Run from the repository root:

    python3 2024/day11/reference/part1.py 2024/day11/example      # 55312
    python3 2024/day11/reference/part1.py 2024/day11/example 6    # 22
    python3 2024/day11/reference/part1.py 2024/day11/input        # our input's answer (183484)
"""
import sys
from functools import lru_cache


def rule(x):
    """The first applicable rule, on the decimal digits, as the puzzle says it."""
    if x == 0:
        return [1]
    s = str(x)
    if len(s) % 2 == 0:
        h = len(s) // 2
        return [int(s[:h]), int(s[h:])]
    return [x * 2024]


def blink(row):
    return [y for x in row for y in rule(x)]


def literal(row, n):
    for _ in range(n):
        row = blink(row)
    return len(row)


@lru_cache(maxsize=None)
def count(x, k):
    """How many stones x becomes after k blinks."""
    if k == 0:
        return 1
    return sum(count(y, k - 1) for y in rule(x))


def stones(path):
    words = open(path).read().split()
    for w in words:
        if not w.isdigit() or (len(w) > 1 and w[0] == '0'):
            raise SystemExit(f"not a number without leading zeros: {w!r}")
    return [int(w) for w in words]


def main():
    row = stones(sys.argv[1] if len(sys.argv) > 1 else "2024/day11/input")
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 25
    fast = sum(count(x, n) for x in row)
    if n <= 30:
        assert literal(row, n) == fast
    print(fast)


if __name__ == "__main__":
    main()
