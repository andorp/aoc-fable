"""2025 Day 7: random manifolds, both bundles of both parts against the references.

Each manifold has 1-10 rows of 1-12 places. Splitters are dense or sparse, and half of the
manifolds put them only on every other row and never side by side, like the puzzle's; the
other half anywhere, so splitters meet at the edges, under each other and side by side. The S
is usually in the first row, sometimes lower; a few manifolds have no S or two, ragged rows, or
a stray character.

The program refuses a diagram with a stray character or without exactly one S, and the
certificate refuses beams it can't justify by rank: exactly when a splitter is reached only
from the side (by a beam split off a splitter next to it), never from above. The sweep predicts
each refusal from the reference's set of reached places and checks it, both ways: a refusal it
doesn't predict is a difference (the certificate was incomplete), and so is an answer where it
predicts a refusal. Every answer must be the reference's.

Part 2 refuses the same diagrams of the wrong kind, and any with two splitters side by side,
reached or not (`settled` asks it of every splitter). Its reference `count` (the dynamic
program) is checked against `count_brute` (every journey followed) on each manifold where the
brute force finishes, and the bundles against `count`.

    python3 2025/day07/reference/sweep.py [count] [seed]      # default 300 manifolds, seed 1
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


def manifold(rng):
    h, w = rng.randint(1, 10), rng.randint(1, 12)
    tidy = rng.random() < 0.5
    density = rng.choice([0.1, 0.3, 0.6])
    rows = []
    for r in range(h):
        row = ['.'] * w
        for c in range(w):
            if rng.random() < density and (not tidy or (r % 2 == 0 and r > 0 and (c == 0 or row[c - 1] != '^'))):
                row[c] = '^'
        rows.append(row)
    sr = 0 if rng.random() < 0.8 else rng.randrange(h)
    rows[sr][rng.randrange(w)] = 'S'
    kind = 'plain, like the puzzle' if tidy else 'plain, splitters anywhere'
    x = rng.random()
    if x < 0.05:
        kind = 'no S'
        rows = [['.' if ch == 'S' else ch for ch in row] for row in rows]
    elif x < 0.10:
        kind = 'two S'
        free = [(r, c) for r in range(h) for c in range(w) if rows[r][c] != 'S']
        if free:
            r, c = rng.choice(free)
            rows[r][c] = 'S'
        else:
            kind = 'plain, splitters anywhere'
    elif x < 0.15:
        kind = 'ragged'
        r = rng.randrange(h)
        rows[r] = rows[r][:rng.randint(1, w)] if rng.random() < 0.5 else rows[r] + ['.', '^']
    elif x < 0.18:
        kind = 'stray'
        r, c = rng.randrange(h), rng.randrange(w)
        rows[r][c] = rng.choice('x|#')
    lines = [''.join(row) for row in rows]
    return lines, kind


def predicted(lines):
    """None if the program must refuse, else the reference's answer."""
    if any(ch not in '.^S' for l in lines for ch in l):
        return None
    if sum(l.count('S') for l in lines) != 1:
        return None
    rows = part1.rows_of(lines)
    seen = part1.reach(rows)

    def at(r, c):
        return rows[r][c] if 0 <= r < len(rows) and 0 <= c < len(rows[r]) else None
    for (r, c) in seen:
        if at(r, c) == '^' and not ((r - 1, c) in seen and at(r - 1, c) in '.S'):
            return None
    return part1.splits(lines)


reference_differences = []


def predicted2(lines):
    """None if part 2 must refuse, else the reference's answer (checked against the brute force)."""
    if any(ch not in '.^S' for l in lines for ch in l):
        return None
    rows = part2.rows_of("\n".join(lines))
    n = part2.count(rows)
    brute = part2.count_brute(rows)
    if n is not None and brute is not None and n != brute:
        print("REFERENCES DIFFER", lines, n, brute)
        reference_differences.append(lines)
    return n


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    bundles = [(1, "2025/day07/js/part1.js"), (1, "2025/day07/js/part1.opt.js"),
               (2, "2025/day07/js/part2.js"), (2, "2025/day07/js/part2.opt.js")]
    bad, kinds = 0, {}
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "manifold")
        for k in range(count):
            lines, kind = manifold(rng)
            open(path, "w").write("\n".join(lines) + "\n")
            wants = {1: predicted(lines), 2: predicted2(lines)}
            n = kinds.setdefault(kind, [0, 0, 0])
            n[0] += 1
            n[1] += wants[1] is None
            n[2] += wants[2] is None
            for part, b in bundles:
                want = wants[part]
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                ok = got.startswith("refused") if want is None else got == str(want)
                if not ok:
                    bad += 1
                    print("DIFFERS", b, lines, "want", want, "got", got)
    bad += len(reference_differences)
    print("%d manifolds, %d differences" % (count, bad))
    for kind, (n, r1, r2) in sorted(kinds.items()):
        print("  %s: %d, refused by part 1 %d, by part 2 %d" % (kind, n, r1, r2))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
