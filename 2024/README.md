# Advent of Code 2024 in FableScript

One folder per day, each with its tutorial (`dayXX/README.md`). How the repository works, and how to
run a solution: the [main README](../README.md). Commands run from the repository root. In this
folder "Day N" means 2024; a day of another year is named with its year. Every day is checked with the
released fable 0.48.0.

| Day | Tutorial | Ideas |
|---|---|---|
| 1 | [Historian Hysteria](day01/README.md) | "the list in ascending order" as a description, not an algorithm: in order (`inOrder`), with the same elements each as often, stated by counting under every test (`SameCounts`, a rearrangement with no equality on the elements); a theorem that only one list fits it (`sortedUnique`, for any partial order), which makes the total a function of the input and is the only check that notices a specification without the rearrangement; the library's merge sort proven after the fact, unchanged, for every list (`lib/sorted.fab`: the counts for every comparator, the order for a total one, a comparison split as a `Bool` variable); the two lists as long as each other by reading them as lines of two; a sum in a loop whose state carries the rest; the order held by a pin, since a descending sort gives the same total; algorithm: sort both lists and walk them in step, O(n log n), against taking out the smallest n times, O(n²) (6.6 s at 10,000 lines) |
