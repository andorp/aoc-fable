#!/usr/bin/env python3
"""Day 12 part 1: the fewest steps through the fully expanded workshop.

    python3 2026/day12/reference/part1.py 2026/day12/example        # 19472200
    python3 2026/day12/reference/part1.py 2026/day12/input          # 810884065213664
    python3 2026/day12/reference/part1.py 2026/day12/example 0      # 40 (no expansion)

The second argument is the number of recursive expansions (default 8).

Technique: distances between doors, one level at a time. A mundane room has one door in the
middle of each wall. Suppose that a room expanded k times can be crossed only between the
middle doors of its four sides, at known distances. The room expanded k + 1 times is then a
graph with four nodes per square of its template (one per middle door): an edge inside a square
costs the distance of the room there, an edge to the next square costs 1. Dijkstra from each
door of the outside gives the next distances. That the other doors of the outside lead nowhere is
checked at every level (an `assert`), not assumed.

Complexity: levels x rooms x 4n doors x Dijkstra on 4n^2 nodes; n = 19 and 36 rooms here. The
distances have about 1.5 digits per level. `literal.py` is the same puzzle on the real map.
"""
import heapq, re, sys

MOVE = {'N': (-1, 0), 'E': (0, 1), 'S': (1, 0), 'W': (0, -1)}
BACK = {'N': 'S', 'S': 'N', 'E': 'W', 'W': 'E'}

def load(path):
    rooms = {}
    for block in re.split(r'(?m)^Room ', open(path).read())[1:]:
        name = re.match(r'"(.)":', block).group(1)
        rows = [l for l in block.split('\n')[1:] if l]
        n = len(rows[0])
        assert len(rows) == 2 * n and all(len(l) == n for l in rows) and name not in rooms
        rooms[name] = (rows[:n], rows[n:])
    return rooms, n

def side(d, i, n):
    """the square number i along side d"""
    return {'N': (0, i), 'S': (n - 1, i), 'W': (i, 0), 'E': (i, n - 1)}[d]

def dijkstra(start, edges):
    dist, heap = {start: 0}, [(0, start)]
    while heap:
        k, u = heapq.heappop(heap)
        if dist[u] < k:
            continue
        for v, w in edges(u):
            if k + w < dist.get(v, k + w + 1):
                dist[v] = k + w
                heapq.heappush(heap, (k + w, v))
    return dist

def mundane(small, n):
    """door-to-door distances in one room"""
    def edges(u):
        for dr, dc in MOVE.values():
            r, c = u[0] + dr, u[1] + dc
            if 0 <= r < n and 0 <= c < n and small[r][c] == '.':
                yield (r, c), 1
    doors = [(d, i) for d in 'NESW' for i in range(n) if small[side(d, i, n)[0]][side(d, i, n)[1]] == '.']
    assert all(i == n // 2 for d, i in doors), 'a door that is not in the middle'
    return table(doors, lambda p: side(*p, n), edges)

def table(doors, node, edges):
    out = {}
    for p in doors:
        dist = dijkstra(node(p), edges)
        for q in doors:
            if q != p and node(q) in dist:
                out[p, q] = dist[node(q)]
    return out

def grow(big, inner, n):
    """door-to-door distances in a template whose squares are crossed at the costs `inner`"""
    def edges(u):
        r, c, d = u
        for e, w in inner[big[r][c]].get(d, ()):
            yield (r, c, e), w
        a, b = r + MOVE[d][0], c + MOVE[d][1]
        if 0 <= a < n and 0 <= b < n:
            yield (a, b, BACK[d]), 1
    doors = [(d, i) for d in 'NESW' for i in range(n)]
    out = table(doors, lambda p: (*side(*p, n), p[0]), edges)
    assert all(i == j == n // 2 for (_, i), (_, j) in out), 'a way through that is not in the middle'
    return out

def by_side(t):
    out = {}
    for (p, q), w in t.items():
        out.setdefault(p[0], []).append((q[0], w))
    return out

def solve(rooms, n, expansions):
    inner = {x: by_side(mundane(small, n)) for x, (big, small) in rooms.items()}
    for _ in range(expansions):
        inner = {x: by_side(grow(big, inner, n)) for x, (big, small) in rooms.items()}
    last = grow(rooms['T'][0], inner, n)
    ways = [w for (p, q), w in last.items() if p[0] == 'W' and q[0] == 'E']
    return min(ways) if ways else None

if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2026/day12/input'
    rooms, n = load(path)
    print(solve(rooms, n, int(sys.argv[2]) if len(sys.argv) > 2 else 8))
