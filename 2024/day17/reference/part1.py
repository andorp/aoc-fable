"""2024 Day 17, part 1: what the 3-bit computer prints.

    python3 2024/day17/reference/part1.py 2024/day17/example     # 4,6,3,5,6,3,5,2,1,0
    python3 2024/day17/reference/part1.py 2024/day17/input       # 1,3,5,1,7,2,5,1,6

The puzzle's rules one by one, with Python's integers: `//` by a power of two, `^`, `%`. One step per instruction. Where the
puzzle says nothing, this refuses: combo operand 7 when it is used, an opcode with no operand after it, and a run of more than
LIMIT instructions (a program may loop for ever).
"""
import re
import sys

LIMIT = 1_000_000


class Refused(Exception):
    pass


def parse(text):
    m = re.fullmatch(r"Register A: (\d+)\nRegister B: (\d+)\nRegister C: (\d+)\n\nProgram: ((?:[0-7](?:,[0-7])*)?)\n*", text.replace("\r\n", "\n"))
    if not m:
        raise Refused("not three registers and a program")
    return int(m[1]), int(m[2]), int(m[3]), [int(x) for x in m[4].split(",")] if m[4] else []


def run(a, b, c, program, limit=LIMIT):
    """The output, and the state in which it halts."""
    ip, out = 0, []

    def combo(x):
        if x == 7:
            raise Refused("combo operand 7")
        return [0, 1, 2, 3, a, b, c][x]

    def divided(x):
        v = combo(x)
        return 0 if v > a.bit_length() else a // 2 ** v      # 2 ** v would not fit in memory for a large v

    for _ in range(limit):
        if ip >= len(program):
            return out, (ip, a, b, c)
        if ip + 1 >= len(program):
            raise Refused("no operand")
        op, x = program[ip], program[ip + 1]
        ip += 2
        if op == 0:
            a = divided(x)
        elif op == 1:
            b ^= x
        elif op == 2:
            b = combo(x) % 8
        elif op == 3:
            if a != 0:
                ip = x
        elif op == 4:
            b ^= c
        elif op == 5:
            out.append(combo(x) % 8)
        elif op == 6:
            b = divided(x)
        elif op == 7:
            c = divided(x)
    raise Refused("still running")


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day17/input"
    try:
        print(",".join(map(str, run(*parse(open(path, newline="").read()))[0])))
    except Refused as e:
        print("refused:", e)


# the puzzle's five small examples
assert run(0, 0, 9, [2, 6])[1][2] == 1
assert run(10, 0, 0, [5, 0, 5, 1, 5, 4])[0] == [0, 1, 2]
assert run(2024, 0, 0, [0, 1, 5, 4, 3, 0]) == ([4, 2, 5, 6, 7, 7, 7, 7, 3, 1, 0], (6, 0, 0, 0))
assert run(0, 29, 0, [1, 7])[1][2] == 26
assert run(0, 2024, 43690, [4, 0])[1][2] == 44354

if __name__ == "__main__":
    main()
