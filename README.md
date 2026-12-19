# Advent of Code in FableScript

Solutions to [Advent of Code](https://adventofcode.com), year by year, written in **FableScript**: a
dependently typed language with JavaScript-like syntax that compiles to JavaScript.

## Why this repository exists

Each puzzle is solved as **certified programming**: the puzzle's rule is written down as a
specification, and the types make sure that the program meets it. If the code has a bug, it
doesn't compile, or it refuses to answer. It never prints a wrong number.

The solutions are written the way a senior developer well versed in type theory would write them:

- **specification first**: the puzzle's rule, written as literally as possible;
- **types that rule out wrong states**: finite types, `Nat` counts that can't go negative, vectors
  indexed by their length, typed paths whose steps must connect;
- **the cheapest guarantee that covers each property**: by construction, by letting the checker
  compute every case at compile time, by proof, or by a run-time certificate;
- **honest limits**: each day says what is proven, what is checked at run time, and what is only
  assumed.

So the repository is also a **tutorial**, in two ways:

- for **dependently typed programming**: how to turn a specification into types and proofs, one
  or two new ideas per day, each building on the days before;
- for **FableScript users**: the language, its standard library, its tools (`fable check`, `run`,
  `build --opt`, `query`), real error messages, and the pitfalls we hit, all on real programs.

It doubles as a **test bed for the compiler**, which is under active development. Every solution
is also run as plain and as optimized JavaScript, and the results are compared. Compiler problems
found along the way are reported upstream and kept here as regression tests.

## The years

Each year has its own page, with a table of its days and the ideas each one teaches.

| Year | Days | |
|---|---|---|
| [2024](2024/README.md) | 2 so far | in progress |
| [2025](2025/README.md) | 12 so far | in progress |
| [2026](2026/README.md) | 12 of 12 | the first year written here, and the one the library (`lib/`) grew from |

## Running a solution

You need the `fable` compiler (and `node` for the JavaScript builds). The solutions check with the
released fable 0.48.0 (except 2026's Days 4–6, see [its page](2026/README.md)). They import what the
release's standard library lacks from [`lib/`](lib/README.md), by relative path
(`"../../lib/prop.fab"`). The FableScript reference
(`HITCHHIKER-GUIDE.md`, `HANDBOOK.md`) is not part of this repository: the solutions expect a local
copy in `fablescript/`, which git ignores.

```
fable run 2026/day02/part1.fab 2026/day02/example   # the puzzle's example
fable run 2026/day02/part1.fab 2026/day02/input     # the real input (the default)
scripts/run.sh 2026 2 1                             # both JavaScript builds on the input, with timings
scripts/build-js.py 2026/day02                      # rebuild a day's JavaScript and its results table
scripts/build-js.py 2026                            # the same for a whole year
```

The puzzle inputs are not in the repository: they belong to Advent of Code, and everyone gets a different one.
Save yours as `YYYY/dayXX/input` (git ignores it). The answers in the tutorials and in `results.md` are for ours.

The reference implementations run the same way: `python3 2026/day08/reference/part2.py 2026/day08/input`.

Arguments after the input path go to the program (2026's Day 6 part 2 takes points and a light). One
starting with `-` needs `--` first:
`fable run 2026/day06/part2.fab -- 2026/day06/example -1,0 -2,2 0,0 7`.

## Layout

```
YYYY/README.md              the year's page: its days and their ideas
YYYY/dayXX/                 one day, with:
  part1.md, part2.md          the puzzle text
  example                     the puzzle's example
  input                       your puzzle input (not in git)
  cases/                      edge-case inputs: refusals, ties, empty input, more examples
  [cases/]X.args              extra arguments for case X, after the input path
  part1.fab, part2.fab        the solutions
  README.md                   the day's tutorial
  js/                         the generated JavaScript: partN.js (plain) and partN.opt.js (--opt)
  results.md                  every case under fable run and both JavaScript builds, compared
  reference/                  reference implementations in Python, outside FableScript
lib/                        our library for the release, shared by every year: the IsTrue kit, Nat laws, Nat-indexed lists,
                            binary and decimal numbers with proven meanings, membership proofs, counting,
                            linear Int reasoning, certified parsing (README)
recipes/solve-day.md        the order of work for solving a day
scripts/                    build-js.py (builds and compares), run.sh (runs both builds),
                            check-snippets.py (README code matches the .fab files)
CLAUDE.md                   project rules: file format, style, implementation strategy, pitfalls
```

## Note

The puzzle texts belong to Advent of Code. The solutions are written with Claude Code,
following `CLAUDE.md` and `recipes/solve-day.md`.
