"""2024 Day 17, part 2: random loops, both bundles against a search through every A.

    python3 2024/day17/reference/sweep2.py [files] [seed]     # default: 300 files

Every program is a loop of the solvable shape: random instructions, one `0,3`, one output, `3,0` at the end. A third have 6 numbers, a third 8, a third 10 to 16.
With 6 or 8 numbers every A below 8^length is tried (a larger A prints more numbers than the program has), all at once with numpy: no digit by digit
search and no assumption about B and C. Longer ones are compared with part2.py where it doesn't refuse. The sweep counts how often a value
exists, and lists refusals of the bundles separately: a refusal is not a wrong answer, but there should be few.
"""
import collections
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import Refused
from part2 import lowest, reads_old


def brute(b0, c0, prog):
    """The lowest A in 1 .. 8^length - 1 whose output is prog, or None. An A leaves as soon as it prints a wrong number."""
    body = list(zip(prog[:-2:2], prog[1:-2:2]))
    start = np.arange(1, 8 ** len(prog), dtype=np.int64)
    a, b, c = start.copy(), np.full_like(start, b0), np.full_like(start, c0)
    for i, want in enumerate(prog):
        for op, x in body:
            v = [0, 1, 2, 3, a, b, c][x] if x < 7 else None
            if op == 1:
                b = b ^ x
            elif op == 4:
                b = b ^ c
            elif op == 2:
                b = np.broadcast_to(np.asarray(v) % 8, a.shape).copy()
            elif op == 5:
                on = np.broadcast_to(np.asarray(v) % 8 == want, a.shape)
                start, a, b, c = start[on], a[on], b[on], c[on]
            else:
                q = a >> np.minimum(v, 62)
                if op == 0:
                    a = q
                elif op == 6:
                    b = q
                else:
                    c = q
        on = (a == 0) if i == len(prog) - 1 else (a != 0)
        start, a, b, c = start[on], a[on], b[on], c[on]
        if not len(start):
            return None
    return int(start[0])


def make(rng):
    extra = rng.choice([0, 1, 1, rng.randint(2, 5)])
    if extra >= 2 and rng.random() < 0.7:      # like the puzzle's input: B set from A first, so that nothing old is read
        rest = [[rng.choice([1, 4, 7, 7]), rng.choice([1, 2, 3, 4, 5])] for _ in range(extra - 1)] + [[0, 3], [5, rng.choice([4, 5, 5, 6])]]
        rng.shuffle(rest)
        body = [[2, 4]] + rest
    else:
        body = [[rng.choice([1, 2, 4, 6, 7]), rng.randrange(7)] for _ in range(extra)] + [[0, 3], [5, rng.randrange(7)]]
        rng.shuffle(body)
    old = lambda: rng.choice([0, rng.randrange(8), rng.randrange(1 << 60)])
    return old(), old(), [x for pair in body for x in pair] + [3, 0]


def check(case):
    b, c, prog = case
    try:
        n = brute(b, c, prog) if len(prog) <= 8 else lowest(b, c, prog)
        want = "no value of A works" if n is None else str(n)
    except Refused:
        return "not compared", [], []
    bad, refused = [], []
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("Register A: 1\nRegister B: %d\nRegister C: %d\n\nProgram: %s\n" % (b, c, ",".join(map(str, prog))))
        f.flush()
        for bundle in ("part2.js", "part2.opt.js"):
            try:
                r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle), f.name], capture_output=True, text=True, timeout=20)
                got = r.stdout.rstrip("\n") if r.returncode == 0 else r.stderr.strip()[:200]
            except subprocess.TimeoutExpired:
                got = "nothing after 20 seconds"
            if got.startswith("refused"):
                refused.append((bundle, case, got, want))
            elif got != want:
                bad.append((bundle, case, got, want))
    return ("%s numbers: " % (len(prog) if len(prog) <= 8 else "10-16")) + ("a value" if n else "no value"), bad, refused


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ProcessPoolExecutor(4) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)], chunksize=4))
    for k, n in sorted(collections.Counter(r[0] for r in results).items()):
        print("%5d  %s" % (n, k))
    bad = [x for r in results for x in r[1]]
    refused = [x for r in results for x in r[2]]
    fresh = [x for x in refused if not reads_old(x[1][2])]
    print("wrong:", len(bad), " refused:", len(refused), "(%d where no round reads an old B or C)" % len(fresh), " runs:", 2 * sum(r[0] != "not compared" for r in results))
    for x in bad[:3] + fresh[:3]:
        print("  ", x)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
