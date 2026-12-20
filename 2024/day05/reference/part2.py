"""2024 Day 5, part 2: the sum of the middle pages of the updates that are NOT in the right order, after putting them in it.

Literal reading: an update is in the right order when it obeys every rule (part 1's test, every pair). "Use the page
ordering rules to put the page numbers in the right order": the rules between the update's pages, closed under
transitivity (Floyd-Warshall over its distinct values, O(n^3) per update for n pages). A rule X|X with X printed twice,
or a cycle, leaves no right order: refused. Otherwise the order of two values is forced exactly when one reaches the
other, and the right order is one order only when every two values are forced: then each value's place is the number
of values that reach it, and copies of a value stand together. If two values are not forced either way, two right
orders differ by swapping them, and it is refused. The middle page may still be the same in every right order (a page v
can stand at place k exactly when the pages below it number at most k and those above it at most len - 1 - k): that
refusal says so, since the puzzle's sum would exist but the program, which certifies one order, refuses it too. The
answer is printed only when every right order of every wrong update is the same list of values.

This shares no algorithm with the FableScript program (Kahn's order steering a merge sort, then the result tested),
and finishes with the brute-force checks: the fixed list obeys every rule and has the update's pages.

    python3 2024/day05/reference/part2.py 2024/day05/example   # 123
    python3 2024/day05/reference/part2.py 2024/day05/input     # 6004
"""
import sys

sys.path.insert(0, __file__.rsplit("/", 1)[0])
from part1 import read, in_order  # noqa: E402


def fix(rules, pages):
    vals = sorted(set(pages))
    idx = {v: i for i, v in enumerate(vals)}
    n = len(vals)
    reach = [[False] * n for _ in range(n)]
    for x, y in rules:
        if x in idx and y in idx:
            if x == y:
                if pages.count(x) > 1:
                    sys.exit("refused: the rules leave no right order (%d|%d with %d printed twice)" % (x, x, x))
            else:
                reach[idx[x]][idx[y]] = True
    for k in range(n):
        for i in range(n):
            if reach[i][k]:
                for j in range(n):
                    if reach[k][j]:
                        reach[i][j] = True
    if any(reach[i][i] for i in range(n)):
        sys.exit("refused: the rules leave no right order (a cycle)")
    if any(not reach[i][j] and not reach[j][i] for i in range(n) for j in range(i + 1, n)):
        # a page v can stand at place k of some right order exactly when the pages below it fit before k and the
        # pages above it after k: below(v) <= k <= len - 1 - above(v)
        count = {v: pages.count(v) for v in vals}
        k = len(pages) // 2
        mids = [v for v in vals
                if sum(count[w] for w in vals if reach[idx[w]][idx[v]]) <= k
                and k <= len(pages) - 1 - sum(count[w] for w in vals if reach[idx[v]][idx[w]])]
        if len(mids) == 1:
            sys.exit("refused: several right orders, all with the middle page %d (one order is what the program certifies)" % mids[0])
        sys.exit("refused: the rules don't decide the order of two pages, so it is not one order")
    place = {v: sum(reach[j][idx[v]] for j in range(n)) for v in vals}
    return sorted(pages, key=lambda v: place[v])


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "2024/day05/input"
    rules, updates = read(path)
    if any(len(u) % 2 == 0 for u in updates):
        sys.exit("refused: an update of even length has no middle page")
    total = 0
    for u in updates:
        if not in_order(rules, u):
            f = fix(rules, u)
            assert in_order(rules, f) and sorted(f) == sorted(u)
            total += f[len(f) // 2]
    print(total)


if __name__ == "__main__":
    main()
