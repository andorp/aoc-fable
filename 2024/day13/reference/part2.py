"""2024 Day 13, part 2: the same question with every prize 10,000,000,000,000 further on both axes.

    python3 2024/day13/reference/part2.py 2024/day13/example      # 875318608908
    python3 2024/day13/reference/part2.py 2024/day13/input
    python3 2024/day13/reference/part2.py 2024/day13/input 0      # 37680, part 1's answer (an optional distance)

part1.py's loops over the presses would take up to 10^12 steps per machine. Here: Cramer's rule with signed
integers, O(1) per machine. For parallel buttons (determinant 0) a cheapest way has either fewer than c presses of
A or fewer than e of B (c of A move the claw as e of B), so both short ranges are tried: O(c + e).

With --trace: the winnable machines, the collinear ones and the most presses. `check()` compares `solve` with part1.py's
unbounded `cheapest` on 20,000 small random machines; it runs with --check (about 1 s).
"""
import os
import random
import sys
from math import gcd

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import cheapest, read

FAR = 10_000_000_000_000


def solve(m):
    ax, ay, bx, by, px, py = m
    det = ax * by - ay * bx
    if det:
        a, ra = divmod(px * by - py * bx, det)
        b, rb = divmod(py * ax - px * ay, det)
        return (3 * a + b, a, b) if ra == rb == 0 and a >= 0 and b >= 0 else None
    u, v = ax + ay, bx + by
    g = gcd(u, v)
    ways = []
    for a in range(v // g if g else 1):                      # fewer than c presses of A
        ways += rest(px - a * ax, py - a * ay, bx, by, lambda b: (3 * a + b, a, b))
    for b in range(u // g if g else 1):                      # fewer than e presses of B
        ways += rest(px - b * bx, py - b * by, ax, ay, lambda a: (3 * a + b, a, b))
    return min(ways, default=None)


def rest(x, y, sx, sy, way):
    """The presses of the one button (sx, sy) that cover the distance (x, y), as a list of at most one way."""
    n = x // sx if sx else (y // sy if sy else 0)
    return [way(n)] if n >= 0 and n * sx == x and n * sy == y else []


def moved(m, far):
    return (*m[:4], m[4] + far, m[5] + far)


def check(n=20_000, seed=1):
    rng = random.Random(seed)
    for _ in range(n):
        m = tuple(rng.randint(0, 9) for _ in range(4)) + (rng.randint(0, 60), rng.randint(0, 60))
        if rng.random() < 0.5:
            u, v, k, l = (rng.randint(0, 5) for _ in range(4))
            i, j = rng.randint(0, 8), rng.randint(0, 8)
            m = (k * u, k * v, l * u, l * v, (i * k + j * l) * u, (i * k + j * l) * v)
        got, want = solve(m), cheapest(m)
        assert (got and got[0]) == (want and want[0]), (m, got, want)
    print(n, "random machines agree with part1.py")


def main():
    argv = [a for a in sys.argv[1:] if not a.startswith("--")]
    machines = [moved(m, int(argv[1]) if len(argv) > 1 else FAR) for m in read(argv[0] if argv else "2024/day13/input")]
    ways = [w for w in map(solve, machines) if w]
    print(sum(w[0] for w in ways))
    if "--trace" in sys.argv:
        print(len(machines), "machines,", len(ways), "can be won,", sum(m[0] * m[3] == m[1] * m[2] for m in machines),
              "collinear,", min((max(w[1:]) for w in ways), default=0), "to", max((max(w[1:]) for w in ways), default=0), "presses")
    if "--check" in sys.argv:
        check()


if __name__ == "__main__":
    main()
