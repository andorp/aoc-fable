#!/usr/bin/env python3
"""2023 Day 4, part 2: how many scratchcards there are when every card wins copies of the cards below it.

One pass from the top: how many there are of each card is known when it is reached, and each of them wins one copy of each of the next n cards, n being the number of
its matches. O(cards * matches). Copies past the end of the table are not won (the puzzle says that this never happens). `by_hand` processes the scratchcards one at a time, as
the puzzle tells it; the sweep compares the two on small piles.

    python3 2023/day04/reference/part2.py 2023/day04/example    # 30
    python3 2023/day04/reference/part2.py 2023/day04/input      # 5095824
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import lines_of, parse  # noqa: E402


def matches(card):
    return len(set(card[1]) & set(card[2]))


def instances(wins):
    """how many there are of each card in the end"""
    have = [1] * len(wins)
    for i, n in enumerate(wins):
        for j in range(i + 1, min(i + 1 + n, len(wins))):
            have[j] += have[i]
    return have


def by_hand(wins, limit=10**6):
    """a stack of scratchcards; None if there are too many"""
    stack, seen = list(range(len(wins))), 0
    while stack:
        i = stack.pop()
        seen += 1
        if seen > limit:
            return None
        stack += [j for j in range(i + 1, i + 1 + wins[i]) if j < len(wins)]
    return seen


def answer(text):
    cards = []
    for at, line in enumerate(lines_of(text), 1):
        card = parse(line)
        if card is None:
            return 'refused: line %d is not a card: "%s"' % (at, line)
        cards.append(card)
    return str(sum(instances([matches(c) for c in cards])))


if __name__ == "__main__":
    with open(sys.argv[1] if len(sys.argv) > 1 else "2023/day04/input", newline="") as f:
        print(answer(f.read()))
