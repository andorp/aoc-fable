"""2025 Day 6: random worksheets, both bundles of each part against the reference.

Each sheet has 1-4 number rows and a few problems of 1-4 columns, separated by 1-2 blank columns,
with blank columns at the edges sometimes. Numbers are padded left or right at random. About half of
the sheets get one defect: a second sign, no sign, an empty cell, two numbers in one cell, a digit in
the sign row, a sign in a number row, a ragged line, or a stray character. The reference
(part1.py) and the bundles must print the same line; refusals are counted apart, so a sweep that
only refuses tests nothing.

    python3 2025/day06/reference/sweep.py [count] [seed]      # default 300 sheets, seed 1
"""
import os
import random
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
part1 = importlib.import_module("part1")


def sheet(rng):
    h = rng.randint(1, 4)
    rows, signs = [""] * h, ""
    if rng.random() < 0.2:
        rows, signs = [r + " " for r in rows], signs + " "
    for p in range(rng.randint(1, 5)):
        if p:
            gap = " " * rng.choice([1, 1, 1, 2])
            rows, signs = [r + gap for r in rows], signs + gap
        w = rng.randint(1, 4)
        for i in range(h):
            n = str(rng.randint(1, 10 ** rng.randint(1, w) - 1)) if rng.random() > 0.05 else "0" * rng.randint(1, w)
            n = n[:w]
            rows[i] += n.ljust(w) if rng.random() < 0.5 else n.rjust(w)
        at = rng.randint(0, w - 1) if rng.random() < 0.3 else 0
        signs += " " * at + rng.choice("+*") + " " * (w - at - 1)
    if rng.random() < 0.2:
        rows, signs = [r + " " for r in rows], signs + " "
    lines = rows + [signs]
    defect = None
    if rng.random() < 0.5:
        defect = rng.choice(["sign", "nosign", "empty", "split", "digit", "plus", "ragged", "stray"])
        w = len(signs)
        r = rng.randrange(len(lines))
        c = rng.randrange(w)
        if defect == "sign":
            lines[-1] = lines[-1][:c] + rng.choice("+*") + lines[-1][c + 1:]
        elif defect == "nosign":
            lines[-1] = lines[-1].replace("+", " ", 1).replace("*", " ", 1) if rng.random() < 0.5 else " " * w
        elif defect == "empty":
            i = rng.randrange(h)
            lines[i] = lines[i][:c] + " " + lines[i][c + 1:]
        elif defect == "split":
            i = rng.randrange(h)
            lines[i] = lines[i][:c] + rng.choice(" 7") + lines[i][c + 1:]
        elif defect == "digit":
            lines[-1] = lines[-1][:c] + "3" + lines[-1][c + 1:]
        elif defect == "plus":
            i = rng.randrange(h)
            lines[i] = lines[i][:c] + "+" + lines[i][c + 1:]
        elif defect == "ragged":
            lines[r] = lines[r] + " " if rng.random() < 0.5 else lines[r][:-1]
        elif defect == "stray":
            lines[r] = lines[r][:c] + rng.choice("x-\t.") + lines[r][c + 1:]
    return "\n".join(lines) + "\n", defect


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    bundles = ["2025/day06/js/part1.js", "2025/day06/js/part1.opt.js"]
    bad, refused, defects = 0, 0, 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "sheet")
        for k in range(count):
            text, defect = sheet(rng)
            defects += defect is not None
            open(path, "w").write(text)
            want = part1.solve(text)
            refused += want is None
            for b in bundles:
                got = subprocess.run(["node", b, path], capture_output=True, text=True).stdout.strip()
                ok = got.startswith("refused") if want is None else got == str(want)
                if not ok:
                    bad += 1
                    print("DIFFERS", b, repr(text), "want", want, "got", got)
    print("%d sheets (%d with a defect), %d refused by the reference, %d differences" % (count, defects, refused, bad))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
