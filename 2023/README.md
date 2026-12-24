# Advent of Code 2023 in FableScript

One folder per day, each with its tutorial (`dayXX/README.md`). How the repository works, and how to
run a solution: the [main README](../README.md). Commands run from the repository root. In this
folder "Day N" means 2023; a day of another year is named with its year. Every day is checked with the
released fable 0.48.1.

| Day | Tutorial | Ideas |
|---|---|---|
| 1 | [Trebuchet?!](day01/README.md) | "the first digit" and "the last digit" as descriptions with a witness, a cut of the line with no digit on one side (new in `lib/outermost.fab`), and a theorem that one digit fits each, which is the only check that notices a "last" that means "any"; a sum over a relation, where a line may have no value (new in `lib/relsum.fab`); a refusal only with the proof that there is no sum, and the printed text proven for every document; an arm that can't happen answered with a true proof instead of a contradiction; a mistake that the input can't show (it has no 0) held by an example; algorithm: one search that stops at its first hit, from the front and on the reversed line, O(n). Part 2: what a digit is as a parameter of the specification, the program and all theorems; the places of a line, each the line from there on, as the elements, so that digits may share letters (`twone` is 21, which no example shows) (new in `lib/spelled.fab`); a table of spellings proven to be read completely and in one way, from a test of the table alone: no spelling begins another |
