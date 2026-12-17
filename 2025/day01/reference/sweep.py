#!/usr/bin/env python3
"""2025 Day 1, both parts: random documents, all four bundles against the references.

Half of the documents have distances up to 999, like the input, and are checked against the
click-by-click references. The others have distances of up to 40 digits, checked with
arithmetic (part1.py's by_mod and part2.py's by_turns, themselves compared with the clicks on
every short document).
Distances are drawn so that about a third of the rotations stop at 0.

    python3 2025/day01/reference/sweep.py          # 200 documents
    python3 2025/day01/reference/sweep.py 20
"""
import os, random, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import by_clicks, by_mod
from part2 import by_clicks as all_clicks, by_turns

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")

def document(long):
    at, out = 50, []
    for _ in range(random.randint(1, 60)):
        side = random.choice("LR")
        n = random.randrange(10 ** random.randint(1, 40 if long else 3))
        if random.random() < 0.33:      # stop at 0
            n = n - n % 100 + (at if side == "L" else 100 - at) % 100
        at = (at + (n if side == "R" else -n)) % 100
        out.append((side, n))
    return out

def main():
    random.seed(20251201)
    total, wrong, zeros, passes = int(sys.argv[1]) if len(sys.argv) > 1 else 200, 0, 0, 0
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "doc")
        for k in range(total):
            doc = document(k % 2 == 1)
            want = {"part1": by_mod(doc), "part2": by_turns(doc)}
            if k % 2 == 0 and (by_clicks(doc), all_clicks(doc)) != (want["part1"], want["part2"]):
                sys.exit("the references disagree on %r" % doc)
            zeros += want["part1"]
            passes += want["part2"] if k % 2 == 0 else 0
            with open(path, "w") as f:
                f.write("".join("%s%d\n" % r for r in doc))
            for name in ("part1.js", "part1.opt.js", "part2.js", "part2.opt.js"):
                got = subprocess.run(["node", os.path.join(JS, name), path], capture_output=True, text=True).stdout.strip()
                if got != str(want[name[:5]]):
                    wrong += 1
                    print("WRONG", name, got, "for", want, doc)
    print("%d documents, %d stops at 0, %d clicks to 0 in the short ones: %d wrong" % (total, zeros, passes, wrong))

if __name__ == "__main__":
    main()
