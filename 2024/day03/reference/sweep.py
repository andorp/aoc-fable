"""Random sweep for 2024 Day 3: compare both bundles of both parts with part1.py and part2.py on random corrupted memory.

The memory is drawn from a small alphabet, so that near-misses are common:
  - pieces of an instruction: "m", "u", "l", "mul", "mul(", "(", ",", ")", digits, runs of 1-5 digits
    (so four and five digits come up), whole instructions with 1-3 digit factors (sometimes with leading
    zeros), and a little junk (" ", "x", "!", "\\n", "]");
  - for part 2, toggles and their near-misses: "do()", "don't()", "do(", "dont()", "do ()", "don't(", "d", "do",
    "don", "'", "t", "undo()", and a toggle cut by the `d` or the `m` of the next one ("ddo()", "don'tdo()",
    "do(mul(2,3)"); the newlines among the junk keep a mode across lines;
  - so a failed partial instruction is often followed at once by the `m` of the next one: the case where a
    pass that resumes after the failing character, instead of at it, loses an instruction.
Each input runs with `node js/partN.js` and `node js/partN.opt.js` for both parts, and every output must
equal its part's reference. The program has no refusal (the pass is proven to be the specification), so any other output
counts as a difference. The sweep also counts the instructions found, the inputs where a broken instruction
runs straight into the next `m` ("restarts"), and the factors of four or more digits right after "mul(";
for part 2, the inputs where the toggles change the answer (part 2 differs from part 1), where a toggle
is followed by an instruction on a later line, and where a broken toggle runs straight into the next `d`.

    python3 2024/day03/reference/sweep.py [count] [seed]     # default 300 inputs, seed 1

Build the bundles first (scripts/build-js.py 2024/day03). Expected: "0 differ".
"""
import os
import random
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
DAY = os.path.join(ROOT, "2024", "day03")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import by_regex, by_position  # noqa: E402
import part2  # noqa: E402


def digits(rng, lo, hi):
    return "".join(rng.choice("0123456789") for _ in range(rng.randint(lo, hi)))


def piece(rng):
    r = rng.random()
    if r < 0.15:
        return "mul(%s,%s)" % (digits(rng, 1, 3), digits(rng, 1, 3))
    if r < 0.30:
        return "mul("
    if r < 0.45:
        return digits(rng, 1, 5)
    if r < 0.60:
        return rng.choice(["do()", "don't()", "do()", "don't()", "do(", "dont()", "do ()", "don't(", "d", "do", "don",
                           "'", "t", "undo()", "ddo()", "don'tdo()", "do(mul(2,3)", "ddon't()"])
    return rng.choice(["m", "u", "l", "mul", "(", ",", ",", ")", ")", " ", "x", "!", "\n", "]"])


def memory(rng):
    return "".join(piece(rng) for _ in range(rng.randint(0, 60)))


def run(bundle, path):
    out = subprocess.run(["node", os.path.join(DAY, "js", bundle), path], capture_output=True, text=True)
    return out.stdout.strip() if out.returncode == 0 else "exit %d: %s" % (out.returncode, out.stderr.strip()[-200:])


def main():
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rng = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    found = restarts = long_factor = differ = toggled = across = broken_toggle = 0
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "memory")
        for _ in range(count):
            text = memory(rng)
            want = by_regex(text)
            assert want == by_position(text)
            found += len(re.findall(r"mul\([0-9]{1,3},[0-9]{1,3}\)", text))
            restarts += bool(re.search(r"mul\([0-9,]*mul\([0-9]{1,3},[0-9]{1,3}\)", text))
            long_factor += bool(re.search(r"mul\([0-9]{4}|mul\([0-9]{1,3},[0-9]{4}", text))
            want2 = part2.by_regex(text)
            assert want2 == part2.by_position(text)
            toggled += want2 != want
            across += bool(re.search(r"do(n't)?\(\)[^\n]*\n.*mul\([0-9]{1,3},[0-9]{1,3}\)", text, re.S))
            broken_toggle += bool(re.search(r"d(|o|on|on'|on't|o\(|on't\()do(n't)?\(\)", text))
            with open(path, "w") as f:
                f.write(text)
            for bundle, w in (("part1.js", want), ("part1.opt.js", want), ("part2.js", want2), ("part2.opt.js", want2)):
                got = run(bundle, path)
                if got != str(w):
                    differ += 1
                    print("DIFFER", bundle, repr(text), "want", w, "got", got)
    print("%d inputs, %d instructions, %d with a restart, %d with a factor of 4+ digits; "
          "part 2: %d changed by toggles, %d with a toggle before an instruction on a later line, %d with a broken toggle "
          "into the next; %d differ" % (count, found, restarts, long_factor, toggled, across, broken_toggle, differ))


if __name__ == "__main__":
    main()
