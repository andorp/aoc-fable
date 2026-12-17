"""Day 9 part 2, reference check: the JavaScript bundles against part2.py on random boards.

Each board is written to a scratch file and run through both bundles
(js/part2.js and js/part2.opt.js, built by scripts/build-js.py). The bundles
don't guess: they answer only when propagation decides every edge. So:
  - part2.py finds one repair with no branch: both bundles print its time;
  - part2.py finds none, or several: both bundles refuse;
  - part2.py finds one repair but needs a branch: both bundles refuse
    (counted apart: the propagation, not the certificate, gave up).
A wrong number from a bundle would be a certificate bug; a refusal where
part2.py answers without branching, a solver bug the certificate caught.

The boards: sweep2.py's random loops (3 to 5 wide) and random boards, 300 in
all. One node process per board and bundle: about half a minute.

    python3 2026/day09/reference/bundles2.py              # from the repository root
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part2 import solve, print_time  # noqa: E402
from sweep2 import random_loop_board, random_board  # noqa: E402

BUNDLES = ['2026/day09/js/part2.js', '2026/day09/js/part2.opt.js']


if __name__ == '__main__':
    rnd = random.Random(9)
    counts = {'answer': 0, 'refused': 0, 'refused, needs a guess': 0}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, 'board')
        for i in range(300):
            rows = random_loop_board(rnd) if i % 2 == 0 else random_board(rnd)
            with open(path, 'w') as f:
                f.write('\n'.join(rows) + '\n')
            sols, branches = solve(rows)
            t = print_time(rows)
            answers = t is not None and t != 'several' and branches == 0
            for bundle in BUNDLES:
                out = subprocess.run(['node', bundle, path], capture_output=True, text=True).stdout.strip()
                ok = out == str(t) if answers else out.startswith('refused')
                if not ok:
                    print('DIFFERENT on', rows, bundle, out, t, branches)
                    sys.exit(1)
            counts['answer' if answers else 'refused' if t is None or t == 'several'
                   else 'refused, needs a guess'] += 1
    print('300 boards, both bundles agree with part2.py:', counts)
