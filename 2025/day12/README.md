# 2025 Day 12: Christmas Tree Farm. A count you can't always decide, certified as a range

**Puzzle.** The summary lists a few shapes of presents, each drawn in a 3 × 3 box, then one line per region under a tree: `12x5: 1 0 1 0 2 2` is a region 12 wide
and 5 long that must take one present of shape 0, one of shape 2, two of shape 4 and two of shape 5. Presents may be turned and flipped, must sit on the grid and
can't overlap. How many regions can fit all of their presents? In the example: **2** (the first two can, the third can't).

Our input has 6 shapes (5 to 7 cells each) and 1,000 regions, from 35 × 35 to 50 × 50, each with 131 to 383 presents. The Python reference
([`reference/part1.py`](reference/part1.py)) gives **557**.

**Plan.**

1. The specification: a placement (`Placed`), "it fits" (`Fits`: every cell inside, no cell twice), and the count (`Tally`), with a proof that it allows one number.
2. Packing is NP-hard in general, and 300 presents in a 50 × 50 region are far beyond a search. But two cheap bounds settle every region of the input:
   - **enough boxes**: if ⌊w/3⌋ · ⌊h/3⌋ ≥ the number of presents, one present per 3 × 3 box fits. Proven for every region (`boxesFit`).
   - **too little room**: if the presents have more cells than the region has, nothing fits. Proven by the pigeonhole principle (`tooBig`).
3. A search for the small regions that neither bound settles, whose placement is tested cell by cell and proven to fit.
4. What is left is **open**. The program certifies a *range* (`Range`): at least `lo` regions fit, at most `hi`. When the two meet, that is the answer, a `Tally`.

Today's ideas:

- **An answer that the program can't always prove, stated as what it can prove.** The example's third region is settled by neither bound, and "no placement fits" is a
  claim about every placement: our search finds none, but nothing proves the search complete. Instead of printing 2 as if it were certain, the program proves
  "between 2 and 3" (`rangeBounds`), names the open region, and prints the count only when the range closes.
- **A layout proven for every size** (`boxesFit`): a test of three comparisons stands for a placement of hundreds of presents, which is never built.
- **The pigeonhole principle for a rectangle**: the rectangle's positions as a list, with "listed exactly when inside" and "none twice" proven
  (`rect`, [`lib/grid.fab`](../../lib/grid.fab) G7), and `fits` from [2025 Day 4](../day04/README.md).

Hitchhiker sections: §6 (indexed families), §9 (`prop`, `Id`), §23 (erasure), §24 (termination). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. Shapes and regions

```fable
data Three { D0 | D1 | D2 } has <Eq>
data Cell3 { MkCell3(x : Three, y : Three) }
data Row3 { MkRow3(a : Bool, b : Bool, c : Bool) }
data Shape { MkShape(top : Row3, mid : Row3, bot : Row3) }
function cellsOf(s : Shape) -> List<Cell3> = filter((p : Cell3) => shapeAt(s, p), box9)
data Region { MkRegion(w : Nat, h : Nat, counts : List<Nat>) }
```

A shape is exactly a 3 × 3 box of `Bool`s: a shape of another size can't be written, so the reading refuses one (`cases/not-3x3`). Its cells are the `#`s
of the nine places in reading order (`box9`). The sizes of a region are `Nat`s, because the proofs count with them; the arithmetic is unary, so the reading
refuses numbers above 100,000 and regions above a million units (a 50 × 50 region is 2,500).

The presents to place are a list of shapes, n copies of each:

```fable
function copies(s : Shape, n : Nat, rest : List<Shape>) -> List<Shape> = switch n { Z => rest; S(k) => Cons(s, copies(s, k, rest)); }
```

The summary is read by printing back ([`lib/reading.fab`](../../lib/reading.fab)'s `Doc`, as on [2025 Day 5](../day05/README.md)): `write` prints the shapes numbered
from 0, a blank line after each, and the regions, so a summary that skips a number (`cases/numbering-gap`), writes `04x4` (`cases/leading-zero`) or `4x4:0`
(`cases/no-space-after-colon`) doesn't print back and is refused.

## 2. The specification

**Turns.** "Presents can be rotated and flipped": the eight turns of a square, from a quarter turn and a mirror.

```fable
data Turn { R0 | R1 | R2 | R3 | F0 | F1 | F2 | F3 }
function quarter(p : Cell3) -> Cell3 = switch p { MkCell3(x, y) => MkCell3(back3(y), x); }
function mirror(p : Cell3) -> Cell3 = switch p { MkCell3(x, y) => MkCell3(back3(x), y); }
```

**A placement** gives every present a turn and the place of its box's top left corner, `(x, y)`, in the order of the list:

```fable
data Placed[ss : List<Shape>] {
    PEnd -> Placed[Nil]
  | PPut<rest : List<Shape>>(s : Shape, t : Turn, x : Nat, y : Nat, more : Placed[rest]) -> Placed[Cons(s, rest)]
}
```

The index is the list of presents, so a placement with a present too few, or of the wrong shape, can't be written. The shape is a field *and* in the index:
our first version had it as an implicit only (`PPut<s, rest>(t, x, y, more)`), and `cellsAll`, which needs it at run time, was refused with
``quantity error: `s` is erased (0 runtime uses) but is used between 0 and many times``. An index is erased; a field that the index names is not.

**It fits** when the placement's cells are all different and all inside the region:

```fable
data Fits(w : Nat, h : Nat, ss : List<Shape>) {
  MkFits(p : Placed[ss], erased apart : Distinct<Pos>[cellsAll<ss>(p)],
         erased within : (q : Pos, e : Elem<Pos>[q, cellsAll<ss>(p)]) -> IsTrue(inRect(w, h, q)))
}
```

`Distinct` ([`lib/elem.fab`](../../lib/elem.fab)) is "no cell twice", the puzzle's "the # part from two different presents can't go in the same place" (and a
present can't overlap itself, which its own shape already rules out). `within` is a "for all" over the cells, as a function from membership.

**The count**: each region either has a `Fits`, or a proof that none exists; n counts the first kind.

```fable
data Tally(shapes : List<Shape>)[rs : List<Region>, n : Nat] {
    TEnd -> Tally(shapes)[Nil, Z]
  | TFits<w : Nat, h : Nat, cs : List<Nat>, rest : List<Region>, n : Nat>(f : Fits(w, h, wanted(shapes, cs)), more : Tally(shapes)[rest, n])
      -> Tally(shapes)[Cons(MkRegion(w, h, cs), rest), S(n)]
  | TNot<w : Nat, h : Nat, cs : List<Nat>, rest : List<Region>, n : Nat>(no : (f : Fits(w, h, wanted(shapes, cs))) -> Absurd, more : Tally(shapes)[rest, n])
      -> Tally(shapes)[Cons(MkRegion(w, h, cs), rest), n]
}
```

`oneTally` proves that a list of regions has one count: a region can't both fit and not (`switch no(f) { }`). Without it, a `Tally` could be a list of
promises with a free number at the end; with it, the number is determined by the regions.

**Offsets are `Nat`s.** A box whose corner is one column left of the region can't be written. That loses no placement when every shape has a `#` in its
first and last row and column: then a present inside the region has its corner inside too. The reading checks this (`spans`), and both the example and the
input pass; a shape that doesn't is refused (`cases/not-spanning`). This is an argument about the specification, not a proof: see the end.

## 3. The algorithm: two bounds, and a search for what they leave

**Sizing up.** A region of the input is up to 50 × 50 with up to 383 presents, eight turns each and ~2,500 places per turn. Exact packing is NP-hard, and
a backtracking search over this is hopeless: the exact search below needs 1.6 million nodes for the example's third region, a 12 × 5 with 7 presents.

But the input is not built to need it. On every one of its 1,000 regions one of two bounds holds, and no region comes near the gap between them:

| | regions | closest to the other bound |
|---|---|---|
| ⌊w/3⌋ · ⌊h/3⌋ ≥ presents (one per 3 × 3 box) | 557 | at least 355 cells left free (some with no box to spare) |
| cells of the presents > w · h | 443 | at least 55 presents more than boxes (some with one cell too many) |

**Lower bound: enough boxes.** Cut the region into ⌊w/3⌋ columns and ⌊h/3⌋ rows of 3 × 3 boxes, and put one present, unturned, in each. Any shape fits its own
box, and boxes don't overlap. O(1): three comparisons, and the layout is never built.

**Upper bound: too little room.** A placement covers `need(ss)` cells, all different and all inside, so `need(ss) ≤ w · h`. O(presents).

**The rest: a search** for regions of at most 400 units (`searchArea`), plain effectful code (`search`, section 8):

- **Backtracking on the first free cell** in reading order: either a present covers it with its first cell (its *anchor*) there, or it stays empty, which
  is allowed only while the region has spare cells (`slack`). Every cell before the first free one is decided, so each placement is found once, in one order.
- **Turns deduplicated** by the set of cells they give (a 9-bit mask): a symmetric shape is tried in fewer turns. The candidates for each cell (kind, spot,
  cells covered) are computed once.
- **A memo of failed states.** A present anchored before the first free cell j reaches at most two rows down and two columns sideways, so the cells that
  can already be taken from j on lie in the next 2w + 2. Those cells and the presents left are the whole state; a state that failed once fails again. On
  the example's third region: 4.5 million nodes without the memo, 1.6 million with it.
- **A budget** of 3 million nodes (`searchBudget`): over it, the region stays open.

Our search takes 5 s in node on the example's third region (BigInt arithmetic and `Array` reads dominate the profile), the Python reference without
memo 61 s. It doesn't matter for the input, which never reaches it: 0.17–0.24 s for both bundles.

## 4. Enough boxes: a layout proven for every region

```fable
function lay(ss : List<Shape>, bs : List<Pos>) -> Placed[ss] = switch ss {
  Nil => PEnd;
  Cons(s, rest) => switch bs {
    Nil => PPut(s, R0, Z, Z, lay(rest, bs));
    Cons(b, bt) => switch b { MkPos(r, c) => PPut(s, R0, thrice(c), thrice(r), lay(rest, bt)); };
  };
}
```

`lay` puts the presents into a list of boxes, box (r, c) at `(3c, 3r)`. With `thrice` (3n by three `S`s per step, [`lib/nat.fab`](../../lib/nat.fab)) a box's
corner is a `Nat` the proofs can take apart by induction. The boxes are `rect(bw, bh)`, the positions of the bw × bh rectangle of boxes:

```fable
function rowPos(r : Nat, w : Nat) -> List<Pos> = switch w { Z => Nil; S(j) => Cons(MkPos(r, j), rowPos(r, j)); }
function rect(w : Nat, h : Nat) -> List<Pos> = switch h { Z => Nil; S(k) => appendList(rect(w, k), rowPos(k, w)); }
```

The theorem:

```fable
erased function boxesFit(w : Nat, h : Nat, bw : Nat, bh : Nat, ss : List<Shape>, hw : IsTrue(natLeq(thrice(bw), w)), hh : IsTrue(natLeq(thrice(bh), h)),
    hn : IsTrue(natLeq(lengthNat(ss), natMul(bh, bw)))) -> Fits(w, h, ss) =
```

Its two halves:

- **All different** (`layDistinct`). Within one present, the cells are different because the nine places of the box are (`box9Distinct`, by computation with
  `distinctOf`), and placing is one-to-one: the offset cancels (`plusCancelL`) and a place 0, 1 or 2 comes back from its distance (`val3Inj`). Across two
  presents, every cell knows its box: `third(3a + d) = a` for d < 3 (`thirdPlus`, [`lib/natprops.fab`](../../lib/natprops.fab) N20), so `boxOf` of any cell of
  the present in box (r, c) is (r, c) (`keyPlace`). The boxes are different (`rectDistinct`), so the cells are.
- **All inside** (`layInside`). A cell is at 3a + d with a < n boxes and d < 3, and 3n ≤ w, so 3a + d < w (`thriceBelow`).

The last `Nil` arm of `lay` (more presents than boxes) never happens: the length test rules it out, and the proofs close that arm with `switch len { }`.

This is the cheapest kind of certificate: a theorem for every size, so the run-time test is the theorem's hypotheses. `natMul(bh, bw)` and `thrice` are unary,
but the numbers are at most a few thousand.

**Try it.** Change `lay`'s row offset from `thrice(r)` to `S(thrice(r))` (one row lower). The program still runs on the input, but it no longer checks:

```
2025/day12/part1.fab:283:121: type error: cannot unify Elem<Pos>[z, cellsAll<Cons<Shape>(s, rest)>(lay(Cons<Shape>(s, rest), Cons<Pos>(MkPos(r, c), bt)))]
  with Elem<Pos>[z, appendList<Pos>(cellsOfPut(s, R0, thrice(c), thrice(r)), cellsAll<rest>(lay(rest, bt)))]
```

## 5. Too little room: the pigeonhole principle

```fable
erased function areaBound(w : Nat, h : Nat, ss : List<Shape>, f : Fits(w, h, ss)) -> IsTrue(natLeq(need(ss), natMul(h, w))) = switch f {
```

`fits` ([`lib/howmany.fab`](../../lib/howmany.fab), from [2025 Day 4](../day04/README.md)) says: a list with no element twice, all of whose elements are in
another list, is no longer than it. The cells of a fitting placement are such a list, and the other list is the rectangle's positions, `rect(w, h)`, with
the three facts [`lib/grid.fab`](../../lib/grid.fab) G7 now provides:

```fable
erased function rectLength(w : Nat, h : Nat) -> Id<Nat>[lengthNat(rect(w, h)), natMul(h, w)] = switch h {
erased function rectIn(w : Nat, h : Nat, q : Pos) -> (i : IsTrue(inRect(w, h, q))) -> Elem<Pos>[q, rect(w, h)] = switch q {
erased function rectDistinct(w : Nat, h : Nat) -> Distinct<Pos>[rect(w, h)] = switch h {
```

The placement covers `need(ss)` cells counted with repetition (`cellsLength`, through `lenAppend` and `lenMap`), so `need(ss) ≤ h · w`. If the test says
otherwise, there is no `Fits` (`tooBig`). The rectangle's list is never built: it lives in the proof.

## 6. A placement from the search, tested

```fable
function packCellsOk(w : Nat, h : Nat, cells : List<Pos>) -> Bool =
  both(allWith<Pos>((q : Pos) => inRect(w, h, q), cells), allPairs<Pos>((u : Pos, v : Pos) => not(posEq(u, v)), cells))
```

The search's spots become a `Placed[ss]` (`placeAll`, `None` if there are too few or too many), and `packOk` tests every cell inside and every pair
different, O(k²) for k cells: fine for the regions of at most 400 units that are searched. `packFits` turns the test into `Fits` with `distinctOf` and
`allWithElem` ([`lib/pairs.fab`](../../lib/pairs.fab)). A wrong spot from the search is a refusal, never a wrong count.

## 7. The count as a range

A hint per region, from the plain code, and its test:

```fable
data Hint {
    InBoxes(bw : Nat, bh : Nat)       // bw boxes across, bh down
  | TooBig                            // more cells than the region has
  | Packed(spots : List<Spot>)        // a place for each present, in the order of `wanted`
  | Unsure(why : String, searched : Bool)  // nothing to prove: the region stays open (searched: in vain)
}
```

`decide` turns a hint into a `Verdict`: `Yes` with an erased `Fits`, `No` with an erased refutation, or `Open` with a reason. `Open` needs no test: it claims
nothing. The verdicts go into a range:

```fable
data Range(shapes : List<Shape>)[rs : List<Region>, lo : Nat, hi : Nat] {
    REnd -> Range(shapes)[Nil, Z, Z]
```

`RFits` adds one to both ends, `RNot` to neither, `ROpen` to `hi` only. Two theorems say what a range means:

```fable
erased function rangeBounds(shapes : List<Shape>, rs : List<Region>, lo : Nat, hi : Nat, n : Nat, r : Range(shapes)[rs, lo, hi])
    -> (t : Tally(shapes)[rs, n]) -> IsTrue(both(natLeq(lo, n), natLeq(n, hi))) = switch r {
erased function rangeTally(shapes : List<Shape>, rs : List<Region>, lo : Nat, hi : Nat, r : Range(shapes)[rs, lo, hi]) -> (e : Id<Nat>[lo, hi]) -> Tally(shapes)[rs, lo] = switch r {
```

`rangeBounds`: whatever the true count is, it lies between the ends. `rangeTally`: if the ends meet, no region is open (an open one would make `hi` larger
than `lo`, `openShut`), and the range *is* a tally. So the answer is

```fable
data Answer(shapes : List<Shape>, rs : List<Region>) { MkAnswer(n : Nat, erased tally : Tally(shapes)[rs, n]) }
```

built only when `natEq(lo, hi)`. Otherwise the program prints the range and the open regions. When every open region was searched to the end and nothing
was found, it puts the search's count first, so that the example's output starts with the puzzle's answer:

```
2 (proven: between 2 and 3; open: region 3 (12x5): an exhaustive search finds no placement (not proven))
```

When a region was too large to search (or the search ran out of budget), it prints `undecided (proven: between 1 and 2; open: …)` (`cases/too-large`): there
is no count to stand behind, not even the search's.

The regions are walked from the last, each step putting one in front of the range, so that `certifyBack` is a loop (as on [2025 Day 10](../day10/README.md)), and
`reverseReverse` gives the range for the regions in their order.

**Why not prove the third region?** "No placement of 7 presents in 12 × 5" is a claim about every placement. A proof would be the search itself, written so that
a type can see it complete: every cell covered or left empty, every candidate tried, the memo's states sound. That is a certificate of the size of the search
(1.6 million nodes) for a region that is not in the input. The range costs two theorems and says exactly what is known.

## 8. Pinning the specification

Section 11 of `part1.fab` checks at compile time:

- the summary that the reading must find on the example, printed back to the example's 33 lines (`exRead`);
- **the eight turns** of shape 0, drawn, against pictures computed independently in Python (`exTurns`). A turn that transposes instead of turning is
  refused there, and only there;
- **the puzzle's two drawings**: the placements of regions 1 and 2, drawn with a letter per present by the specification's own `placeAt`, are the puzzle's
  pictures (`exDrawn1`: `AAA./ABAB/ABAB/.BBB`, and `exDrawn2`), and region 1's passes `packOk` (`exFits1`);
- refusals: two presents in the same corner, and region 1's layout in a 4 × 3 region (`exOverlap`, `exOutside`);
- that region 3 is settled by neither bound (`exArea3`: 49 cells ≤ 60, but 7 presents > 4 boxes).

A pin `packOk` of region 2's placement (42 cells, 861 pairs) cost 9.5 s of `fable check` and was dropped: the drawing pins more (every letter in its place)
for about 2 s, and the run-time test covers the rest. The pins take `fable check` from 7.5 s to 13 s (measured one check at a time), which `fable run` pays each time.

## 9. Try breaking it

Each variant in the scratchpad, and what happens:

| variant | result |
|---|---|
| test one box more across (`boxesBy(w, h, S(bw), bh, …)`) | type error: `cannot unify IsTrue(both(natLeq(thrice(bw), w), …)) with IsTrue(both(natLeq(thrice(S(bw)), w), …))` |
| the area test with `S(natMul(h, w))` (off by one) | type error: `cannot unify IsTrue(not(natLeq(need(ss), S(natMul(h, w))))) with IsTrue(not(natLeq(need(ss), natMul(h, w))))` |
| `packOk` without the pairwise test | type error at the pin `exOverlap`; without the pins, at `packFits`: `cannot unify IsTrue(packOk(w, h, ss, p)) with IsTrue(both(…))` |
| `lay` one row lower | type error at `layKeys` (section 4) |
| `Fits` without `apart`, or without `within` | type error in `areaBound`: the pigeonhole argument needs both |
| `quarter` transposing (`MkCell3(y, x)`) | type error at the pin `exTurns` |
| the hint rounds the boxes up (`(w + 2) / 3`) | `refused: the hint for region 1000` on the input, region 3 on the example |
| candidates without the anchor offset | `refused: the hint for region 2` on the example |
| the area hint with `>= w * h - 7` | the input still prints 557 (none of its regions has between w · h − 7 and w · h cells); the example: `refused: the hint for region 1` |
| no `spans`, `countsFit` or size guard | compiles and runs: these are messages, not proofs (below) |

Note the "a failing pin hides the real error" again ([Days 8, 9](../../CLAUDE.md)): `packOk` without the pairwise test was reported at a pin 500 lines below
the proof that breaks.

## 10. What runs

`decide` in `js/part1.opt.js`:

```js
case "InBoxes": { let bw = $s.bw; let bh = $s.bh; return whenTrue(… natLeq(lengthNat(ss), natMul(bh, bw)) … natLeq(thrice(bh), h) … natLeq(thrice(bw), w), (ok) => Some(Yes), None); }
case "TooBig": { return whenTrue(natLeq(need(ss), natMul(h, w)) ? false : true, (big) => Some(No), None); }
```

`Yes` and `No` are bare tags: `boxesFit`, `layDistinct`, `areaBound` and `rangeTally` appear nowhere in either bundle. `certifyBack` is a `while (true)` loop.

| input | `part1.js` | `part1.opt.js` |
|---|---|---|
| our input (1,000 regions) | 0.24 s | 0.17 s |
| the regions ×3, ×10 | 0.49 s, 1.45 s | 0.50 s, 1.18 s |
| the example (one 12 × 5 searched in vain) | 5.1 s | 5.6 s |
| one 1000 × 1000 region with 600,000 presents | 0.67 s | 0.65 s |

`results.md` runs every case three ways; all agree with `fable run`. The random sweep ([`reference/sweep.py`](reference/sweep.py)) draws regions of 3 to 7 units a
side with the example's shapes, so that all four paths run, and compares both bundles with the reference, whose search also checks the two bounds:

```
regions: 25 by area, 157 by boxes, 33 searched, fit, 43 searched, no fit
100 inputs x 2 bundles: 0 wrong, 0 refused, 86 regions left open by the search
```

The 86 open regions are the 43 "no fit" twice: each a proven range whose lower end is the reference's count.

## 11. Running it

```
fable check 2025/day12/part1.fab                                   # about 13 s, 5 of them the pins
fable run 2025/day12/part1.fab 2025/day12/example                  # 2 (proven: between 2 and 3; open: region 3 …)
scripts/run.sh 2025 12 1                                           # both bundles on the input: 557
python3 2025/day12/reference/part1.py 2025/day12/input             # the reference
python3 2025/day12/reference/sweep.py 100 1                        # the random sweep
```

What to try: give the example's third region one present of shape 4 fewer (`12x5: 1 0 1 0 2 2`, region 2's line): the search finds a placement, `packOk` passes,
and the answer becomes 3 with no range. Or change `searchArea` to 50 and watch the example's output turn into `undecided`.

## What is *not* proven

- **The example's third region.** The program proves only that the example's count is 2 or 3. That no placement fits 12 × 5 is the search's word: it is
  exhaustive by design and agrees with the reference's independent search, but no proof says it misses nothing. The output says so. Our input needs no search.
- **The specification**: that `Fits` with eight turns and `Nat` offsets is the puzzle's "fit". The turns are pinned (drawn), and the puzzle's two pictures are
  drawn by `placeAt`. That `Nat` offsets lose no placement holds for shapes with a `#` on every side of their box; the reading refuses other shapes, but the
  argument that this is enough is on paper.
- **The guards that no type holds**: `spans`, one count per shape (`wanted` would stop at the shorter list) and the size cap (unary numbers) are messages.
  Deleting them still compiles, and the answers are then those of the specification's reading of such an input.
- **Parsing**: printing back proves that the summary read is *a* reading of the text, through `write`, which is pinned on the example.
- **Completeness of the certificate**: nothing proves that an honest hint passes its test. The sweep found no refusal.
- The compiler, and the release's checker.
