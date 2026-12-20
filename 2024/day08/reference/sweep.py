"""2024 Day 8: a random sweep, both bundles of both parts against the references (part1.py and part2.py, their
literal readings).

Each instance is a random map of 1 to 14 rows. Two in five maps are ragged (each row its own width, some empty),
the rest rectangles of 1 to 14 columns. The antennas use a few frequencies, upper and lower case of one letter
among them (A and a differ), and the density is drawn per map, from almost empty to almost full, so that antinodes
fall on antennas, on places past the end of a short row, and off the map on every side (2b - a below zero
included). Counts: both bundles answered alike with the reference, a bundle refused (a valid map refused: a defect
of completeness), and different numbers. The total number of antinodes and of maps with none is printed too, so a
sweep that tests only empty answers shows. For part 2 it also counts the maps where some pair's differences have
a common factor (where walking in whole steps of b - a would undercount), and where a line leaves a short row and
comes back in a longer one further down.

    python3 2024/day08/reference/sweep.py [N]       # N maps, default 300
"""
import random
import subprocess
import sys
import tempfile

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
DAY = "2024/day08"
sys.path.insert(0, DAY + "/reference")
import part1  # noqa: E402
import part2  # noqa: E402
from math import gcd  # noqa: E402


def drawn(rng):
    freqs = rng.choice(["a", "aA", "a0", "abc", "aAbB0", "xyz9Z"])
    dense = rng.choice([0.03, 0.1, 0.25, 0.6, 0.95])
    h = rng.randint(1, 14)
    ragged = rng.random() < 0.4
    w = rng.randint(1, 14)
    rows = []
    for _ in range(h):
        width = rng.randint(0, 14) if ragged else w
        rows.append("".join(rng.choice(freqs) if rng.random() < dense else "." for _ in range(width)))
    return "\n".join(rows) + "\n"


def lines(rows, ps):
    """the places of the box (rows x widest row) on each pair's line, top row first"""
    wide = max(map(len, rows), default=0)
    for f, a, b in ps:
        yield [(r, c) for r in range(len(rows)) for c in range(wide)
               if (a[0] - r) * (b[1] - c) == (a[1] - c) * (b[0] - r)]


def comesBack(ons):
    """on the map, then off it, then on it again"""
    text = "".join("x" if on else "." for on in ons).strip(".")
    return "." in text


counts = {"same": 0, "bundle refused": 0, "differ": 0}
found = {1: 0, 2: 0}
none = {1: 0, 2: 0}
common = 0
reentry = 0
rng = random.Random(8)
with tempfile.TemporaryDirectory() as tmp:
    path = tmp + "/map"
    for i in range(N):
        text = drawn(rng)
        open(path, "w").write(text)
        rows, ants = part1.read(path)
        wants = {1: part1.literal(rows, ants), 2: part2.literal(rows, ants)}
        ps = list(part2.pairs(ants))
        common += any(gcd(b[0] - a[0], b[1] - a[1]) > 1 for f, a, b in ps)
        reentry += any(comesBack([part1.on_map(rows, r, c) for (r, c) in line]) for line in lines(rows, ps))
        for part in (1, 2):
            want = wants[part]
            found[part] += want
            none[part] += want == 0
            for js in ("js/part%d.js" % part, "js/part%d.opt.js" % part):
                got = subprocess.run(["node", DAY + "/" + js, path], capture_output=True, text=True).stdout.strip()
                if got.startswith("refused"):
                    counts["bundle refused"] += 1
                    print("refused by %s: %s\n%s" % (js, got, text))
                elif got != str(want):
                    counts["differ"] += 1
                    print("differ in %s: %s against %d\n%s" % (js, got, want, text))
                else:
                    counts["same"] += 1
print("%d maps; part 1: %d antinodes in all, %d maps with none; part 2: %d, %d" % (N, found[1], none[1], found[2], none[2]))
print("%d maps with a pair whose differences have a common factor, %d with a line that comes back into a longer row" % (common, reentry))
print(counts)
sys.exit(1 if counts["differ"] or counts["bundle refused"] else 0)
