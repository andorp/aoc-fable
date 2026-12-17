"""Day 8 part 1, reference implementation: grow the string, read the window.

Independent of FableScript: the literal process, with no cleverness. Each
step N appends the N letters from the Nth, reversed. It builds the whole
string, so it is O(start) in memory and time: fine for part 1 (1,719
letters), hopeless for part 2.

    python3 2026/day08/reference/part1.py 2026/day08/example    # dceacbed
    python3 2026/day08/reference/part1.py 2026/day08/input      # qvbdtwnjwqjdtwqv
"""
import sys

from common import read_input


def password(seed, start, length):
    s = list(seed)
    n = 1
    while len(s) < start - 1 + length:
        block = s[n - 1:2 * n - 1]
        if len(block) < n:
            return None  # a short block: the string can't grow far enough (one-letter seeds)
        s += block[::-1]
        n += 1
    return ''.join(s[start - 1:start - 1 + length])


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2026/day08/input'
    print(password(*read_input(path)))
