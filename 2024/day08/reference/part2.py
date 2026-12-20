"""2024 Day 8, part 2: how many places of the map are exactly in line with two antennas of one frequency.

The oracle is the literal reading, place by place: a place p of the map is an antinode when two different
antennas a and b with the same frequency are in line with it, the triangle p, a, b having no area:
(a - p) x (b - p) = 0, the cross product of the two vectors. Every place is tried against every pair of
antennas of each frequency, O(places x sum of k^2) for k antennas per frequency: 2,500 x 207 pair tests on
the input, 0.06 s in CPython (--walk: 0.01 s).

    python3 2024/day08/reference/part2.py 2024/day08/example   # 34
    python3 2024/day08/reference/part2.py 2024/day08/input     # 927

--walk counts the way the FableScript program finds them: from each antenna a of a pair, walk the line in
both directions by the smallest step on it, (dr, dc) / gcd(dr, dc), and collect the places on the map in a
set, O(sum of k^2 x side). --steps walks by (dr, dc) itself, as a reading that only counts whole multiples of
the distance between the antennas would; it misses the places between two antennas whose differences have a
common factor (none on our input, see --trace).
--trace prints the pairs and how many of them have a common factor in their differences.

A map character other than '.', a letter or a digit is refused (exit 1); a ragged map is read as it is.
"""
import sys
from math import gcd

sys.path.insert(0, __file__.rsplit("/", 1)[0])
from part1 import read, on_map  # noqa: E402


def pairs(ants):
    for f, ps in ants.items():
        for i, a in enumerate(ps):
            for b in ps[i + 1:]:
                yield f, a, b


def literal(rows, ants):
    ps = [(a, b) for f, a, b in pairs(ants)]
    n = 0
    for pr in range(len(rows)):
        for pc in range(len(rows[pr])):
            if any((a[0] - pr) * (b[1] - pc) == (a[1] - pc) * (b[0] - pr) for a, b in ps):
                n += 1
    return n


def walk(rows, ants, reduce=True):
    seen = set()
    for f, a, b in pairs(ants):
        dr, dc = b[0] - a[0], b[1] - a[1]
        g = gcd(dr, dc) if reduce else 1
        dr, dc = dr // g, dc // g
        for sign in (1, -1):
            r, c = a
            while 0 <= r < len(rows) and (on_map(rows, r, c) or (0 <= c < max(map(len, rows)))):
                if on_map(rows, r, c):
                    seen.add((r, c))
                r, c = r + sign * dr, c + sign * dc
    return len(seen)


def trace(rows, ants):
    ps = list(pairs(ants))
    common = sum(1 for f, a, b in ps if gcd(b[0] - a[0], b[1] - a[1]) > 1)
    print("map: %d rows, %d antennas, %d frequencies, %d pairs, %d with a common factor" % (
        len(rows), sum(map(len, ants.values())), len(ants), len(ps), common))


def main():
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "2024/day08/input"
    rows, ants = read(path)
    if "--trace" in sys.argv:
        trace(rows, ants)
    if "--walk" in sys.argv:
        print(walk(rows, ants))
    elif "--steps" in sys.argv:
        print(walk(rows, ants, False))
    else:
        print(literal(rows, ants))


if __name__ == "__main__":
    main()
