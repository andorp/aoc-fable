"""2025 Day 10, part 1 (reference): the fewest button presses that configure every machine's lights.

Pressing a button twice changes nothing (each light it lists toggles twice), and the order of the presses
doesn't matter, so the fewest presses of one machine are the smallest set of buttons whose toggles,
combined by XOR, give the diagram. With at most 13 buttons a machine has at most 8,192 sets: try them all,
lights and buttons as bit masks. O(sum of 2^buttons) = 116,140 sets on the input, well under a second.

This is deliberately another algorithm than the FableScript program's (a breadth-first search over the
2^lights states of the lights, from the diagram), and it uses the parity argument the program never needs.
A machine whose diagram no set of buttons makes has no answer: reported, and the run fails.

    python3 2025/day10/reference/part1.py 2025/day10/example    # 7
    python3 2025/day10/reference/part1.py 2025/day10/input
"""
import re
import sys


def machines(text):
    for line in text.splitlines():
        if not line.strip():
            continue
        diagram = re.search(r"\[([.#]*)\]", line).group(1)
        goal = sum(1 << i for i, c in enumerate(diagram) if c == "#")
        buttons = [sum(1 << int(i) for i in b.split(",")) for b in re.findall(r"\(([0-9,]*)\)", line)]
        yield goal, buttons


def fewest(goal, buttons):
    best = None
    for subset in range(1 << len(buttons)):
        lights = 0
        for j, b in enumerate(buttons):
            if subset >> j & 1:
                lights ^= b
        if lights == goal:
            size = bin(subset).count("1")
            best = size if best is None else min(best, size)
    return best


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2025/day10/input"
    total = 0
    for k, (goal, buttons) in enumerate(machines(open(path).read())):
        f = fewest(goal, buttons)
        if f is None:
            sys.exit(f"machine {k + 1}: no presses configure its lights")
        total += f
    print(total)


if __name__ == "__main__":
    main()
