"""2024 Day 6 part 2: random maps, both bundles against the reference's two programs.

Each map is drawn as in sweep.py (1-14 rows and columns, ragged in a third of them, obstructions at a
random density, one guard facing any way). The brute force (`brute`: every floor place, every step)
is the oracle; the fast reference (`answer`: jumps from the step onto each place of her walk) must
agree with it, and so must every bundle. Maps on which she never leaves are refused by all three; a
bundle's refusal elsewhere is counted on its own (a wrong hint or a test that is too strict, never a
wrong number). Ten spirals (gen.py) add long walks with many turns.

    python3 2024/day06/reference/sweep2.py [count] [seed]     # default 300 maps, seed 1

Run from the repository root, after scripts/build-js.py 2024/day06.
"""
import os, random, subprocess, sys, tempfile

sys.path.insert(0, os.path.dirname(__file__))
from part2 import answer, brute
from gen import spiral
from sweep import lab

BUNDLES = ["2024/day06/js/part2.js", "2024/day06/js/part2.opt.js"]


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    texts = [lab(rng) for _ in range(n)] + ["\n".join("".join(row) for row in spiral(k)) + "\n" for k in range(5, 15)]
    wrong = refused = loops = answered = positive = 0
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "g")
        for text in texts:
            open(path, "w").write(text)
            want = brute(text)
            fast = answer(text)
            if fast != want:
                wrong += 1
                print(f"WRONG reference: {fast} != {want}\n{text}")
            if want.startswith("refused"):
                loops += 1
            else:
                answered += 1
                positive += want != "0"
            for b in BUNDLES:
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                if want.startswith("refused"):
                    if not got.startswith("refused"):
                        wrong += 1
                        print(f"WRONG {b}: {got}, the reference refuses\n{text}")
                elif got.startswith("refused"):
                    refused += 1
                    print(f"REFUSED {b}: {got}\n{text}")
                elif got != want:
                    wrong += 1
                    print(f"WRONG {b}: {got} != {want}\n{text}")
    print(f"{len(texts)} maps, {answered} answered ({positive} with a place that traps her) and {loops} loops (refused by all): "
          f"{wrong} wrong, {refused} refused")
    sys.exit(1 if wrong or refused else 0)


if __name__ == "__main__":
    main()
