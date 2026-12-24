#!/usr/bin/env python3
"""2024 Day 25: made-up schematics of any size, on stdout.

    python3 2024/day25/reference/gen.py LOCKS KEYS SEED [TOP]   # random heights from 0 to TOP (default 5), in random order
    python3 2024/day25/reference/gen.py all                     # each of the 7776 locks and 7776 keys once: 21^5 = 4084101 pairs fit
"""
import itertools
import random
import sys


def lock(h):
    return "\n".join("".join("#" if r <= x else "." for x in h) for r in range(7))


def key(h):
    return "\n".join("".join("#" if 6 - r <= x else "." for x in h) for r in range(7))


def text(blocks):
    return "\n\n".join(blocks) + "\n"


def make(rnd, locks, keys, top=5):
    some = lambda: [rnd.randint(0, top) for _ in range(5)]
    blocks = [lock(some()) for _ in range(locks)] + [key(some()) for _ in range(keys)]
    rnd.shuffle(blocks)
    return text(blocks)


if __name__ == "__main__":
    if sys.argv[1] == "all":
        shapes = list(itertools.product(range(6), repeat=5))
        sys.stdout.write(text([lock(h) for h in shapes] + [key(h) for h in shapes]))
    else:
        locks, keys, seed, *top = map(int, sys.argv[1:])
        sys.stdout.write(make(random.Random(seed), locks, keys, *top))
