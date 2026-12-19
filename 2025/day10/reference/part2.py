"""2025 Day 10 part 2, reference: the fewest presses that raise every counter to its joltage.

Each machine is an integer program: minimize x_1 + ... + x_B over x >= 0 integer with A x = b,
where A[i][j] = 1 when button j lists counter i, and b is the joltage list.

Technique: exact Gaussian elimination over the rationals (Fraction) brings A x = b to reduced row
echelon form; the B - rank free variables are enumerated, each from 0 to the smallest joltage of the
counters its button raises (a button can't be pressed more often than that), and every pivot variable
is then determined: the assignment counts if all pivots are non-negative integers. Complexity per
machine: O(prod of the free variables' bounds * B * rank); our input has at most 3 free variables.
This is a different method from the FableScript program's (halving by parity), so it is an independent
oracle.

Run from the repository root:
    python3 2025/day10/reference/part2.py 2025/day10/example    # 33
    python3 2025/day10/reference/part2.py 2025/day10/input      # (see 2025/day10/README.md)
Exits with "machine k: no presses configure its counters" when a machine has no solution.
"""
import re
import sys
from fractions import Fraction
from itertools import product


def parse(line):
    buttons = [[int(v) for v in g.split(',')] if g else [] for g in re.findall(r'\(([\d,]*)\)', line)]
    jolts = [int(v) for v in re.search(r'\{(.*)\}', line).group(1).split(',')]
    return buttons, jolts


def fewest(buttons, jolts):
    """The fewest presses, or None if no non-negative integer x has A x = b."""
    n, nb = len(jolts), len(buttons)
    rows = [[Fraction(1 if i in buttons[j] else 0) for j in range(nb)] + [Fraction(jolts[i])] for i in range(n)]
    pivots = []
    r = 0
    for c in range(nb):
        p = next((k for k in range(r, n) if rows[k][c] != 0), None)
        if p is None:
            continue
        rows[r], rows[p] = rows[p], rows[r]
        pv = rows[r][c]
        rows[r] = [v / pv for v in rows[r]]
        for k in range(n):
            if k != r and rows[k][c] != 0:
                f = rows[k][c]
                rows[k] = [a - f * b for a, b in zip(rows[k], rows[r])]
        pivots.append(c)
        r += 1
    if any(rows[k][nb] != 0 for k in range(r, n)):
        return None
    free = [c for c in range(nb) if c not in pivots]
    bound = [min([jolts[i] for i in buttons[c]], default=0) for c in free]
    best = None
    for vals in product(*[range(b + 1) for b in bound]):
        total = sum(vals)
        ok = True
        for k, c in enumerate(pivots):
            v = rows[k][nb] - sum(rows[k][f] * x for f, x in zip(free, vals))
            if v < 0 or v.denominator != 1:
                ok = False
                break
            total += v
        if ok and (best is None or total < best):
            best = int(total)
    return best


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else '2025/day10/input'
    lines = [l for l in open(path).read().split('\n') if l.strip()]
    total = 0
    for k, line in enumerate(lines, 1):
        f = fewest(*parse(line))
        if f is None:
            sys.exit(f'machine {k}: no presses configure its counters')
        total += f
    print(total)


if __name__ == '__main__':
    main()
