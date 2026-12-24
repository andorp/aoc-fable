#!/usr/bin/env python3
"""2024 Day 24: make a device.

    python3 2024/day24/reference/gen.py random SEED     # a few gates, often with a broken promise
    python3 2024/day24/reference/gen.py chain N         # x00 through N gates in a row into z00 (N <= 29808: names have three characters)
    python3 2024/day24/reference/gen.py wide N          # N gates that all read x00 and y00, in 46 z wires
    python3 2024/day24/reference/gen.py adder BITS SEED [SWAPS]   # part 2: a shuffled adder with 4 (or SWAPS) pairs of outputs exchanged

`random` keeps some z wires in order, and with small probabilities adds a gate that closes a loop, a second gate or start for a wire,
a z wire out of order or a name like zab. Lines are shuffled, so gates come before their inputs. The other
wires have names from few characters, the first and the last ones of the alphabet and the digits among them, so that many are close.
"""
import random
import sys

SIGNS = "abcdefghijklmnopqrstuvwxyz0123456789"
OPS = ("AND", "OR", "XOR")


def device(starts, gates):
    return "".join(f"{w}: {v}\n" for w, v in starts) + "\n" + "".join(f"{a} {op} {b} -> {c}\n" for a, op, b, c in gates)


def small(seed):
    r = random.Random(seed)
    starts = [(f"{'xy'[i % 2]}{i // 2:02}", r.randint(0, 1)) for i in range(r.randint(1, 8))]
    known = [w for w, _ in starts]
    zs = r.randint(1, 12)
    outs = [f"z{i:02}" for i in range(zs)] + sorted({r.choice("abn") + r.choice("ab01yz") + r.choice("ab019yz") for _ in range(r.randint(0, 12))})
    r.shuffle(outs)
    gates = []
    for c in outs:
        gates.append((r.choice(known), r.choice(OPS), r.choice(known), c))
        known.append(c)
    odd = r.random()
    if odd < 0.1:
        gates.append(("lo1", r.choice(OPS), r.choice(known), "lo2"))
        gates.append(("lo2", r.choice(OPS), r.choice(known), "lo1"))
    elif odd < 0.15:
        gates.append(("lo1", r.choice(OPS), r.choice(known), "lo1"))
        gates.append(("lo1", r.choice(OPS), r.choice(known), f"z{zs:02}"))
    elif odd < 0.3:
        gates.append((r.choice(known), r.choice(OPS), r.choice(known), r.choice(outs)))
    elif odd < 0.35:
        starts.append((r.choice(known), r.randint(0, 1)))
    elif odd < 0.4:
        gates.append((r.choice(known), r.choice(OPS), r.choice(known), f"z{zs + 1:02}"))
    elif odd < 0.45:
        gates.append((r.choice(known), r.choice(OPS), r.choice(known), "z" + r.choice(SIGNS) + r.choice(SIGNS[:26])))
    r.shuffle(starts)
    r.shuffle(gates)
    return device(starts, gates)


def adder(bits, seed, swaps=4):
    return scrambled(bits, seed, swaps)[0]


def scrambled(bits, seed, swaps=4):
    """a ripple-carry adder, some outputs exchanged, and the names of those. No gate depends on itself afterwards"""
    r = random.Random(seed)
    free = list(names())
    r.shuffle(free)
    free = iter(w for w in free if w[0] not in "xyz")
    gates, carry = [], None
    for i in range(bits):
        x, y, z = f"x{i:02}", f"y{i:02}", f"z{i:02}"
        if i == 0:
            carry = next(free) if bits > 1 else "z01"
            gates += [(x, "XOR", y, z), (x, "AND", y, carry)]
            continue
        half, made, passed = next(free), next(free), next(free)
        after = next(free) if i + 1 < bits else f"z{bits:02}"
        gates += [(x, "XOR", y, half), (x, "AND", y, made), (half, "XOR", carry, z), (half, "AND", carry, passed), (made, "OR", passed, after)]
        carry = after
    gates = [(b, op, a, c) if r.random() < 0.5 else (a, op, b, c) for a, op, b, c in gates]
    while True:
        out = [g[3] for g in gates]
        moved = r.sample(range(len(gates)), 2 * swaps)
        for p, q in zip(*[iter(moved)] * 2):
            out[p], out[q] = out[q], out[p]
        new = [(a, op, b, c) for (a, op, b, _), c in zip(gates, out)]
        if ordered(new):
            break
    r.shuffle(new)
    return device([(f"{l}{i:02}", r.randint(0, 1)) for l in "xy" for i in range(bits)], new), ",".join(sorted(gates[m][3] for m in moved))


def ordered(gates):
    """is there no loop?"""
    wait = {c: {a, b} for a, _, b, c in gates}
    while True:
        ready = [c for c, needs in wait.items() if not needs & wait.keys()]
        if not ready:
            return not wait
        for c in ready:
            del wait[c]


def names():
    for a in SIGNS[:23]:
        for b in SIGNS:
            for c in SIGNS:
                yield a + b + c


def enough(n):
    if n > 23 * 36 * 36:
        sys.exit("gen.py: at most 29808 gates")


def chain(n):
    enough(n)
    seq = [w for w, _ in zip(names(), range(n - 1))]
    wires = ["x00"] + seq + ["z00"]
    return device([("x00", 1), ("y00", 0)], [(a, "XOR", "y00", b) for a, b in zip(wires, wires[1:])][::-1])


def wide(n):
    enough(n)
    zs = [(("x00", "OR", "y00", f"z{i:02}")) for i in range(46)]
    return device([("x00", 1), ("y00", 0)], [("x00", "AND", "y00", w) for w, _ in zip(names(), range(n))] + zs)


if __name__ == "__main__":
    kind, numbers = sys.argv[1], [int(a) for a in sys.argv[2:]]
    sys.stdout.write({"random": small, "chain": chain, "wide": wide, "adder": adder}[kind](*numbers))
