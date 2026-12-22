"""2024 Day 15, part 1: the sum of the boxes' GPS coordinates after the robot's moves.

    python3 2024/day15/reference/part1.py [file] [--map]     # default: 2024/day15/input
    2024/day15/example -> 10092, 2024/day15/cases/small -> 2028, input -> 1492518

Technique: the puzzle's sentence as a recursion on sets of places. `push(p)` tries to move what is at p: a wall stops it, a
box first pushes what is in front of it. The boxes are a set of places and a chain of k boxes is k removals and k insertions:
O(moves x longest chain), a dictionary for the walls. With --map it also draws the warehouse, as the puzzle does.
It also counts how the attempts went (on stderr with --stats).
"""
import sys

WAY = {"^": (-1, 0), ">": (0, 1), "v": (1, 0), "<": (0, -1)}


def read(text):
    top, bottom = text.split("\n\n", 1)
    rows = top.split("\n")
    at = {(r, c): x for r, row in enumerate(rows) for c, x in enumerate(row)}
    return rows, at, bottom.replace("\n", "")


def run(text, stats=None):
    rows, at, moves = read(text)
    free = {p for p, x in at.items() if x != "#"}      # anything else, the edge of the map included, stops a box
    boxes = {p for p, x in at.items() if x == "O"}
    (robot,) = [p for p, x in at.items() if x == "@"]

    for m in moves:
        dr, dc = WAY[m]
        chain, q = [], (robot[0] + dr, robot[1] + dc)
        while q in boxes:
            chain.append(q)
            q = (q[0] + dr, q[1] + dc)
        ok = q in free
        if stats is not None:
            stats[(ok, len(chain))] = stats.get((ok, len(chain)), 0) + 1
        if ok:
            for b in chain:
                boxes.remove(b)
            for r, c in chain:
                boxes.add((r + dr, c + dc))
            robot = (robot[0] + dr, robot[1] + dc)
    return rows, boxes, robot


def total(boxes):
    return sum(100 * r + c for r, c in boxes)


def draw(rows, boxes, robot):
    return "\n".join("".join("#" if x == "#" else "O" if (r, c) in boxes else "@" if (r, c) == robot else "."
                             for c, x in enumerate(row)) for r, row in enumerate(rows))


if __name__ == "__main__":
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    stats = {}
    rows, boxes, robot = run(open(files[0] if files else "2024/day15/input").read(), stats)
    if "--map" in sys.argv:
        print(draw(rows, boxes, robot))
    if "--stats" in sys.argv:
        for k, n in sorted(stats.items()):
            print("moved" if k[0] else "stuck", "boxes:", k[1], "attempts:", n, file=sys.stderr)
    print(total(boxes))
