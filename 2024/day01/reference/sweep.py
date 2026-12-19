"""Random sweep for 2024 Day 1, both parts: compare both bundles of each part with part1.py and part2.py.

Draws small pairs of lists in a few shapes:
  - small: numbers 0..5 (many ties, so the counts matter, and zeros);
  - runs: up to 200 lines of numbers 0..3 (long runs of equal numbers on both sides, for part 2's
    counting);
  - mixed: numbers of 1 to 12 digits (string order differs from numeric order);
  - padded: like small, written with leading zeros ("007");
  - bad: a valid list with one line spoiled (one space, a sign, a letter, a third number), which
    both must refuse.
Each input, empty ones included, runs with `node js/partN.js` and `node js/partN.opt.js` for both
parts, and every output must equal its part's reference. Part 1 has no refusal of its own for a
valid input but "a distance that doesn't add back" (`apartBin` is not proven): that one counts
separately. Part 2 has none at all.

    python3 2024/day01/reference/sweep.py [count] [seed]     # default 300 inputs, seed 1

Build the bundles first (scripts/build-js.py 2024/day01). Expected: "0 differ, 0 refused".
"""
import os
import random
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
DAY = os.path.join(ROOT, "2024", "day01")


def lines(rng):
    shape = rng.choice(["small", "runs", "mixed", "padded", "bad"])
    n = rng.randint(0, 200 if shape == "runs" else 30)
    def num():
        if shape == "runs":
            return str(rng.randint(0, 3))
        if shape == "mixed":
            return str(rng.randint(0, 10 ** rng.randint(1, 12)))
        s = str(rng.randint(0, 5))
        return "0" * rng.randint(0, 2) + s if shape == "padded" else s
    out = ["%s   %s" % (num(), num()) for _ in range(n)]
    if shape == "bad":
        if not out:
            out.append("1   2")
        i = rng.randrange(len(out))
        a, b = out[i].split("   ")
        out[i] = rng.choice(["%s %s" % (a, b), "-%s   %s" % (a, b), "%sx   %s" % (a, b), "%s   %s   1" % (a, b), "%s  %s" % (a, b)])
    return shape, "".join(l + "\n" for l in out)


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout.strip()


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    differ = refused = 0
    shapes = {}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "in")
        for _ in range(count):
            shape, text = lines(rng)
            shapes[shape] = shapes.get(shape, 0) + 1
            with open(path, "w") as f:
                f.write(text)
            for part in ("part1", "part2"):
                want = run(["python3", os.path.join(DAY, "reference", part + ".py"), path])
                for js in (part + ".js", part + ".opt.js"):
                    got = run(["node", os.path.join(DAY, "js", js), path])
                    if got.startswith("refused: a distance"):
                        refused += 1
                    elif (got.startswith("refused") and want.startswith("refused")) or got == want:
                        continue
                    else:
                        differ += 1
                        print("DIFFER (%s, %s): want %r, got %r\n%s" % (shape, js, want, got, text))
    print("%d inputs %s: %d differ, %d refused" % (count, shapes, differ, refused))


main()
