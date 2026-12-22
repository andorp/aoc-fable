#!/usr/bin/env python3
"""2024 Day 19, part 2: random small inputs, both bundles against the reference, and the reference against the definition.

The definition, for designs of up to 7 stripes: every row of different patterns is laid out, one tuple per row, and the rows are counted by what they lay.
Part 1's reference has to agree on which designs have a way at all. The inputs are those of sweep.py, with a pattern listed twice in a third of them. Refusals are counted apart from wrong answers (none is expected), and a run may take ten
seconds. Runs eight at a time.

    python3 2024/day19/reference/sweep2.py [runs] [seed]     # default: 200 runs, seed 1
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
from part2 import count  # noqa: E402
from sweep import LONGEST, make  # noqa: E402


def rows_by_text(towels):
    """how many rows of patterns lay each text of at most LONGEST stripes"""
    found, new = {()}, {()}
    while new:
        new = {row + (t,) for row in new for t in set(towels) if len("".join(row)) + len(t) <= LONGEST}
        found |= new
    return collections.Counter("".join(row) for row in found)


def run(job):
    i, towels, designs, tmp = job
    want = [count(towels, d) for d in designs]
    rows = rows_by_text(towels)
    assert want == [rows[d] for d in designs], (towels, designs)
    assert [n > 0 for n in want] == [possible(towels, d) for d in designs], (towels, designs)
    path = os.path.join(tmp, str(i))
    with open(path, "w") as f:
        f.write(", ".join(towels) + "\n\n" + "\n".join(designs) + "\n")
    outs = [subprocess.run(["node", os.path.join(HERE, "..", "js", b), path], capture_output=True, text=True, timeout=10).stdout.strip()
            for b in ("part2.js", "part2.opt.js")]
    kind = "same" if outs == [str(sum(want))] * 2 else ("refused" if any(o.startswith("refused") for o in outs) else "WRONG")
    if kind != "same":
        print(kind, outs, sum(want), towels, designs)
    return kind, max(want), len(set(towels)) < len(towels)


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    jobs = []
    for i in range(runs):
        towels, designs = make(rnd)
        if rnd.random() < 0.33:
            towels.append(rnd.choice(towels))
        jobs.append((i, towels, designs))
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        results = list(pool.map(run, [(*j, tmp) for j in jobs]))
    print(dict(collections.Counter(r[0] for r in results)), "most ways for a design:", max(r[1] for r in results), "inputs with a pattern twice:", sum(r[2] for r in results))
