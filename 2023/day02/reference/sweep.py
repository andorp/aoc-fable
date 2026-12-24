#!/usr/bin/env python3
"""2023 Day 2: random records, both bundles of both parts against the references, refusals included.

Numbers are drawn mostly at and next to the bag's 12, 13 and 14; some handfuls name a color twice, and in about a quarter of the records
one line is damaged. At the end it counts how often a handful was exactly at a limit or one over it, and how many sums each mistake of mistakes.py would have changed.
Before that, part2.py's largest number per color is compared with a search through all small bags on 100 small games.

    python3 2023/day02/reference/sweep.py [runs] [seed]     # default: 300 runs, seed 1
"""
import collections
import os
import random
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part1  # noqa: E402
import part2  # noqa: E402
from mistakes import POWERS, TESTS  # noqa: E402


def hand(rnd):
    colors = rnd.sample(list(part1.BAG), rnd.randint(1, 3))
    if rnd.random() < 0.15:
        colors.append(rnd.choice(colors))
    cubes = []
    for c in colors:
        n = rnd.choice([part1.BAG[c]] * 3 + [part1.BAG[c] - 1, 0, 10**12] + [rnd.randint(0, 11) for _ in range(20)] + [part1.BAG[c] + 1])
        cubes.append(rnd.choice(["%d"] * 20 + ["0%d"]) % n + " " + c)
    return ", ".join(cubes)


def damaged(rnd, line):
    if rnd.random() < 0.5:
        i = rnd.randrange(len(line))
        return line[:i] + rnd.choice(["", " ", ",", ";", ":", "x", "-", "1", "\t"]) + line[i + 1:]
    return rnd.choice(["", "Game 5:", "Game 5: ", "Game : 1 red", "Game 5: 1 red;", "Game 5: ; 1 red", "Game 5: red 1", "Game 5: 1 yellow", "Game 5: 1 red: 1 blue",
                       "game 5: 1 red", " Game 5: 1 red", "Game 5: 1 red ", "Game 5: 1 Red", "Game 5: 1 red green", "Game 5 6: 1 red", "Game 5: -1 red", "Game ٣: 1 red"])


def record(rnd):
    lines = ["Game %d: %s" % (rnd.choice([i, i, i, rnd.randint(0, 10**12)]), "; ".join(hand(rnd) for _ in range(rnd.randint(1, 5)))) for i in range(1, rnd.randint(1, 15))]
    if lines and rnd.random() < 0.25:
        i = rnd.randrange(len(lines))
        lines[i] = damaged(rnd, lines[i])
    return rnd.choice(["\n", "\n", "\r\n"]).join(lines) + rnd.choice(["", "\n", "\n\n"])


def run(job):
    i, text, tmp = job
    path = os.path.join(tmp, str(i))
    with open(path, "w", newline="") as f:
        f.write(text)
    want, want2 = part1.answer(text), part2.answer(text)
    got = [subprocess.run(["node", os.path.join(HERE, "..", "js", part + b), path], capture_output=True, text=True, timeout=10).stdout.rstrip("\n")
           for part in ("part1", "part2") for b in (".js", ".opt.js")]
    if got != [want, want, want2, want2]:
        print("DIFFERENT", got, want, want2, repr(text))
        return ["DIFFERENT"]
    if want.startswith("refused"):
        return ["same refusal"]
    out = ["same number"]
    games = [part1.parse(line) for line in part1.lines_of(text)]
    for g in games:
        for h in g[1]:
            for c, n in part1.shown(h).items():
                if 0 <= n - part1.BAG[c] <= 1:
                    out.append("handful " + ("at a limit" if n == part1.BAG[c] else "one over a limit"))
    if any(0 in part2.fewest(hs) for _, hs in games):
        out.append("record with a color that a game never shows")
    return (out + ["  would change part 1: " + name for name, test in TESTS.items() if str(sum(i for i, hs in games if test(hs))) != want]
            + ["  would change part 2: " + name for name, value in POWERS.items() if str(sum(value(hs) for _, hs in games)) != want2])


if __name__ == "__main__":
    runs = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    rnd = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
    for _ in range(100):
        hands = [[(rnd.randint(0, 9), c) for c in rnd.choices(list(part1.BAG), k=rnd.randint(1, 4))] for _ in range(rnd.randint(1, 3))]
        assert part2.fewest(hands) == part2.by_search(hands, 40 if max(part2.fewest(hands)) > 19 else 20), hands
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(8) as pool:
        jobs = [(i, record(rnd), tmp) for i in range(runs)]
        for key, n in sorted(collections.Counter(k for ks in pool.map(run, jobs) for k in ks).items()):
            print("%4d  %s" % (n, key))
