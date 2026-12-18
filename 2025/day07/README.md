# 2025 Day 7: Laboratories. The least set closed under some rules, and marks that are exactly it

**Puzzle.** A tachyon beam enters a diagram at `S` and moves down. Through empty space (`.`) it passes; on a splitter (`^`) it stops, and two new beams go on from the places
left and right of the splitter. Beams that meet are one beam. How many times is the beam split? In the example it is **21**.

Our input is 142 rows of 141 places, with one `S` in the first row and 1,709 splitters. The Python reference ([`reference/part1.py`](reference/part1.py)) collects the places a
beam reaches with a worklist and counts the splitters among them: **1587**.

**Plan.**

1. Write the rules as an inductive relation: a place a beam reaches is the `S`, or one move from such a place. The relation is the specification, and nothing runs it.
2. "How many splits" is "how many splitters are reached", as a `HowMany` ([2025 Day 4](../day04/README.md)).
3. The program sweeps the rows and marks where the beams are. A test of each place and its neighbours decides whether the marks are right.
4. Two general theorems turn the test into "the marks are exactly the places the relation allows": one for *nothing missing*, one for *nothing made up*.

Today's ideas:

- **A least set as the specification**, `Reach<A>(start, step)` ([`lib/reach.fab`](../../lib/reach.fab)): the places that can be reached from some starts by some steps, for any type and any rules.
- **Both halves of "exactly"**, each from a local test. Marks that are *closed* under the rules contain everything that can be reached (`reachIn`, an induction on the derivation). Marks where each has a
  *reason of lower rank* contain nothing else (`reachAll`, an induction on the rank). The rank is the whole difference between a reason and a circular excuse.

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §23 (erasure), §24 (totality). Checked with the released fable 0.48.0.

## 1. The diagram

```fable
data Cell { Space | Splitter | Start }
function mark(x : Cell) -> String = switch x { Space => "."; Splitter => "^"; Start => "S"; }
function render(row : List<Cell>) -> String = joinWith("", map(mark, row))
data Manifold(text : List<String>) { MkManifold(read : Read<List<Cell>>(render, text), erased one : IsTrue(oneStart(read.items))) }
```

As on [2025 Day 4](../day04/README.md), the lines are read by printing back (`readBack`, [`lib/reading.fab`](../../lib/reading.fab)): the guess may be wrong, and a line that doesn't print
back as itself is refused. `guess` splits a line with `charsOf`, which came from [2025 Day 6](../day06/README.md) and now lives in `lib/reading.fab`: unlike `stringSplit`, the checker
can run it, so the pins below read the example from its lines.

The puzzle says "the location marked S", so a diagram with no `S` or two is refused (`oneStart`). The rules below would make sense of either; the puzzle doesn't describe them.

It also says "grids are always square". Neither the example (16 rows of 15) nor our input (142 rows of 141) is, so nothing here relies on a shape. The rules speak of places, and the
rows may even have different lengths: a beam that would go where there is no place leaves the diagram.

## 2. The rules

```fable
prop Move(g : List<List<Cell>>)[from : Pos, to : Pos] {
    Fall<r : Nat, c : Nat>(free : IsTrue(isFree(nth2<Cell>(g, r, c))), there : IsTrue(isThere(nth2<Cell>(g, S(r), c))))
      -> Move(g)[MkPos(r, c), MkPos(S(r), c)]
  | ToLeft<r : Nat, c : Nat>(split : IsTrue(isSplitter(nth2<Cell>(g, r, S(c)))))
      -> Move(g)[MkPos(r, S(c)), MkPos(r, c)]
  | ToRight<r : Nat, c : Nat>(split : IsTrue(isSplitter(nth2<Cell>(g, r, c))), there : IsTrue(isThere(nth2<Cell>(g, r, S(c)))))
      -> Move(g)[MkPos(r, c), MkPos(r, S(c))]
}
```

Three ways a beam at one place goes on to another. `Fall`: from a place that isn't a splitter (`.` or the `S`) to the one below. `ToLeft` and `ToRight`: from a splitter to its
neighbours. A beam *reaches* a splitter (that is where it is counted) and doesn't fall from it. Each rule asks that the place it goes to is on the diagram, except `ToLeft`, where that
is automatic: the place left of column c + 1 is column c. Left of column 0 there is no `ToLeft` at all, since no c has `S(c)` = `Z`.

Why a `prop` with an index `[from, to]`, and not a function that computes where a beam goes? Because the puzzle states rules, not a procedure. Each constructor is one sentence of the
puzzle, and the side conditions are fields. Nothing computes a `Move`, so the order of the rules doesn't matter and no rule can be applied too often.

Where the beams are is the least set with the `S` that the moves keep:

```fable
prop Reach<A>(start : (A) -> Prop, step : (A, A) -> Prop)[x : A] {
    Begin<x : A>(s : start(x)) -> Reach<A>(start, step)[x]
  | Next<y : A, x : A>(from : Reach<A>(start, step)[y], st : step(y, x)) -> Reach<A>(start, step)[x]
}
```

```fable
function Entry(g : List<List<Cell>>) -> (Pos) -> Prop = (p : Pos) => IsTrue(isStart(atPos<Cell>(g, p)))
function Beam(g : List<List<Cell>>) -> (Pos) -> Prop = (p : Pos) => Reach<Pos>(Entry(g), Moves(g))[p]
```

A proof of `Beam(g)(p)` is a derivation: the way from the `S` to p, one move at a time. "Least" is built in: a place is in the set only if there is such a way. And "beams that meet are
one beam" needs no rule. The puzzle's "the two splitters create a total of only three tachyon beams" is about a set of places, and a set has each place once.

`Reach` is in [`lib/reach.fab`](../../lib/reach.fab), generic over the type of the things and over both the starts and the steps, which are predicates (`(A) -> Prop`, `(A, A) -> Prop`)
passed as parameters of the family, as `Adds(bad, from)` was on [2025 Day 2 part 2](../day02/README.md). Any reachability puzzle can use it: a maze, a graph, the states of a machine.

## 3. How many

```fable
prop Hit(g : List<List<Cell>>, p : Pos) { MkHit(split : IsTrue(isSplitter(atPos<Cell>(g, p))), beam : Reach<Pos>(Entry(g), Moves(g))[p]) }
data Answer(text : List<String>) { MkAnswer(m : Manifold(text), n : Int, erased ok : HowMany<Pos>(Hits(rowsOf(text, m)), n)) }
```

A split is a splitter that a beam reaches. Each reached splitter splits one beam: two beams that arrive at it from above are the same beam, and a splitter has only one place above it.
The answer is the number of such places, as a `HowMany` ([`lib/howmany.fab`](../../lib/howmany.fab), [2025 Day 4](../day04/README.md)): a list of exactly the hit splitters, each once,
whose length is n. The list is in the proof only.

## 4. The algorithm: a set of columns, row by row

**Follow every beam?** Each split makes two beams, so a program that follows beams one by one does twice the work after every splitter it meets. Counted that way, without merging,
5,748,679,033,029 beams would leave the bottom of our input. Merging them is the whole algorithm: what matters is *where* there is a beam, not how many arrived there.

**A set of columns.** Keep the columns where beams come down into the current row. In the row, mark those places; a marked splitter marks its two neighbours; every marked place that
isn't a splitter sends its beam on to the next row. One pass per row, O(rows × columns) in all, 20,022 places for our input. This is breadth-first search, with the rows as the
levels: every move goes one row down or stays in the row, so a row is finished before the next one starts.

```fable
effect function sweep(rows : List<List<Cell>>) -{IO}-> List<List<Bool>> {
  let down : List<Int> = Nil;
  let marks : List<List<Bool>> = Nil;
  for (row of rows) {
    const cells = arrayFromList(row)!;
    const w = arrayLength(cells)!;
    const here = arrayFill(w, false)!;
    for (let c = 0; c < w; c = c + 1) {
      if (isStart(Some(arrayGetOr(cells, c, Space)!))) { arraySet(here, c, true)!; }
    }
    for (c of down) {
      if (c < w) {
        arraySet(here, c, true)!;
        if (isSplitter(Some(arrayGetOr(cells, c, Space)!))) { arraySet(here, c - 1, true)!; arraySet(here, c + 1, true)!; }
      }
    }
    let next : List<Int> = Nil;
    for (let c = 0; c < w; c = c + 1) {
      if (arrayGetOr(here, c, false)! && !isSplitter(Some(arrayGetOr(cells, c, Space)!))) { next = Cons(c, next); }
    }
    down = next;
    marks = Cons(arrayToList(here)!, marks);
  }
  return reverse(marks);
}
```

Plain effectful code with an `Array` per row. `arraySet` out of range answers `false` and changes nothing, so the neighbours of a splitter at an edge need no test of their own.
Nothing here is trusted: the sweep's output is a hint, the *marks*, and the program doesn't count them itself.

## 5. The certificate: marks laid over the diagram

The marks go onto the diagram with `labelGrid` ([`lib/grid.fab`](../../lib/grid.fab), [2026 Day 10](../../2026/day10/README.md)): every place of the diagram gets the mark at the same
place, and a missing mark is no beam. The diagram's shape stays the diagram's, and `labelAt` proves that without the marks it is the diagram again. Then each place is tested with
its neighbours, by `allPass` ([`lib/around.fab`](../../lib/around.fab), 2025 Day 4 part 2). Only three of the eight are read: above, left and right.

```fable
function falls(o : Option<L>) -> Bool = both(lit(o), isFree(kind(o)))
function splits(o : Option<L>) -> Bool = both(lit(o), isSplitter(kind(o)))
function sideways(l : Option<L>, rt : Option<L>) -> Bool = splits(rt) ? true : splits(l)
function feeds(u : Option<L>, l : Option<L>, rt : Option<L>) -> Bool = falls(u) ? true : sideways(l, rt)
function fed(cell : Option<Cell>, u : Option<L>, l : Option<L>, rt : Option<L>) -> Bool = isStart(cell) ? true : feeds(u, l, rt)
```

`fed`: some rule puts a beam here. It is the `S`, or the place above is marked and lets the beam fall, or a neighbour is a marked splitter. The three are the three constructors of
`Move` (and `Begin`), read backwards: from the place a move goes *to*.

```fable
function reason(cell : Option<Cell>, u : Option<L>, l : Option<L>, rt : Option<L>) -> Bool =
  isStart(cell) ? true : falls(u) ? true : isSplitter(cell) ? false : sideways(l, rt)
function judge(o : Option<L>, u : Option<L>, l : Option<L>, rt : Option<L>) -> Bool =
  lit(o) ? reason(kind(o), u, l, rt) : not(fed(kind(o), u, l, rt))
```

The test: **an unmarked place is not fed** (the marks are closed under the rules), and **a marked place has a reason**. The reason is almost `fed`, with one difference: a beam that
comes sideways onto a *splitter* is no reason. Section 6 explains why that is needed.

## 6. The proof: exactly the beams

Two theorems in [`lib/reach.fab`](../../lib/reach.fab), each for any type, any starts, any steps and any set of marks M.

**Nothing missing.**

```fable
erased function reachIn<A>(start : (A) -> Prop, step : (A, A) -> Prop, M : (A) -> Prop,
    s : (x : A, h : start(x)) -> M(x), t : (y : A, x : A, m : M(y), st : step(y, x)) -> M(x),
    x : A, d : Reach<A>(start, step)[x]) -> M(x) =
```

If every start is marked (`s`) and every step from a marked place lands on a marked one (`t`), every place that can be reached is marked. The proof is an induction on the derivation:
`Begin` is `s`, `Next` is `t` after the induction hypothesis. The day proves `s` and `t` from the test (`closedStart`, `closedMove`): in each case a rule fires into the target, so
`fed` holds there, so the test says the target is marked. For `Fall` into the place below (r + 1, c), the place above is (r, c) by computation:
`nb(S(r), c, Up)` is `Some(MkPos(r, c))`, and `labelAt` moves the facts about the cell between the diagram and the marked diagram.

**Nothing made up.** Closed is not enough. Mark *every* place of the diagram, and the marks are closed, since every rule lands on a marked place. They are not the beams. So each mark
needs a reason: something marked one step before it. But that is not enough either. Take two splitters side by side with no beam near them:

```
...
.^^
```

Mark both. Each has a reason: the other one is a marked splitter next to it. Both reasons are circular, and the marks are wrong. The reasons have to *go somewhere*, back to the `S`.
That is what a rank does:

```fable
prop Before<A>(step : (A, A) -> Prop, M : (A) -> Prop, rank : (A) -> Nat, x : A) {
  MkBefore(y : A, m : M(y), st : step(y, x), less : IsTrue(natLt(rank(y), rank(x))))
}
```

```fable
erased function reachAll<A>(start : (A) -> Prop, step : (A, A) -> Prop, M : (A) -> Prop, rank : (A) -> Nat,
    why : (x : A, m : M(x)) -> Or(start(x), Before<A>(step, M, rank, x)),
    x : A, m : M(x)) -> Reach<A>(start, step)[x] =
```

If every marked x is a start, or has a marked y one step before it *with a lower rank*, every marked x can be reached. The proof is an induction on a bound of the rank
(`reachBelow`): a chain of reasons gets lower at every step, and a natural number can't get lower forever. Without `less` the lemma would be false, and the two splitters above are
the counterexample.

Our rank is twice the row, plus one if the place is not a splitter:

```fable
function rankOf(cell : Option<Cell>, r : Nat) -> Nat = succIf(not(isSplitter(cell)), dbl(r))
```

A move from above always goes up in rank, whatever the two places are (`downLt`: 2r + a < 2(r + 1) + b for any a, b ∈ {0, 1}). A move from a splitter to a place beside it goes from
2r to 2r + 1, unless that place is a splitter too: then it would stay at 2r. So `reason` refuses exactly that case, and `fromRight`/`fromLeft` prove the rank goes up with `sideLt`,
from the test's `isSplitter(cell) ? false : …`.

**The count.** `countPasses` ([`lib/around.fab`](../../lib/around.fab)) counts the places whose mark passes `counted`, a marked splitter, and `countIs` says that number is a
`HowMany` of those places, for any test and any grid. With the two theorems, a marked splitter is a hit splitter and the other way round, and `sameHowMany` changes the property:

```fable
erased function hitsIs(g : List<List<Cell>>, h : List<List<Bool>>, ok : IsTrue(allPass<L>(fits, labelGrid<Cell, Bool>(g, h))))
    -> HowMany<Pos>(Hits(g), countPasses<L>(counted, labelGrid<Cell, Bool>(g, h))) =
```

```fable
function certify(text : List<String>, m : Manifold(text), h : List<List<Bool>>) -> Option<Answer(text)> =
  whenTrue(allPass<L>(fits, labelGrid<Cell, Bool>(rowsOf(text, m), h)),
    (ok) => Some(MkAnswer(text, m, countPasses<L>(counted, labelGrid<Cell, Bool>(rowsOf(text, m), h)), hitsIs(rowsOf(text, m), h, ok))), None)
```

The test runs once, over the 20,022 places, with three neighbours each: O(rows × columns) like the sweep, and easier than solving, since it never follows a beam.

**What the test can't confirm.** A beam that comes sideways onto a splitter has no reason of lower rank, so the test refuses every diagram where a splitter is reached *only* that
way. The rules do give such a diagram a meaning: the beam is split again (`pairChain` is the derivation for `..S` over `.^^`). The certificate is sound, not complete: there the program
refuses instead of answering. In the puzzle's diagrams it never happens, since splitters are on every other row and never side by side. `reference/sweep.py` predicts each refusal from
the reference's set of reached places, and checks it both ways (section 9).

### Writing the proofs in the release

- **A hypothesis in an arm of a `switch` on a proof.** `reachIn`'s natural form, `Next<y, z>(from, st) => t(y, z, reachIn(…, y, from), st)`, is refused:
  ``totality error: `t` is applied in an `erased` argument but is not a named definition (it is a parameter or a projected local), …``. The induction takes the two hypotheses last,
  as a function (`reachInBy`, the goal lambda of [2026 Day 7](../../2026/day07/README.md)), and the arm applies them under the lambda.
- **The same for `rank`.** In `reachBelow` it is applied to the reason's y, inside a `switch` on the reason, a `prop`. That arm moved into `fromBefore`, which returns a lambda, and
  `Next` became a lemma (`nextOf`), since an argument of a `prop`'s constructor may not apply a parameter either.
- **`lower` is a reserved name**, also as a field: `less` it is.
- `closedMove` and `whyOf` take the move and the position apart, and return a function of the hypothesis that mentions them (`(m) => …`): a `switch` on a `prop` refines the goal, not
  the hypotheses.

## 7. Pinning the specification

The proofs say the program meets the specification. The pins say the specification is the puzzle's.

**The puzzle's own drawing.** It draws the beams of the example (`|`). The checker reads them as marks, and runs the test on them:

```fable
const drawnMarks : List<List<Bool>> = drawn(Nil, drawing);
const drawingIsExample : IsTrue(sameText(map(unbeam, drawing), exampleLines)) = trivial;
const drawingFits : IsTrue(allPass<L>(fits, labelGrid<Cell, Bool>(exampleRows, drawnMarks))) = trivial;
```

The drawing has no `|` on a splitter, so `drawn` marks a splitter when the place above it is `|` or the `S`; a wrong guess there
would be refused by the test like any other wrong mark. By `closedAll` and `justified`, marks that pass are exactly the places our rules reach. So this pin says: on the example, our three rules draw the puzzle's picture, beam for beam. A
wrong rule (beams that fall through splitters, a missing `ToLeft`) breaks it. Then 21 of the 22 splitters are marked:

```fable
const twentyOne : Id<Nat>[tallyGrid((x : L) => splits(Some(x)), labelGrid<Cell, Bool>(exampleRows, drawnMarks)), intToNat(21)] = Refl;
```

**Each rule on a small diagram**, with a derivation built by hand where there is a beam, and `closedAll` ruling out every derivation where there is none:

```fable
erased function smallHit() -> Hit(smallRows, MkPos(S(Z), S(Z))) = MkHit(smallRows, MkPos(S(Z), S(Z)), trivial, smallSplit())
erased function noneBelow(d : Beam(smallRows)(MkPos(S(S(Z)), S(Z)))) -> Absurd = closedAll(smallRows, smallMarks, trivial, MkPos(S(S(Z)), S(Z)), d)
const smallOne : Id<String>[reportOn(smallLines, small, smallMarks), "1"] = Refl;
```

`noneBelow` is "no beam under the splitter" as a theorem about every derivation: `closedAll` gives `IsTrue(lit(…))` of that place, the checker computes it to `IsTrue(false)`, which
is `Absurd`. `smallMissing`, `smallMadeUp` and `pairRefused` pin three refusals: marks that leave a beam out, marks that make one up, and the chain over two splitters side by side.
`noStart` and `twoStarts` pin `oneStart`, which no proof uses.

**What the pins cost.** `fable check` takes 21 s, 8 s without the pins. Most of the difference is the test of the drawing. The whole check with the example's pins (its reading, its one `S`,
the drawing and its test) took:

| | `fable check` |
|---|---|
| the test reads each neighbour with `nth` over the eight, once per rule (measured with the drawing's pins only) | 24 s |
| the test takes the eight apart once (`fits`, a `switch` per cell of the list) | 17 s |
| the same, with the example's rows and marks written out as literals | 12 s |

We kept the rows computed from the lines (`map(guess, exampleLines)`), since a literal of 240 cells can be mistyped and needs a pin of its own. The difference suggests that the checker
evaluates a computed `const` again at each use.

`countPasses` itself, run by the checker on the example, didn't finish in two minutes; `tallyGrid` counts without an accumulator and takes a second. And a pin of the theorem *at the
example*, `hitsIs(exampleRows, drawnMarks, drawingFits)` with the type written out, didn't finish in 100 s either. We guess the checker compared two copies of `countPasses(…)` over the example by running them, the
same trap as [2025 Day 1](../day01/README.md)'s "don't name a closed, expensive list in a type", but we didn't confirm it.

## 8. Try breaking it

Each variant was checked with `fable check`; none compiled.

| Change | Caught by | Message |
|---|---|---|
| a beam beside a splitter is a reason even on a splitter (`reason` without `isSplitter(cell) ? false :`) | the proof (`whyBy`) | `cannot unify IsTrue(reason(nth2<Cell>(g, r, c), …)) with IsTrue(isStart(…) ? true : falls(…) ? true : isSplitter(…) ? false : sideways(…))` |
| the rank is twice the row, nothing more | the proof (`fromLeft`) | `cannot unify IsTrue(natLt(succIf(not(isSplitter(…)), dbl(r)), …)) with IsTrue(natLt(rank(g)(MkPos(r, k)), rank(g)(MkPos(r, S(k)))))` |
| a marked place needs no reason (`lit(o) ? true : …`) | the proof (`fedMarks`) | `cannot unify IsTrue(judge(…)) with IsTrue(lit(…) ? reason(…) : not(fed(…)))` |
| closure forgets the splitter on the left (`feeds` without `splits(l)`) | the proof (`feedsSide`) | `cannot unify IsTrue(falls(u) ? true : sideways(l, rt)) with IsTrue(feeds(u, l, rt))` |
| count every marked place, not only splitters | the proof (`passSplits`) | `cannot unify Id<Bool>[passAt<L>(counted, Some<L>(x), ns), passAt<L>(…)] with Id<Bool>[…, splits(Some<L>(x))]` |
| skip the test: `hitsIs(…, trivial)` | the checker | `cannot unify Truth with IsTrue(allPass<L>(fits, labelGrid<Cell, Bool>(rowsOf(text, m), h)))` |
| print one more | the pin `smallOne` | `cannot unify … (that is, Id<String>["2", "2"], …) with … (that is, Id<String>["2", "1"], …)` |
| beams fall through splitters (`isFree` of a splitter is `true`) | the pin `drawingFits` | `cannot unify Truth with IsTrue(allPass<L>(fits, labelGrid<Cell, Bool>(exampleRows, drawnMarks))) (that is, Absurd, …)` |

The last one changes the specification and the test together, so every proof still holds: only a pin can tell that the rules are no longer the puzzle's. A bug in the sweep is no type
error at all, and needs none: without `arraySet(here, c + 1, true)!` the program prints `refused: the beams found don't fit the rules` on the example and on the input.

## 9. Running it

```
fable run 2025/day07/part1.fab 2025/day07/example      # 21
fable run 2025/day07/part1.fab 2025/day07/input        # 1587
scripts/run.sh 2025 7                                  # both JavaScript builds, timed
python3 2025/day07/reference/sweep.py                  # 300 random diagrams
```

In node, start-up included:

| Diagram | plain | `--opt` |
|---|---|---|
| ours, 142 × 141 | 0.10 s | 0.09 s |
| ours × 3 (stacked, the later `S`s blanked) | 0.18 s | 0.18 s |
| ours × 10 | 0.43 s | 0.46 s |
| 60,003 rows of 3 | 0.45 s | 0.43 s |
| 3 rows of 100,001 | 0.58 s | 0.53 s |

The reference takes 0.02 s on our input. Our time is the reading, the sweep, the test and the count, each a pass over the places; the two diagrams of one long dimension show that every
pass over a row or over the rows is a loop. `labelGrid` is computed twice, for the test and for the count (the optimized JavaScript calls it in both places); it is one more pass.

[`results.md`](results.md) has 16 cases three ways: all agree, and every answer is the reference's. The sweep draws diagrams of up to 10 × 12, half of them like the puzzle's (splitters on
every other row, never side by side) and half with splitters anywhere, plus diagrams with no `S`, two, ragged rows or a stray character. With 500 diagrams (seed 2): no difference; none
of the 204 puzzle-like ones refused; 65 of the 207 others refused, each predicted; all 48 with no `S` or two refused.

## What is *not* proven

- **The specification**: `Move` and `Entry` (with `isFree`, `isSplitter`, `isThere`, `isStart`), `Reach`, `Hit`, `HowMany` and `render` say what the puzzle says. They are short, and
  pinned against the puzzle's drawing and small diagrams.
- **That the test accepts the right marks.** The certificate is sound, not complete. It refuses diagrams where a splitter is reached only from the side; the sweep shows that this is
  the only case, on random diagrams, but no proof says so.
- **That the printer is unambiguous**: no two rows print as the same line.
- **Getting to the lines**: reading the file, and `exactLines`.
- **The compiler** and node.
