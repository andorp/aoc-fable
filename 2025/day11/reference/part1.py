"""2025 Day 11, part 1 (reference): how many different paths lead from `you` to `out`.

Each line is a device and the devices its outputs lead to; data flows only along the outputs. A path is a
walk along the connections from `you` that ends at `out`. Two ways, as two oracles:

- `walks`: follow every path, one at a time, by depth-first search (no memo). O(number of paths x length):
  552 paths on our input, so it is instant here, and it is the literal reading of "every path".
- `counted`: the number of paths from each device, f(d) = [d is out] + sum of f(o) over its outputs,
  memoized, by a depth-first search with an explicit stack: O(devices + connections).

A cycle that `you` reaches is reported, and the run fails (if it also reaches `out`, the number is infinite);
so does an output listed twice on one line, whose two connections give the same devices in the same
order. Two lines for one device give it the outputs of both, as the specification (`Wire`) reads them. The
puzzle has none of these; the FableScript program refuses a cycle anywhere, a doubled output, and two lines of one
device with different outputs.

    python3 2025/day11/reference/part1.py 2025/day11/example    # 5
    python3 2025/day11/reference/part1.py 2025/day11/input      # 552
"""
import sys


def read(path):
    graph = {}
    for line in open(path).read().splitlines():
        if not line.strip():
            continue
        name, outs = line.split(":")
        name = name.strip()
        outs = outs.split()
        if len(set(outs)) != len(outs):
            sys.exit(f"an output listed twice on the line of {name}")
        # two lines for one device: its outputs are those of both (the same line twice adds nothing)
        known = graph.setdefault(name, [])
        known += [o for o in outs if o not in known]
    return graph


def walks(graph, start, end):
    """Every path, followed one at a time (a cycle on the stack is reported)."""
    count = 0
    stack = [(start, (start,))]
    while stack:
        d, seen = stack.pop()
        if d == end:
            count += 1
        for o in graph.get(d, []):
            if o in seen:
                # a cycle through o; it matters only if o can reach the end
                sys.exit(f"a cycle through {o}")
            stack.append((o, seen + (o,)))
    return count


def counted(graph, start, end):
    """f(d) = [d is end] + sum of f(o), memoized, with an explicit stack (a chain of 20,000 is deep)."""
    f = {}
    on_stack = set()
    stack = [(start, False)]
    while stack:
        d, done = stack.pop()
        if done:
            on_stack.discard(d)
            f[d] = (1 if d == end else 0) + sum(f[o] for o in graph.get(d, []))
            continue
        if d in f:
            continue
        on_stack.add(d)
        stack.append((d, True))
        for o in graph.get(d, []):
            if o in on_stack:
                sys.exit(f"a cycle through {o}")
            if o not in f:
                stack.append((o, False))
    return f[start]


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day11/input"
    graph = read(path)
    n = counted(graph, "you", "out")
    if n <= 100000:
        assert walks(graph, "you", "out") == n
    print(n)


if __name__ == "__main__":
    main()
