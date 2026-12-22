"""2024 Day 13, part 1: the fewest tokens that win as many prizes as possible.

The oracle is the literal reading with the puzzle's estimate as the bound: for every machine, all
101 * 101 pairs of 0..100 presses, the cheapest that lands on the prize on both axes. O(10,201) per
machine, about 0.2 s for the 320 machines of the input.

    python3 2024/day13/reference/part1.py 2024/day13/example   # 480
    python3 2024/day13/reference/part1.py 2024/day13/input     # 37680

`cheapest(machine)` has no bound on the presses: it tries every number of presses of one button that
doesn't overshoot the prize and divides for the other. O(prize / step) per machine. The FableScript
program allows any number of presses, so the sweep (sweep.py) compares with this one.

With --trace: how many machines can be won, how many are collinear (determinant 0), and the largest number
of presses, to check the estimate; and that both methods agree.
"""
import re
import sys


def read(path):
    nums = [[int(x) for x in re.findall(r"\d+", block)] for block in open(path).read().split("\n\n") if block.strip()]
    return [tuple(m) for m in nums]


def brute(m, most=100):
    ax, ay, bx, by, px, py = m
    ways = [(3 * a + b, a, b) for a in range(most + 1) for b in range(most + 1)
            if a * ax + b * bx == px and a * ay + b * by == py]
    return min(ways, default=None)


def cheapest(m):
    ax, ay, bx, by, px, py = m
    limit = min([p // s for p, s in ((px, ax), (py, ay)) if s > 0], default=0)
    best = None
    for a in range(limit + 1):
        x, y = px - a * ax, py - a * ay
        if bx > 0:
            b, r = divmod(x, bx)
        elif by > 0:
            b, r = divmod(y, by)
        else:
            b, r = 0, 0
        if r == 0 and b * bx == x and b * by == y and (best is None or 3 * a + b < best[0]):
            best = (3 * a + b, a, b)
    return best


def main():
    argv = [a for a in sys.argv[1:] if a != "--trace"]
    machines = read(argv[0] if argv else "2024/day13/input")
    ways = [brute(m) for m in machines]
    print(sum(w[0] for w in ways if w))
    if "--trace" in sys.argv:
        assert ways == [cheapest(m) for m in machines]
        won = [w for w in ways if w]
        print(len(machines), "machines,", len(won), "can be won,",
              sum(m[0] * m[3] == m[1] * m[2] for m in machines), "collinear, at most",
              max((max(w[1:]) for w in won), default=0), "presses of a button")


if __name__ == "__main__":
    main()
