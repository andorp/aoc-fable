"""Maps for 2024 Day 6: random ones for the sweep, and a spiral for a long walk.

    python3 2024/day06/reference/gen.py random W H DENSITY SEED   # random #s, one guard, any facing
    python3 2024/day06/reference/gen.py spiral N                  # an N x N map, an outward spiral
    python3 2024/day06/reference/gen.py ring N                    # an N x N map, a loop along its border

The random maps often trap the guard in a loop (the programs refuse those). The spiral starts in the
middle facing up, and a # one place beyond the end of each leg (legs of 2, 2, 4, 4, 6, 6, ...) turns
her right, so she walks out ring by ring and visits about half of the map: a stress test of the
walk, the test and the count at 4 * N^2 / 2 states. The ring traps her: four # turn her round a
rectangle one place inside the border, about 4 * N states, so the programs prove that she never
leaves. It prints the map; the number of visited positions is the reference's (part1.py).
"""
import random
import sys


def rnd(w, h, density, seed):
    rng = random.Random(seed)
    g = [["#" if rng.random() < density else "." for _ in range(w)] for _ in range(h)]
    r, c = rng.randrange(h), rng.randrange(w)
    g[r][c] = rng.choice("^>v<")
    return g


def spiral(n):
    g = [["."] * n for _ in range(n)]
    r = c = n // 2
    moves = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    k, leg = 0, 2
    while True:
        dr, dc = moves[k % 4]
        er, ec = r + dr * leg, c + dc * leg
        wr, wc = er + dr, ec + dc
        if not (0 <= wr < n and 0 <= wc < n):
            break
        g[wr][wc] = "#"
        r, c = er, ec
        k += 1
        if k % 2 == 0:
            leg += 2
    g[n // 2][n // 2] = "^"
    return g


def ring(n):
    g = [["."] * n for _ in range(n)]
    for r, c in [(0, 1), (1, n - 1), (n - 1, n - 2), (n - 2, 0)]:
        g[r][c] = "#"
    g[1][1] = "^"
    return g


def main():
    mode = sys.argv[1]
    if mode == "random":
        g = rnd(int(sys.argv[2]), int(sys.argv[3]), float(sys.argv[4]), int(sys.argv[5]))
    elif mode == "ring":
        g = ring(int(sys.argv[2]))
    else:
        g = spiral(int(sys.argv[2]))
    print("\n".join("".join(row) for row in g))


if __name__ == "__main__":
    main()
