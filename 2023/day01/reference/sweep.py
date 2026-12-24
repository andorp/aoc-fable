#!/usr/bin/env python3
"""2023 Day 1: random documents, both bundles against the reference, refusals included.

Lines are drawn from letters, digits, number words, punctuation, spaces and some characters outside ASCII (digits of other scripts among them); in about
a third of the documents one line may have no digit. The message has to agree too. Eight at a time, under ten seconds for 300 documents.

    python3 2023/day01/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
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
from part1 import answer  # noqa: E402

BITS = list("abcxyzABC -+.,\"\\$") + ["one", "eight", "zero", "é", "٣", "５", "²", "😀"]


def line(rnd, digits):
    out = [rnd.choice(BITS) for _ in range(rnd.randint(0, 8))]
    for _ in range(digits):
        out.insert(rnd.randint(0, len(out)), rnd.choice("0123456789"))
    return "".join(out)


def document(rnd):
    lines = [line(rnd, rnd.choice([1, 1, 2, 3, 5])) for _ in range(rnd.randint(0, 12))]
    if lines and rnd.random() < 0.33:
        lines[rnd.randrange(len(lines))] = line(rnd, 0)
    return rnd.choice(["\n", "\n", "\r\n"]).join(lines) + rnd.choice(["", "\n", "\n\n"])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    want = answer(text)
    got = [subprocess.run(["node", os.path.join(HERE, "..", "js", b), path], capture_output=True, text=True, timeout=10).stdout.rstrip("\n")
           for b in ("part1.js", "part1.opt.js")]
    if got == [want] * 2:
        return "same refusal" if want.startswith("refused") else "same number"
    print("DIFFERENT", got, want, repr(text))
    return "DIFFERENT"


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        print(dict(collections.Counter(pool.map(run, [(i, document(rnd), tmp) for i in range(runs)]))))
