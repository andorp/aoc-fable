"""Day 11 part 1: random programs, both JavaScript bundles against the reference.

What it checks. Random software of 1 to 40 instructions, run on a random item number: both bundles
must print what part1.py prints. Conditions compare with a number at or next to the value `acc` has
when the instruction comes (the puzzle's input never compares equal numbers), so `<` and `<=` give
different answers. One program in five gets a damaged line (a character dropped, doubled or
replaced); then the reference decides whether it is still an instruction, and a bundle must refuse
exactly when it does.

Technique: one file per program in a temporary directory, `node` on each bundle, a few at a time.

Run from the repository root (after scripts/build-js.py 2026/day11):
    python3 2026/day11/reference/sweep.py          # 300 programs, seed 11
    python3 2026/day11/reference/sweep.py 1000 7   # 1000 programs, seed 7
"""
import os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

import part1

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
random.seed(int(sys.argv[2]) if len(sys.argv) > 2 else 11)
BUNDLES = ["2026/day11/js/part1.js", "2026/day11/js/part1.opt.js"]


def software(item):
    size, lines, acc, edges = 10 ** random.randint(1, 18), [], item, 0
    for _ in range(random.randint(1, 40)):
        x = random.randint(-size, size)
        line = random.choice([f"acc = acc + {x}", f"acc = {x} - acc"])
        if random.random() < 0.6:
            y = acc + random.choice([0, 0, 1, -1, random.randint(-size, size)])
            edges += y == acc
            line += f" if acc {random.choice('<>')} {y}"
        lines.append(line)
        acc = part1.locate([line], acc)
    return lines, edges


def damage(line):
    i = random.randrange(len(line))
    return line[:i] + random.choice(["", line[i] * 2, random.choice("0123456789-+<>= x")]) + line[i + 1:]


jobs, edges = [], 0
for _ in range(N):
    item = random.randint(-3000, 3000)
    lines, e = software(item)
    edges += e
    if random.random() < 0.2:
        k = random.randrange(len(lines))
        lines[k] = damage(lines[k])
    read = part1.program("\n".join(lines))
    jobs.append((lines, item, str(part1.locate(read, item)) if read else "refused"))

with tempfile.TemporaryDirectory() as d:
    def run(job):
        k, (lines, item, want) = job
        path = os.path.join(d, str(k))
        with open(path, "w") as f:
            f.write("\n".join(lines) + "\n")
        got = [subprocess.run(["node", b, path, str(item)], capture_output=True, text=True).stdout.strip() for b in BUNDLES]
        return [g for g in got if (g.split(":")[0] if want == "refused" else g) != want]

    with ThreadPoolExecutor(4) as pool:
        bad = [(j, g) for j, g in zip(jobs, pool.map(run, enumerate(jobs))) if g]
for (lines, item, want), got in bad:
    print("WRONG", item, want, got, *lines, sep="\n  ")
print(f"{N} programs, {sum(w == 'refused' for _, _, w in jobs)} of them refused, {edges} comparisons of equal numbers: {len(bad)} wrong")
sys.exit(1 if bad else 0)
