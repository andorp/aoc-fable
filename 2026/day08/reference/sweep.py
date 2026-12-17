"""Day 8: random comparison of the JavaScript bundles with the references.

Runs 2026/day08/js/part2.js and part2.opt.js (alternately) on random seeds,
starts, offsets and lengths, and compares with part2.py; then checks
part2.py against part1.py (the literal process) on positions up to 3,000.
Run from the repository root after scripts/build-js.py 2026/day08:

    python3 2026/day08/reference/sweep.py [runs]           # default 150
"""
import os
import random
import subprocess
import sys
import tempfile

import part1
import part2

runs = int(sys.argv[1]) if len(sys.argv) > 1 else 150
random.seed(8)
bad = 0
with tempfile.TemporaryDirectory() as tmp:
    path = os.path.join(tmp, 'in')
    for it in range(runs):
        seed = ''.join(random.choice('abcdefghijklmnopqrstuvwxyz') for _ in range(random.randint(2, 12)))
        start = random.choice([random.randint(1, 3000), random.randint(1, 10**6), random.randint(1, 10**15)])
        offset = random.choice([0, 10**14, random.randint(0, 10**20), 10**30])
        length = random.randint(0, 20)
        with open(path, 'w') as f:
            f.write(f"Seed: {seed}\nPassword start: {start}\nPassword length: {length}\n")
        bundle = '2026/day08/js/part2.js' if it % 2 else '2026/day08/js/part2.opt.js'
        out = subprocess.run(['node', bundle, path, str(offset)], capture_output=True, text=True).stdout.strip()
        ref = part2.password(seed, start + offset, length)
        if out != ref:
            bad += 1
            print('DIFF', bundle, seed, start, offset, length, out, ref)
print(runs, 'bundle runs,', bad, 'differences')

for seed in ['ab', 'abc', 'abcde', 'kfzmrhgx']:
    assert part1.password(seed, 1, 3000) == part2.password(seed, 1, 3000), seed
print('part2.py agrees with part1.py on positions 0..2999 for 4 seeds')
