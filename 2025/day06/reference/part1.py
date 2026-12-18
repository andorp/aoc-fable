"""2025 Day 6 part 1 (Trash Compactor): the grand total of a cephalopod math worksheet.

The worksheet is a grid of characters: number rows, then one operator row. Problems are the
maximal runs of columns that are not entirely spaces ("separated by a full column of only spaces").
In each problem, every number row holds one number (its digits in the problem's columns, with
spaces around them only), and the operator row holds exactly one `+` or `*`. The answer is the sum
of each problem's numbers added or multiplied.

Technique: split the columns at the all-space ones, then read each block row by row (the literal
reading, not "the k-th word of each line", which agrees only on well-formed sheets).
O(rows x columns). Anything else (ragged lines, a digit in the operator row, two numbers in one
cell, an empty cell, no or two operators in a problem) is refused with "refused".

    python3 2025/day06/reference/part1.py 2025/day06/example   # 4277556
    python3 2025/day06/reference/part1.py 2025/day06/input     # 6605396225322
"""
import re
import sys


def solve(text):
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
        for r in rows:
            cell = r[start:c]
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
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day06/input"
    answer = solve(open(path).read())
    print("refused" if answer is None else answer)
