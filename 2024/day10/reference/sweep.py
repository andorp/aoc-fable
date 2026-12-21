"""2024 Day 10: random maps, both bundles of both parts against the references.

Each map has 1-14 rows of 1-14 places, of one of these kinds:
- slopes: heights (a*r + b*c + k) mod 10 with a, b in {-1, 0, 1}, some cells replaced by a random
  digit or a `.`: long trails, many of them, branching and meeting;
- paths: random walks that climb from 0 to 9 laid over random digits, so that several trails share
  cells and 9s;
- noise: random digits, few trails;
- ragged: a slope with one row cut short or made longer;
- stray: a slope with one character that is neither a digit nor `.`.

The program refuses a map with a stray character (it doesn't print back). Every other map must
get the reference's answer, part 1's score sum and part 2's rating sum (part2.py walks every trail,
and its dynamic program must agree): the hints come from an algorithm that should always pass the test, so
a refusal there is a difference too (the certificate, or the algorithm, would be incomplete).

    python3 2024/day10/reference/sweep.py [count] [seed]      # default 300 maps, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
part1 = importlib.import_module("part1")
part2 = importlib.import_module("part2")


def slope(rng, h, w):
    a, b, k = rng.choice([-1, 0, 1]), rng.choice([-1, 1]), rng.randrange(10)
    noise, dots = rng.choice([0.0, 0.1, 0.3]), rng.choice([0.0, 0.05, 0.2])
    rows = []
    for r in range(h):
        row = []
        for c in range(w):
            x = rng.random()
            row.append('.' if x < dots else str(rng.randrange(10)) if x < dots + noise else str((a * r + b * c + k) % 10))
        rows.append(row)
    return rows


def paths(rng, h, w):
    rows = [[str(rng.randrange(10)) for c in range(w)] for r in range(h)]
    for t in range(rng.randint(1, 6)):
        r, c = rng.randrange(h), rng.randrange(w)
        walk = [(r, c)]
        while len(walk) < 10:
            r, c = walk[-1]
            nexts = [(r + dr, c + dc) for dr, dc in ((-1, 0), (0, 1), (1, 0), (0, -1))
                     if 0 <= r + dr < h and 0 <= c + dc < w and (r + dr, c + dc) not in walk]
            if not nexts:
                break
            walk.append(rng.choice(nexts))
        if len(walk) == 10:
            for level, (r, c) in enumerate(walk):
                rows[r][c] = str(level)
    return rows


def a_map(rng):
    h, w = rng.randint(1, 14), rng.randint(1, 14)
    x = rng.random()
    if x < 0.4:
        kind, rows = 'slopes', slope(rng, h, w)
    elif x < 0.75:
        kind, rows = 'paths', paths(rng, h, w)
    elif x < 0.85:
        kind, rows = 'noise', [[str(rng.randrange(10)) for c in range(w)] for r in range(h)]
    elif x < 0.95:
        kind, rows = 'ragged', slope(rng, h, w)
        r = rng.randrange(h)
        rows[r] = rows[r][:rng.randint(1, w)] if rng.random() < 0.5 else rows[r] + [str(rng.randrange(10)) for i in range(3)]
    else:
        kind, rows = 'stray', slope(rng, h, w)
        rows[rng.randrange(h)][rng.randrange(w)] = rng.choice('x#-')
    return [''.join(row) for row in rows], kind


def predicted(lines, part):
    """None if the program must refuse, else the reference's answer."""
    try:
        rows = part1.rows_of("\n".join(lines) + "\n")
    except ValueError:
        return None
    if part == 1:
        return sum(part1.scores(rows))
    rs = part2.ratings(rows)
    assert rs == part2.ratings_dp(rows), lines
    return sum(rs)


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    bundles = [(1, "2024/day10/js/part1.js"), (1, "2024/day10/js/part1.opt.js"), (2, "2024/day10/js/part2.js"), (2, "2024/day10/js/part2.opt.js")]
    bad, kinds = 0, {}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "map")
        for k in range(count):
            lines, kind = a_map(rng)
            open(path, "w").write("\n".join(lines) + "\n")
            wants = {1: predicted(lines, 1), 2: predicted(lines, 2)}
            n = kinds.setdefault(kind, [0, 0, 0, 0])
            n[0] += 1
            n[1] += wants[1] is None
            n[2] += 0 if wants[1] is None else wants[1]
            n[3] += 0 if wants[2] is None else wants[2]
            for part, b in bundles:
                want = wants[part]
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                ok = got.startswith("refused") if want is None else got == str(want)
                if not ok:
                    bad += 1
                    print("DIFFERS", b, lines, "want", want, "got", got)
    print("%d maps, %d differences" % (count, bad))
    for kind, (n, refused, total1, total2) in sorted(kinds.items()):
        print("  %s: %d, refused %d, sum of the answers: part 1 %d, part 2 %d" % (kind, n, refused, total1, total2))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
