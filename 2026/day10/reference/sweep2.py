"""Day 10 part 2: random regions, both JavaScript bundles against the reference.

What it checks. On random small regions (a crystal border, random crystals inside, so mazes
with loops as well as trees; 1 to 4 robots that often share a maze and get in each other's
way; at least as many shelters as robots, but fewer in one region in ten), every number the
bundles print must be the reference's minimum (`part2.py --bfs`, a breadth-first search over
the robots' joint positions). Part 2's certificate is complete for these: its table holds every
state the search settles below the answer, so a refusal is only right for a region with no
plan. Counts, per region, how often each happens, and how many regions had a maze with a loop
(where the program's letter counts fail their test and it falls back to zeros).

Technique: one file per region in a temporary directory, `node` on each bundle. About 0.1 s
per run.

Run from the repository root (after scripts/build-js.py 2026/day10):
    python3 2026/day10/reference/sweep2.py          # 300 regions, seed 10
    python3 2026/day10/reference/sweep2.py 1000 7   # 1000 regions, seed 7
"""
import os, random, subprocess, sys, tempfile

sys.argv, args = sys.argv[:1], sys.argv[1:]
N = int(args[0]) if args else 300
random.seed(int(args[1]) if len(args) > 1 else 10)

here = os.path.dirname(os.path.abspath(__file__))
ref = os.path.join(here, "part2.py")
bundles = [os.path.join(here, "..", "js", f) for f in ("part2.js", "part2.opt.js")]


def region():
    k = random.randint(1, 4)
    # as many shelters as robots or more, except one region in ten (unsolvable on purpose)
    s = random.randint(1, k - 1) if k > 1 and random.random() < 0.1 else random.randint(k, k + 2)
    free = []
    while len(free) < k + s:  # room for every robot and shelter
        h, w = random.randint(1, 5), random.randint(2, 8)
        cells = [[("#" if random.random() < 0.25 else ".") for c in range(w)] for r in range(h)]
        free = [(r, c) for r in range(h) for c in range(w) if cells[r][c] == "."]
    random.shuffle(free)
    for r, c in free[:k]:
        cells[r][c] = "@"
    for r, c in free[k:k + s]:
        cells[r][c] = "S"
    rows = ["#" * (w + 2)] + ["#" + "".join(row) + "#" for row in cells] + ["#" * (w + 2)]
    return "\n".join(rows) + "\n"


def looped(text):
    """Does an open 2x2 block or a longer cycle exist? (open tiles minus edges, per component)"""
    g = text.split("\n")
    opened = {(r, c) for r, row in enumerate(g) for c, ch in enumerate(row) if ch != "#"}
    edges = sum(((r, c + 1) in opened) + ((r + 1, c) in opened) for r, c in opened)
    seen, comps = set(), 0
    for p in opened:
        if p in seen:
            continue
        comps += 1
        todo = [p]
        seen.add(p)
        while todo:
            r, c = todo.pop()
            for q in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if q in opened and q not in seen:
                    seen.add(q)
                    todo.append(q)
    return edges > len(opened) - comps


def out(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout.strip().splitlines()[-1]


tally = {"answered": 0, "refused (solvable)": 0, "refused (unsolvable)": 0, "WRONG": 0, "bundles differ": 0, "with a loop": 0}
with tempfile.TemporaryDirectory() as d:
    for i in range(N):
        path = os.path.join(d, f"r{i}")
        text = region()
        open(path, "w").write(text)
        tally["with a loop"] += looped(text)
        want = out(["python3", ref, path, "--bfs"])
        got = [out(["node", b, path]) for b in bundles]
        if got[0] != got[1]:
            tally["bundles differ"] += 1
            print(f"bundles differ on\n{text}{got}")
        elif got[0] == want:
            tally["answered"] += 1
        elif got[0].startswith("refused"):
            tally["refused (unsolvable)" if "unsolvable" in want else "refused (solvable)"] += 1
            if "unsolvable" not in want:
                print(f"refused a solvable region\n{text}reference: {want}")
        else:
            tally["WRONG"] += 1
            print(f"WRONG on\n{text}bundles: {got[0]}, reference: {want}")
print(N, "regions:", tally)
sys.exit(1 if tally["WRONG"] or tally["bundles differ"] or tally["refused (solvable)"] else 0)
