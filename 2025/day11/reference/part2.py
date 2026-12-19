"""2025 Day 11, part 2 (reference): how many paths from `svr` to `out` visit both `dac` and `fft`.

Two oracles, neither of them the FableScript program's inclusion-exclusion:

- `ordered`: in a rack without cycles a path visits dac and fft in one order, so the number is
      paths(svr -> dac) * paths(dac -> fft) * paths(fft -> out) + paths(svr -> fft) * paths(fft -> dac) * paths(dac -> out)
  (one of the two middle factors is 0). Each factor is part 1's memoized count, O(devices + connections).
- `walks`: follow every path from svr, one at a time, and keep those with both devices on it. Exponential;
  only for racks with at most 100,000 paths from svr (the sweep's), where it is asserted equal to `ordered`.

Racks are read as in part 1 (`part1.read`): a cycle that svr reaches, or an output listed twice, fails.

    python3 2025/day11/reference/part2.py 2025/day11/cases/example-part2    # 2
    python3 2025/day11/reference/part2.py 2025/day11/input                  # see 2025/day11/README.md
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import part1  # noqa: E402


def count(graph, start, end):
    if start not in graph:
        return 1 if start == end else 0
    return part1.counted(graph, start, end)


def ordered(graph, start, end, a, b):
    return (count(graph, start, a) * count(graph, a, b) * count(graph, b, end)
            + count(graph, start, b) * count(graph, b, a) * count(graph, a, end))


def walks(graph, start, end, a, b, limit=100000):
    """Every path from start to end with a and b on it; None if there are more than `limit` paths in all."""
    total = 0
    both = 0
    stack = [(start, (start,))]
    while stack:
        d, seen = stack.pop()
        if d == end:
            total += 1
            if total > limit:
                return None
            if a in seen and b in seen:
                both += 1
        for o in graph.get(d, []):
            if o in seen:
                sys.exit(f"a cycle through {o}")
            stack.append((o, seen + (o,)))
    return both


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day11/input"
    graph = part1.read(path)
    n = ordered(graph, "svr", "out", "dac", "fft")
    w = walks(graph, "svr", "out", "dac", "fft")
    if w is not None:
        assert w == n, (w, n)
    print(n)


if __name__ == "__main__":
    main()
