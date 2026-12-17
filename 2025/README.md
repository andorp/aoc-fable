# Advent of Code 2025 in FableScript

One folder per day, each with its tutorial (`dayXX/README.md`). How the repository works, and how to
run a solution: the [main README](../README.md). Commands run from the repository root. In this
folder "Day N" means 2025; a day of another year is named with its year. Every day is checked with the
released fable 0.48.0.

| Day | Tutorial | Ideas |
|---|---|---|
| 1 | [Secret Entrance](day01/README.md) | a type with exactly a hundred values (`Dial`) and proofs by computing every case; "only the remainder counts" as a law of doing any step n times (`iterPeriod`, `lib/iter.fab`), with no division; a theorem for every input in place of a run-time check; the puzzle's worked table as an indexed family; what a specification costs in the checker; algorithm: the remainder modulo 100 as the last two digits, and when simulating is fine. Part 2: the count travels with the state, so a full turn is "the same dial, one more" (`iterRounds`); one number as a `Nat` in the proof and an `Int` in the program (`writeInt`); examples too slow for the specification pinned through the theorem; the read-out proven for every answer; algorithm: counting the multiples of 100 that a move passes, and its traps at the ends |
| 2 | [Gift Shop](day02/README.md) | a sum over a range as an inductive relation that is never run, with a proof that it allows one number only (`oneSum`); "nothing is missed" from a gap lemma about two neighbours (`quiet`); the loop's invariant as erased fields of its state; hints for where to start, how far to go; overlapping ranges refused, with a proof that no ID is in two; algorithm: list the answers (734 halves) instead of testing 2.5 million candidates. Part 2: the rule as a parameter of the specification and its theorems (`lib/rangesum.fab`); an indexed list with one track for each number of copies, whose end settles all larger numbers; the smallest candidate as a hint; an ID with several readings added once because the specification walks over the IDs; algorithm: a k-way merge |
