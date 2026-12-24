#!/usr/bin/env python3
"""2023 Day 5: large almanacs, on standard output. The ranges of a map don't overlap, and most numbers are in one.

An almanac can't be repeated to make it larger (it has one line of seeds), but its maps may go back and forth between seed and soil, as often as we like.

    python3 2023/day05/reference/gen.py <seeds> <maps> <lines per map> [random seed] [permute]

With `permute` no two numbers of a map become the same number, as in the puzzle's input; without it ranges of the destination overlap, and part 2 carries many spans twice.
For part 2 the number of seeds has to be even.
"""
import random
import sys


def almanac(seeds, maps, lines, rnd, permute=False, top=2**32):
    out = ["seeds:" + "".join(" %d" % rnd.randrange(top) for _ in range(seeds))]
    for i in range(maps):
        cuts = sorted(rnd.sample(range(top + 1), lines + 1)) if lines else []
        ranges = list(zip(cuts, cuts[1:]))
        rnd.shuffle(ranges)
        kinds = ["seed", "soil"]
        out += ["", "%s-to-%s map:" % (kinds[i % 2], "location" if i == maps - 1 else kinds[(i + 1) % 2])]
        if permute:      # the ranges of the destination, one behind the other in the order of the lines: no two numbers become one
            start = cuts[0] if cuts else 0
            for a, b in ranges:
                out.append("%d %d %d" % (start, a, b - a))
                start += b - a
            continue
        out += ["%d %d %d" % (rnd.randrange(top - (b - a) + 1), a, b - a) for a, b in ranges]
    return "\n".join(out) + "\n"


if __name__ == "__main__":
    permute = sys.argv[-1] == "permute"
    args = [int(a) for a in sys.argv[1:len(sys.argv) - permute]]
    sys.stdout.write(almanac(*args[:3], random.Random(args[3] if len(args) > 3 else 1), permute))
