#!/usr/bin/env python3
"""The days that use some modules of lib/, directly or through other lib/ modules.

    scripts/lib-users.py cube                 # the days to rebuild after a change to lib/cube.fab
    scripts/lib-users.py lib/elem.fab nat     # several modules, with or without lib/ and .fab

Prints two lines: the modules affected (the ones named and every lib/ module that imports one of
them, transitively), and the day folders whose part1.fab or part2.fab imports any of those. A
day's part 2 that imports ./part1.fab is covered by its folder. 2026 Days 4-6 are left out: they
don't import lib/ (written against the development checkout, they build with the release since 0.48.1).

Used by the local /rebuild-days command: only a change to an existing lib/ definition calls for
a rebuild of the days that use it; an addition doesn't.
"""
import glob
import re
import sys

SKIP = {"2026/day04", "2026/day05", "2026/day06"}  # import no lib/ module


def imports(path):
    return set(re.findall(r'from "(?:\./|\.\./\.\./lib/)(\w+)\.fab"', open(path).read()))


def main(names):
    if not names:
        sys.exit(__doc__.strip())
    hit = {n.removeprefix("lib/").removesuffix(".fab") for n in names}
    known = {f[len("lib/"):-len(".fab")]: imports(f) for f in glob.glob("lib/*.fab")}
    missing = hit - set(known)
    if missing:
        sys.exit("no such module in lib/: " + " ".join(sorted(missing)))
    while True:
        more = {m for m, deps in known.items() if deps & hit} - hit
        if not more:
            break
        hit |= more
    days = {f.rsplit("/", 1)[0] for f in glob.glob("20*/day*/part*.fab") if imports(f) & hit}
    print("modules:", " ".join(sorted(hit)))
    print("days:", " ".join(sorted(days - SKIP)))


if __name__ == "__main__":
    main(sys.argv[1:])
