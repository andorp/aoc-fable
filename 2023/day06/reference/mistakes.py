#!/usr/bin/env python3
"""2023 Day 6: what wrong rules and careless formulas would print, on the example, on the input and on the cases.

Each entry of MISTAKES takes the races, a list of (time, record), and gives a number. The table says where a mistake shows: `right` where it prints the right number.
Times over 100,000 are left out, since most of the wrong rules try every hold.

    python3 2023/day06/reference/mistakes.py
"""
import glob
import os
import sys
from math import ceil, floor, prod, sqrt

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part1  # noqa: E402


def each(wins):
    """the product over the races of the number of holds that `wins(time, record, hold)`"""
    return lambda races: prod(sum(bool(wins(t, d, h)) for h in range(t + 1)) for t, d in races)


def roots(count):
    """count(low, high) from the two roots as doubles; no real roots, no ways"""
    return lambda races: prod(0 if t * t < 4 * d else count((t - sqrt(t * t - 4 * d)) / 2, (t + sqrt(t * t - 4 * d)) / 2) for t, d in races)


def ways(races):
    return [part1.by_hand(t, d) for t, d in races]


MISTAKES = {
    "a tie wins": each(lambda t, d, h: h * (t - h) >= d),
    "the ways added": lambda races: sum(ways(races)),
    "the best race only": lambda races: max(ways(races), default=0),
    "races that can't be won left out": lambda races: prod(w for w in ways(races) if w),
    "only up to half of the time": each(lambda t, d, h: 2 * h <= t and h * (t - h) > d),
    "up to half of the time, doubled": lambda races: prod(2 * sum(h * (t - h) > d for h in range(t // 2 + 1)) for t, d in races),
    "below half of the time, doubled": lambda races: prod(2 * sum(h * (t - h) > d for h in range((t + 1) // 2)) for t, d in races),
    "the speed is one more than the hold": each(lambda t, d, h: (h + 1) * (t - h) > d),
    "the hold costs no time": each(lambda t, d, h: h * t > d),
    "the last hold not counted": lambda races: prod(max(w - 1, 0) for w in ways(races)),
    "the first losing hold counted": lambda races: prod(w + 1 for w in ways(races)),
    "roots rounded inwards": roots(lambda low, high: max(0, floor(high) - ceil(low) + 1)),
    "roots rounded outwards, minus one": roots(lambda low, high: ceil(high) - floor(low) - 1),
    "roots, difference rounded down": roots(lambda low, high: floor(high - low)),
    "roots, difference rounded up": roots(lambda low, high: ceil(high - low)),
    "roots both rounded down": roots(lambda low, high: floor(high) - floor(low)),
}

if __name__ == "__main__":
    day = os.path.dirname(HERE)
    files = [os.path.join(day, "example"), os.path.join(day, "input")] + sorted(glob.glob(os.path.join(day, "cases", "*")))
    inputs = [(os.path.basename(f), part1.races_of(open(f, newline="").read())) for f in files]
    inputs = [(name, races) for name, races in inputs if races is not None and all(t <= 100_000 for t, d in races)]
    print("%-36s %10s %10s   %s" % ("", "example", "input", "wrong on these cases"))
    for mistake, value in MISTAKES.items():
        cells = {name: value(races) for name, races in inputs}
        right = {name: prod(ways(races)) for name, races in inputs}
        show = ["right" if cells[n] == right[n] else str(cells[n]) for n in ("example", "input")]
        print("%-36s %10s %10s   %s" % (mistake, *show, ", ".join(n for n, races in inputs[2:] if cells[n] != right[n]) or "NONE"))
