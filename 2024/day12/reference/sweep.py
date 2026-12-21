"""2024 Day 12: random gardens, both bundles of part 1 against the reference.

Each map has 1-14 rows of 1-14 plots, of one of these kinds:
- blobs: a few letters grown as random patches, so that regions are large, wind round each other, and
  hold other regions inside them;
- noise: 1-4 letters at random, many small regions, some sharing a letter without touching;
- stripes: rows, columns or diagonals of letters, long thin regions;
- ragged: blobs with one row cut short or made longer (a missing place is no plot);
- stray: blobs with one character that is no capital letter (lowercase, digit, `.`), which the program
  refuses: it doesn't print back.

Every other map must get the reference's answer: the hints come from an algorithm that should always pass
the tests, so a refusal there is a difference too (the certificate, or the algorithm, would be incomplete).

    python3 2024/day12/reference/sweep.py [count] [seed]      # default 300 maps, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
part1 = importlib.import_module("part1")

LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def blobs(rng, h, w):
    k = rng.randint(1, 5)
    rows = [[rng.choice(LETTERS[:k]) for c in range(w)] for r in range(h)]
    for t in range(rng.randint(0, 3) * h * w):
        r, c = rng.randrange(h), rng.randrange(w)
        dr, dc = rng.choice(((-1, 0), (0, 1), (1, 0), (0, -1)))
        if 0 <= r + dr < h and 0 <= c + dc < w:
            rows[r + dr][c + dc] = rows[r][c]
    return rows


def stripes(rng, h, w):
    k = rng.randint(2, 4)
    a, b = rng.choice(((1, 0), (0, 1), (1, 1), (1, -1)))
    return [[LETTERS[(a * r + b * c) % k] for c in range(w)] for r in range(h)]


def a_map(rng):
    h, w = rng.randint(1, 14), rng.randint(1, 14)
    x = rng.random()
    if x < 0.45:
        kind, rows = 'blobs', blobs(rng, h, w)
    elif x < 0.65:
        kind, rows = 'noise', [[rng.choice(LETTERS[:rng.randint(1, 4)]) for c in range(w)] for r in range(h)]
    elif x < 0.8:
        kind, rows = 'stripes', stripes(rng, h, w)
    elif x < 0.95:
        kind, rows = 'ragged', blobs(rng, h, w)
        r = rng.randrange(h)
        rows[r] = rows[r][:rng.randint(0, w)] if rng.random() < 0.5 else rows[r] + [rng.choice("AB") for i in range(3)]
    else:
        kind, rows = 'stray', blobs(rng, h, w)
        rows[rng.randrange(h)][rng.randrange(w)] = rng.choice('a7.')
    return [''.join(row) for row in rows], kind


def predicted(lines):
    """None if the program must refuse, else the reference's answer."""
    if any(not ('A' <= ch <= 'Z') for line in lines for ch in line):
        return None
    return part1.price(part1.rows_of("\n".join(lines) + "\n"))


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    bundles = ["2024/day12/js/part1.js", "2024/day12/js/part1.opt.js"]
    bad, kinds = 0, {}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "map")
        for k in range(count):
            lines, kind = a_map(rng)
            open(path, "w").write("\n".join(lines) + "\n")
            want = predicted(lines)
            n = kinds.setdefault(kind, [0, 0, 0])
            n[0] += 1
            n[1] += want is None
            n[2] += 0 if want is None else want
            for b in bundles:
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                ok = got.startswith("refused") if want is None else got == str(want)
                if not ok:
                    bad += 1
                    print("DIFFERS", b, lines, "want", want, "got", got)
    print("%d maps, %d differences" % (count, bad))
    for kind, (n, refused, total) in sorted(kinds.items()):
        print("  %s: %d, refused %d, sum of the answers %d" % (kind, n, refused, total))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
