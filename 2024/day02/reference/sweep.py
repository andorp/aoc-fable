"""Random sweep for 2024 Day 2: compare both bundles of each part with part1.py and part2.py on random lists of reports.

Draws inputs in a few shapes, so that every rule is exercised at its edges:
  - walk: reports that walk from a random start with steps drawn from -4..4, so steps of 0, 3 and 4
    (the edges of "at least one and at most three") and changes of direction come often;
  - steady: reports that go one way with steps of 1 to 3, and sometimes one bad step (0, 4, or a turn),
    placed anywhere, the first and the last pair included;
  - short: reports of one or two levels;
  - padded: like walk, written with leading zeros ("007");
  - big: like steady, around a 30-digit number;
  - near: a safe report (as steady, with no bad step) with one level put in at a random place, the two ends
    included: a report that the Problem Dampener (part 2) makes safe, unless the new level happens to fit;
  - near2: the same with two levels put in, which one removal can't undo (unless one of them fits);
  - bad: a valid input with one line spoiled (two spaces, a trailing space, a sign, a letter, a blank line),
    which both must refuse.
Each input runs with `node js/partN.js` and `node js/partN.opt.js` for each part that is built, and every
output must equal that part's reference. The program has no refusal of its own for a valid input (the test is proven to decide the
specification), so any refusal of a valid input counts as a difference. The sweep also counts how many
safe and unsafe reports it drew, and how many turned on an edge: a step of exactly 3 or 4, an equal pair,
or a turn after the first pair; and for part 2, which level a removal that works leaves out (the first,
the last, one in between) and how many reports no removal makes safe.

    python3 2024/day02/reference/sweep.py [count] [seed]     # default 300 inputs, seed 1

Build the bundles first (scripts/build-js.py 2024/day02). Expected: "0 differ".
"""
import os
import random
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
DAY = os.path.join(ROOT, "2024", "day02")


def safe(levels):
    pairs = list(zip(levels, levels[1:]))
    return (all(a < b for a, b in pairs) or all(a > b for a, b in pairs)) and all(1 <= abs(a - b) <= 3 for a, b in pairs)


def removable(levels):
    """Which removals make the report safe: 'first', 'last', 'inner' (each once), or 'never'."""
    if safe(levels):
        return set()
    ks = [i for i in range(len(levels)) if safe(levels[:i] + levels[i + 1:])]
    if not ks:
        return {"never"}
    return {"first" if i == 0 else "last" if i == len(levels) - 1 else "inner" for i in ks}


def edges(levels):
    d = [b - a for a, b in zip(levels, levels[1:])]
    out = set()
    if any(abs(x) == 3 for x in d):
        out.add("step 3")
    if any(abs(x) == 4 for x in d):
        out.add("step 4")
    if any(x == 0 for x in d):
        out.add("equal")
    if len(d) >= 2 and any((x > 0) != (d[0] > 0) for x in d[1:] if x != 0):
        out.add("turn")
    return out


def report(rng, shape):
    if shape == "short":
        n = rng.randint(1, 2)
        return [rng.randint(0, 9) for _ in range(n)]
    n = rng.randint(3, 9)
    base = 10 ** 29 if shape == "big" else 0
    if shape in ("near", "near2"):
        up = rng.random() < 0.5
        xs = [rng.randint(30, 60)]
        for _ in range(n - 1):
            xs.append(xs[-1] + (1 if up else -1) * rng.randint(1, 3))
        for _ in range(1 if shape == "near" else 2):
            i = rng.randint(0, len(xs))
            near = xs[min(i, len(xs) - 1)]
            xs.insert(i, max(0, near + rng.randint(-5, 5)))
        return xs
    if shape in ("walk", "padded"):
        xs = [rng.randint(5, 40)]
        for _ in range(n - 1):
            xs.append(max(0, xs[-1] + rng.randint(-4, 4)))
        return xs
    up = rng.random() < 0.5
    xs = [base + rng.randint(30, 60)]
    bad = rng.randrange(n - 1) if rng.random() < 0.6 else -1
    for i in range(n - 1):
        step = rng.randint(1, 3)
        if i == bad:
            step = rng.choice([0, 4, -rng.randint(1, 3)])
        xs.append(xs[-1] + (step if up else -step))
    return xs


def write(xs, shape):
    if shape == "padded":
        return " ".join("0" * rng_pad.randint(0, 2) + str(x) for x in xs)
    return " ".join(str(x) for x in xs)


rng_pad = random.Random(7)


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout.strip()


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    differ = 0
    shapes, verdicts, hits, removed = {}, {True: 0, False: 0}, {}, {}
    parts = [n for n in ("1", "2") if os.path.exists(os.path.join(DAY, "js", "part%s.js" % n))]
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "in")
        for _ in range(count):
            shape = rng.choice(["walk", "steady", "short", "padded", "big", "near", "near2", "bad"])
            shapes[shape] = shapes.get(shape, 0) + 1
            kind = "steady" if shape == "bad" else shape
            reps = [report(rng, kind) for _ in range(rng.randint(0, 30))]
            lines = [write(r, kind) for r in reps]
            if shape == "bad":
                if not lines:
                    lines.append("1 2")
                i = rng.randrange(len(lines))
                lines[i] = rng.choice([lines[i].replace(" ", "  ", 1) if " " in lines[i] else "1  2", lines[i] + " ",
                                       "-" + lines[i], lines[i] + " x", ""])
                if lines[i] == "" and i == len(lines) - 1:
                    lines.append("1 2")
            else:
                for r in reps:
                    verdicts[safe(r)] += 1
                    for e in edges(r):
                        hits[e] = hits.get(e, 0) + 1
                    for e in removable(r):
                        removed[e] = removed.get(e, 0) + 1
            text = "".join(l + "\n" for l in lines)
            with open(path, "w") as f:
                f.write(text)
            for part in parts:
                want = run(["python3", os.path.join(DAY, "reference", "part%s.py" % part), path])
                for js in ("part%s.js" % part, "part%s.opt.js" % part):
                    got = run(["node", os.path.join(DAY, "js", js), path])
                    if (got.startswith("refused") and want.startswith("refused")) or got == want:
                        continue
                    differ += 1
                    print("DIFFER (%s, %s): want %r, got %r\n%s" % (shape, js, want, got, text))
    print("%d inputs %s, parts %s: %d differ; reports drawn: %d safe, %d unsafe; edges %s; part 2, removals that work %s"
          % (count, shapes, "+".join(parts), differ, verdicts[True], verdicts[False], hits, removed))


main()
