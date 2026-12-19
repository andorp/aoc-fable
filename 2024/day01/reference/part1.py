"""2024 Day 1 part 1 (Historian Hysteria): the total distance between two lists of location IDs.

Each line holds two location IDs, one of the left list and one of the right list. The smallest of
the left list is paired with the smallest of the right, the second-smallest with the second-smallest,
and so on; the answer is the sum of |l - r| over the pairs.

Technique: the literal reading, on purpose different from the FableScript solution (which sorts):
take the smallest number out of each list, again and again, O(n^2) (1,000 lines: 500,000 steps per
list, about a tenth of a second). `--sort` does the same with sorted(), O(n log n), and the two are
asserted equal.

Run from the repository root:

    python3 2024/day01/reference/part1.py 2024/day01/example   # 11
    python3 2024/day01/reference/part1.py 2024/day01/input     # 1258579

Prints "refused: not a list of location IDs" when a line isn't two runs of digits separated by
exactly three spaces (the puzzle's layout), as the FableScript solution does. A run of digits may
have leading zeros ("007" is 7). Blank lines at the end are ignored; an empty input totals 0.
"""
import re
import sys


def smallest_first(xs):
    xs = list(xs)
    out = []
    while xs:
        i = min(range(len(xs)), key=lambda k: xs[k])
        out.append(xs.pop(i))
    return out


def main():
    argv = [a for a in sys.argv[1:] if a != "--sort"]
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
    if "--sort" in sys.argv:
        total = sum(abs(a - b) for a, b in zip(sorted(left), sorted(right)))
    else:
        total = sum(abs(a - b) for a, b in zip(smallest_first(left), smallest_first(right)))
        assert total == sum(abs(a - b) for a, b in zip(sorted(left), sorted(right)))
    print(total)


main()
