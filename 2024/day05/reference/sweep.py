"""2024 Day 5: a random sweep, the bundles of both parts against the references (part1.py, part2.py).

Small random instances from gen.py, run through js/partN.js and js/partN.opt.js. Even seeds use `random` (few pages,
so that rules and updates overlap, with cycles and with sparse rule sets); odd seeds use `ordered` (a hidden order
with its neighbour rules, some others and a few backward ones), where part 2's updates often have one right order,
also when the rules between their pages are not all there. Counts per part: both answered alike, both refused (and of those, how many only
because the order is not one order while every right order has the same middle page: the puzzle's sum exists, and part 2
refuses it by design),
refused by the bundle only (a valid input refused: a defect, of completeness), refused by the reference only, and
different numbers.

    python3 2024/day05/reference/sweep.py [N]       # N instances, default 300
"""
import subprocess
import sys
import tempfile

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
DAY = "2024/day05"
counts = {part: {"same": 0, "both refused": 0, "both refused, one middle": 0, "bundle refused": 0, "reference refused": 0, "differ": 0} for part in (1, 2)}
for seed in range(N):
    p = 3 + seed % 12
    if seed % 2 == 0:
        r = (seed * 7) % (p * (p - 1) + 1)
        args = ["random", str(seed), str(p), str(r), str(1 + seed % 9), str(1 + seed % 11)]
    else:
        args = ["ordered", str(seed), str(p), str((seed * 13) % 101), str(seed % 3), str(1 + seed % 9), str(1 + seed % 11)]
    text = subprocess.run(["python3", DAY + "/reference/gen.py"] + args, capture_output=True, text=True).stdout
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
        f.write(text)
        path = f.name
    for part in (1, 2):
        ref = subprocess.run(["python3", "%s/reference/part%d.py" % (DAY, part), path], capture_output=True, text=True)
        want = ref.stdout.strip()
        for bundle in ("js/part%d.js" % part, "js/part%d.opt.js" % part):
            got = subprocess.run(["node", DAY + "/" + bundle, path], capture_output=True, text=True).stdout.strip()
            if want == "":
                if not ref.stderr.startswith("refused"):
                    sys.exit("the reference failed: %s %s" % (args, ref.stderr))
                if not got.startswith("refused"):
                    kind = "reference refused"
                elif "all with the middle page" in ref.stderr:
                    kind = "both refused, one middle"
                else:
                    kind = "both refused"
            elif got == want:
                kind = "same"
            elif got.startswith("refused"):
                kind = "bundle refused"
            else:
                kind = "differ"
            counts[part][kind] += 1
            if kind not in ("same", "both refused", "both refused, one middle"):
                print(kind, bundle, args, repr(got), repr(want), ref.stderr.strip())
for part in (1, 2):
    print("part %d: " % part + ", ".join("%d %s" % (v, k) for k, v in counts[part].items()))
