"""2024 Day 13: random machines, both bundles against the unbounded brute force of part1.py.

    python3 2024/day13/reference/sweep.py [files] [seed] [part]    # default: 40 files of 60 machines, part 1, about 10 s
    python3 2024/day13/reference/sweep.py 40 1 2                   # part 2

Small numbers (steps 0..12, prizes 0..80), so that every kind of machine occurs: collinear, with a zero button, with
a negative or fractional solution, with several winning ways. Half the prizes are made reachable. Each file is run
through js/part1.js and js/part1.opt.js; when a total differs, its machines are run one at a time to name the
culprit. Refusals are counted separately: there should be none.

Part 2 gives each file a distance: a third of the files 10^13, checked with part2.py's `solve`, the others 0 to 2,000,
checked with part1.py's brute force. To keep machines winnable, half of them get a prize that is in reach *after* the
correction.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import cheapest
from part2 import FAR, moved, solve

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")


def machine(rng):
    a, b = [rng.randint(0, 12) for _ in range(2)], [rng.randint(0, 12) for _ in range(2)]
    if rng.random() < 0.4:                       # the same direction
        k, l = rng.randint(0, 4), rng.randint(0, 4)
        u = [rng.randint(0, 4) for _ in range(2)]
        a, b = [k * v for v in u], [l * v for v in u]
    if rng.random() < 0.5:
        m, n = rng.randint(0, 9), rng.randint(0, 9)
        p = [m * a[i] + n * b[i] for i in range(2)]
    else:
        p = [rng.randint(0, 80) for _ in range(2)]
    return (*a, *b, *p)


def text(ms):
    return "\n".join("Button A: X+%d, Y+%d\nButton B: X+%d, Y+%d\nPrize: X=%d, Y=%d\n" % m for m in ms)


def reachable(rng, m, far):
    """m with its prize moved so that the corrected one can be won, if a prize not below 0 can be found."""
    ax, ay, bx, by = m[:4]
    det = ax * by - ay * bx
    if det == 0 or min(ax, ay, bx, by) == 0:
        return m
    n = far // (min(ax, ay) + min(bx, by)) + rng.randint(1, 9)
    a, b = n + rng.randint(0, 9), n + rng.randint(0, 9)
    x, y = a * ax + b * bx - far, a * ay + b * by - far
    return (ax, ay, bx, by, x, y) if x >= 0 and y >= 0 else m


def run(bundle, ms, far=None):
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write(text(ms))
        f.flush()
        r = subprocess.run(["node", os.path.join(JS, bundle), f.name] + ([str(far)] if far is not None else []), capture_output=True, text=True)
    return r.stdout.strip() or r.stderr.strip()[:200]


def check(ms, far=None):
    part = "part1" if far is None else "part2"
    best = solve if far == FAR else cheapest
    want = str(sum(w[0] for w in (best(moved(m, far or 0)) for m in ms) if w))
    return [(b, far, ms, got, want) for b in (part + ".js", part + ".opt.js") for got in [run(b, ms, far)] if got.split(" ")[0] != want]


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 40
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    second = len(sys.argv) > 3 and sys.argv[3] == "2"
    fars = [(FAR if i % 3 == 0 else rng.randint(0, 2000)) if second else None for i in range(files)]
    sets = [[machine(rng) for _ in range(60)] for _ in fars]
    if second:
        sets = [[reachable(rng, m, far) if rng.random() < 0.5 else m for m in ms] for far, ms in zip(fars, sets)]
    flat = [moved(m, far or 0) for far, ms in zip(fars, sets) for m in ms]
    print(len(flat), "machines,", sum(solve(m) is not None for m in flat), "can be won,", sum(m[0] * m[3] == m[1] * m[2] for m in flat), "collinear, of them",
          sum(m[0] * m[3] == m[1] * m[2] and solve(m) is not None for m in flat), "can be won")
    with ThreadPoolExecutor(4) as pool:
        bad = [b for bs in pool.map(check, sets, fars) for b in bs]
    print("files that differ:", len(bad), "of", 2 * files, "- refused:", sum(b[3].startswith("refused") for b in bad))
    for bundle, far, ms, got, want in bad[:3]:
        for m in ms:
            for one in check([m], far):
                print("  ", one)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
