#!/usr/bin/env python3
"""2024 Day 25: random small inputs, both bundles against the reference.

Half of the texts are right, with few or many low heights; the other half have one character changed, a line lost or a line doubled. There the reference
says whether the text still is a list of schematics (it reads the text by a regular shape, not by printing back). Wrong answers, and refusals of what
the reference reads, are counted apart. Eight at a time.

    python3 2024/day25/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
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
from gen import make  # noqa: E402
from part1 import answer  # noqa: E402


def spoil(rnd, text):
    how = rnd.choice(["character", "lost", "doubled"])
    if how == "character":
        i = rnd.randrange(len(text))
        return text if text[i] == "\n" else text[:i] + {"#": ".", ".": "#"}[text[i]] + text[i + 1:]
    lines = text.split("\n")
    i = rnd.randrange(len(lines) - 1)
    return "\n".join(lines[:i] + ([] if how == "lost" else [lines[i]] * 2) + lines[i + 1:])


def run(job):
    i, text, tmp = job
    want = answer(text)
    path = os.path.join(tmp, str(i))
    with open(path, "w") as f:
        f.write(text)
    outs = [subprocess.run(["node", os.path.join(HERE, "..", "js", b), path], capture_output=True, text=True, timeout=10).stdout.strip()
            for b in ("part1.js", "part1.opt.js")]
    got = ["refused" if o.startswith("refused") else o for o in outs]
    if got == [want] * 2:
        return "refused, both" if want == "refused" else "same number"
    kind = "refused, though the reference reads it" if "refused" in got else "WRONG"
    print(kind, outs, want, repr(text))
    return kind


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    texts = []
    for i in range(runs):
        text = make(rnd, rnd.randint(0, 8), rnd.randint(1, 8), rnd.choice([2, 3, 4, 5]))
        texts.append(text if i % 2 else spoil(rnd, text))
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        print(dict(collections.Counter(pool.map(run, [(i, t, tmp) for i, t in enumerate(texts)]))))
