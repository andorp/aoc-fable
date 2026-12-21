"""2024 Day 9: a random sweep, both bundles of part 1 against the reference's literal process (part1.py's
`compact_literal`, every move searched anew).

Each instance is a random disk map of 0 to 40 digits. The digits are drawn per map from one of a few
mixes, so that zeros (files of length zero, which still take an ID, and gaps of length zero), long files,
long gaps, maps that end with a gap (an even number of digits) and maps with no gap at all all occur;
one map in five has more than ten files, so IDs of two digits appear. Counts: both bundles answered alike
with the reference, a bundle refused (a valid map refused: a defect of completeness), and different
numbers. It prints how many maps needed no move and how many had a file of length zero, so that a sweep
testing only trivial maps shows.

    python3 2024/day09/reference/sweep.py [N]       # N maps, default 300
"""
import random
import subprocess
import sys
import tempfile

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
DAY = "2024/day09"
sys.path.insert(0, DAY + "/reference")
import part1  # noqa: E402

MIXES = ["0123456789", "0001239", "1", "90", "019", "5555512", "0000000001"]


def drawn(rng):
    mix = rng.choice(MIXES)
    n = rng.choice([0, 1, 2, 3, 5, 8, 13, 21, 25, 40])
    return "".join(rng.choice(mix) for _ in range(n))


counts = {"same": 0, "bundle refused": 0, "differ": 0}
still = 0
empty_files = 0
rng = random.Random(9)
with tempfile.TemporaryDirectory() as tmp:
    path = tmp + "/map"
    for i in range(N):
        text = drawn(rng)
        open(path, "w").write(text + "\n")
        disk = part1.blocks(text)
        final = part1.compact_literal(disk)
        want = part1.checksum(final)
        still += final == disk
        empty_files += any(c == "0" for c in text[0::2])
        for js in ("js/part1.js", "js/part1.opt.js"):
            got = subprocess.run(["node", DAY + "/" + js, path], capture_output=True, text=True).stdout.strip()
            if text == "":
                # an empty line is no line: refused by both, like the reference
                ok = got.startswith("refused")
            else:
                ok = got == str(want)
            if ok:
                counts["same"] += 1
            elif got.startswith("refused"):
                counts["bundle refused"] += 1
                print("refused by %s: %s\n%s" % (js, got, text))
            else:
                counts["differ"] += 1
                print("differ in %s: %s against %d\n%s" % (js, got, want, text))
print("%d maps; %d needed no move, %d have a file of length zero" % (N, still, empty_files))
print(counts)
sys.exit(1 if counts["differ"] or counts["bundle refused"] else 0)
