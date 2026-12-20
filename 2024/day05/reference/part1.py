"""2024 Day 5, part 1: the sum of the middle pages of the updates that are already in the right order.

Literal reading, rules first: an update obeys the rule X|Y unless it prints a Y somewhere before an X;
an update is in the right order when it obeys every rule. For each update and each rule, one walk over
the update (has a Y been seen, and then an X?). O(U * R * n): 200 updates * 1,176 rules * ~15 pages,
about 3.4 million page visits; no set, no pairs, so it shares nothing with the FableScript program's
algorithm (every pair of pages looked up in a table of the rules).

The middle page is the one with as many pages before it as after it; an update of even length has
none and is refused, as the FableScript reading refuses it.

    python3 2024/day05/reference/part1.py 2024/day05/example   # 143
    python3 2024/day05/reference/part1.py 2024/day05/input     # 4774
"""
import sys


def read(path):
    lines = open(path).read().split("\n")
    while lines and lines[-1] == "":
        lines.pop()
    blank = lines.index("") if "" in lines else len(lines)
    try:
        rules = [tuple(int(p) for p in line.split("|")) for line in lines[:blank]]
        updates = [[int(p) for p in line.split(",")] for line in lines[blank + 1:]]
    except ValueError:
        sys.exit("refused: a line is not a rule or an update")
    if any(len(r) != 2 for r in rules):
        sys.exit("refused: a rule is not two pages")
    return rules, updates


def obeys(rule, update):
    x, y = rule
    seen_y = False
    for p in update:
        if p == x and seen_y:
            return False
        if p == y:
            seen_y = True
    return True


def in_order(rules, update):
    return all(obeys(r, update) for r in rules)


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day05/input"
    rules, updates = read(path)
    total = 0
    for u in updates:
        if len(u) % 2 == 0:
            sys.exit("refused: an update of even length has no middle page")
        if in_order(rules, u):
            total += u[len(u) // 2]
    print(total)


if __name__ == "__main__":
    main()
