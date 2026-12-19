r"""2024 Day 3, part 2: the sum of the products of the enabled mul instructions.

do() enables and don't() disables the mul instructions after it; the most recent applies, and at the
start they are enabled. Two independent ways, which must agree:
  - one regular expression for the three instructions, mul\(([0-9]{1,3}),([0-9]{1,3})\)|do\(\)|don't\(\),
    walked in order with a flag (re.finditer: none of the three can overlap another, since each has one
    `m` or one `d`, and only at its start);
  - the literal rule at every position: the mode is the last toggle that starts at an earlier position
    (or true), and the instruction starting here counts if the mode is on. O(12 n) for n characters.
The mode runs across newlines: the program is the whole memory, not a line (a reset per line would give a
different answer on our input).

    python3 2024/day03/reference/part2.py 2024/day03/cases/example2   # 48
    python3 2024/day03/reference/part2.py 2024/day03/input            # 83595109 (373 enabled instructions)
"""
import re
import sys

from part1 import at

PATTERN = re.compile(r"mul\(([0-9]{1,3}),([0-9]{1,3})\)|do\(\)|don't\(\)")


def by_regex(text):
    on, total = True, 0
    for m in PATTERN.finditer(text):
        if m.group(0) == "do()":
            on = True
        elif m.group(0) == "don't()":
            on = False
        elif on:
            total += int(m.group(1)) * int(m.group(2))
    return total


def toggle_at(text, i):
    if text.startswith("do()", i):
        return True
    if text.startswith("don't()", i):
        return False
    return None


def by_position(text):
    on, total = True, 0
    for i in range(len(text)):
        if on:
            total += at(text, i)
        t = toggle_at(text, i)
        if t is not None:
            on = t
    return total


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day03/input"
    with open(path) as f:
        text = f.read()
    a, b = by_regex(text), by_position(text)
    assert a == b, (a, b)
    print(a)


if __name__ == "__main__":
    main()
