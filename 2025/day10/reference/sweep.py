"""2025 Day 10, part 1: a random sweep comparing both JavaScript bundles with the reference (part1.py).

Each round writes a few random machines (1 to 10 lights, 1 to 13 buttons, each listing its lights in increasing
order) to a file in a temporary folder and runs `node 2025/day10/js/part1.js` and `part1.opt.js` on it. Most
diagrams are made by pressing random buttons, so they can be configured; some are random, and those the
reference can't configure must be refused with "no presses configure". A refusal of a machine the reference
solves is counted as a refusal, apart from wrong answers.

    python3 2025/day10/reference/sweep.py [rounds] [seed]      # default 200 rounds, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import fewest  # noqa: E402


def machine(rng):
    n = rng.randint(1, 10)
    buttons = [sorted(rng.sample(range(n), rng.randint(1, n))) for _ in range(rng.randint(1, 13))]
    if rng.random() < 0.8:
        on = [0] * n
        for b in buttons:
            if rng.random() < 0.4:
                for i in b:
                    on[i] ^= 1
    else:
        on = [rng.randint(0, 1) for _ in range(n)]
    jolts = [rng.randint(0, 300) for _ in range(n)]
    line = "[" + "".join("#" if x else "." for x in on) + "] " + " ".join("(" + ",".join(map(str, b)) + ")" for b in buttons)
    line += " {" + ",".join(map(str, jolts)) + "}"
    goal = sum(1 << i for i in range(n) if on[i])
    return line, fewest(goal, [sum(1 << i for i in b) for b in buttons])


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
            for bundle in ("part1.js", "part1.opt.js"):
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
