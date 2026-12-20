"""2024 Day 8: a random sweep, both bundles of part 1 against the reference (part1.py, its literal reading).

Each instance is a random map of 1 to 14 rows. Two in five maps are ragged (each row its own width, some empty),
the rest rectangles of 1 to 14 columns. The antennas use a few frequencies, upper and lower case of one letter
among them (A and a differ), and the density is drawn per map, from almost empty to almost full, so that antinodes
fall on antennas, on places past the end of a short row, and off the map on every side (2b - a below zero
included). Counts: both bundles answered alike with the reference, a bundle refused (a valid map refused: a defect
of completeness), and different numbers. The total number of antinodes and of maps with none is printed too, so a
sweep that tests only empty answers shows.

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


counts = {"same": 0, "bundle refused": 0, "differ": 0}
found = 0
none = 0
rng = random.Random(8)
with tempfile.TemporaryDirectory() as tmp:
    path = tmp + "/map"
    for i in range(N):
        text = drawn(rng)
        open(path, "w").write(text)
        rows, ants = part1.read(path)
        want = part1.literal(rows, ants)
        found += want
        none += want == 0
        for js in ("js/part1.js", "js/part1.opt.js"):
            got = subprocess.run(["node", DAY + "/" + js, path], capture_output=True, text=True).stdout.strip()
            if got.startswith("refused"):
                counts["bundle refused"] += 1
                print("refused by %s: %s\n%s" % (js, got, text))
            elif got != str(want):
                counts["differ"] += 1
                print("differ in %s: %s against %d\n%s" % (js, got, want, text))
            else:
                counts["same"] += 1
print("%d maps, %d antinodes in all, %d maps with none" % (N, found, none))
print(counts)
sys.exit(1 if counts["differ"] or counts["bundle refused"] else 0)
