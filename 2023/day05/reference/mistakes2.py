#!/usr/bin/env python3
"""2023 Day 5, part 2: which plausible mistakes do the example, the input and the cases notice?

Each mistake is a wrong program for an almanac whose seeds are ranges, made from one right program (`solve`, spans [a, b) carried forwards) by changing one thing.
Printed: its answer for the example and for the input (right: 46 and 37806486), and the first of the files cases/2-* that it gets wrong.

    python3 2023/day05/reference/mistakes2.py
"""
import glob
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import Refused, parse  # noqa: E402


def pairs(ns):
    return list(zip(ns[::2], ns[1::2]))


def image(d, s, n, a, b):
    u, v = max(a, s), min(b, s + n)
    return [(d + u - s, d + v - s)] if u < v else []


def cut(s, n, a, b):
    return [(x, y) for x, y in ((a, min(b, s)), (max(a, s + n), b)) if x < y]


def by_map(rows, a, b, image=image, cut=cut):
    rest = [(a, b)]
    for d, s, n in rows:
        rest = [r for x, y in rest for r in cut(s, n, x, y)]
    return [r for d, s, n in rows for r in image(d, s, n, a, b)] + rest


def first_line_eats(rows, a, b):
    """a line takes its numbers away from the lines behind it"""
    out, rest = [], [(a, b)]
    for d, s, n in rows:
        out += [r for x, y in rest for r in image(d, s, n, x, y)]
        rest = [r for x, y in rest for r in cut(s, n, x, y)]
    return out + rest


def one_line_only(rows, a, b):
    """what the first line leaves over isn't looked up again"""
    for d, s, n in rows:
        if image(d, s, n, a, b):
            return image(d, s, n, a, b) + cut(s, n, a, b)
    return [(a, b)]


def solve(seeds=lambda ns: [(a, a + n) for a, n in pairs(ns)], step=by_map, pick=lambda spans: min(a for a, b in spans)):
    def run(ns, maps):
        spans = [(a, b) for a, b in seeds(ns) if a < b]
        for rows in maps:
            spans = sorted({r for a, b in spans for r in step(rows, a, b)})
        return pick(spans) if spans else None
    return run


def part(image=image, cut=cut):
    return lambda rows, a, b: by_map(rows, a, b, image, cut)


MISTAKES = {
    "right": solve(),
    "every value is a seed, as in part 1": solve(lambda ns: [(a, a + 1) for a in ns]),
    "the second value is the last seed": solve(lambda ns: [(a, b + 1) for a, b in pairs(ns)]),
    "first the length, then the start": solve(lambda ns: [(b, a + b) for a, b in pairs(ns)]),
    "the pairs overlap": solve(lambda ns: [(a, a + n) for a, n in zip(ns, ns[1:])]),
    "only the first range": solve(lambda ns: [(a, a + n) for a, n in pairs(ns)[:1]]),
    "only the last range": solve(lambda ns: [(a, a + n) for a, n in pairs(ns)[-1:]]),
    "only the first seed of each range": solve(lambda ns: [(a, a + 1) for a, n in pairs(ns)]),
    "only the first and the last seed": solve(lambda ns: [r for a, n in pairs(ns) for r in ((a, a + 1), (a + n - 1, a + n))]),
    "one seed more in each range": solve(lambda ns: [(a, a + n + 1) for a, n in pairs(ns)]),
    "one seed less in each range": solve(lambda ns: [(a, a + n - 1) for a, n in pairs(ns)]),
    "a line takes one number more": solve(step=lambda rows, a, b: by_map([(d, s, n + 1) for d, s, n in rows], a, b)),
    "a line takes one number less": solve(step=lambda rows, a, b: by_map([(d, s, n - 1) for d, s, n in rows], a, b)),
    "what is before the line is lost": solve(step=part(cut=lambda s, n, a, b: cut(s, n, a, b) if b <= s else [r for r in cut(s, n, a, b) if r[0] >= s])),
    "what is behind the line is lost": solve(step=part(cut=lambda s, n, a, b: cut(s, n, a, b) if a >= s + n else [r for r in cut(s, n, a, b) if r[0] < s + n])),
    "the numbers that a line has stay as well": solve(step=lambda rows, a, b: by_map(rows, a, b) + [(a, b)]),
    "a span is moved to the start of the range": solve(step=part(image=lambda d, s, n, a, b: [(d, d + y - x) for x, y in image(d, s, n, a, b)])),
    "a span is moved whole": solve(step=part(image=lambda d, s, n, a, b: [(max(d + a - s, 0), d + b - s)] if image(d, s, n, a, b) else [])),
    "the first line that fits, the rest stays": solve(step=one_line_only),
    "a line eats its numbers": solve(step=first_line_eats),
    "the lowest last number": solve(pick=lambda spans: min(b - 1 for a, b in spans)),
    "the highest location": solve(pick=lambda spans: max(b - 1 for a, b in spans)),
}


if __name__ == "__main__":
    def load(path):
        with open(path, newline="") as f:
            try:
                return parse(f.read())
            except Refused:
                return None
    puzzle = [load(os.path.join(HERE, "..", f)) for f in ("example", "input")]
    cases = [(os.path.basename(p), load(p)) for p in sorted(glob.glob(os.path.join(HERE, "..", "cases", "2-*"))) if not p.endswith(".args")]
    cases = [(name, t) for name, t in cases if t and len(t[0]) % 2 == 0]
    for name, run in MISTAKES.items():
        seen = next((c for c, t in cases if run(*t) != MISTAKES["right"](*t)), "-")
        print("%-45s" % name, *["%12s" % run(*t) for t in puzzle], "  " + seen)
