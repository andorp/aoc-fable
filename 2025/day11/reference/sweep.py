"""2025 Day 11, part 1: a random sweep of the FableScript bundle against the reference.

Small racks over a few names, drawn to hit every rule the certificate has: wires forwards only (a DAG) or
anywhere (cycles), outputs that have no line, `out` with a line of its own, `you` missing, an output listed
twice, a line repeated, and a second, different line for a device. Each rack goes to the optimized bundle
and to the reference (`part1.py`, imported), and the result is sorted into:

  agree             the same number
  refused-expected  the bundle refuses, and the reference fails too (a cycle that `you` reaches, a doubled output)
  refused-sound     the bundle refuses a rack the reference answers: a cycle `you` doesn't reach, two different
                    lines of one device (the certificate is sound, not complete; these are the predicted kinds)
  WRONG             a different number, or a refusal of another kind: must stay 0

    python3 2025/day11/reference/sweep.py [count] [seed]      # default 300 racks, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import part1  # noqa: E402

BUNDLE = "2025/day11/js/part1.opt.js"
NAMES = ["you", "out", "aaa", "bbb", "ccc", "ddd", "eee", "fff"]


def rack(rng):
    kind = rng.choice(["dag", "dag", "dag", "any"])
    order = NAMES[:]
    rng.shuffle(order)
    order.remove("you")
    order.insert(0, "you")
    if rng.random() < 0.8:  # `out` last, so a DAG can reach it
        order.remove("out")
        order.append("out")
    lines = []
    for i, d in enumerate(order):
        if rng.random() < 0.15:
            continue  # no line: a dangling output, or `you` missing
        later = order[i + 1:] if kind == "dag" else [x for x in order if x != d]
        outs = rng.sample(later, min(len(later), rng.randint(0, 3)))
        if outs and rng.random() < 0.05:
            outs.append(outs[0])  # an output listed twice
        lines.append(f"{d}: {' '.join(outs)}".rstrip() if outs else f"{d}:")
        if rng.random() < 0.05:
            lines.append(lines[-1])  # the same line again
        elif rng.random() < 0.03 and later:
            lines.append(f"{d}: {rng.choice(later)}")  # another line for d
    rng.shuffle(lines)
    return lines


def reference(path):
    try:
        graph = part1.read(path)
        return str(part1.counted(graph, "you", "out"))
    except SystemExit as e:
        return f"fails: {e}"


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    tally = {"agree": 0, "refused-expected": 0, "refused-sound": 0, "WRONG": 0}
    with tempfile.TemporaryDirectory() as tmp:
        for k in range(count):
            path = os.path.join(tmp, f"rack{k}")
            with open(path, "w") as f:
                f.write("\n".join(rack(rng)) + "\n")
            got = subprocess.run(["node", BUNDLE, path], capture_output=True, text=True).stdout.strip()
            want = reference(path)
            if got == want:
                tally["agree"] += 1
            elif got.startswith("refused") and want.startswith("fails"):
                tally["refused-expected"] += 1
            elif got.startswith("refused: a line of the input") and two_lines_or_cycle(path):
                tally["refused-sound"] += 1
            else:
                tally["WRONG"] += 1
                print(f"WRONG: bundle {got!r}, reference {want!r}\n" + open(path).read())
    print(tally)
    sys.exit(1 if tally["WRONG"] else 0)


def two_lines_or_cycle(path):
    """The rack has two different lines for one device, or a cycle anywhere."""
    lines = [l for l in open(path).read().splitlines() if l.strip()]
    heads = {}
    graph = {}
    for l in lines:
        name, outs = l.split(":")
        outs = outs.split()
        if name in heads and heads[name] != outs:
            return True
        heads[name] = outs
        graph.setdefault(name, set()).update(outs)
    state = {}

    def cyclic(d):
        state[d] = 1
        for o in graph.get(d, ()):
            if state.get(o) == 1 or (o not in state and cyclic(o)):
                return True
        state[d] = 2
        return False

    return any(d not in state and cyclic(d) for d in list(graph))


if __name__ == "__main__":
    main()
