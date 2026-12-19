"""2025 Day 12: a random sweep of the bundles against the reference, on small regions.

Each input has the example's six shapes and a few regions of 3 to 7 units a side, with counts drawn so that
all three ways of deciding occur: enough boxes, too many cells, and the regions in between, which the program
searches. The bundle prints the proven count first; regions it leaves open (an exhaustive search found no
placement, which is not proven) are counted as not fitting there, as by the reference. So the first number must
equal the reference's, and the open regions are counted separately. The reference runs with `check=True`: a
region decided by a bound is also searched, and the search must agree, so the oracle doesn't rest on the two
shortcuts the program proves.

    python3 2025/day12/reference/sweep.py [n] [seed]     # default 100 inputs, seed 1
"""
import collections
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, "2025/day12/reference")
import part1  # noqa: E402

SHAPES = open("2025/day12/example").read().strip().split("\n\n")[:-1]


def make(rng):
    regions = []
    for _ in range(rng.randint(1, 4)):
        w, h = rng.randint(3, 7), rng.randint(3, 7)
        n = rng.randint(0, max(1, (w * h) // 6))
        counts = [0] * 6
        for _ in range(n):
            counts[rng.randrange(6)] += 1
        regions.append(f"{w}x{h}: " + " ".join(map(str, counts)))
    return "\n\n".join(SHAPES) + "\n\n" + "\n".join(regions) + "\n"


def kind(shapes, w, h, counts):
    """How the program decides a region: the reference's own tests, and its search for the rest."""
    if (w // 3) * (h // 3) >= sum(counts):
        return "by boxes"
    if sum(c * len(s) for c, s in zip(counts, shapes)) > w * h:
        return "by area"
    return "searched, fit" if part1.exact(shapes, w, h, counts) else "searched, no fit"


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    fd, path = tempfile.mkstemp(prefix="day12-sweep-")
    os.close(fd)
    wrong = opened = refused = 0
    kinds = collections.Counter()
    for i in range(n):
        open(path, "w").write(make(rng))
        shapes, regions = part1.read(path)
        expected = sum(part1.decide(shapes, w, h, c, check=True) for w, h, c in regions)
        for w, h, c in regions:
            kinds[kind(shapes, w, h, c)] += 1
        for js in ("2025/day12/js/part1.js", "2025/day12/js/part1.opt.js"):
            out = subprocess.run(["node", js, path], capture_output=True, text=True).stdout.strip()
            if out.startswith("refused"):
                refused += 1
                print("refused:", out, open(path).read().split("\n\n")[-1])
                continue
            if "open:" in out:
                opened += out.count("search finds no placement")
            if int(out.split()[0]) != expected:
                wrong += 1
                print("WRONG:", out, "expected", expected, open(path).read().split("\n\n")[-1])
    os.remove(path)
    print("regions:", ", ".join(f"{v} {k}" for k, v in sorted(kinds.items())))
    print(f"{n} inputs x 2 bundles: {wrong} wrong, {refused} refused, {opened} regions left open by the search")
    sys.exit(1 if wrong else 0)


if __name__ == "__main__":
    main()
