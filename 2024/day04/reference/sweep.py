"""2024 Day 4: random word searches, both bundles of both parts against the references.

Each grid is drawn small (1-12 rows, ragged or not), from XMAS letters with some junk
(".", "x"), with words planted in random ways and X-MASes planted in random turns, so that
most grids have several of each, some of them overlapping or sharing corners. Every bundle
must print its reference's number; a refusal is counted on its own (part 1's certificate
refuses a wrong hint, so a refusal on a valid grid is a bug of the hint, not a wrong answer;
part 2 has nothing to refuse).

    python3 2024/day04/reference/sweep.py [count] [seed]     # default 300 grids, seed 1

Run from the repository root, after scripts/build-js.py 2024/day04.
"""
import os, random, subprocess, sys, tempfile

sys.path.insert(0, os.path.dirname(__file__))
from part1 import count, WAYS
from part2 import count as count2

BUNDLES = [("2024/day04/js/part1.js", count), ("2024/day04/js/part1.opt.js", count),
           ("2024/day04/js/part2.js", count2), ("2024/day04/js/part2.opt.js", count2)]


def grid(rng):
    rows = rng.randint(1, 12)
    width = rng.randint(1, 12)
    ragged = rng.random() < 0.3
    alphabet = "XMAS" * 6 + ".x"
    g = [[rng.choice(alphabet) for _ in range(rng.randint(1, width) if ragged else width)] for _ in range(rows)]
    for _ in range(rng.randint(0, 15)):
        r, c = rng.randrange(rows), rng.randrange(width)
        dr, dc = rng.choice(WAYS)
        cells = [(r + k * dr, c + k * dc) for k in range(4)]
        if all(0 <= a < rows and 0 <= b < len(g[a]) for a, b in cells):
            for (a, b), ch in zip(cells, "XMAS"):
                g[a][b] = ch
    for _ in range(rng.randint(0, 6)):
        r, c = rng.randrange(1, rows + 1), rng.randrange(1, width + 1)
        one, two = rng.choice(["MS", "SM"]), rng.choice(["MS", "SM"])
        cells = [((r - 1, c - 1), one[0]), ((r + 1, c + 1), one[1]), ((r - 1, c + 1), two[0]), ((r + 1, c - 1), two[1]), ((r, c), "A")]
        if all(0 <= a < rows and 0 <= b < len(g[a]) for (a, b), ch in cells):
            for (a, b), ch in cells:
                g[a][b] = ch
    return "\n".join("".join(row) for row in g) + "\n"


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    wrong = refused = 0
    total = total2 = 0
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "g")
        for i in range(n):
            text = grid(rng)
            open(path, "w").write(text)
            total += count(text)
            total2 += count2(text)
            for b, ref in BUNDLES:
                want = str(ref(text))
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                if got.startswith("refused"):
                    refused += 1
                    print(f"REFUSED {b}:\n{text}")
                elif got != want:
                    wrong += 1
                    print(f"WRONG {b}: {got} != {want}\n{text}")
    print(f"{n} grids, {total} words and {total2} X-MASes in all: {wrong} wrong, {refused} refused")
    sys.exit(1 if wrong or refused else 0)


if __name__ == "__main__":
    main()
