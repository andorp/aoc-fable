#!/usr/bin/env python3
"""Day 12: random comparison of the JavaScript bundles with the references.

Draws small random schematics (rooms of 3 x 3 or 5 x 5 squares, with closed doors, loops and dead
ends: `sealed` ones like the puzzle input, and `wild` ones), runs both bundles on each, and compares with part1.py (door to door, level by level)
and, where the map is small enough, with literal.py (breadth-first search on the real map).
Run from the repository root after scripts/build-js.py 2026/day12:

    python3 2026/day12/reference/sweep.py [runs] [bundle ...]     # default 300, 2026/day12/js/part1{,.opt}.js

Two outcomes are right: the fewest steps, or a refusal. A refusal must be explained: there is no way
through, or the schematic lets one cross a room by a door that isn't in the middle of a wall
(part1.py's assertion), which the certificate doesn't cover. The last line counts each kind.
"""
import collections, os, random, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor

import literal, part1

def tiles(rng, n, doors):
    """a random room: open in the middle of the sides in `doors` only"""
    h, density = n // 2, rng.choice([0.6, 0.8, 0.9, 1.0])
    small = [['.' if 0 < r < n - 1 and 0 < c < n - 1 and rng.random() < density else '#' for c in range(n)] for r in range(n)]
    for d in doors:
        r, c = part1.side(d, h, n)
        small[r][c] = '.'
    return small

def wild(rng, n):
    """anything goes: most of these can be crossed by a door off the middle, and must be refused"""
    names = ['T'] + rng.sample('abcdefgh123456789', rng.randint(0, 4))
    return {x: ([[rng.choice(names) for _ in range(n)] for _ in range(n)],
                tiles(rng, n, [d for d in 'NESW' if rng.random() < 0.85])) for x in names}

def sealed(rng, n):
    """each name has the same open sides at every level, as in the puzzle input: a square on the border of
    a template is closed to the outside unless it is the middle one of an open side"""
    h = n // 2
    sides = {'T': 'NESW' if rng.random() < 0.5 else 'EW'}
    for i, x in enumerate('abcdefgh12345678'):
        sides[x] = ''.join(d for j, d in enumerate('NESW') if i >> j & 1)
    def square(x, r, c):
        edge = {d: (d in sides[x] and i == h) for d in 'NESW' for i in range(n) if part1.side(d, i, n) == (r, c)}
        fits = [y for y in sides if all((d in sides[y]) == o for d, o in edge.items())]
        inner = [y for y in fits if len(sides[y]) >= 3]      # mostly rooms one can walk through
        return rng.choice(inner if inner and rng.random() < 0.7 else fits)
    return {x: ([[square(x, r, c) for c in range(n)] for r in range(n)], tiles(rng, n, sides[x])) for x in sides}

def schematic(rng):
    n = rng.choice([3, 3, 5])
    rooms = list((wild if rng.random() < 0.25 else sealed)(rng, n).items())
    rng.shuffle(rooms)
    return '\n'.join('Room "%s":\n\n%s\n\n%s\n' % (x, '\n'.join(map(''.join, big)), '\n'.join(map(''.join, small)))
                     for x, (big, small) in rooms), n

def check(job):
    seed, bundles, tmp = job
    rng = random.Random(seed)
    path = os.path.join(tmp, str(seed))
    for _ in range(40 if seed % 4 else 1):       # three in four: redraw until there is a way through
        text, n = schematic(rng)
        k = rng.choice([0, 1, 1, 2, 2, 3, 5, 8])
        with open(path, 'w') as f:
            f.write(text)
        rooms, n = part1.load(path)
        try:
            want, kind = part1.solve(rooms, n, k), 'answered'
        except AssertionError:
            want, kind = None, 'refused: a door off the middle'
        if want is not None:
            break
    if kind == 'answered' and want is None:
        kind = 'refused: no way through'
    real = literal.literal(rooms, k) if n ** (k + 2) <= 700 else 'too large'
    bad = []
    if not kind.startswith('refused: a door') and real != 'too large' and real != want:
        bad.append('part1.py %s, literal.py %s' % (want, real))
    for b in bundles:
        p = subprocess.run(['node', b, path, str(k)], capture_output=True, text=True)
        got = p.stdout.strip()
        expect = 'no answer: ' if want is None else 'fewest steps: %d' % want
        if p.returncode or not (got.startswith(expect) if want is None else got == expect):
            bad.append('%s: %s %s, expected %s' % (b, got, p.stderr[-200:], expect))
    return seed, k, kind, real != 'too large', bad

if __name__ == '__main__':
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    bundles = sys.argv[2:] or ['2026/day12/js/part1.js', '2026/day12/js/part1.opt.js']
    kinds, literals, failed = collections.Counter(), 0, 0
    with tempfile.TemporaryDirectory() as tmp, ProcessPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as pool:
        for seed, k, kind, lit, bad in pool.map(check, [(s, bundles, tmp) for s in range(runs)], chunksize=4):
            kinds[kind] += 1
            literals += lit
            if bad:
                failed += 1
                print('DIFF seed %d, %d expansions: %s' % (seed, k, '; '.join(bad)))
    print('%d schematics, %d also on the literal map, %d differences; %s' % (runs, literals, failed, dict(kinds)))
    sys.exit(1 if failed else 0)
