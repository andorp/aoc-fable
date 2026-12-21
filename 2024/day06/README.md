# 2024 Day 6: Guard Gallivant. Where she can be, as the least set the rules keep, proven from the step she first stood there

**Puzzle.** A map of floor (`.`), obstructions (`#`) and one guard, `^`. The guard follows a protocol: if there is something directly in front
of her, she turns right 90 degrees; otherwise she takes a step forward. How many distinct positions does she visit before she walks off the map?
In the example it is **41**.

Our input is 130 × 130 places with 822 obstructions. The Python reference ([`reference/part1.py`](reference/part1.py)) simulates her and
collects the positions in a set: 5,578 steps (140 of them turns), **4883** positions.

**Plan.**

1. Say where she can be without saying how to get there: a *state* is a place and a way she faces, and the states she can be in are the least
   set that holds the start and that the two rules keep. That set is never computed: it is an inductive relation, 2025 Day 7's `Reach`.
2. "Visited" is "she stands there facing some way", and "leaves" is "she is in a state with the map ending in front of her".
3. Walk the map in plain code with arrays, and write down, for each state, the step at which she first stood in it.
4. Test each place and its four neighbours: a marked state leads to a marked state (nothing missing), and every mark has a reason with an
   earlier step (nothing made up). Two theorems of [`lib/reach.fab`](../../lib/reach.fab) make the marks *exactly* the states she is in, and
   2025 Day 4's walk counts the places with a mark.
5. A loop is no answer, but it is proven too: closed marks, none of them facing off the map, mean she never leaves.

Today's ideas:

- **A simulation certified by its own trace.** The walk's step numbers are a rank: a mark whose reason has a smaller number can't be part of a
  made-up circle of marks that justify each other. Without the rank the test would pass a loop of marks drawn anywhere on the map.
- **"She never leaves" as a theorem from the same marks.** The marks of a walk that loops are closed under the rules as well; if none faces off the
  map, no state she is in does (`neverLeaves`). The refusal of a looping map is a proof, not the walk's word.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The map

```fable
data Cell { Floor | Block | Guard(facing : Dir) }
function arrow(d : Dir) -> String = switch d { Up => "^"; Right => ">"; Down => "v"; Left => "<"; }
function mark(x : Cell) -> String = switch x { Floor => "."; Block => "#"; Guard(d) => arrow(d); }
function render(row : List<Cell>) -> String = joinWith("", map(mark, row))
```

A place is floor, an obstruction or the guard, who stands on floor. `Dir` is [`lib/grid.fab`](../../lib/grid.fab)'s, from 2026 Day 9. The
puzzle only shows `^`, but it explains it as "facing up", so the map also reads `>`, `v` and `<`. Reading is [2026 Day 11](../../2026/day11/README.md)'s:
`guess` checks nothing (an unknown character becomes floor), and `readBack` keeps the rows only if they print back as the input's lines, so
`bad-char` is refused. Rows may differ in length; a place past the end of its row is off the map.

```fable
function oneGuard(rows : List<List<Cell>>) -> Bool = natEq(guards(rows, Z), S(Z))
data Lab(text : List<String>) { MkLab(read : Read<List<Cell>>(render, text), erased one : IsTrue(oneGuard(read.items))) }
```

"The current position of the guard" is one guard. The rules below would make sense of none or of several (a set of walks), so this is a check of
the puzzle's promise, carried as an erased field.

## 2. The specification: the states she can be in

```fable
data Stand { At(p : Pos, d : Dir) }
function ahead(g : List<List<Cell>>, p : Pos, d : Dir) -> Option<Cell> = nbAt<Cell>(g, nbP(p, d))
function startsAt(g : List<List<Cell>>, s : Stand) -> Bool = switch s { At(p, d) => facesAt(atPos<Cell>(g, p), d); }
```

```fable
prop Move(g : List<List<Cell>>)[from : Stand, to : Stand] {
    Turn<p : Pos, d : Dir>(blocked : IsTrue(isBlock(ahead(g, p, d))))
      -> Move(g)[At(p, d), At(p, turnRight(d))]
  | Forward<p : Pos, d : Dir, q : Pos>(next : Id<Option<Pos>>[nbP(p, d), Some(q)], free : IsTrue(isFree(atPos<Cell>(g, q))))
      -> Move(g)[At(p, d), At(q, d)]
}
```

The two sentences of the protocol, one constructor each. `Turn` needs something in front; `Forward` needs a place in front (`nbP` gives `None`
above the top row and left of the first column) that is floor on the map. When the map ends in front of her, neither applies, and a theorem says so:

```fable
erased function noMoveOut(g : List<List<Cell>>, p : Pos, d : Dir, out : IsTrue(isNone(ahead(g, p, d))), t : Stand, m : Move(g)[At(p, d), t]) -> Absurd =
```

`turnRight` and `turnLeft` are new in [`lib/grid.fab`](../../lib/grid.fab) (G8), with `rightLeft`/`leftRight` (one undoes the other, by
computation) and `nbReturns`: a step one way from the place a step the other way led to is back where it started.

```fable
function Patrol(g : List<List<Cell>>) -> (Stand) -> Prop = (s : Stand) => Reach<Stand>(Starts(g), Moves(g))[s]
prop Visited(g : List<List<Cell>>, p : Pos) { Seen(d : Dir, r : Reach<Stand>(Starts(g), Moves(g))[At(p, d)]) }
prop Leaves(g : List<List<Cell>>) {
  Exit(p : Pos, d : Dir, r : Reach<Stand>(Starts(g), Moves(g))[At(p, d)], out : IsTrue(isNone(ahead(g, p, d))))
}
```

`Reach` ([2025 Day 7](../../2025/day07/README.md)) is the least set closed under rules: a derivation is the start and a chain of moves. It says
nothing about time, order or how often a state is met. "Visited" is a position, so two states at one place are one position, and a place crossed
twice counts once without anyone de-duplicating: that is what `HowMany` over positions means. "Before leaving" is `Leaves`, a state she is in
with the map ending in front of her.

The rules are deterministic, so the states she can be in are the states of one walk. The specification doesn't need to know: it would
work for any rules, and so does the proof.

```fable
data Answer(text : List<String>) {
  MkAnswer(lab : Lab(text), n : Int, erased ok : HowMany<Pos>(Visits(rowsOf(text, lab)), n), erased gone : Leaves(rowsOf(text, lab)))
}
```

The answer proves both halves of the question: n positions are visited, and she leaves. The second one is not decoration. The step numbers of a
walk that loops pass the first test too (section 4), so without `gone` the program would print a count for a map with no answer.

## 3. The algorithm: the walk, with a mark per state

A state is one of four ways at one of the places, so she meets at most 4 · 16,900 states before one repeats; ours takes 5,578 steps. The
simulation is already linear, and nothing cleverer is needed for part 1. What matters is how it is written down:

```fable
data Walked { Out(steps : List<List<Steps>>, exit : Stand) | Loops(steps : List<List<Steps>>) }
```

```fable
const Steps : Type = Four<Option<Bin>>;
```

`walk` keeps the rows in arrays and, per row, an array of four marks per place (`Up`, `Right`, `Down`, `Left`). At each step it writes the step
number `t` into the current state's slot, unless it is already there: then the walk is in a loop, and it stops. Otherwise it looks at the place in
front: off the map, she leaves; `#`, she turns; floor, she steps. Afterwards the marks become a list of rows of `Four<Option<Bin>>` (`Four` is
from 2026 Day 12, `lib/grid.fab`), built from the back by two loops. The step count is a `Bin` ([`lib/bin.fab`](../../lib/bin.fab)), incremented by
`inc`, so that the proof can compare two of them with `binLt`, proven sound.

Each step is O(1), and the whole walk is O(places): building the arrays and the hint is a pass over the map, the walk at most four per place.

## 4. The certificate: a test of each place and its four neighbours

The marks are laid over the map with `labelGrid` (2026 Day 10), so a test sees each place's cell and its marks, and the same for its neighbours. The
test for one way d at a place x:

```fable
function onward(x : Option<L>, d : Dir, a : Option<L>) -> Bool =
  isBlock(kind(a)) ? isSome(stepAt(x, turnRight(d))) : (isFree(kind(a)) ? isSome(stepAt(a, d)) : true)
```

`onward` is **closure**: from a marked state the rules lead to a marked state. `a` is the place in front: an obstruction there and the state turned
right here must be marked; floor there and the same way there must be marked; off the map, nothing is asked.

```fable
function turned(x : Option<L>, d : Dir, t : Bin, f : Four<Option<L>>) -> Bool =
  both(before(stepAt(x, turnLeft(d)), t), isBlock(kind(pick<Option<L>>(turnLeft(d), f))))
function stepped(x : Option<L>, d : Dir, t : Bin, f : Four<Option<L>>) -> Bool =
  both(isFree(kind(x)), before(stepAt(pick<Option<L>>(opp(d), f), d), t))
function reason(x : Option<L>, d : Dir, t : Bin, f : Four<Option<L>>) -> Bool =
  facesAt(kind(x), d) ? true : (turned(x, d, t, f) ? true : stepped(x, d, t, f))
```

`reason` is **a reason, from an earlier step**: the state marked t is the start, or she turned here from the way to its left with something in
front that way and an earlier mark there, or she stepped here from the place behind, which has an earlier mark facing the same way, onto floor.

```fable
function wayBy(o : Option<Bin>, x : Option<L>, f : Four<Option<L>>, d : Dir) -> Bool = switch o {
  None => not(facesAt(kind(x), d));
  Some(t) => both(onward(x, d, pick<Option<L>>(d, f)), reason(x, d, t, f));
}
function fitsBy(x : Option<L>, f : Four<Option<L>>) -> Bool = allDirs((d : Dir) => wayOk(x, f, d))
function fits(y : L, ns : List<Option<L>>) -> Bool = switch sides<L>(ns) { MkFour(u, r, dn, l) => fitsBy(Some(y), MkFour(u, r, dn, l)); }
```

An unmarked state must not be the start. `fits` is the test that `allPass` (2025 Day 4 part 2's walk over every place with its eight neighbours) runs:
`sides` picks the four across the sides out of `around`'s ring, and `sidesIs`, both new in [`lib/around.fab`](../../lib/around.fab) (A6), says that
the neighbour across side d is the place at `nbP(p, d)`, four `Refl`s.

**Why the step numbers.** Closure alone allows too many marks: mark every state of the map and every rule leads to a mark. So each mark needs a
reason, but reasons alone allow a *made-up circle*: the marks of a loop drawn anywhere on the map (a square walk inside four obstructions, as on
`cases/loop`), each turned or stepped from the one before, are closed and all justify each other, and she never goes there. The step numbers break the circle. A reason must have a smaller
number, so following reasons back always ends, and it ends at the start. This is [`lib/reach.fab`](../../lib/reach.fab)'s `reachAll`, with the
rank `toNat` of the step. Section 8 deletes the comparison and shows where the proof stops.

The test is O(places): each place is tested once, with a constant amount of work for its four ways. It is no cheaper than the walk; it is
simpler, since it never follows her.

## 5. The proof: the marks are exactly the states she is in

**Nothing missing.** `reachIn` says that marks containing the start and closed under the rules hold at every state she can be in. Its two
hypotheses are the test read at one place:

```fable
erased function closedAll(g : List<List<Cell>>, h : List<List<Steps>>, ok : OK(g, h), s : Stand, r : Patrol(g)(s)) -> marked(g, h)(s) =
  reachIn<Stand>(Starts(g), Moves(g), marked(g, h), (x : Stand, hs : Starts(g)(x)) => closedStart(g, h, ok, x)(hs),
    (y : Stand, x : Stand, m : marked(g, h)(y), st : Move(g)[y, x]) => closedMove(g, h, ok, y, x, st)(m), s, r)
```

The work is in moving facts between the map and the labelled map. The test reads `kind(pick(d, round(g, h, p)))`, a neighbour of the labelled
place; the rules read `ahead(g, p, d)`, the map. One lemma connects them, by `sidesIs` and `labelAt`:

```fable
erased function aheadAt(g : List<List<Cell>>, h : List<List<Steps>>, p : Pos, d : Dir) -> Id<Option<Cell>>[kind(pick<Option<L>>(d, round(g, h, p))), ahead(g, p, d)] =
  trans(cong((z : Option<L>) => kind(z), sideAt(g, h, p, d)), kindNb(g, h, nbP(p, d)))
```

and `transport` carries any test of a cell across it (`fromAhead`, `toAhead`, `toCell`, `fromCell`). The turn case then reads the first arm of
`onward`'s conditional, with two new lemmas of [`lib/prop.fab`](../../lib/prop.fab):

```fable
erased function condThen(b : Bool, u : Bool, v : Bool, w : IsTrue(b ? u : v), hb : IsTrue(b)) -> IsTrue(u) {
  if (b) { return w; }
  return switch hb { };
}
erased function condElse(b : Bool, u : Bool, v : Bool, w : IsTrue(b ? u : v), eb : Id<Bool>[b, false]) -> IsTrue(v) {
  if (b) { return switch eb { }; }
  return w;
}
```

A step forward needs both: the place in front is free, so it is not blocked (`freeNotBlock`), so the first arm is skipped (`condElse`) and the
second taken (`condThen`). `isBlock(kind(a))` is an expression, not a variable, and an `if` on it would refine nothing; a lemma over the three
`Bool`s, called with the expressions, does the split once and for all.

**Nothing made up.** `reachAll` says that marks each having a reason, the start or a marked state of lower rank with a rule to it, are all
reachable. A reason the test found becomes one of the specification:

```fable
erased function turnTo(g : List<List<Cell>>, q : Pos, d : Dir, blocked : IsTrue(isBlock(ahead(g, q, turnLeft(d))))) -> Move(g)[At(q, turnLeft(d)), At(q, d)] =
  transport<Dir>((z : Dir) => Move(g)[At(q, turnLeft(d)), At(q, z)], rightLeft(d))(Turn(blocked))
```

`Turn` from the left way lands on `turnRight(turnLeft(d))`, which is d only after a split on d: `rightLeft` does it, and `transport` moves the
derivation. A step from behind is the same with `nbReturns`: the place behind is `nbP(q, opp(d))`, and a step forward from there is q. `fromBehind`
takes that place as a variable `o` with the equation `eo` (2026 Day 8's idiom for splitting on a computed `Option`): `None` is a place behind that
isn't on the map, where the test's `before` reads no mark and is `false`.

The test's three reasons are an "or" of three `Bool`s; `oneOf3` turns `IsTrue(a ? true : (b ? true : c))` into nested `Or`s, and `orCase`
picks the arm (2025 Day 4 part 2), the start going to `InL`, the others to `InR` of `Why`.

**Counting.** A place is counted if any of its four ways is marked:

```fable
function counted(y : L, ns : List<Option<L>>) -> Bool = anyFour(stepsOf(Some(y)))
```

and `countIs` (2025 Day 4) proves that `countPasses` counts the places that pass. Such a place is visited, since its marked way is reachable
(`justified`); a visited place is counted, since the state she is in is marked (`closedAll`). `sameHowMany` joins the two:

```fable
erased function visitsIs(g : List<List<Cell>>, h : List<List<Steps>>, ok : OK(g, h))
    -> HowMany<Pos>(Visits(g), countPasses<L>(counted, labelGrid<Cell, Steps>(g, h))) =
```

**She leaves.** The walk reports where it ended, and `exitOk` tests that this state is marked and has the map ending in front of her.
`leavesBy` turns that into `Leaves`, by `justified`: the exit is a state she is in.

**She never leaves.** A walk that loops has closed marks too: every state she is in is marked. If no marked way faces off the map, no state
she is in does, and `Leaves` is impossible:

```fable
function inside(x : Option<L>, f : Four<Option<L>>, d : Dir) -> Bool = isSome(stepAt(x, d)) ? isSome(kind(pick<Option<L>>(d, f))) : true
erased function neverLeaves(g : List<List<Cell>>, h : List<List<Steps>>, ok : OK(g, h), stay : IsTrue(allPass<L>(stays, labelGrid<Cell, Steps>(g, h))), l : Leaves(g)) -> Absurd = switch l {
  Exit(p, d, r, out) => someNone(ahead(g, p, d), stillOn(g, h, stay, p, d, closedAll(g, h, ok, At(p, d), r)), out);
}
```

The refusal of `cases/loop` is that theorem: `Trapped(text)` carries it as an erased field, and the program says "refused: the guard walks in a
loop and never leaves" only when it has one. For this half only closure is used, so the ranks don't matter; any closed set of marks that stays on
the map proves it.

## 6. The program

```fable
function certifyOn(text : List<String>, lab : Lab(text), h : List<List<Steps>>, exit : Stand, lg : List<List<L>>,
    erased e : Id<List<List<L>>>[labelGrid<Cell, Steps>(rowsOf(text, lab), h), lg]) -> Option<Answer(text)> =
  whenTrue(allPass<L>(fits, lg),
    (ok) => whenTrue(exitIn(rowsOf(text, lab), lg, exit),
      (x) => Some(MkAnswer(lab, countPasses<L>(counted, lg), visitsOn(rowsOf(text, lab), h, lg, e, ok), leavesOn(rowsOf(text, lab), h, lg, e, ok, exit, x))), None), None)
```

The labelled map is built once and passed with the erased equation that says what it is ([2025 Day 8](../../2025/day08/README.md)); `visitsOn`
and `leavesOn` move the theorems along it. Written as `labelGrid(…)` in the two tests and the count, it was built three times: a profile of a
1000 × 1000 map put `labelGrid` and `labelRow` at 12% of the run, and the change took it from 2.6 s to 2.2 s. In the optimized bundle the
proofs are gone: `MkAnswer = (lab, n) => …`, `MkTrapped = (lab) => …`, and `certifyOn(text, lab, h, exit, lg)` has no `e`.

A bug in the walk is a refusal: "refused: the walk found doesn't fit the rules". Section 8 has three.

## 7. Pins

The proofs say that the program meets the specification as written. The pins say that the specification is the puzzle's:

- `exampleRead`, `exampleOne`: the example's rows print back as its lines, with one guard.
- `exampleFits`, `exampleOut`, `exampleLeaves`: the marks of the example's walk (written out, 55 states, generated by the reference) pass the
  test, and the exit is one, so `visitsIs` applies and she leaves.
- `drawingIsMarked`: the places with a mark are the Xs of the puzzle's last drawing, place by place, and `fortyOne` counts 41 of them;
  `drawingIsExample` checks that the drawing is the example with Xs. Together: the specification visits exactly the puzzle's positions.
- `cornerWalk`, `cornerLeaves`: on `.#.` / `.^#` / `...` she turns right twice and steps down, written as a derivation by hand, with `Turn`,
  `Turn`, `Forward`, and the exit. `cornerTwo`: the program says 2 there. `noLeft`, `noBack`: she is never there facing left, nor below facing up,
  proven from the closed marks.
- `cornerMissing`, `cornerMadeUp`, `cornerNoExit`: marks with a state left out, marks with a state made up, and an exit with something in
  front of her, are refused.
- `ringNever`, `ringLoops`: on a 4 × 4 map she walks round a square for ever; the theorem says so, and the program refuses with the loop message.
- `noGuard`, `twoGuards`.

**The cost of a pin.** `certify` on the example would be the obvious pin, and it is expensive: `countPasses` on the 10 × 10 map costs the
checker 28 s, and naming `visitsIs` at the example, whose type holds that `countPasses`, 56 s. The pins run the tests (`exampleFits`: about 5 s)
and count the drawing instead (a structural `tallyGrid`, no accumulator, as 2025 Day 7 found). The test itself was 12 s before `fits` took the
neighbours apart once: passing `sides(ns)` on unevaluated made the checker read them again for every way. And the example's rows are written out,
since the checker doesn't share a `const`: `map(guess, exampleLines)` would be read again by every pin.

## 8. Try breaking it

Each variant was checked in the scratchpad.

| variant | caught by | error |
|---|---|---|
| no rank: `before` is `Some(s) => true` | `beforeLt` | ``cannot unify IsTrue(before(a, t)) with IsTrue(binLt(s, t))`` |
| `stepped` without `isFree(kind(x))` | `fromStep` | ``cannot unify IsTrue(stepped(here(g, h, q), d, t, round(g, h, q))) with IsTrue(both(isFree(kind(here(g, h, q))), before(…)))`` |
| `onward` asks nothing after an obstruction (`? true :`) | `forwardOf` | ``cannot unify IsTrue(onward(x, d, a)) with IsTrue(isBlock(kind(a)) ? isSome<Bin>(stepAt(x, turnRight(d))) : …)`` |
| `onward` asks the *left* turn (the rules still turn right) | `closedTurn` (without the pins; with them, `exampleFits` first) | ``cannot unify IsTrue(onward(here(g, h, p), d, …)) with IsTrue(isBlock(…) ? isSome<Bin>(stepAt(here(g, h, p), turnRight(d))) : …)`` |
| she turns left everywhere: `turnRight` and `turnLeft` swapped in the specification, the test and the program | only the pins: `exampleFits` | ``cannot unify Truth with OK(exampleRows, exampleSteps) (that is, Absurd, within the printer's evaluation budget)`` |
| `counted` counts the `Up` marks only | `seenCounted` | ``cannot unify IsTrue(anyFour(stepsOf(Some<L>(y)))) with IsTrue(passAt<L>(counted, Some<L>(y), around<L>(labelGrid<Cell, Steps>(g, h), p)))`` |
| no test: `trivial` for `ok` | `certifyOn` | ``cannot unify Truth with IsTrue(allPass<L>(fits, lg))`` |
| the exit not tested: `trivial` for `x` | `certifyOn` | ``cannot unify Truth with IsTrue(exitIn(rowsOf(text, lab), lg, exit))`` |
| `exitIn` forgets the map's end in front | `leavesBy` | ``cannot unify IsTrue(exitOk(g, h, At(p, d))) with IsTrue(both(isSome<Bin>(stepAt(here(g, h, p), d)), isNone<Cell>(ahead(g, p, d))))`` |
| a loop without `stays` (`whenTrue(true, …)`) | `neverOn` | ``cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allPass<L>(stays, lg))`` |
| `inside` always `true` | `stillOn` | ``cannot unify IsTrue(inside(here(g, h, p), round(g, h, p), d)) with IsTrue(isSome<Bin>(stepAt(here(g, h, p), d)) ? … : true)`` |
| the walk steps on after a turn | the certificate, at run time | `refused: the walk found doesn't fit the rules`, on the example and the input |
| the walk turns left | the certificate | the same refusal |
| the walk doesn't count up (`t = inc(t)` left out) | the certificate | the same refusal: every reason now has the same number |

Ten of the first eleven are type errors in the proof that relies on what was changed. `stepped` without "onto floor" is a real hole: a mark on an obstruction,
with the place behind marked, would count a `#` as visited. The fifth variant is the one the proofs can't see: turning left is a consistent
world, and specification, test and program agree on it. With the pins deleted it checks; with them, `exampleFits` refuses the example's marks, and with the example's pins deleted
`cornerTwo` is reported next (the program refuses the corner map's right-turn marks). The last three are bugs of the walk, which is not trusted: the test fails and nothing is printed.

`cases/corner` is the one case with a double turn (she turns twice on the spot). Our input has 140 turns and none of them is double, so a walk
that turned and stepped in one go, a plausible bug, would still be right on the input, but the certificate refuses it there anyway, since the marks
it leaves have a turned state with no step of its own.

## 9. Running it

```
fable run 2024/day06/part1.fab 2024/day06/example     # 41
fable run 2024/day06/part1.fab 2024/day06/input       # 4883
scripts/run.sh 2024 6 1                               # both bundles, timed
python3 2024/day06/reference/sweep.py                 # 300 random maps and ten spirals against the reference
python3 2024/day06/reference/gen.py spiral 1000       # a long walk: 498,003 positions
```

`fable check` takes about 24 s, 11 s of it without the pins (most of that the imported `lib/` modules); `fable run` pays the same before it starts.

Both bundles take about 0.1 s on the input. The input stacked is no larger test (several guards), so [`reference/gen.py`](reference/gen.py)
draws an outward spiral, a walk that visits about half of an N × N map with two turns per leg: 0.5 s at 400 × 400 (79,203 positions) and 2.2 s at
1000 × 1000 (498,003 positions, a million places), in both bundles. `gen.py ring 1000` traps her on a square along the border of a million places:
the loop is proven in 2.2 s, since the hint and the tests cover the whole map however short the walk. A profile of the spiral (before the change of section 6) put 44% of the
time in the garbage collector: the hint is a list of a million `Four`s, and the labelled map another, which the test and the count walk once each.

The cases in [`cases/`](cases/) are a loop, the double turn (2), a guard facing left (3), rows of different lengths (3), a blank row, a guard at the
edge (1), an unknown character, none or two guards, and an empty input. [`results.md`](results.md) has each under `fable run` and both bundles: they
agree. The sweep ([`reference/sweep.py`](reference/sweep.py)) draws maps of up to 14 × 14, a third ragged, with one guard facing any way, at three
densities, and ten spirals: on 310 maps with each of three seeds, 303, 305 and 304 were answered and 7, 5 and 6 were loops, refused by all
three; no wrong number and no other refusal.

## What is *not* proven

- **The specification**: `Starts`, `Move`, `Visited`, `Leaves`, `isBlock`, `isFree`, `facesAt`, `turnRight` and `nbP`. They are short, and pinned on the
  puzzle's example and drawing and on two small maps (section 7); a world where she turns left is caught only by the pins.
- **The reading**: `render`, `exactLines`, `charsOf`, and reading the file. An unknown character is refused, a missing guard or a second one too.
- **That the marks pass.** The certificate is sound, not complete: if `walk` were wrong, the program would refuse a map it should answer. The
  sweep, the cases and the spirals saw no such refusal.
- **That a loop is recognized.** The loop message is printed only with a `Trapped` proof, so it is never the walk's word. What is not proven is
  the other direction: that the marks of an honest walk that loops pass `fits` and `stays`. Like the answer's certificate, this one is sound, not
  complete.
- **That `walk` ends.** It is a `while` loop, untrusted, with no measure. A walk that didn't stop would give no answer, never a wrong one (it
  stops at the latest when a state repeats, after at most four steps per place).
- **The compiler** and node.

# Part 2

**Puzzle.** Put one new obstruction somewhere so that the guard walks in a loop for ever. It must go on floor, not where she stands. How many
places would do? In the example, **6**. On our input the reference ([`reference/part2.py`](reference/part2.py)) prints **1655**. Its brute
force, which blocks each of the 16,077 floor places and walks her step by step, gives the same number in 42 s. Its fast version starts each walk
where she would first step onto the place, and jumps from obstruction to obstruction with a binary search.

**What carries over, and what doesn't.** Part 1 proved where she can be on *one* map. Part 2 asks about 16,077 maps, one per floor place, and the
count needs every one of them settled both ways: the places that trap her are counted, and every other place must be proven *not* to. A loop is
easy to certify: a cycle of states she reaches. Leaving is easy too: a path to the edge. The question is how to settle 16,077 maps in well under a
second, and with what proofs.

**Plan.**

1. The specification is part 1's, on another map: a place is `Stuck` when it is floor and, with a block there (`put`), she never `Leaves`.
2. Every place gets a *verdict* with its proof: holds, lacks, or open (a refusal). A loop that counts the verdicts, over a list of every place
   once, is proven to give exactly the number of places with the property (`countVerdicts`, new in [`lib/howmany.fab`](../../lib/howmany.fab) M6).
3. A floor place that part 1's marks never reach changes nothing: every state of the old map is a state of the new one, so she still leaves. One
   theorem, from part 1's closed marks, settles 11,195 of the 16,077 floor places at O(1) each.
4. On the 4,882 places of her walk, she walks the new map one straight run at a time. A table of runs (where she stops, walking straight on
   from every place in every way) is tested once against the map. Then a leg of the walk is decided in O(1), and proven step by step by an
   erased induction along the run.
5. A walk that comes back to a state proves she never leaves: the rules allow one move per state, so from her start she can only go round the
   cycle (`trapped`, new in [`lib/reach.fab`](../../lib/reach.fab) H4).

Today's ideas:

- **A count of a property decided place by place.** `Verdict<A>(P, x)` carries a proof that `P(x)` holds or a refutation, and `countVerdicts`
  turns a walk over a list into a `HowMany`. The list need not be computed by anything proven, only shown to hold each place once and to hold
  every place with the property.
- **A theorem instead of 11,195 simulations.** "Off her walk, nothing changes" is `reachIn` applied to the pair (reached on the old map,
  reached on the new one): every step of the old map is a step of the new one, unless it enters x, which no marked state does.
- **A loop from a cycle, for a deterministic system.** If every state has at most one move (`Functional`), every start reaches e and e
  returns to itself, then every state she can be in is on that path or that cycle, so each has a move: none faces off the map.
- **Jumps proven by erased induction.** The run table makes a leg O(1) at run time. The proof that she really walks that run, step by step,
  is an erased recursion that the JavaScript never sees.

## 10. The specification: one more obstruction

```fable
function put(g : List<List<Cell>>, x : Pos) -> List<List<Cell>> = setAt<Cell>(g, x, Block)
```

```fable
function Stuck(g : List<List<Cell>>) -> (Pos) -> Prop =
  (x : Pos) => And(IsTrue(isFloor(atPos<Cell>(g, x))), (l : Leaves(put(g, x))) -> Absurd)
```

```fable
data Answer2(text : List<String>) {
  MkAnswer2(lab : Lab(text), n : Int, erased ok : HowMany<Pos>(Stuck(rowsOf(text, lab)), n))
}
```

`setAt` is new in [`lib/grid.fab`](../../lib/grid.fab) (G9), with what it does as an equation: `atSetIs` says that the cell at q of the new
grid is a block if q is x and there was a cell there, and the old cell otherwise. It is proven from `nthSet` (a list lemma, new in
[`lib/list.fab`](../../lib/list.fab)) and holds off the map too, where nothing changes (`refill` of `None` is `None`, [`lib/option.fab`](../../lib/option.fab)).
`isFloor` is the puzzle's "can't be placed at the guard's starting position", and a little more: an obstruction already there is no new one.

`Stuck(g)` is a predicate, so `Answer2` counts with 2025 Day 4's `HowMany`. The number printed is the one the specification allows
(`printed2`, `oneHowMany`), and `Leaves` is part 1's: "she never leaves" is `Leaves(…) -> Absurd`, a function no program runs.

## 11. Three kinds of place, one verdict each

```fable
data Verdict<A>(P : (A) -> Prop, x : A) { Holds(erased yes : P(x)) | Lacks(erased no : (h : P(x)) -> Absurd) | Open(why : String) }
```

A `Verdict` is a proof that P holds at x (`Holds`), a refutation (`Lacks`), or a reason to refuse (`Open`), and `countVerdicts` asks one per
element of a list:

```fable
function countVerdicts<A, H>(erased P : (A) -> Prop, decide : (h : Option<H>, x : A) -> Verdict<A>(P, x), xs : List<A>, hs : List<H>,
    erased once : Distinct<A>[xs], erased cover : (x : A, h : P(x)) -> Elem<A>[x, xs]) -> CountOf<A>(P) =
```

Its loop keeps what it has seen newest first, and `reverseOnto(seen, rest)` is the list at every step by computation. The invariant is a
`HowMany` of the places with P *among those seen*, so at the end `cover` turns it into one of all of them. The hints (`hs`, one per element)
are passed to `decide` and trusted for nothing. The list here is lib/around.fab's `scanGrid` of every place, with `gridOnce` for "each once"
and `gridEvery` for "every place on the map". A place with `Stuck` is floor, so it is on the map (`cover`).

`decideAt` then splits on the cell. Anything but floor is refuted by the `isFloor` half of `Stuck` (`notFloor`). Floor goes to `onFloor`, which
splits on part 1's marks.

## 12. Away from her walk, nothing changes

Part 1 proved the marks closed: every state she can be in is marked (`closedAll`). A floor place x with no mark in any way is therefore never
stood on, and the steps that never enter x are the same on the new map:

```fable
function Both(g : List<List<Cell>>, x : Pos) -> (Stand) -> Prop = (s : Stand) => And(Patrol(g)(s), Patrol(put(g, x))(s))
```

`transfer` applies part 1's `reachIn` to `Both`. The start is a start of the new map (`startStays`: x is floor, so she isn't there). A turn is
still a turn, since a block stays a block (`blockAhead`). A step forward into q is still allowed, since q is marked (closed), so it isn't x
(`notThere`), and away from x the map is the same (`freeStays`, from `atSetApart`). Then `leavesStays` carries part 1's exit over: she
leaves the new map at the same place, since off the map stays off the map (`noneAhead`). 11,195 of our 16,077 floor places are settled by one
look at their four marks and this theorem. The simulation it replaces would be 11,195 walks of the whole route.

The theorem is about the map with x blocked. It needs no claim about her new walk. Part 1's certificate (`okOn`, `leavesOn`, exported for
this) is run once and reused for every place.

## 13. Runs: where she stops, walking straight on

On her walk the new block matters, and her new walk must be proven. Step by step that is up to 4 · 16,900 steps per place. The standard
technique is to move by jumps: from a state, she walks straight to the place before the next obstruction, or off the map. We precompute that
for every place and way, as a label laid over the map (part 1's `labelGrid`):

```fable
data Run { MkRun(stop : Pos, k : Nat, off : Bool) }
```

`k` is the number of steps to `stop`, and `off` says whether the map ends in front of the stop (else an obstruction stands there). Like part 1's
marks, the labels are a hint tested place by place against the neighbour in that way:

```fable
function runOk(o : Option<Run>, n : Option<L2>, d : Dir) -> Bool = switch o {
```

A run of no steps has the map's end or an obstruction in front, as `off` says. A longer one has a free neighbour whose run that way has the
same stop, one step shorter. And a run of no steps stops where it is (`stopOk`, a `gridIx` test, since it needs the position). From these,
`runStep` gives the next place of a run with its label, and `runEnd` what is in front at its end.

One more fact is needed, and it is about the table, not the map. **Two places with the same stop and the same number of steps left are one
place** (`runInj`): by induction on k, the places in front are one place, and a step can be taken back (`nbBack`, from
`nbReturns`, lib/grid.fab G8, written for part 1). That is what lets a label say where x is on a run without looking at the run.

## 14. Legs: is the new block on her way?

x is on the run from p exactly when x's own run that way has the same stop and fewer steps left:

```fable
function hitBy(b : Bool, kx : Nat, k : Nat) -> Bool = b ? natLt(kx, k) : false
```

Two labels and two comparisons decide it. Both outcomes are proven by an induction along the run that only the checker runs:

- **The run misses x** (`walkFree`, ending in `RanTo`): every place of the run is free on the new map, since a place that were x would have x's
  label, and the test would have found it (`notXFree`). She walks to the stop, and what is in front there is what was.
- **The run meets x** (`walkHit`, ending in `HitAt`): she walks until the place whose number of steps left is x's plus one. The place in front
  of it has x's stop and number, so by `runInj` it *is* x, and she turns there (`hitTurn`). The place where she turns is computed from x, one
  step back (`nbP(x, opp(d))`), so the program needn't know how far she walked.

A leg (`legAt`) returns `Gone` with an `Escape` (a path to a state facing off the new map), `Onto` with a `Path1` (a path of at least one
move to the next state), or `Lost` when labels are missing (a refusal). The paths are `prop`s, new in lib/reach.fab: `Path` (none or more
moves) and `Path1`, with `pathJoin`, `pathSnoc`, `pathReach`. In the JavaScript a leg is

```
function legRun(x, p, d, stop, k, off, rest, sx, kx, ox) {
  {
    const $sw = decideBool(hitBy(posEq(sx, stop), kx, k));
```

with every proof gone, and `walkFree`, `walkHit`, `runInj` absent.

**The route.** Until the new block is on her way, she walks part 1's walk. `routeFrom` lays its legs out once, each with its run's label and
an erased proof that it is the label. A candidate's walk takes them in order until one meets x, and looks up labels after that: 74% of the
418,142 legs on our input come from the route. A leg's next leg starts where it turns, which `Route`'s index says:

```fable
  | RLeg(p : Pos, d : Dir, stop : Pos, k : Nat, off : Bool, erased e : Id<Option<Run>>[runIn(here2(g, J, p), d), Some(MkRun(stop, k, off))],
```

## 15. Leaving, and never leaving

Leaving is a path from her start to an `Escape` (`leavesOf`): `pathReach` makes the end reachable, and its state faces off the map.

Never leaving is lib/reach.fab's new theorem:

```fable
erased function trapped<A>(start : (A) -> Prop, step : (A, A) -> Prop, e : A, once : Functional<A>(step),
```

with the rules' determinism stated in Leibniz's form, since a `prop` eliminates only into a proposition (2025 Day 11):

```fable
function Functional<A>(step : (A, A) -> Prop) -> Prop 1 =
```

`Prop 1`, not `Prop`: the type quantifies over every predicate `P : (A) -> Prop`, so it lives one universe up (the universes are
predicative, Hitchhiker §9). Written `-> Prop`, it is
`cannot unify Prop 1 with Prop`. If every start has a path to e, e has a path of at least one move back to e, and each state has at most one
move, then every state reached is on that path or that cycle, so it has a move (`Goes`). A state facing off the map has none (part 1's
`noMoveOut`), so she never leaves (`trappedExit`). The proof is `reachIn` with the invariant "has a path to e": it holds at the
starts, and a step keeps it, since by `once` the step taken is the path's first (at e itself, the cycle's first).

The day proves `moveOnce`, that part 1's `Move` is functional on any map: two `Forward`s go to one place (`someInj`), and a `Turn` and a
`Forward` can't both apply (`blockFree`). Every start of the new map is hers: a `gridIx` test that every guard on the map is at her place,
facing her way (`guardsAt`), run once.

The hint for a cycle is `Cycles(j, m)`: j legs to a state e, then m legs back to e, compared with `sameStand`, proven sound (`standSound`).

## 16. The program

`plan` is plain code with arrays. It computes the run table by one sweep per way, from the side she walks towards (a run is its neighbour's
plus one step), in O(places). Then, for each of the 4,882 candidates, it walks with jumps and stamps every state with the candidate's number and
the leg, so a state met again gives `Cycles(j, m)` and an edge gives `Exits(n)`: O(legs), 418,142 on our input, 155 at most. It walks the
same legs as the proven walkers, and nothing it says is believed. A wrong hint makes the walker fall short or overshoot, and the place is
refused. The walk is capped at 4 · places legs: a run table wrong by one (each run two steps too long) made the hint walk off the arrays
and loop for ever, before the test of the table could refuse it.

The certificate's order is part 1's certificate (her marks closed, her exit), her start and its uniqueness, the run table's two tests, the
route, and then `countVerdicts`. Every test is O(places), and a verdict is O(legs) on the walk and O(1) elsewhere.

**Natural numbers built once.** Stops, step counts and leg counts are `Nat`s, unary. Built per hint with `intToNat`, the leg counts of the
spiral below took 1.5 GB at 410 × 410; taken from one array of every number up to the number of states (`nats`, whose entries share their
tails), 588 MB.

Both bundles take 0.6 s on the input, about what the same algorithm without proofs took (0.61 s, a skeleton we timed first). The input
stacked has several guards, so [`reference/gen.py`](reference/gen.py)'s spiral is the large test: every place of her walk is a candidate, and
each candidate's walk goes round most of the spiral, O(n) legs for O(n²) candidates. At 130 × 130 (1,953 places trap her) 0.75 s, at 225 × 225
(6,050) 2.6 s, at 410 × 410 (20,503) 18.5 s, in both bundles. The reference's jumps take 0.18 s, 1.2 s and 15.8 s there. A profile at 225
puts 26% of the time in `legRun` itself, which compares the stops with `posEq` and the steps left with `natLt`, both on unary numbers
(O(n) per leg). We haven't measured what binary comparisons would save there; on the input the whole run is already the skeleton's time.

## 17. Pins (part 2)

What part 2 adds to the specification is `put` and `isFloor`. The rules and `Leaves` are part 1's, pinned there.

```fable
const putPinned : Id<List<String>>[map(render, put(smallRows, MkPos(S(Z), S(S(Z))))), Cons(".#.", Cons(".^#", Nil))] = Refl;
const putOffMap : Id<List<String>>[map(render, put(smallRows, MkPos(S(S(Z)), Z))), Cons(".#.", Cons(".^.", Nil))] = Refl;
```

A `put` that swapped row and column fails `putPinned`, and also `putIs`'s proof. Only the pin is reported, until the pins are deleted
(the gotcha of 2026 Days 8 and 9). `floorOnly` pins that only floor counts. The pins cost no measurable check time.

## 18. Try breaking it (part 2)

Every variant below was checked in the scratchpad (`fable check`, then `fable run` on the example and the input when it checks):

| variant | result |
|---|---|
| the run test doesn't compare the neighbour (`S(k1) => true`) | `cannot unify IsTrue(runOk(Some<Run>(MkRun(stop, S(k), off)), …)) with IsTrue(sameRun(runIn(…), stop, k, off))` in `runStep` |
| `hitBy` with `natLeq` for `natLt` (x one step further counts as met) | `cannot unify Id<Bool>[hitBy(b, kx, S(r1)), false] with Id<Bool>[natLt(kx, S(r1)), false]` in `hitDown` |
| `stopHere` accepts any stop | `cannot unify IsTrue(stopHere(r, c, Some<Run>(MkRun(stop, Z, off)))) with IsTrue(posEq(stop, MkPos(r, c)))` |
| `guardIs` accepts any guard | `cannot unify IsTrue(guardIs(p0, d0, r, c, Guard(e))) with IsTrue(both(posEq(MkPos(r, c), p0), eq(e, d0)))` |
| `sameStand` compares places only | `cannot unify IsTrue(sameStand(At(p, d), At(q, e))) with IsTrue(both(posEq(p, q), eq(d, e)))` |
| an off-path place settled without its marks (`trivial` for `unOf(…)`) | `cannot unify Truth with IsTrue(unmarked(here1(g, h, x)))` |
| `Stuck` without `isFloor` | `cannot unify Stuck(g)(x) with And(IsTrue(isFloor(…)), …)` in `notFloor` |
| the plan: runs one step too long | `refused: a run doesn't fit the map` (after the cap of section 16; before it, a hang) |
| the plan: a cycle one leg too long | `refused: she doesn't come back where the hint says` |
| the plan: x met only before the last step of a run (`t < k`) | `refused: she doesn't leave after the legs the hint says` |
| the plan: no hint for row 0 | `6` on the example (no candidate there), `refused: the hint skips a place of her walk` on the input |

The cases [`cases/trap-front`](cases/trap-front) (the block right in front of her start, 1), [`trap-double`](cases/trap-double) (a loop with a
double turn, 1), [`trap-ragged`](cases/trap-ragged) (rows of different lengths, 1) and [`trap-many`](cases/trap-many) (4) were drawn by a search
over small random maps for those features. Part 1's cases give 0 or part 1's refusals; a map she never leaves is refused (`cases/loop`), since
part 1's certificate is what settles the places off her walk.

## 19. Running it (part 2)

```
fable run 2024/day06/part2.fab 2024/day06/example     # 6
fable run 2024/day06/part2.fab 2024/day06/input       # 1655
scripts/run.sh 2024 6 2                               # both bundles, timed
python3 2024/day06/reference/sweep2.py                # random maps: the brute force, the fast reference and both bundles
```

`fable check` takes 30 s, most of it part 1 with its pins, checked again on import; against a copy of part 1 without its pins, 11.5 s.
The walkers (`escapes`, `toLoop`, `cycleOn`) and `countVerdicts`' loop are `while (true)` loops in both bundles. `routeFrom` is a plain recursion
under a constructor, as deep as part 1's walk has legs (141 on the input).

The sweep ([`reference/sweep2.py`](reference/sweep2.py)) draws part 1's random maps and ten spirals, and compares the brute force, the fast
reference and both bundles: on 310 maps (seed 1) 303 were answered, 32 with a place that traps her, and 7 were loops refused by all; on 510 (seed
7) 503 answered, 48 with such a place, 7 loops. No wrong number and no refusal.

## What is *not* proven (part 2)

- **The specification** of part 1, and `put` and `isFloor` (pinned, section 17).
- **That the certificate passes** (completeness). Part 1's certificate must pass, so a map she never leaves is refused, though part 2's question
  makes sense there. The plan must give hints the walkers accept. The sweep, the cases and the spirals saw no refusal of a map she leaves.
- **That `plan` ends.** It is plain code with `while` loops; its hint walk is capped, its sweeps are bounded `for` loops.
- The reading, the compiler and node, as in part 1.
