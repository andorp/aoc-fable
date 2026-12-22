#!/usr/bin/env python3
"""2024 Day 19, part 1: how many designs can be laid out with the towels?

Reachable positions, from the left: position 0 is reachable, and if i is, so is i + len(t) for every towel t that the
design has at i. A design is possible if its end is reachable. Each position is expanded once, so a design of n stripes costs
O(n * towels) prefix tests. (The FableScript program goes from the right, and through a trie.)

    python3 2024/day19/reference/part1.py 2024/day19/example    # 6
    python3 2024/day19/reference/part1.py 2024/day19/input      # 267
"""
import sys


def read(path):
    head, body = open(path).read().rstrip("\n").split("\n\n", 1)
    return (head.split(", ") if head else []), body.split("\n")


def possible(towels, design):
    seen, todo = {0}, [0]
    while todo:
        i = todo.pop()
        for t in towels:
            j = i + len(t)
            if j not in seen and design.startswith(t, i):
                seen.add(j)
                todo.append(j)
    return len(design) in seen


if __name__ == "__main__":
    towels, designs = read(sys.argv[1] if len(sys.argv) > 1 else "2024/day19/input")
    print(sum(possible(towels, d) for d in designs))
