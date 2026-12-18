#!/usr/bin/env python3
"""2025 Day 5: random databases, the two bundles of a part against the reference.

Each database has a few ranges (overlapping, nested, touching, single IDs, now and then one that ends
before it starts) and IDs drawn at and next to the ends of the ranges, where `<` and `<=` differ: the
puzzle's input has no ID there, so it can't tell them apart. The sweep counts how often an ID hit an
end. Sizes and numbers are small, so a case is a few milliseconds; `--big` uses 15-digit numbers.

With `--part2` the bundles of part 2 run, and the count to match is that of every number from 0 to
the largest end, tested one by one (with `--big`, part2.py's). Some ranges then start one or two
after another ends, where touching and a gap of one differ: the sweep counts them too.

    scripts/build-js.py 2025/day05 && python3 2025/day05/reference/sweep.py [count] [--big] [--part2]
"""
import os, random, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part1 import fresh
from part2 import fresh_total

def case(rng, big):
    scale = 10**14 if big else 1
    top = rng.choice([10, 30, 100]) * scale
    ranges = []
    for _ in range(rng.randint(0, 8)):
        lo = rng.randint(0, top)
        if ranges and rng.random() < 0.3:     # touching or a gap of one, for part 2
            lo = rng.choice(ranges)[1] + rng.choice([1, 2])
        kind = rng.random()
        hi = lo if kind < 0.15 else (lo - rng.randint(1, min(3, lo)) if kind < 0.2 and lo > 0 else lo + rng.randint(0, top // 4))
        ranges.append((lo, hi))
    ids, hits = [], 0
    for _ in range(rng.randint(1, 12)):      # no IDs: the empty line would be the text's end, and is refused
        if ranges and rng.random() < 0.7:
            lo, hi = rng.choice(ranges)
            x = rng.choice([lo - 1, lo, hi, hi + 1])
            hits += 1
        else:
            x = rng.randint(0, top + 5)
        ids.append(max(x, 0))
    text = "".join("%d-%d\n" % r for r in ranges) + "\n" + "".join("%d\n" % x for x in ids)
    near = sum(1 for a, b in ranges for c, d in ranges if a <= b and c <= d and c - b in (1, 2))
    return text, sum(fresh(ranges, x) for x in ids), hits, ranges, near

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    count, big, two = int(args[0]) if args else 300, "--big" in sys.argv, "--part2" in sys.argv
    rng = random.Random(2025_05)
    part = "part2" if two else "part1"
    bundles = [os.path.join(HERE, "..", "js", part + b) for b in (".js", ".opt.js")]
    bad = hits = refused = nears = 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "db")
        for i in range(count):
            text, want, h, ranges, near = case(rng, big)
            hits += h
            nears += near
            if two:
                top = max([b for a, b in ranges] + [0])
                want = fresh_total(ranges) if big else sum(fresh(ranges, y) for y in range(top + 2))
            open(path, "w").write(text)
            for b in bundles:
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                if got.startswith("refused"):
                    refused += 1
                if got != str(want):
                    bad += 1
                    print("DIFFERENT (%s): got %s, want %s\n%s" % (os.path.basename(b), got, want, text))
    if two:
        print("%d databases, %d pairs of ranges touching or one apart, %d refusals, %d differences" % (count, nears, refused, bad))
    else:
        print("%d databases, %d IDs at or next to an end of a range, %d refusals, %d differences" % (count, hits, refused, bad))
    # the generator writes only valid databases, so a refusal is a difference too
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
