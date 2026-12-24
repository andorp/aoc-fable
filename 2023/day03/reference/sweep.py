#!/usr/bin/env python3
"""2023 Day 3: random schematics, both bundles against the reference, refusals included.

Small schematics, some with rows of different lengths, dense enough that numbers touch symbols from every side. In about a tenth of them one character is damaged.
Every schematic goes to both parts; in half of them nearly all symbols are `*`, for part 2. A brute force (mistakes.py, mistakes2.py) has to agree with the reference too. At the end it
counts how many sums each mistake of these two files would have changed.

    python3 2023/day03/reference/sweep.py [runs] [seed]     # default: 800 runs, seed 1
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
import mistakes  # noqa: E402
import mistakes2  # noqa: E402

PARTS = [("part1", part1.answer, mistakes.by_digits, mistakes.RULES), ("part2", part2.answer, mistakes2.by_walk, mistakes2.RULES)]


def schematic(rnd):
    width, dots, signs = rnd.randint(1, 12), rnd.randint(1, 12), rnd.choice([0, 1, 1, 2])
    signs_from = rnd.choice([sorted(part1.SYMBOLS), ["*"] * 9 + ["#"]])
    chars = "0123456789" + "." * dots + "".join(rnd.choice(signs_from) for _ in range(signs))
    ragged = rnd.random() < 0.2
    lines = ["".join(rnd.choice(chars) for _ in range(rnd.randint(0, width) if ragged else width)) for _ in range(rnd.randint(0, 8))]
    if lines and rnd.random() < 0.1:
        i = rnd.randrange(len(lines))
        k = rnd.randint(0, len(lines[i]))
        lines[i] = lines[i][:k] + rnd.choice(["x", " ", "٣", "é", "\t"]) + lines[i][k + 1:]
    return rnd.choice(["\n", "\n", "\r\n"]).join(lines) + rnd.choice(["", "\n", "\n\n"])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    return [x for part in PARTS for x in compare(path, text, *part)]


def compare(path, text, name, answer, brute, rules):
    want = answer(text)
    got = [subprocess.run(["node", os.path.join(HERE, "..", "js", name + b), path], capture_output=True, text=True, timeout=10).stdout.rstrip("\n") for b in (".js", ".opt.js")]
    if got != [want, want]:
        print("DIFFERENT", name, got, want, repr(text))
        return ["DIFFERENT"]
    if want.startswith("refused"):
        return [name + " same refusal"]
    lines = part1.lines_of(text)
    if str(brute(lines)) != want:
        print("BRUTE FORCE DIFFERS", name, want, repr(text))
        return ["BRUTE FORCE DIFFERS"]
    return [name + " same sum"] + [name + " same sum, not 0"] * (want != "0") + [name + "   told apart: " + rule for rule, f in rules.items() if str(f(lines)) != want]


def main():
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 800
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(6) as pool:
        counts = collections.Counter(x for out in pool.map(run, [(i, schematic(rnd), tmp) for i in range(runs)]) for x in out)
    for name, n in sorted(counts.items()):
        print("%5d  %s" % (n, name))
    if any(n.isupper() for n in counts):
        sys.exit(1)


if __name__ == "__main__":
    main()
