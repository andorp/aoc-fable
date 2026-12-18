"""2025 Day 8, part 2: keep connecting the closest unconnected pairs of junction boxes until
they are all in one circuit; multiply the X coordinates of the last two boxes connected.

The reference follows the puzzle's text, Kruskal's algorithm:

  - every pair of boxes (i < j) with its squared distance, all n(n-1)/2 of them, sorted;
  - union-find with path halving: a pair whose boxes are in two circuits merges them,
    and the pair that leaves one circuit is the answer.

O(n^2 log n) for the sort. As a cross-check it also runs Prim's algorithm on the complete
graph (O(n^2), no sort, the algorithm of the FableScript program): the last pair Kruskal
connects is the longest edge of the minimum spanning tree, and both must name it.

What the puzzle leaves open is refused (exit code 1, a message on stderr): fewer than two
boxes (no connection is needed), and another pair at the same distance as the last one
(then which of them is "the last connection" depends on an order the puzzle doesn't give).

Run from the repository root:

    python3 2025/day08/reference/part2.py 2025/day08/example   # 25272
    python3 2025/day08/reference/part2.py 2025/day08/input     # 302133440 (our input)
"""
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import boxes  # noqa: E402


def dist(p, q):
    return sum((a - b) * (a - b) for a, b in zip(p, q))


def kruskal(pts):
    """The last pair that merges two circuits, or None for fewer than two boxes."""
    n = len(pts)
    pairs = sorted((dist(pts[i], pts[j]), i, j) for i in range(n) for j in range(i + 1, n))
    up = list(range(n))

    def find(x):
        while up[x] != x:
            up[x] = up[up[x]]
            x = up[x]
        return x

    left = n
    for d, i, j in pairs:
        a, b = find(i), find(j)
        if a != b:
            up[a] = b
            left -= 1
            if left == 1:
                return d, i, j, pairs
    return None


def prim(pts):
    """The longest edge of a minimum spanning tree, as (d, i, j) with i < j."""
    n = len(pts)
    INF = float('inf')
    best = [INF] * n
    via = [-1] * n
    done = [False] * n
    best[0] = 0
    top = None
    for _ in range(n):
        u = min((v for v in range(n) if not done[v]), key=lambda v: best[v])
        done[u] = True
        if via[u] >= 0:
            e = (best[u], min(u, via[u]), max(u, via[u]))
            if top is None or e[0] > top[0]:
                top = e
        for v in range(n):
            if not done[v]:
                d = dist(pts[u], pts[v])
                if d < best[v]:
                    best[v], via[v] = d, u
    return top


def refusals(pts):
    if len(pts) < 2:
        return ['fewer than two boxes']
    d, i, j, pairs = kruskal(pts)
    if sum(1 for e in pairs if e[0] == d) > 1:
        return ['another pair at the last distance']
    return []


def answer(pts):
    why = refusals(pts)
    if why:
        return None, why
    d, i, j, pairs = kruskal(pts)
    top = prim(pts)
    assert top[0] == d, (top, (d, i, j))
    assert (top[1], top[2]) == (i, j), (top, (d, i, j))
    return pts[i][0] * pts[j][0], []


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2025/day08/input'
    a, why = answer(boxes(path))
    if a is None:
        print('refused: ' + why[0], file=sys.stderr)
        sys.exit(1)
    print(a)
