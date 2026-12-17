#!/usr/bin/env python3
"""2025 Day 3, part 2: the largest twelve-digit number in each bank of batteries, added up.

Two ways, and they must agree on the example:

- greedy (the default): the first digit is the largest one that leaves at least eleven batteries after it, the
  leftmost of them if there are several. Then the same for the second digit in what comes after it, and so on.
  O(k n) at worst for a bank of n and k batteries, 1,200 digits looked at for one of 100.
- literal (--literal): every choice of k batteries in their order, the rule as the puzzle says it. C(n, k)
  choices: 455 for a bank of 15, but about 10^15 for one of 100, so only for short banks.

    python3 2025/day03/reference/part2.py 2025/day03/example              # 3121910778619
    python3 2025/day03/reference/part2.py 2025/day03/example --literal    # 3121910778619
    python3 2025/day03/reference/part2.py 2025/day03/input                # 170147128753455
    python3 2025/day03/reference/part2.py 2025/day03/example --trace      # bank by bank, like the puzzle
    python3 2025/day03/reference/part2.py 2025/day03/input --two          # 17092, part 1's answer
"""
import re, sys
from itertools import combinations

def greedy(bank, k):
    out, start = "", 0
    for left in range(k - 1, -1, -1):
        stop = len(bank) - left              # the batteries from stop on are needed for the other digits
        best = max(bank[start:stop])
        start = bank.index(best, start) + 1
        out += best
    return int(out)

def literal(bank, k):
    return max(int("".join(on)) for on in combinations(bank, k))

def read(path, k=12):
    banks = [line.strip() for line in open(path) if line.strip()]
    assert banks, "no banks"
    for bank in banks:
        assert re.fullmatch("[1-9]{%d,}" % k, bank), "not a bank: " + bank
    return banks

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    k = 2 if "--two" in sys.argv else 12
    best = literal if "--literal" in sys.argv else greedy
    banks = read(args[0] if args else "2025/day03/input", k)
    if "--trace" in sys.argv:
        for bank in banks:
            print(bank, best(bank, k))
    print(sum(best(bank, k) for bank in banks))
