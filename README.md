# Advent of Code 2026 in FableScript

Solutions to [Advent of Code 2026](https://adventofcode.com/2026), written in **FableScript**: a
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

## The days

Start with each day's `README.md`, the tutorial. The `.fab` files are commented, and each one
opens with a "READING THE CHALLENGE" block that maps the puzzle's sentences to the code.

| Day | Tutorial | Ideas |
|---|---|---|
| 1 | [Dusty Shed](day01/README.md) | length-indexed vectors (`Vec<A>[n]`), total `head`/`tail`, certifying algorithms (`IsTrue`, `whenTrue`), a specification stated about the input rather than our own intermediate results, a ranking generic over the order |
| 2 | [Fulminating Farmland](day02/README.md) | proof by computation over a finite type, dependent pairs and erasure, a typed path `Trip[from]`, derived `Eq`/`Finite`, a bag that is well formed by construction, a run-time certificate for a greedy algorithm |
| 3 | [Foggy Forest](day03/README.md) | a square map by construction (a size field that a later field's type names), a certified count instead of a gate function, squares at any rotation by their sides, a pure balanced search tree for a fast specification |
| 4 | [Perilous Pier](day04/README.md) | "fewest" as a proposition (a Π type into `Prop`), proofs by case split over `IsTrue`, choosing the representation the proof needs (a `Nat` counter, not `%`), a list of certified results indexed by the input; part 2: a witness per shorter length, and a proof that the printer is periodic, by induction without arithmetic |
| 5 | [Rhythmic Factory](day05/README.md) | a set certified as sound (a witness per element), complete (a Π type over every press sequence) and distinct, completeness from a local closure test with a budget, proven by induction, BFS by levels with a hash set; totality by representation (octal digits as a type, Horner's rule), proven exact; part 2: closure without a budget, looked up in a pure bit trie proven sound (an index needs soundness, not correctness), distinctness from a strictly ascending list, proven |
| 6 | [Obscured Airfield](day06/README.md) | a witness for a hidden structure (the grid is certified, the answer read off it), a square layout of odd side by construction (`Side(k) = S(double(k))`, a structural middle), "exactly" as two inclusions served by one sound index, distinctness by an injective lookup (no sort, no soundness needed), a compile-time counterexample showing why the specification needs it; unfolding a grid from a corner in O(V + E); part 2: a "for all" over every placement (8 turns × every shift) from a test of 8, the shift forced by linear arithmetic (`eqSound`, `cong`), the turns covered by computation over a derived `Finite`, two trusted one-line moves whose eight compositions the compiler checks are different |
| 7 | [Lava Flows](day07/README.md) | a specification that is an inductive relation (`prop Located(ins)[n, p]`, one constructor per kind of sentence, a value is a derivation), membership as a proof (`Elem`, no equality test), uniqueness by induction over derivations against a closed model of the relevant names (any lookup will do), binary naturals with a sound equality and add/sub/half proven exact by linear arithmetic, hypotheses as goal lambdas (release 0.48.0); propagation with a worklist (Kahn-style, O(n)), derivations built in placing order (a loop, not a recursion). Part 2: a specification over all models (every world that fits puts X at v), proven from a certificate of linear dependence (integer weights whose sum cancels all but X), proof by linear combination on the checker's linear normal form, multiplication as a parameter with laws, two worlds instead of a computed constant, an unprovable step (integer cancellation) as a hypothesis in the answer's type; sparse Gauss-Jordan over BigInt rationals with an occurrence index, the transposed system for the weights, a parity repair for a natural world |
| 8 | [Word Pass](day08/README.md) | a specification written as list code (`takeNat`, `dropNat`, `reverse`, `appendList`) and never run, one `nth` lemma per list operation over `Nat` positions, a certificate that is a chain of back-pointers checked locally and proven to imply the specification, "the" letter as a Π type over every step count (prefix stability), an indexed word built in a tail loop with no cast; tracing a position back to its source without building the string (triangular numbers, Newton's integer square root, O(log log P) hops), a check-time function rewritten to read each argument once; part 2 (start + 10¹⁴): binary naturals with `inc`/`add`/`mul` proven against `Nat`, the length's closed form proven from the step-by-step definition (every block full, as an addition with a slack), a witness t with 2t = m(m + 1) instead of a division, the start's decimal numeral as a specification, a word whose links each carry their own proof (no proof chain through the loop, which the checker would evaluate exponentially), plain code with fuel so compile-time examples can run it |
| 9 | [Peaceful Parlor](day09/README.md) | "deduce as many as you can" as an inductive proposition about sides (`prop Side(b)[r, c, d, v]`, one constructor per kind of reasoning), sound by construction (a side is stored only with its deduction) and complete by rule induction from a local closure test, a grid that knows where it is (`Cell(b, r, c)`, `Line(b, r)[c]`, `Grid(b)[r]`: neighbours line up by type, no position compared), built from the board with first-order invariants (`dropNat`) instead of function-typed ones, list lemmas that hold past the end (`allAt`, `pairsAt`, `zipAt`), the read-out tied to the table by computation (`shapeBy`, 16 cases); repeated sweeps on a typed grid instead of a worklist (30 rounds on the input), the "changed" flag returned with the swept grid instead of a count after each sweep (a second walk over the linked grid cost as much as the sweep), and the proofs cost nothing at run time. Part 2 (one closed loop through every trace): the repair typed by a type computed from each tile (`Choice(t)`: a shape only where a tile is damaged), "closed" and "connected" as Π types with an inductive path `Reach`, an untrusted array solver (propagation over edges with path-end tracking against early loops, O(tiles)) certified by a spanning path with binary distances, checked locally and turned into `Reach` by induction on the distance, a whole certified answer built at compile time, and the grid test made generic in `lib/grid.fab` for both parts; uniqueness is not proven |
| 10 | [Icy Expanse](day10/README.md) | "the fewest instructions" as a Π type over every plan, certified from both sides: a witness plan that the check runs (upper bound) and a potential, heights on the map with shelters at 0 and no step down by more than one, that bounds every plan from below (proven by induction on the plan, one lemma per instruction, all `Nat` order), the specification split into helpers with a parameter per choice so the proof can split on them, an untrusted hint grid laid over the input with a lemma that gives the input back (`labelGrid`, `labelAt`), a tight witness proven to waste no instruction (`tight`: valid under the strict reading of the rules too); multi-source BFS from the shelters with heights built as `S(parent's)` (shared, O(tiles)) and each robot walked down them, independent robots instead of a search over configurations (17¹² in one region), a refusal where robots compete for corridors (the bound is for robots that pass through each other). Part 2 (broadcast: every robot follows every instruction): a shortest word for a product of mazes, certified by a witness and a potential over joint positions, the largest of the highest robot's height, the letters (per-direction counts of the way home, tested tile by tile) and a stored table whose entries are tested by running the specification's own step on them, one induction for all three; a search tree a type can read (`lib/tab.fab`), routed by an untrusted `Int` code and proven only to be sound on a hit, binary values with a proven comparison (`binLeq`), a function parameter in an erased argument written as an implicit; A* over joint positions (the brute-force BFS visits 2.7 · 10⁸ states), the heuristic equal to the formula part of the potential so the table is exactly the settled states below the answer, a radix sort of the table by code, a search budget |
| 11 | [Sprawling Warehouse](day11/README.md) | certified parsing by printing back (`Read<A>(render, text)`, `lib/reading.fab`): the printer is the grammar, the parser an untrusted guess that can't fail and needn't be right, a misread line is a refusal; a specification fast enough to be the program (an interpreter, with no certificate about the number); the trusted rules pinned at compile time on the puzzle's worked sentences, because the input never compares equal numbers and can't tell `<` from `<=`; a pin must vary every argument; simulation in one tail-recursive pass. Part 2: counting every input that gives an output, over all the integers; a specification that can't be run (a list of 2 · 10¹⁴ elements, proven to have every solution, only solutions, none twice) and a theorem that the fast count is its length; order laws of `Int` as a hypothesis, the assumed functions themselves tested at compile time; pushing a step function (a sparse difference array, `lib/steps.fab`) forwards instead of intervals backwards: 123 jumps against 73,792 intervals |
| 12 | [Unfathomable Workshop](day12/README.md) | a specification of a map 6 · 10¹² tiles wide, written literally and never evaluated (`paste`, its size in its type, `lib/paste.fab`), "a shortest path of this length" as an inductive walk and a Π type over every other walk; induction on the number of expansions with a claim stronger than the question (every walk between two border places ends where it began or joins two middle doors, no shorter than their link), associativity of pasting to look at the same map from outside, a walk cut into pieces at the room borders by an inductive family, the induction hypothesis passed as a function (check time 55 s to 14 s), walks read backwards to save a search, parsing certified by printing back; shortest paths compressed to the doors of each room, one level at a time (289 graphs of 1,444 nodes), distances certified by a local test in which the triangle inequality, tested once per room, replaces the comparisons, a sum tested bit by bit without building it, and a random sweep that found a certificate too strict for loops |

Day 12 is the last day and has no part 2: its `part2.md` only ends the story, so there is no `part2.fab`.

## Running a solution

You need the `fable` compiler (and `node` for the JavaScript builds). Days 1–3 and 7 on check
with the released fable 0.48.0; from Day 7 on they import the pieces the release's standard
library lacks from [`lib/`](lib/README.md), by relative path (`"../lib/prop.fab"`). Days 4–6 were written against the FableScript development checkout,
and need library parts and checker features released after 0.48.0. The FableScript reference
(`HITCHHIKER-GUIDE.md`, `HANDBOOK.md`) is not part of this repository: the solutions expect a local
copy in `fablescript/`, which git ignores.

```
fable run day02/part1.fab day02/example     # the puzzle's example
fable run day02/part1.fab day02/input       # the real input (the default)
scripts/run.sh 2 1                          # both JavaScript builds on the input, with timings
scripts/build-js.py                         # rebuild all JavaScript and the results tables
```

The reference implementations run the same way: `python3 day08/reference/part2.py day08/input`.

Arguments after the input path go to the program (Day 6 part 2 takes points and a light). One
starting with `-` needs `--` first: `fable run day06/part2.fab -- day06/example -1,0 -2,2 0,0 7`.

## Layout

```
dayXX/part1.md, part2.md    the puzzle text
dayXX/input, example        the puzzle input and the puzzle's example
dayXX/cases/                edge-case inputs: refusals, ties, empty input, more examples
dayXX/[cases/]X.args        extra arguments for case X, after the input path (Days 6, 11, 12)
dayXX/part1.fab, part2.fab  the solutions
dayXX/README.md             the day's tutorial
dayXX/js/                   the generated JavaScript: partN.js (plain) and partN.opt.js (--opt)
dayXX/results.md            every case under fable run and both JavaScript builds, compared
dayXX/reference/            reference implementations in Python, outside FableScript (from Day 8)
lib/                        our library for the release: the IsTrue kit, Nat laws, Nat-indexed lists,
                            binary and decimal numbers with proven meanings, membership proofs,
                            linear Int reasoning, certified parsing (README)
recipes/solve-day.md        the order of work for solving a day
scripts/                    build-js.py (builds and compares), run.sh (runs both builds),
                            check-snippets.py (README code matches the .fab files)
CLAUDE.md                   project rules: file format, style, implementation strategy, pitfalls
```

## Note

The puzzle texts and inputs belong to Advent of Code. The solutions are written with Claude Code,
following `CLAUDE.md` and `recipes/solve-day.md`.
