"""2024 Day 11: a random sweep of both bundles of both parts against the reference.

Each round draws a row of 1 to 12 stones and a number of blinks from 0 to 30, and runs part 1 with
it; every fourth round also runs part 2 on the row with its default, 75 blinks. The numbers are
drawn near the interesting values: 0, powers of ten and their neighbours (a width that changes),
numbers with zeros in their right half (leading zeros to drop), and random ones of 1 to 13 digits.
It runs `node js/partN.js` and `node js/partN.opt.js` and compares with the reference's memoized counts.
Refusals are counted apart from wrong answers: on these inputs nothing should be refused.

    python3 2024/day11/reference/sweep.py [rounds] [seed]      # default 200 rounds, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import count  # noqa: E402

DAY = "2024/day11"


def number(rnd):
    kind = rnd.randrange(4)
    if kind == 0:
        return rnd.choice([0, 1, 9, 10, 11, 99, 100, 1000, 2024])
    if kind == 1:
        p = 10 ** rnd.randrange(1, 13)
        return max(0, p + rnd.choice([-1, 0, 1]))
    if kind == 2:
        h = rnd.randrange(1, 7)
        return rnd.randrange(10 ** (h - 1), 10 ** h) * 10 ** h + rnd.randrange(0, 10 ** rnd.randrange(0, h))
    return rnd.randrange(0, 10 ** rnd.randrange(1, 14))


def main():
    rounds = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    wrong = refused = 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "row")
        for i in range(rounds):
            row = [number(rnd) for _ in range(rnd.randrange(1, 13))]
            blinks = rnd.randrange(0, 31)
            with open(path, "w") as f:
                f.write(" ".join(map(str, row)) + "\n")
            runs = [("part1.js", [str(blinks)], blinks), ("part1.opt.js", [str(blinks)], blinks)]
            if i % 4 == 0:
                runs += [("part2.js", [], 75), ("part2.opt.js", [], 75)]
            for js, extra, b in runs:
                want = str(sum(count(x, b) for x in row))
                got = subprocess.run(["node", f"{DAY}/js/{js}", path] + extra, capture_output=True, text=True).stdout.strip()
                if got.startswith("refused"):
                    refused += 1
                    print("REFUSED", js, row, b, got)
                elif got != want:
                    wrong += 1
                    print("WRONG", js, row, b, got, want)
    print(f"{rounds} rounds: {wrong} wrong, {refused} refused")
    sys.exit(1 if wrong or refused else 0)


if __name__ == "__main__":
    main()
