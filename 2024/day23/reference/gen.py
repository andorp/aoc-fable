#!/usr/bin/env python3
"""2024 Day 23: generate networks.

    python3 2024/day23/reference/gen.py complete N        # every two of N names connected (N <= 676)
    python3 2024/day23/reference/gen.py random N P SEED   # N names, each two connected with probability P
    python3 2024/day23/reference/gen.py star N            # one computer connected to N - 1 others: no set of three

Lines come in random order and direction (seeded). O(N^2).
"""
import itertools
import random
import sys

LETTERS = "abcdefghijklmnopqrstuvwxyz"
NAMES = [a + b for a in LETTERS for b in LETTERS]


def network(rng, names, p):
    lines = ["-".join(rng.sample(pair, 2)) for pair in itertools.combinations(names, 2) if rng.random() < p]
    rng.shuffle(lines)
    return lines


if __name__ == "__main__":
    kind, n = sys.argv[1], int(sys.argv[2])
    rng = random.Random(int(sys.argv[4]) if len(sys.argv) > 4 else 0)
    names = rng.sample(NAMES, n)
    if kind == "star":
        print("\n".join(f"{names[0]}-{x}" for x in names[1:]))
    else:
        print("\n".join(network(rng, names, 1.0 if kind == "complete" else float(sys.argv[3]))))
