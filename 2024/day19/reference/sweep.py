#!/usr/bin/env python3
"""2024 Day 19: random small inputs, both bundles against the reference, and the reference against the definition.

The definition, for designs of up to 7 stripes: every row of towels is laid out, and the design is looked up among them. Refusals are counted apart
from wrong answers (none is expected), and a run may take ten seconds. Runs eight at a time.

    python3 2024/day19/reference/sweep.py [runs] [seed]     # default: 200 runs, seed 1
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
from part1 import possible  # noqa: E402

LONGEST = 7


def all_rows(towels):
    """every sequence of at most LONGEST stripes that some row of towels lays"""
    done, new = {""}, {""}
    while new:
        new = {a + t for a in new for t in towels if len(a + t) <= LONGEST} - done
        done |= new
    return done


def make(rnd):
    letters = rnd.choice(["rg", "rgb", "wubrg"])
    word = lambda n: "".join(rnd.choice(letters) for _ in range(n))
    towels = [word(rnd.choice([1, 2, 2, 3, 3, 4])) for _ in range(rnd.randint(1, 7))]
    designs = []
    for _ in range(rnd.randint(1, 8)):
        d = "".join(rnd.choice(towels) for _ in range(rnd.randint(1, 4)))
        designs.append(d[:LONGEST] if rnd.random() < 0.6 else word(rnd.randint(1, LONGEST)))
    return towels, designs


def run(job):
    i, towels, designs, tmp = job
    want = [possible(towels, d) for d in designs]
    rows = all_rows(towels)
    assert want == [d in rows for d in designs], (towels, designs)
    path = os.path.join(tmp, str(i))
    with open(path, "w") as f:
        f.write(", ".join(towels) + "\n\n" + "\n".join(designs) + "\n")
    outs = [subprocess.run(["node", os.path.join(HERE, "..", "js", b), path], capture_output=True, text=True, timeout=10).stdout.strip()
            for b in ("part1.js", "part1.opt.js")]
    kind = "same" if outs == [str(sum(want))] * 2 else ("refused" if any(o.startswith("refused") for o in outs) else "WRONG")
    if kind != "same":
        print(kind, outs, sum(want), towels, designs)
    return kind, sum(want), len(want)


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        results = list(pool.map(run, [(i, *make(rnd), tmp) for i in range(runs)]))
    print(dict(collections.Counter(r[0] for r in results)), "possible:", sum(r[1] for r in results), "of", sum(r[2] for r in results), "designs")
