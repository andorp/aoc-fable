"""Day 11 part 2: random programs, both JavaScript bundles against the reference and brute force.

What it checks, for each program: the bundles print the number part2.py gets backwards, and
part2.py's other method (forwards) gets the same. Two programs in three are small (numbers up to
12, at most 8 instructions): there every location ID from -120 to 120, more than the values can
move, is also run through part 1's reference, one at a time, and the IDs are compared one by one.
The rest have up to 14 instructions with numbers up to 10^18. The item number is the result of
some location ID in four cases out of five, so most answers are not 0. Three more jobs run 4,000
instructions whose cuts never cancel: the longest list of jumps the algorithm can be made to keep.

Technique: one file per program in a temporary directory, `node` on each bundle, a few at a time.

Run from the repository root (after scripts/build-js.py 2026/day11):
    python3 2026/day11/reference/sweep2.py          # 300 programs, seed 11
    python3 2026/day11/reference/sweep2.py 1000 7   # 1000 programs, seed 7
"""
import os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

import part1, part2

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
random.seed(int(sys.argv[2]) if len(sys.argv) > 2 else 11)
BUNDLES = ["2026/day11/js/part2.js", "2026/day11/js/part2.opt.js"]


def software(size, most):
    lines = []
    for _ in range(random.randint(1, most)):
        x = random.randint(-size, size)
        line = random.choice([f"acc = acc + {x}", f"acc = {x} - acc"])
        if random.random() < 0.75:
            line += f" if acc {random.choice('<>')} {random.randint(-size, size)}"
        lines.append(line)
    return lines


jobs, wrong, zero, brute = [], [], 0, 0
for n in range(N):
    small = n % 3 < 2
    size = 12 if small else 10 ** random.randint(2, 18)
    lines = software(size, 8 if small else 14)
    item = random.randint(-size, size)
    if random.random() < 0.8:
        item = part1.locate(lines, item)
    runs = part2.backward(lines, item)
    want = sum(b - a + 1 for a, b in runs)
    zero += want == 0
    if part2.forward(lines, item) != want:
        wrong.append((lines, item, want, "forward"))
    if small:
        brute += 1
        if [x for x in range(-120, 121) if part1.locate(lines, x) == item] != [x for a, b in runs for x in range(a, b + 1)]:
            wrong.append((lines, item, want, "brute force"))
    jobs.append((lines, item, want))

# Wide software: 4,000 cuts far apart leave 8,000 jumps that never cancel (a recursion over the jumps
# overflows node's stack here; the input never has more than 123).
wide = [f"acc = acc + 1 if acc < {1000 * k}" for k in range(1, 4001)]
for item in (2026, 4_000_000, 5_000_000):
    jobs.append((wide, item, part2.count(wide, item)))

with tempfile.TemporaryDirectory() as d:
    def run(job):
        k, (lines, item, want) = job
        path = os.path.join(d, str(k))
        with open(path, "w") as f:
            f.write("\n".join(lines) + "\n")
        got = [subprocess.run(["node", b, path, str(item)], capture_output=True, text=True).stdout.strip() for b in BUNDLES]
        return [g for g in got if g != str(want)]

    with ThreadPoolExecutor(4) as pool:
        wrong += [(*j, g) for j, g in zip(jobs, pool.map(run, enumerate(jobs))) if g]
for lines, item, want, got in wrong:
    print("WRONG", item, want, got, *lines[:40], sep="\n  ")
print(f"{N} programs and 3 wide ones, {brute} of them also by brute force, {zero} with no location ID, largest count {max(w for _, _, w in jobs)}: {len(wrong)} wrong")
sys.exit(1 if wrong else 0)
