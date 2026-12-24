#!/usr/bin/env python3
"""2023 Day 5, part 2: random small almanacs with ranges of seeds, through both bundles of part 2.

The oracle is part2.py's `by_hand`, which follows every single seed; part2.py's quick `lowest` and the forward solution in mistakes2.py have to agree with it. On an almanac whose
ranges all have length one, part 2 has to say what part 1's bundle says without the lengths. The maps are sweep.py's: a third of them has lines that may share numbers.
Refusals are counted apart from numbers, so that a right answer that is refused shows.

    python3 2023/day05/reference/sweep2.py [runs] [seed]     # default: 300 1, about 15 s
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
import part2  # noqa: E402
from mistakes2 import MISTAKES  # noqa: E402
from sweep import almanac  # noqa: E402


def in_ranges(rnd, text):
    """the seeds line replaced by one with pairs: a start from part 1's line (next to a border, mostly) or shortly before it, and a length"""
    head, line, rest = text.partition("seeds:")
    values, end, more = rest.partition("\n")
    starts = [int(w) for w in values.split() if w.isascii() and w.isdigit()]
    if head or not line or len(starts) != len(values.split()):
        return text
    one = rnd.random() < 0.2
    ns = [n for s in starts for n in (max(s - rnd.choice([0, 0, 1, 5]), 0), 1 if one else rnd.choice([0, 1, 2, 3, 10, 40]))]
    if ns and rnd.random() < 0.1:
        ns.pop()
    return "seeds:" + "".join(" %d" % n for n in ns) + ("\r" if values.endswith("\r") else "") + end + more


def bundle(name, path):
    return subprocess.run(["node", os.path.join(HERE, "..", "js", name), path], capture_output=True, text=True, timeout=20).stdout.rstrip("\n")


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    want = part2.answer(text, part2.by_hand)
    got = [part2.answer(text), bundle("part2.js", path), bundle("part2.opt.js", path)]
    if got != [want] * 3:
        print("DIFFERENT", got, want, repr(text))
        return ["DIFFERENT"]
    if want.startswith("refused"):
        return ["same refusal"]
    seeds, maps = part1.parse(text)
    if want.startswith("no location"):
        return ["same, no seed"]
    out = ["same number, ranges overlap" if any(max(a[1], b[1]) < min(a[1] + a[2], b[1] + b[2]) for rows in maps for k, a in enumerate(rows) for b in rows[:k]) else "same number, no overlap"]
    if set(seeds[1::2]) == {1}:
        with open(path, "w", newline="") as f:
            f.write("seeds:" + "".join(" %d" % s for s in seeds[::2]) + "\n" + text.replace("\r", "").partition("\n")[2])
        out.append("ranges of one seed: as part 1" if bundle("part1.js", path) == want else "DIFFERENT from part 1")
    return out + ["would be wrong: " + name for name, wrong in MISTAKES.items() if str(wrong(seeds, maps)) != want]


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(6) as pool:
        for key, n in sorted(collections.Counter(k for ks in pool.map(run, [(i, in_ranges(rnd, almanac(rnd)), tmp) for i in range(runs)]) for k in ks).items()):
            print("%4d  %s" % (n, key))
