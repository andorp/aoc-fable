"""2024 Day 12, part 2: the total price with the bulk discount, area times number of sides.

"Each straight section of fence counts as a side, regardless of how long it is." The reference
follows the words: part 1's regions (part1.py), each region's pieces of fence (a plot and the way
out of it), and the pieces grouped into straight sections: two pieces belong together if they face
the same way and their plots are next to each other along the fence. A section is what such
steps link, found by a search over the set of pieces. O(plots).

`corners` is an independent count for the sweep: a region has as many sides as corners, and a corner
is seen from one plot and the three neighbours around one of its four vertices.

Run from the repository root:

    python3 2024/day12/reference/part2.py 2024/day12/example   # 1206
    python3 2024/day12/reference/part2.py 2024/day12/input     # 869070

With `--blind` a piece forgets which way it faces beyond "horizontal or vertical", so that a fence
connects across the middle where two regions touch diagonally: the mistake the puzzle warns about.
"""
import sys

import part1

WAYS = ((-1, 0), (0, 1), (1, 0), (0, -1))


def pieces(cells, blind=False):
    """The region's pieces of fence. Blind: the unit edge itself, without the side the region is on."""
    inside = set(cells)
    out = set()
    for y, x in cells:
        for dy, dx in WAYS:
            if (y + dy, x + dx) not in inside:
                if blind:
                    out.add((max(y, y + dy), x, 'h') if dx == 0 else (y, max(x, x + dx), 'v'))
                else:
                    out.add((y, x, (dy, dx)))
    return out


def sides(cells, blind=False):
    left = pieces(cells, blind)
    count = 0
    while left:
        count += 1
        todo = [left.pop()]
        while todo:
            y, x, way = todo.pop()
            across = way == 'h' or (way != 'v' and way[1] == 0)
            for step in (-1, 1):
                q = (y, x + step, way) if across else (y + step, x, way)
                if q in left:
                    left.remove(q)
                    todo.append(q)
    return count


def corners(cells):
    inside = set(cells)
    n = 0
    for y, x in cells:
        for dy in (-1, 1):
            for dx in (-1, 1):
                v, h, d = (y + dy, x) in inside, (y, x + dx) in inside, (y + dy, x + dx) in inside
                n += (not v and not h) or (v and h and not d)
    return n


def price(rows, count=sides):
    return sum(len(cells) * count(cells) for ch, cells, depth in part1.regions(rows))


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else '2024/day12/input'
    rows = part1.rows_of(open(path).read())
    if any(not ('A' <= ch <= 'Z') for row in rows for ch in row):
        print('refused: not a map of capital letters')
        sys.exit(0)
    print(price(rows, (lambda cells: sides(cells, True)) if '--blind' in sys.argv else sides))
