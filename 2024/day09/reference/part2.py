"""2024 Day 9, part 2 (Disk Fragmenter): the checksum after moving whole files.

Each file is attempted once, in decreasing ID order: it moves to the leftmost span of free blocks
that fits it and lies to its left, or stays. This reference works on the spans of the disk map, not
on blocks. A free span only ever shrinks from its left end (a file placed there), and the space a
file leaves lies to the right of every file still to attempt (they all started to its left), so it
is never used again. A file of length zero has no blocks: the free spans on its two sides are one
span. The free spans are kept in ten min-heaps of their starts, by remaining length, the last one
for every length of 9 or more (any file fits those, sizes being digits); an entry holds its true
length. A file of size s takes the smallest start among the heaps s..9, if it lies left of the
file, and the rest of the span goes back by its new length. O(n log n) for n digits.

`--literal` runs the puzzle's process on the expanded disk: find the file's blocks, scan the blocks
to its left for the first s free in a row, move. O(n * B) for B blocks: small inputs only (the sweep
compares the two).

    python3 2024/day09/reference/part2.py 2024/day09/example   # 2858
    python3 2024/day09/reference/part2.py 2024/day09/input     # 6415163624282
"""
import heapq
import sys


def blocks(text):
    disk = []
    for k, ch in enumerate(text):
        n = int(ch)
        disk.extend([k // 2 if k % 2 == 0 else None] * n)
    return disk


def checksum(disk):
    return sum(p * b for p, b in enumerate(disk) if b is not None)


def compact_spans(text):
    files = []                       # (start, size) per ID
    heaps = [[] for _ in range(10)]  # heaps[min(l, 9)]: (start, l) of free spans of remaining length l
    pos = 0
    free_at, free_len = 0, 0         # the free span being read (a file of length 0 doesn't end it)
    for k, ch in enumerate(text):
        n = int(ch)
        if k % 2 == 0:
            files.append((pos, n))
            if n > 0:
                if free_len > 0:
                    heapq.heappush(heaps[min(free_len, 9)], (free_at, free_len))
                free_len = 0
        else:
            if free_len == 0:
                free_at = pos
            free_len += n
        pos += n
    # the free blocks after the last file are right of every file: never used
    final = {}
    for fid in range(len(files) - 1, -1, -1):
        start, size = files[fid]
        if size == 0:
            continue
        best = None
        for l in range(size, 10):
            if heaps[l] and (best is None or heaps[l][0][0] < best[0][0]):
                best = (heaps[l][0], l)
        if best is not None and best[0][0] < start:
            (at, length), l = best
            heapq.heappop(heaps[l])
            if length > size:
                heapq.heappush(heaps[min(length - size, 9)], (at + size, length - size))
            start = at
        final[fid] = (start, size)
    return sum(fid * (start * size + size * (size - 1) // 2) for fid, (start, size) in final.items())


def compact_literal(disk):
    disk = list(disk)
    top = max((b for b in disk if b is not None), default=-1)
    for fid in range(top, -1, -1):
        where = [p for p, b in enumerate(disk) if b == fid]
        size = len(where)
        if size == 0:
            continue
        first = where[0]
        for p in range(0, first - size + 1):
            if all(disk[q] is None for q in range(p, p + size)):
                for q in where:
                    disk[q] = None
                for q in range(p, p + size):
                    disk[q] = fid
                break
    return disk


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    path = args[0] if args else "2024/day09/input"
    # read as the .fab does: lines without a trailing "\r", trailing empty lines dropped
    lines = [l[:-1] if l.endswith("\r") else l for l in open(path).read().split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    if len(lines) != 1:
        print("refused: the disk map is not a single line")
        return
    if any(c not in "0123456789" for c in lines[0]):
        print("refused: the disk map is not all digits")
        return
    if "--literal" in sys.argv:
        print(checksum(compact_literal(blocks(lines[0]))))
    else:
        print(compact_spans(lines[0]))


if __name__ == "__main__":
    main()
