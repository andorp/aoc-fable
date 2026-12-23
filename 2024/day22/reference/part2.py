#!/usr/bin/env python3
"""2024 Day 22, part 2: the most bananas that one sequence of four price changes earns, over all buyers.

    python3 2024/day22/reference/part2.py 2024/day22/cases/example2        # 23
    python3 2024/day22/reference/part2.py 2024/day22/input                 # 2242
    python3 2024/day22/reference/part2.py 2024/day22/cases/example2 100    # with 100 new numbers per buyer

Makes every secret number, and keeps a table with one total per sequence: a buyer adds a price to a sequence's total the first time that
the sequence occurs. O(buyers * steps), about 4.5 seconds on the input. Also prints (to stderr) the sequence and some sizes.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import following


def prices(n, steps):
    ps = [n % 10]
    for _ in range(steps):
        n = following(n)
        ps.append(n % 10)
    return ps


def totals(secrets, steps):
    total, last = {}, {}
    for i, n in enumerate(secrets):
        ps = prices(n, steps)
        for j in range(4, len(ps)):
            s = (ps[j - 3] - ps[j - 4], ps[j - 2] - ps[j - 3], ps[j - 1] - ps[j - 2], ps[j] - ps[j - 1])
            if last.get(s) != i:
                last[s] = i
                total[s] = total.get(s, 0) + ps[j]
    return total


def best(secrets, steps=2000):
    return max(totals(secrets, steps).values(), default=0)


def brute(secrets, steps):
    """The rule read literally, one sequence and one buyer at a time."""
    quotes = [prices(n, steps) for n in secrets]
    diffs = [[b - a for a, b in zip(ps, ps[1:])] for ps in quotes]
    seqs = {tuple(d[j:j + 4]) for d in diffs for j in range(len(d) - 3)}
    most = 0
    for s in seqs:
        earned = 0
        for ps, d in zip(quotes, diffs):
            for j in range(len(d) - 3):
                if tuple(d[j:j + 4]) == s:
                    earned += ps[j + 4]
                    break
        most = max(most, earned)
    return most


if __name__ == "__main__":
    numbers = [int(line) for line in open(sys.argv[1]).read().split()]
    steps = int(sys.argv[2]) if len(sys.argv) > 2 else 2000
    table = totals(numbers, steps)
    print(max(table.values(), default=0))
    ranked = sorted(table.items(), key=lambda e: -e[1])[:3]
    print("sequences:", len(table), "best:", ranked, file=sys.stderr)
