"""2024 Day 18, part 1: the fewest steps from the top left to the bottom right corner after the first bytes have fallen.

    python3 2024/day18/reference/part1.py 2024/day18/example 6 12   # 22
    python3 2024/day18/reference/part1.py 2024/day18/input          # 324 with our input (largest coordinate 70, 1024 bytes)

Arguments: the input, the largest coordinate, the number of bytes. Prints "no way" if the exit can't be reached.

The technique: Bellman-Ford in its simplest form, on purpose not the breadth-first search of the FableScript solution. Every
free place starts at infinity, the start at 0, and sweeps over the whole space take the minimum of each place and its
neighbours plus one, until nothing changes: O(places * sweeps), about 0.1 s. A byte on the start leaves no way.
"""
import sys

INF = float("inf")


def fewest(bytes_, top, count):
    size = range(top + 1)
    fallen = set(bytes_[:count])
    dist = {(x, y): INF for x in size for y in size if (x, y) not in fallen}
    if (0, 0) in dist:
        dist[0, 0] = 0
    changed = True
    while changed:
        changed = False
        for (x, y), d in dist.items():
            best = min(dist.get(q, INF) for q in ((x, y - 1), (x + 1, y), (x, y + 1), (x - 1, y))) + 1
            if best < d:
                dist[x, y] = best
                changed = True
    return dist.get((top, top), INF)


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day18/input"
    top = int(sys.argv[2]) if len(sys.argv) > 2 else 70
    count = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
    bytes_ = [tuple(map(int, line.split(","))) for line in open(path).read().split()]
    n = fewest(bytes_, top, count)
    print("no way" if n == INF else n)


if __name__ == "__main__":
    main()
