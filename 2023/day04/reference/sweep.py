#!/usr/bin/env python3
"""2023 Day 4: random piles of cards, both bundles against the reference, refusals included.

The numbers come from a small range, so that matches and repeated numbers are common; alignment and leading zeros vary, and in about a quarter of the piles one
line is damaged. At the end it counts how many piles each mistake of mistakes.py would have answered wrongly.

    python3 2023/day04/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
"""
import collections
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part1  # noqa: E402
from mistakes import MISTAKES  # noqa: E402


def numbers(rnd, top):
    ns = [rnd.choice([rnd.randint(0, top)] * 30 + [10**20]) for _ in range(rnd.randint(0, 12))]
    if rnd.random() < 0.5:
        ns = list(dict.fromkeys(ns))
    return "".join(" " * rnd.choice([1, 1, 1, 2, 5]) + rnd.choice(["%d"] * 9 + ["0%d"]) % n for n in ns)


def damaged(rnd, line):
    i = rnd.randrange(len(line))
    return rnd.choice([line[:i] + rnd.choice(["", " ", "|", ":", "x", "-", "1", "\t"]) + line[i + 1:]] * 3
                      + ["", "Card 5:", "Card 5: 1", "Card 5: 1 | 1 | 1", "card 5: 1 | 1", " Card 5: 1 | 1", "Card 5: 1 | 1 ", "Card 5: 1 |1", "Card 5: ٣ | ٣", "Card5: 1 | 1"])


def pile(rnd):
    top = rnd.choice([5, 20, 99])
    lines = ["Card%s%d:%s |%s" % (" " * rnd.randint(1, 3), i, numbers(rnd, top), numbers(rnd, top)) for i in range(1, rnd.randint(1, 12))]
    if lines and rnd.random() < 0.25:
        i = rnd.randrange(len(lines))
        lines[i] = damaged(rnd, lines[i])
    return rnd.choice(["\n", "\n", "\r\n"]).join(lines) + rnd.choice(["", "\n", "\n\n"])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    want = part1.answer(text)
    got = [subprocess.run(["node", os.path.join(HERE, "..", "js", b), path], capture_output=True, text=True, timeout=10).stdout.rstrip("\n")
           for b in ("part1.js", "part1.opt.js")]
    if got != [want, want]:
        print("DIFFERENT", got, want, repr(text))
        return ["DIFFERENT"]
    if want.startswith("refused"):
        return ["same refusal"]
    cards = [part1.parse(line) for line in part1.lines_of(text)]
    return ["same number"] + ["  would be wrong: " + name for name, value in MISTAKES.items() if sum(value(*c) for c in cards) != int(want)]


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        for key, n in sorted(collections.Counter(k for ks in pool.map(run, [(i, pile(rnd), tmp) for i in range(runs)]) for k in ks).items()):
            print("%4d  %s" % (n, key))
