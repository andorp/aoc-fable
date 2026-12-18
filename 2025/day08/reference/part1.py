"""2025 Day 8, part 1: connect the K closest pairs of junction boxes, multiply the
sizes of the three largest circuits.

The reference follows the puzzle's text step by step, with a different technique
from the FableScript program:

  - every pair of boxes (i < j, by position in the list) with its squared
    distance (no square root: the order is the same), all n(n-1)/2 of them;
  - sorted, and the first K taken: "connect together the K pairs of junction
    boxes which are closest together". A pair already in one circuit still counts
    as one of the K ("nothing happens");
  - the circuits by union-find with path halving, one union per pair;
  - the sizes of the circuits, the three largest multiplied.

O(n^2 log n) for the sort, with n = 1000 about half a million pairs.

What the puzzle leaves open is refused (exit code 1, a message on stderr):
a tie between the K-th and the (K+1)-th distance (then "the K closest" is not one
set of pairs), fewer than K pairs, fewer than three circuits.

Run from the repository root (K is 1000 unless given):

    python3 2025/day08/reference/part1.py 2025/day08/example 10   # 40
    python3 2025/day08/reference/part1.py 2025/day08/input        # 135169 (our input)
"""
import sys


def boxes(path):
    pts = []
    for line in open(path).read().split('\n'):
        line = line.rstrip('\r')
        if line == '':
            continue
        x, y, z = line.split(',')
        pts.append((int(x), int(y), int(z)))
    return pts


def answer(pts, k):
    n = len(pts)
    pairs = []
    for i in range(n):
        for j in range(i + 1, n):
            a, b = pts[i], pts[j]
            pairs.append(((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2, i, j))
    pairs.sort()
    why = refusals(pairs, k)
    if why:
        return None, why[0]
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for _, i, j in pairs[:k]:
        a, b = find(i), find(j)
        if a != b:
            parent[a] = b
    sizes = {}
    for i in range(n):
        r = find(i)
        sizes[r] = sizes.get(r, 0) + 1
    s = sorted(sizes.values(), reverse=True)
    if len(s) < 3:
        return None, "fewer than three circuits"
    return s[0] * s[1] * s[2], None


def refusals(pairs, k):
    """The reasons to refuse that hold before any circuit is built (pairs sorted)."""
    why = []
    if len(pairs) < k:
        why.append("fewer than %d pairs" % k)
    if k > 0 and k < len(pairs) and pairs[k - 1][0] == pairs[k][0]:
        why.append("a tie at the %d-th distance" % k)
    return why


def circuits(pts, pairs):
    """The number of circuits after connecting the given pairs."""
    parent = list(range(len(pts)))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for _, i, j in pairs:
        a, b = find(i), find(j)
        if a != b:
            parent[a] = b
    return len({find(i) for i in range(len(pts))})


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2025/day08/input'
    k = int(sys.argv[2]) if len(sys.argv) > 2 else 1000
    n, why = answer(boxes(path), k)
    if n is None:
        print("refused:", why, file=sys.stderr)
        sys.exit(1)
    print(n)
