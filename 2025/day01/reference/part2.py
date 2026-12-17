#!/usr/bin/env python3
"""2025 Day 1, part 2: how many clicks make the dial point at 0.

The literal rule: turn the dial one click at a time, and look after every click. O(sum of the
distances): 583,422 clicks on our input, about 0.1 s.

With --turns it counts without clicking, O(number of rotations): number the positions of the dial
on an endless line, 50 at the start, so that the dial points at 0 at every multiple of 100. A
rotation from a to b passes the multiples in (a, b] to the right, and in [b, a) to the left. The
sweep uses that for distances too long to click through.

    python3 2025/day01/reference/part2.py 2025/day01/example          # 6
    python3 2025/day01/reference/part2.py 2025/day01/input            # 5831
    python3 2025/day01/reference/part2.py 2025/day01/input --turns    # 5831
    python3 2025/day01/reference/part2.py 2025/day01/example --trace  # where it points, like the puzzle
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import read, click

def by_clicks(rotations, trace=False):
    at, zeros = 50, 0
    for side, n in rotations:
        before = zeros
        for _ in range(n):
            at = click(side, at)
            zeros += at == 0
        if trace:
            print("The dial is rotated %s%d to point at %d; clicks to 0: %d, so far %d." % (side, n, at, zeros - before, zeros))
    return zeros

def by_turns(rotations):
    a, zeros = 50, 0
    for side, n in rotations:
        if side == "R":
            b = a + n
            zeros += b // 100 - a // 100
        else:
            b = a - n
            zeros += (a - 1) // 100 - (b - 1) // 100
        a = b
    return zeros

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    rotations = read(paths[0] if paths else "2025/day01/input")
    print(by_turns(rotations) if "--turns" in sys.argv else by_clicks(rotations, "--trace" in sys.argv))
