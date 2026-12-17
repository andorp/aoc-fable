# Advent of Code 2025 in FableScript

One folder per day, each with its tutorial (`dayXX/README.md`). How the repository works, and how to
run a solution: the [main README](../README.md). Commands run from the repository root. In this
folder "Day N" means 2025; a day of another year is named with its year. Every day is checked with the
released fable 0.48.0.

| Day | Tutorial | Ideas |
|---|---|---|
| 1 | [Secret Entrance](day01/README.md) | a type with exactly a hundred values (`Dial`) and proofs by computing every case; "only the remainder counts" as a law of doing any step n times (`iterPeriod`, `lib/iter.fab`), with no division; a theorem for every input in place of a run-time check; the puzzle's worked table as an indexed family; what a specification costs in the checker; algorithm: the remainder modulo 100 as the last two digits, and when simulating is fine. Part 2: the count travels with the state, so a full turn is "the same dial, one more" (`iterRounds`); one number as a `Nat` in the proof and an `Int` in the program (`writeInt`); examples too slow for the specification pinned through the theorem; the read-out proven for every answer; algorithm: counting the multiples of 100 that a move passes, and its traps at the ends |
