"""Day 10 part 1, reference: the fewest instructions per region, multiplied.

What it computes. Each region is a grid of paths (.), crystals (#), robots (@, on a path) and
shelters (S). One instruction moves one robot one step up, down, left or right, onto a path or a
shelter not occupied by another robot. For each region: the fewest instructions that put every
robot on its own shelter; then the product over the regions.

Technique. Robots in different connected components of the open cells never meet, so the
region's minimum is the sum of the components' minima. Inside a component the search is literal:
a breadth-first search over *configurations* (the sorted tuple of the component's robot
positions, robots being interchangeable for the goal), one instruction per edge, stopping at the
first configuration where every robot is on a shelter. With k robots in a component of m cells
that is O(m^k) configurations; the puzzle's components hold one robot each (checked and printed
with --verbose), so it is O(m) per component and O(cells) per region. A component with robots and
no reachable all-on-shelters configuration makes the region unsolvable (printed as such).

It shares nothing with the FableScript solution, which certifies a potential function and a plan.

Run from the repository root:
    python3 2026/day10/reference/part1.py 2026/day10/example     # 48384 (28 * 36 * 48)
    python3 2026/day10/reference/part1.py 2026/day10/input       # 45408190464 (52 * 108 * 84 * 128 * 752)
    python3 2026/day10/reference/part1.py 2026/day10/input --verbose
"""
import sys
from collections import deque


def regions(text):
    return [b.split("\n") for b in text.strip("\n").split("\n\n") if b.strip()]


def components(g):
    H = len(g)
    seen = {}
    comps = []
    for r in range(H):
        for c in range(len(g[r])):
            if g[r][c] != "#" and (r, c) not in seen:
                seen[(r, c)] = len(comps)
                cells, q = [], deque([(r, c)])
                while q:
                    a, b = q.popleft()
                    cells.append((a, b))
                    for x, y in ((a - 1, b), (a + 1, b), (a, b - 1), (a, b + 1)):
                        if 0 <= x < H and 0 <= y < len(g[x]) and g[x][y] != "#" and (x, y) not in seen:
                            seen[(x, y)] = len(comps)
                            q.append((x, y))
                comps.append(cells)
    return comps


def fewest(g, cells):
    """BFS over configurations of the robots in one component; None if unsolvable."""
    cellset = set(cells)
    shelters = {p for p in cells if g[p[0]][p[1]] == "S"}
    start = tuple(sorted(p for p in cells if g[p[0]][p[1]] == "@"))
    if not start:
        return 0
    dist = {start: 0}
    q = deque([start])
    while q:
        conf = q.popleft()
        if all(p in shelters for p in conf):
            return dist[conf]
        occ = set(conf)
        for i, (a, b) in enumerate(conf):
            for x, y in ((a - 1, b), (a + 1, b), (a, b - 1), (a, b + 1)):
                if (x, y) in cellset and (x, y) not in occ:
                    nxt = tuple(sorted(conf[:i] + ((x, y),) + conf[i + 1:]))
                    if nxt not in dist:
                        dist[nxt] = dist[conf] + 1
                        q.append(nxt)
    return None


def main():
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("-") else "2026/day10/input"
    verbose = "--verbose" in sys.argv
    product = 1
    for k, g in enumerate(regions(open(path).read())):
        if any(ch not in "#.@S" for row in g for ch in row):
            print(f"region {k}: a character other than # . @ S")
            return
        total = 0
        for cells in components(g):
            n = fewest(g, cells)
            if verbose:
                robots = sum(g[r][c] == "@" for r, c in cells)
                shelters = sum(g[r][c] == "S" for r, c in cells)
                print(f"region {k}: component of {len(cells)} cells, {robots} robots, {shelters} shelters: {n}")
            if n is None:
                print(f"region {k}: unsolvable")
                return
            total += n
        if verbose:
            print(f"region {k}: {total}")
        product *= total
    print(product)


main()
