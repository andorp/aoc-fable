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

Hitchhiker sections: §9 (`prop`, `Id`), §16 (derived instances), §23 (erasure), §25 (recursion and the stack). Written for the released fable 0.48.0, checked with 0.48.1.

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
  whenTrue(allPass<Cell>(cellOk, lg), (ok) => Some(MkAnswer(sumOf<Way>(waysCount(lg), allWays), answerOk(g, h, lg, e, ok))), None)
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

# Part 2

The word search was an X-MAS puzzle after all: an X-MAS is two MAS in the shape of an X, an A whose two diagonals read MAS, each forwards or
backwards. The answer is how many there are: 9 for the example, **1809** for our input. The reference
([`reference/part2.py`](reference/part2.py)) tries every position as the centre.

```
M.S
.A.
M.S
```

Today's ideas:

- **No certificate when the property fits in the window.** Part 1's word reaches three cells away, so the program needed a hint, and the
  answer a test of it. An X-MAS is a cell and four of its neighbours: the test of a cell and its ring *is* the specification. So the program is
  one walk with a test proven equal to the specification at every position. It returns an answer, never a refusal, and nothing runs that a
  type doesn't need.
- **A `Bool` identity that reorders a specification.** The specification asks the letters in reading order (M, A, S along a ray), and the
  test asks the centre first. They are equal as `Bool`s, which a lemma of 32 cases proves once, for any five `Bool`s.

## 9. What part 1 carries over, and what not

Part 1's letters, its grid and its `reads` carry over: `part1.fab` exports them, and `part2.fab` imports them. Its flags don't. They exist
because XMAS is longer than the window that lib/around.fab's walk shows a test (a cell and its eight neighbours). They are a dynamic program
that a test can check one neighbour at a time.

The thing counted changes too. Part 1 counted rays, since one X can start eight words. An X-MAS is counted by its *centre*: the X is five cells,
its centre fixes the other four, and the grid fixes their letters, so two X-MASes with one centre are the same X. The answer is a `HowMany<Pos>`.

## 10. The specification: two MAS crossing at their A

```fable
const mas : List<Letter> = Cons(LM, Cons(LA, Cons(LS, Nil)));
function masThrough(g : Grid, p : Pos, w : Way) -> Bool = reads(g, wayStep(p, wayBack(w)), w, mas)
function diagonal(g : Grid, p : Pos, w : Way) -> Bool = masThrough(g, p, w) ? true : masThrough(g, p, wayBack(w))
function crossAt(g : Grid, p : Pos) -> Bool = diagonal(g, p, SouthEast) ? diagonal(g, p, SouthWest) : false
data Answer2(g : Grid) { MkAnswer2(n : Int, erased ok : HowMany<Pos>(XmasAt(g), n)) }
```

`masThrough(g, p, w)` is part 1's reading of a ray, MAS along w, from one step back, so that its A is at p. "Forwards or backwards" is the
same ray read the other way (`diagonal`), and "the shape of an X" is the two diagonals through p (`crossAt`). Nothing here talks about
corners: they are where a ray through p starts and ends.

`wayBack` is new in [`lib/ways.fab`](../../lib/ways.fab), the opposite way. Two lemmas come with it, so that it can be used in proofs:
- `wayBackBack`: going back twice is the way itself;
- `wayReturns`: a step one way and a step back return, `wayStep(q, wayBack(w))` is `Some(p)` wherever `wayStep(p, w)` is `Some(q)`.

A typo in `wayBack`'s table is a type error in the library. With `NorthEast => SouthEast`, `wayBackBack` fails:
``type error: cannot unify Id<Way>[wayBack(wayBack(NorthEast)), wayBack(wayBack(NorthEast))] (that is, Id<Way>[NorthWest, NorthWest], …) with …``.
A wrong table that is still its own inverse (`NorthWest` and `SouthWest` swapped, `NorthEast` and `SouthEast` swapped) passes `wayBackBack`, and
`wayReturns` refuses it:
``type error: cannot unify Id<Option<Pos>>[wayStep(q, SouthEast), Some<Pos>(MkPos(S(k), S(j)))] with Id<Option<Pos>>[wayStep(q, wayBack(NorthWest)), …]``.

## 11. The algorithm: one walk over the cells

```fable
function ends(a : Option<Letter>, b : Option<Letter>) -> Bool =
  (isAt(a, LM) ? isAt(b, LS) : false) ? true : (isAt(b, LM) ? isAt(a, LS) : false)
function xTest(x : Letter, ns : List<Option<Letter>>) -> Bool =
  eq(x, LA) ? (ends(ringAt<Letter>(ns, NorthWest), ringAt<Letter>(ns, SouthEast)) ? ends(ringAt<Letter>(ns, NorthEast), ringAt<Letter>(ns, SouthWest)) : false) : false
function solve(g : Grid) -> Answer2(g) = MkAnswer2(countPasses<Letter>(xTest, g), counted(g))
```

This is the competitive programmer's test: an A, and at the two ends of each diagonal an M and an S, in either order. `countPasses`
(lib/around.fab, from 2025 Day 4) walks the grid once, giving each cell its ring of eight neighbours, so the whole program is O(cells): 19,600
tests on our input. `ringAt` picks a neighbour out of the ring by way (part 1).

The specification run on every position costs more. Each of its look-ups walks the grid's lists to the row and the column. On our input that is
0.08 s against the walk's 0.04 s, and on the input stacked ten times (1,400 rows) 2.70 s against 0.13 s (both measured on the `--opt` bundle).
There is nothing to speed up beyond the walk: every cell has to be read once.

`solve` returns an `Answer2(g)`, not an `Option`. There is no test whose failure the program would have to report, because the proof is about
every grid.

## 12. The proof: the test is the specification

`countIs` (lib/around.fab) proves the walk for any test: it counts the positions where `passes(t, g, p)`. So all that is left is that
`passes(xTest, g, p)` and `crossAt(g, p)` are the same `Bool` at every position:

```fable
erased function crossIs(g : Grid, r : Nat, c : Nat) -> Id<Bool>[crossAt(g, MkPos(r, c)), passes<Letter>(xTest, g, MkPos(r, c))] = switch r {
  Z => switch c {
    Z => crossRing(atPos<Letter>(g, MkPos(r, c)), around<Letter>(g, MkPos(r, c)));
    S(j) => crossRing(atPos<Letter>(g, MkPos(r, c)), around<Letter>(g, MkPos(r, c)));
  };
```

An equation, not an implication, as in part 1: the test's `false` answers count too. Two things stand between the two sides.

**A step back and a step forward.** The specification reads from `wayStep(p, NorthWest)` and steps `SouthEast` from there. That
computes back to p only once the checker knows that the row and the column are successors; at zero there is no first step, and `reads` is
`false` at once. So `crossIs` splits r and c into `Z` and `S`, and in each of the four cases everything computes:
- `reads` on the literal word unfolds to `read3`;
- `around(g, p)` is a `map` over the literal list `eight(p)`, so `ringAt(around(g, p), w)` is the cell at `wayStep(p, w)`, part 1's `ringAtIs`
  by `Refl`.

`wayReturns` says the same for every way without a split, but using it would mean rewriting the start of `reads` along an equation;
after the split there is nothing to rewrite, so we didn't need it here.

**The order of the questions.** After the split, the specification is `spec5`, two diagonals of `read3`, each a chain "M here? then A? then S?",
tried in both directions. The test asks the A first, then pairs the ends. They are the same function of the five cells, but not the same term,
so a lemma reorders them:

```fable
erased function dgIs(am : Bool, sa : Bool, mA : Bool, mb : Bool, sb : Bool)
    -> Id<Bool>[(am ? (mA ? (sb ? true : false) : false) : false) ? true : (mb ? (mA ? (sa ? true : false) : false) : false),
                mA ? ((am ? sb : false) ? true : (mb ? sa : false)) : false] {
  if (am) {
```

It is stated over five independent `Bool`s: "M at this end", "S at this end", "A in the middle", and so on. The identity holds even when a cell
would be both M and S, which a letter can't, so the lemma needs no case split on letters. The proof splits every variable with a statement `if`
and closes each of the 32 leaves with `Refl`. A script wrote it (2025 Day 9 part 2's advice: split every variable, even where the branches
look alike).

Three small lemmas assemble the rest:
- `crossBy` applies `dgIs` to both diagonals through `cong`;
- `sharedMiddle` asks the A once for both;
- `centreIs` meets the test where the centre may be missing (`passAt`'s `None`).

Then `sameHowMany` turns `countIs`'s count into a count of `XmasAt(g)`, with `crossIs` carried both ways by `transport` (`toSpec`, `toTest`):

```fable
erased function counted(g : Grid) -> HowMany<Pos>(XmasAt(g), countPasses<Letter>(xTest, g)) =
  sameHowMany<Pos>((p : Pos) => IsTrue(passes<Letter>(xTest, g, p)), XmasAt(g), countPasses<Letter>(xTest, g), countIs<Letter>(xTest, g),
    (p, h) => toSpec(g, p)(h), (p, h) => toTest(g, p)(h))
```

All of this checked on the first try, and costs nothing measurable in the checker (below). In the JavaScript only the walk and the test are
left: `MkAnswer2 = (n) => …`, `xTest` a line of ternaries.

## 13. Pins

The proof says that the program meets `crossAt`; the pins say that `crossAt` is the puzzle's. They run the specification at every position
(`bruteCount2`), not the program, whose walk loops with an accumulator, which a pin can't afford (2025 Day 7):

- `shapeWays`: on the puzzle's drawing, MAS is read down right and up right through the A, and not down left (which diagonal is which);
- `fourTurns`: the drawing turned four ways, one X-MAS each;
- `sameEnds`: `M.S / .A. / S.M` has MAM and SAS on its diagonals, so it is no X-MAS. This is the classic part 2 bug, a test that only counts two Ms
  and two Ss among the corners;
- `plusNot`: two MAS crossing as a plus are no X-MAS;
- `keptNine` and `exampleNine`: the puzzle's drawing with only the X-MASes kept, and the example, 9 each.

A wrong pairing in the test alone can't pass the proof (section 14). The pins are for mistakes made in the specification and the test
*together*, which the proof can't see. Both changed to a plus (`East` and `South` in `crossAt`, the four orthogonal neighbours in `xTest`),
the proof still checks. Then `fourTurns` is the first pin to fail, with
``type error: cannot unify Truth with IsTrue(false) (that is, Absurd, within the printer's evaluation budget)``. Without the pins this variant
prints 0 for the example and 36 for our input.

## 14. Try breaking it

Each variant is a copy of `part2.fab` with one change, checked in the scratchpad:

| change | result |
|---|---|
| `ends` asks for M or S at each end, without pairing them | type error in `crossBy`, at `sharedMiddle(…)`: ``cannot unify Id<Bool>[isAt(m, LA) ? ends(a, b) : false ? …] with Id<Bool>[… isAt(c, LM) ? isAt(d, LS) : false ? true : …]`` |
| `xTest` pairs the top corners and the bottom ones (NW with NE) | type error in `centreIs`, at `Some(x) => Refl`, where the test meets the specification's corners |
| `xTest` checks one diagonal | the same type error in `centreIs` |
| `xTest` doesn't ask for the A in the middle | the same type error in `centreIs` |
| `masThrough` reads from p instead of one step back | type error in `crossIs`: ``cannot unify Id<Bool>[spec5(atPos<Letter>(g, MkPos(Z, Z)), …), …]`` |
| `wayBack(NorthEast)` is `SouthEast` (in lib/ways.fab) | type error in `wayBackBack` (section 10) |
| `wayBack` swaps `NorthWest` with `SouthWest` and `NorthEast` with `SouthEast` | type error in `wayReturns` (section 10) |
| `solve` returns `countPasses(xTest, g) + 1` | ``type error: cannot unify HowMany<Pos>(XmasAt(g), countPasses<Letter>(xTest, g)) with HowMany<Pos>(XmasAt(g), countPasses<Letter>(xTest, g)+1)`` |
| a plus in both `crossAt` and `xTest` | checks; only the pins refuse it (section 13) |
| the pin of the example says 10 | ``type error: cannot unify Truth with IsTrue(false) …`` at `exampleNine` |

## 15. Running it

```
fable run 2024/day04/part2.fab 2024/day04/example     # 9
fable run 2024/day04/part2.fab 2024/day04/input       # 1809
scripts/run.sh 2024 4 2                               # both bundles, timed
python3 2024/day04/reference/sweep.py                 # both parts, 300 random grids against the references
```

`fable check` takes about 13.5 s, of which about 12.4 s are part 1 with its pins: `part2.fab` checks `part1.fab` again, as on 2025 Day 7 part 2.
Part 2's own definitions and proofs are below the run-to-run noise, and its pins cost about 1.1 s. These are three runs of each cut, back to back.
`fable run` pays the same before it starts.

Both bundles take 0.04 s on the input, 0.06 s on it stacked three times and 0.13 s on it stacked ten times. The walk is the same loop as part 1's, so
nothing grows the stack: one row of 200,000 letters takes 0.2 s, one column of 100,000 rows 0.15 s, and three random rows of 100,000 M, A and S
(1,664 X-MASes, as the reference finds) 0.27 s. Exporting from `part1.fab` puts its
exported functions back into `part1.opt.js` (`--opt` keeps every exported function), 104 lines more; part 1's answers are the same.

The new cases in [`cases/`](cases/) are the drawing turned four ways in one row (4), MAM and SAS (0), a plus (0), two X-MASes sharing two corners
(2), a short middle row that the diagonals don't need (1) and a short bottom row that cuts one (0). Also an A at the left edge whose
"neighbours" would wrap into the rows around it (0), and the puzzle's drawing with only the X-MASes kept (`example2`, 9). Both parts run on every
case: part 2 gives 9 on the CRLF copy of the example and 0 on the other part 1 cases. [`results.md`](results.md) has each under `fable run` and
both bundles: they agree, and with the references. The sweep now plants up to six X-MASes in random turns in each grid as well: 600 grids with
two seeds, 439 X-MASes and 969 words, no difference.

## What is *not* proven (part 2)

- **The specification**: `masThrough`, `diagonal`, `crossAt`, part 1's `reads` and reading of the letters, and that counting centres counts X-MASes
  (section 9). They are pinned on the puzzle's drawings and example (section 13); a mistake made in the specification and the test together is
  caught only by the pins. `wayBack` is not trusted: `wayReturns` proves it the opposite step.
- **`bruteCount2`**, which the pins of counts are about, is not proven to be the `HowMany` count: it is `crossAt` tried at every position of the
  grid, by its reading. `shapeWays` is about `masThrough` itself.
- **Getting to the characters**: reading the file, `exactLines`, `charsOf` (part 1's).
- **The compiler** and node.

Nothing is checked at run time, and nothing can be refused.
