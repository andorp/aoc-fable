"""2024 Day 12: generators of garden maps for the cases and the stress tests.

    python3 2024/day12/reference/gen.py one N         # one region of N x N plots (a deep search tree)
    python3 2024/day12/reference/gen.py checker N     # N x N plots, each its own region
    python3 2024/day12/reference/gen.py snake N       # an N x N maze: one region a path N^2/2 plots long
    python3 2024/day12/reference/gen.py random N K S  # N x N plots of K letters, seed S
"""
import random
import sys


def one(n):
    return ['A' * n for _ in range(n)]


def checker(n):
    return [''.join('AB'[(r + c) % 2] for c in range(n)) for r in range(n)]


def snake(n):
    # rows of A, every other row a wall of B with one gap at alternating ends: one long path
    rows = []
    for r in range(n):
        if r % 2 == 0:
            rows.append('A' * n)
        else:
            gap = n - 1 if (r // 2) % 2 == 0 else 0
            rows.append(''.join('A' if c == gap else 'B' for c in range(n)))
    return rows


def rand(n, k, seed):
    rng = random.Random(seed)
    return [''.join(rng.choice('ABCDEFGHIJKLMNOPQRSTUVWXYZ'[:k]) for _ in range(n)) for _ in range(n)]


if __name__ == '__main__':
    kind, n = sys.argv[1], int(sys.argv[2])
    rows = {'one': lambda: one(n), 'checker': lambda: checker(n), 'snake': lambda: snake(n),
            'random': lambda: rand(n, int(sys.argv[3]), int(sys.argv[4]))}[kind]()
    print('\n'.join(rows))
