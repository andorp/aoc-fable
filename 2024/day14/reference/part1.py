"""2024 Day 14, part 1: the safety factor after 100 seconds.

    python3 2024/day14/reference/part1.py 2024/day14/input            # 101 x 103 tiles, 100 seconds
    python3 2024/day14/reference/part1.py 2024/day14/example 11 7     # 12

Arguments: the input, then optionally the width, the height and the seconds.

The literal simulation: every robot walks tile by tile, |vx| tiles to its side and |vy| up or down each second,
and a robot that would leave the space comes back in on the other side. O(robots * seconds * speed) steps: about
5 million for the input, well under a second. No remainder is taken anywhere, so it doesn't share the solution's arithmetic.
The quadrants are read off by comparing the free tiles on both sides of a robot.

Expected: 12 on the example (11 x 7), 217132650 on our input.
"""
import re
import sys


def walk(at, speed, size, seconds):
    for _ in range(seconds):
        for _ in range(abs(speed)):
            if speed > 0:
                at = 0 if at == size - 1 else at + 1
            else:
                at = size - 1 if at == 0 else at - 1
    return at


def side(at, size):
    before, after = at, size - 1 - at
    return None if before == after else before < after


def robots(text):
    return [tuple(map(int, re.findall(r"-?\d+", line))) for line in text.splitlines()]


def factor(rs, width=101, height=103, seconds=100):
    counts = {(a, b): 0 for a in (True, False) for b in (True, False)}
    for x, y, vx, vy in rs:
        spot = side(walk(x, vx, width, seconds), width), side(walk(y, vy, height, seconds), height)
        if None not in spot:
            counts[spot] += 1
    total = 1
    for n in counts.values():
        total *= n
    return total, counts


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day14/input"
    with open(path) as f:
        print(factor(robots(f.read()), *map(int, sys.argv[2:]))[0])
