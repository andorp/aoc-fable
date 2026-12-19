"""2025 Day 12, part 1 (reference): how many regions can fit all of their listed presents.

Each region is w x h; the presents (3 x 3 shapes, any of the eight turns, on the grid, no two covering
one cell) must all go inside. Each region is decided in up to three ways:

- `boxes`: if floor(w/3) * floor(h/3) >= the number of presents, one present per 3 x 3 box fits. O(1).
- `area`: if the presents' cells outnumber the region's w*h cells, nothing fits. O(shapes).
- `exact`: otherwise, a backtracking search (the first empty cell in reading order is covered by a
  present whose first cell lands there, or left empty while the region has room to spare), with no
  memo. Exponential: 4.5 million nodes and about a minute on the example's third region. It is only
  run on regions of at most `SEARCH_AREA` cells, and the run fails on a larger undecided one.

Every region of our input is decided by the first two (557 by boxes, 443 by area); the example needs the
search for all three. With `--check`, regions of at most `SEARCH_AREA` cells are also searched when a bound
decides them, and the search must agree (the bounds are sound, so this tests the search).

    python3 2025/day12/reference/part1.py 2025/day12/example    # 2
    python3 2025/day12/reference/part1.py 2025/day12/input      # 557
"""
import sys

SEARCH_AREA = 400


def read(path):
    blocks = open(path).read().strip().split("\n\n")
    shapes = []
    for b in blocks[:-1]:
        rows = b.split("\n")[1:]
        shapes.append([(x, y) for y, r in enumerate(rows) for x, c in enumerate(r) if c == "#"])
    regions = []
    for line in blocks[-1].split("\n"):
        dims, counts = line.split(":")
        w, h = map(int, dims.split("x"))
        regions.append((w, h, list(map(int, counts.split()))))
    return shapes, regions


def turns(cells):
    """The distinct turns of a shape, each shifted to its top left corner."""
    out = set()
    c = cells
    for _ in range(2):
        for _ in range(4):
            mx = min(x for x, y in c)
            my = min(y for x, y in c)
            out.add(tuple(sorted((x - mx, y - my) for x, y in c)))
            c = [(2 - y, x) for x, y in c]
        c = [(2 - x, y) for x, y in c]
    return [list(t) for t in out]


def exact(shapes, w, h, counts):
    """Can the presents be packed? Backtracking over the first empty cell."""
    kinds = [turns(s) for s in shapes]
    need = sum(c * len(s) for c, s in zip(counts, shapes))
    if need > w * h:
        return False
    occ = [[False] * w for _ in range(h)]
    left = list(counts)

    def go(i, slack):
        if not any(left):
            return True
        while i < w * h and occ[i // w][i % w]:
            i += 1
        if i == w * h:
            return False
        y, x = divmod(i, w)
        for k, ts in enumerate(kinds):
            if left[k] == 0:
                continue
            for t in ts:
                fx, fy = min(t, key=lambda p: (p[1], p[0]))
                cells = [(x + dx - fx, y + dy - fy) for dx, dy in t]
                if all(0 <= cx < w and 0 <= cy < h and not occ[cy][cx] for cx, cy in cells):
                    for cx, cy in cells:
                        occ[cy][cx] = True
                    left[k] -= 1
                    if go(i + 1, slack):
                        return True
                    left[k] += 1
                    for cx, cy in cells:
                        occ[cy][cx] = False
        if slack > 0:
            occ[y][x] = True
            r = go(i + 1, slack - 1)
            occ[y][x] = False
            return r
        return False

    return go(0, w * h - need)


def decide(shapes, w, h, counts, check=False):
    n = sum(counts)
    cells = sum(c * len(s) for c, s in zip(counts, shapes))
    if (w // 3) * (h // 3) >= n:
        verdict = True
    elif cells > w * h:
        verdict = False
    elif w * h <= SEARCH_AREA:
        return exact(shapes, w, h, counts)
    else:
        raise SystemExit(f"undecided region {w}x{h}: too large to search")
    if check and w * h <= SEARCH_AREA:
        assert exact(shapes, w, h, counts) == verdict, (w, h, counts)
    return verdict


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day12/input"
    check = "--check" in sys.argv
    shapes, regions = read(path)
    print(sum(decide(shapes, w, h, c, check) for w, h, c in regions))


if __name__ == "__main__":
    main()
