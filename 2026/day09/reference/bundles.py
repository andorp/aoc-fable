"""Day 9, reference check: the JavaScript bundles against part1.py on random boards.

Each board is written to a scratch file and run through both bundles
(js/part1.js and js/part1.opt.js, built by scripts/build-js.py). Where
part1.py answers, both bundles must print the same number; where part1.py
finds a contradiction, both must refuse. A refusal on a board part1.py
answers would mean the sweeps missed a deduction (the certificate refusing
an incomplete answer); none is expected.

The boards: 150 random square boards (1 to 7 wide) and 150 square windows
of the input (1 to 12 wide, traces damaged at random), as in sweep.py.
One node process per board and bundle: about half a minute.

    python3 2026/day09/reference/bundles.py               # from the repository root
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import SHAPES, print_time  # noqa: E402

BUNDLES = ['2026/day09/js/part1.js', '2026/day09/js/part1.opt.js']


def rows_of(path):
    return [line for line in open(path).read().splitlines() if line]


def boards(rnd):
    for i in range(150):
        n = rnd.randint(1, 7)
        weights = rnd.choice([(8, 1, 1), (2, 1, 1), (1, 1, 0)])
        chars = rnd.choices(['.', '#', 'T'], weights=weights, k=n * n)
        yield [''.join(rnd.choice('|-F7LJ') if ch == 'T' else ch for ch in chars[r * n:(r + 1) * n])
               for r in range(n)]
    big = rows_of('2026/day09/input')
    for i in range(150):
        n = rnd.randint(1, 12)
        r0, c0 = rnd.randint(0, len(big) - n), rnd.randint(0, len(big) - n)
        p = rnd.random()
        yield [''.join('.' if ch in SHAPES and rnd.random() < p else ch for ch in big[r][c0:c0 + n])
               for r in range(r0, r0 + n)]


if __name__ == '__main__':
    rnd = random.Random(9)
    counts = {'answer': 0, 'refused': 0}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, 'board')
        for rows in boards(rnd):
            with open(path, 'w') as f:
                f.write('\n'.join(rows) + '\n')
            t = print_time(rows)
            for bundle in BUNDLES:
                out = subprocess.run(['node', bundle, path], capture_output=True, text=True).stdout.strip()
                ok = out.startswith('refused') if t is None else out == str(t)
                if not ok:
                    print('DIFFERENT on', rows, bundle, out, t)
                    sys.exit(1)
            counts['refused' if t is None else 'answer'] += 1
    print('300 boards, both bundles agree with part1.py:', counts)
