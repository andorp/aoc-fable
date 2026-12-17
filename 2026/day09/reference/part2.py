"""Day 9 part 2, reference implementation: repair the board into one closed loop.

Independent of FableScript. The loop is a set of EDGES between neighbouring
live tiles (anything but an obstruction): every live tile uses exactly two,
a known trace exactly the two its shape names, and the used edges form one
cycle through all live tiles (a Hamiltonian cycle of the live tiles). Each
edge is unknown, used or unused.

Propagation, with a worklist of edges:
  - a known trace fixes its four sides (a side into a wall or off the board
    must be unused, else the board contradicts itself);
  - a tile with two used edges has the others unused; a tile with exactly
    two edges not unused has both used; more than two used, or fewer than
    two possible, is a contradiction;
  - no early loop: the used edges form paths, and every path end knows its
    other end (`other`) and the path's length (`size`). Using an edge joins
    two paths; if their far ends are neighbours, the edge between them would
    close a loop that misses tiles, so it is unused. Using an edge that
    closes a loop of fewer than all live tiles is a contradiction.
When nothing propagates and edges are still unknown, it branches on one
(used, then unused) and counts solutions up to two. On the puzzle's boards
no branch is needed.

O(edges) for the propagation; the search is exponential in the worst case.
Every solution is checked at the end (degree 2, known shapes kept, one
cycle through every live tile). A board with two repairs has nothing to
deduce: the program says so instead of printing a time
(2026/day09/cases/all-damaged, a 4 x 4 board of '.', has six).

    python3 2026/day09/reference/part2.py 2026/day09/example          # 662985
    python3 2026/day09/reference/part2.py 2026/day09/cases/larger     # 2663193
    python3 2026/day09/reference/part2.py 2026/day09/cases/tiny       # 50104
    python3 2026/day09/reference/part2.py 2026/day09/input            # 8699156735
    python3 2026/day09/reference/part2.py 2026/day09/input --stats    # also: branches, uniqueness
"""
import sys

# shape -> (up, right, down, left)
SHAPES = {
    '|': (1, 0, 1, 0),
    '-': (0, 1, 0, 1),
    'F': (0, 1, 1, 0),
    '7': (0, 0, 1, 1),
    'L': (1, 1, 0, 0),
    'J': (1, 0, 0, 1),
}
BASE = {'|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13}
STEPS = [(-1, 0), (0, 1), (1, 0), (0, -1)]  # up, right, down, left


class Contradiction(Exception):
    pass


def graph(rows):
    """Live tiles, and for each its edge in each direction (None: wall or edge)."""
    h, w = len(rows), len(rows[0]) if rows else 0

    def live(r, c):
        return 0 <= r < h and 0 <= c < w and rows[r][c] != '#'
    cid, cells = {}, []
    for r in range(h):
        for c in range(w):
            if live(r, c):
                cid[(r, c)] = len(cells)
                cells.append((r, c))
    ends, inc = [], [[None] * 4 for _ in cells]
    for i, (r, c) in enumerate(cells):
        for d in (1, 2):  # right, down: each edge once
            q = (r + STEPS[d][0], c + STEPS[d][1])
            if q in cid:
                e = len(ends)
                ends.append((i, cid[q]))
                inc[i][d] = e
                inc[cid[q]][(d + 2) % 4] = e
    return cells, inc, ends


class State:
    def __init__(self, n_cells, n_edges):
        self.val = [None] * n_edges
        self.other = list(range(n_cells))
        self.size = [1] * n_cells
        self.closed = False

    def copy(self):
        t = State.__new__(State)
        t.val, t.other, t.size, t.closed = self.val[:], self.other[:], self.size[:], self.closed
        return t


def solve(rows, limit=2, max_branches=None):
    """All repairs (up to `limit`) as lists of used-edge flags, and the number of branches.

    With `max_branches`, the search stops after that many branches (the repairs found so far)."""
    cells, inc, ends = graph(rows)
    n = len(cells)

    def put(st, e, x, work):
        if st.val[e] is not None:
            if st.val[e] != x:
                raise Contradiction
            return
        st.val[e] = x
        work.append(e)
        if x == 0:
            return
        a, b = ends[e]
        oa, ob = st.other[a], st.other[b]
        if oa == b:  # closes a loop
            if st.size[a] != n:
                raise Contradiction
            st.closed = True
            return
        size = st.size[a] + st.size[b]
        st.other[oa], st.other[ob] = ob, oa
        st.size[oa] = st.size[ob] = size
        if size < n:  # the edge oa-ob would close a loop too early
            for f in inc[oa]:
                if f is not None and ob in ends[f] and st.val[f] is None:
                    put(st, f, 0, work)

    def degree(st, i, work):
        es = [e for e in inc[i] if e is not None]
        used = sum(1 for e in es if st.val[e] == 1)
        unknown = [e for e in es if st.val[e] is None]
        if used > 2 or used + len(unknown) < 2:
            raise Contradiction
        if unknown and used == 2:
            for e in unknown:
                put(st, e, 0, work)
        elif unknown and used + len(unknown) == 2:
            for e in unknown:
                put(st, e, 1, work)

    def propagate(st, work):
        while work:
            for i in ends[work.pop()]:
                degree(st, i, work)

    st, work = State(n, len(ends)), []
    try:
        for i, (r, c) in enumerate(cells):
            ch = rows[r][c]
            if ch in SHAPES:
                for d in range(4):
                    if inc[i][d] is None:
                        if SHAPES[ch][d]:
                            raise Contradiction
                    else:
                        put(st, inc[i][d], SHAPES[ch][d], work)
        for i in range(n):
            degree(st, i, work)
        propagate(st, work)
    except Contradiction:
        return [], 0
    branches = [0]
    found = []

    def search(st):  # an explicit stack of states, no recursion
        stack = [st]
        while stack and len(found) < limit:
            st = stack.pop()
            unknown = next((e for e, v in enumerate(st.val) if v is None), None)
            if unknown is None:
                if st.closed:
                    found.append(st.val)
                continue
            if max_branches is not None and branches[0] >= max_branches:
                branches[0] += 1
                return
            branches[0] += 1
            for x in (0, 1):  # pushed in reverse: "used" is tried first
                t, w = st.copy(), []
                try:
                    put(t, unknown, x, w)
                    propagate(t, w)
                    stack.append(t)
                except Contradiction:
                    pass
    search(st)
    return [(cells, inc, ends, val) for val in found], branches[0]


def shape_at(inc, val, i):
    sides = tuple(int(inc[i][d] is not None and val[inc[i][d]] == 1) for d in range(4))
    return next(s for s, v in SHAPES.items() if v == sides)


def check(rows, cells, inc, ends, val):
    """The repair is a single closed loop through every live tile, keeping the known shapes."""
    n = len(cells)
    adj = [[] for _ in cells]
    for e, (a, b) in enumerate(ends):
        if val[e] == 1:
            adj[a].append(b)
            adj[b].append(a)
    assert all(len(x) == 2 for x in adj), 'degree 2'
    for i, (r, c) in enumerate(cells):
        if rows[r][c] in SHAPES:
            assert shape_at(inc, val, i) == rows[r][c], 'known shape kept'
    seen, prev, cur = 1, None, 0  # walk the loop from tile 0
    while True:
        nxt = adj[cur][0] if adj[cur][0] != prev else adj[cur][1]
        prev, cur = cur, nxt
        if cur == 0:
            break
        seen += 1
    assert seen == n, 'one loop through every live tile'


def print_time(rows, stats=False):
    """The print time of the repaired board; None when there is no repair (or no live tile),
    'several' when there is more than one (nothing to deduce)."""
    if not rows:
        return None
    sols, branches = solve(rows)
    for s in sols:
        check(rows, *s)
    if stats:
        print('branches:', branches, ' repairs found (up to 2):', len(sols), file=sys.stderr)
    if not sols or not sols[0][0]:
        return None
    if len(sols) > 1:
        return 'several'
    cells, inc, ends, val = sols[0]
    return sum(BASE[shape_at(inc, val, i)] * (1 + r + 1000 * c) for i, (r, c) in enumerate(cells))


if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else '2026/day09/input'
    rows = [line for line in open(path).read().splitlines() if line]
    t = print_time(rows, '--stats' in sys.argv)
    print('no single loop' if t is None else 'several loops: no repair to deduce' if t == 'several' else t)
