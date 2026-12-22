"""2024 Day 18, part 2: the first byte that leaves no way from the top left to the bottom right corner.

    python3 2024/day18/reference/part2.py 2024/day18/example 6      # 6,1
    python3 2024/day18/reference/part2.py 2024/day18/input          # the byte for our input (largest coordinate 70)

Arguments: the input, the largest coordinate. Anything after them is ignored (part 1's number of bytes). Prints "never" if there is
still a way after the last byte.

The technique: union-find backwards in time, on purpose not the binary search of the FableScript solution. All the bytes have fallen at first and
the free places are joined with their free neighbours. Then the bytes are taken away from the last to the first, and each place that
becomes free is joined with its neighbours. The byte whose removal joins the two corners is the answer. O(places + bytes) unions, about 0.03 s.
"""
import sys


def first_cut(bytes_, top):
    """the index of the byte, or None"""
    parent = {}

    def find(p):
        while parent[p] != p:
            parent[p] = parent[parent[p]]
            p = parent[p]
        return p

    def free(x, y):
        parent[x, y] = (x, y)
        for q in ((x, y - 1), (x + 1, y), (x, y + 1), (x - 1, y)):
            if q in parent:
                parent[find(q)] = find((x, y))

    def joined():
        return (0, 0) in parent and (top, top) in parent and find((0, 0)) == find((top, top))

    left = {}                                   # how many bytes still lie on a place: it may be hit twice
    for b in bytes_:
        left[b] = left.get(b, 0) + 1
    for x in range(top + 1):
        for y in range(top + 1):
            if (x, y) not in left:
                free(x, y)
    if joined():
        return None
    for i in range(len(bytes_) - 1, -1, -1):
        left[bytes_[i]] -= 1
        if left[bytes_[i]] == 0:
            free(*bytes_[i])
            if joined():
                return i
    raise AssertionError("an empty space has a way")


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day18/input"
    top = int(sys.argv[2]) if len(sys.argv) > 2 else 70
    bytes_ = [tuple(map(int, line.split(","))) for line in open(path).read().split()]
    i = first_cut(bytes_, top)
    print("never" if i is None else "%d,%d" % bytes_[i])


if __name__ == "__main__":
    main()
