"""2025 Day 6 part 2 (Trash Compactor): the grand total, read as cephalopod math.

Problems are cut as in part 1: maximal runs of columns that are not entirely spaces. Now every
column of a problem is one number, its digits from top to bottom (spaces above and below only), and
the numbers are read from the rightmost column to the leftmost. The sign row holds exactly one `+`
or `*` per problem. The answer is the sum of each problem's numbers added or multiplied, in that order.

Technique: split the columns at the all-space ones, then read each column of a block top to bottom,
right to left. O(rows x columns). Anything else (ragged lines, a digit in the sign row, a column of a
problem with no digit or with a gap between digits, no or two signs in a problem) is refused.
Also checks that the order doesn't matter: the same total read left to right (`--left-to-right`).

    python3 2025/day06/reference/part2.py 2025/day06/example   # 3263827
    python3 2025/day06/reference/part2.py 2025/day06/input     # 11052310600986
"""
import re
import sys


def solve(text, left_to_right=False):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    if len(lines) < 2:
        return None
    width = len(lines[0])
    if any(len(l) != width for l in lines):
        return None
    *rows, ops = lines
    if any(c not in " 0123456789" for l in rows for c in l) or any(c not in " +*" for c in ops):
        return None
    blank = [all(l[c] == " " for l in lines) for c in range(width)]
    total, c = 0, 0
    while c < width:
        if blank[c]:
            c += 1
            continue
        start = c
        while c < width and not blank[c]:
            c += 1
        nums = []
        order = range(start, c) if left_to_right else range(c - 1, start - 1, -1)
        for col in order:
            cell = "".join(r[col] for r in rows)
            if not re.fullmatch(r" *[0-9]+ *", cell):
                return None
            nums.append(int(cell))
        signs = ops[start:c].replace(" ", "")
        if len(signs) != 1:
            return None
        value = nums[0]
        for n in nums[1:]:
            value = value + n if signs == "+" else value * n
        total += value
    return total


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "2025/day06/input"
    answer = solve(open(path).read(), "--left-to-right" in sys.argv)
    print("refused" if answer is None else answer)
