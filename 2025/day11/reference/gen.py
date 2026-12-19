"""2025 Day 11: generated racks, for timing and for the sweep. Each prints a rack on stdout.

    python3 2025/day11/reference/gen.py chain N        # you -> d1 -> ... -> dN -> out: one path, N + 2 devices deep
    python3 2025/day11/reference/gen.py diamonds N     # N diamonds in a row: 2^N paths (counts of N bits)
    python3 2025/day11/reference/gen.py random N M S   # N devices, M wires, a random DAG from seed S, lines shuffled
    python3 2025/day11/reference/gen.py star N         # you with N outputs, each leading to out: N paths, one line N words long
    python3 2025/day11/reference/gen.py random2 N M S  # part 2: as random, from svr, with dac and fft among the devices
                                                       # (fft a third of the way down, dac two thirds: fft first;
                                                       # a wire leads at most 30 places on, and dac and fft
                                                       # each get a wire in and a wire out)

Names are words of lower-case letters (base 26), so any N is fine. The real input repeated is no stress
test here: repeated lines are the same lines, and the graph doesn't grow.
"""
import random
import sys


def name(i):
    s = ""
    i += 26 * 26  # at least three letters, never "you" or "out" (those have letters y, o in front)
    while i:
        s = chr(97 + i % 26) + s
        i //= 26
    return "q" + s


def chain(n):
    names = ["you"] + [name(i) for i in range(n)] + ["out"]
    return [f"{a}: {b}" for a, b in zip(names, names[1:])]


def diamonds(n):
    lines = []
    prev = "you"
    for i in range(n):
        l, r, m = name(3 * i), name(3 * i + 1), name(3 * i + 2)
        lines += [f"{prev}: {l} {r}", f"{l}: {m}", f"{r}: {m}"]
        prev = m
    lines.append(f"{prev}: out")
    return lines


def star(n):
    names = [name(i) for i in range(n)]
    return [f"you: {' '.join(names)}"] + [f"{d}: out" for d in names]


def rand(n, m, seed, start="you", planted=()):
    rng = random.Random(seed)
    names = [start] + [name(i) for i in range(n)] + ["out"]
    for k, p in enumerate(planted):  # part 2's devices, at 1/3 and 2/3 of the order
        names[(k + 1) * (n + 1) // (len(planted) + 1)] = p
    outs = {d: set() for d in names[:-1]}
    for _ in range(m):
        a = rng.randrange(len(names) - 1)
        # part 2's wires lead at most 30 places on, so that the paths from svr pass the planted devices
        b = rng.randrange(a + 1, min(len(names), a + 31) if planted else len(names))
        outs[names[a]].add(names[b])
    for p in planted:  # a wire into and out of each, so that one stray rack doesn't make the answer 0
        i = names.index(p)
        outs[names[i - 1]].add(p)
        outs[p].add(names[i + 1])
    lines = [f"{d}: {' '.join(sorted(os))}" if os else f"{d}:" for d, os in outs.items()]
    rng.shuffle(lines)
    return lines


if __name__ == "__main__":
    kind = sys.argv[1]
    if kind == "chain":
        lines = chain(int(sys.argv[2]))
    elif kind == "star":
        lines = star(int(sys.argv[2]))
    elif kind == "diamonds":
        lines = diamonds(int(sys.argv[2]))
    elif kind == "random2":
        lines = rand(int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), "svr", ("fft", "dac"))
    else:
        lines = rand(int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]))
    print("\n".join(lines))
