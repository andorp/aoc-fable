"""2024 Day 9, part 1 (Disk Fragmenter): the checksum after compacting the disk block by block.

The disk map alternates file and free lengths (one digit each); file k has ID k. The literal
process moves the last file block to the leftmost free block until no free block comes before a
file block. This reference does exactly that on the expanded disk, with two pointers: the leftmost
free block only moves right and the last file block only moves left, so the whole process is
O(B) for B blocks (about 95,000 on the input), and each move is the puzzle's move. The checksum is
the sum of position * ID over the file blocks.

`--literal` runs the process as the puzzle states it, searching both ends anew for every move:
O(B^2), for small inputs only (the sweep compares the two).

    python3 2024/day09/reference/part1.py 2024/day09/example   # 1928
    python3 2024/day09/reference/part1.py 2024/day09/input     # 6385338159127
"""
import sys


def blocks(text):
    disk = []
    for k, ch in enumerate(text):
        n = int(ch)
        disk.extend([k // 2 if k % 2 == 0 else None] * n)
    return disk


def compact(disk):
    disk = list(disk)
    i, j = 0, len(disk) - 1
    while True:
        while i < len(disk) and disk[i] is not None:
            i += 1
        while j >= 0 and disk[j] is None:
            j -= 1
        if i >= j:
            return disk
        disk[i], disk[j] = disk[j], None


def compact_literal(disk):
    disk = list(disk)
    while True:
        free = next((p for p, b in enumerate(disk) if b is None), None)
        last = next((p for p in range(len(disk) - 1, -1, -1) if disk[p] is not None), None)
        if free is None or last is None or free > last:
            return disk
        disk[free], disk[last] = disk[last], None


def checksum(disk):
    return sum(p * b for p, b in enumerate(disk) if b is not None)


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
    disk = blocks(lines[0])
    final = compact_literal(disk) if "--literal" in sys.argv else compact(disk)
    print(checksum(final))


if __name__ == "__main__":
    main()
