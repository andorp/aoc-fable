#!/usr/bin/env python3
"""2023 Day 6: random papers, both bundles of both parts against the references, refusals included. The reference's formula is compared with trying every hold first.

The records are drawn at and next to the best distance and the distances of random holds, so that ties, a single way and no way are common. Some races are long
(up to 30 digits), and about a quarter of the papers are damaged.
Half of the papers are written for part 2: one race whose digits are cut into pieces anywhere, so that part 1 mostly refuses them.

    python3 2023/day06/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
"""
import collections
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from math import prod

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part1  # noqa: E402
import part2  # noqa: E402
from mistakes import MISTAKES  # noqa: E402


def race(rnd):
    time = rnd.choice([rnd.randint(0, 8), rnd.randint(0, 100), rnd.randint(0, 100), rnd.randint(0, 10 ** rnd.randint(3, 30))] if rnd.random() < 0.3 else [rnd.randint(0, 60)])
    hold = rnd.choice([time // 2] + [rnd.randint(0, time)] * 9)
    return time, max(0, hold * (time - hold) + rnd.choice([-1, 0, 0, 1]))


def line(rnd, name, numbers):
    return name + "".join(" " * rnd.choice([1, 2, 5]) + rnd.choice(["%d"] * 9 + ["0%d"]) % n for n in numbers)


def pieces(rnd, name, n):
    return name + " " * rnd.randint(0, 3) + "".join(c + " " * rnd.choice([0, 0, 1, 2]) for c in str(n))


def paper(rnd):
    one = race(rnd)
    races = [race(rnd) for _ in range(rnd.choice([0, 1, 1, 1, 2, 2, 3, 5]))]
    lines = [line(rnd, "Time:", [t for t, d in races]), line(rnd, "Distance:", [d for t, d in races])]
    if rnd.random() < 0.5:
        lines = [pieces(rnd, "Time:", one[0]), pieces(rnd, "Distance:", one[1])]
    if rnd.random() < 0.25:
        i = rnd.randrange(2)
        at = rnd.randrange(len(lines[i]))
        lines[i] = rnd.choice([lines[i][:at] + rnd.choice(["", " ", "x", "-", "1", "\t", ":"]) + lines[i][at + 1:], lines[i] + " ", lines[i] + " 5", "", " " + lines[i]])
    return rnd.choice(["\n", "\n", "\r\n"]).join(lines) + rnd.choice(["", "\n", "\n\n"])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    return check(1, part1.answer(text), text, path) + check(2, part2.answer(text), text, path)


def check(part, want, text, path):
    label = "part %d: " % part
    got = [subprocess.run(["node", os.path.join(HERE, "..", "js", "part%d" % part + b), path], capture_output=True, text=True, timeout=10).stdout.rstrip("\n") for b in (".js", ".opt.js")]
    if got != [want, want]:
        print("DIFFERENT", part, got, want, repr(text))
        return [label + "DIFFERENT"]
    if want.startswith("refused"):
        return [label + "same refusal"]
    races = part1.races_of(text) if part == 1 else [part2.race_of(text)]
    if any(t > 10_000 for t, d in races):
        return [label + "same number, with a long race" + (", 0" if want == "0" else "")]
    return [label + "same number" + (", 0" if want == "0" else "")] + [label + "would be wrong: " + name for name, value in MISTAKES.items() if value(races) != int(want)]


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    assert all(part1.by_hand(t, d) == part1.by_formula(t, d) for t in range(50) for d in range(700))
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(6) as pool:
        for key, n in sorted(collections.Counter(k for ks in pool.map(run, [(i, paper(rnd), tmp) for i in range(runs)]) for k in ks).items()):
            print("%4d  %s" % (n, key))
