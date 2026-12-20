"""2024 Day 7: a random sweep, both bundles of part 1 against the reference (part1.py).

Each instance is 20 random equations of 1 to 8 numbers. The numbers lean on the edge cases of the search: 0 (every
value times 0 is 0), 1 (t - 1 and t / 1 both apply) and small values, with a few large ones (up to 10^15, so that
the binary arithmetic carries). The test value is, by turns, the value of a random placement (a true line), that
value plus or minus one (usually false), one of the numbers (t = n, where t - n = 0), or random. Counts: both
answered alike, refused by the bundle (a valid input refused: a defect of completeness), and different numbers.
How many lines were true is printed too, so a sweep that tests only one side shows.

    python3 2024/day07/reference/sweep.py [N]       # N instances, default 300
"""
import itertools
import random
import subprocess
import sys
import tempfile

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
DAY = "2024/day07"


def number(rng):
    r = rng.random()
    if r < 0.15:
        return 0
    if r < 0.35:
        return 1
    if r < 0.9:
        return rng.randint(2, 12)
    return rng.randint(13, 10 ** 15)


def possible(t, ns):
    for ops in itertools.product((0, 1), repeat=len(ns) - 1):
        v = ns[0]
        for o, x in zip(ops, ns[1:]):
            v = v + x if o == 0 else v * x
        if v == t:
            return True
    return False


def equation(rng):
    ns = [number(rng) for _ in range(rng.randint(1, 8))]
    v = ns[0]
    for x in ns[1:]:
        v = v + x if rng.random() < 0.5 else v * x
    kind = rng.randrange(4)
    if kind == 0:
        t = v
    elif kind == 1:
        t = max(0, v + rng.choice((-1, 1)))
    elif kind == 2:
        t = rng.choice(ns)
    else:
        t = rng.randint(0, 200)
    return "%d: %s" % (t, " ".join(map(str, ns)))


counts = {"same": 0, "bundle refused": 0, "differ": 0}
lines = true_lines = 0
for seed in range(N):
    rng = random.Random(seed)
    eqs = [equation(rng) for _ in range(20)]
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
        f.write("\n".join(eqs) + "\n")
        path = f.name
    want = subprocess.run(["python3", DAY + "/reference/part1.py", path], capture_output=True, text=True).stdout.strip()
    for e in eqs:
        t, rest = e.split(":")
        lines += 1
        true_lines += possible(int(t), [int(w) for w in rest.split()])
    for bundle in ("js/part1.js", "js/part1.opt.js"):
        got = subprocess.run(["node", DAY + "/" + bundle, path], capture_output=True, text=True).stdout.strip()
        kind = "same" if got == want else ("bundle refused" if got.startswith("refused") else "differ")
        counts[kind] += 1
        if kind != "same":
            print(kind, bundle, seed, repr(got), repr(want))
print(", ".join("%d %s" % (v, k) for k, v in counts.items()) + "; %d lines, %d of them true" % (lines, true_lines))
