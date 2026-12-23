"""2024 Day 22, part 1: the sum of the 2000th new secret number of every buyer.

    python3 2024/day22/reference/part1.py 2024/day22/example      # 37327623
    python3 2024/day22/reference/part1.py 2024/day22/input [steps]

The puzzle's process, literally: 2000 steps of three mixes and prunes per buyer, O(buyers * steps), about
two seconds on the input. No matrices, so it shares no idea with part1.fab.
"""
import sys

PRUNE = 16777216


def following(n):
    n = (n ^ (n * 64)) % PRUNE
    n = (n ^ (n // 32)) % PRUNE
    n = (n ^ (n * 2048)) % PRUNE
    return n


def total(secrets, steps=2000):
    s = 0
    for n in secrets:
        for _ in range(steps):
            n = following(n)
        s += n
    return s


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day22/input"
    steps = int(sys.argv[2]) if len(sys.argv) > 2 else 2000
    assert (42 ^ 15, 100000000 % PRUNE) == (37, 16113920)
    print(total([int(l) for l in open(path).read().split()], steps))
