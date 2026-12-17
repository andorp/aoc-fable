"""Day 10 part 2, reference: the fewest broadcast instructions per region, multiplied.

What it computes. Each region is a grid of paths (.), crystals (#), robots (@, on a path) and
shelters (S). One broadcast instruction (up, down, left or right) goes to every robot of the
region at once: each robot moves one tile that way if it is able to, and otherwise stays. A robot
is able to move when the tile ahead is a path or a shelter and no robot stood on it before the
instruction (the puzzle doesn't say how robots get in each other's way; the input's robots never
meet). For each region: the fewest instructions after which every robot is on a shelter, no two
on one; then the product over the regions.

Technique. The state is the tuple of the robots' positions, one instruction per edge, so the
answer is a shortest path in the product of the robots' mazes. That product is far too large to
search whole: the input's second region has 12 robots in mazes of 17 tiles each (17^12 states),
and breadth-first search visits 2.7e8 of them before the goal appears at depth 25 (`bfs.c`).

  --bfs   plain breadth-first search over the product. Literal, and fine for the example and
          small random regions (the sweep), hopeless for the input's second region.
  default A* with pattern databases: for every PAIR of robots that sit in mazes of their own, the
          exact distance to the goal over the pair's product (a backward search with preimages,
          m^2 states for mazes of m tiles), and the largest over all pairs as the heuristic. A pair's
          distance is a lower bound for the whole region, because robots in different mazes never
          interact and every plan for all of them is a plan for the pair. With these, A* settles a
          few hundred to three thousand states per region. A region where two robots share a maze
          falls back to plain breadth-first search (the pair bound would ignore their collisions).

Complexity: the pair tables are O(k^2 m^2) (the input's largest is 1151^2 = 1.3e6 for the last
region's two robots), A* O(E log E) in the settled states E.

It shares nothing with the FableScript solution, which searches with single-robot bounds only (the
highest robot, and the most moves of each direction any robot needs) and certifies a potential
over the states its A* settled, with a witness plan. `bfs.c` is the brute force for the input,
`sweep2.py` the random comparison with the bundles.

Run from the repository root:
    python3 2026/day10/reference/part2.py 2026/day10/example          # 11424 (21 * 16 * 34)
    python3 2026/day10/reference/part2.py 2026/day10/example --bfs    # the same, by breadth-first search
    python3 2026/day10/reference/part2.py 2026/day10/input            # 1076446800 (33 * 25 * 34 * 72 * 533)
    python3 2026/day10/reference/part2.py 2026/day10/input --verbose
"""
import heapq
import itertools
import sys
from collections import deque

DIRS = ((-1, 0), (0, 1), (1, 0), (0, -1))  # up, right, down, left


def regions(text):
    return [b.split("\n") for b in text.strip("\n").split("\n\n") if b.strip()]


def is_open(g, r, c):
    return 0 <= r < len(g) and 0 <= c < len(g[r]) and g[r][c] != "#"


def step(g, st, d):
    """One broadcast instruction: every robot looks at the tiles as they were before it."""
    dr, dc = DIRS[d]
    occ = set(st)
    return tuple((r + dr, c + dc) if is_open(g, r + dr, c + dc) and (r + dr, c + dc) not in occ else (r, c)
                 for r, c in st)


def solved(g, st):
    return all(g[r][c] == "S" for r, c in st) and len(set(st)) == len(st)


def bfs(g, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        s = q.popleft()
        if solved(g, s):
            return dist[s]
        for d in range(4):
            t = step(g, s, d)
            if t not in dist:
                dist[t] = dist[s] + 1
                q.append(t)
    return None


def component(g, p):
    seen = {p}
    q = deque([p])
    while q:
        r, c = q.popleft()
        for dr, dc in DIRS:
            n = (r + dr, c + dc)
            if is_open(g, *n) and n not in seen:
                seen.add(n)
                q.append(n)
    return frozenset(seen)


def pair_table(g, comp_a, comp_b):
    """Exact distance to (shelter, shelter) over the product of two mazes with one robot each:
    a backward breadth-first search over preimages. A robot in a maze of its own never meets
    another, so its move depends on its own tile only."""
    def move(p, d):
        n = (p[0] + DIRS[d][0], p[1] + DIRS[d][1])
        return n if n in comp_a or n in comp_b else p

    def pre(comp):
        out = {}
        for p in comp:
            for d in range(4):
                out.setdefault((move(p, d), d), []).append(p)
        return out

    pa, pb = pre(comp_a), pre(comp_b)
    goals = [(a, b) for a in comp_a if g[a[0]][a[1]] == "S" for b in comp_b if g[b[0]][b[1]] == "S"]
    dist = {s: 0 for s in goals}
    q = deque(goals)
    while q:
        a, b = q.popleft()
        for d in range(4):
            for x in pa.get((a, d), ()):
                for y in pb.get((b, d), ()):
                    if (x, y) not in dist:
                        dist[(x, y)] = dist[(a, b)] + 1
                        q.append((x, y))
    return dist


def astar(g, start):
    comps = [component(g, p) for p in start]
    if len(set(comps)) < len(comps):
        return bfs(g, start), "bfs"
    k = len(start)
    if any(sum(g[r][c] == "S" for r, c in comp) != 1 for comp in comps):
        return bfs(g, start), "bfs"
    pairs = [(i, j, pair_table(g, comps[i], comps[j])) for i, j in itertools.combinations(range(k), 2)]
    single = []
    for comp in comps:  # one robot alone: its own breadth-first distances
        sh = [p for p in comp if g[p[0]][p[1]] == "S"][0]
        dist = {sh: 0}
        q = deque([sh])
        while q:
            r, c = q.popleft()
            for dr, dc in DIRS:
                n = (r + dr, c + dc)
                if n in comp and n not in dist:
                    dist[n] = dist[(r, c)] + 1
                    q.append(n)
        single.append(dist)
    INF = float("inf")

    def h(s):
        best = max(single[i].get(p, INF) for i, p in enumerate(s))
        for i, j, tab in pairs:
            best = max(best, tab.get((s[i], s[j]), INF))
        return best

    gbest = {start: 0}
    heap = [(h(start), 0, start)]
    closed = set()
    while heap:
        f, gs, s = heapq.heappop(heap)
        if s in closed or f == INF:
            continue
        if solved(g, s):
            return gs, f"a* settled {len(closed)}"
        closed.add(s)
        for d in range(4):
            t = step(g, s, d)
            if t not in gbest or gbest[t] > gs + 1:
                gbest[t] = gs + 1
                heapq.heappush(heap, (gs + 1 + h(t), gs + 1, t))
    return None, f"a* settled {len(closed)}"


def main():
    path = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("-") else "2026/day10/input"
    verbose = "--verbose" in sys.argv
    use_bfs = "--bfs" in sys.argv
    product = 1
    for k, g in enumerate(regions(open(path).read())):
        if any(ch not in "#.@S" for row in g for ch in row) or len({len(row) for row in g}) != 1:
            print(f"region {k}: not a rectangle of # . @ S")
            return
        start = tuple((r, c) for r in range(len(g)) for c in range(len(g[r])) if g[r][c] == "@")
        n, how = (bfs(g, start), "bfs") if use_bfs else astar(g, start)
        if verbose:
            print(f"region {k}: {len(start)} robots, {n} ({how})")
        if n is None:
            print(f"region {k}: unsolvable")
            return
        product *= n
    print(product)


main()
