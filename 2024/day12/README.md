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
data Price(W : Counting, g : Garden, p : Pos, k : Int) {
    Counted(a : Int, f : Int, first : First(g, p), area : HowMany<Pos>(Region(g, p), a),
      per : HowMany<Fence>(W(g, p), f), ek : Id<Int>[k, a * f])
  | Skipped(q : Pos, l : Linked<Pos>(Touches(g))[p, q], earlier : IsTrue(posBefore(q, p)), ek : Id<Int>[k, 0])
}
```

`W` is what is counted around a region: here `Perimeter`, every fenced side. It is a parameter because part 2 counts something else.
`posBefore` is new, in [`lib/readorder.fab`](../../lib/readorder.fab): the reading order on positions, row first. `Total(W, g)[ps, n]` adds the prices of the plots
`ps`, the answer's type holds `Total(W, g)[plots(g), n]` for every plot, and `oneTotal` proves that this allows one n: a first plot can't be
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
effect function hintsOf(own : Own, rows : Garden) -{IO}-> Hints {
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
function fenceOk(hn : Hint, f : Four<Option<L>>, fs : Four<Bool>) -> Bool = binEq(hFence(hn), add(ownB(fs), kidsB(fenceOf, f)))
```

Every plot, with its four neighbours (`sides` of 2024 Day 6), passes:

- `closedAll`: a neighbour of the same plant has the same root. Nothing is missing from a region.
- `parentOk`: the parent is a neighbour of the same plant with a lower rank. Nothing is made up: a mark has a reason, and the rank
  rules out circles of reasons (2025 Day 7).
- `binLeq(rank, top)`: no rank is above `top`, the deepest level of the search. The induction on subtrees needs a bound.
- `areaOk`, `fenceOk`: the sizes are the plot's own plus its children's. A child is a neighbour whose parent points back (`kidOf`);
  `ownB` counts the sides `fs` that a *rule* picks. Part 1's rule, `fenced`, picks those that face another plant or nothing.

A second walk (`gridIx`, which knows the position) tests each plot against its place: a plot without a parent is its own root, and no plot
comes before its root (`posUpTo`). The first test is `allPass` over [`lib/around.fab`](../../lib/around.fab)'s neighbourhoods, with
`fits(rule, top)`; both are one pass over the map.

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
with W the plot's fenced sides (`FenceAt`, summed over the four directions with `sumOf4`, new in [`lib/sum4.fab`](../../lib/sum4.fab)) its `fence` counts
the sides. Then `areaIs` and `perimeterIs` move these counts to `Region` and `Perimeter` with `sameHowMany`: the plots under r are
exactly r's region (above), and a side owned by a plot of the region whose neighbour is another plant, or nothing, is exactly a `Bound`
(`sideBound`, `boundSide`: a neighbour of the same plant would be in the region).

**Each region once.** At a root, `First` holds: a plot linked to r is marked r, so no plot of the region comes before r (`notBefore`, from
`posUpTo`). At any other plot, its root comes before it, and it is `Skipped`. `totalIs` walks `plots(g)` and assembles the `Total`.

**Sums in binary.** The test computes `add(B1(BZ), kidsB(areaOf, f))` in `Bin`; the theorem wants `Int`s. `binEqInt` turns a passing
`binEq` into an `Id<Int>` between the `binInt`s, and `addInt` and `add4Int` (new in `lib/sum4.fab`) say that `binInt` of a sum is the
sum of the `binInt`s. Each one is a chain of `binIntOk`, `addSound` and `plusInt`, all proven earlier. No `Int` equation is ever
decided at run time.

## 6. The program

```fable
function placedOn(erased W : Counting, rule : Rule, erased law : Law(W, rule), text : List<String>, read : Read<List<Plant>>(render, text), h : List<List<Hint>>, top : Bin, lg : List<List<L>>,
```

`certifyOn` runs the first test, `placedOn` the second, and only then builds the `Answer`. The number is `sumOfAcc` of each plot's price
as the hints give it (`priceIn`: area × fence at a root, 0 elsewhere). In the `--opt` bundle the proofs are gone, and `MkHint` and
`MkAnswer` keep their run-time fields only:

```
const MkAnswer = (read, n) => ({ tag: "MkAnswer", read, n });
function certifyOn(rule, text, read, h, top, lg) {
  return whenTrue(gridAll(part1$m$fits(rule, top), Nil, lg), (ok) => placedOn(rule, text, read, h, top, lg), Refused("refused: the hints don't fit the garden"));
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
printing back checks every line it reads anyway. The pins cost about 15 s of `fable check` (71 s
against 56 s, side by side on a loaded machine; alone it is faster).

## 8. Try breaking it

Each test the proof uses, deleted, is a type error. The first error appears where a proof spells the test out (2024 Day 10 part 2):

- without `closedAll`: `closedAt` (``cannot unify IsTrue(cellOk(top, l, hn, f, fs)) with IsTrue(both(closedAll(l, hn, f), treeOk(top, l, hn, f, fs)))``);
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
doesn't help, since the cost follows everything loaded. A flat module of 10,000 one-line functions checks, so the number of declarations
doesn't decide it. Section 16 has what does, which we found only in part 2. `scripts/` runs plain `fable`, so a day that needs a larger stack
can't be built there.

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

## What is *not* proven (part 1)

- **The specification**: `Plant` and `render`, `Touch` (with `nbP`), `Region`, `Fence`, `Bound`, `First` (with `posBefore`), `Price`, `Total`, and
  `plots`. In particular, that `where` lists each plot once is part of the specification's reading of "every region": `whereOnly` proves that
  each listed position is a plot, and `whereIn` that none is missed, not that none repeats.
- **Parsing** only as far as printing back covers it (2026 Day 11): `render` is trusted, and so is the argument that it is unambiguous
  (each plant prints as a capital or as a `#…#` token), which makes the garden a function of the text.
- **Completeness of the certificate.** The proofs make every answer right, not every right answer printed: nothing proves that the hints the
  search builds pass the tests. The evidence is the cases, the input, the generated maps and the sweep, where no valid map was refused.
- **The compiler** and the release's checker.

# Part 2: sides instead of fences, one rule and one law

**Puzzle.** The price of a region is now its area times its number of **sides**: "Each straight section of fence counts as a side,
regardless of how long it is." The first map costs **80**, the O's with four X's **436**, an E-shaped region **236**, and the 10 × 10 example **1206**.
One warning comes with it: two regions B that touch at a corner inside a region A don't let A's fence run on across the corner. That map costs **368**.

The reference ([`reference/part2.py`](reference/part2.py)) counts sides by joining neighbouring fences, and checks itself with the corners (a region has
as many sides as corners): **869070**.

**Plan.**

1. Part 1's certificate counts fenced sides of plots. Make *what it counts* a parameter: `W` in the specification, a rule in the test, and
   a law between them.
2. Count each straight section once, at its first fence: a fence that continues no other. That is a property of one side of one plot, so
   part 1's forest adds it up as it is.
3. Prove that this counts sections: every fence is on a section with a first fence, and no section has two.

Today's ideas:

- **A certificate with its measure as a parameter.** Part 2 adds a specification, a test and the proof that they agree at a root. The forest, the regions,
  the total and the program are part 1's.
- **Count a class by its first element.** "How many runs" is not a local question. "How many things start a run" is, and it needs a theorem to be the same number.

## 11. What changes: the counting

```fable
const Counting : Type 1 = (Garden, Pos) -> (Fence) -> Prop;
```

```fable
const Rule : Type = (Plant, List<Option<L>>) -> Four<Bool>;
```

```fable
function Law(W : Counting, rule : Rule) -> Type =
```

`W(g, p)` is a property of fences: part 1's `Perimeter` says "a fence of p's region". `Counting` lives in `Type 1`, since it is a type of
predicates (§9: universes). A rule looks at a plot and its ring of eight neighbours, and says which of the four sides count. `Law(W, rule)`
says that at a region's root the hint's last number is a `HowMany` of `W`. Part 1's file is now about any `W` and `rule` with a `Law`, and its `main`
is one line:

```fable
effect function main() -{IO}-> Unit = runWith(Perimeter, fenced, perimeterIs, openSides)!
```

Part 2's `main` has the same form:

```fable
effect function main() -{IO}-> Unit = runWith(Sections, begins, sectionsIs, startSides)!
```

The law is an `erased` argument: a program can't be built without it, and it isn't in the JavaScript. The last argument is the hint's
plain code, how many sides of a plot count, and it is not trusted.

`countedIs` gives a `Law` from a test by position, `t : (Pos, Dir) -> Bool`: the rule agrees with t at every plot, and the sides of the region that t accepts
are exactly what `W` counts. So each part proves two things about its test, and nothing about trees.

## 12. The specification: a side is a first fence

```fable
function back(d : Dir) -> Dir = switch d { Up | Down => Left; Right | Left => Up; }
```

```fable
prop GoesOn(g : Garden, p : Pos, a : Fence, b : Fence) {
  MkGoesOn(q1 : Pos, q : Pos, d : Dir, ea : Id<Fence>[a, MkFence(q1, d)], eb : Id<Fence>[b, MkFence(q, d)],
    e : Id<Option<Pos>>[nbP(q, back(d)), Some(q1)], pa : Bound(g, p, a), pb : Bound(g, p, b))
}
```

Fence b goes on where fence a ends: both are fences of p's region, a's plot is one step back from b's, and both are on the **same side d** of
their plots. That one d is the puzzle's warning. Where two B's touch at a corner, A's fences on the line between them face down on one half and up on the
other, so the ways differ and nothing goes on.

```fable
prop Side(g : Garden, p : Pos, b : Fence) {
  MkSide(piece : Bound(g, p, b), first : (a : Fence, k : GoesOn(g, p, a, b)) -> Absurd)
}
```

"The number of sides" is then `HowMany<Fence>(Sections(g, p), n)`: exactly n fences of the region continue no other.

**Is that the number of straight sections?** The puzzle's section is a maximal run of fences, which is a class of `Linked` over `GoesOn`. Counting classes by
their first elements is right if each class has exactly one, and that is a claim to prove, not a remark. Two theorems do it:

```fable
erased function sectionStart(g : Garden, r : Pos, pr : PlotAt(g, r, r), b : Fence, piece : Bound(g, r, b)) -> StartOf(g, r, b) = startFrom(g, r, pr, before(b), b, Refl, piece)
```

*At least one*: from any fence of the region, go back along its section until nothing goes on into it. It ends, since each step back lowers the column (or the
row) by one: an induction on `before(b)`, how many plots are before it.

```fable
erased function oneSide(g : Garden, r : Pos, s : Fence, t : Fence, a : Side(g, r, s), b : Side(g, r, t), l : Linked<Fence>(Runs(g, r))[s, t], P : (Fence) -> Prop, h : P(t)) -> P(s) = switch a {
```

*At most one*: two first fences on one section are the same fence. It is stated in Leibniz's form ("whatever holds of t holds of s"), as on 2025 Day 11, because the
proof takes a `prop` apart and so may only conclude a `Prop`. The general part is new in [`lib/linked.fab`](../../lib/linked.fab) (K5):

```fable
erased function firstOne<A>(edge : (A, A) -> Prop, oneInto : (a : A, c : A, b : A, e : edge(a, b), e2 : edge(c, b), P : (A) -> Prop, h : P(c)) -> P(a),
```

If at most one edge leads into each thing (`oneInto`), two linked things that no edge leads into are one. `Linked` chains go back and forth, so the proof can't
follow one direction. It shows that every edge keeps "leads back to s" both ways (`Behind`), and 2025 Day 8's `keepTo` carries it along the chain. Then t leads back
to s, and since nothing leads into t, t is s.

The program doesn't use these two theorems. They are there for the specification: they say that `Side` means what the puzzle calls a side.

## 13. The test, and its proof

```fable
function comes(l : Plant, b : Option<Plant>, c : Option<Plant>) -> Bool = both(sameAs(l, b), differs(l, c))
function starts(l : Plant, n : Option<Plant>, b : Option<Plant>, c : Option<Plant>) -> Bool = both(differs(l, n), not(comes(l, b, c)))
```

A side starts a section if it needs a fence (the neighbour n across it is another plant or nothing), and the plot b one step back doesn't bring one: b is another
plant, or the plot c across from b is the same plant. n and b are neighbours, and c is a diagonal one. All are in the ring of eight that
[`lib/around.fab`](../../lib/around.fab)'s walk hands to the test, so the test stays one pass. The ring's diagonals are read by the new `diagonals`, with
`diagonalsIs` for where they are.

```fable
function beginsBy(l : Plant, f : Four<Option<L>>, k : Four<Option<L>>) -> Four<Bool> = switch f {
  MkFour(u, r, dn, lf) => switch k {
    MkFour(ur, dr, dl, ul) => MkFour(startL(l, u, lf, ul), startL(l, r, u, ur), startL(l, dn, lf, dl), startL(l, lf, u, ul));
  };
}
```

`beginsIs` proves this table equal to the test by position (`startB`), one direction at a time, so a wrong diagonal in it is a type error. `sideInto` and `sideOut` relate the test to
`Side`: a passing test leaves no fence that could go on into this one (`comesFrom`), and if the test found one, it would *be* a fence of the region
that goes on (`beforeAt`: b is the same plant next to a plot of the region, so it is in the region, and its side is open). `sectionsIs` gives these to `countedIs`.

## 14. Pins

- `smallDiscount`: every total the specification allows for the first map is 80. The hints are part 1's with other last numbers.
- `cornerDiscount`: the heart of the puzzle's last map, `AAAA / ABAA / AABA / AAAA`, costs 176: 14 plots with 12 sides, and two B's with 4 sides each.

The second is there for the warning. A fence that ran on past the corner would leave the A region 10 sides, and a total of 148. That is what the
reference gives with `--blind`, which joins fences on one line whatever side they are on. On our input the blind reading gives 861040 instead of
869070.

`fable check` of `part2.fab` checks part 1 again, with its pins. On the same loaded machine it took 73–75 s without part 2's
own pins, and 100–135 s with them; the two tests on the two maps are what costs, not the two theorems applied to them.

## 15. Try breaking it

Weaken the specification or the test, and the proof no longer fits:

- a test that counts every fence (`comes` ignored): ``cannot unify Id<Bool>[startAt(g, p, d, Some<Plant>(l)), startAt(g, p, d, atPos<Plant>(g, p))] with …`` in `beginsIs`,
  which spells the test out;
- `comes` without the plot across from b, so that any plant of the region behind it continues the side:
  ``cannot unify IsTrue(comesTo(g, l, d, o)) with IsTrue(both(sameAs(l, atPos<Plant>(g, q1)), differs(l, nbAt<Plant>(g, nbP(q1, d)))))`` in `beforeOf`'s call of `boundOf`;
- the wrong diagonal for the top side in `beginsBy`, or `back` turned round for `Up` and `Down`: `beginsPick`;
- `GoesOn` between opposite sides (`MkFence(q, opp(d))`): ``cannot unify Id<Fence>[b, MkFence(x, d)] with Id<Fence>[b, MkFence(x, opp(d))]``.

Bugs in the hints are refusals. A `startSides` that forgets the diagonal, or counts every fence, prints `refused: the hints don't fit the garden` on the example,
the input and the small maps.

[`reference/sweep.py`](reference/sweep.py) now runs both parts, and checks on each map that sides and corners agree.
With seeds 1 and 2, 600 maps gave no differences, and only the maps with stray characters were refused.

## 16. FableScript: what fills the checker's stack

Part 1 ran into ``the compiler ran out of JavaScript stack`` and avoided two large modules without knowing why that helped. Part 2 needed more
lemmas, so we counted what the compiler does, in a scratch copy of it.

After type checking, the release goes over a list of arguments it has recorded and checks each. The function that does so calls itself on the rest of the list
*before* it checks the head, so it isn't a loop: one stack frame per entry. An argument is recorded if the checker can't see that its type is inhabited: an element of
an abstract type `A`, an `Id<…>`, an `IsTrue<…>`, a function that is a hypothesis. The list spans **every module loaded**, and node's default stack holds
about 7,000 entries. This explains what we had measured: a flat module of 10,000 functions records nothing, and generic lemmas with long
parameter lists record a lot (`lib/pairs.fab` 1,120, `lib/howmany.fab` 776).

Two things follow:

- **Load less.** `lib/linked.fab` imported one lemma, `ltDown`, from `lib/reach.fab`, and so every user of `linked.fab` loaded all of `reach.fab` (269
  entries). `ltDown` is a fact about `Nat` and is in `lib/natprops.fab` now.
- **An addition to a shared module can break another day.** Part 1 of this day had added lemmas to `lib/grid.fab`, `lib/bin.fab` and `lib/pairs.fab`. We
  re-checked no earlier day, since additions change nothing an earlier day uses. But 2024 Day 10 part 2 was close to the limit, and those
  additions pushed it to 7,169 entries: it no longer checked. The additions are now two modules of their own, `lib/readorder.fab` and `lib/sum4.fab`,
  and Day 10 is back to 6,913.

This part records 6,700. It checks with a stack of 945 KB, and not with 920 KB; the default is about 984 KB.

## 17. Running it

```
fable run 2024/day12/part2.fab 2024/day12/example      # 1206
fable run 2024/day12/part2.fab 2024/day12/input
scripts/run.sh 2024 12 2                                # both bundles, with timings
python3 2024/day12/reference/part2.py 2024/day12/input --blind   # what joining across a corner would give
```

On the input both bundles take 0.4–0.5 s, as part 1's do: the rule reads three plots per side instead of one, in the ring the test already has. The input ×3 takes
1.2 s and ×10 7.6 s, for the reasons in section 6. In the JavaScript, `sectionsIs`, `sectionStart` and `oneSide` are gone, and `certifyOn(rule, text, …)` has no `W` and no law.

New cases: the E shape (`e-shape`), the puzzle's last map and its heart (`diagonal`, `diagonal-small`), and a corner where the two inner regions touch the map's
edge (`diagonal-edge`).

## What is *not* proven (part 2)

Part 1's list, with `Perimeter` replaced by `back`, `GoesOn`, `Side` and `Sections` in the specification. That a section has exactly one first fence *is* proven
(`sectionStart`, `oneSide`). What stays a reading of the puzzle is that a "straight section of fence" is a run of `GoesOn` steps. That a region has as many sides as
corners is only checked, by the reference and the sweep. Nothing proves that the hints `startSides` builds pass the test; the
cases, the input and the sweep are the evidence.

One line of the program is trusted too, `main`: which `W` it runs is checked by nothing that prints. `runWith(Perimeter, fenced, perimeterIs, openSides)` in
`part2.fab` would check, and print part 1's number, a right answer to the other question. The reference's numbers in `results.md` are what pins it.
