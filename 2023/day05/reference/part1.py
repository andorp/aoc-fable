#!/usr/bin/env python3
"""2023 Day 5, part 1: the lowest location of any seed.

Every seed is carried through the maps, one after the other, with a scan over the lines of each map: O(seeds * lines of all maps). A number that lies in the
source ranges of several lines corresponds to several numbers, and all of them are followed; one that lies in none stays as it is. The maps have to join: the
first one starts at `seed`, each starts where the one before ended, and the last one ends at `location`. The first line that doesn't fit is named: then a line
that starts with `refused` is printed. Empty lines at the end of the text are not lines.

    python3 2023/day05/reference/part1.py 2023/day05/example    # 35
    python3 2023/day05/reference/part1.py 2023/day05/input      # 1181555926
"""
import re
import sys

KINDS = "seed soil fertilizer water light temperature humidity location".split()
HEADER = re.compile("(%s)-to-(%s) map:" % ("|".join(KINDS), "|".join(KINDS)))


class Refused(Exception):
    pass


def lines_of(text):
    lines = [l[:-1] if l.endswith("\r") else l for l in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def parse(text):
    """(seeds, maps): a map is a list of (destination, source, length)"""
    seeds, maps, at, state = None, [], "seed", "seeds"
    for i, line in enumerate(lines_of(text), 1):
        header = HEADER.fullmatch(line)
        if state == "seeds" and re.fullmatch("seeds:( [0-9]+)*", line):
            seeds, state = [int(w) for w in line.split()[1:]], "gap"
        elif state in ("gap", "rows") and line == "":
            state = "header"
        elif state == "header" and header and header[1] == at:
            maps.append([])
            at, state = header[2], "rows"
        elif state == "rows" and re.fullmatch("[0-9]+ [0-9]+ [0-9]+", line):
            maps[-1].append(tuple(map(int, line.split())))
        else:
            raise Refused('refused: line %d doesn\'t fit here: "%s"' % (i, line))
    if seeds is None or at != "location":
        raise Refused("refused: the text ends before the maps reach a location")
    return seeds, maps


def convert(rows, x):
    return {d + (x - s) for d, s, n in rows if s <= x < s + n} or {x}


def locations(maps, seeds):
    now = set(seeds)
    for rows in maps:
        now = set().union(*[convert(rows, x) for x in now])
    return now


def answer(text):
    try:
        seeds, maps = parse(text)
    except Refused as r:
        return str(r)
    return str(min(locations(maps, seeds))) if seeds else "no location: no seed is listed"


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day05/input", newline="") as f:
        print(answer(f.read()))
