# Day 9: Peaceful Parlor. Deductions as proof trees, on a grid that knows where it is

**Puzzle.** A circuit board is a square grid of tiles. Each tile is an obstruction `#`, a known
trace (`|`, `-`, and the corners `F`, `7`, `L`, `J`), or a damaged trace `.` whose shape is
lost. Every trace connects in exactly two directions. Deduce as many damaged shapes as you
can, then add up base print time × position factor over the known and deduced traces, with
the factor 1 + row + 1000 · column. The example gives **290521**. The 3 × 3 board `F-7 / |#| /
L-J` gives 50104, and a 10 × 10 one gives 1853455.

Our input is 140 × 140: 13,256 damaged tiles, 5,770 known traces and 574 obstructions. A Python
reference ([`reference/part1.py`](reference/part1.py)) keeps, for each tile, the set of shapes
it may still have. It strikes out a shape when a neighbour can't agree with it on their shared
side, and repeats until nothing changes. That deduces 11,375 of the damaged shapes and gives
**7949369805**.

**Plan.**

1. Read "deduce" as a set of **inference rules** about the *sides* of tiles: "side d of the
   tile at (r, c) connects" or "doesn't". The specification is an inductive proposition
   `Side(b)[r, c, d, v]` with one constructor per kind of reasoning the puzzle shows. A value
   of it is a **deduction**: the tree of steps down to the board.
2. "As many as you can" makes two claims. Every side we report has a deduction (**soundness**).
   Every side that has a deduction is reported (**completeness**). Soundness comes from the
   construction: the program can only store a side together with its deduction. Completeness
   ranges over all deductions, so it is proven by **rule induction** from a cheap run-time
   test, as in [Day 7](../day07/README.md). The test checks that what we report is *closed*
   under the rules.
3. Deduce by **sweeping** the board until nothing changes. The grid's type carries every
   position, so that the deductions can name their neighbours without a single run-time
   comparison of positions.

Today's ideas:

- **A data structure that knows where it is.** A cell at row r, column c has type
  `Cell(b, r, c)`. The cell to its right is a `Cell(b, r, S(c))`, by the type of the line that
  holds them. A neighbour's deduction therefore plugs straight into a new deduction about
  (r, c): the positions line up by construction, and nothing is looked up.
- **Invariants as first-order equations.** The grid is built from the board with an erased
  equation that says which part of the board is left (`dropNat(c, row) = cells`), and a few named
  lemmas. A function-typed invariant ("for every column j…") is what one would write first,
  and the release refuses it.
- **Completeness from local closure.** The run-time test looks at each cell and each pair of
  neighbours, and nothing else. One local lemma per rule, plus three list lemmas that turn
  "the walk passed" into "it holds at position k", prove that no deduction is missing.

On the FableScript side, profiling showed what a certified program spends its time on, and it
wasn't the proofs (section 9). The positions that every function carries must be marked
`erased`: `fable check` refuses them as run-time parameters where they come from an erased
binder.

The code is in [`part1.fab`](part1.fab). Hitchhiker sections: §5 (refinement), §6 and §19
(indexed families), §7 (conversion by evaluation), §9 (`prop`, `IsTrue`), §23 (erasure), §24
(totality), §25 (loops). Like Days 7 and 8, the code is checked with the released fable 0.48.0.
So `andL`/`andR`/`mp`, `both`/`implies` (used instead of `&&` in tested `Bool`s) and
`transport` come from the repository's library, [`lib/`](../lib/README.md), with the `Nat`-indexed
list functions (`nth`, `dropNat`, `dropNth`, `dropStep`) and `fromListExact`, and we pass data
parameters to constructors explicitly (`MkKnown(b, r, c, d, v, why)`).

## 1. Reading the puzzle as a specification

The puzzle explains its deductions with three examples, and each is a rule:

- *"the top left corner must be an F shape, since there is no trace above it or to its left"*:
  a trace doesn't connect towards the edge, or (*"nor can it connect to an obstruction"*)
  towards an obstruction;
- *"there are already two adjacent traces connecting to it"*: a trace connects to its
  neighbour exactly when the neighbour connects back;
- *"traces always seem to connect in exactly two directions"*: two sides known to connect
  leave the other two unconnected, and two known not to connect leave the other two
  connected.

Add the obvious one, that a known trace's four sides are those of its shape, and "deduce as
many as you can" becomes the **least set of facts closed under these rules**. That is exactly
what an inductively defined relation is.

Why sides, not shapes? The reference narrows a *set of shapes* per tile, which is how one would
solve it by hand. Stated per side, each rule talks about one or two tiles and one fact, and the
proofs stay local. The two readings agree: [`reference/sweep.py`](reference/sweep.py) computes
the least fixpoint of the side rules with a worklist, and compares it with the shape narrowing.
It runs on the three puzzle examples, the input, 3,000 random boards and 2,000 windows of the
input with traces damaged at random. They agree on every one, contradictions included.

What the puzzle leaves unsaid:

- **How much reasoning is allowed.** Our rules are local. A cleverer solver could look further
  ahead (try a shape and see whether the board breaks down). All three answers in the puzzle
  text match the local rules, and so does the input's answer, so that is the reading we
  certify. It is part of the specification, and listed under "What is *not* proven".
- **Contradictions.** A `|` in the top row, or a `-` next to an obstruction, makes the rules
  deduce both values of one side. The puzzle's boards never do. Our answer holds one value per
  side, so for such a board no answer can be complete. The program refuses, and the
  certificate (not a special check) makes that the only possible outcome.
- **The shape of the board.** It is square: our input is 140 × 140, and the specification
  doesn't need more. The parser refuses anything else, like Day 3's map.

## 2. Sizing it up: sweeps on a typed grid, not a worklist

The board has 19,600 tiles and 78,400 sides. The textbook algorithm is **propagation with a
worklist**: when a side becomes known, push the cells it can affect (itself and the neighbour
across), and pop until empty. Each side is set once, so this is O(tiles), about 10⁵ steps, as
in Day 7 and in `reference/sweep.py`.

We didn't do that, on purpose. A worklist needs random access: facts in an `Array` indexed by
`r * n + c`. A proof-carrying fact `Known(b, r, c, d)` read back from such an array has lost
the r and c in its type. Every use would have to show that the slot it came from is the
neighbour the rule needs: a comparison of Peano positions, O(n) each, so O(n³) overall. The
alternative is to carry proofs of the index arithmetic, which the release can't do for `Int`
(Day 7).

**Sweeps** keep the positions in the types. One sweep walks the grid row by row, left to
right. At each cell it looks at its four neighbours: the ones above and to the left from this
sweep, the ones to the right and below from the previous one. It also walks the row above and
the row below alongside, so all four neighbours are at hand with types that name their
positions. It repeats until a sweep deduces nothing new. The cost is O(rounds · n²), and the
number of rounds is the catch. Within one sweep, information moves right and down as far as it
likes, but left and up by only one cell. So the number of rounds is about the longest chain of
deductions that runs against the sweep:

| board | tiles | forward sweeps | alternating sweeps (Python) |
|---|---|---|---|
| input | 19,600 | 30 | 12 |
| input tiled 2 × 2 | 78,400 | 41 | 12 |
| input tiled 3 × 3 | 176,400 | 41 | 12 |

On our inputs this is a constant factor of 30–41, not a change of complexity. A board built
to defeat it, such as a long snake of damaged traces running up and left, needs a round per
tile: O(n⁴). Alternating directions would cut the rounds to 12. But a backward sweep over a
singly linked, position-indexed line needs a second family (or a zipper) and twice the
lemmas, so we didn't. The closure test (section 6) doesn't depend on how the sweeps went. A
cheaper or a lazier sweep can only make the program refuse, never answer wrongly
(variants 18–20 below).

The input takes about 0.35 s in node, the 3 × 3 tiling 2.6–3.2 s (section 9).

## 3. The specification

```fable
data Dir { Up | Right | Down | Left } has <Eq>
data Shape { Bar | Dash | F | Seven | L | J }
data Tile { Wall | Trace(s : Shape) | Damaged }

data Board { MkBoard(n : Nat, rows : Vec<Vec<Tile>[n]>[n]) }

function at(b : Board, r : Nat, c : Nat) -> Option<Tile> = tileIn(nth<List<Tile>>(grid(b), r), c)
```

`points(s, d)` is the table of shapes ("F connects to the tile below it and the tile to the
right"). `at` reads the board by position through lists (`grid(b)`), and is `None` off the
board. `nb(r, c, d)` is the position across side d, or `None` above the top row and left of
the left column (positions are `Nat`). `live` says whether a tile is a trace, known or damaged.

```fable
prop Side(b : Board)[r : Nat, c : Nat, d : Dir, v : Bool] {
    ByTile<r : Nat, c : Nat, d : Dir, s : Shape>(given : Id<Option<Tile>>[at(b, r, c), Some(Trace(s))])
      -> Side(b)[r, c, d, points(s, d)]
  | ByBlocked<r : Nat, c : Nat, d : Dir>(here : IsTrue(live(at(b, r, c))), off : IsTrue(not(liveAt(b, nb(r, c, d)))))
      -> Side(b)[r, c, d, false]
  | ByMirror<r : Nat, c : Nat, d : Dir, qr : Nat, qc : Nat, v : Bool>(here : IsTrue(live(at(b, r, c))),
      near : Id<Option<Pos>>[nb(r, c, d), Some(MkPos(qr, qc))], there : Side(b)[qr, qc, opp(d), v])
      -> Side(b)[r, c, d, v]
  | ByTwo<r : Nat, c : Nat, d : Dir, a : Dir, e : Dir, v : Bool>(here : IsTrue(live(at(b, r, c))),
      first : Side(b)[r, c, a, v], second : Side(b)[r, c, e, v], split : IsTrue(apart(a, e, d)))
      -> Side(b)[r, c, d, not(v)]
}
```

Read each constructor as a rule: premises in, conclusion out. `ByMirror` says that if the tile
across side d is at (qr, qc), and side `opp(d)` of that tile is deduced to be v, then side d of
(r, c) is v. `ByTwo` takes two deductions about two *different* sides a and e with the same
value, and concludes the opposite value for a third side d (`apart(a, e, d)`: three different
directions). The indices are computed (`points(s, d)`, `not(v)`), which a `prop` allows: the
checker evaluates them when it matches a deduction against a goal.

Two remarks on this design:

- **The rules apply to traces only** (`here`). An obstruction has no sides to deduce. A
  deduction about it would be meaningless, and the read-out would have to exclude it.
  `sideLive` proves that every deduction is about a live tile, by one case per rule (a goal
  lambda is not even needed here: `transport` rewrites along `given`).
- **Nothing forbids contradictions.** If the board lets us deduce both values of a side, both
  `Side(b)[r, c, d, true]` and `Side(b)[r, c, d, false]` are inhabited. The specification
  states what follows from the board, not that the board is consistent. That is section 1's
  "the certificate makes refusal the only outcome".

The written puzzle as a whole (`F-7#F7 / L..... / …`) can't be a compile-time example: the
answer comes from `deduce`, a `while` loop, and a type can only name total functions
(``totality error: `runIt` may not terminate, so it cannot appear in a type: it reaches
`deduce`, whose `while` loop … has no proven ranking function``). Section 8 pins the read-out
on hand-written views instead.

## 4. A grid that knows where it is

```fable
data Known(b : Board, r : Nat, c : Nat, d : Dir) { MkKnown(v : Bool, erased why : Side(b)[r, c, d, v]) }

data Cell(b : Board, r : Nat, c : Nat) {
  MkCell(tile : Tile, erased isAt : Id<Option<Tile>>[at(b, r, c), Some(tile)],
         up : Option<Known(b, r, c, Up)>, right : Option<Known(b, r, c, Right)>,
         down : Option<Known(b, r, c, Down)>, left : Option<Known(b, r, c, Left)>)
}

data Line(b : Board, r : Nat)[c : Nat] {
    LEnd<c : Nat>(erased off : Id<Option<Tile>>[at(b, r, c), None]) -> Line(b, r)[c]
  | LCell<c : Nat>(cell : Cell(b, r, c), rest : Line(b, r)[S(c)]) -> Line(b, r)[c]
}

data Grid(b : Board)[r : Nat] {
    GEnd<r : Nat>(erased off : Id<Option<List<Tile>>>[nth<List<Tile>>(grid(b), r), None]) -> Grid(b)[r]
  | GRow<r : Nat>(line : Line(b, r)[Z], rest : Grid(b)[S(r)]) -> Grid(b)[r]
}
```

A `Known` is one side's value **with its deduction** (Day 2's pattern: a value and an erased
proof in one `data`). A `Cell` holds the board's tile at its position, with the proof that it
*is* that tile, and the four sides deduced so far. A `Line(b, r)[c]` is the rest of row r from
column c. Its `LCell` puts the cell at (r, c) in front of the line from c + 1, so a line is a
list whose type says where each element sits. `LEnd` carries the proof that the line really
ends there: the board has no tile at (r, c). `Grid` does the same for rows.

At run time all of this is a linked list of `{tile, up, right, down, left}` records. The
positions, the board and every proof are erased:

```js
const MkKnown = (v) => ({ tag: "MkKnown", v });
const MkAnswer = (vs) => ({ tag: "MkAnswer", vs });
```

(One name collision: `Row` is a builtin type name, so the family is `Line`:
``type error: `Row` is a reserved builtin name and cannot be redefined``.)

**Building it from the board.** The proofs in the cells say "this is the board's tile at
(r, c)". The builder walks a row's list of tiles while the column number grows, and it must
know which part of the row is left. The first thing one writes is a function-typed invariant,
"for every j, the tile at (r, c + j) is the j-th of `cells`", passed erased and applied at
j = 0. The release refuses it:

```
totality error: `inv` is applied in an `erased` argument but is not a named definition (it is
a parameter or a projected local), so the checker cannot prove it total …
```

(The same message came back later for a function-typed hypothesis of the completeness proof,
the `Tiles` map in section 7. There the fix was a named lemma `tileEq` instead of a
parameter.) The fix is a **first-order** invariant, an equation between lists, plus three named
lemmas:

```fable
function initLine(erased b : Board, erased r : Nat, erased c : Nat, row : List<Tile>, cells : List<Tile>,
    erased onRow : Id<Option<List<Tile>>>[nth<List<Tile>>(grid(b), r), Some(row)],
    erased left : Id<List<Tile>>[dropNat<Tile>(c, row), cells]) -> Line(b, r)[c] = switch cells {
  Nil => LEnd(b, r, trans(atRow(b, r, c, row, onRow), dropNth(c, row, cells, left)));
  Cons(t, more) => LCell(b, r, initCell(b, r, c, t, trans(atRow(b, r, c, row, onRow), dropNth(c, row, cells, left))),
                         initLine(b, r, S(c), row, more, onRow, dropStep(c, row, cells, left)));
}
```

`left` says that dropping c tiles from the row leaves `cells`. `dropNth` turns that into "the
c-th tile is the head of `cells`", `dropStep` moves it one column on, and `atRow` says that the
tile at (r, c) is the c-th of row r. Each is a three-line induction (`dropNth` and `dropStep` are
general list facts, in [`lib/list.fab`](../lib/list.fab)). `initGrid` does the same
for rows. In the JavaScript both are loops (the recursive call is under a constructor).

## 5. The sweep: every step a rule

The sweep needs a cell's neighbour in direction d with its position in the type, or the proof
that there is no trace there:

```fable
data Nb(b : Board, r : Nat, c : Nat, d : Dir) {
    NOff(erased off : IsTrue(not(liveAt(b, nb(r, c, d)))))
  | NCell<qr : Nat, qc : Nat>(erased near : Id<Option<Pos>>[nb(r, c, d), Some(MkPos(qr, qc))], cell : Cell(b, qr, qc))
}
```

The right neighbour is the next cell of the line, with `near` by `Refl`
(`nb(r, c, Right)` is `Some(MkPos(r, S(c)))` by computation). The left one is the cell just
updated. For up and down, the sweep walks the line above and the line below in step with the
current one. `Above(b)[r, c]` is "none above row 0" or a `Line(b, k)[c]` with r = k + 1, and
`Below(b, r)[c]` is a `Line(b, S(r))[c]` or the proof that row r + 1 doesn't exist. A line
that ends early gives `NOff`, with a small lemma (`offNext`) to carry "no tile here" one
column on.

Each deduction is built with the constructor that justifies it, from what the neighbour holds:

```fable
function across(erased b : Board, erased r : Nat, erased c : Nat, d : Dir, erased here : IsTrue(live(at(b, r, c))), erased qr : Nat, erased qc : Nat,
    erased near : Id<Option<Pos>>[nb(r, c, d), Some(MkPos(qr, qc))], t : Tile, erased isAt : Id<Option<Tile>>[at(b, qr, qc), Some(t)],
    facing : Option<Known(b, qr, qc, opp(d))>) -> Option<Known(b, r, c, d)> = switch t {
  Wall => Some(MkKnown(b, r, c, d, false, ByBlocked(b, here, wallBlocks(b, r, c, d, qr, qc, near, isAt))));
  Trace(s) => mirrored(b, r, c, d, here, qr, qc, near, facing);
  Damaged => mirrored(b, r, c, d, here, qr, qc, near, facing);
}
```

and for "exactly two", from two sides a and e already known:

```fable
function samePair(erased b : Board, erased r : Nat, erased c : Nat, d : Dir, erased here : IsTrue(live(at(b, r, c))), a : Dir, e : Dir,
    v1 : Bool, erased w1 : Side(b)[r, c, a, v1], v2 : Bool, erased w2 : Side(b)[r, c, e, v2], erased split : IsTrue(apart(a, e, d))) -> Option<Known(b, r, c, d)> {
  if (v1) {
    if (v2) { return Some(MkKnown(b, r, c, d, false, ByTwo(b, here, w1, w2, split))); }
    return None;
  }
  if (v2) { return None; }
  return Some(MkKnown(b, r, c, d, true, ByTwo(b, here, w1, w2, split)));
}
```

`if (v1)` refines `w1 : Side(b)[r, c, a, v1]` to `Side(b)[r, c, a, true]`, so `ByTwo` has the
type `Side(b)[r, c, d, not(true)]`, which is `Side(b)[r, c, d, false]`. Write `true` there and
the checker says
`cannot unify Side(b)[r, c, d, not(true)] with Side(b)[r, c, d, true]`. The `split` proofs are
`trivial`: `settle` calls `fill` with the three other directions spelled out, and
`apart(Right, Down, Up)` evaluates to `true`. The sweep is ordinary code, but **every side it
stores comes with a deduction the checker verified**: soundness by construction.

`update` skips obstructions and cells whose four sides are known, and returns them unchanged.

## 6. The closure test

The answer is the grid without its proofs: a list of rows of `View`s, each a tile and four
`Option<Bool>`s. The closure test asks, for every cell and every pair of neighbours, whether
the rules could add anything:

```fable
function faces(x : Option<View>, dx : Dir, y : Option<View>, dy : Dir) -> Bool =
  implies(liveV(x), optEq(sideV(x, dx), expect(liveV(y), sideV(y, dy))))

function hOk(a : Option<View>, b : Option<View>) -> Bool = both(faces(a, Right, b, Left), faces(b, Left, a, Right))
function vOk(a : Option<View>, b : Option<View>) -> Bool = both(faces(a, Down, b, Up), faces(b, Up, a, Down))
```

`faces` covers both neighbour rules at once. If x is a trace, its side towards y must be
*exactly* what y says (`optEq`): y's facing side when y is a trace (`ByMirror`), "doesn't
connect" when y is an obstruction or off the board (`expect`, `ByBlocked`). Known on one side
and unknown on the other fails: the rule would add the fact. Different values fail too: a
contradiction. Per cell, `givenOk` checks that a known trace knows its four sides (`ByTile`),
and `twoOk` checks "exactly two" over every triple of different directions:

```fable
function twoAt(x : Option<Bool>, y : Option<Bool>, z : Option<Bool>) -> Bool = switch x {
  None => true;
  Some(p) => switch y { None => true; Some(q) => implies(eqB(p, q), isV(z, not(p))); };
}

function twoOk(w : View) -> Bool =
  allDirs((a : Dir) => allDirs((e : Dir) => allDirs((d : Dir) => implies(apart(a, e, d), twoAt(side(w, a), side(w, e), side(w, d))))))
```

The whole test walks the rows once, each row with the next:

```fable
function rowOk(row : List<View>) -> Bool = both(allOk<View>(cellOk, row), both(pairsOk<View>(hOk, row), hOk(None, nth<View>(row, Z))))

function closed(vs : List<List<View>>) -> Bool =
  both(allOk<List<View>>(rowFine, vs), both(pairsOk<List<View>>(vRows, vs), vRows(None, nth<List<View>>(vs, Z))))
```

These three walks are general, and live in the repository's library,
[`lib/list.fab`](../lib/list.fab), with the lemmas of section 7 (`allAt`, `pairsAt`, `zipAt`).
`allOk(g, xs)` tests every element, `pairsOk(g, xs)` every element with the next (`None` after
the last), and `zipOk(g, xs, ys)` two lists column by column (`None` where one runs out). The
edges of the board are the `None` neighbours: the right and bottom ones come from the end of
the walks, the left and top ones from `hOk(None, …)` and `vRows(None, …)`. All three walks
recurse in a ternary arm (`g(Some(x)) ? allOk(g, rest) : false`), so they are loops. The test
is O(n²) like a sweep, but its constant is larger: `twoOk` runs 64 direction triples per cell
through three nested closures. It runs once, and on the 3 × 3 tiling it takes about 0.5 s,
the cost of some twenty sweeps (section 9).

## 7. The proofs: nothing is missing

**Local facts.** One lemma per rule says what a passing test gives at one cell, or across one
edge. `mirrorLocal`: if x and y are traces, `faces(x, dx, y, dy)` holds, and y knows side dy is
v, then x knows side dx is v. `blockedLocal`: the same, with y not a trace and v = false.
`tileLocal` for a known trace, and `twoLocal` for two equal sides. Each is a case split on the
few `Option`s and `Bool`s involved, with `andL`/`andR`/`mp` and a soundness lemma for `eqB`
(`boolSame`; both in [`lib/prop.fab`](../lib/prop.fab)). As in Day 7, the hypotheses go into the goal as arguments (`-> (h : …) -> …`), so
that each branch's `switch` refines them.

**From the walks to every position.** Three list lemmas, each a short induction:

```fable
erased function allAt<A>(g : (Option<A>) -> Bool, none : IsTrue(g(None)), xs : List<A>, k : Nat) -> (h : IsTrue(allOk<A>(g, xs))) -> IsTrue(g(nth<A>(xs, k))) = switch xs {
  Nil => (h) => none;
  Cons(x, rest) => switch k {
    Z => (h) => andL(g(Some(x)), allOk<A>(g, rest), h);
    S(j) => (h) => allAt(g, none, rest, j)(andR(g(Some(x)), allOk<A>(g, rest), h));
  };
}
```

and `pairsAt` (at k and k + 1) and `zipAt` (at k in both lists). They hold *past the end* as
well, given the test at `None` (`trivial` for every test here). That is why the theorem needs
no "if (r, c) is on the board": off the board, every test is about `None`. With them, `facing`
gives the test across side d of any position, whichever direction: right and down from the
pair walks, left and up from the pair at the column or row before, or from the edge test at 0.

**The theorem** is an induction over the deduction, one case per rule:

```fable
erased function complete(b : Board, g : Grid(b)[Z], ok : IsTrue(closed(views(b, g))),
    r : Nat, c : Nat, d : Dir, v : Bool, w : Side(b)[r, c, d, v]) -> IsTrue(knows(nth2(views(b, g), r, c), d, v)) = switch w {
  ByTile<r1, c1, d1, s>(given) =>
    tileLocal(nth2(views(b, g), r1, c1), s, d1)(trans(sym(tileEq(b, g, r1, c1)), given))(cellAt(views(b, g), ok, r1, c1));
  ByBlocked<r1, c1, d1>(here, off) =>
    blockedLocal(nth2(views(b, g), r1, c1), d1, nbView(views(b, g), nb(r1, c1, d1)), opp(d1))(liveOf(b, g, r1, c1, here))(
      offOf(b, g, nb(r1, c1, d1))(off))(facing(views(b, g), ok, r1, c1, d1));
  ByMirror<r1, c1, d1, qr, qc, v1>(here, near, there) =>
    mirrorLocal(nth2(views(b, g), r1, c1), d1, nth2(views(b, g), qr, qc), opp(d1), v1)(liveOf(b, g, r1, c1, here))(
      liveOf(b, g, qr, qc, sideLive(b, qr, qc, opp(d1), v1, there)))(
      transport((o : Option<Pos>) => IsTrue(faces(nth2(views(b, g), r1, c1), d1, nbView(views(b, g), o), opp(d1))), near)(facing(views(b, g), ok, r1, c1, d1)))(
      complete(b, g, ok, qr, qc, opp(d1), v1, there));
  ByTwo<r1, c1, d1, a, e, v1>(here, first, second, split) =>
    twoLocal(nth2(views(b, g), r1, c1), a, e, d1, v1)(cellAt(views(b, g), ok, r1, c1))(complete(b, g, ok, r1, c1, a, v1, first))(
      complete(b, g, ok, r1, c1, e, v1, second))(split);
}
```

The deduction talks about the *board* (`live(at(b, r, c))`). The test talks about the
*views*. `tileEq(b, g, r, c)` links the two: the tile of the view at (r, c) is the board's.
It comes from the grid's types. Each cell's `isAt` gives it for the cells, each `LEnd`/`GEnd`
gives it past the end of a line or of the board, and a helper `shift(k, a)` (k steps on from
a, peeling into the accumulator; in `lib/nat.fab`, with `shiftZ` in `lib/natprops.fab`) makes
"offset j from column c + 1" and "offset j + 1 from column c" the same term by computation
(`tilesL`, `tilesG`). Soundness reads the `why` field
of each `Known` back out the same way (`soundL`, `soundG`, `soundOf`).

## 8. The certified answer, and the read-out

```fable
data Answer(b : Board) {
  MkAnswer(vs : List<List<View>>, erased tiles : Tiles(b, vs), erased sound : Sound(b, vs), erased complete : Complete(b, vs),
           erased shaped : Shaped(vs))
}
```

`Sound(b, vs)`: every side the views know has a deduction. `Complete(b, vs)`: every deduction
is in the views. Together they say the views hold *exactly* what can be deduced. `Tiles`
says they show the board's tiles. `certify` runs `closed` once and builds all four proofs:

```fable
function certify(erased b : Board, g : Grid(b)[Z]) -> Option<Answer(b)> =
  whenTrue(closed(views(b, g)), (ok) =>
    Some(MkAnswer(b, views(b, g), tilesOf(b, g), soundOf(b, g),
      (r : Nat, c : Nat, d : Dir, v : Bool, w : Side(b)[r, c, d, v]) => complete(b, g, ok, r, c, d, v, w),
      shapedOf(views(b, g), ok))), None)
```

**The read-out.** A tile counts when its four sides are known. `shapeOf` turns the four values
into a shape, or `None` unless exactly two connect, and `printTime` sums base time × (1 + r +
1000 · c) in `Int`. Two facts tie this to the specification:

- `shaped` proves that a `None` never happens on the answer, so no deduced tile is silently
  counted as 0. Four known sides that pass `twoOk` connect in exactly two directions
  (`shapeBy`, 16 cases by computation; in the 10 without exactly two, the hypothesis evaluates
  to `IsTrue(false)` and `switch h { }` closes it).
- `shapeOfPoints` checks, by computation over the six shapes, that `shapeOf` reads `points`
  back. A typo in either table is a compile error.

The sum itself is unproven, and pinned by two compile-time examples. The puzzle's 3 × 3 board
(`tinyTime`, 50104) has the `7` and the `L` at transposed corners, so a swapped factor fails.
A hand-written board of deduced damaged tiles (`damagedTime`) includes one with two sides
unknown, which must count 0:

```fable
const damagedTime : IsTrue(printTime(Cons(Cons(MkView(Damaged, Some(false), Some(true), Some(true), Some(false)),
                                         Cons(MkView(Damaged, Some(false), None, None, Some(true)),
                                         Cons(viewFor(Trace(Seven)), Nil))),
                                     Cons(Cons(viewFor(Wall),
                                          Cons(MkView(Damaged, Some(true), Some(false), Some(false), Some(true)), Nil)), Nil))) === 27038) = trivial;
```

**A failing example hides an earlier error.** With a typo in `points` (`F` connecting up),
`fable check` reports only `tinyTime`:
`cannot unify Truth with IsTrue(false) (that is, Absurd, …)`. The `Refl` in `shapeOfPoints`,
earlier in the file, is just as wrong, but it is reported only once the example is deleted:
`cannot unify Id<Option<Shape>>[shapeOf(points(F, Up), …), …]`. Day 8 saw the same thing with
a constructor argument. When an example fails unexpectedly, delete the examples and check
again.

## 9. Parsing, the loop, and what the time goes to

`parseBoard` trims the text, reads the first line's length as n, turns every line into tiles
(`tileOfChar`, refusing any other character), and makes each row a `Vec<Tile>[n]` and the rows
a `Vec<…>[n]` with `fromListExact` (Day 3's `toVec`, as the development library names it; in
`lib/vec.fab`). A ragged, non-square or foreign board is refused there.
The input repeated three times (420 × 140) is refused as non-square, which is why the scale
tests below tile the board in both directions.

`deduce` sweeps until a sweep deduces nothing:

```fable
function deduce(b : Board) -> Grid(b)[Z] {
  let g : Grid(b)[Z] = initGrid(b, Z, grid(b), Refl);
  while (true) {
    const s = sweepGrid(b, Z, g, ATop(b));
    g = s.grid;
    if (!s.changed) { break; }
  }
  return g;
}
```

The flag comes out of the sweep, the way the Python reference's `changed` variable does: there,
the cell whose shapes shrink sets it (`if keep != poss[r][c]: …; changed = True`). The sweep
is pure, so instead of setting a variable it returns the flag with the line it rebuilt:

```fable
data Swept(b : Board, r : Nat, c : Nat) { MkSwept(line : Line(b, r)[c], changed : Bool) }

function consCell(erased b : Board, erased r : Nat, erased c : Nat, y : Cell(b, r, c), g : Bool, s : Swept(b, r, S(c))) -> Swept(b, r, c) = switch s {
  MkSwept(line, ch) => MkSwept(b, r, c, LCell(b, r, y, line), g ? true : ch);
}
```

`g` is `grew(b, r, c, x, y)`: did the update add a side to the old cell x? `look` and `fill`
keep the sides already known, so a side can only be added. `SweptG(b, r)` does the same for
rows. Both are non-indexed `data` with value parameters, so `s.grid` and `s.changed` project
(an indexed constructor with forced implicit fields wouldn't). An effectful version, with
`arraySet(flag, 0, true)!` in the cell that grows, as in Python, ran at the same speed. The
pure one keeps the sweep pure, and the flag is in its result type.

**Profiling** (`node --cpu-prof`) shaped this loop. The first version *counted* known sides
after each sweep, and stopped when the count stopped growing:

- Counting on the *views*, building the view list each round, made `viewsL` the biggest
  item of the profile, ahead of the sweep.
- Counting on the grid directly took the input from 0.53 s to 0.41 s. On the 3 × 3 tiling
  the count still took 0.80 s of 3.3 s, against 0.94 s for the sweeps themselves. It is a
  second walk over the same 176,400 linked cells per round. Walking costs about as much as
  updating, since both chase pointers through a structure too large for the cache. (Skipping
  finished cells in the count changed nothing measurable, so the BigInt additions were not
  the cost.)
- The flag removed the count: 0.35 s on the input, and 2.6 s instead of 3.3 s on the tiling.

On the 3 × 3 tiling, the profile is now:

| part | time |
|---|---|
| the sweeps, 41 rounds (`sweepGrid` and below) | about 1.6 s |
| the closure test, once (`closed`) | 0.48 s |
| garbage collection | 0.38 s |
| parsing, building the grid, the views, the read-out | 0.13 s |

(The sweep's share is read from the profile's samples under `sweepGrid`, plus the samples
whose call stack the profiler cut off inside the deep `sweepLine` recursion.) The proofs cost
nothing at run time.

**Erase the positions.** Every function of the sweep takes `b`, `r`, `c` only to state types,
and the first draft took them as ordinary parameters. `fable check` refused where they came
from an erased binder:

```
type error: quantity error: `qr` is erased (0 runtime uses) but is used between 0 and many times
```

(`NCell`'s implicit `qr`, `qc` are erased, and `across` took them as ordinary parameters.)
Marking them `erased` everywhere (`erased b : Board, erased r : Nat, erased c : Nat`) fixed
that, and they are gone from the JavaScript: `function sweepLine(line, nl, up, down)`. The
specification's own functions (`at`, `nb`, `nth2`) read r and c, and keep them.

**Loops and recursion.** `initLine`, `initGrid`, `viewsL`, `viewsG`, the three test walks,
and the read-out compile to `while (true)` loops. The sweep does not:
`sweepLine` calls `sweepOn` (to use the updated cell twice: in the new line, and as the next
cell's left neighbour), which hands the rest of the sweep to `consCell` to put the cell and the
flag in front. That mutual recursion is a JavaScript call per column, and
`sweepGrid`/`sweepRest`/`consRow` one per row. A block body
(`const y = update(…); return LCell(…, sweepLine(…));`) compiles to the same recursion. The
depth is n, harmless at n = 420.

## Running it

```
fable run day09/part1.fab day09/example     # 290521
fable run day09/part1.fab day09/input       # 7949369805
scripts/run.sh 9 1                          # both JavaScript builds, with timings
```

`fable check` takes about 3.3 s. Deleting the two compile-time examples saves only 0.1–0.3 s;
the rest is the declarations and proofs. Timings in node,
both builds (`scripts/run.sh`), with the input tiled to check the scaling:

| board | `js/part1.js` | `js/part1.opt.js` |
|---|---|---|
| input, 140 × 140 | 0.35 s | 0.36–0.38 s |
| tiled 2 × 2, 280 × 280 | 1.3 s | 1.4 s |
| tiled 3 × 3, 420 × 420 | 2.6 s | 3.1–3.2 s |

The time grows with the area, times the number of sweeps (30 on the input, 41 on the tilings).
At 9× the input it is over a second: the constant of the sweeps (section 2).

The edge cases are in `cases/`: the puzzle's tiny and larger boards, a 2 × 2 ring, all
obstructions, an empty file, a non-square, a ragged and a foreign-character board, and four
contradictions: a `|` in the top row, `-|`, `-#`, and a lone `.` (all four sides blocked, so
"exactly two" deduces that two of them connect). [`results.md`](results.md) shows each one
under `fable run` and both builds: they all agree. The reference refuses the same four
contradictions.

[`reference/bundles.py`](reference/bundles.py) runs both bundles on 300 random boards (random
squares and damaged windows of the input) and compares them with `reference/part1.py`. All
32 answers match, and all 268 refusals are boards the reference finds contradictory. So the
sweeps missed nothing on any of them.

## Try breaking it

Variants in the scratchpad, each a small change to `part1.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `cellOk` drops `twoOk` | checker | in `tileAt`: `cannot unify IsTrue(cellOk(Some<View>(MkView(t, u, ri, dn, le)))) with IsTrue(both(givenOk(…), twoOk(…)))` |
| 2 | `cellOk` drops `givenOk` | checker | the same message |
| 3 | `rowOk` drops the left edge `hOk(None, …)` | checker | in `cellAt`: `cannot unify IsTrue(rowOk(orNil(nth<List<View>>(vs, r)))) with IsTrue(both(allOk<View>(cellOk, …), both(pairsOk<View>(hOk, …), hOk(None<View>, nth2(vs, r, Z)))))` |
| 4 | `closed` drops the top edge `vRows(None, …)` | checker | in `rowAt`: `cannot unify IsTrue(closed(vs)) with IsTrue(both(allOk<List<View>>(rowFine, vs), …))` |
| 5 | `closed` drops the row test | checker | the same message |
| 6 | `vOk` tests only one direction | checker | in `facing`: `cannot unify IsTrue(vOk(nth2(vs, r, c), nth2(vs, S(r), c))) with IsTrue(both(faces(…, Down, …, Up), faces(…, Up, …, Down)))` |
| 7 | `zipOk` accepts a longer upper row (`Nil => true`) | checker | in `zipAt`: `cannot unify IsTrue(zipOk<A>(g, Cons<A>(x, more), Nil<A>)) with IsTrue(both(g(Some<A>(x), None<A>), zipOk<A>(g, more, Nil<A>)))` |
| 8 | `faces` forgets blocking (`sideV(y, dy)` for `expect(…)`) | checker | in `mirrorLocal`: `cannot unify IsTrue(faces(x, dx, y, dy)) with IsTrue(implies(liveV(x), optEq(sideV(x, dx), expect(liveV(y), sideV(y, dy)))))` |
| 9 | `twoAt` tests nothing (`implies(eqB(p, q), true)`) | checker | in `twoStep`: `cannot unify IsTrue(twoAt(Some<Bool>(p), Some<Bool>(q), z)) with IsTrue(implies(eqB(p, q), isV(z, not(p))))` |
| 10 | `samePair` stores the same value instead of the opposite | checker | `cannot unify Side(b)[r, c, d, not(true)] with Side(b)[r, c, d, true]` |
| 11 | an obstruction "connects" (`MkKnown(…, true, ByBlocked(…))`) | checker | `cannot unify Side(b)[r, c, d, false] with Side(b)[r, c, d, true]` |
| 12 | the sweep mirrors the neighbour's side d instead of `opp(d)` | checker | `cannot unify Option<Known(b, qr, qc, d)> with Option<Known(b, qr, qc, opp(d))>` |
| 13 | `viewOf` swaps the up and right sides | checker | `cannot unify Option<Known(b, r, c, Right)> with Option<Known(b, r, c, Up)>` |
| 14 | `viewOf` shows an obstruction as damaged | checker | in `tilesL`: `cannot unify Id<Option<Tile>>[at(b, r, c), Some<Tile>(t)] with Id<Option<Tile>>[at(b, r, shift(Z, c)), tileV(…)]` |
| 15 | `shapeBy` claims the four-connection case | checker | `cannot unify Truth with IsTrue(isSome<Shape>(shapeOf(true, true, true, true)))` |
| 16 | the position factor is 1000 per row, 1 per column | checker, by the example | `tinyTime`: `cannot unify Truth with IsTrue(false) (that is, Absurd, …)` |
| 17 | `F` connects up in `points` | checker, by the example | `tinyTime` (and `shapeOfPoints`, once the examples are deleted) |
| 18 | `settle` skips the "exactly two" step | certificate | `refused: the closure test fails …` on the example and the input (the tiny board, all known, still gives 50104) |
| 19 | `deduce` stops after one sweep | certificate | the same refusal on the example and the input |
| 20 | `deduce` never sweeps | certificate | the same refusal |
| 21 | `consCell` forgets the cell's own change (`ch` for `g ? true : ch`) | certificate | the flag is never raised, `deduce` stops after one sweep: the same refusal |

Variants 1–9 weaken the closure test, and each one is a **type error** in the lemma that used
the missing part. Variants 10–14 are bugs in the sweep or the views: the types of `Known`,
`Cell` and `Line` reject each one where it is written. Variant 12 is the classic grid bug, and
it can't be written. Variant 15 breaks the proof that the read-out drops no deduced tile. Variants 16–17 are in the parts no proof covers (the read-out, the
specification's table), and the compile-time examples catch them. Variants 18–21 make the
plain algorithm lazier (21 loses the "changed" flag, which nothing proves), and the
certificate refuses. A sweep can lose deductions, but it can't
lose them silently.

## What is *not* proven

- **The specification is trusted**: that the four rules of `Side` are what the puzzle means by
  "deduce", and that `points` is the puzzle's table of shapes. The rules are local. A solver
  that tries shapes and backtracks could deduce more. The three answers in the puzzle text and
  the input's accepted answer agree with the local reading. `reference/sweep.py` shows that
  the side rules agree with shape narrowing (5,000 random boards), but by testing, not proof.
- **The read-out**: `printTime`, `timeOf` and `base`. They are pinned by the two compile-time
  examples. `shapeOf` is tied to `points` by `shapeOfPoints`, and `shaped` proves that it
  never drops a tile with four known sides.
- **That the program answers.** The sweeps are not proven to find everything. If they missed a
  deduction, the program would refuse, never print a wrong number. `reference/bundles.py`
  found no such board among 300.
- **Parsing**: that `parseBoard` reads the text as the puzzle's grid (the character table,
  `stringSplit`, `trim`), and that the first line's length is the board's size.
- **The compiler and the libraries**, and the JavaScript the compiler emits (`results.md`
  compares it with `fable run` on every case, and `reference/bundles.py` on 300 random boards).
