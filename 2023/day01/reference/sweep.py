#!/usr/bin/env python3
"""2023 Day 1: random documents, both bundles of both parts against the references, refusals included.

Lines are drawn from letters, digits, number words, punctuation, spaces and some characters outside ASCII (digits of other scripts among them); in about
a third of the documents one line has no digit character. The message has to agree too. For part 2 it counts the documents whose sum depends on
digits that share letters. Eight at a time, under half a minute for 300 documents.

    python3 2023/day01/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
"""
import collections
import os
import random
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part1  # noqa: E402
import part2  # noqa: E402

BITS = list("abcxyzABC -+.,\"\\$") + ["one", "eight", "zero", "twone", "oneight", "eighthree", "sevenine", "four", "five", "six", "thre", "é", "٣", "５", "²", "😀"]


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


def shares(text):
    """does a search for non-overlapping spellings read another last digit?"""
    rx = re.compile("|".join(part2.VALUE))
    return any(m and part2.VALUE[m[-1]] != part2.by_index(line) % 10 for line in text.split("\n") for m in [rx.findall(line)])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    out = []
    for name, ref in (("part1", part1), ("part2", part2)):
        want = ref.answer(text)
        got = [subprocess.run(["node", os.path.join(HERE, "..", "js", name + b), path], capture_output=True, text=True, timeout=10).stdout.rstrip("\n")
               for b in (".js", ".opt.js")]
        if got != [want] * 2:
            print("DIFFERENT", name, got, want, repr(text))
            out.append(name + " DIFFERENT")
        else:
            out.append(name + (" same refusal" if want.startswith("refused") else " same number"))
            if name == "part2" and out[-1].endswith("number") and shares(text):
                out.append("part2 sum depends on shared letters")
    return out


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        jobs = [(i, document(rnd), tmp) for i in range(runs)]
        for key, n in sorted(collections.Counter(k for ks in pool.map(run, jobs) for k in ks).items()):
            print("%4d  %s" % (n, key))
