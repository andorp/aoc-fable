"""Day 10 part 1: random regions, both JavaScript bundles against the reference.

What it checks. On random small regions (a crystal border, random crystals inside, 1 to 3
robots and at least as many shelters, but fewer in one region in ten; robots often share a
corridor, and crystals sometimes cut a robot off from every shelter), every number the bundles
print must be the reference's minimum (`part1.py`, a breadth-first search over the robots'
configurations). A bundle may refuse (its plan walks robots down one at a time and can get in
its own way, and its lower bound ignores the other robots), but it must never print a
different number, and the two bundles must print the same. Counts, per region, how often
each happens.

Technique: one file per region in a temporary directory, `node` on each bundle. About 0.05 s
per run.

Run from the repository root (after scripts/build-js.py 2026/day10):
    python3 2026/day10/reference/sweep.py          # 300 regions, seed 10
    python3 2026/day10/reference/sweep.py 1000 7   # 1000 regions, seed 7
"""
import os, random, subprocess, sys, tempfile

sys.argv, args = sys.argv[:1], sys.argv[1:]
N = int(args[0]) if args else 300
random.seed(int(args[1]) if len(args) > 1 else 10)

here = os.path.dirname(os.path.abspath(__file__))
ref = os.path.join(here, "part1.py")
bundles = [os.path.join(here, "..", "js", f) for f in ("part1.js", "part1.opt.js")]


def region():
    k = random.randint(1, 3)
    # as many shelters as robots or more, except one region in ten (unsolvable on purpose)
    s = random.randint(1, k - 1) if k > 1 and random.random() < 0.1 else random.randint(k, 3)
    free = []
    while len(free) < k + s:  # room for every robot and shelter
        h, w = random.randint(1, 4), random.randint(2, 7)
        cells = [[("#" if random.random() < 0.15 else ".") for c in range(w)] for r in range(h)]
        free = [(r, c) for r in range(h) for c in range(w) if cells[r][c] == "."]
    random.shuffle(free)
    for r, c in free[:k]:
        cells[r][c] = "@"
    for r, c in free[k:k + s]:
        cells[r][c] = "S"
    rows = ["#" * (w + 2)] + ["#" + "".join(row) + "#" for row in cells] + ["#" * (w + 2)]
    return "\n".join(rows) + "\n"


def out(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout.strip().splitlines()[-1]


tally = {"answered": 0, "refused (solvable)": 0, "refused (unsolvable)": 0, "WRONG": 0, "bundles differ": 0}
with tempfile.TemporaryDirectory() as d:
    for i in range(N):
        path = os.path.join(d, f"r{i}")
        text = region()
        open(path, "w").write(text)
        want = out(["python3", ref, path])
        got = [out(["node", b, path]) for b in bundles]
        if got[0] != got[1]:
            tally["bundles differ"] += 1
            print(f"bundles differ on\n{text}{got}")
        elif got[0] == want:
            tally["answered"] += 1
        elif got[0].startswith("refused"):
            tally["refused (unsolvable)" if "unsolvable" in want else "refused (solvable)"] += 1
        else:
            tally["WRONG"] += 1
            print(f"WRONG on\n{text}bundles: {got[0]}, reference: {want}")
print(N, "regions:", tally)
sys.exit(1 if tally["WRONG"] or tally["bundles differ"] else 0)
