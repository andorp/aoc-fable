#!/usr/bin/env python3
"""2024 Day 22: random buyers and numbers of evolutions, both bundles of a part against the reference.

    python3 2024/day22/reference/sweep.py [files] [seed]         # part 1 against part1.py; default: 150 files, about 20 seconds
    python3 2024/day22/reference/sweep.py [files] [seed] part2   # part 2 against part2.py's `best`, and up to 300 evolutions its `brute`

Files have 0 to 12 buyers; a third of the numbers are small, a third below 2^24, a third far above it. 1 to 3000 evolutions, small counts and
powers of two and their neighbours drawn often; every fifth file gives no number, so that the program's own 2000 is tested.
Refusals are counted separately from wrong answers: there should be none.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part1
import part2


def run(bundle, args):
    try:
        r = subprocess.run(["node", os.path.join(HERE, "..", "js", bundle)] + args, capture_output=True, text=True, timeout=20)
        return r.stdout.strip() or r.stderr.strip()[:200]
    except subprocess.TimeoutExpired:
        return "timeout"


def wanted(part, secrets, steps):
    if part == "part1":
        return str(part1.total(secrets, steps))
    most = part2.best(secrets, steps)
    assert steps > 300 or most == part2.brute(secrets, steps), (secrets, steps)
    return str(most)


def main():
    part = sys.argv[3] if len(sys.argv) > 3 else "part1"
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 150
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with tempfile.TemporaryDirectory() as folder:
        jobs = []
        for i in range(files):
            secrets = [rng.randrange(rng.choice([40, 2**24, 2**70])) for _ in range(rng.randint(0, 12))]
            steps = 2000 if i % 5 == 0 else rng.choice([rng.randint(1, 5), 2 ** rng.randint(1, 11) + rng.randint(-1, 1), rng.randint(1, 3000)])
            name = os.path.join(folder, str(i))
            with open(name, "w") as f:
                f.write("".join("%d\n" % n for n in secrets))
            jobs.append((name, secrets, steps, [] if i % 5 == 0 else [str(steps)]))

        def one(job):
            name, secrets, steps, arg = job
            return job, wanted(part, secrets, steps), run(part + ".js", [name] + arg), run(part + ".opt.js", [name] + arg)

        bad = refused = 0
        with ThreadPoolExecutor(6) as pool:
            for job, want, plain, opt in pool.map(one, jobs):
                refused += "refused" in plain
                if not want == plain == opt:
                    bad += 1
                    print("DIFFERENT:", job[1:], "reference", want, "plain", plain, "opt", opt)
        print("%d files: %d refused, %d different" % (files, refused, bad))
    sys.exit(bad > 0)


if __name__ == "__main__":
    main()
