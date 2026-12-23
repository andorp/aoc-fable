#!/usr/bin/env python3
"""2024 Day 21, by the rules alone: a breadth-first search over the state of the whole machine.

    python3 2024/day21/reference/brute.py 2024/day21/example       # 126384
    python3 2024/day21/reference/brute.py 2024/day21/input [robots]   # the answer of part1.py

The state is where every arm points and how much of the code is typed; an edge is one press on my own keypad. Nothing is assumed about the order of
arrows, about segments or about arms that come back to A. With r robots on directional keypads there are 5^r * 11 * (length + 1) states, so this is an
oracle for r up to 5 or so. The second argument is r (2 in part 1).
"""
import sys

DOOR = {c: (x, y) for y, row in enumerate(("789", "456", "123", " 0A")) for x, c in enumerate(row) if c != " "}
ARROWS = {c: (x, y) for y, row in enumerate((" ^A", "<v>")) for x, c in enumerate(row) if c != " "}
MOVE = {"^": (0, -1), "v": (0, 1), "<": (-1, 0), ">": (1, 0)}


def neighbours(pad):
    at = {p: c for c, p in pad.items()}
    return {(c, m): at.get((x + dx, y + dy)) for c, (x, y) in pad.items() for m, (dx, dy) in MOVE.items()}


STEP_DOOR, STEP_ARROWS = neighbours(DOOR), neighbours(ARROWS)


def press(arms, typed, code, button):
    """The state after one press, or None if an arm leaves its keypad or a wrong button is pressed on the door."""
    arms = list(arms)
    for i in range(len(arms)):
        if button != "A":
            to = (STEP_DOOR if i == len(arms) - 1 else STEP_ARROWS)[arms[i], button]
            if to is None:
                return None
            arms[i] = to
            return tuple(arms), typed
        button = arms[i]
    return (tuple(arms), typed + 1) if code[typed] == button else None


def fewest(code, robots):
    start = (("A",) * (robots + 1), 0)
    seen, layer, n = {start}, [start], 0
    while layer:
        after = []
        for arms, typed in layer:
            if typed == len(code):
                return n
            for b in "^v<>A":
                s = press(arms, typed, code, b)
                if s is not None and s not in seen:
                    seen.add(s)
                    after.append(s)
        layer, n = after, n + 1


def main():
    codes = open(sys.argv[1] if len(sys.argv) > 1 else "2024/day21/input").read().split()
    robots = int(sys.argv[2]) if len(sys.argv) > 2 else 2
    print(sum(fewest(c, robots) * int(c[:-1]) for c in codes))


if __name__ == "__main__":
    main()
