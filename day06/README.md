# Day 6: Obscured Airfield. A hidden grid, unfolded and certified

**Puzzle.** The airfield's lights form a square grid, each light wired to its orthogonal
neighbours. The manual doesn't show the grid: it lists only the wires, one light per line,
`5-7,6,2` meaning "5 is wired to 7, 6 and 2", in any order and in either direction. Which light
is exactly in the middle of the grid? The example's nine lines unfold into

```
4--9--2
|  |  |
1--6--5
|  |  |
3--8--7
```

and the answer is 6. Our input has 1571 lines, 3280 wires and 1681 lights: a 41 × 41 grid. A
short Python script gives the reference answer **1282** in two independent ways: the light at
distance 40 from all four corners (BFS from each corner), and the last light left after peeling
off the boundary 20 times.

**Plan.**

1. The grid is not in the input, only a description of it. So the answer comes with the grid:
   a **layout** (rows of IDs) and a proof that the manual unfolds into it. The number we print
   is read off the certified layout by a specification function, `middle`.
2. A layout type that is square **and of odd side** by construction, so that "the middle" is a
   total, structural function.
3. The specification `unfolds`: the wires are *exactly* the layout's neighbour pairs, and no
   light is in two cells. Checked by the compiler on the puzzle's picture, and on a folded
   layout that shows why the last clause is needed.
4. Fast tests that run instead: lookups in Day 5's bit trie, now holding wires, and a
   *numbering* for distinctness. Both are proven to imply the specification.
5. Find the layout by unfolding it from a corner, row by row: O(V + E), plain code, not trusted.

Today's ideas:

- **A witness for a hidden structure.** Day 2's route and Day 1's board were witnesses we could
  have read off the input. Today's witness is a 2-D structure that the input only describes,
  and the answer is a function of it. The certificate is the structure, not the number.
- **Odd by construction.** `Side(k) = S(double(k))` gives every layout a middle, and refinement
  makes `mid` structural. The type also shows its limit: it guarantees the *length* of what
  `mid` peels, not *which* elements it drops.
- **Distinctness by an injective lookup.** Number the cells, and check that a lookup gives
  each cell its own number. Any function that does that proves "no repeats", so the proof
  needs no sort (Day 5 part 2) and not even soundness of the lookup.

The code is in [`part1.fab`](part1.fab). Hitchhiker sections: §5 (refinement), §6 (indexed
families), §9 (`Prop`, `IsTrue`), §19 (`Vec<A>[n]`), §23 (erasure), §28 (`fable:hashmap`,
`fable:hashset`, `fable:array`, `fable:intprops`).

## 1. Reading the puzzle as a specification

Three sentences carry the rule:

- *"a large, square grid of lights"*: a layout is n rows of n lights;
- *"each light is connected to the orthogonally (not diagonally) adjacent lights by wires"*, and
  *"Connections aren't directional"*: the wires are the neighbour pairs of the layout, both ways;
- *"the ID of the light which is exactly in the middle of the grid"*: only an odd n has a middle.

What the manual doesn't say, we must not assume: that every line is well formed, that the
lights fill a square, that the side is odd, that there are no extra or missing wires. A manual
that breaks any of these gets a refusal (`cases/`).

The puzzle also takes for granted that "the middle" doesn't depend on which layout we pick. A
grid can be turned and mirrored (eight layouts), and all eight share the middle. That every
layout the manual allows is one of these eight is a theorem about grids. We don't prove it: see
"What is *not* proven".

## 2. The manual: no empty manual, no line without a link

```fable
data Wire { MkWire(a : Int, b : Int) }
```

```fable
data Line { MkLine(id : Int, link : Int, more : List<Int>) }
```

```fable
data Manual { MkManual(first : Line, rest : List<Line>) }
```

A line has its first link as a field of its own, and a manual its first line: an empty manual
or a line `7-` can't be written. This is not decoration. Section 4 needs "every manual has a
wire" to refuse a one-cell layout, and gets it from these types by a short proof
(`wiresNonEmpty`).

`wires(m)` lists every wire, in no particular order, with an accumulator (a loop). The parser
splits each line at `-` (exactly one dash) and at `,`, and reads each ID with Day 1's round trip
`eq(showInt(parseIntStr(s)), s)`.

## 3. The layout: square and odd by construction, and its middle

```fable
function double(n : Nat) -> Nat = switch n { Z => Z; S(j) => S(S(double(j))); }
```

```fable
function Side(k : Nat) -> Nat = S(double(k))
```

```fable
data Layout { MkLayout(k : Nat, rows : Vec<Vec<Int>[Side(k)]>[Side(k)]) }
```

This is Day 3's `Forest` (a size field that a later field's type names) with the side computed
from `k`. A ragged, oblong or even-sided layout can't be built. We wrote our own `double`
instead of `natAdd(k, k)`. `double(S(j))` *computes* to `S(S(double(j)))`, while
`natAdd(S(j), S(j))` gives `S(natAdd(j, S(j)))` (`natAdd` recurses on its left argument), and
getting from there to `S(S(…))` takes a lemma. With `S(natAdd(k, k))` as the side, `mid` below
is refused: `cannot unify Vec<A>[natAdd(j, S(j))] with Vec<A>[S(natAdd(j, j))]`. Choose the
definition that computes the way the recursion needs.

The middle of a vector of 2k + 1: drop one element from each end, k times.

```fable
function mid<A>(k : Nat, v : Vec<A>[Side(k)]) -> A = switch k {
  Z => head(v);
  S(j) => mid(j, init(tail(v)));
}
```

```fable
function middle(g : Layout) -> Int = mid(g.k, mid(g.k, g.rows))
```

`switch k` refines the type of `v` (§5): in the `S(j)` arm, `v : Vec<A>[S(S(S(double(j))))]`.
Then `fable:vec`'s total `tail` and `init` (both take a `Vec<A>[S(n)]`) give a
`Vec<A>[S(double(j))]`, which is `Side(j)`, and the recursion is structural. In the `Z` arm,
`v : Vec<A>[S(Z)]` and `head` needs no `VNil` case. `middle` peels rows off the top and bottom,
then lights off the ends of the middle row.

What the type does *not* say: `mid(j, tail(tail(v)))` has the same length, so it type-checks
too, and it would pick the light at the right end of the row. The compile-time example below
catches it (`middle(examplePicture) === 6` fails). The index guarantees the shape, and the
example pins down the meaning.

## 4. The specification: the wires are exactly the neighbours

Wires, either way round, and "every wire of one list is linked in another":

```fable
function isWire(w : Wire, a : Int, b : Int) -> Bool = w.a === a && w.b === b
```

```fable
function linked(a : Int, b : Int, ws : List<Wire>) -> Bool = listed(a, b, ws) || listed(b, a, ws)
```

```fable
function allLinked(ws : List<Wire>, by : List<Wire>) -> Bool = switch ws {
  Nil => true;
  Cons(w, rest) => linked(w.a, w.b, by) && allLinked(rest, by);
}
```

The layout's neighbour pairs, as literally as the puzzle puts them: each light and the next
one in its row, and each light and the one below it.

```fable
function alongRow(xs : List<Int>, acc : List<Wire>) -> List<Wire> = switch xs {
  Nil => acc;
  Cons(x, rest) => switch rest { Nil => acc; Cons(y, more) => alongRow(rest, Cons(MkWire(x, y), acc)); };
}
```

```fable
function acrossRows(top : List<Int>, below : List<Int>, acc : List<Wire>) -> List<Wire> = switch top {
  Nil => acc;
  Cons(x, xs) => switch below { Nil => acc; Cons(y, ys) => acrossRows(xs, ys, Cons(MkWire(x, y), acc)); };
}
```

`neighbours(g)` runs these over the rows (as lists) and collects 2 · (2k + 1) · 2k pairs: 3280 for
our input, the number of wires. `acrossRows` stops at the shorter row, but the `Vec` type has
already made all rows the same length. `alongRow(rest, …)` recurses on a binder of the outer
`switch`, so the totality checker accepts it. Then the specification:

```fable
function unfolds(m : Manual, g : Layout) -> Bool =
  allLinked(wires(m), neighbours(g)) && allLinked(neighbours(g), wires(m)) && distinct(cells(g))
```

In words: every wire joins two neighbours, every two neighbours are wired, and no ID is in two
cells (`distinct`, "no ID appears again further down"). The first two clauses together say
"exactly".

The compiler checks it on the puzzle's own picture:

```fable
const exampleChecks : IsTrue(unfolds(exampleManual, examplePicture) && middle(examplePicture) === 6) = trivial;
```

**Why `distinct` is in it.** Without it the specification is wrong, and the compiler can show
that too. The four wires of a 2 × 2 grid (a square 1-2-4-3-1) also "fit" a 3 × 3 layout folded
over itself:

```
1 2 1
3 4 3
1 2 1
```

Every neighbour pair is a wire of the square, and every wire of the square is a neighbour pair.
Its "middle" would be 4, for a grid with no middle at all:

```fable
const foldedChecks : IsTrue(allLinked(wires(squareManual), neighbours(folded)) && allLinked(neighbours(folded), wires(squareManual))
  && !distinct(cells(folded)) && middle(folded) === 4) = trivial;
```

**Why the manual is non-empty.** A one-cell layout has no neighbours, so for an empty list of
wires all three clauses hold, and any light would be "the middle". The non-empty `Manual` rules
this out, and the comment that says so is backed by a theorem:

```fable
erased function oneCellRefused(m : Manual, x : Int) -> IsFalse(unfolds(m, MkLayout(Z, VCons(VCons(x, VNil), VNil)))) =
  andFalseL(allLinked(wires(m), Nil) && allLinked(Nil, wires(m)), distinct(Cons(x, Nil)),
    andFalseL(allLinked(wires(m), Nil), allLinked(Nil, wires(m)), noneLinked(wires(m), wiresNonEmpty(m))))
```

The checker evaluates `neighbours` of the one-cell layout to `Nil` by itself. `wiresNonEmpty`
follows the wire accumulator through the first line (`fromNonEmpty`, `ofNonEmpty`): `wires(m)`
unfolds to `wiresOf(m.rest, wiresFrom(m.first.id, Cons(m.first.link, …), Nil))`, and the first
link puts a wire on the list. If `wiresOf` forgot the first link (`wiresFrom(l.id, l.more, acc)`),
the example check fails, and so does this proof:
``cannot unify IsTrue(nonEmpty(wiresOf(more, wiresFrom(l.id, Cons<Int>(l.link, l.more), acc)))) with IsTrue(nonEmpty(wiresOf(Cons<Line>(l, more), acc)))``.

## 5. The tests: an index for wires, a numbering for distinctness

**What the literal specification costs.** `allLinked` scans the other list for each wire:
3280 × 3280 wire comparisons per direction, and `distinct` is 1681²/2 ID comparisons. A scratch
build that runs `unfolds` itself as the certificate takes 0.16 s on the input, which is still fine.
But it is quadratic. On generated grids (shuffled manuals of random IDs) it takes 1.15 s at
71 × 71 (3× the lights) and 11 s at 129 × 129 (10×). The tests below take 0.07 s, 0.16 s and 0.42 s
on the same inputs.

### Wires: an index that needs only soundness

The index is Day 5 part 2's bit trie with `Wire`s in the buckets: depth 10, 1024 buckets,
routed by the bits of `wireKey(a, b) = a * 2053 + b`. As there, the only theorem is soundness:

```fable
erased function indexSound(a : Int, b : Int, ws : List<Wire>, h : IsTrue(find(a, b, indexOf(ws)))) -> IsTrue(listed(a, b, ws)) =
  orElim(inTrie(a, b, emptyTrie(Depth)), listed(a, b, ws),
    buildSound(a, b, ws, emptyTrie(Depth), findSound(a, b, wireKey(a, b), indexOf(ws), h)),
    emptySound(a, b, Depth))
```

A routing bug (a wrong key, a wrong bit) could only make `find` miss: a refusal, not a wrong
answer. The proofs (`findSound`, `insertSound`, `buildSound`) are Day 5's with `listed(a, b, …)`
in place of `memInt(x, …)`. The bucket's membership test *is* the specification's `listed`, so
no lemma links the two.

The test, and its theorem, serve **both** wiring clauses: once with the manual's wires looked
up in an index of the layout's neighbours, and once the other way round.

```fable
function allFound(ws : List<Wire>, t : Trie[Depth]) -> Bool = switch ws {
  Nil => true;
  Cons(w, rest) => (find(w.a, w.b, t) || find(w.b, w.a, t)) && allFound(rest, t);
}
```

```fable
erased function allFoundSound(ws : List<Wire>, by : List<Wire>, h : IsTrue(allFound(ws, indexOf(by)))) -> IsTrue(allLinked(ws, by)) =
```

`allFoundSound` walks the list. For each wire it splits the `||` (`orCases`, Day 5) and turns
`find` into `listed` with `indexSound`. Cost: O(E · (depth + bucket)) per direction.

### Distinct: a numbering, and an injective lookup

Day 5 part 2 proved `distinct` from "strictly ascending", which needs the list sorted. Our cells
are in grid order, and sorting them would lose that order. Here is a test that needs neither a
sort nor a proven data structure. Number the cells 0, 1, 2, …. Store each ID with its number in a
trie (the same `Trie`, with the "wire" `MkWire(id, number)`). Then check that looking each cell
up gives back its own number:

```fable
function numbered(xs : List<Int>, i : Int, t : Trie[Depth]) -> Bool = switch xs {
  Nil => true;
  Cons(x, rest) => numberOf(x, t) === i && numbered(rest, i + 1, t);
}
```

Why it works: `numberOf(·, t)` is a *function*. If the same ID sat at places j < i, it would
have to give j and i at once. The proof says exactly that, and nothing about how `t` was built.
Any trie that passes the test, even a buggy one, proves `distinct`, so there is no soundness
lemma to write. The core step rewrites with `y = x` (both variables, so `switch same { Refl => … }`
works) and then derives `i < i`:

```fable
erased function numbersClash(v : Int, j : Int, i : Int, hj : IsTrue(v === j), hi : IsTrue(v === i), lt : IsTrue(j < i))
    -> Id<Bool>[true, false] {
  const ji : Id<Int>[j, i] = trans(sym(eqSound(v, j, isTrueId(v === j, hj))), eqSound(v, i, isTrueId(v === i, hi)));
  const ii : Id<Bool>[i < i, true] = trans(sym(cong((z : Int) => z < i, ji)), isTrueId(j < i, lt));
  return trans(sym(ii), ltIrr(i));
}
```

`eqSound` (`fable:intprops`) turns a run-time `===` into `Id<Int>`. `cong` carries `j = i` into
`j < i`, which makes it `i < i`. `ltIrr(i)` says `i < i` is false. An `Id<Bool>[true, false]` is
then closed with `switch … { }` (`notSame`). `notHas` lifts this to "the ID numbered j is not on
a list numbered from i > j", using `ltTrans` and `ltSucc` to step the bound. `distinctOf` is the
induction over the list:

```fable
erased function distinctOf(t : Trie[Depth], xs : List<Int>, i : Int, h : IsTrue(numbered(xs, i, t))) -> IsTrue(distinct(xs)) =
```

Cost: O(V · (depth + bucket)), against O(V²) for `distinct`. The idea is general. To show that a
list has no repeats, exhibit *any* function that maps each element to its own position: an
injective hint, checked pointwise.

## 6. The algorithm: unfold the grid from a corner

**Naive.** Trying layouts is hopeless: there are 1681! ways to fill a 41 × 41 grid. Placing
lights one by one with backtracking works, but it is far more machinery than needed, since in a
grid almost every choice is forced.

**The idea.** Degrees tell where a light sits: a corner has 2 wires, an edge light 3, an inside
light 4 (on our input: 4, 156 and 1521). Put any corner top left, and its two neighbours to its
right and below it. Which one goes right is a free choice, and it decides a mirror image. Then:

- **Row 0** follows the edge: the light after `(0, c−1)` is its unplaced neighbour with at most
  3 wires (the other unplaced one, `(1, c−1)`, is inside and has 4).
- **Every later cell** `(r, c)` is the *one* unplaced neighbour of the light above it: the
  neighbours of `(r−1, c)` above, left and right are placed already.

Each light is placed once, after looking at its at most four wires: **O(V + E)**, with a
`HashMap<Int, List<Int>>` for the wires, a `HashSet<Int>` for "placed", and an `Array<Int>` of
n² cells. The side comes from the number of lights (`n * n === count`, n odd). Otherwise
`unfold` gives up, and the program prints `no square grid with a middle light`.

```fable
  for (let i = n + 1; i < n * n; i = i + 1) {
    const x = nextTo(adj, placed, arrayGetOr(grid, i - n, 0 - 1)!, false)!;
    arraySet(grid, i, x)!;
    hashSetAdd(placed, x)!;
  }
```

**Pitfalls.**

- **A wire listed twice.** `1-2` and `2-1` are the same wire. The first version added both to
  the adjacency lists. A manual that lists every wire both ways (`cases/wires-listed-twice`, or
  the input repeated three times) then has every degree doubled. No light has exactly 2 wires,
  and a valid manual is refused (measured with a scratch copy of that version). The lists now
  keep one copy. It was a refusal, never a wrong answer, but an unnecessary one. The
  specification has no such problem: a wire listed twice is still linked.
- **Nothing is trusted, so nothing is guarded.** No corner, a light with no unplaced neighbour, a
  self-wire: the code puts −1 or a wrong light in a cell and carries on. The certificate
  refuses the layout (`cases/extra-wire`, `missing-wire`, `diagonal-wire`, `self-wire`,
  `torus-like-no-corner`). The loops have no early `return`, which also keeps clear of the
  `--opt` problem with early returns inside `for` (Day 2).
- **The rows become a `Layout`** through Day 3's `toVec(w, xs)`, once per row and once for the
  rows: a row of the wrong length can't get in.

## 7. The certified answer

```fable
data Answer(m : Manual) { MkAnswer(grid : Layout, erased ok : IsTrue(unfolds(m, grid))) }
```

```fable
function certify(m : Manual, g : Layout) -> Option<Answer(m)> =
  whenTrue(allFound(wires(m), indexOf(neighbours(g))),
    (wired) => whenTrue(allFound(neighbours(g), indexOf(wires(m))),
      (adjacent) => whenTrue(numbered(cells(g), 0, numberAcc(cells(g), 0, emptyTrie(Depth))),
```

Three run-time tests. `allFoundSound` (twice) and `distinctOf` turn them into `unfolds(m, g)`,
and the printed number is `middle(answer.grid)`. In the JavaScript the proof is gone:
`const MkAnswer = (grid) => ({ tag: "MkAnswer", grid });`, `certify` calls no proof function,
and `numbered`, `mid`, `alongRow`, `buildAcc` are `while (true)` loops.

## Running it

```
fable run day06/part1.fab day06/example     # 6
fable run day06/part1.fab day06/input       # 1282
scripts/run.sh 6 1                          # both JavaScript builds, with timings
```

Both bundles take 70–90 ms on the input, 120–160 ms on a generated 71 × 71 grid and 380–420 ms
on a 129 × 129 grid. (Repeating the manual's lines doesn't grow the grid, so the scale tests
use generated grids instead.) `fable run` takes about 6 s, nearly all of it the checker. The
edge cases are in `cases/`, and [`results.md`](results.md) shows each one under `fable run`
and both builds: they all agree.

## Try breaking it

Variants in the scratchpad, each a small change to `part1.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `nextTo` forgets the "placed" test | certificate | `no certified answer` |
| 2 | `numberAcc` gives every cell the same number | certificate (`numbered`) | `no certified answer` |
| 3 | `mid(j, tail(tail(v)))`: peel two off the front | checker, by the example | `cannot unify Truth with IsTrue(false)` at `exampleChecks` |
| 4 | `wiresOf` forgets each line's first link | checker | at `exampleChecks`, and with the examples removed, in `ofNonEmpty` (section 4) |
| 5 | `…, trivial)` in place of `distinctOf(…)` | checker | `cannot unify Truth with IsTrue(distinct(cells(g)))` |
| 6 | `whenTrue(true, (once) => …)`: skip the numbering test | checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(numbered(cells(g), 0, numberAcc(cells(g), 0, emptyTrie(Depth))))` |
| 7 | test the first wiring clause twice, skip the second | checker | `cannot unify IsTrue(allFound(wires(m), indexOf(neighbours(g)))) with IsTrue(allFound(neighbours(g), indexOf(wires(m))))` |
| 8 | `allFound`: `(find(w.a, w.b, t) \|\| true)` | checker | in `allFoundSound`: `cannot unify IsTrue(allFound(ws, indexOf(by))) with IsTrue((find(w.a, w.b, indexOf(by))\|\|find(w.b, w.a, indexOf(by)))&&allFound(rest, indexOf(by)))` |
| 9 | `numbered`: `numberOf(x, t) >= 0` | checker | in `notHas`: `cannot unify IsTrue(numbered(xs, i, t)) with IsTrue(numberOf(y, t)===i&&numbered(rest, i+1, t))` |

Variants 1 and 2 are bugs in the untrusted code (the layout, the hint trie): the program
refuses. Variant 3 is the type's limit from section 3. The length is right, the light is wrong,
and the compile-time example is what notices. Variants 5–9 attack the proof: they skip a test,
test the wrong thing, or weaken it. Each one is a **type error**. (As on Days 4 and 5, the
messages show the hypothesis *before* the `switch` refined it: `IsTrue(allFound(ws, indexOf(by)))`
is really the `Cons` case.)

## What is *not* proven

- **The specification is trusted**: that `unfolds` (`wires`, `neighbours`, `cells`, `allLinked`,
  `distinct`) says "the manual describes this square grid", and that `middle` picks the
  middle light. Both are checked on the puzzle's picture at compile time, and the folded
  layout shows that `distinct` is needed.
- **The middle doesn't depend on the layout.** We print the middle of *one* layout that the
  manual provably unfolds into. Here is the exact statement we rely on: *if two layouts both
  satisfy `unfolds(m, ·)`, they have the same `middle`.* It is true for every manual: the only
  layouts a grid's wiring allows are its eight turns and mirror images, and all eight have the
  same middle. It is not proven because the proof is much larger than the rest of the program.
  It needs two things. The first is counting: both layouts have side √(number of lights), a
  pigeonhole argument on two lists without repeats. The second is geometry on an *arbitrary*
  layout: positions, paths along wires, and how far a path can move. A sketch: every light lies
  within 2k wires of the answer, and in any other layout a path of length L moves at most L
  cells, so the answer must sit at distance ≤ 2k from all four corners, which only the middle
  does. Our specification talks about lists of wires, not positions, so every step of that
  needs new lemmas. The puzzle's own phrasing ("*the* light in the middle") makes the same
  assumption. Python's two independent methods (BFS from the corners, and peeling) agree on 1282.
- **The layout search is checked, not proven**: a bug gives a refusal (variants 1, 2).
- **Parsing (`stringSplit`, `parseIntStr`, `showInt`), the compiler and node** are trusted,
  beyond the refusals in `cases/`.
