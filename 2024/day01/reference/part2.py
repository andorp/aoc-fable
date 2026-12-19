"""2024 Day 1 part 2 (Historian Hysteria): the similarity score of two lists of location IDs.

Each line holds two location IDs, one of the left list and one of the right list. The score adds up
each number of the left list times how often it appears in the right list.

Technique: the literal reading, on purpose different from the FableScript solution (which sorts both
lists and walks them in step): for each left number, count it in the right list, O(n * m) (1,000
lines: a million comparisons, about 0.05 s). `--count` does the same with a hash map of the right
list's counts, O(n + m), and the two are asserted equal.

Run from the repository root:

    python3 2024/day01/reference/part2.py 2024/day01/example   # 31
    python3 2024/day01/reference/part2.py 2024/day01/input     # 23981443

Reads the lines as part1.py does: "refused: not a list of location IDs" when a line isn't two runs of
digits separated by exactly three spaces; leading zeros are allowed ("007" is 7); blank lines at the
end are ignored; an empty input scores 0.
"""
import re
import sys
from collections import Counter


def main():
    argv = [a for a in sys.argv[1:] if a != "--count"]
    path = argv[0] if argv else "2024/day01/input"
    with open(path) as f:
        lines = [line.rstrip("\n") for line in f]
    while lines and lines[-1] == "":
        lines.pop()
    pairs = []
    for line in lines:
        m = re.fullmatch(r"([0-9]+)   ([0-9]+)", line)
        if not m:
            print("refused: not a list of location IDs")
            return
        pairs.append((int(m.group(1)), int(m.group(2))))
    left = [l for l, r in pairs]
    right = [r for l, r in pairs]
    counts = Counter(right)
    hashed = sum(x * counts[x] for x in left)
    if "--count" in sys.argv:
        print(hashed)
        return
    literal = sum(x * sum(1 for y in right if y == x) for x in left)
    assert literal == hashed
    print(literal)


main()
