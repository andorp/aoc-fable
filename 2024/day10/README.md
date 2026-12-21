# 2024 Day 10: Hoof It. Every 9 a trailhead reaches, as marks proven exactly the paths read backwards, and a sum of counts as a relation

**Puzzle.** A topographic map gives a height from 0 to 9 at each position. A hiking trail starts at 0, ends at 9, and goes up by exactly 1
at each step, up, down, left or right. A trailhead's score is the number of 9s it reaches by such trails; the answer is the sum of the scores
of all trailheads. In the 8 × 8 example the nine trailheads score 5, 6, 5, 3, 1, 3, 5, 3 and 5: **36**.

Our input is 58 × 58, with 317 zeros and 267 nines. The Python reference ([`reference/part1.py`](reference/part1.py)) searches from every 0 in
reading order and counts the 9s among the cells it reaches: **760**.

**Plan.**

1. Say what a trail is without walking it: a step is a `Climb` (a neighbour, one higher), a trail is a `Path` of steps (2024 Day 6's
   [`lib/reach.fab`](../../lib/reach.fab)), and a 9 at the end of a trail from z is a `Peak` of z. A score is "how many peaks"
   ([`lib/howmany.fab`](../../lib/howmany.fab), 2025 Day 4), and the answer is the sum of the scores over the trailheads, as a relation.
2. Compute, in plain code, the list of 9s reachable from *every* position, from the top down: a 9 reaches itself, a position of height k reaches
   what its neighbours of height k + 1 reach.
3. Lay the lists over the map and test each position with its four neighbours: nothing missing, nothing made up, nothing twice.
4. Prove that the lists that pass are exactly the peaks. The paths to one 9, read backwards, are a `Reach` from that 9 by steps down, so 2025 Day
   7's two theorems apply: closed marks hold everything reached, and marks with a reason of lower rank are all reached.

Today's ideas:

- **"Reachable from" as "reached backwards".** A trail goes up from z to n; the marks are attached to the 9s. Turning every step round
  (`Reversed`, new in `lib/reach.fab`) makes "z has a trail to n" a `Reach` from n, so a mark "n is in my list" is tested and proven like
  2025 Day 7's beams and 2024 Day 6's guard, with one goal per 9.
- **A rank that needs no hint.** The rank that breaks made-up circles of marks is the number of levels left above a position, 9 minus its
  height. Every step up lowers it, by a lemma over the 100 pairs of digits; the program computes nothing for it.
- **A sum of counts as a relation.** The answer adds a `HowMany` per trailhead. The release can't prove that a sum over a list depends only on
  the summands at the list's members, so the total is stated as `Counts` (new in [`lib/pairs.fab`](../../lib/pairs.fab)), one count per key,
  with a theorem that it allows one sum.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The map

The map is rows of tiles. The puzzle's small examples have "impassable tiles", written `.`, so a tile is a height or impassable:

```fable
data Tile { Level(h : Digit) | Impassable }
```

```fable
function mark(t : Tile) -> String = switch t { Level(d) => showInt(digitInt(d)); Impassable => "."; }
function render(row : List<Tile>) -> String = joinWith("", map(mark, row))
```

As since 2026 Day 11, the parser is not trusted: `guess` reads a line with no checks at all, and `readBack` keeps the rows only if they print
back as the input's lines. A character that is neither a digit nor `.` becomes an impassable tile, which prints as `.`, so the line is refused:

```fable
function tileOf(s : String) -> Tile = switch digitOf(s) { None => Impassable; Some(d) => Level(d); }
function guess(line : String) -> List<Tile> = map(tileOf, charsOf(line))
```

Rows may be ragged: a position past the end of its row has no tile, like one off the map.

## 2. The specification: trails, peaks and scores

The heights, and the step, written as the puzzle says them ("starts at height 0, ends at height 9, and always increases by a height of
exactly 1 at each step"):

```fable
function isFoot(t : Tile) -> Bool = heightIs(Some(t), 0)
function isTop(o : Option<Tile>) -> Bool = heightIs(o, 9)
function rises(a : Option<Tile>, b : Option<Tile>) -> Bool = switch a {
```

`heightIs(o, k)` is false off the map and on an impassable tile, so nothing rises to them or from them.

A step goes to a neighbour across one of the four sides (`nbP` from [`lib/grid.fab`](../../lib/grid.fab), which has no diagonals), and goes
up by one:

```fable
prop Climb(g : List<List<Tile>>, p : Pos, q : Pos) {
  MkClimb(d : Dir, e : Id<Option<Pos>>[nbP(p, d), Some(q)], up : IsTrue(rises(atPos<Tile>(g, p), atPos<Tile>(g, q))))
}
```

A trail from z is any number of such steps, 2024 Day 6's `Path` with `Climb` as the step. A peak of z is a 9 at the end of one:

```fable
prop Peak(g : List<List<Tile>>, z : Pos, n : Pos) {
  MkPeak(top : IsTrue(isTop(atPos<Tile>(g, n))), trail : Path<Pos>(Climbs(g))[z, n])
}
```

Nothing here says how to find a trail, or that a 9 reached twice counts once: the score of z is `HowMany<Pos>(Peaks(g)(z), s)`, a list of
exactly the positions that are peaks of z, none twice, of length s. Several trails to one 9 are one element of that list.

The trailheads are the zeros in reading order, `where` from `lib/grid.fab`:

```fable
function trailheads(g : List<List<Tile>>) -> List<Pos> = where<Tile>(isFoot, g)
```

The puzzle's "a trailhead is any position that starts one or more hiking trails" leaves out zeros that reach no 9. We keep them: their score is
0 and they add nothing (our input has none).

The sum is the last piece. "n is the sum over the trailheads of their scores":

```fable
function Total(g : List<List<Tile>>, n : Int) -> Type = Counts<Pos, Pos>(Peaks(g))[trailheads(g), n]
```

`Counts<A, K>(F)[ks, n]` is new in [`lib/pairs.fab`](../../lib/pairs.fab) (P14). It is a relation, with one constructor per key:

```fable
data Counts<A, K>(F : (K) -> (A) -> Prop)[ks : List<K>, n : Int] {
    NoKeys -> Counts<A, K>(F)[Nil<K>, 0]
  | AddKey<k : K, ks : List<K>, s : Int, m : Int>(here : HowMany<A>(F(k), s), rest : Counts<A, K>(F)[ks, m]) -> Counts<A, K>(F)[Cons<K>(k, ks), s + m]
}
```

Why not `sumOf(score, trailheads(g))`, with the count of each trailhead a `HowMany`? Because the count in our proof is a function of the hints,
`score(labelGrid(g, h))`, and the specification can't name the hints. To get from one to the other we would need the sum's congruence: two
functions equal at every member of the list give the same sum. That lemma is refused by the release, even as a bare statement with holes in
both arms:

```
erased function sumOn<K>(f : (K) -> Int, g : (K) -> Int, ks : List<K>, e : …) -> Id<Int>[sumOf<K>(f, ks), sumOf<K>(g, ks)] = switch ks {
  Nil => ?h0;
  Cons(k, rest) => ?hole;
}
budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too deeply nested)
```

The same lemma over `List<Int>`, with no type parameter, is `budget error: definitions force too deeply (force budget 103)`: it is the release's
known trouble with one recursive function at two different arguments (2024 Day 3 part 2), now with a function as the argument that differs. With
the relation, no such equation is ever stated: `countsOf` builds a `Counts` from a `HowMany` per key, and `oneCounts` proves that it allows one
sum, from `oneHowMany` per key:

```fable
erased function oneCounts<A, K>(F : (K) -> (A) -> Prop, ks : List<K>, n : Int, m : Int, a : Counts<A, K>(F)[ks, n], b : Counts<A, K>(F)[ks, m]) -> Id<Int>[n, m] = switch a {
```

That theorem is what makes `Total` say "*the* sum": the answer below carries a `Total(…, n)`, and `printed` shows that any n the specification
allows is the number printed.

A FableScript detail: in `countsOf`, `Nil => NoKeys;` is refused with
``cannot unify Counts<A, K>(?F)[Nil<K>, 0] with Counts<A, K>(F)[Nil<K>, sumOf<K>(cnt, Nil<K>)]``. The predicate `F` occurs only in the type, so
a nullary constructor gives the unifier nothing to find it from; `NoKeys<A, K, F>` writes it out (the same rule as `MkAnyOf`'s, in CLAUDE.md).

## 3. The algorithm: what every position reaches, from the top down

The straightforward way is the reference's: a search from each trailhead, O(trailheads · cells reached), here 317 searches over 5,797 cells in
all, 0.03 s in Python. It is fast enough. But its result can't be checked locally: the set a search from z collects depends on every cell of
every trail from z.

Turn the question round. Let L(p) be the set of 9s reachable from p. Then

- L(p) = {p} if p is a 9,
- L(p) = the union of L(q) over the neighbours q one higher, otherwise.

That is a recurrence over a DAG (every step goes up), so a dynamic program computes it level by level, from 9 down to 0: each position's set is
the union of at most four sets computed on the level above. The union is made distinct with a *stamp* per 9: an array that remembers the last
position that listed it, so "already in this list?" is one array read. The work is the sum of the list lengths times four: 5,069 entries on our
input, the longest list 7. The scores are the lengths of the lists at the zeros.

In FableScript this is plain effectful code (`hints`): positions numbered r · w + c (w the longest row), heights in an `Array`, the lists of
codes in another, and the stamps in a third. A shorter row's missing places get height −2, which no level matches. At the end, every code
becomes a `Pos`, and every position gets its hint, `MkHint(self, tops)`: where it is, and its list.

`Pos` holds unary naturals. To build 3,364 positions without building 3,364 pairs of `Nat`s, the naturals up to the larger side are built once,
in an array, each one `S` of the one before, and every `Pos` shares them.

## 4. The certificate: a test of each position and its four neighbours

The hints are laid over the map with `labelGrid` (2026 Day 10), and 2025 Day 4's `allPass` runs a test at each position with its neighbours.
2024 Day 6's `sides` picks the four across the sides out of the eight. The test of a position with tile t, which says it is at s and reaches
the 9s ts:

```fable
function topOk(t : Option<Tile>, s : Pos, ts : List<Pos>) -> Bool = isTop(t) ? posIn(s, ts) : true
function within(ts : List<Pos>, us : List<Pos>) -> Bool = allWith<Pos>((n : Pos) => posIn(n, ts), us)
function closedOk(t : Option<Tile>, ts : List<Pos>, o : Option<L>) -> Bool = rises(t, tileAt(o)) ? within(ts, topsOf(o)) : true
function fromSide(t : Option<Tile>, n : Pos, o : Option<L>) -> Bool = rises(t, tileAt(o)) ? posIn(n, topsOf(o)) : false
function reason(t : Option<Tile>, s : Pos, f : Four<Option<L>>, n : Pos) -> Bool =
  (isTop(t) ? posEq(n, s) : false) ? true : anyDirs((d : Dir) => fromSide(t, n, pick<Option<L>>(d, f)))
function apart(ts : List<Pos>) -> Bool = allPairs<Pos>((a : Pos, b : Pos) => not(posEq(a, b)), ts)
```

Four tests, and what each is for:

- `topOk`: a 9 lists itself. Without it, the 9s' lists could all be empty, and so every list.
- `closedOk`, on each side: what a neighbour one higher lists, this position lists. *Nothing missing.*
- `reason`, for each entry n: n is this position, a 9, or a neighbour one higher lists n. *Nothing made up.* `anyDirs` (new in
  `lib/grid.fab`) is "some direction passes", read back by `anyDirIs` into `SomeDir`: the direction with its proof.
- `apart`: no entry twice, since the score is the list's length. With `distinctOf` (2025 Day 11) it gives `Distinct`.

The `reason` test compares n with s, the position the hint *says* it is at. The window test sees the neighbours, not the position, so a second
walk checks that s is right: `gridIx` (2026 Day 9) passes each element its row and column.

```fable
function selfOk(r : Nat, c : Nat, y : L) -> Bool = switch y {
  MkLabelled(t, lab) => switch lab { None => true; Some(hn) => switch hn { MkHint(s, ts) => posEq(s, MkPos(r, c)); }; };
}
```

Without it, a 9 could say it is somewhere else and list that place: a made-up peak with a reason.

**The cost of the test.** Per position, `closedOk` compares each entry of each neighbour one higher with each entry here, and `reason` each entry
here with each list of a neighbour: O(4 · |L|²) comparisons of positions, each O(side) on unary naturals. On the input that is nothing: both
bundles take 0.07 s. On the input tiled 10 × 10 (580 × 580, 336,400 positions) they take 4.8–5.0 s against the reference's 1.4 s, about two thirds
of it in comparisons of positions whose rows go up to 580.

A pitfall worth a line: the first version wrote these tests with `implies` and `both`, as the proofs read them. Those are functions, so both
operands are computed (2026 Day 10 part 2's gotcha): every neighbour's list was scanned, rising or not. With the ternaries the tiled input went
from 8.9 s to 4.9 s, and the proofs didn't change: `mp` and `andL` read `c ? d : true` and `c ? d : false` as `implies(c, d)` and `both(c, d)`.

## 5. The proof: the lists are exactly the peaks

Fix a 9, n. Its marks are the positions whose list has n:

```fable
function Goal(g : List<List<Tile>>, n : Pos) -> (Pos) -> Prop = (x : Pos) => IsTrue(atGoal(g, n, x))
function Marked(g : List<List<Tile>>, h : List<List<Hint>>, n : Pos) -> (Pos) -> Prop = (p : Pos) => IsTrue(posIn(n, tops(g, h, p)))
```

and the positions with a trail to n are, read backwards, the ones reached from n by steps down. That is H5, new in `lib/reach.fab`:

```fable
function Reversed<A>(step : (A, A) -> Prop) -> (A, A) -> Prop = (y : A, x : A) => step(x, y)
prop PathTo<A>(goal : (A) -> Prop, step : (A, A) -> Prop, a : A) { MkPathTo<b : A>(g : goal(b), p : Path<A>(step)[a, b]) }
```

`pathBack` turns a path from a to a goal into `Reach<A>(goal, Reversed<A>(step))[a]`, and `backPath` goes the other way. Both are inductions
with no arithmetic: a path peels off its first step, a `Reach` its last.

**Nothing missing** (`peakListed`): the marks hold at n (`goalMarked`, from `topOk`) and are closed under steps down (`stepMarked`: if y is marked
and x climbs to y in direction d, `closedOk` on side d says x lists everything y lists). 2025 Day 7's `reachIn` then marks everything reached
from n backwards, which is every position with a trail to n.

**Nothing made up** (`listedPeak`): every mark is n itself, or has a marked neighbour one step up (`markWhy`, from `reason`). For `reachAll` the
neighbour must also have a lower rank, or two positions could justify each other forever. The rank is the number of levels left:

```fable
function left(o : Option<Tile>) -> Nat = switch o {
```

and a step up lowers it, a lemma whose core is all 100 pairs of digits, written with or-patterns (`digitRise`, `riseRank`):

```fable
erased function riseRank(a : Option<Tile>, b : Option<Tile>) -> (h : IsTrue(rises(a, b))) -> IsTrue(natLt(left(b), left(a))) = switch a {
```

So the hints need no step counts, unlike 2024 Day 6's: the heights are the rank. `reachAll` gives a `Reach` backwards from the 9, `backPath`
a trail forwards to it.

Each half reads the test at one position through a `View`, the hint taken apart with every fact the proofs need at hand:

```fable
data View(g : List<List<Tile>>, h : List<List<Hint>>, p : Pos) {
  MkView(t : Tile, s : Pos, ts : List<Pos>, at : Id<Option<L>>[here(g, h, p), Some(MkLabelled<Tile, Hint>(t, Some(MkHint(s, ts))))],
    ok : IsTrue(cellOk(Some(t), s, ts, round(g, h, p))), me : Id<Pos>[s, p])
}
```

`viewOf` builds one wherever there is something at p (a tile, or a mark). The lemmas then take its fields as variables, the 2026 Day 6 rule:
a hypothesis refined by a `switch` is accepted only as written, so each step is a helper whose parameters are what the `switch` found.

With both halves and `apart`, one `HowMany` per position, for any position:

```fable
erased function scoreIs(g : List<List<Tile>>, h : List<List<Hint>>, ok : OK(g, h), pl : Placed(g, h), z : Pos)
    -> HowMany<Pos>(Peaks(g)(z), score(labelGrid<Tile, Hint>(g, h))(z)) =
```

and `countsOf` adds them up over the trailheads. `sumOfAcc` (P14) is the loop that the program runs, and `sumOfAccIs` proves it equal to
`sumOf`, the "call against a sum" shape that the release proves by induction with no lemma (2024 Day 3).

## 6. The program

```fable
function certifyOn(text : List<String>, read : Read<List<Tile>>(render, text), h : List<List<Hint>>, lg : List<List<L>>,
    erased e : Id<List<List<L>>>[labelGrid<Tile, Hint>(rowsOf(text, read), h), lg]) -> Verdict(text) =
```

The labelled map is built once and handed on with the equation that says what it is (2024 Day 6). Each test has its own refusal message. In the
`--opt` bundle all that remains is

```
function certifyOn(text, read, h, lg) {
  return whenTrue(gridAll(part1$m$fits, Nil, lg), (ok) => whenTrue(gridIx(selfOk, lg), (pl) => part1$m$Certified(MkAnswer(read, sumOfAcc(score(lg), whereFrom(isFoot, Z, read.items), 0n))), Refused("refused: a hint names the wrong position")), Refused("refused: the lists of 9s don't fit the map"));
}
```

two walks of tests and a sum: no proof, no `View`, no rank.

## 7. Pins

The proofs say the program meets the specification as written; the pins say the specification is the puzzle's.

- `risesByOne`: up by one rises; down by one, up by two, level, and into or out of an impassable tile don't.
- The puzzle's 4 × 4 map, with its hints written out: they pass both tests, `scoreIs` applies (`oneScore`, a `HowMany` of 1), and one of its sixteen
  trails is written out step by step as a `Peak` (`oneTrail`). That pin caught a mistake of ours: we first wrote the trail turning left at the 4,
  and got ``cannot unify Truth with IsTrue(rises(atPos<Tile>(oneRows, MkPos(S(intToNat(0)), S(S(S(intToNat(0)))))), …))`` (that is, `Absurd`) at
  that step: from the 4 the trail goes down, to the 5.
- Refusals at that map's trailhead: a list without its 9, with an 8 for a 9, with the 9 twice, and a hint that says it is at the next position.
- The 8 × 8 example: printing back (`exampleRead`), its hints passing both tests, and the nine scores in reading order, `5, 6, 5, 3, 1, 3, 5, 3, 5`
  (`exampleScores`).

Two forms of the same pin cost very differently, again (2024 Day 5): the example's tests as `OK(exampleRows, exampleHints) = trivial` (an
`IsTrue`) took 24 s of `fable check`, as `Id<Bool>[allPass<L>(…), true] = Refl` 3 s. `totalIs` at the example, a `Total(exampleRows, 36)`, would
add 12 s more for a sum that `sumOfAccIs` proves for every list, so it isn't pinned. `fable check` takes 23 s in all, about 16 s of it the
imports and proofs.

## 8. Try breaking it

Each test the proof uses, deleted, is a type error. With the pins in the file the first one to fail is a pin (a failing pin hides a proof
error, as on Days 8 and 9); without them:

- without `apart`: ``cannot unify IsTrue(cellOk(Some<Tile>(t), s, ts, round(g, h, x))) with IsTrue(both(topOk(…), both(allDirs(…), both(allWith<…``
  in `goalView`, the first lemma that spells the test out; the pin `twiceRefused` reports it first;
- without `closedOk` (always true): `stepView` can't get "y's list is in x's" (``cannot unify IsTrue(closedOk(…)) with IsTrue(implies(rises(…),
  within(…)))``); the pin `missingRefused` first;
- without `reason`: `whyView` (``cannot unify IsTrue(reason(…)) with IsTrue(both(isTop(…), posEq(n, s)) ? true : anyDirs(…))``); `madeUpRefused` first;
- without `topOk`: `goalView`;
- skipping the second walk (`whenTrue(true, …)`): ``cannot unify IsTrue(true) … with IsTrue(gridIx<L>(selfOk, lg))`` where the answer is built.

A specification that allows a step down by one as well (`heightIs(b, d + 1) ? true : heightIs(b, d - 1)`) fails at the pin `risesByOne`, and
without the pins at `riseRank`: the rank argument needs "up". A step up by *any* amount is another matter: with `rises` asking for a greater
height, `digitRise` rewritten for it (still 100 cases), the algorithm taking every higher neighbour and the pins removed, the file checks and
prints 47 on the example. Specification, test, proof and program agree on the wrong rule; only the pin `risesByOne` refuses it.

Bugs in the algorithm are refusals, on the example and on the input:

- no stamps (a 9 listed once per route, which counts trails instead of 9s): `refused: the lists of 9s don't fit the map` (`apart`);
- diagonal neighbours: refused (`reason`: an entry no side gives);
- a 9 that doesn't list itself: refused (`topOk`).

The sweep [`reference/sweep.py`](reference/sweep.py) runs both bundles on random maps against the reference (slopes, climbing walks laid
over noise, noise, ragged rows, stray characters): 600 maps with seeds 1 and 2, no differences, and only the stray characters refused.

## 9. Running it

```
fable run 2024/day10/part1.fab 2024/day10/example      # 36
fable run 2024/day10/part1.fab 2024/day10/input
scripts/run.sh 2024 10 1                                # both bundles, with timings
scripts/build-js.py 2024/day10                          # rebuild, and every case three ways (results.md)
python3 2024/day10/reference/sweep.py 300 1             # random maps against the reference
```

The cases in [`cases/`](cases) are the puzzle's small maps (`one-peak`, `two-peaks`, `four-peaks`, `two-heads`, with their 1, 2, 4 and 3),
a fork to two 9s, two trailheads that share both their 9s, a 9 next to a 0, a route only diagonally, no trailhead, one row, ragged rows, an
empty input, and a stray character (refused). [`results.md`](results.md) has every case under `fable run` and both bundles.

## What is *not* proven

- **The specification**: `Tile` and its reading of `.`, `rises`, `isTop`, `isFoot`, `Climb` (with `nbP`), `Peak`, `trailheads` and `Total`, and
  `render`. In particular, that `where` lists each zero once is part of the specification's reading of "all trailheads": `whereIn` proves that
  it misses none, not that it repeats none.
- **Parsing** only as far as printing back covers it (2026 Day 11): `render` is trusted.
- **Completeness of the certificate.** The proofs make every answer right, not every right answer printed: nothing proves that the hints the
  algorithm builds pass the test. The evidence is the cases, the input and the sweep, where no valid map was refused.
- **The compiler** and the release's checker.

# Part 2: Hoof It, rated. Trails told apart by their positions, counted by an induction on the levels left

**Puzzle.** A trailhead's *rating* is the number of distinct hiking trails that begin there. Three trails that end at the same 9 are three.
The example's ratings are 20, 24, 10, 4, 1, 4, 5, 8 and 5: **81**. The puzzle also draws a map with one trailhead and three trails, one
with 13, and one with 227 (121 trails to one 9, 106 to the other).

The Python reference ([`reference/part2.py`](reference/part2.py)) walks every trail from every 0, one by one, and checks the total against a
dynamic program from the 9s down: **1764** for our input.

**Plan.**

1. A trail becomes a value we can count: an inductive relation `Trail(g)[p, ps]`, indexed by the list `ps` of the positions it passes after
   p. "How many distinct trails" is a `HowMany<List<Pos>>`, and the answer is part 1's `Counts` with that in place of the peaks.
2. The program counts the trails from every position, from the 9s down: a 9 has one, a lower position the sum over its neighbours one higher.
3. The counts are laid over the map, and one test per position checks that recurrence. One theorem, an induction on the levels left above a
   position, reads the recurrence back as counts of trails.

Today's ideas:

- **What tells two trails apart decides the specification.** Part 1's `Peak` holds a `Path`, a `prop`: two proofs of it can't be told apart, so
  "how many trails" can't be said with it. Indexing the relation by the positions makes each trail a list, and lists can be compared.
- **A union over the four directions, disjoint because a neighbour names its direction.** The trails from p are the trails from its neighbours
  one higher, each with that neighbour in front. Two of those parts can't share a trail, since one position is the neighbour of p in only one
  direction (`nbInj`, new in [`lib/grid.fab`](../../lib/grid.fab) G12).
- **Counts in `Int`, tested with `===`.** A count is at most 4 · 3⁸, so the hints are plain `Int`s. The release's `eqSound` turns a passed
  `n === a + b + c + d` into an equation, and the checker matches the test's sum with the library's `sumOf` over the four directions by itself.

Hitchhiker sections: §6 and §9 (an indexed `prop` as the specification), §7 (a Π type into `Type` as the claim of the induction), §13 (importing
part 1, and the name clash in section 16), §24 (an induction on a fuel `Nat`). Written for the released fable 0.48.1.

## 10. What changed

In part 1 two trails to one 9 are one score point: the specification is a set of 9s, and the certificate a list per position, checked for
repeats. In part 2 they are two: the specification counts trails, and a count per position is enough. Part 2's certificate is the simpler one.
A sum needs no lists, no positions in the hints, no second walk and no rank in the test: the recurrence "a sum over the neighbours one higher"
is the whole test. The map, its reading, a step and the trailheads stay; `part2.fab` imports them from `part1.fab`:

```fable
import { Tile, Level, Impassable, render, guess, rowsOf, isTop, rises, Climb, MkClimb, trailheads, left, riseRank, risesBy, heightOf,
```

Part 1's pins are checked again with every check of part 2, and every `fable run`: about 22 of part 2's 38 s.

## 11. Trails as lists of positions

```fable
prop Trail(g : List<List<Tile>>)[p : Pos, ps : List<Pos>] {
    AtTop<p : Pos>(top : IsTrue(isTop(atPos<Tile>(g, p)))) -> Trail(g)[p, Nil<Pos>]
  | StepTo<p : Pos, q : Pos, qs : List<Pos>>(step : Climb(g, p, q), rest : Trail(g)[q, qs]) -> Trail(g)[p, Cons<Pos>(q, qs)]
}
```

A trail from p either ends there, at a 9, or makes part 1's step (`Climb`: a neighbour, exactly one higher) to q and goes on from q. The index
`ps` is what the puzzle draws: the positions the trail passes. Two trails are distinct exactly when their lists are, and the rating of z is
`HowMany<List<Pos>>(Trails(g)(z), n)`. The total reuses part 1's relation for a sum of counts ([`lib/pairs.fab`](../../lib/pairs.fab) P14),
which took the family of properties as a parameter for exactly this:

```fable
function Total(g : List<List<Tile>>, n : Int) -> Type = Counts<List<Pos>, Pos>(Trails(g))[trailheads(g), n]
```

A trail from a trailhead starts at height 0 because `trailheads` lists the 0s (part 1), and it ends at a 9 because `AtTop` is the only way to
end. A 9 in the middle is impossible: nothing is one higher than 9.

## 12. The algorithm: paths in a graph without cycles

The steps go up, so the graph of steps has no cycle, and the number of trails from p is 1 at a 9 and otherwise the sum over the neighbours
one higher. Computed from the 9s down (all 9s, then all 8s, …), every neighbour's count is ready when it is read: O(cells), four reads per
position. The trails themselves are few here, at most 4 · 3⁸ = 26,244 from one trailhead (four ways on from the 0, three after that), and
the reference walks all 1764 of the input's in 0.05 s: the dynamic program is not needed for speed on this puzzle. It is needed for the
certificate: its table is what the test checks.

```fable
          for (j of Cons(i - w, Cons(i + w, Cons(c > 0 ? i - 1 : -1, Cons(c < w - 1 ? i + 1 : -1, Nil))))) {
            if (j >= 0 && j < size && arrayGetOr(hgt, j, -2)! === lv + 1) { sum = sum + arrayGetOr(cnt, j, 0)!; }
          }
```

## 13. The certificate: the recurrence, tested at every position

```fable
function side(t : Option<Tile>, o : Option<CL>) -> Int = rises(t, tileAt(o)) ? countOf(o) : 0
function cellOk(t : Option<Tile>, n : Int, f : Four<Option<CL>>) -> Bool =
  isTop(t) ? n === 1 : n === side(t, pick<Option<CL>>(Up, f)) + side(t, pick<Option<CL>>(Right, f)) + side(t, pick<Option<CL>>(Down, f)) + side(t, pick<Option<CL>>(Left, f))
```

The counts are laid over the map (`labelGrid`, as in part 1) and `allPass` runs `cellOk` at every position with its four sides. An impassable
tile rises to nothing, so its count must be 0; a 9 rises to nothing either, and its count must be 1. The test reads `Int`s and compares them
with `===`: no unary numbers, and no positions. On the input × 10 (580 × 580) the test (`cellOk`, `side`, the walk) is about a tenth of the
run under `node --cpu-prof`, where part 1's comparisons of positions were two thirds of it. Reading the ratings out at the 31,700 trailheads
(`sumOfAcc` over `atPos`, which walks the rows) is another tenth, and the garbage collector 29%.

## 14. Counting by construction, over four directions

At a 9 the trails are one, the trail that ends there (`singleHowMany`): a `StepTo` from a 9 would need a height of 10 (`topRises`, from
part 1's rank: a 9 has no levels left). Below a 9 the trails split by the first step. `Via(g, p, d, ps)` is "ps is the neighbour that way,
one higher, and a trail from it":

```fable
prop Via(g : List<List<Tile>>, p : Pos, d : Dir, ps : List<Pos>) {
```

Each direction is counted on its own (`viaCount`): no neighbour that way, or no step up, gives none (`noneHowMany`); a step up to q gives the
trails from q with q put in front (`mapHowMany`, one-to-one by `consTail`), as many as q's count. The four parts are then joined by
`unionHowMany` (2025 Day 11) over the list of the four directions:

```fable
const dirList : List<Dir> = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil<Dir>))));
```

The union needs two facts. The directions are distinct (`dirsDistinct`, by refuting each `Elem` with `impossible` arms). And no list is in
two parts: if it goes through the neighbour in direction k and through the one in direction j, these neighbours are its first position, so
they are one position, and two directions with the same neighbour are the same direction:

```fable
erased function nbInj(p : Pos, d1 : Dir, d2 : Dir, q : Pos, e1 : Id<Option<Pos>>[nbP(p, d1), Some(q)], e2 : Id<Option<Pos>>[nbP(p, d2), Some(q)])
```

`nbInj` takes the sixteen pairs of directions apart; each pair of different ones meets a row or column that would equal itself plus one or
two (`noSucc`, `noSucc2`, new in [`lib/natprops.fab`](../../lib/natprops.fab) N25). `unionHowMany` wants that fact in Leibniz's form
(`(P : (Dir) -> Prop, p : P(j)) -> P(k)`), since it comes from taking two `Via`s apart, and a `prop` eliminates only into a proposition.

The union's size is `sumOf` over `dirList`, which computes to `cnt(Up) + (cnt(Right) + (cnt(Down) + (cnt(Left) + 0)))`. The test gives,
through `eqSound` (`fable:intprops`), `n = side(Up) + side(Right) + side(Down) + side(Left)`, grouped from the left. The checker normalizes
linear sums of `Int`, so the two meet without a lemma.

## 15. The proof: an induction on the levels left

```fable
function Claim(g : List<List<Tile>>, h : List<List<Int>>, f : Nat) -> Type =
  (p : Pos, b : IsTrue(natLt(left(atPos<Tile>(g, p)), f))) -> HowMany<List<Pos>>(Trails(g)(p), count(g, h, p))
```

`left` is part 1's rank, 9 minus the height, and `riseRank` says a step lowers it. The induction is on a bound f: at `S(k)`, every neighbour
one higher has fewer than k levels left (`upBound`), so the claim at k covers it. 2025 Day 7 part 2 went down the rows; here the order
is the heights, and the map can have trails in every direction. The theorem passes itself to the helpers as a lambda (2026 Day 12's
pattern), so only `ratings` is recursive:

```fable
erased function ratings(g : List<List<Tile>>, h : List<List<Int>>, ok : OK(g, h), f : Nat) -> Claim(g, h, f) = switch f {
  Z => (p, b) => switch b { };
  S(k) => (p, b) => ratingAt(g, h, ok, k, (q, bq) => ratings(g, h, ok, k)(q, bq), p, b);
}
```

A position with no tile has no trail and count 0 (`noTile`); a position with a tile and no count fails the test (`allPassAt` reads the
test there, and `fits` is false without a label).

## 16. Pins

- The puzzle's map with three trails: the three written out step by step as `Trail`s with their lists (`threeWest`, `threeMiddle`, `threeSouth`),
  and the program's counts for that map passing the test, so that `ratingIs` proves there are exactly three (`threeRating`).
- Part 1's 4 × 4 map has sixteen trails to its one 9 (`oneRating`), and the test refuses a 9 that counts 2 and a trailhead that forgets a side
  (12, the trails to its right only).
- The example: its counts pass the test, and the ratings at its trailheads are the puzzle's `20, 24, 10, 4, 1, 4, 5, 8, 5` (`exampleRatings`).

Part 1's `risesByOne` and `exampleRead` pin the step and the reading for both parts.

A pin's table first was named `oneCounts`, which `lib/pairs.fab` also exports (the uniqueness of `Counts`, imported for `printed`). A
top-level name doesn't shadow an import, so the use of the lemma 370 lines above the pin became ambiguous:
``scope error: ambiguous name `oneCounts` — qualify it; candidates: part2.oneCounts (2024/day10/part2.fab:461:7), pairs.oneCounts
(lib/pairs.fab:530:17)``. The table is `oneTable` now.

## 17. Try breaking it

Changing the test is a type error where `topOrNot` restates it for the proof. With the restatement changed too, the proof itself breaks:

- a 9 that counts 0: ``cannot unify HowMany<List<Pos>>(Trails(g)(p), 1) with HowMany<List<Pos>>(Trails(g)(p), 0)`` at `topTrails`;
- the left side forgotten: ``cannot unify HowMany<List<Pos>>(Trails(g)(p), sumOf<Dir>(…, dirList)) with HowMany<List<Pos>>(Trails(g)(p),
  side(…Up…)+side(…Right…)+side(…Down…))`` at the union;
- a side that adds its count whether or not the step goes up: ``cannot unify HowMany<List<Pos>>(Vias(g, p)(d), rises(Some<Tile>(t), tileAt(here(g,
  h, q))) ? countOf(here(g, h, q)) : 0) with HowMany<List<Pos>>(Vias(g, p)(d), side(Some<Tile>(t), here(g, h, q)))`` in `viaTo`, where the step
  up is taken apart.

Bugs in the algorithm are refusals, on the example and the input: a diagonal neighbour, a 9 counted 0, a step up by any amount all print
`refused: the counts of trails don't fit the map`.

The sweep ([`reference/sweep.py`](reference/sweep.py)) now runs the bundles of both parts against both references, and checks the part 2
reference's walk of every trail against its dynamic program: 600 maps with seeds 1 and 2, no differences, only the stray characters refused.
The slopes carry the counts (about 15,000 trails per seed against about 400 score points); the climbing walks laid over noise have few
trails beyond part 1's 9s, since a walk rarely meets another.

## 18. Running it

```
fable run 2024/day10/part2.fab 2024/day10/example      # 81
fable run 2024/day10/part2.fab 2024/day10/input
scripts/run.sh 2024 10 2                                # both bundles, with timings
```

Both bundles take 0.10 s on the input (the reference 0.05 s), 0.14–0.19 s on the input repeated three times across or down (5314, 5330),
and 1.5–1.7 s with 450 MB on the input × 10 (179100); the plain and `--opt` bundles differ by little, as in part 1.

The puzzle's part 2 maps are cases (`three-trails` and `two-nines`, 3 and 227; the one with 13 is part 1's `four-peaks`), and every case runs under both parts.

## What is *not* proven (part 2)

- **The specification**: `Trail` and `Total`, with part 1's `rises`, `isTop`, `Climb`, `trailheads` and `render`. That "distinct trails" means
  distinct lists of positions is our reading of the puzzle's drawings.
- **Completeness of the certificate**: nothing proves that the counts the program builds pass the test. The cases, the input and the sweep found
  no refusal of a valid map.
- **The compiler** and the release's checker.
