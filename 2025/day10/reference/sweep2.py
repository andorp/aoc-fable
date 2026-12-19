"""2025 Day 10, part 2: a random sweep comparing both JavaScript bundles with the reference (part2.py).

Each round writes a few random machines (1 to 10 counters, 1 to n + 2 buttons, so that the reference's enumeration
of free variables stays small, each button listing its counters in increasing order) to a file in a temporary
folder and runs `node 2025/day10/js/part2.js` and `part2.opt.js` on it. Most joltage lists are made by pressing
random buttons a random number of times, so they can be met; some are random, and those the reference can't meet
must be refused with "no presses configure". A refusal of a machine the reference solves is counted as a refusal,
apart from wrong answers. The reference solves each machine by Gaussian elimination, the program by halving: two
different methods.

    python3 2025/day10/reference/sweep2.py [rounds] [seed]      # default 200 rounds, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part2 import fewest  # noqa: E402


def machine(rng):
    n = rng.randint(1, 10)
    buttons = [sorted(rng.sample(range(n), rng.randint(1, n))) for _ in range(rng.randint(1, min(13, n + 2)))]
    if rng.random() < 0.8:
        top = rng.choice([1, 3, 10, 25])
        jolts = [0] * n
        for b in buttons:
            k = rng.randint(0, top)
            for i in b:
                jolts[i] += k
    else:
        jolts = [rng.randint(0, 30) for _ in range(n)]
    lights = "".join(rng.choice(".#") for _ in range(n))
    line = "[" + lights + "] " + " ".join("(" + ",".join(map(str, b)) + ")" for b in buttons)
    line += " {" + ",".join(map(str, jolts)) + "}"
    return line, fewest(buttons, jolts)


def main():
    rounds = int(sys.argv[1]) if len(sys.argv) > 1 else 200
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    wrong = refused = unsolvable = 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "machines")
        for r in range(rounds):
            ms = [machine(rng) for _ in range(rng.randint(1, 5))]
            open(path, "w").write("".join(line + "\n" for line, _ in ms))
            answers = [f for _, f in ms]
            expected = None if None in answers else str(sum(answers))
            unsolvable += expected is None
            for bundle in ("part2.js", "part2.opt.js"):
                got = subprocess.run(["node", f"2025/day10/js/{bundle}", path], capture_output=True, text=True).stdout.strip()
                if expected is None:
                    if "no presses configure" not in got:
                        wrong += 1
                        print("WRONG (should refuse)", bundle, got, open(path).read())
                elif got.startswith("refused"):
                    refused += 1
                    print("REFUSED", bundle, got, open(path).read())
                elif got != expected:
                    wrong += 1
                    print("WRONG", bundle, got, expected, open(path).read())
    print(f"{rounds} rounds: {unsolvable} with a machine that can't be configured; {wrong} wrong, {refused} refused")


if __name__ == "__main__":
    main()
