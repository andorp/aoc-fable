"""2024 Day 14, part 2: random robots, both bundles against the second-by-second search of part2.py.

    python3 2024/day14/reference/sweep2.py [files] [seed]     # default: 120 files, some seconds

Spaces of 1 to 16 tiles a side, 0 to 16 robots. In most files, some of the robots are made to meet in one box at a planted second (at least half of them, so that "exactly
half" comes up), others in the columns or the rows only, which makes seconds that are crowded on both axes and still show nothing. The rest is random.
Counted separately: files with an answer above 0, files with "never", and refusals (there should be none).
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from part2 import first


def make(rng):
    w, h, n = rng.randint(1, 16), rng.randint(1, 16), rng.randint(0, 16)
    t, left, top = rng.randrange(w * h), rng.randrange(w), rng.randrange(h)
    kind = rng.random()
    rs = []
    for i in range(n):
        x, y = rng.randrange(w), rng.randrange(h)
        in_x = in_y = False
        if kind < 0.5:
            in_x = in_y = i < (n + 1) // 2 + rng.randint(0, 1)
        elif kind < 0.8:                                    # a majority in the columns, another one in the rows
            in_x, in_y = i <= n // 2, i >= n - n // 2 - 1
        if in_x:
            x = min(w - 1, left + rng.randrange(max(1, w // 3)))
        if in_y:
            y = min(h - 1, top + rng.randrange(max(1, h // 3)))
        vx, vy = rng.randint(-2 * w, 2 * w), rng.randint(-2 * h, 2 * h)
        rs.append(((x - t * vx) % w, (y - t * vy) % h, vx, vy))
    return rs, w, h


def check(case):
    rs, w, h = case
    t = first(rs, w, h)
    want = "never" if t is None else str(t)
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write("".join("p=%d,%d v=%d,%d\n" % r for r in rs))
        f.flush()
        out = []
        for b in ("part2.js", "part2.opt.js"):
            r = subprocess.run(["node", os.path.join(HERE, "..", "js", b), f.name, str(w), str(h)], capture_output=True, text=True)
            got = r.stdout.strip() or r.stderr.strip()[:200]
            if got.split(":")[0] != want:
                out.append((b, w, h, rs, got, want))
    return want, out


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 120
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    with ThreadPoolExecutor(4) as pool:
        results = list(pool.map(check, [make(rng) for _ in range(files)]))
    bad = [b for r in results for b in r[1]]
    wants = [r[0] for r in results]
    print(files, "files,", sum(x not in ("0", "never") for x in wants), "with an answer above 0,", wants.count("never"), "never; runs that differ:", len(bad), "of", 2 * files,
          "- refused:", sum(b[4].startswith("refused") for b in bad))
    for b in bad[:3]:
        print("  ", b)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
