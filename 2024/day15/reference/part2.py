"""2024 Day 15, part 2: the same moves in a warehouse that is twice as wide.

    python3 2024/day15/reference/part2.py [file] [--map] [--stats]     # default: 2024/day15/input
    2024/day15/example -> 9021, 2024/day15/cases/wide-small -> 618, input -> 1512860

Technique: a box is the place of its left half, so a box is one thing here (the FableScript program moves places, and a box is two
of them). A move collects the boxes that are pushed, breadth first: from the robot or a box, each box on a place it would move onto.
If one of them would move onto a wall, nothing changes; else all of them go one place on: O(moves x boxes pushed).
--map draws the warehouse at the end, --stats counts (on stderr) how the attempts went: moved or stuck, and how many boxes.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import WAY, read


def run(text, stats=None):
    _, at, moves = read(text)
    free = {(r, 2 * c + k) for (r, c), x in at.items() if x != "#" for k in (0, 1)}
    boxes = {(r, 2 * c) for (r, c), x in at.items() if x == "O"}
    ((r, c),) = [p for p, x in at.items() if x == "@"]
    robot = (r, 2 * c)
    for m in moves:
        dr, dc = WAY[m]
        pushed, front, ok = set(), [robot], True
        while front and ok:
            ahead = [(r + dr, c + dc) for r, c in front]
            ok = all(q in free for q in ahead)
            new = {b for r, c in ahead for b in ((r, c), (r, c - 1)) if b in boxes} - pushed
            pushed |= new
            front = [(r, c + k) for r, c in new for k in (0, 1)]
        if stats is not None:
            stats[(ok, len(pushed))] = stats.get((ok, len(pushed)), 0) + 1
        if ok:
            boxes = boxes - pushed | {(r + dr, c + dc) for r, c in pushed} if pushed else boxes
            robot = (robot[0] + dr, robot[1] + dc)
    return free, boxes, robot


def total(boxes):
    return sum(100 * r + c for r, c in boxes)


def draw(text, boxes, robot):
    rows, _, _ = read(text)
    def tile(r, c, x):
        return "[" if (r, c) in boxes else "]" if (r, c - 1) in boxes else "@" if (r, c) == robot else "#" if x == "#" else "."
    return "\n".join("".join(tile(r, 2 * c + k, x) for c, x in enumerate(row) for k in (0, 1)) for r, row in enumerate(rows))


if __name__ == "__main__":
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    stats = {}
    text = open(files[0] if files else "2024/day15/input").read()
    _, boxes, robot = run(text, stats)
    if "--map" in sys.argv:
        print(draw(text, boxes, robot))
    if "--stats" in sys.argv:
        for k, n in sorted(stats.items()):
            print("moved" if k[0] else "stuck", "boxes:", k[1], "attempts:", n, file=sys.stderr)
    print(total(boxes))
