"""2024 Day 6: random maps, both bundles against the reference.

Each map is drawn small (1-14 rows and columns, ragged in a third of them), with obstructions at a
random density and one guard facing any way. Many trap her in a loop: there both bundles and the
reference must refuse, and these are counted on their own. Otherwise every bundle must print the
reference's number; a refusal there is a bug of the walk (the certificate refuses a wrong hint).
Ten spirals (gen.py) add long walks with many turns.

    python3 2024/day06/reference/sweep.py [count] [seed]     # default 300 maps, seed 1

Run from the repository root, after scripts/build-js.py 2024/day06.
"""
import os, random, subprocess, sys, tempfile

sys.path.insert(0, os.path.dirname(__file__))
from part1 import answer
from gen import spiral

BUNDLES = ["2024/day06/js/part1.js", "2024/day06/js/part1.opt.js"]


def lab(rng):
    h, w = rng.randint(1, 14), rng.randint(1, 14)
    ragged = rng.random() < 0.3
    density = rng.choice([0.05, 0.15, 0.3])
    g = [["#" if rng.random() < density else "." for _ in range(rng.randint(1, w) if ragged else w)] for _ in range(h)]
    r = rng.randrange(h)
    c = rng.randrange(len(g[r]))
    g[r][c] = rng.choice("^>v<")
    return "\n".join("".join(row) for row in g) + "\n"


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    texts = [lab(rng) for _ in range(n)] + ["\n".join("".join(row) for row in spiral(k)) + "\n" for k in range(5, 15)]
    wrong = refused = loops = answered = 0
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "g")
        for text in texts:
            open(path, "w").write(text)
            want = answer(text)
            if want.startswith("refused"):
                loops += 1
            else:
                answered += 1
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
    print(f"{len(texts)} maps, {answered} answered and {loops} loops (refused by all): {wrong} wrong, {refused} refused")
    sys.exit(1 if wrong or refused else 0)


if __name__ == "__main__":
    main()
