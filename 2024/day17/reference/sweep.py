"""2024 Day 17: random programs, both bundles against the interpreter of part1.py.

    python3 2024/day17/reference/sweep.py [files] [seed]     # default: 300 files, about 25 seconds

Half of the programs are a loop as in the puzzle (random instructions, a division of A by 2 to 8, an output, `3,0` at the end), so that they halt with
some output; half are 0 to 14 random numbers, where jumps to odd places, the reserved operand, a missing operand and endless
loops are common. Registers are up to 2^70. The sweep says how often each outcome occurred: refusals are part of the comparison.
"""
import collections
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import Refused, run


def register(rng):
    return rng.choice([0, rng.randrange(8), rng.randrange(1 << 12), rng.randrange(1 << 70)])


def make(rng):
    if rng.random() < 0.5:
        body = [[rng.choice([1, 2, 4, 5, 6, 7]), rng.randrange(7)] for _ in range(rng.randint(1, 6))] + [[0, rng.randint(1, 3)], [5, rng.randrange(7)]]
        rng.shuffle(body)
        prog = [x for pair in body for x in pair] + [3, 0]
    else:
        prog = [rng.randrange(8) for _ in range(rng.randint(0, 14))]
    return register(rng), register(rng), register(rng), prog


def check(case):
    a, b, c, prog = case
    try:
        want = ",".join(map(str, run(a, b, c, prog)[0]))
        kind = "with output" if want else "no output"
    except Refused as e:
        want = kind = "refused: " + {"combo operand 7": "combo operand 7 is reserved", "no operand": "an opcode at the end of the program has no operand"}.get(str(e), str(e))
    bad = []
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("Register A: %d\nRegister B: %d\nRegister C: %d\n\nProgram: %s\n" % (a, b, c, ",".join(map(str, prog))))
        f.flush()
        for bundle in ("part1.js", "part1.opt.js"):
            try:
                r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle), f.name], capture_output=True, text=True, timeout=10)
            except subprocess.TimeoutExpired:
                bad.append((bundle, case, "nothing after 10 seconds", want))
                continue
            got = r.stdout.rstrip("\n") if r.returncode == 0 else r.stderr.strip()[:200]
            if got != want:
                bad.append((bundle, case, got, want))
    return kind, bad


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ProcessPoolExecutor(4) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)], chunksize=4))
    bad = [b for r in results for b in r[1]]
    print(files, "programs:", ", ".join("%d %s" % (n, k) for k, n in collections.Counter(r[0] for r in results).most_common()))
    print("runs that differ:", len(bad), "of", 2 * files)
    for b in bad[:3]:
        print("  ", b)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
