"""2024 Day 7: a random sweep, both bundles of both parts against the references (part1.py, part2.py).

Each instance is 20 random equations of 1 to 8 numbers. The numbers lean on the edge cases of the search: 0 (every
value times 0 is 0, and || 0 is a factor of ten), 1 (t - 1 and t / 1 both apply) and small values, with a few large
ones (up to 10^15, so that the binary arithmetic carries). One number in twenty is written with a leading zero
("05"), which || counts as a digit. The test value is, by turns, the value of a random placement of +, * and ||
(a true line for part 2, and for part 1 when no || was drawn), that value plus or minus one (usually false), one of
the numbers (t = n, where t - n = 0), random digits followed by the last number's (so the remainder of || matches
and the quotient must fail), or random. Every instance goes to both parts. Counts per part: both answered alike,
refused by the bundle (a valid input refused: a defect of completeness), and different numbers. How many lines
each part's reference found true is printed too, so a sweep that tests only one side shows.

    python3 2024/day07/reference/sweep.py [N]       # N instances, default 300
"""
import random
import subprocess
import sys
import tempfile

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
DAY = "2024/day07"
sys.path.insert(0, DAY + "/reference")
import part1  # noqa: E402
import part2  # noqa: E402


def word(rng):
    r = rng.random()
    if r < 0.15:
        x = 0
    elif r < 0.35:
        x = 1
    elif r < 0.9:
        x = rng.randint(2, 12)
    else:
        x = rng.randint(13, 10 ** 15)
    return ("0" if rng.random() < 0.05 else "") + str(x)


def equation(rng):
    ws = [word(rng) for _ in range(rng.randint(1, 8))]
    v = int(ws[0])
    for w in ws[1:]:
        o = rng.randrange(3)
        v = v + int(w) if o == 0 else v * int(w) if o == 1 else int(str(v) + w)
    kind = rng.randrange(5)
    if kind == 0:
        t = v
    elif kind == 1:
        t = max(0, v + rng.choice((-1, 1)))
    elif kind == 2:
        t = int(rng.choice(ws))
    elif kind == 3:
        t = int(str(rng.randint(0, 60)) + ws[-1])
    else:
        t = rng.randint(0, 200)
    return "%d: %s" % (t, " ".join(ws))


counts = {p: {"same": 0, "bundle refused": 0, "differ": 0} for p in (1, 2)}
lines = 0
true_lines = {1: 0, 2: 0}
for seed in range(N):
    rng = random.Random(seed)
    eqs = [equation(rng) for _ in range(20)]
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
        f.write("\n".join(eqs) + "\n")
        path = f.name
    for e in eqs:
        t, rest = e.split(":")
        lines += 1
        true_lines[1] += part1.possible(int(t), [int(w) for w in rest.split()])
        true_lines[2] += part2.possible(int(t), rest.split())
    for p in (1, 2):
        want = subprocess.run(["python3", DAY + "/reference/part%d.py" % p, path], capture_output=True, text=True).stdout.strip()
        for bundle in ("js/part%d.js" % p, "js/part%d.opt.js" % p):
            got = subprocess.run(["node", DAY + "/" + bundle, path], capture_output=True, text=True).stdout.strip()
            kind = "same" if got == want else ("bundle refused" if got.startswith("refused") else "differ")
            counts[p][kind] += 1
            if kind != "same":
                print(kind, bundle, seed, repr(got), repr(want))
for p in (1, 2):
    print("part %d: " % p + ", ".join("%d %s" % (v, k) for k, v in counts[p].items()) + "; %d lines, %d of them true" % (lines, true_lines[p]))
