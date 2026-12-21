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
