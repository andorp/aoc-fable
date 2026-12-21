# 2025 Day 9: Movie Theater. The largest rectangle, bounded by four staircases

**Puzzle.** The input lists red tiles on a grid, one `column,row` per line. Pick two of them as opposite corners of a rectangle; the rectangle covers every tile between them,
its corners' own rows and columns included. What is the largest area? In the example, eight tiles, the best pair is 2,5 and 11,1: 10 columns by 5 rows, **50**.

Our input is 496 tiles with coordinates from 1,579 to 98,455 (up to five digits), so an area has up to ten digits. That makes 122,760 pairs. The Python reference
([`reference/part1.py`](reference/part1.py)) tries them all: **4782268188**.

**Plan.**

1. The specification: two tiles of the list make a rectangle of `area(p, q)`, and the answer is the `Largest` such number, generic over the property
   ([`lib/largest.fab`](../../lib/largest.fab)).
2. The program finds the best pair on four *staircases* of the tiles, the ones nothing lies beyond in some diagonal direction (5,256 candidate pairs instead of 122,760).
3. The certificate: the best pair is two tiles of the list (a witness), and nothing is larger. "Nothing is larger" is a claim about every pair, and the test behind it only looks at the
   staircases: every tile has a staircase tile beyond it in each direction, and each pair of opposite staircases fits under the answer. A theorem says that this bounds every pair.

Today's ideas:

- **A bound over every pair from a few pairs.** A rectangle never shrinks when its corners move outwards (`apartInside`, `mulMono`). So if every tile has a "dominating" tile
  in a short list, the short lists' pairs speak for every pair. The lists are hints that the program finds by sorting; the proof doesn't care how, or whether they are tiles at all.
- **A sound test can be incomplete without anyone noticing.** The random sweep found an input that the certificate refused: an area spelled with a zero above its top bit compared
  as larger than the same number without it. The fix went into [`lib/bin.fab`](../../lib/bin.fab) (section 5).

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §23 (erasure), §24 (totality). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The tiles

```fable
data Tile { MkTile(x : Num, y : Num) }
function column(t : Tile) -> Nat = numValue(t.x)
function row(t : Tile) -> Nat = numValue(t.y)
```

A coordinate is a `Num` ([`lib/decimal.fab`](../../lib/decimal.fab)): its digits (a first one and the rest, so that "no digits" can't be written), its value in binary, and an
erased proof that the binary value is the numeral's. [2025 Day 5](../day05/README.md) introduced it; today it moved to the library, since a second day needed it. The proofs speak of
`numValue(t.x)`, a `Nat`; the program computes with `t.x.bin`; and `numBinIs` connects them. Every number is read into binary once, when its line is read.

Reading is certified by printing back ([2026 Day 11](../../2026/day11/README.md)):

```fable
function render(t : Tile) -> String = strcat(numText(t.x), strcat(",", numText(t.y)))
```

`guess` cuts a line at its commas and reads the first two pieces, and `readBack` keeps the result only if `render` gives the line again. `-1,2`, `1,2,3`, `3;4`, ` 7,1` and a
blank line between tiles are refused with no code of their own (`cases/`); `07,1` is read as `7,1` and printed back as `07,1`, since a `Num` keeps its digits. The lines are
`exactLines`, not `textLines`, which would drop the blank line and the leading space before printing back.

## 2. The specification

```fable
function area(p : Tile, q : Tile) -> Nat = natMul(S(apart(column(p), column(q))), S(apart(row(p), row(q))))
```

"An area of 24 between 2,5 and 9,7": columns 2 to 9 are 8 columns, one more than 9 − 2. `apart` is the distance of two naturals, |a − b|, written for this day in
[`lib/nat.fab`](../../lib/nat.fab):

```fable
function apart(a : Nat, b : Nat) -> Nat = switch a { Z => b; S(p) => switch b { Z => a; S(q) => apart(p, q); }; }
```

It peels both numbers at once, so it is symmetric with no case split on which one is larger, and `natSub` (which stops at zero) never appears. Its lemmas are
[`lib/natprops.fab`](../../lib/natprops.fab)'s N16: `apartPlus` (a and a + d are d apart), `apartSym`, and the one the bound needs, `apartInside`: two numbers that lie between l and h are
no further apart than l and h.

```fable
prop Corners(tiles : List<Tile>)[n : Nat] { Two<p : Tile, q : Tile>(on : Sub<Tile>[Cons(p, Cons(q, Nil)), tiles]) -> Corners(tiles)[area(p, q)] }
function Rectangles(tiles : List<Tile>) -> (Nat) -> Prop = (n : Nat) => Corners(tiles)[n]
```

"You can choose any two red tiles as the opposite corners": two *places* of the list, in their order (`Sub`, [2025 Day 3](../day03/README.md)), so one tile can't be both corners,
while two equal tiles on two lines can. The answer:

```fable
data Largest(P : (Nat) -> Prop, n : Nat) { MkLargest(can : P(n), most : (m : Nat, h : P(m)) -> IsTrue(natLeq(m, n))) }
data Answer(tiles : List<Tile>) { MkAnswer(n : Bin, erased largest : Largest(Rectangles(tiles), toNat(n))) }
```

`Largest` is "the largest number with property P": n has it, and every m that has it is at most n. [2025 Day 3](../day03/README.md) had one for its own property; this one is
generic over `P : (Nat) -> Prop`, in [`lib/largest.fab`](../../lib/largest.fab), and comes with `oneLargest`: two `Largest`s of one property are equal, by antisymmetry. That is the
test of the specification, that it allows one answer, and it gives the read-out for free:

```fable
erased function printed(tiles : List<Tile>, answer : Answer(tiles), s : Nat, spec : Largest(Rectangles(tiles), s)) -> Id<String>[shown(tiles, answer), showInt(natToInt(s))] =
```

Whatever number the specification has in mind, the program prints it ([2025 Day 1 part 2](../day01/README.md)).

## 3. The algorithm: staircases

**The naive way** is every pair: n(n − 1)/2 = 122,760 areas for our input, which in Python takes 0.06 s and is fine. The certificate is where it hurts: a test of every pair
computes 122,760 binary areas and comparisons. We wrote it (`every`, section 4) for comparison; the whole program takes 0.46 s in node with it, 0.08 s with the staircase test.

**The key idea.** Say d is *up and left* of t if its column and its row are both no larger (rows grow downwards, as in the drawing). A tile with another tile up and left of it is
never the upper-left corner of the best rectangle, since the other tile does at least as well. Keep only the tiles with nothing strictly up and left of them: they form a
*staircase* (a Pareto frontier), going down as it goes right. The same holds for the three other directions. The best rectangle has its corners on two opposite staircases,
upper left with lower right, or lower left with upper right.

On our input the four staircases have 51, 48, 54 and 52 tiles, and the opposite pairs number 51 · 48 + 52 · 54 = 5,256.

**In FableScript**, a staircase is a sort and a sweep:

```fable
function stairOrder(sx : Int, sy : Int) -> (Spot, Spot) -> Int = (a : Spot, b : Spot) => a.x === b.x ? sy * (a.y - b.y) : sx * (a.x - b.x)
function stairSpots(sx : Int, sy : Int, spots : List<Spot>) -> List<Spot> = sweepSpots(sy, sortBy((a : Spot, b : Spot) => stairOrder(sx, sy)(a, b), spots), None, Nil)
```

For the staircase up and left, sort by column, then by row, and keep each tile whose row is above every row before it. The direction (sx, sy) flips the order of columns and
rows for the other three. `sortBy` is [`lib/list.fab`](../../lib/list.fab)'s merge sort, O(n log n); the sweep is a loop. Then `bestCross` tries the pairs of opposite staircases,
O(h²) for staircases of h tiles, and the hint is the best pair's two places in the list.

**Pitfalls.** The signs are easy to get backwards: with every direction flipped, the four lists are the wrong staircases and the certificate refuses everything (we tried it,
section 7). The sweep keeps the first of several tiles in one row (`<`); with `<=` it keeps them all, which only makes the lists longer. The areas in the plain code are `Int`s,
which are exact (BigInt), so an area of ten digits needs no care.

**What it costs.** Sorting is O(n log n), the pairs O(h²). For random points h is small (about log n). The worst case is points on a line going down to the right (an
anti-diagonal): every tile is on two staircases, h = n, and the program is quadratic again. That is our worst case for the certificate too (section 4).

## 4. The certificate

The answer is a pair and a bound. The pair is two places in the list, i and i + 1 + k, so that they are different and in order by construction:

```fable
data Picked<A>(xs : List<A>) { MkPicked(a : A, b : A, erased on : Sub<A>[Cons(a, Cons(b, Nil)), xs]) }
```

`pickTwo<A>(xs, i, k)` ([`lib/elem.fab`](../../lib/elem.fab)) returns `None` past the end, else the two elements with their `Sub` proof, which is `Two`'s argument as it is.

**The area of the pair, in binary.** `bin.fab` has no proven subtraction. So the program computes the differences with `apartBin` (unproven), and the certificate tests them by
adding back: `apartIs(a, b, d)` asks `sumIs(b, a, d)` or `sumIs(a, b, d)`, and `apartIsSound` gives `apart` in `Nat`. One rectangle:

```fable
function known(p : Tile, q : Tile, dx : Bin, dy : Bin) -> Bool = both(apartIs(p.x.bin, q.x.bin, dx), apartIs(p.y.bin, q.y.bin, dy))
function areaFrom(dx : Bin, dy : Bin) -> Bin = mul(inc(dx), inc(dy))
erased function areaIs(p : Tile, q : Tile, dx : Bin, dy : Bin, h : IsTrue(known(p, q, dx, dy))) -> Id<Nat>[toNat(areaFrom(dx, dy)), area(p, q)] =
```

`mulSound` and `incSound` do the rest. A wrong difference is a refusal, never a wrong area.

**The bound.** The four "beyond" tests and the whole test:

```fable
function upLeft(t : Tile) -> (Tile) -> Bool = (d : Tile) => both(binLeq(d.x.bin, t.x.bin), binLeq(d.y.bin, t.y.bin))
function covered(ul : List<Tile>, dr : List<Tile>, ur : List<Tile>, dl : List<Tile>) -> (Tile) -> Bool = (t : Tile) =>
function stairsOk(best : Bin, ul : List<Tile>, dr : List<Tile>, ur : List<Tile>, dl : List<Tile>, tiles : List<Tile>) -> Bool =
  both(allWith<Tile>(covered(ul, dr, ur, dl), tiles), both(crossAll<Tile, Tile>(fitsDownRight(best), ul, dr), crossAll<Tile, Tile>(fitsUpRight(best), dl, ur)))
```

Every tile is `covered`: each of the four lists has a tile beyond it in that list's direction (`anyWith`, a search). And every pair of `ul` and `dr`, and of `dl` and `ur`,
fits under the answer (`crossAll`, [`lib/pairs.fab`](../../lib/pairs.fab)).

**The theorem.** Take any two tiles p and q. Say q is down and right of p (three more cases follow). Then p has a tile d1 of `ul` up and left of it, and q a tile d2 of `dr` down and
right of it: d1 ≤ p ≤ q ≤ d2 in columns, and in rows. So p and q are no further apart than d1 and d2 in either, and their rectangle is no larger:

```fable
erased function insideBox(p : Tile, q : Tile, d1 : Tile, d2 : Tile,
    xs : Id<Bool>[natLeq(apart(column(p), column(q)), apart(column(d1), column(d2))), true],
    ys : Id<Bool>[natLeq(apart(row(p), row(q)), apart(row(d1), row(d2))), true]) -> Id<Bool>[natLeq(area(p, q), area(d1, d2)), true] =
  mulMono(S(apart(column(p), column(q))), S(apart(column(d1), column(d2))), S(apart(row(p), row(q))), S(apart(row(d1), row(d2))), xs, ys)
```

and the rectangle of d1 and d2 passed the test. Which case holds is decided by `natLeq` on the `Nat` columns and rows, in the proof only (`boundBy`, with [2026 Day 7 part 2](../../2026/day07/README.md)'s
`Bool`-variable split and `otherWay` for the false side). The program never makes that decision, so `binLeq` needs no completeness lemma. The four cases differ in which staircases
and which `apartSym` they use (`downRightCase`, `upRightCase`, `downLeftCase`, `upLeftCase`). Then:

```fable
erased function stairsBound(best : Bin, ul : List<Tile>, dr : List<Tile>, ur : List<Tile>, dl : List<Tile>, tiles : List<Tile>,
    ok : IsTrue(stairsOk(best, ul, dr, ur, dl, tiles)), p : Tile, q : Tile, mp : Elem<Tile>[p, tiles], mq : Elem<Tile>[q, tiles])
    -> Id<Bool>[natLeq(area(p, q), toNat(best)), true] {
```

Nothing in it needs the lists to be staircases, or tiles of the input, or sorted: any lists that pass will do. That is what keeps the sort and the sweep out of the trusted base.

**Proof-carrying search.** `covered` says "some tile of `ul` is up and left of t". The proof needs *which* tile, and that it is in `ul`:

```fable
data Found<A>(g : (A) -> Bool, ys : List<A>) { MkFound(y : A, m : Elem<A>[y, ys], ok : IsTrue(g(y))) }
```

`anyFound` turns a passing `anyWith` into a `Found`, by induction on the list. It is a `data`, not a `prop`, so a proof that ends in an `Id` may take it apart (a proposition
eliminates only into a proposition: [2025 Day 2](../day02/README.md)). It is erased, so none of it runs.

**The skip.** On an anti-diagonal the staircases are as long as the input, and `crossAll` tries h² pairs. Most of them are pointless: a tile of `dr` to the *left* of a tile of
`ul` makes a rectangle that the theorem never asks about. So the cross test skips them:

```fable
function fitsDownRight(best : Bin) -> (Tile, Tile) -> Bool = (a : Tile, b : Tile) =>
  (binLt(b.x.bin, a.x.bin) ? true : binLt(b.y.bin, a.y.bin)) ? true : fits(best, a, b)
```

A skip is a promise: the pairs the theorem uses are never skipped. That is `held`, which reads a skip as b < a, with `binLtSound`, and finds it contradicts d1 ≤ d2
(`leqLtAbsurd`, chained through p and q with `chain3`). On 496 anti-diagonal tiles, 246,017 cross pairs become 497 areas, and the whole program went from 1.0 s to 0.18 s. The skip
still compares every pair, so 2,000 such tiles take 2.2 s (16 s without it).

**For comparison** the literal test, `everyOk = allPairs(fitsTo(best), tiles)`, proves the same `Largest` with a three-line proof (`everyMost`), run with `every` as a second
argument.

## 5. An incomplete test: `binLeq` and the zero on top

The random sweep (`reference/sweep.py`, section 9) found this input refused, with and without `every`, where the reference says 63:

```
3,8  4,6  5,7  1,3  8,9  5,0  2,1  6,1
```

The pair was right (2,1 and 8,9: 7 × 9). `fits` refused the pair 1,3 and 8,9, whose area is 56. The difference of the rows, 9 − 3, came out of `apartBin` as `0110Z`: bits from the
lowest, 6, with a zero *above* the top bit. `mul` carried it on, and 56 came out as `0001110Z`, seven bits. `binLeq` compared it with 63, `111111Z`, six bits, and its walk
reached `B0(BZ)` against `BZ` and said false:

```fable
  B0(x) => switch b { BZ => g ? false : isZero(x); B0(y) => binLeBy(x, y, g); B1(y) => binLeBy(x, y, false); };
```

That line said `BZ => false` before. `binLeq` was proven sound, and stayed sound: it only said "no" to something true. A test that is only proven sound can be wrong in that
direction, and then the certificate refuses a right answer. [2026 Day 10](../../2026/day10/README.md) had already noted that a zero spelled `B0(BZ)` against `BZ` is refused, "which can only cause a refusal", and [Day 5](../day05/README.md) that `binLt` is only sound. Now `binLeq` asks
`isZero(x)` there, and the soundness proof gets one more case, `zeroGe`. `cases/high-zero-bits` keeps the input. All days that use `binLeq` were checked and rebuilt with
the same results, and the bundles that call it 500,000 times ([2026 Day 10 part 2](../../2026/day10/README.md)) run as fast as before.

## 6. Pinning the specification

```fable
const area24 : Id<Nat>[area(t2_5, t9_7), intToNat(24)] = Refl;
const area6 : Id<Nat>[area(t7_3, t2_3), intToNat(6)] = Refl;
const area50 : Id<Nat>[area(t2_5, t11_1), intToNat(50)] = Refl;
```

All four areas the puzzle names are pinned (24, 35, 6, 50). The 6 is the one that pins the `+ 1`: 7,3 and 2,3 are in one row, so without it the area is 0. `twentyFour` builds the
derivation `Corners(exampleTiles)[24]` by hand, from the 4th and 6th tiles, and `exampleRead` reads the example's eight lines (the proof that they print back is `trivial`).

The tests on the example, with its staircases, accept 50 and refuse 49:

```fable
const exampleFits : IsTrue(stairsOk(fifty, exUl, exDr, exUr, exDl, exampleTiles)) = trivial;
const exampleTight : IsTrue(not(stairsOk(fortyNine, exUl, exDr, exUr, exDl, exampleTiles))) = trivial;
```

`fable check` takes 12.6 s (best of three, on a busy machine). A file with only the imports takes 8.7 s and the day without the pins 8.0 s, so the proofs cost almost nothing
to check, and the pins 4.5 s, paid by every `fable run` too.

## 7. Try breaking it

Each variant was checked with `fable check`; none compiled.

| Change | Caught by | Message |
|---|---|---|
| no `+ 1` in `area` | the pin `area24`; without the pins, the proof (`areaIs`) | `cannot unify Id<Nat>[area(t2_5, t9_7), area(t2_5, t9_7)] (that is, Id<Nat>[S(S(…14 S…(Z))), …], …) with Id<Nat>[area(t2_5, t9_7), intToNat(24)] (that is, … 24 S …)`; then `cannot unify Id<Nat>[toNat(mul(inc(dx), inc(dy))), natMul(S(apart(…)), …)] with Id<Nat>[toNat(areaFrom(dx, dy)), area(p, q)]` |
| no `+ 1` anywhere (`area`, `areaFrom`, the proofs and the plain code) | the pin `area24` only | the same as above |
| the answer one more than the bound (`inc(best)`) | the checker (`bounded`) | `cannot unify Largest(Rectangles(tiles), toNat(best)) with Largest(Rectangles(tiles), toNat(inc(best)))` |
| the cover test dropped (`both(true, …)`) | the proof (`stairsBound`) | `cannot unify IsTrue(stairsOk(best, ul, dr, ur, dl, tiles)) with IsTrue(both(allWith<Tile>(covered(ul, dr, ur, dl), tiles), both(…)))` |
| the second cross test dropped, or `ul` × `dr` twice | the proof (`stairsBound`) | the same |
| `covered` without the search in `dl` | the proof (`ulOf`) | `cannot unify IsTrue(covered(ul, dr, ur, dl)(t)) with IsTrue(both(anyWith<Tile>(upLeft(t), ul), both(…, both(anyWith<Tile>(upRight(t), ur), anyWith<Tile>(downLeft(t), dl)))))` |
| `downRight` with the rows the wrong way | the pin `exampleFits`; without the pins, the proof (`downRightCase`) | `cannot unify Truth with IsTrue(stairsOk(fifty, exUl, exDr, exUr, exDl, exampleTiles)) (that is, Absurd, …)`; then `cannot unify IsTrue(downRight(q)(d2)) with IsTrue(both(binLeq(q.x.bin, d2.x.bin), binLeq(q.y.bin, d2.y.bin)))` |
| the skip with `binLeq` for `binLt` (skips a level pair) | the proof (`heldDownRight`) | `cannot unify IsTrue(fitsDownRight(best)(d1, d2)) with IsTrue(binLt(d2.x.bin, d1.x.bin) ? true : binLt(d2.y.bin, d1.y.bin) ? true : fits(best, d1, d2))` |
| "every m is at most 0", `trivial` | the checker | `cannot unify Truth with IsTrue(natLeq(m, Z))` |

The second row changes the specification, the program and the proofs together, consistently: only the pin of a number the puzzle states sees it.

A bug in the program is no type error, and becomes a refusal ("a tile without a staircase tile beyond it, or a pair of staircase tiles making a larger rectangle"):

| Bug | example | input | where it shows |
|---|---|---|---|
| all four directions flipped | refused | refused | everywhere |
| the hint is always the first two tiles | refused | refused | everywhere |
| only `ul` × `dr` searched for the best pair | 50 | 4782268188 | `cases/best-up-right`: refused |
| the plain area without the `+ 1` | 50 | 4782268188 | `cases/one-row`, `cases/one-column`: refused |
| the sweep keeps ties (`<=`) | 50 | 4782268188 | nowhere: longer lists, the same answer |

The example and the input happen to have their best pair on the diagonal and with both sides long, so two real bugs pass both. The cases were written to catch them: in
`best-up-right` the best pair is upper right and lower left, and in `one-row` the first two tiles are not the best pair (on our first `one-row` they were, and the area bug passed it).

## 8. What runs

In the JavaScript (`js/part1.js`), `MkAnswer = (n) => …` keeps only the number, and `bounded` is a `whenTrue` of `stairsOk` returning `Certified(MkAnswer(best))`: none of the
theorem is left. `allWith`, `crossAll` and `anyWith` are `while` loops.

## 9. Running it

```
fable run 2025/day09/part1.fab 2025/day09/example                 # 50
fable run 2025/day09/part1.fab 2025/day09/input                   # 4782268188
fable run 2025/day09/part1.fab -- 2025/day09/input every          # the same, every pair tested
scripts/run.sh 2025 9                                              # both JavaScript builds, timed
python3 2025/day09/reference/sweep.py                              # 300 random instances
```

In node, start-up included, the best of three runs (the machine was busy):

| Tiles | answer | plain | `--opt` |
|---|---|---|---|
| ours, 496 | 4782268188 | 0.08 s | 0.07 s |
| ours, every pair tested | 4782268188 | 0.46 s | 0.45 s |
| ours × 3 (every tile three times) | 4782268188 | 0.11 s | 0.11 s |
| ours × 10 | 4782268188 | 0.24 s | 0.25 s |
| 5,000 random | 9776053566 | 0.16 s | 0.16 s |
| 496 on an anti-diagonal | 9801198001 | 0.18 s | 0.18 s |
| 2,000 on an anti-diagonal | 8092081936 | 2.2 s | 2.5 s |

The repeated input is accepted: a copy of a tile is level with it, and "beyond" counts level (`binLeq`), so the copies are covered by the same staircase tiles. The random
points (seed 9, in [1, 99,999]²) have staircases of 11, 8, 3 and 9 tiles. The anti-diagonal is the worst case, quadratic in both the program and the test (section 3).

[`results.md`](results.md) has every case three ways: all agree, and every answer is the reference's. The sweep draws 2 to 40 tiles in four shapes: anywhere in a small square
(ties and repeated tiles), near the diagonal, near the anti-diagonal, and all in one row or column. With 300 instances (seed 9) it found the input of section 5; after the fix,
no difference and no refusal.

## What is *not* proven

- **The specification**: `area` (with `apart`), `Corners`, `Largest` say what the puzzle says. They are short, and `area` is pinned on the puzzle's four rectangles.
- **That the certificate accepts the program's honest output.** It is sound, not complete. The sweep and the cases show it accepts every instance the reference answers, and
  section 5 is what it looked like when it didn't.
- **That the printer is unambiguous**: no two tiles print as the same line (a `Num` prints its digits as read).
- **Getting to the lines**: reading the file, and `exactLines`.
- **The compiler** and node.

# Part 2

**Puzzle.** The red tiles, in the list's order, are the corners of a loop: each is joined to the next (and the last to the first) by a straight line of green tiles, and every
tile inside the loop is green too. Now the rectangle, still with red tiles in two opposite corners, may only cover red or green tiles. In the example the best is between 9,5 and
2,3: **24**.

Our 496 tiles draw something like a circle with a slot cut into it from the left: two lines along rows, 1,363 rows apart, run in almost to the right edge, and the tiles between them are outside. Of the 122,760 pairs, 1,464 give
a rectangle of red or green tiles, and 48,417 give a larger area than the best of them. The reference ([`reference/part2.py`](reference/part2.py)) compresses the coordinates and
floods the outside (section 14): **1574717268**.

**Plan.**

1. The specification: a tile is green if it lies on a line of the loop or inside it, "inside" by the even-odd rule (a ray to the right crosses the loop an odd number of
   times). A rectangle of the answer is two tiles of the list whose box has only such tiles. The answer is the `Largest` area again.
2. The certificate has two halves, as in part 1: the program's pair is such a rectangle, and no pair makes a larger one.
   - *Filled*: a theorem ([`lib/rectilinear.fab`](../../lib/rectilinear.fab)) proves a whole rectangle green from one tile and a test of each line, O(n).
   - *Nothing larger*: each pair either fits under the answer (part 1's test), or the program names a tile in its box that is not green, tested once.
3. The program: coordinate compression, a flood fill and 2D prefix sums find the best pair and the tiles outside, without looking at the 10¹⁰ tiles.

Today's ideas:

- **"Every tile of the rectangle" from one tile and a parity argument.** The number of crossings to the right changes, one step at a time, only where a line blocks the
  step. If no line enters the rectangle, the parity is the same everywhere in it. The step lemma is a *handshake*: every corner of the loop is counted twice and cancels
  ([`lib/cycle.fab`](../../lib/cycle.fab)).
- **A witness against every pair.** "No larger rectangle" is a claim about every pair, and most of the large pairs are not filled. A tile outside the loop, tested once, refutes
  every box it lies in. 482 such tiles refute 121,296 pairs.
- **A test equal to the specification.** The specification counts in `Nat`, the test runs in binary. Part 1 needed `binLeq` only to be sound. Here the test must give the same
  `Bool` as the specification (an `xor` of comparisons, where "true" and "false" both matter), so `binLeq`, `binLt` and `binEq` are now proven *equal* to their `Nat`
  counterparts ([`lib/bin.fab`](../../lib/bin.fab)).

Hitchhiker sections: §7 (Π types into `Prop`), §9 (`Id`, proofs), §23 (erasure), §24 (totality). Written for the released fable 0.48.0, checked with 0.48.1.

## 10. The loop and its inside

```fable
function pointOf(t : Tile) -> Pt = MkPt(t.x.bin, t.y.bin)
function loopOf(tiles : List<Tile>) -> List<Pt> = map(pointOf, tiles)
```

A loop is a list of points, each joined to the next and the last to the first. [`lib/cycle.fab`](../../lib/cycle.fab) has the three walks over its lines that the
specification needs, with the first point carried along to close the loop:

```fable
function loopAll<A>(p : (A, A) -> Bool, xs : List<A>) -> Bool = switch xs { Nil => true; Cons(a, r) => cycAll(p, a, a, r); }
function loopAny<A>(p : (A, A) -> Bool, xs : List<A>) -> Bool = switch xs { Nil => false; Cons(a, r) => cycAny(p, a, a, r); }
function loopXor<A>(f : (A, A) -> Bool, xs : List<A>) -> Bool = switch xs { Nil => false; Cons(a, r) => cycXor(f, a, a, r); }
```

`xor` is new in [`lib/prop.fab`](../../lib/prop.fab) (`xor(a, b) = a ? not(b) : b`), with the laws the proofs use (`xorSelf`, `xorCancel`, `xorSame`, …). The
specification is in [`lib/rectilinear.fab`](../../lib/rectilinear.fab):

```fable
function inBox(a : Pt, b : Pt, x : Nat, y : Nat) -> Bool = both(between(ptX(a), ptX(b), x), between(ptY(a), ptY(b), y))
function crossing(a : Pt, b : Pt, x : Nat, y : Nat) -> Bool = both(natEq(ptX(a), ptX(b)), both(natLeq(S(x), ptX(a)), xor(natLeq(ptY(a), y), natLeq(ptY(b), y))))
function onLoop(l : List<Pt>, x : Nat, y : Nat) -> Bool = loopAny<Pt>(boxAt(x, y), l)
function inside(l : List<Pt>, x : Nat, y : Nat) -> Bool = loopXor<Pt>(crossAt(x, y), l)
function enclosed(l : List<Pt>, x : Nat, y : Nat) -> Bool = onLoop(l, x, y) ? true : inside(l, x, y)
function Filled(l : List<Pt>, p : Pt, q : Pt) -> Prop = (x : Nat, y : Nat, h : IsTrue(inBox(p, q, x, y))) -> IsTrue(enclosed(l, x, y))
```

A tile is on the loop if it lies in the box of one of its lines; for a line along a row or a column, that box is the line. It is inside if the lines along columns strictly to
its right that *cross its row* are odd in number. "Cross" counts the ends half-open: one end at or above row y, the other below. A ray that grazes a corner then counts once
when the loop goes on past it and never when it turns back, which is what the even-odd rule needs. The coordinates mean `Nat`s (`ptX(p) = toNat(p.x)`), and nothing here
computes in `Int`.

**Which "inside"?** The puzzle doesn't define it. For a loop that doesn't touch itself, the even-odd rule is the inside of the polygon through the tiles' centres. A flood fill
over the tiles, like the reference's, reads "inside" as "not reachable from far away without crossing a green tile". The two agree unless two parallel lines are neighbours,
with no tile between them. Then a pocket can be cut off from the outside by a slit of width zero (`cases/pocket`; the `?` tiles):

```
ooo#XXXXXXXXXXX###ooo
oooXiiiiiiiiiiiXXXooo
oo##i#XXXXXXXXX#XXooo
ooXiiX??????????XXooo
ooXiiX??????????XXooo
ooXii#XXXXXXXXXX##XXX
```

The parity says outside: the polygon goes around them. The flood says green: no path of tiles reaches them. The puzzle says the loop is made of *lines of green tiles*, so
both readings are defensible there. We certify the even-odd rule, which is the one that has a short definition. On this loop the program refuses (section 15), and the
reference answers with the flood's reading. Our input has one pair of neighbouring columns, near the left edge, whose lines don't face each other (one runs along rows 40,243–41,378, the other along 46,305–47,502), and no pocket.

The specification is pinned on the puzzle's drawing of the green tiles, tile by tile (section 16).

## 11. The specification of the answer

```fable
prop Rect(tiles : List<Tile>)[n : Nat] {
  Fill<p : Tile, q : Tile>(on : Sub<Tile>[Cons(p, Cons(q, Nil)), tiles], ok : Filled(loopOf(tiles), pointOf(p), pointOf(q))) -> Rect(tiles)[area(p, q)]
}
function Rects(tiles : List<Tile>) -> (Nat) -> Prop = (n : Nat) => Rect(tiles)[n]
data Answer(tiles : List<Tile>) { MkAnswer(n : Bin, erased largest : Largest(Rects(tiles), toNat(n))) }
```

Part 1's `Corners` with one more field: `ok`, every tile of the box green. `Filled` is a Π type, so a `Rect` is a derivation no program could check by running it, and
none does. `area`, `Sub`, `Largest` and `oneLargest` are part 1's, imported.

## 12. A filled rectangle from one tile

Testing every tile of the best rectangle is out of the question: it has 1,574,717,268 of them. The theorem behind the test:

```fable
erased function boxFilled(l : List<Pt>, x1 : Nat, y1 : Nat, x2 : Nat, y2 : Nat, hl : IsTrue(loopAll<Pt>(okIn(x1, y1, x2, y2), l)),
    fx : Id<Bool>[natLeq(S(S(x1)), x2), true], fy : Id<Bool>[natLeq(S(S(y1)), y2), true], start : IsTrue(inside(l, S(x1), S(y1))))
    -> (x : Nat, y : Nat, bx : IsTrue(between(x1, x2, x)), by : IsTrue(between(y1, y2, y))) -> IsTrue(enclosed(l, x, y)) = switch x2 {
```

Take a rectangle with at least one column and one row strictly inside it (`fx`, `fy`). Every line is along a row or a column and none enters the open rectangle (`okIn`:
`aligned` and `clear`, each line on or beyond one of the four sides). And the tile next to the top-left corner is inside (`start`). Then every tile of the rectangle, sides
included, is green. The proof walks the parity:

1. **One step.** From (u, v) to (u + 1, v), a single line's crossing changes only if the line runs along column u + 1 and crosses row v (`hBlocked`, lemma `hEdge`). From (u, v) to
   (u, v + 1), a line along a column changes its crossing exactly when one of its ends moves from one side of the row to the other. Each end of the line has a side, and
   the line's change is the `xor` of its two ends' sides (`vEdge`), unless the step is blocked (`vBlocked`).
2. **The whole loop: a handshake.** Sum (with `xor`) over the lines: each point is the end of two lines, so its side is counted twice and cancels. What is left is the
   blocked lines. [`lib/cycle.fab`](../../lib/cycle.fab) proves this once, for any functions:

   ```fable
   erased function loopXorPair<A>(f1 : (A, A) -> Bool, f2 : (A, A) -> Bool, g : (A) -> Bool, ok : (A, A) -> Bool, on : (A, A) -> Bool,
       imp : (a : A, b : A, h : IsTrue(ok(a, b)), n : Id<Bool>[on(a, b), false]) -> Id<Bool>[xor(f1(a, b), f2(a, b)), xor(g(a), g(b))],
       xs : List<A>) -> (h : IsTrue(loopAll<A>(ok, xs))) -> (n : Id<Bool>[loopAny<A>(on, xs), false])
   ```

   If every line satisfies `ok` and none satisfies `on` (blocked), and each line's two values differ by its ends' `g`, the two `xor`s over the loop are equal. `hStep` and
   `vStep` instantiate it: `inside(l, u, v)` equals `inside(l, S(u), v)` when no line blocks the step.
3. **Inside the rectangle no step is blocked** (`hInner`, `vInner`): a blocking line would run through the open rectangle, and `clear` says none does. So the parity at every
   tile of [x1, x2) × [y1, y2) is the parity at (x1 + 1, y1 + 1): inside (`rowWalk`, `colWalk`, `insideAll`). The walk goes left along the row and up along the column, with
   `natAdd(k, x1)` as the index so that one step is one `S`.
4. **The last row and column.** A step onto the right side x2 or the bottom side y2 *can* be blocked, by a line along that side. Then the target tile is on that line, so it is
   on the loop (`hFinal`, `vFinal`). Either way the tile is green. The corner (x2, y2) takes a step right, then one down.

A rectangle one tile thin has no inside tile to start from. It is green when one line's box holds both corners (`holdsB`), and `fillsRect` tries both:

```fable
function fillsFat(l : List<Pt>, x1 : Bin, y1 : Bin, x2 : Bin, y2 : Bin) -> Bool =
  binLeq(inc(inc(x1)), x2) ? (binLeq(inc(inc(y1)), y2) ? (insideB(l, inc(x1), inc(y1)) ? loopAll<Pt>(okInB(x1, y1, x2, y2), l) : false) : false) : false
function fillsRect(l : List<Pt>, x1 : Bin, y1 : Bin, x2 : Bin, y2 : Bin) -> Bool = fillsFat(l, x1, y1, x2, y2) ? true : loopAny<Pt>(holdsB(x1, y1, x2, y2), l)
```

**The binary twins.** The test runs on the `Bin` coordinates, and `boxFilled` wants `Nat` facts. `start` is `inside` at a tile: an `xor` over the loop, where a wrong `false`
from `binLeq` flips the answer. So soundness of `binLeq` (part 1) is not enough: the twin must be *equal* to the specification. `binLeByComplete` proves the other direction, and
`binLeqIs`, `binLtIs` and `binEqIs` the equations:

```fable
erased function insideIs(l : List<Pt>, x : Bin, y : Bin) -> Id<Bool>[insideB(l, x, y), inside(l, toNat(x), toNat(y))] =
erased function enclosedIs(l : List<Pt>, x : Bin, y : Bin) -> Id<Bool>[enclosedB(l, x, y), enclosed(l, toNat(x), toNat(y))] =
```

Each twin is proven equal by congruence lemmas over the loop walks (`loopXorCong`, `loopAnyCong`, `loopAllCong` in [`lib/cycle.fab`](../../lib/cycle.fab)). Completeness of
`binLeq` was possible only after part 1's fix: with `B0(BZ)` "larger" than `BZ`, it wasn't true. `fillsBoxSound` puts it all together:

```fable
erased function fillsBoxSound(l : List<Pt>, p : Pt, q : Pt, h : IsTrue(fillsBox(l, p, q))) -> Filled(l, p, q) = fillsXSound(l, binLeq(p.x, q.x), p, q, h)
```

**`Bool` lemmas by full case split.** The arithmetic of one step reduces to a statement about seven `Bool`s (`vBool`), such as "if the line is along a column, the change of
its crossing is the `xor` of the sides". The proof splits every variable with `if` and closes each of the 128 leaves with `Refl`, `trivial`, or `switch h { }` on a hypothesis
that became `IsTrue(false)`. We generated these lemmas with a small script. A first version collapsed leaves that looked alike, and a goal such as `xor(X, X)` with `X` unsplit
doesn't reduce: `cannot unify Id<Bool>[A ? B … ] with …`. Split every variable, even where both branches end the same.

## 13. No pair makes more: a witness outside

Part 1 bounded every pair by its area. Here a pair may have a large area and still not count, because its box isn't green. So each pair gets a hint: nothing, and then its
area must fit under the answer; or a tile outside the loop that lies in its box.

```fable
data Outside(l : List<Pt>) { MkOutside(w : Pt, erased out : Id<Bool>[enclosedB(l, w.x, w.y), false]) }
function okWith(best : Bin, l : List<Pt>, h : Option<Outside(l)>, p : Tile, q : Tile) -> Bool = switch h {
  None => fits(best, p, q);
  Some(o) => witnessIn(l, o, p, q);
}
```

An `Outside(l)` carries its test result, so the O(n) test runs once per witness, not once per pair. The only way to build one is `outsideBy`, which splits on the test:

```fable
function outsideBy(l : List<Pt>, w : Pt, b : Bool, erased e : Id<Bool>[enclosedB(l, w.x, w.y), b]) -> Option<Outside(l)> {
  if (b) { return None; }
  return Some(MkOutside(w, e));
}
```

That is the `Bool` trick of [2026 Day 7 part 2](../../2026/day07/README.md): the caller passes the test and `Refl`, and `if (b)` refines `e` to `Id<…>[…, false]` in the second
branch. Drop the `if`, and `Some(MkOutside(w, e))` is `cannot unify Id<Bool>[enclosedB(l, w.x, w.y), b] with Id<Bool>[enclosedB(l, w.x, w.y), false]`.

A witness in a box refutes it (`notFilled`): `Filled` applied at the witness gives `enclosed`, the twin's equation turns it into `enclosedB`, and that is `false`. The hints walk
along the pairs ([`lib/pairs.fab`](../../lib/pairs.fab) P8, generic in the hint type `H`):

```fable
function hintedPairs<A, H>(t : (H, A, A) -> Bool, xs : List<A>, hss : List<List<H>>) -> Bool = switch xs {
```

`hintedSub` reads it back for any two places of the list, as a `Sub` (part 1's `allPairsSub` with a hint). The bound is then three cases with no arithmetic:

```fable
erased function pairBound(best : Bin, tiles : List<Tile>, l : List<Pt>, el : Id<List<Pt>>[l, loopOf(tiles)], hss : List<List<Option<Outside(l)>>>,
    ok : IsTrue(hintedPairs<Tile, Option<Outside(l)>>(pairOk(best, l), tiles, hss)), m : Nat, h : Rect(tiles)[m]) -> IsTrue(natLeq(m, toNat(best))) = switch h {
```

**The loop computed once.** `loopOf(tiles)` is a `map` over the tiles: every test that named it would build it again. The program builds it once, `l`, and the certificate
carries `erased el : Id<List<Pt>>[l, loopOf(tiles)]`, which is `Refl` where `reportOn` is called. The proofs `transport` along it (`Outside(l)` is indexed by `l`, `Rect` by
`loopOf(tiles)`).

**Why not part 1's staircases?** They bound every pair by a pair of staircase tiles beyond it, whose box is larger. Here the larger box is usually not green, and its area
is larger than the answer, so it bounds nothing. The witnesses need no order among the tiles.

## 14. The algorithm: compressed coordinates

**Naive.** The best rectangle has 1.6 · 10⁹ tiles, and the bounding box 10¹⁰. Testing tiles, or even rows, is out.

**Compression.** The 248 distinct columns cut the plane into *classes*: each column alone, and the gap between two neighbours if it holds any column. Rows likewise. A line of
the loop starts, turns and ends only on class boundaries, so all tiles of one class cell are alike. That makes a grid of about 500 × 500 cells (245,520). Mark the cells that lines
cover, flood the rest from a corner cell (a stack in an `Array`, no recursion), and count outside cells with 2D prefix sums. Then a box with red corners covers whole cells, and
"is it green" is four array reads: O(n² + C) for n tiles and C ≤ 4n² cells.

**The pitfall: an empty gap.** Two lines on neighbouring columns have no tile between them. If the gap between them were a class, the flood would pass through it, between two
lines that touch in tile terms. The reference did that at first, and `reference/sweep2.py`'s brute force caught it on 19 of 300 small loops. `classesOf` makes a gap a class only
if it holds a column (`v > last + 1`). In our program the same mistake is harmless: a scratch copy that makes every gap a class gives the right answer on the example, the input
and every case, and refuses `slit` with the bound's message instead of the rectangle test's. On the sweep it refuses 93 loops instead of 84, and gives no wrong answer. The
flood is only a hint here: where it leaks, a pair gets a hint the bound can't use, and the certificate refuses. (`cases/neighbours` does not catch it: its two neighbouring lines
don't face each other.)

**The witnesses.** For each pair whose box has an outside cell, the hint is the previous pair's witness if it lies in the box (94 % of the time on the input, 93 % on the large loops of section 18). Otherwise it is the box's first
outside cell, row by row, found by binary search over the prefix sums (the first row with an outside cell, then the first column in it): O(log C). A cell is tested once, O(n),
and remembered. On the input that makes 482 witnesses for 121,296 bad pairs (746 for 1,106,901 on the loop of 1,496 corners). A first version kept a pool of witnesses and scanned it for each pair: 0.62 s on the input and 5.5 s
on a loop of 1,496 corners. With the binary search (and the tie choice below) they take 0.47 s and 2.4 s.

**The best pair.** Of the good pairs with the largest area, the program hands over the first that the rectangle test passes. A tie between a fat rectangle and a thin one
otherwise picked whichever came last, and refused one loop of the sweep needlessly.

**Cost of the certificate.** `fillsBox` is O(n) once. `hintedPairs` is O(1) per pair: part 1's `fits` (a multiplication in binary) for the 1,464 good pairs, an `inBoxB` for the
others. Each witness costs one `enclosedB`, O(n). In all O(n² + w · n) for w witnesses.

## 15. Where it refuses

The theorem is sound, not complete. `reference/sweep2.py` draws random simple loops (polyomino outlines, spread with steps of 1, 1, 2, 3, 5 or 10 between neighbouring
columns and rows) and compares both bundles with a flood fill over the tiles themselves:

| loops (seed) | steps | wrong answers | refused |
|---|---|---|---|
| 300 (9) | 1, 1, 2, 3, 5, 10 | 0 | 84 |
| 300 (10) | 2, 3, 5, 10 | 0 | 0 |

Every refusal is the rectangle test's (the bound passed on all 84 loops). By the shape of the best rectangle: 65 are two tiles thick (`cases/two-thick`: the test needs one
column strictly inside, or one line holding both corners), 15 have a line inside the rectangle with no tile on its other side (`cases/slit`), 3 have the tile next to the corner
on a line, and 1 is a pocket (`cases/pocket`, section 10). Each needs corners on neighbouring columns or rows. Without them, none of 300 loops was refused. That is
measured, not proven.

A test that covers these too would split the rectangle along the slits and allow thin pieces along lines. It isn't needed for the puzzle: on our input the two lines on neighbouring columns don't face each other, and every other gap between
coordinates is at least 2. The best rectangle has its corner at the inner end of the slot, (94607, 50076).

## 16. Pinning the specification

```fable
const exampleLoopIs : Id<List<Pt>>[loopOf(exampleTiles), exampleLoop] = Refl;
const greenPinned : IsTrue(drawn((x : Nat, y : Nat) => enclosed(exampleLoop, x, y), greenDrawing, Z)) = trivial;
```

`greenDrawing` is the puzzle's second picture, nine rows of fourteen tiles. The checker evaluates `enclosed` at every tile and compares it with the drawing: `.` where it is false,
`#` or `X` where it is true. `enclosed` is all that the specification reads of the loop, so this pins `onLoop`, `inside` and `crossing` together on the example. The
puzzle's first picture (the loop alone) adds nothing the specification uses, and took longer to check, so it isn't pinned.

`exampleLoop` is the loop written out in binary (`MkPt(B1(B1(B1(BZ))), B1(BZ))` is 7,1), and `exampleLoopIs` proves it is `loopOf(exampleTiles)` by computation. The checker doesn't
share a `const`: every use of `loopOf(exampleTiles)` reads the numerals again. One row of the drawing over `loopOf(exampleTiles)` costs +5.4 s of `fable check`, over the
literal loop +2.8 s (three runs each, one after another).

The three rectangles the puzzle names are built as `Rect`s by the theorem (`fifteen`, `three`, `twentyFour`; the thin one by `holdsB`), and part 1's best is refused:

```fable
erased function notFifty(f : Filled(loopOf(exampleTiles), pointOf(t11_1), pointOf(t2_5))) -> IsTrue(false) =
  notFilled(loopOf(exampleTiles), pointOf(t11_1), pointOf(t2_5), MkPt(t2_5.x.bin, t7_1.y.bin), trivial, Refl, f)
```

2,1 is in the box of 11,1 and 2,5, and is neither on the loop nor inside it.

## 17. Try breaking it

Each variant was checked with `fable check`.

| Change | Caught by | Message |
|---|---|---|
| no hint means "fine" (`None => true`) | the proof (`hintCase`) | `cannot unify IsTrue(okWith(best, l, None<Outside(l)>, p, q)) with IsTrue(fits(best, p, q))` |
| a witness anywhere (`witnessIn` = `true`) | the proof (`hintCase`) | `cannot unify IsTrue(okWith(best, l, Some<Outside(l)>(MkOutside(l, w, out)), p, q)) with IsTrue(inBoxB(pointOf(p), pointOf(q), w.x, w.y))` |
| every tile outside (`outsideBy` without the `if`) | the checker | `cannot unify Id<Bool>[enclosedB(l, w.x, w.y), b] with Id<Bool>[enclosedB(l, w.x, w.y), false]` |
| the rectangle test dropped (`whenTrue(true, …)`) | the checker (`filledPair`) | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(fillsBox(l, pointOf(two.a), pointOf(two.b)))` |
| the bound test dropped | the checker (`bounded`) | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(hintedPairs<Tile, Option<Outside(l)>>(pairOk(best, l), tiles, plan.hints))` |
| the answer one more (`inc(best)`) | the checker (`filledPair`) | `cannot unify Rect(tiles)[toNat(best)] with Rects(tiles)(toNat(inc(best)))` |
| one more printed (`binInt(answer.n) + 1`) | the proof (`printed`) | `cannot unify Id<String>[showInt(binInt(answer.n)), showInt(natToInt(s))] with Id<String>[shown(tiles, answer), showInt(natToInt(s))]` |
| the alignment refusal in `reportOn` deleted | nothing: it compiles | |

The last one is no hole in the certificate: the specification reads a line as the box of its two ends, and an answer certified without the refusal is right *for that
reading*. On `cases/anti-diagonal` it prints 171396, part 1's answer, since every box between neighbours counts as green there. The puzzle promises lines along rows and
columns, and the refusal says so when the promise is broken.

Bugs in the program (section 14) compile, since nothing about it is trusted. Each makes the program refuse, never answer wrong (scratch copies, built with `--opt`, on the
cases and on `reference/sweep2.py`'s 300 loops, where the honest program refuses 84):

| Change in `solve` | example, input | sweep of 300 loops |
|---|---|---|
| an empty gap made a class (the reference's first mistake) | 24, 1574717268 | 0 wrong, 93 refused |
| a witness at the next class's first value, outside its cell | 24, refused by the bound | 0 wrong, 220 refused |
| the first pair of the largest area taken, the rectangle test not tried on the ties | 24, 1574717268 | 0 wrong, 85 refused |
| the best pair by area alone, filled or not | refused, refused | 0 wrong, 257 refused |

The third shows why the ties are tested: on one loop in 300 the first good pair of the largest area fails the rectangle test and a later one passes it.

In [`lib/rectilinear.fab`](../../lib/rectilinear.fab) (each refused by `fable check` of the module):

| Change | Caught by |
|---|---|
| `clear` without the bottom side | `vInner` |
| one column inside is enough (`inc(x1)` for `inc(inc(x1))`) | `fatOf` |
| the start tile not tested | `fillsFatSound` |
| `crossing` counting lines *left* of x (`natLeq(x, ptX(a))`) | `hEdge` |
| `okInB` without `alignedB` | `okInIs` |
| the bottom side one row off (`natLeq(y2, S(ay))`, with the proof's arguments adjusted) | `vFinal`: `cannot unify Id<Bool>[natLeq(y2, S(ptY(a))), true] with Id<Bool>[natLeq(y2, ptY(a)), true]` |

## 18. What runs, and running it

In the JavaScript (`js/part2.js`), `MkOutside = (w) => …` keeps the tile without its test result, `MkAnswer = (n) => …` the number, and `filledPair` is
`whenTrue(fillsBox(…), (fb) => Certified(MkAnswer(best)), Refused(…))`. Nothing of `boxFilled`, `pairBound` or `loopXorPair` is left. `hintedPairs` and `hintedWith` are
`while` loops. The loop walks (`cycXor`, `cycAny`) recurse once per corner, which is fine at 5,000.

```
fable run 2025/day09/part2.fab 2025/day09/example                 # 24
fable run 2025/day09/part2.fab 2025/day09/input                   # 1574717268
scripts/run.sh 2025 9 2                                            # both JavaScript builds, timed
python3 2025/day09/reference/sweep2.py                             # 300 random loops
python3 2025/day09/reference/sweep2.py 300 10 2,3,5,10             # no neighbouring corners
```

In node, start-up included, on a busy machine (load 7, other jobs; best of two):

| Loop | corners | answer | plain | `--opt` | reference (Python) |
|---|---|---|---|---|---|
| ours | 496 | 1574717268 | 0.51 s | 0.49 s | 0.26 s |
| ours walked three times (input × 3) | 1,488 | 1574717268 | 4.1 s | 4.1 s | 1.3 s |
| a staircase circle | 1,496 | 79999812185 | 2.4 s | 2.4 s | 1.5 s |
| a staircase circle | 3,000 | 80000162649 | 9.8 s | 9.5 s | 6.4 s |
| a staircase circle | 5,000 | 80000728336 | 32 s | | 18 s |
| ours walked ten times (input × 10) | 4,960 | refused | | 70 s | 22 s (1574717268) |

Both the program and the test are quadratic in the corners (all pairs), with C ≤ 4n² cells for the flood: a few thousand corners is the practical limit, in Python as here.
The input × 3 walks the loop three times: every crossing count triples, and an odd count stays odd, so the inside and the answer are the same. Ten times makes every count
even: by the even-odd rule the loop then has no inside at all, while a flood still finds one. The program goes by the flood and hands over a rectangle that the test
refuses. A loop that runs along itself is outside the puzzle's promise. Our specification and the flood read it differently, and the certificate certifies neither.

`fable check` takes 41 s, 26 s of it the drawing pin (section 16), and part 1 checked again with its pins (11 s): every `fable run` pays the same.

[`results.md`](results.md) has every case three ways. Part 1's cases are not loops (their tiles don't line up), and part 2 refuses them. The part 2 cases: `neighbours`
(neighbouring columns, answered), `collinear` (three corners in a row), `huge` (the example times 10²⁵: witnesses beyond 64 bits), and the three refusals of section 15. Every
answer is the reference's.

## What is *not* proven (part 2)

- **The specification**: `onLoop`, `inside` (the even-odd rule), `enclosed`, `Rect`, `Largest`. It is pinned on the puzzle's drawing of the green tiles. The puzzle doesn't
  define "inside". Ours is the geometric inside of the loop, and it differs from a flood over the tiles only on loops with two parallel lines and no tile between them
  (section 10).
- **That the certificate accepts the program's honest output.** It is sound, not complete: section 15 says where it refuses, and that it refuses nothing on loops without
  neighbouring corners is measured, not proven.
- That the loop doesn't touch itself is not checked; the answer is certified for the specification either way.
- **The printer** and **getting to the lines**, as in part 1.
- **The compiler** and node.
