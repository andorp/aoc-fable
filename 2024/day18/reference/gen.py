"""2024 Day 18: made-up memory spaces, printed as a list of bytes.

    python3 2024/day18/reference/gen.py random 200 0.35 1 > bytes    # coordinates 0 to 200, 35% of the places hit, seed 1
    python3 2024/day18/reference/gen.py room 200 > bytes             # no byte: use 0 as the number of bytes
    python3 2024/day18/reference/gen.py serpentine 200 > bytes       # walls with a gap at alternate ends: the longest walks

The number of lines is the third argument of the solution: python3 ... > bytes; run it with `bytes 200 $(wc -l < bytes)`.
"""
import random
import sys


def scattered(rng, top, share):
    """places of the space in random order, the corners excepted; some are listed twice"""
    places = [(x, y) for x in range(top + 1) for y in range(top + 1) if (x, y) not in ((0, 0), (top, top))]
    hit = rng.sample(places, int(share * len(places)))
    return hit + rng.sample(hit, len(hit) // 10)


def serpentine(top):
    """a wall in every other row, open at the right end, then at the left end, ..."""
    return [(x, y) for y in range(1, top, 2) for x in range(top + 1) if x != (top if y % 4 == 1 else 0)]


if __name__ == "__main__":
    kind, top = sys.argv[1], int(sys.argv[2])
    if kind == "random":
        out = scattered(random.Random(int(sys.argv[4])), top, float(sys.argv[3]))
    else:
        out = serpentine(top) if kind == "serpentine" else []
    for x, y in out:
        print("%d,%d" % (x, y))
