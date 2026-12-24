#!/usr/bin/env python3
"""2023 Day 5: which plausible mistakes do the example and the input notice?

Each mistake is a wrong program for an almanac. Printed: its answer for the example and for the input (right: 35 and 1181555926), and
the first seed number for which it disagrees with the puzzle's table of seeds and soils (`soils` and `behindTheRange` in part1.fab), taken as an almanac of one map.
The last line says how many pairs of lines in one map share a source number; if there are none, "the last line that fits" is no mistake.

    python3 2023/day05/reference/mistakes.py [file ...]     # default: the example and the input
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import parse  # noqa: E402


def first(rows, x, hit, to, miss=lambda x: x):
    return next((to(d, s, n, x) for d, s, n in rows if hit(d, s, n, x)), miss(x))


def inside(d, s, n, x):
    return s <= x < s + n


def moved(d, s, n, x):
    return d + x - s


def through(maps, x, one):
    for rows in maps:
        x = one(rows, x)
    return x


def lowest(one, pick=min, order=lambda maps: maps):
    return lambda seeds, maps: pick(through(order(maps), x, one) for x in seeds)


def right(rows, x):
    return first(rows, x, inside, moved)


def every_line(rows, x):
    """each line is applied to what the line before made of the number"""
    for d, s, n in rows:
        x = moved(d, s, n, x) if inside(d, s, n, x) else x
    return x


def nearest(rows, x):
    """the line with the closest start below x, whatever its length"""
    below = [r for r in rows if r[1] <= x]
    return moved(*max(below, key=lambda r: r[1]), x) if below else x


MISTAKES = {
    "right": lowest(right),
    "the last line that fits, not the first": lowest(lambda rows, x: right(rows[::-1], x)),
    "source and destination exchanged": lowest(lambda rows, x: right([(s, d, n) for d, s, n in rows], x)),
    "the range has one number more": lowest(lambda rows, x: first(rows, x, lambda d, s, n, x: s <= x <= s + n, moved)),
    "the range has one number less": lowest(lambda rows, x: first(rows, x, lambda d, s, n, x: s <= x < s + n - 1, moved)),
    "the range starts one number later": lowest(lambda rows, x: first(rows, x, lambda d, s, n, x: s < x < s + n, moved)),
    "the third number is the end of the range": lowest(lambda rows, x: first(rows, x, lambda d, s, n, x: s <= x < n, moved)),
    "the length isn't looked at": lowest(nearest),
    "every line of a map is applied in turn": lowest(every_line),
    "a number without a line becomes 0": lowest(lambda rows, x: first(rows, x, inside, moved, lambda x: 0)),
    "a number without a line is dropped": lambda seeds, maps: min([y for y in [through(maps, x, lambda rows, x: None if x is None else first(rows, x, inside, moved, lambda x: None)) for x in seeds] if y is not None], default=-1),
    "every number in a range becomes its start": lowest(lambda rows, x: first(rows, x, inside, lambda d, s, n, x: d)),
    "the maps in the opposite order": lowest(right, order=lambda maps: maps[::-1]),
    "the last map is lost": lowest(right, order=lambda maps: maps[:-1]),
    "the first map is lost": lowest(right, order=lambda maps: maps[1:]),
    "the first line of every map is lost": lowest(lambda rows, x: right(rows[1:], x)),
    "the last line of every map is lost": lowest(lambda rows, x: right(rows[:-1], x)),
    "the highest location": lowest(right, pick=max),
    "the first seed's location": lowest(right, pick=lambda ys: next(iter(ys))),
    "the last seed's location": lowest(right, pick=lambda ys: list(ys)[-1]),
    "the lowest seed's location": lambda seeds, maps: through(maps, min(seeds), right),
    "the seed with the lowest location": lambda seeds, maps: min(seeds, key=lambda x: through(maps, x, right)),
    "the lowest number met on the way": lambda seeds, maps: min(through(maps[:k], x, right) for x in seeds for k in range(len(maps) + 1)),
    "sums in 32 bits": lowest(lambda rows, x: right(rows, x) % 2**32),
    "sums in 32 bits, with a sign": lowest(lambda rows, x: first(rows, x, inside, lambda d, s, n, x: (moved(d, s, n, x) + 2**31) % 2**32 - 2**31)),
}

SOILS = {0: 0, 1: 1, 48: 48, 49: 49, 50: 52, 51: 53, 96: 98, 97: 99, 98: 50, 99: 51, 10: 10, 53: 55, 100: 100}


def noticed(run):
    return next((x for x, y in SOILS.items() if run([x], [[(50, 98, 2), (52, 50, 48)]]) != y), "-")


def shared(maps):
    return sum(max(a[1], b[1]) < min(a[1] + a[2], b[1] + b[2]) for rows in maps for k, a in enumerate(rows) for b in rows[:k])


if __name__ == "__main__":
    texts = []
    for name in sys.argv[1:] or ["2023/day05/example", "2023/day05/input"]:
        with open(name, newline="") as f:
            texts.append(parse(f.read()))
    for name, run in MISTAKES.items():
        print("%-46s" % name, *["%12d" % run(*t) for t in texts], "%5s" % noticed(run))
    print("pairs of lines that share a source number:", *[shared(maps) for _, maps in texts])
