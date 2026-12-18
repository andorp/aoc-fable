"""2025 Day 9 part 1 (Movie Theater): the largest rectangle with two red tiles as opposite corners.

The area of the rectangle with corners (x1, y1) and (x2, y2) counts the tiles in it, the corners'
rows and columns included: (|x1 - x2| + 1) * (|y1 - y2| + 1). The answer is the largest area over
all pairs of two different tiles.

Technique: every pair, O(n^2) (496 tiles: 122,760 pairs, well under a second in Python). This is
the literal reading on purpose: the FableScript solution tests far fewer pairs (the four
staircases), so the oracle must not share that idea.

Run from the repository root:

    python3 2025/day09/reference/part1.py 2025/day09/example   # 50
    python3 2025/day09/reference/part1.py 2025/day09/input     # 4782268188

Prints "refused: fewer than two tiles" when the input has fewer than two lines, and "refused: not a
list of tiles" when a line isn't two runs of digits joined by a comma (no sign, no spaces).
"""
import re
import sys


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day09/input"
    with open(path) as f:
        lines = [line.rstrip("\n") for line in f]
    while lines and lines[-1] == "":
        lines.pop()
    if len(lines) < 2:
        print("refused: fewer than two tiles")
        return
    if not all(re.fullmatch(r"[0-9]+,[0-9]+", line) for line in lines):
        print("refused: not a list of tiles (column,row in digits on each line)")
        return
    tiles = [tuple(map(int, line.split(","))) for line in lines]
    best = 0
    for i in range(len(tiles)):
        x1, y1 = tiles[i]
        for j in range(i + 1, len(tiles)):
            x2, y2 = tiles[j]
            best = max(best, (abs(x1 - x2) + 1) * (abs(y1 - y2) + 1))
    print(best)


main()
