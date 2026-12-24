#!/usr/bin/env python3
"""2024 Day 24, part 2: the wires of the four swaps that make the device add.

    python3 2024/day24/reference/part2.py [input]        # cqr,ncd,nfj,qnw,vkg,z15,z20,z37 on ours

Technique: by behaviour, with no assumption about how the adder is built. 256 random pairs of numbers (some with carries that run far; all pairs up to 6 bits) are put on
the wires at once, one per bit of a Python integer. The lowest wrong z wire is k. Some swap must then change what z_k gets, so one of its two
gates is among the gates that z_k depends on; every such swap is tried, and kept if the z wires up to k are right afterwards. Repeat, up to four swaps.
All solutions are collected, so that the answer is known to be the only one that such a search can find.

Assumed: the swaps can be put in an order in which each one makes the lowest wrong wire right. The answer is tested by random patterns, not proven.
Cost: at each level (gates z_k depends on) * gates short simulations, O(gates^2 * bits) at worst.
"""
import random
import sys

import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import part1

COUNT = 256
OPS = part1.GATES


def patterns(n):
    """the start values and the sums; every pair of numbers if there are at most 4096 pairs, and 256 random ones otherwise"""
    r = random.Random(24)
    xs = [r.getrandbits(n) for _ in range(COUNT)]
    ys = [r.getrandbits(n) for _ in range(COUNT)]
    for i in range(0, COUNT, 4):          # y = -x or so: the carry runs all the way
        ys[i] = (~xs[i] + r.randint(0, 2)) & ((1 << n) - 1)
    if n <= 6:
        xs = [a for a in range(1 << n) for _ in range(1 << n)]
        ys = [b for _ in range(1 << n) for b in range(1 << n)]
    column = lambda vs, i: sum(((v >> i) & 1) << j for j, v in enumerate(vs))
    start = {}
    for i in range(n):
        start[f"x{i:02}"] = column(xs, i)
        start[f"y{i:02}"] = column(ys, i)
    return start, [column([a + b for a, b in zip(xs, ys)], i) for i in range(n + 1)]


def value(w, gates, memo, path):
    """what w carries for every pattern, or None if it waits forever"""
    if w in memo:
        return memo[w]
    if w not in gates or w in path:
        return None
    path.add(w)
    a, op, b = gates[w]
    u = value(a, gates, memo, path)
    v = value(b, gates, memo, path) if u is not None else None
    path.discard(w)
    if u is None or v is None:
        return None
    memo[w] = OPS[op](u, v)
    return memo[w]


def lowest(gates, start, want):
    memo = dict(start)
    for i, s in enumerate(want):
        if value(f"z{i:02}", gates, memo, set()) != s:
            return i
    return len(want)


def pairings(ws):
    if not ws:
        yield []
    for i in range(1, len(ws)):
        for rest in pairings(ws[1:i] + ws[i + 1:]):
            yield [(ws[0], ws[i])] + rest


def works(text, names):
    """does the device add if these outputs are exchanged in pairs, some way? Every way to pair them up is tried (105 for eight)"""
    starts, lines = part1.read(text)
    start, want = patterns(len(starts) // 2)
    for pairs in pairings(names.split(",")):
        new = {p: q for a, b in pairs for p, q in ((a, b), (b, a))}
        if lowest({new.get(c, c): (a, op, b) for a, op, b, c in lines}, start, want) == len(want):
            return True
    return False


def cone(w, gates, seen):
    if w in gates and w not in seen:
        seen.add(w)
        cone(gates[w][0], gates, seen)
        cone(gates[w][2], gates, seen)
    return seen


def solutions(text, count=4):
    sys.setrecursionlimit(20000)
    starts, lines = part1.read(text)
    n = len(starts) // 2
    start, want = patterns(n)
    found = {}

    def search(gates, used, pairs):
        k = lowest(gates, start, want)
        if k == len(want):
            found.setdefault(",".join(sorted(used)), len(pairs))
            return
        if len(pairs) == count:
            return
        # a gate that a right lower wire depends on may be moved too: the test decides
        for p in sorted(cone(f"z{k:02}", gates, set()) - used):
            for q in gates:
                if q != p and q not in used:
                    gates[p], gates[q] = gates[q], gates[p]
                    if lowest(gates, start, want[:k + 1]) > k:
                        search(dict(gates), used | {p, q}, pairs + [(p, q)])
                    gates[p], gates[q] = gates[q], gates[p]

    search({c: (a, op, b) for a, op, b, c in lines}, frozenset(), [])
    return found


def solve(text, count=4):
    """the answer, or None if no four swaps are found, or swaps for more than one answer, or fewer than four are enough"""
    found = solutions(text, count)
    return next(iter(found)) if len(found) == 1 and set(found.values()) == {count} else None


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2024/day24/input") as f:
        text = f.read()
    for names, pairs in solutions(text).items():
        print(names, f"({pairs} swaps)" if pairs != 4 else "")
