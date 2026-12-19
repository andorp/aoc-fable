"""2025 Day 11, part 2: a random sweep of the FableScript bundle against the reference.

Small racks over svr, out, dac, fft and four more names, drawn as in part 1's sweep (`sweep.py`): wires forwards only
(a DAG) or anywhere (cycles), outputs without a line, `out` with a line, a missing `svr`, an output listed twice, a
line repeated, a second, different line for a device. The order of the names is shuffled, so dac comes before fft in
about half of the DAGs and after it in the others. Two racks in five are "planted": a DAG in which every name leads to
the next, so that some path visits both and the answer is rarely 0. Each rack goes to the optimized bundle and to the reference
(`part2.py`'s product formula, with its brute force asserted where there are at most 100,000 paths), and the result is
sorted as in part 1:

  agree             the same number (counted again as nonzero ones, and by which of dac and fft comes first)
  refused-expected  the bundle refuses, and the reference fails too (a cycle that svr reaches, a doubled output)
  refused-sound     the bundle refuses a rack the reference answers: a cycle svr doesn't reach, two different
                    lines of one device
  WRONG             a different number, or a refusal of another kind: must stay 0

    python3 2025/day11/reference/sweep2.py [count] [seed]      # default 300 racks, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import part1  # noqa: E402
import part2  # noqa: E402
from sweep import two_lines_or_cycle  # noqa: E402

BUNDLE = "2025/day11/js/part2.opt.js"
NAMES = ["svr", "out", "dac", "fft", "aaa", "bbb", "ccc", "ddd"]


def rack(rng):
    kind = rng.choice(["planted", "planted", "dag", "dag", "any"])
    order = NAMES[:]
    rng.shuffle(order)
    order.remove("svr")
    order.insert(0, "svr")
    if rng.random() < 0.8:  # `out` last, so a DAG can reach it
        order.remove("out")
        order.append("out")
    lines = []
    for i, d in enumerate(order):
        if kind != "planted" and rng.random() < 0.1:
            continue  # no line: a dangling output (dac or fft too), or `svr` missing
        later = order[i + 1:] if kind != "any" else [x for x in order if x != d]
        outs = rng.sample(later, min(len(later), rng.randint(0, 3)))
        if kind == "planted" and i + 1 < len(order) and order[i + 1] not in outs:
            outs.append(order[i + 1])  # the chain through every name: at least one path visits both
        if outs and rng.random() < 0.05:
            outs.append(outs[0])  # an output listed twice
        lines.append(f"{d}: {' '.join(outs)}".rstrip() if outs else f"{d}:")
        if rng.random() < 0.05:
            lines.append(lines[-1])  # the same line again
        elif rng.random() < 0.03 and later:
            lines.append(f"{d}: {rng.choice(later)}")  # another line for d
    rng.shuffle(lines)
    return lines, ("dac first" if order.index("dac") < order.index("fft") else "fft first")


def reference(path):
    try:
        graph = part1.read(path)
        n = part2.ordered(graph, "svr", "out", "dac", "fft")
        w = part2.walks(graph, "svr", "out", "dac", "fft")
        assert w is None or w == n, (w, n)
        return str(n)
    except SystemExit as e:
        return f"fails: {e}"


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    tally = {"agree": 0, "nonzero": 0, "dac first": 0, "fft first": 0, "refused-expected": 0, "refused-sound": 0, "WRONG": 0}
    with tempfile.TemporaryDirectory() as tmp:
        for k in range(count):
            path = os.path.join(tmp, f"rack{k}")
            lines, order = rack(rng)
            with open(path, "w") as f:
                f.write("\n".join(lines) + "\n")
            got = subprocess.run(["node", BUNDLE, path], capture_output=True, text=True).stdout.strip()
            want = reference(path)
            if got == want:
                tally["agree"] += 1
                if got != "0":
                    tally["nonzero"] += 1
                    tally[order] += 1
            elif got.startswith("refused") and want.startswith("fails"):
                tally["refused-expected"] += 1
            elif got.startswith("refused: a line of the input") and two_lines_or_cycle(path):
                tally["refused-sound"] += 1
            else:
                tally["WRONG"] += 1
                print(f"WRONG: bundle {got!r}, reference {want!r}\n" + open(path).read())
    print(tally)
    sys.exit(1 if tally["WRONG"] else 0)


if __name__ == "__main__":
    main()
