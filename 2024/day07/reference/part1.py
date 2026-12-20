"""2024 Day 7, part 1: the total calibration result.

The sum of the test values of the equations that some placement of + and * (evaluated left to
right) makes true. The oracle is the literal reading: every one of the 2^(k-1) placements of a
line with k numbers, evaluated left to right (itertools.product), no pruning. On the input that is
269,932 placements, 0.4 s in CPython.

    python3 2024/day07/reference/part1.py 2024/day07/example   # 3749
    python3 2024/day07/reference/part1.py 2024/day07/input     # 1153997401072

With --trace it also prints how many lines are possible and the node count of the backward search
with pruning that the FableScript program uses (peel the last number: t - n if t >= n, t / n if n
divides t), for comparison with the forward enumeration.
"""
import itertools
import sys


def read(path):
    eqs = []
    for line in open(path).read().splitlines():
        test, rest = line.split(":")
        eqs.append((int(test), [int(w) for w in rest.split()]))
    return eqs


def possible(test, nums):
    for ops in itertools.product("+*", repeat=len(nums) - 1):
        v = nums[0]
        for o, x in zip(ops, nums[1:]):
            v = v + x if o == "+" else v * x
        if v == test:
            return True
    return False


def backward(test, nums, count):
    count[0] += 1
    if len(nums) == 1:
        return nums[0] == test
    n = nums[-1]
    if test >= n and backward(test - n, nums[:-1], count):
        return True
    if n == 0:
        return test == 0
    return test % n == 0 and backward(test // n, nums[:-1], count)


def main():
    argv = [a for a in sys.argv[1:] if a != "--trace"]
    path = argv[0] if argv else "2024/day07/input"
    eqs = read(path)
    total = sum(t for t, ns in eqs if possible(t, ns))
    print(total)
    if "--trace" in sys.argv:
        count = [0]
        hits = sum(1 for t, ns in eqs if backward(t, ns, count))
        assert hits == sum(1 for t, ns in eqs if possible(t, ns))
        print(f"lines {len(eqs)}, possible {hits}, placements {sum(2 ** (len(ns) - 1) for t, ns in eqs)}, backward nodes {count[0]}")


if __name__ == "__main__":
    main()
