#!/usr/bin/env python3
"""2024 Day 23, part 1: sets of three inter-connected computers, at least one name starting with t.

    python3 2024/day23/reference/part1.py 2024/day23/example     # 7
    python3 2024/day23/reference/part1.py 2024/day23/input       # 1314
    python3 2024/day23/reference/part1.py 2024/day23/example all # 12: every set, whatever the names

Technique: for each connection, the common neighbours of its two ends (set intersection); each set of three is found once
from each of its three connections, so the sum is divided by three. O(m * d) for m connections and d neighbours at most.
`brute` is the literal reading, every three computers tested: O(n^3), for the sweep's small networks.
"""
import itertools
import sys


def neighbours(lines):
    near = {}
    for line in lines:
        a, b = line.split("-")
        near.setdefault(a, set()).add(b)
        near.setdefault(b, set()).add(a)
    return near


def starts_with_t(*names):
    return any(n[0] == "t" for n in names)


def count(lines, want=starts_with_t):
    near = neighbours(lines)
    found = 0
    for a in near:
        for b in near[a]:
            if a < b:
                found += sum(1 for c in near[a] & near[b] if c != a and c != b and want(a, b, c))
    assert found % 3 == 0
    return found // 3


def brute(lines, want=starts_with_t):
    links = {tuple(line.split("-")) for line in lines}
    names = sorted({n for link in links for n in link})
    linked = lambda x, y: (x, y) in links or (y, x) in links
    return sum(1 for a, b, c in itertools.combinations(names, 3) if linked(a, b) and linked(a, c) and linked(b, c) and want(a, b, c))


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2024/day23/input") as f:
        text = f.read().split()
    print(count(text, (lambda *names: True) if sys.argv[2:] == ["all"] else starts_with_t))
