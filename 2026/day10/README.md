# Day 10: Icy Expanse. A lower bound over every plan, from heights on the map

**Puzzle.** Each region is a map of paths `.`, crystals `#`, robots `@` (standing on paths) and
shelters `S`. One instruction moves one robot one tile up, down, left or right, onto a path or
a shelter, never onto a crystal and never onto another robot. For each region, find the
fewest instructions that put every robot in its own shelter, then multiply over the regions.
The example's three regions need 28, 36 and 48: **48384**.

Our input has 5 regions, from 9 × 33 to 49 × 97, with 26 robots. Every robot sits in a maze
of its own: a connected set of open tiles with exactly one robot and one shelter, and no
cycles (`reference/part1.py --verbose` prints it). The Python reference
([`reference/part1.py`](reference/part1.py)) searches the robots' *configurations*
breadth-first inside each connected component and adds up the components. It gives
52 · 108 · 84 · 128 · 752 = **45408190464**.

**Plan.**

1. Write the rules literally: a step function for one instruction, a run over a plan, and the
   goal ("every robot on a shelter, no two on one"). "The fewest" is a statement about *every*
   plan, so it is a Π type into `Prop`, as on [Day 4](../day04/README.md).
2. Certify an answer from both sides. The **upper bound** is a witness: a plan that reaches
   the goal, which the run-time check simply runs. The **lower bound** is a **potential**: a
   height on every tile, with shelters at 0 and no step going down by more than one. One
   instruction then lowers the robots' total height by at most one, so *every* plan needs at
   least the total height at the start. The test of the heights is local (every tile, every
   side); the bound over all plans is a theorem, proven once.
3. Find both with a breadth-first search from the shelters: the heights are the distances, and
   the plan walks each robot down them.

Today's ideas:

- **A potential function as a certificate of optimality.** "No plan is shorter" ranges over
  infinitely many plans. A labelling of the map that passes a local test proves it by
  induction on the plan, with one lemma per instruction. This is linear-programming duality
  in its simplest form, and it is how shortest paths are certified in general (a feasible
  potential): cheap to check, and independent of how it was found.
- **A tight certificate proves more.** When the plan meets the bound exactly, each instruction
  must lower the robots' total height by one, so none of them can be refused. That is proven
  (`tight`), not tested, and it makes the answer valid under both readings of the rules.
- **Labels laid over the input.** The test needs a tile and a height at each place; the
  specification reads only the tiles. A total function lays the heights over the input
  (`labelGrid`), and one lemma (`labelAt`) proves that the labelled map *is* the input once
  the labels are dropped. The heights are an untrusted hint, and nothing about them can change
  what is certified.

On the FableScript side: the potential argument is a chain of `Nat` inequalities, so the day
adds four order lemmas over `natAdd` to `lib/natprops.fab`, a "replace one element" with its
sum lemma to `lib/list.fab`, and the labelling to `lib/grid.fab`. The code is in
[`part1.fab`](part1.fab). Hitchhiker sections: §7 (conversion), §9 (`Prop`, `IsTrue`), §23
(erasure), §24 (totality), §25 (loops, `for (x of xs)`). Like Days 7–9 it is checked with the
released fable 0.48.0 and imports what the release lacks from [`lib/`](../../lib/README.md).

## 1. Reading the puzzle as a specification

| The puzzle says | The code |
|---|---|
| "paths (.), crystals (#), robots (@), and shelters (S)", "each robot starts on a path tile" | `data Tile { Crystal \| Path \| Start \| Shelter }`: a robot's starting tile is a path we remember as `Start` |
| "Robots are shown in their starting position" | `robots(m)`: robot i stands at the i-th `@` in reading order |
| "send any single robot an instruction to move up, down, left, or right" | `data Ins { MkIns(robot : Nat, dir : Dir) }` |
| "Robots may only occupy paths or shelters", "Two robots may not simultaneously occupy the same path or shelter" | `step`: the robot moves only onto an open, free tile |
| "move every robot in that region into its own shelter" | `solved`: all on shelters, all on different tiles |
| "the fewest instructions required" | `Fewest(m, n)`: every plan that reaches the goal has at least n instructions |
| "multiply these values together" | `product`, the read-out |

**What the puzzle leaves open.** It doesn't say what happens to an instruction that would
move a robot onto a crystal or another robot. There are two readings:

- **Generous:** the robot stays, and the instruction still counts. This is what `step` does.
- **Strict:** such an instruction is not allowed. Then a plan is one whose every instruction
  is `allowed` when it comes (`allAllowed`).

The certified answer covers both. `Fewest` ranges over every list of instructions, refused
ones included, so it bounds the strict plans too: they are among them. And the answer's plan
is proven to be valid under the strict reading as well (`strictOf`, section 6).

## 2. Sizing it up: search the robots, not the configurations

The literal search is over configurations, the positions of all robots at once. One region of
our input has 12 robots in 17 open tiles each: 17¹² ≈ 6 · 10¹⁴ configurations. In general,
moving many agents through shared corridors with the fewest moves is a hard problem
(multi-agent path finding is NP-hard).

The input avoids that: each robot is alone in its maze. Then the robots never meet, and the
region's minimum is the sum of each robot's distance to its shelter. That takes one
breadth-first search per region, O(tiles): 4,753 tiles in the largest region.

The reference uses this structure, but literally: it splits the region into connected
components and runs the configuration search inside each one. A component with one robot has
as many configurations as tiles. That is cheap, and it shares nothing with the FableScript
solution.

**What the certificate costs.** It must not need the configuration search either. It has three
parts:

- **The plan.** Run every instruction (752 in the largest region), each one O(rows + columns)
  for the tile lookup plus O(robots) for the occupancy test.
- **The heights.** For every tile and every side, a `natLeq` between two heights, O(height):
  at most 500 in our input: at most about 2 million steps over all the input's edges.
- **The length.** Compare the plan's length with the robots' total height.

All of this is linear in the map, up to the heights. It is cheaper than solving because it
never searches: it checks a given plan and given heights.

## 3. The specification

```fable
data Tile { Crystal | Path | Start | Shelter }
```

```fable
function robots(m : List<List<Tile>>) -> List<Pos> = where<Tile>(isStart, m)
```

A region is just its grid of tiles, `List<List<Tile>>`. `where` (new in
[`lib/grid.fab`](../../lib/grid.fab)) lists the positions that pass a test, row by row. The
robots' positions are a list, robot i's at position i, so a robot's number is defined by the
input and not by our program.

One instruction:

```fable
function step(m : List<List<Tile>>, st : List<Pos>, ins : Ins) -> List<Pos> = switch ins {
  MkIns(i, d) => stepFrom(m, st, i, d, nth<Pos>(st, i));
}

function stepFrom(m : List<List<Tile>>, st : List<Pos>, i : Nat, d : Dir, o : Option<Pos>) -> List<Pos> = switch o {
  None => st;
  Some(p) => switch p { MkPos(r, c) => stepTo(m, st, i, nb(r, c, d)); };
}

function stepTo(m : List<List<Tile>>, st : List<Pos>, i : Nat, o : Option<Pos>) -> List<Pos> = switch o {
  None => st;
  Some(q) => moveIf(open(atPos<Tile>(m, q)), occupied(st, q), st, i, q);
}

function moveIf(free : Bool, taken : Bool, st : List<Pos>, i : Nat, q : Pos) -> List<Pos> =
  free ? (taken ? st : setNth<Pos>(st, i, q)) : st
```

It could be one function with nested `switch`es and ternaries. It is four, because a proof can
split only on a *variable*. The robot's position `nth(st, i)`, the next position
`nb(r, c, d)` and the two tests `open(…)` and `occupied(…)` each become a parameter (`o`,
`free`, `taken`), and the lemmas in section 5 split on them with `switch o` and `if (free)`.
This is the "computed `Option` as a variable" trick of [Day 8](../day08/README.md), applied
to the specification itself. `nb` (from `lib/grid.fab`, Day 9) is `None` above the top row and
left of the left column; below and to the right it may give a position off the map, where
`atPos` is `None` and `open(None)` is `false`. `setNth` (new in
[`lib/list.fab`](../../lib/list.fab)) replaces the robot's position.

The goal, and the claim:

```fable
function solved(m : List<List<Tile>>, st : List<Pos>) -> Bool = both(allSheltered(m, st), distinct(st))
```

```fable
function reaches(m : List<List<Tile>>, plan : List<Ins>) -> Bool = solved(m, run(m, robots(m), plan))
```

```fable
function Fewest(m : List<List<Tile>>, n : Nat) -> Prop =
  (plan : List<Ins>) -> (h : IsTrue(reaches(m, plan))) -> IsTrue(natLeq(n, lengthNat<Ins>(plan)))
```

```fable
data Answer(m : List<List<Tile>>) {
  MkAnswer(plan : List<Ins>, erased reached : IsTrue(reaches(m, plan)), erased fewest : Fewest(m, lengthNat<Ins>(plan)),
           erased strict : IsTrue(allAllowed(m, robots(m), plan)))
}
```

`distinct` is part of the goal because the puzzle says "its own shelter". `step` never moves
a robot onto another, so it would hold anyway. The goal tests it instead of leaving it to that
argument, which is not proven. An `Answer(m)`
carries its plan and three erased proofs: the plan reaches the goal, no plan is shorter, and
none of its instructions is refused (section 1). `allowed` is split into helpers the same way
as `step` (`allowedFrom`, `allowedTo`), so that a proof can follow both in step. The
number is a read-out, `lengthNat(plan)`, so the proven claim is about the very number we print.

## 4. Heights, laid over the map

The certificate's second part is a height on every tile. The plain code produces it as a grid
of `Nat`s, `h : List<List<Nat>>`, the same shape as the map. To test "a shelter has height 0"
and "a step onto an open tile goes down by at most one", the test needs both the tile and the
height at each place. `lib/grid.fab`'s `gridOk` (Day 9) walks one grid. So we lay the heights
over the tiles:

```fable
data Labelled<A, B> { MkLabelled(item : A, label : Option<B>) }
```

```fable
function labelGrid<A, B>(g : List<List<A>>, h : List<List<B>>) -> List<List<Labelled<A, B>>> = switch g {
```

The shape comes from the map: a missing height is `None`, and an extra one is ignored. Then
one lemma says that dropping the labels gives back the input:

```fable
erased function labelAt<A, B>(g : List<List<A>>, h : List<List<B>>, r : Nat, c : Nat) -> Id<Option<A>>[itemOf<A, B>(nth2<Labelled<A, B>>(labelGrid<A, B>(g, h), r, c)), nth2<A>(g, r, c)] = switch g {
```

This is Day 1's lesson ("state the check about the input"), seen from the other side. The
test runs over `labelGrid(m, h)`, a grid we built, but `labelAt` ties every tile it sees to
the tile that `step` reads from `m`. A bug in the search can give wrong heights, and then the
test fails. It can't change the map that the certificate talks about.

The test itself:

```fable
function lowShelter(x : Option<Labelled<Tile, Nat>>) -> Bool = implies(sheltered(itemOf<Tile, Nat>(x)), natIsZero(height(x)))

function gentle(x : Option<Labelled<Tile, Nat>>, dx : Dir, y : Option<Labelled<Tile, Nat>>, dy : Dir) -> Bool =
  implies(open(itemOf<Tile, Nat>(y)), natLeq(height(x), S(height(y))))

function heightsOk(m : List<List<Tile>>, h : List<List<Nat>>) -> Bool = gridOk<Labelled<Tile, Nat>>(lowShelter, gentle, labelGrid<Tile, Nat>(m, h))
```

`gentle` is one-sided, as `gridOk` wants: "from x, across side dx, to y". `gridOk` runs it in
both directions across every edge, so between two open tiles the heights differ by at most
one, either way.

Two choices make the proof short:

- **The condition is only on the target.** The test holds from *every* tile, crystals
  included. We give crystals height 0, which passes, since 0 ≤ anything + 1. The proof
  therefore never needs to know that a robot stands on an open tile. That would be an
  invariant of `run`, with a lemma of its own.
- **Heights are `Nat`, not `Int`.** The release has no order lemmas for `Int` (see the
  library's notes), and `natLeq` is structural. Every fact below is an induction on numbers
  or lists.

## 5. The proof: one instruction, then any plan

The robots' total height is a sum over their positions:

```fable
function total(lm : List<List<Labelled<Tile, Nat>>>, st : List<Pos>) -> Nat = sumNat<Pos>(heightIn(lm), st)
```

**One instruction lowers it by at most one.** If the robot doesn't move, the total stays, and
n ≤ n + 1 (`leqSucc`). If it moves from p to q, then `gentle` across that side gives
height(p) ≤ height(q) + 1, and replacing one term of a sum by one at most one smaller lowers
the sum by at most one. That second step is a general list lemma, now in `lib/list.fab`:

```fable
erased function sumSet<A>(f : (A) -> Nat, xs : List<A>, i : Nat, p : A, q : A, e : Id<Option<A>>[nth<A>(xs, i), Some(p)],
    h : Id<Bool>[natLeq(f(p), S(f(q))), true]) -> Id<Bool>[natLeq(sumNat<A>(f, xs), S(sumNat<A>(f, setNth<A>(xs, i, q)))), true] = switch xs {
  Nil => impossible "nth(Nil, i) is None, not Some(p)";
  Cons(y, rest) => switch i {
    Z => switch e { Refl => leqPlusR(f(p), S(f(q)), sumNat<A>(f, rest), h); };
    S(j) => trans(cong((z : Nat) => natLeq(natAdd(f(y), sumNat<A>(f, rest)), z), sym(plusSucc(f(y), sumNat<A>(f, setNth<A>(rest, j, q))))),
                  leqPlusL(f(y), sumNat<A>(f, rest), S(sumNat<A>(f, setNth<A>(rest, j, q))), sumSet(f, rest, j, p, q, e, h)));
  };
}
```

At the replaced element, adding the rest of the sum on the right keeps the order (`leqPlusR`).
Further down, adding the head on the left keeps it (`leqPlusL`), and `plusSucc` moves the
`+ 1` outward. `natAdd` recurses on its left argument, so `leqPlusL` is pure computation, one
`S` per step. `leqPlusR` needs an induction on both numbers, and in its `Z` case
`leqPlusSelf` (b ≤ a + b). All four are new in `lib/natprops.fab` (section N8), in the
`Id<Bool>[…, true]` form of the module's other order lemmas.

The day's lemma that uses it, with the split on each choice of `step`:

```fable
erased function moveLeq(f : (Pos) -> Nat, free : Bool, taken : Bool, st : List<Pos>, i : Nat, p : Pos, q : Pos,
    e : Id<Option<Pos>>[nth<Pos>(st, i), Some(p)], hk : IsTrue(implies(free, natLeq(f(p), S(f(q))))))
    -> Id<Bool>[natLeq(sumNat<Pos>(f, st), S(sumNat<Pos>(f, moveIf(free, taken, st, i, q)))), true] {
  if (free) {
    if (taken) { return leqSucc(sumNat<Pos>(f, st)); }
    return sumSet<Pos>(f, st, i, p, q, e, isTrueId(natLeq(f(p), S(f(q))), hk));
  }
  return leqSucc(sumNat<Pos>(f, st));
}
```

`if (free)` refines both the goal (`moveIf(true, …)`) and the hypothesis `hk`. In the `true`
branch `implies(true, x)` is `x`, so `hk` is the inequality itself. The caller, `towardLeq`,
builds `hk` from two `transport`s. One turns the `gentle` fact that `facingOf` gives at
`nbAt(lm, nb(r, c, d))` into one at the variable `o`, along the equation
`Id[nb(r, c, d), o]`. The other uses `labelAt` to turn "open in the labelled grid" into
"open in `m`", which is what `step` tested. The occupancy test plays no part: `taken`
only chooses between two cases that both hold. Section "Try breaking it" shows what that
means.

**A plan of k instructions lowers it by at most k.** An induction on the plan, with one
`natLeqTrans` per instruction:

```fable
erased function bound(m : List<List<Tile>>, h : List<List<Nat>>, ok : IsTrue(heightsOk(m, h)), st : List<Pos>, plan : List<Ins>)
    -> Id<Bool>[natLeq(total(labelGrid<Tile, Nat>(m, h), st), natAdd(lengthNat<Ins>(plan), total(labelGrid<Tile, Nat>(m, h), run(m, st, plan)))), true] = switch plan {
  Nil => natLeqRefl(total(labelGrid<Tile, Nat>(m, h), st));
  Cons(ins, rest) => natLeqTrans(total(labelGrid<Tile, Nat>(m, h), st), S(total(labelGrid<Tile, Nat>(m, h), step(m, st, ins))),
    S(natAdd(lengthNat<Ins>(rest), total(labelGrid<Tile, Nat>(m, h), run(m, step(m, st, ins), rest)))),
    oneStep(m, h, ok, st, ins), bound(m, h, ok, step(m, st, ins), rest));
}
```

The statement is shaped for the induction. `natAdd(lengthNat(plan), …)` with the length on
the *left* means that a plan one instruction longer is `S(natAdd(…))` by computation, and
`natLeq(S(a), S(b))` is `natLeq(a, b)`. So the recursive call's result is the second premise
of `natLeqTrans` as it stands, with no arithmetic lemma.

**At the goal the total is 0** (`goalZero`): every robot is on a shelter, and `cellOf` gives
`lowShelter` there. And the theorem:

```fable
erased function fewestOf(m : List<List<Tile>>, h : List<List<Nat>>, ok : IsTrue(heightsOk(m, h)), n : Nat,
    le : IsTrue(natLeq(n, total(labelGrid<Tile, Nat>(m, h), robots(m))))) -> Fewest(m, n) =
```

For any plan that reaches the goal: n ≤ total at the start ≤ length + total at the end =
length + 0 = length (`plusZero`). The proof returns a lambda, `(plan) => (hr) => …`, because
`Fewest` is a Π type.

## 6. The certificate

```fable
function certify(m : List<List<Tile>>, h : List<List<Nat>>, plan : List<Ins>) -> Option<Answer(m)> =
  whenTrue(heightsOk(m, h), (ok) =>
    whenTrue(reaches(m, plan), (rd) =>
      whenTrue(natLeq(lengthNat<Ins>(plan), total(labelGrid<Tile, Nat>(m, h), robots(m))), (le) =>
        Some(MkAnswer(m, plan, rd, fewestOf(m, h, ok, lengthNat<Ins>(plan), le), strictOf(m, h, ok, plan, rd, le))), None), None), None)
```

There are three run-time tests: the heights pass, the plan reaches the goal, and the plan is
no longer than the robots' total height at the start. When they pass, the plan's length is
*exactly* the total height. It is at most that by the test, and at least that by the theorem
applied to the plan itself. That is the lemma `meets`, with `natLeqAntisym`. Nothing uses it;
it keeps the sentence honest.

**A tight plan refuses nothing.** The same argument proves the strict reading, with no fourth
test. Each instruction lowers the total height by at most one, and the plan has exactly as
many instructions as the height it must lose. So each one must lower it by one. A refused
instruction moves nothing (`stuck`, split like `step`), so it lowers the total by nothing.
`tight` proves this by induction on the plan:

```fable
erased function tight(m : List<List<Tile>>, h : List<List<Nat>>, ok : IsTrue(heightsOk(m, h)), st : List<Pos>, plan : List<Ins>)
    -> (hz : Id<Nat>[total(labelGrid<Tile, Nat>(m, h), run(m, st, plan)), Z])
    -> (hl : IsTrue(natLeq(lengthNat<Ins>(plan), total(labelGrid<Tile, Nat>(m, h), st)))) -> IsTrue(allAllowed(m, st, plan)) = switch plan {
```

The recursive call comes first, unconditionally: "no longer than the height" passes to the
rest of the plan whatever the instruction did, by `oneStep`. Then a non-recursive helper,
`tightBy`, splits on `allowed(…)` as a variable `s`. When `s` is `false`, `stuck` and `bound`
give n + 1 ≤ n for the rest of the plan's length, and `natLtIrr` refutes it. Taking the
recursive call out of the case split keeps the recursion structural: `tight` calls itself,
and nothing calls back.

A run-time test would also do (`allAllowed(m, robots(m), plan)` as a fourth `whenTrue`), and we
had one first. With it, on the tiled 196 × 388 region the time went
from 0.65 s to 1.4 s. The proof costs nothing at run time. The emitted constructor is
`const MkAnswer = (plan) => ({ tag: "MkAnswer", plan });`: the three proofs and the data
parameter are gone.

**Upper and lower bound must meet.** The heights are the distances to the *nearest* shelter,
ignoring the other robots. So the bound is exact only when no two robots compete for a shelter
or a corridor. In the input they never do. In a crowded region the program refuses, even if an
answer exists: `cases/shared-corridor` (`#@@.S.S#`, the reference says 7, the bound is 5) and
`cases/greedy-blocked` (`#S.@@S#`, 3, a real optimum, but robot 0 walks first, toward robot
1). A stronger lower bound for shared corridors would be a different certificate. The
puzzle's input doesn't need one, and part 1 doesn't claim one.

## 7. The algorithm: breadth-first search, and walking down

The plain code is in section 5 of `part1.fab`, effectful and on flat arrays (position
r · w + c):

- **`search`**: a multi-source BFS. Every shelter goes into the queue at distance 0, then the
  queue is drained, visiting the four neighbours of each tile. It is O(tiles). The queue is
  an `Array<Int>` of size `n` with a head and a tail index: every tile is queued at most once.
  Next to the `Int` distance it stores the height as a `Nat`, built as `S(parent's)`, so all
  heights share their tails. Converting each distance with `intToNat` would allocate
  O(tiles · height) cells.
- **`heightRows`**: the heights as rows, built back to front with `Cons`. Crystals and tiles
  no shelter reaches are 0.
- **`walkDown`**: robot 0 walks down the distances to a shelter, then robot 1, and so on. At
  each step it takes the first neighbour one closer. It is O(total distance). The instructions
  are collected in reverse, then reversed.

`neighbour(u, w, n, k)` returns a negative index off the map. The left and right neighbours test the column
(`u % w`), so a step off the right edge can't wrap around into the next row. That is the
classic bug of flat grids. Here it would only cost a refusal: the plan is replayed on the
list-of-rows map, where off the edge is `None`.

FableScript notes:

- `for (x of xs)` walks a list. `for (const x of xs)`, as in JavaScript, is ``parse error:
  expected `=` or `:` after the binder's name`` (`let` too).
- `both(a, allSheltered(m, rest))` is not a loop: the recursive call is an argument, evaluated
  before `both`. The `--opt` build inlines `both` but still computes both operands first.
  `c ? allOk(…) : false` would be a loop (Day 9). With a dozen robots it doesn't matter, and
  `run`, the walk over the plan, is a loop.
- `found.level` and `found.dist` project from a one-constructor `data Search`, which holds two
  `Array`s.

## 8. Parsing, the read-out, and the examples pinned

`parseRegions` splits the text at blank lines and refuses a character other than the four, or
a row whose width differs from its region's first row. The flat arrays rely on that width.
The specification doesn't: it reads the map by `nth2`, where a short row is `None`.

```fable
function count<m : List<List<Tile>>>(a : Answer(m)) -> Int = natToIntAcc(lengthNat<Ins>(a.plan), 0)
```

`Answers[regions]` holds one certified answer per region, indexed by the list of regions, as
on Day 4. `product` multiplies the counts.

The proofs show that a certified plan meets `reaches` and `Fewest` *as written*. What is
written is pinned by examples that the checker evaluates (section 8 of the file). They cover
the robots' order, and a step onto a crystal, onto another robot, by a robot that doesn't
exist, onto a free path, down a column, and off the top of the map. They also check that a
step onto a robot is not `allowed`:

```fable
const ontoRobot : Id<List<Pos>>[run(queue, robots(queue), Cons(MkIns(Z, Right), Nil)), robots(queue)] = Refl;
```

Two robots on one shelter are not solved. And two whole certified answers, `#@..S#` (3) and
`#S@.@S#` (2), are built with every proof computed. The read-out on them is pinned with
numbers where multiplying and adding differ:

```fable
const pinnedProduct : Id<Int>[product(Then(corridorAnswer, Then(corridorAnswer, Then(pairAnswer, NoMore)))), 18] = Refl;
```

The first version pinned 3 · 2 = 6 and let a `product` that *adds* through: 3 + 2 + 1 (the
empty product) is 6 too.

The search can't run in a type (it has `while` loops), so the examples carry hand-written
heights and plans.

## Running it

```
fable run 2026/day10/part1.fab 2026/day10/example     # 48384
fable run 2026/day10/part1.fab 2026/day10/input       # 45408190464
scripts/run.sh 2026 10 1                              # both JavaScript builds, with timings
python3 2026/day10/reference/sweep.py                 # 300 random regions, both bundles vs. the reference
```

`fable check` takes 6.5–8.5 s on a busy machine (load around 7), of which the compile-time
examples take about 3.3 s (4.7–5.2 s without them). Timings in node (`scripts/run.sh`), with the input repeated and with the largest region
tiled 4 × 4 into one 196 × 388 region with 32 robots:

| input | `js/part1.js` | `js/part1.opt.js` |
|---|---|---|
| input, 5 regions | 60 ms | 55 ms |
| input × 3 | 100 ms | 86 ms |
| input × 10 | 184 ms | 167 ms |
| one region, 196 × 388, 32 robots | 0.65 s | 0.58 s |

The Python reference takes 27 ms on the input.

The edge cases are in `cases/`:

- answered: `shared-ok` (4: two robots in one corridor, walking apart); `no-robots` (0: a
  region with no robot needs no instruction, and the product is 0); `empty` (1: the product
  over no regions; a path that can't be read is refused instead); `blank-lines-no-newline`
  (4: several blank lines, no final newline);
- refused, unsolvable: `one-shelter` (two robots, one shelter); `walled-off` (a crystal
  between the robot and the shelter);
- refused, although solvable (section 6): `shared-corridor` (the reference says 7) and
  `greedy-blocked` (the reference says 3);
- refused, not a map: `bad-char`, `ragged`;
- added for part 2, under part 1's rules: `mirror` (2), `budget` (48384: part 1 ignores the
  budget argument), `queue` (`#@@SS#`) and `loop` (two robots in one maze with a loop), both
  refused although solvable (the reference says 4 and 9): the robots share a maze.

[`results.md`](results.md) shows each case under `fable run` and both builds: they all agree.

[`reference/sweep.py`](reference/sweep.py) generates 300 random small regions with 1 to 3
robots, which often share corridors. It runs both bundles on each and compares them with the
reference. Both bundles answered 142 regions, all equal to the reference's minimum. They
refused 115 solvable regions (crowded corridors, section 6) and 43 unsolvable ones. No bundle
ever printed a different number, and the two bundles always printed the same thing.

## Try breaking it

Variants in the scratchpad, each a small change to `part1.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `certify` skips the height test (`fewestOf(m, h, trivial, …)`) | checker | `cannot unify Truth with IsTrue(heightsOk(m, h))` |
| 2 | `certify` skips the length test (`…, trivial)`) | checker | `cannot unify Truth with IsTrue(natLeq(lengthNat<Ins>(plan), total(labelGrid<Tile, Nat>(m, h), robots(m))))` |
| 3 | `certify` claims one more (`fewestOf(m, h, ok, S(lengthNat(plan)), le)`) | checker | `cannot unify IsTrue(natLeq(lengthNat<Ins>(plan), total(…))) with IsTrue(natLeq(S(lengthNat<Ins>(plan)), total(…)))` |
| 4 | `gentle` allows a step down by two (`S(S(height(y)))`) | checker | in `towardLeq`: `cannot unify IsTrue(gentle(…)) with IsTrue(implies(open(…), natLeq(height(…), S(height(…)))))` |
| 5 | no shelter test (`lowShelter` is `true`) | checker | in `lowAt`: `cannot unify IsTrue(lowShelter(…)) with IsTrue(implies(sheltered(…), natIsZero(height(…))))` |
| 6 | `count` adds one | checker, by the example | `pinnedProduct`: `… (that is, Id<Int>[48, 18], …)` |
| 6a | `product` adds instead of multiplying | checker, by the example | `pinnedProduct`: `… (that is, Id<Int>[9, 18], …)` (with the first pin, 3 · 2 = 6, it checked) |
| 6b | `certify` gives `trivial` for the strict field | checker | `cannot unify Truth with IsTrue(allAllowed(m, robots(m), plan))` |
| 6c | `tightBy` skips the case split (`return ih;`) | checker | `cannot unify IsTrue(allAllowed(m, step(m, st, ins), rest)) with IsTrue(s ? allAllowed(m, step(m, st, ins), rest) : false)` |
| 6d | `allowed` forgets the occupancy test | checker | `refusedNotAllowed` (by the example); without it, in `stuckTo`: `cannot unify Id<Bool>[allowedTo(m, st, Some<Pos>(q)), false] with Id<Bool>[both(open(atPos<Tile>(m, q)), not(occupied(st, q))), false]` |
| 7 | `walkDown` wastes an instruction per robot (an `Up` into the wall first) | certificate | `refused: no certificate …` on the example and the input |
| 8 | `search` doesn't raise the height (`lu` for `S(lu)`) | certificate | the same refusal (all heights 0: the bound is 0) |
| 9 | `search` raises it by two | certificate | the same refusal (the height test fails) |
| 10 | `dirOf` swaps up and down | certificate | the same refusal (the plan goes the wrong way) |
| 11 | `moveIf` forgets the collision rule (`free ? setNth(…) : st`) | checker | `ontoRobot`: `… Cons<Pos>(MkPos(Z, S(S(Z))), Cons<Pos>(MkPos(Z, S(S(Z))), …` (both robots on one tile); without the examples, in `stuckIf`: `cannot unify Id<List<Pos>>[moveIf(true, true, st, i, q), moveIf(true, true, st, i, q)] with Id<List<Pos>>[moveIf(true, true, st, i, q), st]` |
| 11a | 11, and `allowed` forgets it too (both readings changed together) | checker, by the examples only | `ontoRobot` as in 11, and `refusedNotAllowed`: `cannot unify Truth with IsTrue(not(allAllowed(queue, …)))` |

Variants 1–5 and 6b–6d attack the proof, and each is a type error. In 4 and 5 it is the lemma that used
the weakened test. Variant 3 is the one that matters most: the certificate can't claim a
bound that the test didn't establish. Variants 7–10 are bugs in the untrusted search and
plan, and the certificate refuses. Variant 7 is a plan that works but isn't the fewest, and
the length test catches it: the witness must *meet* the bound.

Variants 11 and 11a change the specification, not the program. In 11 the proof notices: `step`
now moves a robot that `allowed` refuses, and `stuckIf` ("a refused instruction moves
nothing") no longer holds. In 11a the two readings change together, and without the examples
it checks (once `moveLeq` loses its `if (taken)`) and still prints 45408190464. The lower
bound never used the collision rule: it is a bound for robots that walk through each other.
That is why it holds under the stricter rule, and also why it isn't tight in crowded corridors.
Only the examples tell the rules apart.

## What is *not* proven

- **The specification is trusted**: `step`, `allowed`, `solved`, `robots`, and `Fewest`. That
  the two readings of a refused instruction (section 1) are the puzzle's possible meanings is
  our reading of the text. The compile-time examples pin `step` on every kind of instruction,
  `allowed` on one, and the robots' order.
- **The read-out**: `count` and `product`, pinned by the compile-time example on two certified
  answers.
- **That the program answers.** The search and the plan are not proven. When robots compete
  for corridors or shelters the program refuses, even where an answer exists (section 6,
  `cases/shared-corridor`, `cases/greedy-blocked`, 115 of 300 random regions). It never prints
  a wrong number.
- **Parsing**: that `parseRegions` reads the text as the puzzle's regions (the character
  table, `stringSplit`, blank lines as separators).
- **The compiler and the libraries**, and the JavaScript the compiler emits. `results.md`
  compares it with `fable run` on every case, and `reference/sweep.py` with the reference on
  300 random regions.

# Part 2: broadcast mode

**Puzzle.** Same regions, new rule: an instruction goes to *every* robot of a region at once,
and each robot moves one tile that way if it is able to, and otherwise does nothing. Robots
in shelters keep following instructions. For each region, find the fewest instructions after
which every robot is in its own shelter, then multiply. The example's regions need 21, 16 and
34: **11424**.

This is a different problem. In part 1 the robots of a maze could be moved one at a time, and
the answer was a sum of distances. Now one instruction moves everyone, so a step that helps one
robot can undo another's progress. The state is the robots' *joint* position, and the question
is a shortest path in the product of their mazes. In general that is the shortest word
accepted by a product of automata (one per robot, the instructions as letters), and even
whether such a product accepts any word at all is PSPACE-complete. Our input's answers are
33 · 25 · 34 · 72 · 533 = **1076446800**.

**Plan.**

1. The specification: `broadcast` (one instruction, every robot, against the positions before
   it), and `Fewest` over every list of directions, as in part 1.
2. The upper bound is again a witness plan, which the check runs.
3. The lower bound is again a **potential**, now over *joint* positions. It is the largest of
   three parts:
   - the highest robot's height (part 1's heights);
   - the **letters**: for each direction, the most moves that way any robot still needs,
     summed over the four directions;
   - a **table** of joint positions with values, where the first two fall short.
   One instruction lowers each part by at most one. The heights and the letter counts are
   tested tile by tile. Every table entry is tested against its four successors, computed by
   `broadcast` itself.
4. An A* search over joint positions finds the plan and fills the table. Neither is trusted.

Today's ideas, for part 2:

- **A potential that is partly a table.** Where no formula is strong enough, store the values.
  The test of an entry runs the specification's own step, so the proof needs no argument about
  how robots interact.
- **A lookup structure a type can read** ([`lib/tab.fab`](../../lib/tab.fab)): a search tree
  routed by a code that is trusted for nothing.
- **Arithmetic where it is cheap**: the table's values are binary
  ([`lib/bin.fab`](../../lib/bin.fab)'s `binLeq`, proven sound); heights and positions stay
  unary, where the proofs are structural.

The code is in [`part2.fab`](part2.fab). It imports the tiles, the parser, the goal, the
heights with their test, and the breadth-first search from [`part1.fab`](part1.fab).

## 9. Reading the puzzle: one instruction, every robot

"Every robot in the group will move right if it is able to do so". Part 1 defined *able*: the
tile ahead is a path or a shelter, and no robot is on it. The puzzle doesn't say what a robot
does when the robot ahead of it moves away in the same instruction. We read it as all robots
looking at the map *before* the instruction: in `#@@S#`, Right moves only the front robot.
Our input's robots never meet (each sits in a maze of its own), so the answer doesn't depend
on this reading, but the specification has to choose:

```fable
function openIf(free : Bool, all : List<Pos>, p : Pos, q : Pos) -> Pos = free ? freeIf(occupied(all, q), p, q) : p
function broadcast(m : List<List<Tile>>, st : List<Pos>, d : Dir) -> List<Pos> = moveAll(m, st, st, d)
```

`moveAll(m, all, rest, d)` moves each robot of `rest` while looking at `all`, the positions
before the instruction. Each choice (`moveTo` on the neighbour, `openIf`, `freeIf`) is a
variable of a small helper, as in part 1, so that a proof can split on it. `openIf` looks at
the robots only when the tile is open: the specification also runs, and `occupied` is not
free.

The goal is part 1's `solved`, after the whole plan. Where robots were in between doesn't
matter ("robots can wait in shelters"), and a robot that leaves a shelter simply isn't in one
any more:

```fable
function breaches(m : List<List<Tile>>, plan : List<Dir>) -> Bool = solved(m, brun(m, robots(m), plan))
function Fewest(m : List<List<Tile>>, n : Nat) -> Prop =
  (plan : List<Dir>) -> (h : IsTrue(breaches(m, plan))) -> IsTrue(natLeq(n, lengthNat<Dir>(plan)))
```

A plan is now a `List<Dir>`: there is no robot to name.

## 10. Sizing it up: a product of mazes

| region | robots | open tiles | fewest | joint states |
|---|---|---|---|---|
| 0 | 4 | 124 | 33 | 31^4 ≈ 9 · 10^5 |
| 1 | 12 | 204 | 25 | 17^12 ≈ 6 · 10^14 |
| 2 | 5 | 155 | 34 | 31^5 ≈ 2.9 · 10^7 |
| 3 | 3 | 381 | 72 | 127^3 ≈ 2 · 10^6 |
| 4 | 2 | 2302 | 533 | 1151^2 ≈ 1.3 · 10^6 |

Each robot has its own maze (every open tile belongs to one), so the joint states are the
product of the maze sizes.

**Brute force.** Breadth-first search over joint positions is the literal algorithm, and
[`reference/bfs.c`](reference/bfs.c) is it, in C, with 64-bit packed states and a hash set.
It is fast where the product is small: region 4 takes 0.2 s, since two robots in 1,151 tiles
each make only 10^6 states. Region 1 is the problem. Twelve robots in mazes of 17 tiles visit
2.7 · 10^8 states before depth 25: 207 s and 7.2 GB.

**A\*.** Search in order of depth + h, where h is a lower bound on the instructions left that
drops by at most one per instruction (*consistent*). Then the first goal settled is at the
fewest instructions, and only states with depth + h below the answer must be settled. The
whole game is the bound:

- **the highest robot** (part 1's distance to a shelter, the largest over the robots): a
  broadcast moves every robot at most one tile, so the highest drops by at most one. Weak
  with many robots: in region 1 it says 16 at the start, against 25;
- **the letters**: in a tree-shaped maze, the way from a tile to its shelter needs so many
  Ups, Rights, Downs and Lefts. An Up instruction moves each robot at most one Up, so the
  most Ups any robot still needs drops by at most one, and the most Rights, Downs and Lefts
  any robot needs doesn't drop at all. The sum over the four letters is a bound, at least
  as large as the highest robot. In region 1 it says 20 at the start;
- **pairs** (the reference, [`reference/part2.py`](reference/part2.py)): the exact answer for
  every pair of robots, by a backward search over the pair's product. It is the strongest,
  and A* then settles only 597–2,939 states per region. But it is a table of m² entries
  per pair (1.3 · 10^6 for region 4), and a certificate would have to check it all.

**The certificate's cost decides.** The table must raise the potential wherever the
formula-based part falls short. With A* and a consistent h, that is exactly the states it
settles with depth + h below the answer: each needs the value answer − depth, and nothing
smaller works, because the start needs the answer and a value can drop by only one per
instruction. So the table is as large as the A* search the formula allows:

| region | heights: settled | heights: table | heights and letters: settled | heights and letters: table |
|---|---|---|---|---|
| 0 | 11,536 | 7,222 | 7,227 | 4,657 |
| 1 | 61,861 | 25,504 | 5,794 | 2,297 |
| 2 | 17,012 | 10,416 | 10,998 | 6,604 |
| 3 | 53,350 | 45,146 | 38,113 | 30,909 |
| 4 | 141,889 | 138,781 | 127,689 | 124,842 |

The letters cut region 1's search tenfold and its table elevenfold. Region 4 stays large: its
two robots need 533 instructions against a start bound of 416, because what one does costs
the other, and no bound computed one robot at a time sees that.

## 11. The potential, and why one instruction lowers it by at most one

```fable
function phi(lm : List<List<Labelled<Tile, Nat>>>, lc : List<List<Labelled<Tile, Counts>>>, t : Tab<List<Pos>, Bin>, st : List<Pos>) -> Nat =
  maxN(top(lm, st), maxN(letters(lc, st), stored(t, st)))
```

`lm` and `lc` are the region with the heights and the letter counts laid over it (part 1's
`labelGrid`). `top` is the largest height over the robots, `letters` the sum of four maxima,
and `stored` the table's value, 0 where the table has no entry. `maxN` is a one-pass maximum
in [`lib/nat.fab`](../../lib/nat.fab), with its order laws in `lib/natprops.fab` (section N9:
`maxL`, `maxR`, `maxLub`, `maxMono`).

The theorem is part 1's, with `broadcast` for `step`:

```fable
erased function bound(m : List<List<Tile>>, h : List<List<Nat>>, ok : IsTrue(heightsOk(m, h)), cn : List<List<Counts>>, okc : IsTrue(lettersOk(m, cn)), t : Tab<List<Pos>, Bin>,
```

It says φ(start) ≤ length(plan) + φ(end), by induction on the plan. At the goal φ is 0, so
every plan has at least φ(start) instructions. One step, `oneStep`, is `maxLub` over the three
parts. Each part is at most φ after the instruction plus one:

- **The highest robot** (`topLeq`): each robot's height drops by at most one (part 1's test
  across the side it moved through), and `maxMono` carries that to the maximum. The step is
  `moveOne(m, all, p, d)` for *any* `all`. A robot that stays keeps its height, whether a
  wall or another robot stopped it, so the collision rule never enters this proof.
- **The letters** (`lettersLeq`): see section 12.
- **The table** (`storedLeq`): an entry passed its test, which ran `broadcast` itself. The
  test asks that after each of the four instructions, φ is at least the entry's value minus
  one. That *is* the claim, so the proof only looks the entry up (`tabFound`, section 13).

The table's test uses the specification's step and the whole potential. So nothing in the
proof is about how robots interact, or about mazes being separate: a table built for shared
corridors, where robots do block each other, is checked by the same test (`cases/queue`,
`cases/shared-corridor`).

## 12. The letters, proven

The counts are a third grid laid over the region, `data Counts { MkCounts(up : Nat, right : Nat, down : Nat, left : Nat) }`,
with a local test like part 1's `gentle`:

```fable
function spent(l : Dir, x : Option<Labelled<Tile, Counts>>, dx : Dir, y : Option<Labelled<Tile, Counts>>) -> Bool = natLeq(cnt(l, x), succIf(eq(l, dx), cnt(l, y)))
```

A step in direction d from x onto an open tile y lowers letter l's count by at most one if l
is d, and not at all otherwise. `succIf(b, n)` is `b ? S(n) : n` (`lib/nat.fab`), so a proof
can split on b. A shelter's counts are 0. `lettersOk` runs both tests over the grid with
`lib/grid.fab`'s `gridOk`, as part 1's `heightsOk` does.

The proof goes up in three steps:

1. **One robot, one letter** (`cMoveLeq`): count l at p ≤ `succIf(eq(l, d), …)` of the count
   after the move. The chain `cTowardLeq` → `cGoLeq` → `cFreeLeq` follows part 1's
   `towardLeq`. Staying is `succIfLeq`; moving uses the test across that side (`facingOf`),
   moved from the labelled grid to the region by `labelAt`.
2. **All robots, one letter** (`mostLeq`): the most any robot needs, by `maxMono`, then
   `maxSuccIf`, which says max(succIf(b, x), succIf(b, y)) ≤ succIf(b, max(x, y)).
3. **Four letters** (`lettersLeq`): a `switch d`. In each arm `eq(l, d)` computes, so three
   letters satisfy plain ≤ and one satisfies ≤ + 1. The sum is
   `natAdd(up, natAdd(right, natAdd(down, left)))`. `natAdd` recurses on its left, so the + 1
   comes out for free when it sits at the front (Up). Further in, `plusSucc` moves it out.
   Two helpers, `addSLeq` and `addLeqS` ("the one on the left", "the one on the right"),
   cover every arm with `plusMono`:

```fable
erased function addLeqS(a : Nat, b : Nat, x : Nat, y : Nat, p : Id<Bool>[natLeq(a, b), true], q : Id<Bool>[natLeq(x, S(y)), true])
    -> Id<Bool>[natLeq(natAdd(a, x), S(natAdd(b, y))), true] =
  natLeqTrans(natAdd(a, x), natAdd(b, S(y)), S(natAdd(b, y)), plusMono(a, b, x, S(y), p, q), leqOfEq(natAdd(b, S(y)), S(natAdd(b, y)), plusSucc(b, y)))
```

The counts come from a breadth-first search from the shelters (`lettering`): a tile found
from u needs u's letters and one more of the way back. In a tree-shaped maze they pass the
test. In a maze with a loop they may not: two routes to one tile can need different letters.
Then the program passes zeros, which always pass, and the potential falls back to the heights
and the table (`cases/loop`; 250 of the sweep's 300 regions have a loop). The proof uses only the test, so
either choice is sound.

## 13. A table a type can read: `lib/tab.fab`

The test of an entry looks up its successors, and the specification `stored` must look them
up too. `HashMap` can't appear in a type, and a list costs O(n) per lookup. So the table is a
binary search tree, generic in the key and the value:

```fable
data Tab<K, V> { Leaf | Node(left : Tab<K, V>, code : Int, key : K, value : V, right : Tab<K, V>) }
function tabFindBy<K, V>(same : (K, K) -> Bool, lt : Bool, gt : Bool, l : Tab<K, V>, key : K, v : V, r : Tab<K, V>, c : Int, q : K) -> Option<V> =
  lt ? tabFind<K, V>(same, l, c, q) : (gt ? tabFind<K, V>(same, r, c, q) : (same(key, q) ? Some(v) : None))
```

The tree is ordered by an `Int` **code** of the key (here the robots' positions, 20 bits
each). Proving the routing right would need facts about `Int` order, which the release can't
prove (part 1, section 4). So the code is trusted for **nothing**. A lookup ends with the
caller's key test (`posListEq`, proven sound as `posListSound` in `lib/grid.fab`), and the
one lemma says only what a found value is:

```fable
data Hit<K, V>(same : (K, K) -> Bool, test : (K, V) -> Bool, q : K, w : V) {
  MkHit(key : K, erased eq : IsTrue(same(key, q)), erased ok : IsTrue(test(key, w)))
}
erased function tabFound<K, V>(same : (K, K) -> Bool, test : (K, V) -> Bool, t : Tab<K, V>, c : Int, q : K, w : V)
    -> (h : IsTrue(tabAll<K, V>(test, t))) -> (e : Id<Option<V>>[tabFind<K, V>(same, t, c, q), Some(w)]) -> Hit<K, V>(same, test, q, w) = switch t {
```

If `tabFind` returns `Some(w)`, some entry with a key equal to q holds w, and every test that
`tabAll` ran over the tree holds of it. A colliding code, a tree out of order or a wrong code
function can only make lookups miss. A miss counts 0, so a certificate that needed the value
then fails its test: a refusal, not a wrong answer. Section "Try breaking part 2" adds one to
every code, and the program refuses.

Two checker behaviours shaped `tabFound` (0.48.0):

- **A function parameter applied in an explicit argument of an erased field is refused, while
  the same term as an implicit argument is accepted.** `MkHit(same, test, q, w, key, idIsTrue(same(key, q), se), …)` is
  ``totality error: `same` is applied in an `erased` argument but is not a named definition (it is a parameter or a projected local), so the checker cannot prove it total: …``.
  With a copy of `idIsTrue` that takes the proposition as an implicit, `idIsTrueI<same(key, q)>(se)`,
  it checks. `lib/prop.fab` has `andLI`, `andRI` and `idIsTrueI` for that.
- **An implicit is not inferred through an unfolding** (one unknown is enough). `andLI(andRI(h))` on
  `h : IsTrue(tabAll<K, V>(test, Node(l, k, key, v, r)))` is
  `cannot unify IsTrue(tabAll<K, V>(test, Node<K, V>(l, k, key, v, r))) with IsTrue(both(?a, both(tabAll<K, V>(test, l), ?b)))`.
  Writing the implicits out (`andRI<test(key, v), both(tabAll<K, V>(test, l), tabAll<K, V>(test, r))>(h)`) fixes it.

The tree is built from the entries in code order (`buildRange`, balanced, depth log n). The
program sorts them with a radix sort over the robots' cells (`inCodeOrder`). The library's
`tabFromItems` sorts by comparison, which took 0.47 s of region 4 for 125,000 entries with
big `Int` codes; the radix passes take 0.1 s.

## 14. Binary values

A table value is up to 533. The entry test compares it with its successor's value plus one,
500,000 times in region 4. With `natLeq` on unary numbers, the function that runs it
(`reachOk`) took 0.76 s of region 4 in the profile (`node --cpu-prof`); in binary, 0.42 s,
the rest being the lookup's unary codes and key comparison. So the values are Day 8's binary naturals ([`lib/bin.fab`](../../lib/bin.fab)),
with a comparison added there and proven:

```fable
function binLeBy(a : Bin, b : Bin, g : Bool) -> Bool = switch a {
  BZ => g ? (isZero(b) ? false : true) : true;
  B0(x) => switch b { BZ => g ? false : isZero(x); B0(y) => binLeBy(x, y, g); B1(y) => binLeBy(x, y, false); };
  B1(x) => switch b { BZ => false; B0(y) => binLeBy(x, y, true); B1(y) => binLeBy(x, y, g); };
}
erased function binLeqSound(a : Bin, b : Bin, h : IsTrue(binLeq(a, b))) -> Id<Bool>[natLeq(toNat(a), toNat(b)), true] = binLeBySound(a, b, false, h)
```

It reads the bits from the low end, and g says whether the low bits of a read so far exceed
those of b. With a = 2^k·x + (low bits) and b likewise, a ≤ b is exactly x + [g] ≤ y, which
is what `binLeBySound` proves: `natLeq(succIf(g, toNat(a)), toNat(b))`. The induction needs one
new `Nat` fact, `dblMono` (2a ≤ 2b from a ≤ b). The function was sound, not complete: a
non-canonical zero (`B0(BZ)`) against `BZ` was refused, which can only cause a refusal. 2025 Day 9 met
such a refusal and changed that arm (`BZ => g ? false : isZero(x)`); completeness is still not proven.

The potential keeps its meaning in `Nat` (`stored(t, st) = toNat(storedB(t, st))`). The entry
test compares in binary first, and falls back to the letters and the heights on `toNat(v)` only
when that fails, 3,000 times in 500,000:

```fable
  binLeq(v, inc(storedB(t, st))) ? true : (natLeq(toNat(v), S(letters(lc, st))) ? true : anyHigh(lm, toNat(v), st))
```

`reachLeq` proves that this short test implies `v ≤ φ + 1`: `binLeqSound`, then `incSound`
(`toNat(inc(w))` is `S(toNat(w))`), then `maxR`/`maxL` into the maximum.

## 15. The certificate and the search

```fable
function certify(m : List<List<Tile>>, h : List<List<Nat>>, cn : List<List<Counts>>, t : Tab<List<Pos>, Bin>, plan : List<Dir>) -> Option<Answer(m)> =
```

There are five run-time tests: the heights (part 1's), the letter counts, every table entry,
the plan reaches the goal, and the plan is no longer than φ at the start. `fewestOf` turns
them into `Fewest`.

The search (`astar`) is plain effectful code. A state is the list of the robots' cell numbers.
States go into an `Array` with a `HashMap` from a state's code to its number, and a `Heap` of
f · 2^24 + number with lazy deletion. The heuristic `estimate` is φ without its table, in
`Int`s. `stepCells` is `broadcast` on cells: it marks the robots' cells in an array, so the
collision rule costs O(k), not O(k²). The
search settles at most 300,000 states, or a second argument's budget (`cases/budget` gives it
100 on the example, which needs 1,163). Beyond that it gives up and the program refuses.
Without a budget, a region with no plan would search its whole product.

## 16. Pinned at compile time

As in part 1, the proofs show that the certified plan meets `breaches` and `Fewest` *as
written*, and examples pin what is written:

```fable
const queueRight : Id<List<Pos>>[broadcast(queue, robots(queue), Right), Cons(MkPos(Z, S(Z)), Cons(MkPos(Z, S(S(S(Z)))), Nil))] = Refl;
const twoRightsShort : IsTrue(not(breaches(twoTiles, Cons(Right, Cons(Right, Nil))))) = trivial;
```

On `#@@S#` a Right moves only the front robot. On `@@SS`, two Rights are not enough. Under a
rule where the back robot follows the front one in the same instruction, they would be.
`twoAnswer` is a whole certified answer for `@@SS` (3 instructions), every proof computed by
the checker. Its heights and letters both say 2, so it needs the table's one entry, the start
at 3. The checker runs that entry's test: `broadcast` in four directions, lookups, binary
comparison. With `corridorAnswer` (3) and `columnAnswer` (1), the read-out is pinned at
3 · 3 · 1 = 9. A `product` that added would give 7 or 8.

The proof never uses the collision rule (section 11), so only these examples tell the rules
apart ("Try breaking part 2", variant 1).

## Running part 2

```
fable run 2026/day10/part2.fab 2026/day10/example            # 11424
fable run 2026/day10/part2.fab 2026/day10/input              # 1076446800
fable run 2026/day10/part2.fab -- 2026/day10/input 1000      # a search budget of 1000 states: refused
scripts/run.sh 2026 10 2                                     # both JavaScript builds, with timings
python3 2026/day10/reference/part2.py 2026/day10/input       # the reference (A* with pair tables)
python3 2026/day10/reference/sweep2.py                       # 300 random regions, both bundles vs. brute force
```

`fable check 2026/day10/part2.fab` takes about 16 s (part 1's examples and proofs included; the
compile-time answers run the entry test in the checker). Timings in node (`scripts/run.sh`,
machine load around 4):

| input | `js/part2.js` | `js/part2.opt.js` |
|---|---|---|
| example | 94 ms | 103 ms |
| region 0 (4 robots, 33) | 0.24 s | 0.29 s |
| region 1 (12 robots, 25) | 0.42 s | 0.42 s |
| region 2 (5 robots, 34) | 0.36 s | 0.34 s |
| region 3 (3 robots, 72) | 0.80 s | 0.76 s |
| region 4 (2 robots, 533) | 2.65 s | 2.64 s |
| input, 5 regions | 3.8 s | 3.9 s |
| input × 3 | 11.1 s | 11.3 s |
| input × 10 | (not measured) | 36 s |

That misses the budget of a second. Region 4 is two thirds of it: about 1.0 s of search and
1.3 s of check in the profile, for 125,000 table entries, each tested in four directions. The
check's remaining cost is the unary positions: `atPos` walks rows and columns, the key code
converts `Nat` to `Int`, and `posListEq` compares unary numbers. The Python reference takes
3.5 s with its pair tables, and the brute-force C search solves region 4 alone in 0.2 s,
since it has only 10^6 states.

The first certified version took 11.7 s on the input. What brought it to 3.9 s, from profiles
(`node --cpu-prof`):

- the letters in the heuristic and the potential: smaller searches and tables (section 10);
- binary table values (section 14): the entry test went from 0.76 s to 0.42 s in region 4;
- a radix sort of the table by cells instead of a comparison sort of big `Int` codes
  (section 13): 0.47 s to 0.1 s;
- `stepCells` with a marks array, O(k) per step instead of O(k²);
- `posEq` and `occupied` written with a ternary instead of `both`/`either`: both
  operands of `both` are computed, so every comparison of positions in different rows also
  compared their columns.

The edge cases in `cases/`, under broadcast:

- answered: `loop` (7: two robots in a maze with loops, where the letter counts fail their
  test and the zero fallback is used), `queue` (3: `#@@SS#`, where part 1 refuses),
  `shared-corridor` (4), `no-robots` (0), `empty` (1), `blank-lines-no-newline` (4);
- refused, unsolvable (the reference agrees): `mirror` (two robots that need opposite
  instructions; part 1 gives 2), `shared-ok` and `greedy-blocked` (two robots in one
  corridor move together, and the gap between them grows only when one collides with the
  other, from one tile to two), `one-shelter`, `walled-off`;
- refused by the budget: `budget` (the example with a budget of 100 states; its third region
  settles 1,163);
- refused, not a map: `bad-char`, `ragged`.

[`results.md`](results.md) shows each case under `fable run` and both builds: they all agree.

[`reference/sweep2.py`](reference/sweep2.py) generates 300 random small regions with 1 to 4
robots, crystals and loops, and compares both bundles with the brute-force minimum. With seed
10: 225 answered, all equal to the minimum; 75 refused, all unsolvable; 250 of the regions
have a loop. Unlike part 1, part 2 refused no solvable region: the table makes the potential
exact wherever the search went, so robots that block each other are no longer a problem.

## Try breaking part 2

Variants in the scratchpad, each a small change to `part2.fab` or a library module:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `openIf` forgets the collision rule (`freeIf(false, p, q)`) | checker, by the examples | `queueRight`: `cannot unify Id<List<Pos>>[broadcast(queue, robots(queue), Right), broadcast(queue, robots(queue), Right)] (that is, Id<List<Pos>>[Cons<Pos>(MkPos(Z, S(S(Z))), …` (the back robot followed); then `twoRightsShort` and `twoAnswer` |
| 2 | `moveAll` looks at the positions *after* the robots ahead moved (`moveOne(m, more, p, d)`) | checker | in `mostLeq`, incidentally: the lemma's statement names `moveOne(m, all, p, d)` |
| 3 | the entry test allows a drop by two (`inc(inc(storedB(t, st)))`) | checker | in `reachLeq`: `cannot unify IsTrue(reachOk(lm, lc, t, v, st)) with IsTrue(binLeq(v, inc(storedB(t, st))) ? true : …)` |
| 4 | `certify` skips the table test | checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(tableOk(m, labelGrid<Tile, Nat>(m, h), labelGrid<Tile, Counts>(m, cn), t))` |
| 5 | the counts' test allows a drop in every letter (`S(cnt(l, y))`) | checker | in `cTowardLeq`: `cannot unify IsTrue(implies(open(…), spent(l, …, d, …))) with IsTrue(implies(open(…), natLeq(cnt(l, …), succIf(eq(l, d), cnt(l, …)))))` |
| 6 | the entry test forgets "0 at the goal" | checker | in `stepAt`: `cannot unify IsTrue(entryOk(m, lm, lc, t, k, v)) with IsTrue(both(implies(allSheltered(m, k), isZero(v)), …))` |
| 7 | `binLeBy` forgets the borrow (`B1(x)` against `B0(y)` passes `g`) | checker | in `binLeBySound` (`lib/bin.fab`): `cannot unify IsTrue(binLeBy(a, b, g)) with IsTrue(binLeBy(x, y, true))` |
| 8 | `product` adds | checker, by the example | `pinnedProduct` |
| 9 | the table's codes are off by one (`keyCode(key) + 1`) | certificate | `refused: no certificate …` on the example (every lookup misses) |
| 10 | the radix sort runs from the first robot to the last | certificate | the same refusal on the example (the tree is out of order, lookups miss) |
| 11 | the heuristic overestimates by one | certificate | the same refusal |

Variants 3–7 weaken a test that a proof relies on, and each is a type error in the lemma
that used it. Variants 9–11 are bugs in the untrusted search and table, and the certificate
refuses. Variant 9 is the point of `lib/tab.fab`: with a wrong code function the program
still checks, and it can't print a wrong number.

Variant 1 changes the specification. After the three pins that fail, two calls in the proof
fail too: they pass `occupied(all, q)` to lemmas that hold for any `taken`. With `false`
there, the variant checks and prints 11424 and 1076446800, the same answers. As in part 1,
the bound doesn't depend on the collision rule; the table's test runs whatever rule
`broadcast` has. Variant 2 fails only because `mostLeq`'s statement names
`moveOne(m, all, p, d)`: that says nothing about whether the proof needs the rule.

## What is *not* proven in part 2

- **The specification is trusted**: `broadcast`, `moveAll`, `moveOne`, `breaches`, `Fewest`,
  with part 1's `solved` and `robots`. The collision rule against the positions *before* the
  instruction is our reading of the puzzle (section 9). The proof doesn't use it, so only the
  compile-time examples pin it (`queueRight`, `twoRightsShort`). Our input's robots never
  meet, so the answer is the same under any collision rule.
- **The read-out**: `count` and `product`, pinned on three certified answers (`pinnedProduct`).
- **That the program answers.** The search, the counts and the table are untrusted. A wrong
  or missing table value, a wrong code, an unsorted tree or a heuristic that overestimates
  gives a refusal, never a wrong number. The search gives up after its budget (300,000 settled
  states by default) and the program then refuses: a region whose answer needs more is
  refused although it has one.
- **Parsing**, the compiler and the libraries, as in part 1. `results.md` compares the
  JavaScript with `fable run` on every case, and `reference/sweep2.py` with brute force on 300
  random regions.
