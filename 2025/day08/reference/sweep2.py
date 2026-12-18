"""2025 Day 8, part 2: a random sweep of both bundles against the reference (reference/part2.py).

Draws small instances and runs `node js/part2.js` and `node js/part2.opt.js` on each. Three layouts:

  - wide: 2 to 40 boxes in 0..10^5, where equal distances are rare, so almost every instance has an
    answer (the reference's Prim must name the same pair as its Kruskal, an `assert`);
  - small cube: 2 to 12 boxes in 0..4, where ties and boxes in one place are common, so the last
    connection is often tied with another pair and both programs must refuse;
  - tiny: 0 to 3 boxes in 0..2, for the ends (no box, one box, two in one place).

The bundles must print the reference's number, or refuse when it refuses and for the same reason:
here the two programs refuse for exactly the same instances (another pair at the last distance,
or fewer than two boxes). The sweep reports how often each class came up per layout, so a sweep
that only ever refuses (and so tests nothing) is visible.

    python3 2025/day08/reference/sweep2.py [count] [seed]       # default 300 instances, seed 8

Run `scripts/build-js.py 2025/day08` first. About 20 seconds for 300 instances (two node starts each).
Seed 8: 199 answers (151 wide, 18 in the small cube, 30 tiny), 101 refusals (68 ties, 33 with fewer than two boxes), no difference.
"""
import collections
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(__file__))
from part2 import answer  # noqa: E402

DAY = os.path.join(os.path.dirname(__file__), "..")
BUNDLES = [os.path.join(DAY, "js", "part2.js"), os.path.join(DAY, "js", "part2.opt.js")]


def classify(text):
    if text.startswith("refused"):
        if "fewer than two" in text:
            return "refused: few boxes"
        if "as far apart" in text or "last distance" in text:
            return "refused: tie"
        return "refused: other (" + text + ")"
    return "answer"


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 8)
    seen = collections.Counter()
    bad = 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "case")
        for _ in range(count):
            layout = rng.choice(["wide", "wide", "small cube", "tiny"])
            n, side = {"wide": (rng.randint(2, 40), 100000), "small cube": (rng.randint(2, 12), 4), "tiny": (rng.randint(0, 3), 2)}[layout]
            points = [tuple(rng.randint(0, side) for _ in range(3)) for _ in range(n)]
            with open(path, "w") as f:
                f.write("".join("%d,%d,%d\n" % p for p in points))
            a, why = answer(points)
            want = str(a) if a is not None else "refused: " + why[0]
            seen["%-10s %s" % (layout, classify(want))] += 1
            for bundle in BUNDLES:
                got = subprocess.run(["node", bundle, path], capture_output=True, text=True).stdout.strip()
                ok = got == want if classify(want) == "answer" else classify(got) == classify(want)
                if not ok:
                    bad += 1
                    print("DIFFERENT", os.path.basename(bundle), "n=%d" % n, "want", want, "got", got)
                    print("".join("%d,%d,%d\n" % p for p in points))
    for key in sorted(seen):
        print("%5d  %s" % (seen[key], key))
    print("differences:", bad)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
