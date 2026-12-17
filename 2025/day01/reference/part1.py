#!/usr/bin/env python3
"""2025 Day 1, part 1: how often a rotation leaves the dial pointing at 0.

The literal rule: turn the dial one click at a time, and look where it points after each
rotation. O(sum of the distances): 583,422 clicks on our input, about 0.1 s.

With --mod it uses the remainder instead, (position ± distance) mod 100, O(number of
rotations). The sweep uses that for distances too long to click through.

    python3 2025/day01/reference/part1.py 2025/day01/example         # 3
    python3 2025/day01/reference/part1.py 2025/day01/input           # 1031
    python3 2025/day01/reference/part1.py 2025/day01/input --mod     # 1031
    python3 2025/day01/reference/part1.py 2025/day01/example --trace # where it points, like the puzzle
"""
import re, sys

def read(path):
    out = []
    for line in open(path):
        line = line.strip()
        if line:
            m = re.fullmatch(r"([LR])([0-9]+)", line)
            if not m:
                sys.exit("not a rotation: %r" % line)
            out.append((m[1], int(m[2])))
    return out

def click(side, at):
    if side == "L":
        return 99 if at == 0 else at - 1
    return 0 if at == 99 else at + 1

def by_clicks(rotations, trace=False):
    at, zeros = 50, 0
    for side, n in rotations:
        for _ in range(n):
            at = click(side, at)
        zeros += at == 0
        if trace:
            print("The dial is rotated %s%d to point at %d." % (side, n, at))
    return zeros

def by_mod(rotations):
    at, zeros = 50, 0
    for side, n in rotations:
        at = (at + (n if side == "R" else -n)) % 100
        zeros += at == 0
    return zeros

if __name__ == "__main__":
    paths = [a for a in sys.argv[1:] if not a.startswith("--")]
    rotations = read(paths[0] if paths else "2025/day01/input")
    print(by_mod(rotations) if "--mod" in sys.argv else by_clicks(rotations, "--trace" in sys.argv))
