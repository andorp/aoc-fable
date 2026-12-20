# 2024 Day 4: Ceres Search. Counting words by their rays, with flags a neighbour can check

**Puzzle.** A word search: a grid of letters. XMAS may be written horizontally, vertically or diagonally, forwards or backwards, and words may
overlap. How many times does XMAS appear? In the example it is **18**.

Our input is 140 × 140 letters, all of them X, M, A or S. The Python reference ([`reference/part1.py`](reference/part1.py)) puts the letters in a
dict by position and tries every position with every one of the eight directions: **2390**.

**Plan.**

1. Say what an occurrence *is*: a start and a way to read on. "Backwards" is a way of its own, not a reversed word.
2. Count occurrences, not positions: one X can start several words.
3. Let plain code label every cell with eight flags, "the rest of XMAS from my letter on is read that way", and test each cell's flags against its
   neighbours' in one walk.
4. Prove that flags which pass the test are the specification, and count the X cells with a flag up, one way at a time.

Today's ideas:

- **A local test for a property that isn't local.** XMAS reaches three cells away; the test looks at one. The flags carry the rest, and an
  induction from the end of the word (here four lemmas, no recursion) turns "each flag agrees with the next cell's" into "each flag is the word".
- **Counting pairs, one coordinate at a time.** An occurrence is a (position, way) pair. Eight counts of positions, each a theorem we already
  have, add up to the count of pairs, because a pair names its way ([`lib/ways.fab`](../../lib/ways.fab)'s `byWays`).

Hitchhiker sections: §9 (`prop`, `Id`), §16 (derived instances), §23 (erasure), §25 (recursion and the stack). Checked with the released fable 0.48.0.

## 1. The letters

```fable
data Letter { LX | LM | LA | LS | Junk } has <Eq>
const Grid : Type = List<List<Letter>>;
function letterOf(c : String) -> Letter = eq(c, "X") ? LX : eq(c, "M") ? LM : eq(c, "A") ? LA : eq(c, "S") ? LS : Junk
function rowOf(line : String) -> List<Letter> = map(letterOf, charsOf(line))
```

Each character is classified once, as on [2024 Day 3](../day03/README.md), so that the rest of the program, and every proof, matches on
constructors and never compares strings. The puzzle's first picture replaces "irrelevant characters" with `.`, so a character that isn't X, M,
A or S is `Junk`, not a refusal. The constructors have a prefix because `S` is `fable:nat`'s successor: constructors share one namespace across
modules. A type alias is a `const` of type `Type` (`Grid`, and `Cell` below).

The lines come from `exactLines` ([`lib/reading.fab`](../../lib/reading.fab), from [2025 Day 4](../../2025/day04/README.md)), which keeps a blank
line in the middle as an empty row and a leading space as a column: `textLines` would move rows and columns, and so make new neighbours.

## 2. The specification: a ray

An occurrence of XMAS is a start and a way to read on. Rays and ways are general, so they are in a new module,
[`lib/ways.fab`](../../lib/ways.fab):

```fable
data Way { NorthWest | North | NorthEast | West | East | SouthWest | South | SouthEast } has <Eq>
data Ray { MkRay(from : Pos, way : Way) }
function wayStep(p : Pos, w : Way) -> Option<Pos> = switch w {
  NorthWest => andThen(nbP(p, Up), Left);
  North => nbP(p, Up);
```

A step goes through `nbP` ([`lib/grid.fab`](../../lib/grid.fab)), which gives `None` above the top row and left of the left column, the only places
a `Nat` position can't go. Below and to the right it always gives a position, and looking there in a short row or past the last one finds nothing.
So "off the grid" needs no bounds anywhere. The day's specification reads the word along a ray:

```fable
function reads(g : Grid, o : Option<Pos>, w : Way, ws : List<Letter>) -> Bool = switch ws {
  Nil => true;
  Cons(l, more) => isAt(nbAt<Letter>(g, o), l) ? reads(g, wayOn(o, w), w, more) : false;
}
const xmas : List<Letter> = Cons(LX, Cons(LM, Cons(LA, Cons(LS, Nil))));
function found(g : Grid, x : Ray) -> Bool = reads(g, Some(rayFrom(x)), rayWay(x), xmas)
function Appears(g : Grid) -> (Ray) -> Prop = (x : Ray) => IsTrue(found(g, x))
data Answer(g : Grid) { MkAnswer(n : Int, erased ok : HowMany<Ray>(Appears(g), n)) }
```

`HowMany<Ray>(Appears(g), n)` ([`lib/howmany.fab`](../../lib/howmany.fab), from [2025 Day 4](../../2025/day04/README.md)) says that a list of rays exists
that holds every ray reading XMAS, nothing else, none twice, and n is its length. The list is only in the proof.

"Overlapping" and "find all of them" are then nothing to implement. XMASAMX is two rays, from the first X eastward and from the last one westward, sharing
the M, A and S. An X in the middle of a star of eight words is eight rays. The thing counted had to be the pair: counting the positions where a word
starts would give 1 for the star.

## 3. The algorithm

**The naive way, and its numbers.** Try all 8 ways from every cell, looking each letter up in the lists: 19,600 cells × 8 ways, each with one to
four look-ups (most stop at the first letter). That is the specification itself, run. `bruteCount` does exactly that (the pins use it, section 6),
and a scratch build whose `main` prints it takes 0.24 s on the input. But a look-up in a list of lists costs a walk down the rows and along the row:
on the input stacked three times (420 rows) it takes 1.0 s, ten times (1,400 rows) 9.4 s. It is quadratic in the number of rows.

**The technique: a table that its neighbours can check.** The standard fix is a dynamic program: say for every cell and every way whether the
word goes on from there. Since the four letters of XMAS are all different, a cell's letter says *where* in the word it is, so one bit per way is
enough: "the rest of XMAS after my letter is read that way". An S has every flag up (nothing is left to read), a cell of junk none, and an A has
its flag up exactly where the next cell that way is an S. A word starts at every X with a flag up.

The plain code (section 3 of [`part1.fab`](part1.fab)) computes the flags with arrays: `goes(rows, r, c, dr, dc)` reads the rest of the word with
`arrayGet`, which answers `None` out of range. That is O(cells × 8 × 4), and nothing about it is trusted. Then:

```fable
function nextIs(m : Letter, o : Option<Cell>, w : Way) -> Bool = switch o {
  None => false;
  Some(y) => switch y { MkLabelled(l, f) => eq(l, m) ? flagOf(f, w) : false; };
}
function expect(l : Letter, o : Option<Cell>, w : Way) -> Bool = switch l {
  LX => nextIs(LM, o, w); LM => nextIs(LA, o, w); LA => nextIs(LS, o, w); LS => true; Junk => false;
}
function wayOk(x : Cell, ns : List<Option<Cell>>, w : Way) -> Bool = switch x {
  MkLabelled(l, f) => eqB(flagOf(f, w), expect(l, ringAt<Cell>(ns, w), w));
}
function cellOk(x : Cell, ns : List<Option<Cell>>) -> Bool = allWith<Way>((w : Way) => wayOk(x, ns, w), allWays)
```

The flags are laid over the input with `labelGrid` ([Day 10](../../2026/day10/README.md)): a `Cell` is a `Labelled<Letter, Flags>`, its letter taken
from the input whatever the hint says. `allPass(cellOk, …)` ([`lib/around.fab`](../../lib/around.fab), [2025 Day 4 part 2](../../2025/day04/README.md))
walks three rows at a time and hands each cell the list of its eight neighbours. `ringAt(ns, w)` picks the one that way. This is the shape of
[2025 Day 7 part 2](../../2025/day07/README.md), whose counts were also a table tested against its neighbours.

The test compares with `eqB`, both ways. A test that only checked "a flag that is up is right" would be enough to trust every word counted, but not
to trust that none was missed: a count needs the flags that are down to be right too ([2024 Day 2](../day02/README.md)).

**Then count.** For each way, `countPasses` (lib/around.fab) counts the cells that pass `startsHere(w)`: an X whose flag that way is up. Eight walks,
each O(cells), and `sumOf` adds them.

**What it costs.** The whole program is linear: 0.16 s on the input, 0.44 s at three times its rows, 1.0 s at ten times, against the brute force's
0.24, 1.0 and 9.4 s. A profile of the optimized bundle at ten times the input puts about 37% in computing the flags (array reads), 15% in the test,
14% in the eight counting walks and 17% in the garbage collector. The certificate is cheaper than the solving here: a cell's test reads eight
neighbours once, where the hint reads up to three cells per way.

## 4. The proof: from the end of the word

What a flag means, as a type:

```fable
function flagAt(lg : List<List<Cell>>, r : Nat, c : Nat, w : Way) -> Bool = flagOf(labelOf<Letter, Flags>(nth2<Cell>(lg, r, c)), w)
function Means(g : Grid, h : List<List<Flags>>, m : Letter, ws : List<Letter>) -> Type =
  (r : Nat, c : Nat, w : Way, e : Id<Option<Letter>>[nth2<Letter>(g, r, c), Some(m)]) -> Id<Bool>[flagAt(laid(g, h), r, c, w), reads(g, Some(MkPos(r, c)), w, ws)]
```

"At every cell with the letter m, the flag that way is the word ws read from there." An equation, not an implication, for the reason above.

The natural proof is an induction on how much of the word is left. But the word has four letters, so the induction unrolls into four lemmas, each
using the one before, and no lemma calls itself:

```fable
erased function meansS(g : Grid, h : List<List<Flags>>, ok : IsTrue(allPass<Cell>(cellOk, laid(g, h)))) -> Means(g, h, LS, Cons(LS, Nil)) =
  (r, c, w, e) => trans(testAt(g, h, ok, r, c, w, LS, e), sym(readsHead(g, r, c, w, LS, Nil, e)))
erased function meansA(g : Grid, h : List<List<Flags>>, ok : IsTrue(allPass<Cell>(cellOk, laid(g, h)))) -> Means(g, h, LA, Cons(LA, Cons(LS, Nil))) =
  (r, c, w, e) => trans(testAt(g, h, ok, r, c, w, LA, e),
    trans(nextMeans(g, h, LS, Nil, meansS(g, h, ok), wayStep(MkPos(r, c), w), w), sym(readsHead(g, r, c, w, LA, Cons(LS, Nil), e))))
```

Each is a chain of three equations:

1. `testAt`: the test at this cell, read as an equation. Its flag is `expect(l, …)` of the next cell that way. That takes three facts: the labelled grid
   has the input's letter here (`labelAt`, lib/grid.fab), `allPassAt` gives the test at this cell (lib/around.fab), and the neighbour that `cellOk`
   picked from the ring is the cell at `wayStep(p, w)`. That last one is new, in lib/ways.fab, and is proven by computation, one `Refl` for each of the
   eight ways:

   ```fable
   erased function ringAtIs<A>(g : List<List<A>>, p : Pos, w : Way) -> Id<Option<A>>[ringAt<A>(around<A>(g, p), w), nbAt<A>(g, wayStep(p, w))] = switch w {
     NorthWest | North | NorthEast | West | East | SouthWest | South | SouthEast => Refl;
   }
   ```

   With p a variable, `around(g, p)` is `map` over the literal list `eight(p)`, so `nth` at a known index unfolds to its entry. `wayStep` makes the
   same steps as `eight`, so both sides become the same term.
2. `nextMeans`: what `expect` says of the next cell is the rest of the word read from there, given the next letter's `Means`. Off the grid both sides
   are `false`. On it, a case split on the two letters: where they differ, both sides are `false`. Where they are the same, it is the hypothesis.
3. `readsHead`: the specification reads the first letter where it is (`e` says it is there), so what is left is read from the next cell.

Two FableScript points from these proofs:

- **Split a proof on a computed `Option` by passing it as a variable.** `testBy` takes `o : Option<Cell>` with `el : Id<…>[nth2(…), o]`, and the caller passes
  `nth2(…)` and `Refl`. Then `switch o` refines `el` and `link`, and in the `None` arm `link : Id<Option<Letter>>[None, Some(l)]` is uninhabited.
  Such an arm is written `impossible "…"`. `switch link { }` there is refused, as on [2026 Day 8](../../2026/day08/README.md):
  ``coverage error: arm None can never match: its refinement gives `link` the type `Id<Option<Letter>>[itemOf<Letter, Flags>(None<Cell>), Some<…>(l)]`, which no constructor inhabits — mark the arm `impossible` ``.
- **A motive into `Type` needs `transportT`.** `readsHead` rewrites inside an `Id`, which is a `Type`, so `transport` (into `Prop`) is refused with
  `cannot unify Type with Prop` (lib/id.fab has both).

**The count.** `startIs` proves that `passes(startsHere(w), …, p)` is `reads(g, Some(p), w, xmas)`: one more `nextMeans`, with `meansX`. So each of
the eight counts of 2025 Day 4's `countIs` is a count of the positions that start XMAS that way (`wayCount`, by `sameHowMany`). Then:

```fable
erased function byWays(P : (Way) -> (Pos) -> Prop, cnt : (Way) -> Int, each : (w : Way) -> HowMany<Pos>(P(w), cnt(w))) -> HowMany<Ray>(AlongRay(P), sumOf<Way>(cnt, allWays)) =
```

It is lib/pairs.fab's `unionHowMany` ([2025 Day 11](../../2025/day11/README.md)) over the eight ways. The part for way w is the image of the count
of positions under p ↦ `MkRay(p, w)` (`mapHowMany`, [2025 Day 7 part 2](../../2025/day07/README.md)). No ray is in two parts, since a ray names
its way. `allWays` lists each way once: `wayIn(w)` gives its place for every w (eight cases), and `waysDistinct` comes from `distinctOf` with a
pairwise test the checker evaluates. So the list can't miss a way or repeat one.

`AlongRay(P)` for `P = StartsXmas(g)` unfolds to the very `Appears(g)` of the answer, so the theorem needs no conversion at the end:

```fable
erased function counted(g : Grid, h : List<List<Flags>>, ok : IsTrue(allPass<Cell>(cellOk, laid(g, h)))) -> HowMany<Ray>(Appears(g), sumOf<Way>(waysCount(laid(g, h)), allWays)) =
  byWays(StartsXmas(g), waysCount(laid(g, h)), (w) => wayCount(g, h, ok, w))
```

## 5. The certificate in the program

```fable
function certifyOn(g : Grid, h : List<List<Flags>>, lg : List<List<Cell>>, erased e : Id<List<List<Cell>>>[laid(g, h), lg]) -> Option<Answer(g)> =
  whenTrue(allPass<Cell>(cellOk, lg), (ok) => Some(MkAnswer(g, sumOf<Way>(waysCount(lg), allWays), answerOk(g, h, lg, e, ok))), None)
```

The labelled grid is built once and passed with the erased equation that it is `laid(g, h)` ([2025 Day 8](../../2025/day08/README.md)). Written as
`laid(g, h)` in the test and in the count, it would be built twice. In the optimized bundle all of this is

```
function certifyOn(g, h, lg) {
  return whenTrue(gridAll(cellOk, Nil, lg), (ok) => Some(MkAnswer(sumOf(waysCount(lg), allWays))), None);
}
```

with `MkAnswer = (n) => …`: the proofs and `e` are gone. A wrong hint is a refusal, `refused: the flags found don't pass the test`, never a wrong number.

## 6. Pins

The proofs say that the program computes what `found` says. The pins say that `found` is the puzzle's:

```fable
erased function lettersRead() -> Id<List<Letter>>[rowOf("XMAS.x"), Cons(LX, Cons(LM, Cons(LA, Cons(LS, Cons(Junk, Cons(Junk, Nil))))))] = Refl
erased function pictureFour() -> IsTrue(bruteCount(picture) === 4) = trivial
erased function overlapTwo() -> IsTrue(bruteCount(gridOf(Cons("XMASAMX", Nil))) === 2) = trivial
erased function noWrap() -> IsTrue(bruteCount(gridOf(Cons("..XM", Cons("AS..", Nil)))) === 0) = trivial
```

`picture` is the puzzle's first picture, with its four words. `pictureRays` pins each of them to its way (east on row 3, west on row 1, south-east from
the top, north from the bottom) and two readings in the wrong direction to `false`. `starEight` pins one X starting eight words, and `exampleEighteen` the
puzzle's own 18 on the 10 × 10 example. `noWrap` holds the specification to rows: a word doesn't go on from the end of one row to the start of the next,
a mistake a flat string with an index would invite. The pins run through `gridOf` and `charsOf`, which compute in types.

`bruteCount` is not proven to be the `HowMany` count. It is the specification's `found` tried on every ray, and that is what the pins are about.

## 7. Try breaking it

Each variant was checked in the scratchpad.

| variant | caught by | error |
|---|---|---|
| `expect`'s `LA => nextIs(LM, …)` (the wrong next letter) | `meansA` | ``cannot unify Id<Bool>[nextIs(LS, nbAt<Cell>(laid(g, h), wayStep(MkPos(r, c), w)), w), reads(…)] with Id<Bool>[expect(LA, nbAt<Cell>(…), w), reads(…)]`` |
| `wayOk` only sound: `flagOf(f, w) ? expect(…) : true` | `cellTestAt` | ``cannot unify IsTrue(wayOk(MkLabelled<Letter, Flags>(l2, fo), …, w)) with IsTrue(eqB(flagOf(fo, w), expect(l2, …, w)))`` |
| no test: `whenTrue(true, (ok) => …)` | `certifyOn` | ``cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allPass<Cell>(cellOk, lg))`` |
| `startsAt` counts the M cells | `passesNext` | ``cannot unify Id<Bool>[passAt<Cell>(startsHere(w), Some<Cell>(y), ns), passAt<Cell>(…)] with Id<Bool>[passAt<Cell>(…), nextIs(LX, Some<Cell>(y), w)]`` |
| the answer sums one way only (`Cons(North, Nil)`) | `certifyOn` | ``cannot unify HowMany<Ray>(Appears(g), sumOf<Way>(waysCount(lg), allWays)) with HowMany<Ray>(Appears(g), sumOf<Way>(waysCount(lg), Cons<Way>(North, Nil<Way>)))`` |
| `wayStep`'s `NorthEast` steps up and *left* (lib/ways.fab) | `ringAtIs`, the case `NorthEast` | ``cannot unify Id<Option<A>>[ringAt<A>(around<A>(g, p), NorthEast), …] with Id<Option<A>>[ringAt<A>(around<A>(g, p), NorthEast), nbAt<A>(g, wayStep(p, NorthEast))]`` |
| the hint's north-east flags computed south-west (`goes(rows, r, c, 1, -1)`) | the certificate, at run time | `refused: the flags found don't pass the test`, on the example and the input |
| `letterOf` reads M as A and A as M | the pins: `lettersRead`, then `pictureRays`, … | ``cannot unify Id<List<Letter>>[rowOf("XMAS.x"), rowOf("XMAS.x")] (that is, …[Cons<Letter>(LX, Cons<Letter>(LA, Cons<Letter>(LM, …`` |

The first six are type errors, in the proof that relies on what was changed. The second one, a test that is only sound, would never miscount the words
it confirms, but it could confirm too few, and the count would be short. The hint bug is the certificate's job: the flags don't agree with their
neighbours, so the test fails and nothing is printed. The last variant is the one the proofs can't see: the reading is part of the specification.
With the pins deleted it checks and prints 0 for the example and 341 for the input.

## 8. Running it

```
fable run 2024/day04/part1.fab 2024/day04/example     # 18
fable run 2024/day04/part1.fab 2024/day04/input       # 2390
scripts/run.sh 2024 4 1                               # both bundles, timed
python3 2024/day04/reference/sweep.py                 # 300 random grids against the reference
```

`fable check` takes about 12.5 s. Timed on cuts of the file, three runs each, back to back: the imported `lib/` modules with `part1.fab`'s sections
1–3 take about 8.6 s, its sections 4–6 (the proofs and the program) about 1.2 s more, the small pins about 1.2 s and `exampleEighteen` about 1.5 s
(800 rays read in the checker). Run to run the times vary by about half a second, and on a busy machine by more. `fable run` pays the same before it starts.

Both bundles take 0.16 s on the input, 0.44 s on it three times over (stacked, 420 rows) and 1.0 s on it ten times over. The walks (`lineCount`,
`lineAll`), the hint's loops and `along` are `while (true)` loops in the emitted JavaScript, and `labelGrid` builds its lists front first, so nothing
grows the stack: one row of 200,000 letters takes 1.2 s, one column of 100,000 rows 0.7 s.

The cases in [`cases/`](cases/) are the puzzle's first picture (4), an overlap (XMASAMX, 2), the star (8), rows of different lengths, junk and a
lower-case `xmas`, a blank row in the middle, a single column, a word that would wrap from one row into the next (0), CRLF and an empty input.
[`results.md`](results.md) has each under `fable run` and both bundles: they agree. The sweep ([`reference/sweep.py`](reference/sweep.py)) plants up to
fifteen words in random ways in grids of up to 12 × 12, a third of them ragged, with some junk: 600 grids with two seeds, about 1,000 words, no
difference and no refusal.

## What is *not* proven

- **The specification**: `letterOf`, `reads`, `xmas`, `found`, and that `wayStep` makes the eight steps the puzzle means. They are short, and pinned on
  the puzzle's picture and example; section 7 shows a reading mistake that only the pins catch. `wayStep` is tied to lib/around.fab's `eight` by
  `ringAtIs`, so the two can't disagree, but both could be wrong together.
- **`bruteCount`**, which the pins of counts (4, 2, 8, 0, 18) are about, is not proven to be the `HowMany` count of the answer. It is `found` tried
  on every ray with a position in the grid, and only its reading says so. `pictureRays` is about `found` itself.
- **That the hint passes.** The certificate is sound, not complete: if `hintOf` computed wrong flags, the program would refuse a valid grid. The
  sweep and the cases saw no refusal.
- **Getting to the characters**: reading the file, `exactLines`, and `charsOf`.
- **The compiler** and node.
