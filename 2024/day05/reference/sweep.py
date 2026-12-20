"""2024 Day 5: a random sweep, both bundles against the reference (part1.py).

Small random instances from gen.py (few pages, so that rules and updates overlap, with cycles and with sparse rule
sets), run through js/part1.js and js/part1.opt.js. Counts agreements, refusals and differences separately: a
refusal of a valid input would be a defect too, but a different one from a wrong number.

    python3 2024/day05/reference/sweep.py [N]       # N instances, default 300
"""
import subprocess
import sys
import tempfile

N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
DAY = "2024/day05"
same = refused = differ = 0
for seed in range(N):
    p = 3 + seed % 12
    r = (seed * 7) % (p * (p - 1) + 1)
    args = ["random", str(seed), str(p), str(r), str(1 + seed % 9), str(1 + seed % 11)]
    text = subprocess.run(["python3", DAY + "/reference/gen.py"] + args, capture_output=True, text=True).stdout
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
        f.write(text)
        path = f.name
    want = subprocess.run(["python3", DAY + "/reference/part1.py", path], capture_output=True, text=True).stdout.strip()
    for bundle in ("js/part1.js", "js/part1.opt.js"):
        got = subprocess.run(["node", DAY + "/" + bundle, path], capture_output=True, text=True).stdout.strip()
        if got == want:
            same += 1
        elif got.startswith("refused"):
            refused += 1
            print("refused", bundle, args)
        else:
            differ += 1
            print("DIFFER", bundle, args, got, want)
print(f"{same} agree, {refused} refused, {differ} differ")
