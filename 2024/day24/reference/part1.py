#!/usr/bin/env python3
"""2024 Day 24, part 1: the number on the wires that start with z, once every gate has settled.

    python3 2024/day24/reference/part1.py 2024/day24/cases/small-example   # 4
    python3 2024/day24/reference/part1.py 2024/day24/example               # 2024
    python3 2024/day24/reference/part1.py 2024/day24/input                 # 48508229772400

Technique: the literal one, "gates wait until both inputs are received": go over all gates again and again, and let every gate
whose inputs have values write its output, until a round changes nothing. O(depth * gates): at most a few hundred rounds here.
It shares neither the order (the FableScript program follows the signals) nor the table with the solution.

`solve` returns None where the puzzle's promises are broken, so that the sweep can tell a right refusal from a wrong one:
two values on one wire, a z wire that isn't z and two digits, a z wire without a value, a gap in the numbering, no z00.
"""
import re
import sys

GATES = {"AND": lambda a, b: a & b, "OR": lambda a, b: a | b, "XOR": lambda a, b: a ^ b}


def read(text):
    first, second = text.split("\n\n")
    starts = [(l[:3], int(l[5:])) for l in first.splitlines()]
    gates = [tuple(l.replace("-> ", "").split()) for l in second.splitlines()]
    return starts, gates


def settle(starts, gates):
    """every (wire, value) that comes about; two values on one wire are both kept"""
    seen = set(starts)
    while True:
        new = {(c, GATES[op](u, v)) for a, op, b, c in gates for u in (0, 1) if (a, u) in seen for v in (0, 1) if (b, v) in seen}
        if new <= seen:
            return seen
        seen |= new


def solve(text):
    starts, gates = read(text)
    seen = settle(starts, gates)
    value = dict(seen)
    if len(value) != len(seen):
        return None
    zs = {w for w, _ in starts} | {w for a, _, b, c in gates for w in (a, b, c)}
    zs = sorted(w for w in zs if w[0] == "z")
    if not zs or zs != [f"z{i:02}" for i in range(len(zs))] or any(z not in value for z in zs):
        return None
    return sum(value[z] << int(z[1:]) for z in zs)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2024/day24/input") as f:
        print(solve(f.read()))
