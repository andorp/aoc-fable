"""Day 11 part 1: the location the logistics software reports for an item number.

What it computes: the value of `acc` after running the program in the input file, top to
bottom, starting from the item number (2026 unless given).

Technique: Python runs the puzzle's own text. A line is `STATEMENT` or `STATEMENT if CONDITION`,
and both halves are valid Python, so after a strict check of the syntax (a regular expression, the
whole line) the reference evaluates the condition and executes the statement as they stand. There
is no instruction type and no interpreter of our own to get wrong, which keeps it independent of
part1.fab. O(n) for n instructions, exact integers.

Run from the repository root:
    python3 2026/day11/reference/part1.py 2026/day11/example     # 3545
    python3 2026/day11/reference/part1.py 2026/day11/input       # see 2026/day11/README.md
    python3 2026/day11/reference/part1.py 2026/day11/input 11    # another item number
    python3 2026/day11/reference/part1.py --trace 2026/day11/example   # every step, on stderr
A line that is not an instruction, a program with no instruction, or an item number that is not a
whole number is refused.
"""
import re, sys

NUM = r"(?:0|-?[1-9][0-9]*)"
LINE = re.compile(rf"acc = (?:acc \+ {NUM}|{NUM} - acc)(?: if acc [<>] {NUM})?")


def program(text):
    lines = [l.strip(" \t\r") for l in text.split("\n")]
    lines = [l for l in lines if l]
    for l in lines:
        if not LINE.fullmatch(l):
            return None
    return lines


def locate(lines, item, trace=None):
    env = {"acc": item}
    for l in lines:
        statement, _, condition = l.partition(" if ")
        runs = not condition or eval(condition, {}, env)
        if trace is not None:
            edge = condition and env["acc"] == int(condition.split()[-1])
            trace.append((l, env["acc"], bool(runs), bool(edge)))
        if runs:
            exec(statement, {}, env)
    return env["acc"]


def main():
    args = [a for a in sys.argv[1:] if a != "--trace"]
    path = args[0] if args else "2026/day11/input"
    word = args[1] if len(args) > 1 else "2026"
    try:
        text = open(path).read()
    except FileNotFoundError:
        text = ""
    lines = program(text)
    if not lines or not re.fullmatch(NUM, word):
        print("refused")
        return
    trace = [] if "--trace" in sys.argv else None
    print(locate(lines, int(word), trace))
    for l, before, runs, edge in trace or []:
        print(f"{before:>20}  {'run ' if runs else 'skip'}{' EDGE' if edge else ''}  {l}", file=sys.stderr)


if __name__ == "__main__":
    main()
