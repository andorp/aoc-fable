r"""2024 Day 3, part 1: the sum of the products of the uncorrupted mul instructions.

Two independent ways, which must agree:
  - a regular expression, mul\(([0-9]{1,3}),([0-9]{1,3})\), the way most solutions do it
    (re.finditer reports non-overlapping matches; matches of this pattern can't overlap,
    since an instruction has only one `m`);
  - the literal rule at every position: does an instruction start here? Up to 12 characters
    are read at each position, so O(12 n) for n characters.
[0-9] and not \d: \d also matches digits of other scripts.

    python3 2024/day03/reference/part1.py 2024/day03/example   # 161
    python3 2024/day03/reference/part1.py 2024/day03/input     # 161289189 (714 instructions)
"""
import re
import sys

PATTERN = re.compile(r"mul\(([0-9]{1,3}),([0-9]{1,3})\)")
DIGITS = "0123456789"


def by_regex(text):
    return sum(int(a) * int(b) for a, b in PATTERN.findall(text))


def number_then(text, i, sep):
    """1-3 digits at i, then sep: (value, position after sep), or None."""
    j = i
    while j < len(text) and j - i < 3 and text[j] in DIGITS:
        j += 1
    if j == i or j >= len(text) or text[j] != sep:
        return None
    return int(text[i:j]), j + 1


def at(text, i):
    if not text.startswith("mul(", i):
        return 0
    first = number_then(text, i + 4, ",")
    if first is None:
        return 0
    second = number_then(text, first[1], ")")
    if second is None:
        return 0
    return first[0] * second[0]


def by_position(text):
    return sum(at(text, i) for i in range(len(text)))


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day03/input"
    with open(path) as f:
        text = f.read()
    a, b = by_regex(text), by_position(text)
    assert a == b, (a, b)
    print(a)


if __name__ == "__main__":
    main()
