"""2024 Day 7, part 2: the total calibration result with +, * and || (concatenation).

The literal reading, by sets: the values the first i numbers can make, for i = 1, 2, …, each next number
added, multiplied, or written after the value so far (`int(str(v) + w)`, w the number as written in the line,
so "combines the digits" is taken literally). No pruning, so it doesn't rely on the numbers being positive:
the sets hold every value a placement makes, at most 3^(k-1) for k numbers (16,316,856 placements on the input,
far fewer distinct values). The equations whose test value is in the last set are summed.

    python3 2024/day07/reference/part2.py 2024/day07/example   # 11387
    python3 2024/day07/reference/part2.py 2024/day07/input     # 97902809384118 on our input

With --trace it also prints how many lines are possible and the node count of the backward search that the
FableScript program uses (peel the last number n: t - n if t >= n; t / n if n divides t, any value if n = 0;
the value whose digits end in n's if t ends with them), and asserts that it agrees with the sets.
With --brute it checks the sets against every placement (itertools.product), for small inputs.
"""
import itertools
import sys


def read(path):
    eqs = []
    for line in open(path).read().splitlines():
        test, rest = line.split(":")
        eqs.append((int(test), rest.split()))
    return eqs


def possible(test, words):
    vals = {int(words[0])}
    for w in words[1:]:
        x = int(w)
        vals = {u for v in vals for u in (v + x, v * x, int(str(v) + w))}
    return test in vals


def brute(test, words):
    for ops in itertools.product("+*|", repeat=len(words) - 1):
        v = int(words[0])
        for o, w in zip(ops, words[1:]):
            v = v + int(w) if o == "+" else v * int(w) if o == "*" else int(str(v) + w)
        if v == test:
            return True
    return False


def backward(test, words, count):
    count[0] += 1
    n = int(words[-1])
    if len(words) == 1:
        return n == test
    rest = words[:-1]
    if test >= n and backward(test - n, rest, count):
        return True
    if n == 0:
        if test == 0:
            return True
    elif test % n == 0 and backward(test // n, rest, count):
        return True
    p = 10 ** len(words[-1])
    return test % p == n and backward(test // p, rest, count)


def main():
    flags = [a for a in sys.argv[1:] if a.startswith("--")]
    argv = [a for a in sys.argv[1:] if not a.startswith("--")]
    path = argv[0] if argv else "2024/day07/input"
    eqs = read(path)
    ok = [possible(t, ws) for t, ws in eqs]
    print(sum(t for (t, ws), o in zip(eqs, ok) if o))
    if "--brute" in flags:
        assert ok == [brute(t, ws) for t, ws in eqs]
    if "--trace" in flags:
        count = [0]
        back = [backward(t, ws, count) for t, ws in eqs]
        assert back == ok
        print(f"lines {len(eqs)}, possible {sum(ok)}, placements {sum(3 ** (len(ws) - 1) for t, ws in eqs)}, backward nodes {count[0]}")


if __name__ == "__main__":
    main()
