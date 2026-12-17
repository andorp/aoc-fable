"""Day 11 part 2: how many location IDs the logistics software turns into an item number.

What it computes: the number of integers x, negative ones included, for which the program in the
input file, started with acc = x, ends with the item number (2026 unless given).

Technique: backwards with intervals. The set of values that still lead to the item number is kept
as sorted, disjoint, merged intervals [lo, hi]. Through one instruction, from the last to the
first, an interval gives the values the instruction moves into it (and at which its condition
holds), and the part of itself where the condition fails. Merging neighbours matters: without it
the input passes 2.6 million intervals after 70 instructions; with it, 73,792 at most.
O(sum of the set sizes * log) : 0.3 s on the input, but 30 s on the input three times over.

part2.fab goes the other way: forwards, counting how many location IDs have reached each value.
The same algorithm is here as `forward` (--forward), for inputs too long for the intervals; it
shares nothing with `backward` but the parsing.

Run from the repository root:
    python3 2026/day11/reference/part2.py 2026/day11/example            # 40
    python3 2026/day11/reference/part2.py 2026/day11/input              # see 2026/day11/README.md
    python3 2026/day11/reference/part2.py 2026/day11/input 11           # another item number
    python3 2026/day11/reference/part2.py --forward 2026/day11/input    # the same, the other way
    python3 2026/day11/reference/part2.py --list 2026/day11/example     # every location ID (small answers only)
Refusals are part 1's.
"""
import re, sys
from collections import defaultdict

import part1


def instruction(line):
    """(k, sign, side, y): acc becomes sign * acc + k, if acc is on that side of y."""
    w = line.split()
    k, sign = (int(w[4]), 1) if w[3] == "+" else (int(w[2]), -1)
    return (k, sign, w[7], int(w[8])) if len(w) > 5 else (k, sign, None, None)


def backward(lines, item, sizes=None):
    """The location IDs that produce the item, as sorted disjoint intervals."""
    runs = [(item, item)]
    for line in reversed(lines):
        k, sign, side, y = instruction(line)
        new = []
        for a, b in runs:
            p, q = (a - k, b - k) if sign == 1 else (k - b, k - a)
            if side == "<":
                new += [(p, min(q, y - 1)), (max(a, y), b)]
            elif side == ">":
                new += [(max(p, y + 1), q), (a, min(b, y))]
            else:
                new.append((p, q))
        runs = []
        for a, b in sorted(r for r in new if r[0] <= r[1]):
            if runs and a == runs[-1][1] + 1:
                runs[-1] = (runs[-1][0], b)
            else:
                assert not runs or a > runs[-1][1], "two values with a common origin"
                runs.append((a, b))
        if sizes is not None:
            sizes.append(len(runs))
    return runs


def forward(lines, item, sizes=None):
    """The number of them: base + the jumps at or before v location IDs have reached the value v."""
    base, jumps = 1, {}
    for line in lines:
        k, sign, side, y = instruction(line)
        cut = None if side is None else y if side == "<" else y + 1
        moves, stays = (base, jumps), (0, {})
        if cut is not None:
            at = base + sum(d for c, d in jumps.items() if c < cut)
            low = (base, {**{c: d for c, d in jumps.items() if c < cut}, cut: -at})
            high = {c: d for c, d in jumps.items() if c >= cut}
            high[cut] = high.get(cut, 0) + at
            moves, stays = (low, (0, high)) if side == "<" else ((0, high), low)
        mb, mj = moves
        if sign == 1:
            mj = {c + k: d for c, d in mj.items()}
        else:
            mb, mj = mb + sum(mj.values()), {k - c + 1: -d for c, d in mj.items()}
        jumps = defaultdict(int, mj)
        for c, d in stays[1].items():
            jumps[c] += d
        base, jumps = mb + stays[0], {c: d for c, d in jumps.items() if d}
        if sizes is not None:
            sizes.append(len(jumps))
    return base + sum(d for c, d in jumps.items() if c <= item)


def count(lines, item):
    return sum(b - a + 1 for a, b in backward(lines, item))


def main():
    flags = {a for a in sys.argv[1:] if a.startswith("--")}
    args = [a for a in sys.argv[1:] if a not in flags]
    path = args[0] if args else "2026/day11/input"
    word = args[1] if len(args) > 1 else "2026"
    try:
        text = open(path).read()
    except FileNotFoundError:
        text = ""
    lines = part1.program(text)
    if not lines or not re.fullmatch(part1.NUM, word):
        print("refused")
        return
    if "--list" in flags:
        print(*(x for a, b in backward(lines, int(word)) for x in range(a, b + 1)))
    else:
        print((forward if "--forward" in flags else count)(lines, int(word)))


if __name__ == "__main__":
    main()
