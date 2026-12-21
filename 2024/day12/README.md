# 2024 Day 12: Garden Groups. Regions as an equivalence closure, and every region's area and perimeter from one breadth-first forest, counted by a theorem about subtrees

**Puzzle.** A map of garden plots, one capital letter per plot for the plant it grows. Plots of the same plant that touch, up, down,
left or right, form a region. A region's area is its number of plots; its perimeter is the number of plot sides that face neither a
plot of the region nor anything (the map's edge counts). Fencing a region costs area × perimeter, and the answer is the total over
every region. The puzzle's first map, `AAAA / BBCD / BBCC / EEEC`, costs **140**; the region of O's with four X's inside it, **772**;
the 10 × 10 example, **1930**.

Our input is 140 × 140, with 596 regions; the largest has 288 plots. The Python reference ([`reference/part1.py`](reference/part1.py))
floods each region breadth-first from its first plot in reading order and counts its plots and fenced sides: **1431440**.

**Plan.**

1. Say what a region is without searching for it: the plots that a chain of touching plots links to p, in either direction (2025 Day
   8's [`lib/linked.fab`](../../lib/linked.fab), `Linked`). Its area and its perimeter are "how many" ([`lib/howmany.fab`](../../lib/howmany.fab),
   2025 Day 4) of the plots in it and of the sides around it. Each region is priced once, at its first plot in reading order.
2. Flood every region in plain code, breadth-first, and keep what the search knows at every plot: the region's first plot (the
   *root*), the way back to the plot it was reached from (the *parent*), its depth, and the area and fence of the plots reached
   through it (its *subtree*).
3. Lay these hints over the map and test every plot with its four neighbours: nothing missing from a region, nothing made up, and the
   sizes adding up.
4. Prove, once for every forest given by parent pointers, that sizes which pass the local test count what lies under each node
   (`subtreeHowMany`, new in [`lib/forest.fab`](../../lib/forest.fab)). The search tree of a region is such a forest, and under its root lies
   exactly the region, so the root's two sizes are the area and the perimeter.

Today's ideas:

- **A spanning tree counts its region.** 2025 Day 8 proved labels to be exactly the connected components with a closed test and a parent
  of lower rank. Here the same parents also carry *sizes*, and a theorem about subtrees turns "my size is mine plus my children's" into
  "my size is how many things lie under me". One forest counts two measures, the plots and the fenced sides, since what a node owns is a
  parameter.
- **Sums in binary, to stay out of `fable:intprops`.** The test adds four children's sizes; proving such a sum with `Int` needs
  `eqSound` from `fable:intprops`, and importing that module ran `fable check` out of stack (below). The hints' sizes are `Bin`s, added
  and compared with [`lib/bin.fab`](../../lib/bin.fab)'s proven `add` and `binEq`, and new lemmas carry them to `Int` (`addInt`, `binEqInt`, `add4Int`).

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The garden

```fable
const Plant : Type = Nat;
const Garden : Type = List<List<Plant>>;
const capitals : String = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letters : Nat = intToNat(26);
function plantText(n : Plant) -> String =
  natLt(n, letters) ? substr(capitals, natToInt(n), natToInt(n) + 1) : strcat("#", strcat(showInt(natToInt(n)), "#"))
function render(row : List<Plant>) -> String = joinWith("", map(plantText, row))
```

A plant is its letter's place in the alphabet: "the same plant" is then `natEq`, which [`lib/natprops.fab`](../../lib/natprops.fab)'s
`natSound` proves sound. The reading is certified by printing back (2026 Day 11's [`lib/reading.fab`](../../lib/reading.fab)): a guess
reads each character's code (`stringCodeAt`), and a character that is no capital gets a plant that prints as something else, so the
line is refused.

Printing back makes the garden a function of the text only if the printer is **unambiguous**: no two gardens may print alike. A `Nat`
has more values than there are letters, so the plants from 26 up need a spelling too. `guess` never makes one, but a garden in a type
can hold any `Nat`. Our first `plantText` printed them as nothing (a `substr` past the end), so the text `AAA` printed back from three
A's (price 3 · 8 = 24) and from A, 26, A, A (4 + 4 + 2 · 6 = 20): one text, two totals, and an `Answer` for each. Nothing in the proofs notices. They are
about the garden in the answer, and a test run on the input can't meet a garden that `guess` never builds. Now such a plant prints as
`#26#`, a token that begins and ends with a character no capital is, so a line splits into plants one way only (pinned: `pastZ`).

We first used [`lib/letters.fab`](../../lib/letters.fab)'s 26-constructor `Letter`, as 2025 Day 11 does. It works, but it is one of the
modules that pushed this day's check over node's stack (section 9).

## 2. The specification: regions, perimeters, prices

```fable
prop Touch(g : Garden, p : Pos, q : Pos) {
  MkTouch(d : Dir, e : Id<Option<Pos>>[nbP(p, d), Some(q)], l : Plant,
    at : Id<Option<Plant>>[atPos<Plant>(g, p), Some(l)], same : Id<Option<Plant>>[atPos<Plant>(g, q), Some(l)])
}
function Touches(g : Garden) -> (Pos, Pos) -> Prop = (p : Pos, q : Pos) => Touch(g, p, q)
function Region(g : Garden, p : Pos) -> (Pos) -> Prop = (q : Pos) => Linked<Pos>(Touches(g))[p, q]
```

"Touching (horizontally or vertically)" is `nbP` ([`lib/grid.fab`](../../lib/grid.fab)): q is p's neighbour across one of its four sides, and
both grow plant l. A region is everything a chain of such steps reaches. `Linked` is the equivalence closure, so chains may go back and
forth, which is what "form a region" means: a U-shaped region is one region, though no straight walk crosses it.

```fable
data Fence { MkFence(plot : Pos, way : Dir) }
prop Bound(g : Garden, p : Pos, b : Fence) {
  MkBound(q : Pos, d : Dir, is : Id<Fence>[b, MkFence(q, d)], inside : Linked<Pos>(Touches(g))[p, q],
    open : (q2 : Pos, e : Id<Option<Pos>>[nbP(q, d), Some(q2)], l : Linked<Pos>(Touches(g))[p, q2]) -> Absurd)
}
```

The perimeter counts *sides*: a side of a plot q of the region, such that the plot across it, if there is one, is not in the region. A side
off the map has no plot across it, so `open` holds there by an empty `switch`. Region and perimeter are each a `HowMany` (exactly n things
have the property), and the price of one plot is either the whole region's, at its first plot in reading order, or nothing:

```fable
function First(g : Garden, p : Pos) -> Prop = (q : Pos, l : Linked<Pos>(Touches(g))[p, q], k : IsTrue(posBefore(q, p))) -> Absurd
```

```fable
data Price(g : Garden, p : Pos, k : Int) {
    Counted(a : Int, f : Int, first : First(g, p), area : HowMany<Pos>(Region(g, p), a),
      per : HowMany<Fence>(Perimeter(g, p), f), ek : Id<Int>[k, a * f])
  | Skipped(q : Pos, l : Linked<Pos>(Touches(g))[p, q], earlier : IsTrue(posBefore(q, p)), ek : Id<Int>[k, 0])
}
```

`posBefore` is new in `lib/grid.fab` (G13): the reading order on positions, row first. `Total(g)[ps, n]` adds the prices of the plots
`ps`, the answer's type holds `Total(g)[plots(g), n]` for every plot, and `oneTotal` proves that this allows one n: a first plot can't be
`Skipped` (a region's plot would come before it), and areas and perimeters are unique (`oneHowMany`). So "the total price" is a number, and
`printed` shows that the printed text is that number's.

## 3. The algorithm: one flood per region, and sizes from the leaves up

The naive way is what the reference does: flood a region, then walk its plots again to count fenced sides. That is already O(plots), and
fast. The question is what the certificate looks like, since a test of the answer must not repeat the search.

What a search knows is a **spanning tree**: every plot it reaches was reached from one plot, its parent. Record the parent as a
direction, and the depth. Then, going through the plots in the reverse of the order they were reached (children before their parent),
each plot's subtree area is 1 plus its children's, and its subtree fence is its own fenced sides plus its children's. At the root, these
are the region's area and perimeter. Every plot is queued once and reads its four neighbours twice: O(plots).

```fable
effect function hintsOf(rows : Garden) -{IO}-> Hints {
```

The program numbers plots r · w + c in `Array`s (w is the longest row; a shorter row's missing places have no plant), floods in reading
order, so that each root is its region's first plot, and finally writes a `Hint` per plot. Positions come from one array of shared naturals
(2024 Day 10), and sizes go into binary with `binOfFuel`.

## 4. The certificate: a hint at every plot, and two tests

```fable
data Hint { MkHint(root : Pos, parent : Option<Dir>, rank : Bin, area : Bin, fence : Bin) }
```

```fable
function closed(l : Plant, rt : Pos, o : Option<L>) -> Bool = sameAs(l, itemOf<Plant, Hint>(o)) ? rootIs(rt, o) : true
```

```fable
function areaOk(hn : Hint, f : Four<Option<L>>) -> Bool = binEq(hArea(hn), add(B1(BZ), kidsB(areaOf, f)))
function fenceOk(l : Plant, hn : Hint, f : Four<Option<L>>) -> Bool = binEq(hFence(hn), add(ownB(l, f), kidsB(fenceOf, f)))
```

Every plot, with its four neighbours (`sides` of 2024 Day 6), passes:

- `closedAll`: a neighbour of the same plant has the same root. Nothing is missing from a region.
- `parentOk`: the parent is a neighbour of the same plant with a lower rank. Nothing is made up: a mark has a reason, and the rank
  rules out circles of reasons (2025 Day 7).
- `binLeq(rank, top)`: no rank is above `top`, the deepest level of the search. The induction on subtrees needs a bound.
- `areaOk`, `fenceOk`: the sizes are the plot's own plus its children's. A child is a neighbour whose parent points back (`kidOf`);
  `ownB` counts the sides that face another plant or nothing.

A second walk (`gridIx`, which knows the position) tests each plot against its place: a plot without a parent is its own root, and no plot
comes before its root (`posUpTo`). The first test is `allPass` over [`lib/around.fab`](../../lib/around.fab)'s neighbourhoods, with
`fits(top)`; both are one pass over the map.

## 5. The proof

**Marks are regions.** "Has root r" is kept by every touching step, in both directions, because the test is closed
(`markFwd`, `markBwd`), so `keepTo` carries it along any chain: everything linked to r is marked r (`markLinked`). The other way, a
plot's chain of parents is a chain of touching steps (`touchUp`: a parent has the same plant and is a neighbour), so a plot is
linked to the root its parents lead to (`linkedUp`, from `underLinked`). The root is where the chain of parents ends, by
`underRoot`; with the rank it must end.

**Sizes are counts.** This is the theorem of the day, in [`lib/forest.fab`](../../lib/forest.fab):

```fable
erased function subtreeHowMany<A, K, B>(up : (A) -> Option<A>, W : (A) -> (B) -> Prop, at : (A, K) -> Option<A>, slots : List<K>, s : (A) -> Int,
```

Given parent pointers `up`, and a number `s(p)` at every node that is p's own count plus `s` of each child (children found in `slots`,
here the four directions), `s(p)` is how many things lie under p: `HowMany<B>(Owns(up, W, p), s(p))`. What a node owns is the parameter
`W`. The things under p are p's own, or under exactly one child. Two children's subtrees can't meet, since a chain of parents is unique,
and p is not under its children, by the rank. So [`lib/howmany.fab`](../../lib/howmany.fab)'s `addHowMany` and
[`lib/pairs.fab`](../../lib/pairs.fab)'s `unionHowMany` add the parts up. It is an induction on how far the rank still is from `top`.

The day uses it twice (`measured<B>`): with W the plot itself (`PlotAt`, one each) the root's `area` counts the plots under it, and
with W the plot's fenced sides (`FenceAt`, summed over the four directions with `sumOf4`, new in `lib/pairs.fab`) its `fence` counts
the sides. Then `areaIs` and `perimeterIs` move these counts to `Region` and `Perimeter` with `sameHowMany`: the plots under r are
exactly r's region (above), and a side owned by a plot of the region whose neighbour is another plant, or nothing, is exactly a `Bound`
(`ownedBound`, `boundOwned`: a neighbour of the same plant would be in the region).

**Each region once.** At a root, `First` holds: a plot linked to r is marked r, so no plot of the region comes before r (`notBefore`, from
`posUpTo`). At any other plot, its root comes before it, and it is `Skipped`. `totalIs` walks `plots(g)` and assembles the `Total`.

**Sums in binary.** The test computes `add(B1(BZ), kidsB(areaOf, f))` in `Bin`; the theorem wants `Int`s. `binEqInt` turns a passing
`binEq` into an `Id<Int>` between the `binInt`s, and `addInt` and `add4Int` (new in `lib/bin.fab`) say that `binInt` of a sum is the
sum of the `binInt`s. Each one is a chain of `binIntOk`, `addSound` and `plusInt`, all proven earlier. No `Int` equation is ever
decided at run time.

## 6. The program

```fable
function placedOn(text : List<String>, read : Read<List<Plant>>(render, text), h : List<List<Hint>>, top : Bin, lg : List<List<L>>,
```

`certifyOn` runs the first test, `placedOn` the second, and only then builds the `Answer`. The number is `sumOfAcc` of each plot's price
as the hints give it (`priceIn`: area × fence at a root, 0 elsewhere). In the `--opt` bundle the proofs are gone, and `MkHint` and
`MkAnswer` keep their run-time fields only:

```
const MkAnswer = (read, n) => ({ tag: "MkAnswer", read, n });
function certifyOn(text, read, h, top, lg) {
  return whenTrue(gridAll(part1$m$fits(top), Nil, lg), (ok) => placedOn(text, read, h, top, lg), Refused("refused: the hints don't fit the garden"));
}
```

On the input both bundles take about 0.4 s (`scripts/run.sh 2024 12`). A profile of the plain bundle: building the hints 26%, the two tests
35%, printing back 9%, the read-out 6%. Stacked inputs grow faster than linearly: the input ×3 (420 × 140) takes 1.2 s, ×10 (1,400 × 140)
7.6 s, and side by side ×10 (140 × 1,400) 5.0 s. Two costs grow with the size of the map, not only with the number of plots. The read-out
looks each plot up by position (`atPos`, which walks the rows), and positions and roots are unary `Nat`s compared in `posEq` and `posUpTo`.
At puzzle size neither matters. A walk over the labelled rows in place of `atPos` would make the read-out linear, but it would need a
lemma relating it to `where`; we didn't write it. Long lines show it most: a single row of 20,000 plots of two letters takes 4.4 s, and
one of 100,000 A's 40 s, against 0.9 s for 20,000 A's in a column.

The same stress found a stack overflow in the program. A row of 12,000 plots crashed both bundles with `RangeError: Maximum call stack
size exceeded` in `natToInt`, which `hintsOf` called on the row's `lengthNat`. `fable:nat`'s `natToInt` is not a loop (2026 Day 4). The
program now counts the row in a loop, and `cases/long-row` keeps the 12,000. Nothing larger overflows: one row of 100,000 runs.

## 7. Pins

The proofs say the program meets the specification as written; the pins say the specification is the puzzle's.

- `capitalsPrint`, `pastZ`: plants print as their capitals, and a plant from 26 up as a token of its own: A, 26, A prints `A#26#A`, not
  `AA`, the garden of two A's.
- The first map, `smallRows`, checked against the puzzle's lines (`smallLines`), with the hints the program computes for it written
  out (`smallHints`). They pass both tests, the sum is 140 (`smallSum`), and `smallTotal` proves that **every** total the specification
  allows for that map is 140: `totalIs` at the hints, and `oneTotal`.
- Refusals on that map: the C region's root with a fence of 9 instead of 10 (`sideForgotten`), and the D plot hung under the C next to
  it (`otherPlant`).

`smallSum` is the pin that catches a joint mistake. Price a region at area + perimeter, in the specification's `Price` *and* in the
program's `priceIn`, adjust the two `cong`s of `onePrice`, and everything else checks. That includes `totalIs`, since the proof
only uses that the two agree. With the pins removed the file checks; with them it is
``cannot unify Id<Int>[sumOfAcc<Pos>(priceOf(labelGrid<Plant, Hint>(smallRows, smallHints)), plots(smallRows), 0), sumOfAcc<Pos>(…)] …``
at `smallSum`.

`guess` has no pin: `stringCodeAt` doesn't compute in types (`Id<Option<Int>>[stringCodeAt("C", 0), Some(67)] = Refl` is refused), and
printing back checks every line it reads anyway. `fable check` takes 36 s, of which the pins take about 10 s.

## 8. Try breaking it

Each test the proof uses, deleted, is a type error. The first error appears where a proof spells the test out (2024 Day 10 part 2):

- without `closedAll`: `closedAt` (``cannot unify IsTrue(cellOk(top, l, hn, f)) with IsTrue(both(closedAll(l, hn, f), treeOk(top, l, hn, f)))``);
- without the rank comparison in `upOk`, or without the same plant: `upRank`. With `upRank`'s restatement changed too, the plant's error
  moves to `upSame`, the lemma that needs "the parent has the same plant";
- without `posUpTo` in `placedAt`: `placedHere`; with `rootHere` always true: `markTopBy`, which needs "a plot without a parent is the root";
- without the 1 in `areaOk`: `areaAt`. With `areaAt` restated for the weaker test, the error moves to `plotsAt`, where a hint's area
  meets the plot's own count: ``cannot unify Id<Int>[1+(kidVal(areaOf, Up, …)+…)] …``;
- without the children in `fenceOk`, or without the bound on the rank: `fenceAt`, `boundAt`.

The program's bugs are refusals: a fence without the sides off the map, a parent pointer that points the wrong way, or a root that is not
its region's first plot fails a test, and the message names which.

The sweep [`reference/sweep.py`](reference/sweep.py) runs both bundles on random maps against the reference (patches grown from random
letters, noise, stripes, ragged rows, stray characters). With seeds 1 and 2, 600 maps gave no differences, and only the stray characters were
refused. [`reference/gen.py`](reference/gen.py) writes larger maps: one region of 400 × 400 (1.5 s), a maze that is one path of 80,000
plots (2.2 s, the deepest search tree), a checkerboard. All agree with the reference.

## 9. FableScript: what this day ran into

**A projection doesn't reduce in a hypothesis once its variable is split.** The tests first read `hn.parent`, `hn.root`. A lemma that
takes `o : Option<L>`, switches it to `Some(y)` and then on `y` and its label, gets a hypothesis about `upIn(c, o)` whose `hn.parent` the
checker no longer unfolds: ``impossible arm … is reachable`` or ``cannot unify Id<Option<Pos>>[upIn(c, o), …] with …nbP(c, d)…``. In a
ten-line control, `switch o { …; Some(h) => h.par; }` fails where `switch h { MkH(x, p) => p; }` checks. So the hint's fields are read by
small `switch` functions (`hRoot`, `hPar`, `hRank`, `hArea`, `hFence`), and the day's file never projects a `Hint`.

**`fable check` can run out of node's stack, after type checking, from the modules it loads.** With `fable:intprops` imported (for
`eqSound`) and `lib/letters.fab`, the whole file failed with ``budget error: the compiler ran out of JavaScript stack; the program is not
judged ill-typed (module too wide, or a term too deeply nested)``, with no location. Errors further up the file are reported, so a file
cut short to find the cause checks: the overflow comes after everything has been judged. `node --stack-size=1100
$(readlink -f $(which fable)) check …` passed. node's default stack is about 984 KB. Measured by bisecting `--stack-size` on the import block alone:
it needed 1,093 KB with `fable:intprops`, and 918 KB without it. `lib/letters.fab` was worth about 90 KB. The day's own declarations add to the
same total: the first 757 lines needed 987 KB checked directly, and 990 KB checked through an import. So splitting the file into modules
doesn't help, since the cost follows everything loaded. A flat module of 10,000 one-line functions checks,
so the number of declarations alone doesn't decide it; we don't know what does. Without both modules the day needs between 900 and 940 KB, about 5% below the default. `scripts/` runs plain
`fable`, so a day that needs a larger stack can't be built there.

**`eqSound` can't be copied out of `fable:intprops`.** It rests on host primitives, and outside a `fable:` module naming one is
``scope error: `hostIntLtShift` is a host primitive of the standard library: only a `fable:` module names it — prove the law from `ltShift`,
exported by `fable:intprops` ``. Every standard module with a sound `Int` equality goes through `fable:intprops`. Binary sizes with
`lib/bin.fab`'s proven arithmetic avoid it, at the price of two lemmas (`addInt`, `binEqInt`).

**`stringCodeAt` doesn't compute in types**, like `stringSplit`; `substr`, `strcat` and `joinWith` do. So the printer is pinned, the guess
isn't.

## 10. Running it

```
fable run 2024/day12/part1.fab 2024/day12/example      # 1930
fable run 2024/day12/part1.fab 2024/day12/input
scripts/run.sh 2024 12 1                                # both bundles, with timings
scripts/build-js.py 2024/day12                          # rebuild, and every case three ways (results.md)
python3 2024/day12/reference/sweep.py 300 1             # random maps against the reference
python3 2024/day12/reference/gen.py snake 400 > /tmp/m  # a large map: one, checker, snake, random
```

The cases in [`cases/`](cases) are the puzzle's two small maps (`four-by-four`, 140; `inside`, 772), one plot, one row, ragged rows, a blank
line, regions of one letter that don't touch (`same-letter-apart`), two regions that interlock, rings inside rings, a 60 × 60 maze, a
checkerboard, a 100 × 100 single region, one row of 12,000 plots (`long-row`), an empty input, and a lowercase letter (refused). [`results.md`](results.md) has every case under
`fable run` and both bundles.

## What is *not* proven

- **The specification**: `Plant` and `render`, `Touch` (with `nbP`), `Region`, `Fence`, `Bound`, `First` (with `posBefore`), `Price`, `Total`, and
  `plots`. In particular, that `where` lists each plot once is part of the specification's reading of "every region": `whereOnly` proves that
  each listed position is a plot, and `whereIn` that none is missed, not that none repeats.
- **Parsing** only as far as printing back covers it (2026 Day 11): `render` is trusted, and so is the argument that it is unambiguous
  (each plant prints as a capital or as a `#…#` token), which makes the garden a function of the text.
- **Completeness of the certificate.** The proofs make every answer right, not every right answer printed: nothing proves that the hints the
  search builds pass the tests. The evidence is the cases, the input, the generated maps and the sweep, where no valid map was refused.
- **The compiler** and the release's checker.
