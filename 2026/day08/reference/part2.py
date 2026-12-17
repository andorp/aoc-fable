"""Day 8 part 2, reference implementation: trace each position back to the seed.

Independent of FableScript. Step n appends a block of n letters after
s + n(n-1)/2 letters (for a seed of s letters, while every block is full);
letter k of that block is the letter at 2n - 2 - k. A position reaches the
seed in O(log log p) hops, each an integer square root, so any start works.
Checked against part1.py on every position up to 3,000 for four seeds.

    python3 2026/day08/reference/part2.py 2026/day08/example          # edebcaac
    python3 2026/day08/reference/part2.py 2026/day08/input            # vbwtwnjvbdtqwnjv
    python3 2026/day08/reference/part2.py 2026/day08/input 0          # part 1's answer
"""
import sys
from math import isqrt

from common import read_input


def letter(seed, p):
    """The letter at 0-based position p."""
    s = len(seed)
    while p >= s:
        n = (1 + isqrt(1 + 8 * (p - s))) // 2  # the step whose block holds p
        while s + n * (n - 1) // 2 > p:
            n -= 1
        while s + (n + 1) * n // 2 <= p:
            n += 1
        k = p - (s + n * (n - 1) // 2)
        assert 0 <= k < n
        src = 2 * n - 2 - k
        assert src < s + n * (n - 1) // 2, "short block"
        p = src
    return seed[p]


def password(seed, start, length):
    """`length` letters from the 1-based `start`."""
    return ''.join(letter(seed, start - 1 + i) for i in range(length))


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2026/day08/input'
    offset = int(sys.argv[2]) if len(sys.argv) > 2 else 100000000000000
    seed, start, length = read_input(path)
    print(password(seed, start + offset, length))
