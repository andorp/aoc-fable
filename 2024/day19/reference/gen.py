#!/usr/bin/env python3
"""2024 Day 19: large inputs.

    python3 2024/day19/reference/gen.py long N      # one design of N stripes, possible only with its last towel
    python3 2024/day19/reference/gen.py many K N    # 400 patterns of 1 to 8 stripes, K designs of N stripes
    python3 2024/day19/reference/gen.py towel N     # one towel of N stripes, and a design that uses it twice
    python3 2024/day19/reference/gen.py towels N    # N different patterns of 9 stripes, 400 designs of 60
"""
import random
import sys

kind, *ns = sys.argv[1:]
ns = [int(n) for n in ns]
rnd = random.Random(1)


def word(n, letters="wubrg"):
    return "".join(rnd.choice(letters) for _ in range(n))


if kind == "long":
    towels, designs = ["r", "rr", "rrr", "g"], ["r" * (ns[0] - 1) + "g", "r" * (ns[0] - 1) + "b"]
elif kind == "many":
    towels = sorted({word(rnd.randint(1, 8), "wubr") for _ in range(400)} | {"gg"})
    designs = [word(ns[1], "wubr") if rnd.random() < 0.6 else word(ns[1] - 1, "wubr") + "g" for _ in range(ns[0])]
elif kind == "towel":
    t = word(ns[0])
    towels, designs = [t, "w"], [t + t, t + "wwu"]
else:
    towels = list(dict.fromkeys(word(9) for _ in range(ns[0])))
    designs = ["".join(rnd.choice(towels) for _ in range(6)) + rnd.choice(["wwwwww", ""]) for _ in range(400)]
print(", ".join(towels) + "\n\n" + "\n".join(designs))
