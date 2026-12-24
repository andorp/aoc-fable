#!/usr/bin/env python3
"""2023 Day 5: random almanacs, both bundles against the reference, refusals included.

The numbers are small and the seeds are drawn at and next to the ends of the ranges, so that every off-by-one shows. About a third of the almanacs have ranges
that may overlap, and about a quarter have one damaged line. At the end it counts how many almanacs without an overlap each mistake of mistakes.py would have answered
wrongly.

    python3 2023/day05/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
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


def ranges(rnd, top, overlap):
    if overlap:
        return [(rnd.randrange(top), rnd.randrange(top), rnd.randrange(top // 2)) for _ in range(rnd.randint(0, 3))]
    cuts = sorted(rnd.sample(range(top), 2 * rnd.randint(0, min(4, top // 2))))
    if rnd.random() < 0.5:      # ranges that touch
        cuts = [c for a, b in zip(cuts, cuts[1:]) for c in (a, b)]
    rows = [(rnd.randrange(top), a, b - a) for a, b in zip(cuts[::2], cuts[1::2])]
    rnd.shuffle(rows)
    return rows


def damaged(rnd, line):
    if not line:
        return rnd.choice([" ", "x", "1 2 3"])
    i = rnd.randrange(len(line))
    return rnd.choice([line[:i] + rnd.choice(["", " ", "x", "-", ":", "1", "\t"]) + line[i + 1:]] * 3 + ["", "1 2", "1 2 3 4", "seed-to-soil map:", "seeds: 1", "1 2 ٣"])


def almanac(rnd):
    top, overlap = rnd.choice([10, 30, 100]), rnd.random() < 0.33
    kinds = ["seed"] + rnd.sample(part1.KINDS[1:-1], rnd.randint(0, 6)) + ["location"]
    maps = [ranges(rnd, top, overlap) for _ in kinds[1:]]
    ends = [e for _, s, n in maps[0] for e in (s, s + n - 1, s + n, max(s - 1, 0)) if e >= 0]
    seeds = [rnd.choice(ends) if ends and rnd.random() < 0.7 else rnd.randrange(top) for _ in range(rnd.randint(0, 5) if rnd.random() < 0.3 else rnd.randint(1, 3))]
    lines = ["seeds:" + "".join(" %d" % s for s in seeds)]
    for a, b, rows in zip(kinds, kinds[1:], maps):
        lines += ["", "%s-to-%s map:" % (a, b)] + [rnd.choice(["%d %d %d"] * 9 + ["0%d %d %d"]) % r for r in rows]
    if rnd.random() < 0.25:
        i = rnd.randrange(len(lines))
        lines[i] = damaged(rnd, lines[i])
    return rnd.choice(["\n", "\n", "\r\n"]).join(lines) + rnd.choice(["", "\n", "\n\n"])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    want = part1.answer(text)
    got = [subprocess.run(["node", os.path.join(HERE, "..", "js", "part1" + b), path], capture_output=True, text=True, timeout=20).stdout.rstrip("\n") for b in (".js", ".opt.js")]
    if got != [want, want]:
        print("DIFFERENT", got, want, repr(text))
        return ["DIFFERENT"]
    if want.startswith("refused"):
        return ["same refusal"]
    seeds, maps = part1.parse(text)
    if not seeds:
        return ["same, no seed"]
    if any(max(a[1], b[1]) < min(a[1] + a[2], b[1] + b[2]) for rows in maps for k, a in enumerate(rows) for b in rows[:k]):
        return ["same number, ranges overlap"]
    return ["same number, no overlap"] + ["would be wrong: " + name for name, wrong in MISTAKES.items() if str(wrong(seeds, maps)) != want]


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(6) as pool:
        for key, n in sorted(collections.Counter(k for ks in pool.map(run, [(i, almanac(rnd), tmp) for i in range(runs)]) for k in ks).items()):
            print("%4d  %s" % (n, key))
