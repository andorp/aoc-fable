"""2024 Day 13: random machines, both bundles against the unbounded brute force of part1.py.

    python3 2024/day13/reference/sweep.py [files] [seed]    # default: 40 files of 60 machines, about 10 s

Small numbers (steps 0..12, prizes 0..80), so that every kind of machine occurs: collinear, with a zero button, with
a negative or fractional solution, with several winning ways. Half the prizes are made reachable. Each file is run
through js/part1.js and js/part1.opt.js; when a total differs, its machines are run one at a time to name the
culprit. Refusals are counted separately: there should be none.
"""
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import cheapest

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


def run(bundle, ms):
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as f:
        f.write(text(ms))
        f.flush()
        r = subprocess.run(["node", os.path.join(JS, bundle), f.name], capture_output=True, text=True)
    return r.stdout.strip() or r.stderr.strip()[:200]


def check(ms):
    want = str(sum(w[0] for w in map(cheapest, ms) if w))
    return [(b, ms, got, want) for b in ("part1.js", "part1.opt.js") for got in [run(b, ms)] if got.split(" ")[0] != want]


def main():
    files = int(sys.argv[1]) if len(sys.argv) > 1 else 40
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    sets = [[machine(rng) for _ in range(60)] for _ in range(files)]
    flat = [m for ms in sets for m in ms]
    print(len(flat), "machines,", sum(cheapest(m) is not None for m in flat), "can be won,", sum(m[0] * m[3] == m[1] * m[2] for m in flat), "collinear")
    with ThreadPoolExecutor(4) as pool:
        bad = [b for bs in pool.map(check, sets) for b in bs]
    print("files that differ:", len(bad), "of", 2 * files, "- refused:", sum(b[2].startswith("refused") for b in bad))
    for bundle, ms, got, want in bad[:3]:
        for m in ms:
            for one in check([m]):
                print("  ", one)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
