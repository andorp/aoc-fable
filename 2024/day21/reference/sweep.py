#!/usr/bin/env python3
"""2024 Day 21: random codes and numbers of robots, the bundles of both parts, part1.py and part2.py against brute.py.

    python3 2024/day21/reference/sweep.py [files] [seed]     # default: 60 files, well under a minute

Files have 1 to 4 codes of 1 to 5 digits, leading zeros and doubled digits included; 0 to 3 robots at directional keypads are compared with the breadth-first
search over whole machines, a second round of up to 40 robots with part1.py and part2.py, two techniques.
Each run takes part 1's or part 2's bundles in turn; every fourth of the second round gives part 2 no number, so that its own 25 is tested. Refusals are counted separately from wrong answers.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import brute
import part1
import part2


def run(bundle, name, robots):
    try:
        r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle), name] + robots, capture_output=True, text=True, timeout=20)
        return r.stdout.strip() or r.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "timeout"


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    jobs = []
    with tempfile.TemporaryDirectory() as folder:
        for i in range(files):
            codes = ["".join(rng.choice("0123456789") for _ in range(rng.randint(1, 5))) + "A" for _ in range(rng.randint(1, 4))]
            name = os.path.join(folder, str(i))
            with open(name, "w") as f:
                f.write("\n".join(codes) + "\n")
            jobs += [(name, codes, i % 4, True), (name, codes, 25 if i % 4 == 0 else rng.randint(4, 40), False)]

        def one(job):
            name, codes, robots, small = job
            ref = str(sum(part1.fewest(c, robots) * int(c[:-1]) for c in codes))
            want = str(sum(brute.fewest(c, robots) * int(c[:-1]) for c in codes)) if small else ref
            ref2 = str(sum(part2.fewest(c, robots) * int(c[:-1]) for c in codes))
            part = "part2" if int(os.path.basename(name)) % 2 == 0 else "part1"
            arg = [] if part == "part2" and robots == 25 else [str(robots)]
            return codes, robots, want, ref if ref == ref2 else ref + "/" + ref2, run(part + ".js", name, arg), run(part + ".opt.js", name, arg)

        bad = refused = 0
        with ThreadPoolExecutor(8) as pool:
            for codes, robots, want, ref, plain, opt in pool.map(one, jobs):
                refused += "refused" in plain
                if not want == ref == plain == opt:
                    bad += 1
                    print("DIFFERENT:", codes, "robots", robots, "brute", want, "reference", ref, "plain", plain, "opt", opt)
        print("%d runs: %d refused, %d different" % (len(jobs), refused, bad))
    sys.exit(bad > 0)


if __name__ == "__main__":
    main()
