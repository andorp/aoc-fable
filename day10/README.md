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
released fable 0.48.0 and imports what the release lacks from [`lib/`](../lib/README.md).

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
[`lib/grid.fab`](../lib/grid.fab)) lists the positions that pass a test, row by row. The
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
[`lib/list.fab`](../lib/list.fab)) replaces the robot's position.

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
fable run day10/part1.fab day10/example     # 48384
fable run day10/part1.fab day10/input       # 45408190464
scripts/run.sh 10 1                         # both JavaScript builds, with timings
python3 day10/reference/sweep.py            # 300 random regions, both bundles vs. the reference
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
- refused, not a map: `bad-char`, `ragged`.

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
