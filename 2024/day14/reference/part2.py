"""2024 Day 14, part 2: the first second at which most of the robots are in one place.

    python3 2024/day14/reference/part2.py 2024/day14/input                 # 101 x 103 tiles
    python3 2024/day14/reference/part2.py 2024/day14/cases/cluster 9 7
    python3 2024/day14/reference/part2.py 2024/day14/input --draw          # and the picture at that second
    python3 2024/day14/reference/part2.py 2024/day14/input --readings      # five other readings of "a picture"

Arguments: the input, then optionally the width and the height.

"Most in one place": more than half of the robots inside one box, a third as wide and a third as tall as the space (both rounded
down). The robots are moved second by second, all of them, and every box with a robot in its left column and one in its top row is
counted: no residues, no chain of windows, so it doesn't share the solution's shortcuts. A second is dropped early if no
third of the columns holds most of the robots. O(width * height * robots) for the walk; a few seconds on the input.

Expected: 6516 on our input. --readings takes about 10 s, and every line should name the same second.
"""
import re
import sys


def robots(text):
    return [tuple(map(int, re.findall(r"-?\d+", line))) for line in text.splitlines() if line]


def shows(tiles, w, h):
    bw, bh, n = w // 3, h // 3, len(tiles)
    columns = [0] * (w + bw)
    for x, _ in tiles:
        columns[x] += 1
    here = sum(columns[:bw])
    good = []
    for left in range(w):
        if 2 * here > n:
            good.append(left)
        here += columns[left + bw] - columns[left]
    for left in good:
        rows = [y for x, y in tiles if left <= x < left + bw]
        for top in set(rows):
            if 2 * sum(top <= y < top + bh for y in rows) > n:
                return True
    return False


def seconds(rs, w, h):
    tiles = [(x, y) for x, y, _, _ in rs]
    for t in range(w * h):
        yield t, tiles
        tiles = [((x + vx) % w, (y + vy) % h) for (x, y), (_, _, vx, vy) in zip(tiles, rs)]


def first(rs, w, h):
    return next((t for t, tiles in seconds(rs, w, h) if shows(tiles, w, h)), None)


def readings(rs, w, h):
    """The best second, and the runner-up's value, for other ideas of what a picture is."""
    def quadrants(tiles):
        q = [0] * 4
        for x, y in tiles:
            if 2 * x + 1 != w and 2 * y + 1 != h:
                q[(2 * x + 1 > w) + 2 * (2 * y + 1 > h)] += 1
        return -q[0] * q[1] * q[2] * q[3]

    def line(tiles):
        s, best = set(tiles), 0
        for x, y in s:
            if (x - 1, y) not in s:
                n = 1
                while (x + n, y) in s:
                    n += 1
                best = max(best, n)
        return best

    def spread(tiles):
        n = len(tiles)
        return -sum(sum(v * v for v in c) - sum(c) ** 2 / n for c in zip(*tiles)) / n

    def touching(tiles):
        s = set(tiles)
        return sum(any((x + a, y + b) in s for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))) for x, y in tiles)

    ideas = {"no two robots on one tile": lambda tiles: len(set(tiles)), "smallest safety factor": quadrants, "longest line in a row": line,
             "smallest spread": spread, "robots next to another robot": touching}
    scores = {name: [] for name in ideas}
    for t, tiles in seconds(rs, w, h):
        for name, f in ideas.items():
            scores[name].append((f(tiles), t))
    for name, all_scores in scores.items():
        best, second = sorted(all_scores, reverse=True)[:2]
        print("%-30s second %d (%.6g; the next best is %.6g)" % (name, best[1], abs(best[0]), abs(second[0])))


def main():
    flags = [a for a in sys.argv[1:] if a.startswith("--")]
    words = [a for a in sys.argv[1:] if not a.startswith("--")]
    rs = robots(open(words[0] if words else "2024/day14/input").read())
    w, h = (list(map(int, words[1:3])) + [101, 103][len(words[1:3]):])
    t = first(rs, w, h)
    print("never" if t is None else t)
    if "--draw" in flags and t is not None:
        tiles = {((x + t * vx) % w, (y + t * vy) % h) for x, y, vx, vy in rs}
        for y in range(h):
            print("".join("#" if (x, y) in tiles else "." for x in range(w)))
    if "--readings" in flags:
        readings(rs, w, h)


if __name__ == "__main__":
    main()
