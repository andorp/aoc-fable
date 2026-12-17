"""Day 9, reference check: the per-side rules against the per-shape oracle.

part1.py narrows each tile's set of possible SHAPES. The FableScript
specification is stated per SIDE instead: a fact "side d of tile (r, c)
connects (or not)", derived by four rules:

  tile     a known trace gives its four sides;
  blocked  a side facing an obstruction or the edge doesn't connect;
  mirror   a side connects iff the facing side of the neighbour does;
  two      two sides of a trace with the same value force the other two
           to the opposite value ("exactly two directions").

(The last three apply to traces, known or damaged, never to obstructions.)
This file computes the least set of facts closed under those rules (both
values of a side may appear: that is a contradiction), then the print time
over the tiles whose four sides are known. It compares that with part1.py
on the puzzle's examples, the input, and random square boards, including
contradictory ones, where both must say "contradiction".

O(facts) with a worklist.

The random sweep: 3000 random square boards (1 to 7 wide) and 2000 square
windows of the input (1 to 12 wide, traces damaged at random).

    python3 2026/day09/reference/sweep.py                      # examples, input, 5000 random boards
    python3 2026/day09/reference/sweep.py 2026/day09/input     # just the print time: 7949369805
"""
import random
import sys

from part1 import SHAPES, BASE, STEPS, print_time

DIRS = range(4)


def side_rules(rows):
    h = len(rows)
    w = len(rows[0]) if h else 0

    def live(r, c):
        return 0 <= r < h and 0 <= c < w and rows[r][c] != '#'

    facts = set()
    work = []

    def add(r, c, d, v):
        if (r, c, d, v) not in facts:
            facts.add((r, c, d, v))
            work.append((r, c, d, v))

    for r in range(h):
        for c in range(w):
            if not live(r, c):
                continue
            ch = rows[r][c]
            if ch in SHAPES:
                for d in DIRS:
                    add(r, c, d, SHAPES[ch][d])
            for d in DIRS:
                if not live(r + STEPS[d][0], c + STEPS[d][1]):
                    add(r, c, d, 0)
    while work:
        r, c, d, v = work.pop()
        # mirror: the facing side of a live neighbour
        rr, cc = r + STEPS[d][0], c + STEPS[d][1]
        if live(rr, cc):
            add(rr, cc, (d + 2) % 4, v)
        # two: with another side of the same value, the remaining two flip
        for a in DIRS:
            if a != d and (r, c, a, v) in facts:
                for o in DIRS:
                    if o != a and o != d:
                        add(r, c, o, 1 - v)
    return facts


def side_time(rows):
    facts = side_rules(rows)
    total = 0
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch == '#':
                continue
            vals = []
            for d in DIRS:
                got = [v for v in (0, 1) if (r, c, d, v) in facts]
                if len(got) == 2:
                    return None
                vals.append(got[0] if got else None)
            if None not in vals:
                shape = [s for s, bits in SHAPES.items() if list(bits) == vals]
                total += BASE[shape[0]] * (1 + r + 1000 * c) if shape else 0
    return total


def rows_of(path):
    return [line for line in open(path).read().splitlines() if line]


if __name__ == '__main__':
    if len(sys.argv) > 1:
        t = side_time(rows_of(sys.argv[1]))
        print('contradiction' if t is None else t)
        sys.exit(0)
    for path in ['2026/day09/example', '2026/day09/cases/tiny', '2026/day09/cases/larger', '2026/day09/input']:
        a, b = side_time(rows_of(path)), print_time(rows_of(path))
        print(path, a, b, 'ok' if a == b else 'DIFFERENT')
        assert a == b
    rnd = random.Random(9)
    counts = {'answer': 0, 'contradiction': 0}
    for i in range(3000):
        n = rnd.randint(1, 7)
        weights = rnd.choice([(8, 1, 1), (2, 1, 1), (1, 1, 0)])
        chars = rnd.choices(['.', '#', 'T'], weights=weights, k=n * n)
        rows = [''.join(rnd.choice('|-F7LJ') if ch == 'T' else ch for ch in chars[r * n:(r + 1) * n])
                for r in range(n)]
        a, b = side_time(rows), print_time(rows)
        if a != b:
            print('DIFFERENT on', rows, a, b)
            sys.exit(1)
        counts['contradiction' if a is None else 'answer'] += 1
    print('3000 random boards agree:', counts)
    # Windows of the input, with every trace damaged with some probability:
    # boards with real structure, so more of them have an answer.
    big = rows_of('2026/day09/input')
    counts = {'answer': 0, 'contradiction': 0}
    for i in range(2000):
        n = rnd.randint(1, 12)
        r0, c0 = rnd.randint(0, len(big) - n), rnd.randint(0, len(big) - n)
        p = rnd.random()
        rows = [''.join('.' if ch in SHAPES and rnd.random() < p else ch for ch in big[r][c0:c0 + n])
                for r in range(r0, r0 + n)]
        a, b = side_time(rows), print_time(rows)
        if a != b:
            print('DIFFERENT on', rows, a, b)
            sys.exit(1)
        counts['contradiction' if a is None else 'answer'] += 1
    print('2000 windows of the input agree:', counts)
