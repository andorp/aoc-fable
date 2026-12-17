#!/usr/bin/env python3
"""2025 Day 2, part 1: random lists of ranges, both bundles against the references.

Two lists out of three have IDs of up to 6 digits, and are checked against the literal walk over
every ID (part1.py's by_ids; by_halves must agree with it). The third kind has IDs of up to 40
digits, checked with by_halves. The ends are drawn near the interesting places: at a double, one off
it, and at powers of ten. The ranges of a list never overlap. An answer that isn't the reference's is
reported as WRONG, a refusal as REFUSED: the program's proof says that the number is right, not that there is one.

    python3 2025/day02/reference/sweep.py          # 300 lists
    python3 2025/day02/reference/sweep.py 20
"""
import os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import by_halves, by_ids

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")
BUNDLES = ("part1.js", "part1.opt.js")

def end(digits):
    """an ID of at most this many digits, often at or next to a double or a power of ten"""
    kind = random.random()
    if kind < 0.5:
        half = random.randrange(1, 10 ** random.randint(1, digits // 2))
        n = int(str(half) * 2) + random.choice((-1, 0, 0, 1))
    elif kind < 0.7:
        n = 10 ** random.randint(0, digits - 1) + random.choice((-1, 0, 1))
    else:
        n = random.randrange(1, 10 ** random.randint(1, digits))
    return max(1, n)

def ranges(long):
    ends = sorted({end(40 if long else 6) for _ in range(random.randint(2, 24))})
    out, i = [], 0
    while i < len(ends):
        lo = ends[i]
        hi = ends[i + 1] if i + 1 < len(ends) and random.random() < 0.8 else lo
        if long:                        # few enough halves to add one by one
            hi = min(hi, lo + random.choice((0, 10 ** (len(str(lo)) // 2) * random.randint(1, 300))))
        out.append((lo, hi))
        i += 1 if hi == lo else 2
    random.shuffle(out)
    return out

def main():
    random.seed(20251202)
    total = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    jobs, invalid, at_ends, count = [], 0, 0, 0
    with tempfile.TemporaryDirectory() as d:
        for k in range(total):
            rs = ranges(k % 3 == 2)
            found = [by_halves(lo, hi) for lo, hi in rs]
            if k % 3 != 2 and found != [by_ids(lo, hi) for lo, hi in rs]:
                sys.exit("the references disagree on %r" % rs)
            invalid += sum(map(len, found))
            at_ends += sum((lo in f[:1]) + (hi in f[-1:]) for (lo, hi), f in zip(rs, found))
            count += len(rs)
            path = os.path.join(d, "ranges%d" % k)
            with open(path, "w") as f:
                f.write(",".join("%d-%d" % r for r in rs) + "\n")
            jobs += [(name, path, str(sum(map(sum, found)))) for name in BUNDLES]
        def run(job):
            p = subprocess.run(["node", os.path.join(JS, job[0]), job[1]], capture_output=True, text=True)
            return p.stdout.strip() or p.stderr.strip()[:200]
        with ThreadPoolExecutor(6) as pool:
            got = list(pool.map(run, jobs))
        bad = [(j, g) for j, g in zip(jobs, got) if g != j[2]]
        refused = [x for x in bad if x[1].startswith("refused")]
        for (name, path, want), g in bad[:10]:
            print("REFUSED" if g.startswith("refused") else "WRONG", name, g, "for", want, open(path).read().strip())
    print("%d lists, %d ranges, %d invalid IDs, %d of them at an end of a range: %d wrong, %d refused"
          % (total, count, invalid, at_ends, len(bad) - len(refused), len(refused)))

if __name__ == "__main__":
    main()
