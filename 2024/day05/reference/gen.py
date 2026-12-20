"""2024 Day 5: inputs for stress tests and the random sweep (printed to stdout).

    python3 2024/day05/reference/gen.py repeat K FILE       # FILE's rules once, its updates K times
    python3 2024/day05/reference/gen.py random SEED P R U L  # P pages (10..), R distinct random rules,
                                                             # U updates of odd length <= L, distinct pages
    python3 2024/day05/reference/gen.py long N               # one update of N pages (N odd), chained rules
                                                             # i|i+1, in order: the program's deepest walk

Repeating the real input's updates repeats the work per update, but not the rules: a larger rule set comes from
`random`. Half of the random updates are put in an order the rules allow where they can (sorted by how many rules
put a page first), so that both verdicts occur.
"""
import random
import sys


def emit(rules, updates):
    out = ["%d|%d" % r for r in rules]
    if updates:
        out.append("")
        out += [",".join(map(str, u)) for u in updates]
    print("\n".join(out))


def main():
    mode = sys.argv[1]
    if mode == "repeat":
        k = int(sys.argv[2])
        lines = open(sys.argv[3]).read().rstrip("\n").split("\n")
        blank = lines.index("")
        print("\n".join(lines[:blank + 1] + lines[blank + 1:] * k))
    elif mode == "random":
        seed, p, r, u, l = map(int, sys.argv[2:7])
        rng = random.Random(seed)
        pages = list(range(10, 10 + p))
        rules = set()
        while len(rules) < min(r, p * (p - 1)):
            a, b = rng.sample(pages, 2)
            if (b, a) not in rules or rng.random() < 0.05:
                rules.add((a, b))
        rules = list(rules)
        rng.shuffle(rules)
        wins = {x: 0 for x in pages}
        for a, b in rules:
            wins[a] += 1
        updates = []
        for _ in range(u):
            n = rng.randrange(1, min(l, p) + 1, 2)
            up = rng.sample(pages, n)
            if rng.random() < 0.5:
                up.sort(key=lambda x: -wins[x])
            updates.append(up)
        emit(rules, updates)
    elif mode == "long":
        n = int(sys.argv[2])
        pages = list(range(1, n + 1))
        emit([(i, i + 1) for i in range(1, n)], [pages])


main()
