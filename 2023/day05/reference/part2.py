#!/usr/bin/env python3
"""2023 Day 5, part 2: the lowest location of any seed, where the seeds are ranges: "seeds: 79 14" are the 14 numbers from 79 on.

Backwards: which location is the lowest? The way from a seed to its location is a shift on each piece of the number line, so the lowest location of a seed range belongs
to the first number of the range, or to the first number of a piece. Such a number is in front of a border of some map: the start of a source range, or the number behind
its end. Every border is carried back to the seeds through the maps before it, those that are seeds are followed with part 1's `convert`, and the lowest result is
the answer: O((borders + ranges) * lines) steps for almanacs like ours. `back` keeps a number that may be nobody's image, so the borders can become many with many maps:
70 maps of 31 lines didn't finish in 50 s. This is not the technique of part2.fab, which carries whole ranges forwards.

`by_hand` follows every single seed, for sweep2.py.

    python3 2023/day05/reference/part2.py 2023/day05/example    # 46
    python3 2023/day05/reference/part2.py 2023/day05/input      # 37806486
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import Refused, locations, parse  # noqa: E402

ODD = "refused: the seed numbers don't come in pairs"
NONE = "no location: there is no seed"


def back(rows, y):
    """all numbers that may correspond to y; one too many does no harm, since every candidate is followed forwards"""
    return {s + (y - d) for d, s, n in rows if d <= y < d + n} | {y}


def lowest(seeds, maps):
    ranges = [(a, a + n) for a, n in zip(seeds[::2], seeds[1::2])]
    borders = set()
    for rows in reversed(maps):
        borders = {x for y in borders for x in back(rows, y)} | {b for d, s, n in rows for b in (s, s + n)}
    seeds = {a for a, b in ranges if a < b} | {x for x in borders if any(a <= x < b for a, b in ranges)}
    return min(locations(maps, seeds)) if seeds else None


def by_hand(seeds, maps):
    every = {x for a, n in zip(seeds[::2], seeds[1::2]) for x in range(a, a + n)}
    return min(locations(maps, every)) if every else None


def answer(text, lowest=lowest):
    try:
        seeds, maps = parse(text)
    except Refused as r:
        return str(r)
    if len(seeds) % 2:
        return ODD
    n = lowest(seeds, maps)
    return NONE if n is None else str(n)


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day05/input", newline="") as f:
        print(answer(f.read()))
