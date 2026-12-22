"""2024 Day 17, part 2: the lowest positive A with which the program prints a copy of itself.

    python3 2024/day17/reference/part2.py 2024/day17/cases/copy     # 117440
    python3 2024/day17/reference/part2.py 2024/day17/input          # 236555997372013

Technique: the program is one loop that prints once, divides A by 8 and starts again while A isn't 0. The A of the last round is
below 8, and the A of a round is 8 times the next one's, plus 0 to 7. So A is built from its highest octal digit, the program's last number
first: with an A that prints a suffix of the program, try the eight digits below it. In ascending order, the first A that
prints everything is the lowest. A few candidates per number: O(length^2) instructions each.

It runs the whole program of part1.py for each candidate, with the B and C of the input. That is right only if the program is one loop with one
`0,3` and one `5,x`, and if a round doesn't read a B or C left by the round before; it refuses any other program. sweep2.py compares it with a
search through every A.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import Refused, parse, run


def is_loop(program):
    pairs = list(zip(program[::2], program[1::2]))
    ops = [op for op, _ in pairs]
    return len(program) % 2 == 0 and pairs[-1:] == [(3, 0)] and ops.count(3) == 1 and [p for p in pairs if p[0] == 0] == [(0, 3)] and ops.count(5) == 1


def reads_old(program):
    """Does a round read B or C before it sets them? (Conservative: any read counts, also one that can't change the output.)"""
    fresh = set()
    for op, x in zip(program[::2], program[1::2]):
        reads = {1: "B", 4: "BC"}.get(op, "") if op in (1, 3, 4) else {5: "B", 6: "C"}.get(x, "")
        if any(r not in fresh for r in reads):
            return True
        fresh |= {2: {"B"}, 6: {"B"}, 7: {"C"}}.get(op, set())
    return False


def lowest(b, c, program):
    if not is_loop(program):
        raise Refused("not a loop")
    if reads_old(program):
        raise Refused("a round reads what the last one left in B or C")
    found = [0]
    for k in range(1, len(program) + 1):
        found = [a for p in found for a in range(8 * p, 8 * p + 8) if a and run(a, b, c, program)[0] == program[-k:]]
    return min(found) if found else None


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day17/input"
    try:
        _, b, c, program = parse(open(path, newline="").read())
        n = lowest(b, c, program)
        print("no value of A works" if n is None else n)
    except Refused as e:
        print("refused:", e)


if __name__ == "__main__":
    main()
