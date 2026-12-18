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

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §23 (erasure), §24 (totality). Checked with the released fable 0.48.0.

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
