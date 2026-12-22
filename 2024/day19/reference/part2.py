#!/usr/bin/env python3
"""2024 Day 19, part 2: in how many different ways can each design be laid out? The sum over the designs.

ways[j], the number of rows of towels that lay the first j stripes, from the left: ways[0] = 1, and ways[j] is the sum of ways[j - L] over
the lengths L for which the L stripes before j are a pattern. A pattern that is listed twice is one pattern: two rows of the same patterns in
the same order are one way. O(n * longest towel) set look-ups per design. (The FableScript program goes from the right, and through a trie.)

    python3 2024/day19/reference/part2.py 2024/day19/example    # 16
    python3 2024/day19/reference/part2.py 2024/day19/input      # 796449099271652
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import read  # noqa: E402


def count(towels, design):
    patterns = set(towels)
    lengths = sorted({len(t) for t in patterns})
    ways = [1] + [0] * len(design)
    for j in range(1, len(design) + 1):
        ways[j] = sum(ways[j - n] for n in lengths if n <= j and design[j - n:j] in patterns)
    return ways[-1]


if __name__ == "__main__":
    sys.set_int_max_str_digits(0)  # a design of 20,000 stripes has a count of 5,000 digits
    towels, designs = read(sys.argv[1] if len(sys.argv) > 1 else "2024/day19/input")
    print(sum(count(towels, d) for d in designs))
