"""2024 Day 8, part 1: how many places of the map hold an antinode.

The oracle is the literal reading, place by place: a place p of the map is an antinode when two
different antennas a and b with the same frequency are in line with it, a twice as far from p as b,
on the same side: a - p = 2 (b - p), as vectors. Every place is tried against every ordered pair
of antennas of each frequency, O(places x sum of k^2) for k antennas per frequency: 2,500 x 556
pair tests on the input, 0.1 s in CPython.

    python3 2024/day08/reference/part1.py 2024/day08/example   # 14
    python3 2024/day08/reference/part1.py 2024/day08/input     # 259

--pairs counts the other way round, as the FableScript program does: each ordered pair (a, b)
puts its antinode at 2b - a, kept when it is on the map, and a set removes repeats, O(sum of k^2).
--trace prints the map's size, the antennas, the pairs and the antinodes per frequency, how many
antinodes land on an antenna, and how many pairs have a place *between* them at a third of the
way (b - a divisible by 3 in both coordinates). Those places are "in line, one antenna twice as far
as the other" too, but on opposite sides; the puzzle's "one on either side of them" leaves them out,
and so does this program. --between counts them in as well, to show what that reading would give
(the same on the example and on our input, where no pair has such a place).

A map character other than '.', a letter or a digit is refused (exit 1). A place is a character of the map,
so a ragged map is read as it is, a place past the end of a short row being off the map.
"""
import sys


def read(path):
    # the lines as they are: a "\r" at the end of a line and empty lines at the end of the text dropped
    rows = [r[:-1] if r.endswith("\r") else r for r in open(path).read().split("\n")]
    while rows and rows[-1] == "":
        rows.pop()
    ants = {}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch == ".":
                continue
            if not ch.isascii() or not ch.isalnum():
                sys.exit("refused: %r is neither '.' nor a frequency" % ch)
            ants.setdefault(ch, []).append((r, c))
    return rows, ants


def on_map(rows, r, c):
    # a place is a character of the map: ragged rows mean what they say
    return 0 <= r < len(rows) and 0 <= c < len(rows[r])


def literal(rows, ants, between=False):
    n = 0
    for pr in range(len(rows)):
        for pc in range(len(rows[pr])):
            hit = False
            for ps in ants.values():
                for a in ps:
                    for b in ps:
                        if a == b:
                            continue
                        # a - p = 2 (b - p): same side, a twice as far
                        if a[0] - pr == 2 * (b[0] - pr) and a[1] - pc == 2 * (b[1] - pc):
                            hit = True
                        # a - p = -2 (b - p): p between them, a twice as far
                        if between and a[0] - pr == -2 * (b[0] - pr) and a[1] - pc == -2 * (b[1] - pc):
                            hit = True
            n += hit
    return n


def pairs(rows, ants):
    seen = set()
    for ps in ants.values():
        for a in ps:
            for b in ps:
                if a != b:
                    r, c = 2 * b[0] - a[0], 2 * b[1] - a[1]
                    if on_map(rows, r, c):
                        seen.add((r, c))
    return len(seen)


def trace(rows, ants):
    print("map: %d rows, %d places, %d antennas, %d frequencies" % (len(rows), sum(map(len, rows)), sum(map(len, ants.values())), len(ants)))
    npairs = sum(len(ps) * (len(ps) - 1) for ps in ants.values())
    print("ordered pairs of one frequency: %d" % npairs)
    places = set(p for ps in ants.values() for p in ps)
    seen = set()
    third = 0
    for f, ps in sorted(ants.items()):
        mine = set()
        for a in ps:
            for b in ps:
                if a != b:
                    r, c = 2 * b[0] - a[0], 2 * b[1] - a[1]
                    if on_map(rows, r, c):
                        mine.add((r, c))
                    if (b[0] - a[0]) % 3 == 0 and (b[1] - a[1]) % 3 == 0:
                        third += 1
        seen |= mine
        print("  %s: %d antennas, %d antinodes" % (f, len(ps), len(mine)))
    print("antinodes: %d, on an antenna: %d" % (len(seen), len(seen & places)))
    print("ordered pairs with a place a third of the way between them: %d" % third)


def main():
    argv = [a for a in sys.argv[1:] if not a.startswith("--")]
    path = argv[0] if argv else "2024/day08/input"
    rows, ants = read(path)
    if "--trace" in sys.argv:
        trace(rows, ants)
    if "--pairs" in sys.argv:
        print(pairs(rows, ants))
    else:
        print(literal(rows, ants, "--between" in sys.argv))


if __name__ == "__main__":
    main()
