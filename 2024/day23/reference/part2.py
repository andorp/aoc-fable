#!/usr/bin/env python3
"""2024 Day 23, part 2: the largest set of computers that are all connected to each other.

    python3 2024/day23/reference/part2.py 2024/day23/example    # co,de,ka,ta
    python3 2024/day23/reference/part2.py 2024/day23/input      # bg,bu,ce,ga,hw,jw,nf,nt,ox,tj,uu,vk,wp

Bron-Kerbosch with pivoting: it lists every set that no further computer fits into. Exponential in the worst case (3^(n/3) such
sets); on the input 1347 calls for 378 sets. part2.fab uses another technique, a branch and bound that keeps the best set only.
`brute` tries every subset (2^n), for the sweep. If several sets are the largest, all of them are printed.
"""
import itertools
import sys


def neighbours(lines):
    near = {}
    for l in lines:
        a, b = l.split("-")
        near.setdefault(a, set()).add(b)
        near.setdefault(b, set()).add(a)
    return near


def largest(lines):
    near = {x: ys - {x} for x, ys in neighbours(lines).items()}
    found = []

    def extend(r, p, x):
        if not p and not x:
            found.append(sorted(r))
            return
        pivot = max(p | x, key=lambda v: len(near[v] & p))
        for v in sorted(p - near[pivot]):
            extend(r + [v], p & near[v], x & near[v])
            p = p - {v}
            x = x | {v}

    extend([], set(near), set())
    m = max(map(len, found))
    return sorted(",".join(r) for r in found if len(r) == m)


def brute(lines):
    near = neighbours(lines)
    for k in range(len(near), -1, -1):
        found = [",".join(s) for s in itertools.combinations(sorted(near), k) if all(b in near[a] for a, b in itertools.combinations(s, 2))]
        if found:
            return found


if __name__ == "__main__":
    print(" and ".join(largest(open(sys.argv[1]).read().split())))
