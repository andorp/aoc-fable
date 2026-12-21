"""2024 Day 11, part 2: how many stones after blinking 75 times.

The same rules as part 1 (`part1.py`, imported): only the number of blinks changes. The literal row
would have about 2 * 10^14 stones for our input, so only the memoized count runs: how many stones
the number x becomes after k blinks, memoized by (x, k), summed over the row. O(distinct (x, k)
pairs) = 126,803 for our input, a fraction of a second. The counts are Python integers, exact at any
size (a double loses them above 2^53, which `cases/beyond-doubles` crosses). `part1.py` checks the
memoized count against the literal row up to 30 blinks.

An optional second argument is the number of blinks (default 75).

Run from the repository root:

    python3 2024/day11/reference/part2.py 2024/day11/example      # 65601038650482
    python3 2024/day11/reference/part2.py 2024/day11/input        # our input's answer (218817038947400)
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import count, stones  # noqa: E402


def main():
    row = stones(sys.argv[1] if len(sys.argv) > 1 else "2024/day11/input")
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 75
    print(sum(count(x, n) for x in row))


if __name__ == "__main__":
    main()
