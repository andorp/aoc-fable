"""2025 Day 8, part 1: a random sweep of both bundles against the reference (reference/part1.py).

Draws small instances (3 to 40 boxes) and runs `node js/part1.js` and `node js/part1.opt.js` on
each, with K drawn around the interesting values: 0, 1, a random count, the number of pairs, one
more. Half of the instances put the boxes in a small cube (coordinates 0..4), so that equal
distances and boxes in one place are common: there the K-th and (K+1)-th closest pairs often tie,
and both programs must refuse. The other half spreads them over 0..10^5, where ties are rare.

Each run is classified: a number, or a refusal for one of three reasons (a tie at the K-th
distance, fewer than K pairs, fewer than three circuits). The bundles must agree with the
reference on the number, and refuse where it refuses, for a reason that holds: the two programs
test in different orders (ours finds the circuits before the certificate sees a tie), so an
instance with a tie and two circuits may be refused for either. The sweep reports how often each
class came up, so that a sweep that only ever refuses (and so tests nothing) is visible.

    python3 2025/day08/reference/sweep.py [count] [seed]       # default 300 instances, seed 8

Run `scripts/build-js.py 2025/day08` first. About 20 seconds for 300 instances (two node starts each).
Seed 8: 96 answers, 204 refusals (60 ties, 47 with fewer than K pairs, 97 with fewer than three
circuits), no difference.
"""
import collections
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(__file__))
from part1 import answer, refusals, circuits  # noqa: E402

DAY = os.path.join(os.path.dirname(__file__), "..")
BUNDLES = [os.path.join(DAY, "js", "part1.js"), os.path.join(DAY, "js", "part1.opt.js")]


def classify(text):
    if text.startswith("refused"):
        if "tie" in text or "not exactly K" in text:
            return "refused: tie"
        if "fewer than" in text and "pairs" in text:
            return "refused: few pairs"
        if "three circuits" in text:
            return "refused: few circuits"
        return "refused: other (" + text + ")"
    return "answer"


def reference(points, k):
    """The reference's answer, and every reason to refuse that holds."""
    n, why = answer(points, k)
    pairs = sorted(((sum((a - b) ** 2 for a, b in zip(points[i], points[j])), i, j)
                    for i in range(len(points)) for j in range(i + 1, len(points))))
    reasons = {classify("refused: " + w) for w in refusals(pairs, k)}
    if len(pairs) >= k and circuits(points, pairs[:k]) < 3:
        reasons.add("refused: few circuits")
    return (str(n) if n is not None else "refused: " + why), reasons


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 8)
    seen = collections.Counter()
    bad = 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "case")
        for _ in range(count):
            n = rng.randint(3, 40)
            side = 4 if rng.random() < 0.5 else 100000
            points = [tuple(rng.randint(0, side) for _ in range(3)) for _ in range(n)]
            pairs = n * (n - 1) // 2
            k = rng.choice([0, 1, rng.randint(1, pairs), rng.randint(1, max(1, n)), pairs, pairs + 1])
            with open(path, "w") as f:
                f.write("".join("%d,%d,%d\n" % p for p in points))
            want, reasons = reference(points, k)
            seen[("small cube " if side == 4 else "wide ") + classify(want)] += 1
            for bundle in BUNDLES:
                got = subprocess.run(["node", bundle, path, str(k)], capture_output=True, text=True).stdout.strip()
                ok = got == want if classify(want) == "answer" else classify(got) in reasons
                if not ok:
                    bad += 1
                    print("DIFFERENT", os.path.basename(bundle), "n=%d k=%d" % (n, k), "want", want, "got", got)
                    print("".join("%d,%d,%d\n" % p for p in points))
    for key in sorted(seen):
        print("%5d  %s" % (seen[key], key))
    print("differences:", bad)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
