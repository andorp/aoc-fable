#!/usr/bin/env python3
"""2024 Day 24: make a device.

    python3 2024/day24/reference/gen.py random SEED     # a few gates, often with a broken promise
    python3 2024/day24/reference/gen.py chain N         # x00 through N gates in a row into z00 (N <= 29808: names have three characters)
    python3 2024/day24/reference/gen.py wide N          # N gates that all read x00 and y00, in 46 z wires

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
    sys.stdout.write({"random": small, "chain": chain, "wide": wide}[sys.argv[1]](int(sys.argv[2])))
