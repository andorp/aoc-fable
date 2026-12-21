# Day 12: Unfathomable Workshop. A shortest path on a map nobody can draw

**Puzzle.** A schematic lists rooms. Each has a *recursive* diagram (an n × n template of room names)
and a *mundane* diagram (n × n tiles, walls and floor, one opening in the middle of each outer wall).
Start with the template of room T, replace every name by that room's template, eight times over, then
replace every name by its tiles. How many steps is the shortest way from the leftmost column to the
rightmost one? On the example (4 rooms, 5 × 5) the answer is **19472200**.

Our input has 36 rooms of 19 × 19. The final map is 19¹⁰ = 6,131,066,257,801 tiles wide. The Python
reference ([`reference/part1.py`](reference/part1.py)) gives **810884065213664**.

**There is no part 2.** Day 12 closes the year, and its [`part2.md`](part2.md) is the end of the story, with
nothing to compute. So there is no `part2.fab`, and this tutorial is complete.

**Plan.**

1. Write the puzzle's map down literally, as a total function. It is a specification: only types
   mention it, and nobody ever evaluates it.
2. Find what has to be known about a room to know everything about the next larger one: the
   distances between the middle doors of its four sides, and that no other way in is a way through.
3. Solve and test every room once per level, 36 small graphs instead of one impossible map.
4. Prove, by induction on the number of expansions, that the tests imply "a way this long exists, and
   no way is shorter" on the literal map.

Today's ideas:

- **A specification of 4 · 10²⁵ tiles** that a proof handles as easily as a small one, because a proof
  works with the function and not with its value.
- **An induction whose hypothesis is stronger than the question.** The puzzle asks for one distance.
  The induction needs a claim about every pair of border places of every room.
- **Cutting a walk into pieces**: an inductive family that follows a walk through the big map and
  records which small rooms it crossed, and what is known about each crossing.
- **The induction hypothesis as a function parameter**, which cut the check from 55 s to 14 s.

On the FableScript side: a new library module, [`lib/paste.fab`](../../lib/paste.fab) (blocks pasted into a
grid), and proofs passed as functions. Hitchhiker sections: §5 (`switch` and refinement), §6 and §19
(indexed families), §9 (`Prop`), §23 (erasure), §24 (totality). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The map, literally

| The puzzle says | The code |
|---|---|
| "either walls (#) or empty space (.)" | `data Tile { Wall \| Floor }` |
| "recursive mode (shown first)", "mundane mode (shown second)" | `Room`: two square grids |
| "replace each room name in your current map with an entire copy of that room deployed in recursive mode" | `expand` |
| "deploying all rooms shown in your map in mundane mode" | `deploy` |
| "a recursive deployment of room T, […] a total of eight recursive expansions, and then deploy every room" | `workshop(w, k, t)` |
| "you can only step up, down, left, or right" | `Walk` |
| "from any empty space in the leftmost column to any empty space in the rightmost column" | `Crossing` |
| "the fewest steps required" | `Answer` |

```fable
data Room(e : Nat, c : Nat) { MkRoom(big : Vec<Vec<Fin[c]>[S(e)]>[S(e)], small : Vec<Vec<Tile>[S(e)]>[S(e)]) }
data Plan { MkPlan(e : Nat, cn : Nat, rooms : Vec<Room(e, cn)>[cn]) }
```

The types do the validation. A square of a template is a `Fin[c]`, a number below the number of rooms,
so a template can't name a room that doesn't exist. Both grids are `S(e)` by `S(e)`: square, all of one
size, and never empty.

Expanding and deploying are one operation: put a block in the place of every element of a grid.

```fable
function expand<h : Nat, v : Nat>(w : Plan, g : Vec<Vec<Fin[w.cn]>[v]>[h])
    -> Vec<Vec<Fin[w.cn]>[natMul(v, S(w.e))]>[natMul(h, S(w.e))] = paste(S(w.e), (x : Fin[w.cn]) => bigOf(w, x), g)
function deploy<h : Nat, v : Nat>(w : Plan, g : Vec<Vec<Fin[w.cn]>[v]>[h])
    -> Vec<Vec<Tile>[natMul(v, S(w.e))]>[natMul(h, S(w.e))] = paste(S(w.e), (x : Fin[w.cn]) => smallOf(w, x), g)
```

`paste` is generic and lives in `lib/paste.fab`. Its type computes the size of the result, so using the
wrong diagram is refused before any proof is involved: `smallOf` in `expand` is
`cannot unify Vec<Vec<Tile>[…]>[…] with Vec<Vec<Fin[w.cn]>[…]>[…]`.

```fable
function build<h : Nat, v : Nat>(w : Plan, k : Nat, g : Vec<Vec<Fin[w.cn]>[v]>[h])
    -> Vec<Vec<Tile>[sizeAfter(w.e, k, v)]>[sizeAfter(w.e, k, h)] = switch k {
  Z => deploy(w, g);
  S(j) => build(w, j, expand(w, g));
}
```

Forget the `expand` in the last line, and the size in the type no longer agrees.

**The answer.** A walk is a derivation: no step, or a walk and one step more onto an empty tile.

```fable
prop Walk<h : Nat, w : Nat>(g : Vec<Vec<Tile>[w]>[h], from : Pos)[to : Pos, n : Nat] {
    Stay(o : IsTrue(floor(lookP(g, from)))) -> Walk<h, w>(g, from)[from, Z]
  | Step<p : Pos, q : Pos, n : Nat>(w1 : Walk<h, w>(g, from)[p, n], d : Dir, e : Id<Option<Pos>>[nbP(p, d), Some(q)],
    o : IsTrue(floor(lookP(g, q)))) -> Walk<h, w>(g, from)[q, S(n)]
}
```

```fable
function Fewest(w : Plan, k : Nat, t : Fin[w.cn], n : Nat) -> Prop =
  (m : Nat) -> (x : Crossing(workshop(w, k, t), m)) -> IsTrue(natLeq(n, m))
data Answer(w : Plan, k : Nat, t : Fin[w.cn]) {
  MkAnswer(steps : Bin, erased there : Crossing(workshop(w, k, t), toNat(steps)),
    erased least : Fewest(w, k, t, toNat(steps)))
}
```

`Fewest` quantifies over every crossing of every length, like Day 4's `NoShorter` and Day 10's
`Fewest`. The number is a `Bin` (Day 8's binary naturals): a unary `Nat` of 8 · 10¹⁴ doesn't fit in
any memory, but `toNat(steps)` in a type costs nothing.

## 2. Reading the schematic

Day 11's idea, for a whole file. `printRooms` is the format of the puzzle's input, the parser is a guess,
and the rooms are kept only if they print as the input, line by line:

```fable
function reads(w : Plan, names : Vec<String>[w.cn], start : Fin[w.cn], text : List<String>) -> Bool =
  sameLines(printRooms(w.e, names, names, w.rooms), text)
    ? (plainNames(toList(names)) ? eq(index(start, names), "T") : false) : false
```

The parser finds the names by looking at the title lines and takes half the lines up to the second title
as n. It doesn't care whether that makes sense. Short rows, a missing row, an unknown name, trailing
text, a two-character name: each is a refusal, and none has a line of code of its own.

**Pitfall: printing back isn't enough when two things print alike.** If two rooms are both called `9`, the
schematic prints back perfectly, and a `9` in a template still doesn't say which. Hence `plainNames`:
every name is one character, and none is used twice.

## 3. Why not just search the map

| Method | Size on the input | |
|---|---|---|
| Breadth-first search on the final map | 3.8 · 10²⁵ tiles | hopeless |
| The same after one expansion (the literal oracle) | 47 million tiles | fine in Python, and a good test |
| Distances between doors, level by level | 289 small graphs of 1,444 nodes | under a second |

**The key idea** is that the map is self-similar, so there are only 36 different rooms at every level,
however many copies. Suppose that for each room after k expansions we know how far the middles of its four
sides are from each other: a 4 × 4 table. A room after k + 1 expansions is a 19 × 19 template whose squares
are such rooms. It is a graph with four nodes per square, one per side: an edge through a square costs what
the table of the room there says, and an edge to the next square costs one step. Shortest paths on that
graph give the next table.

It is the same trick as "matrix power for long walks" or "distances between portals": compress a
structure to its boundary, and compute with the boundary.

What a competitive programmer takes for granted is now the thing to prove. Why are four doors per room
enough? A walk is free to enter a square next to its middle door, wander over borders, come back. The
puzzle says each *mundane* room has one opening per wall. Nothing says it about a room of rooms, and it
isn't true for every schematic.

## 4. The claim

A **door** is a place on the border of a room: the middle of a side, or place i of a side. The links are
the 4 × 4 table. Here is the statement that survives the induction:

```fable
// THE CLAIM about a walk from door a to door b in n steps
function under(o : Option<Bin>, n : Nat) -> Bool = switch o { None => false; Some(d) => natLeq(toNat(d), n); }
function through(l : Links, a : Door, b : Door) -> Option<Bin> = switch a {
  Off(p, i) => None;
  Mid(p) => switch b { Off(q, j) => None; Mid(q) => link(l, p, q); };
}
function claim(l : Links, a : Door, b : Door, n : Nat) -> Bool = either(doorEq(a, b), under(through(l, a, b), n))
```

Every walk between any two border places of the room either **ends where it began**, or joins **two middle
doors and is at least as long as their link**. So a border place off the middle may be open; it just
leads nowhere else. That is exactly what the puzzle's one opening per wall gives at every level, and it
is tested, not assumed: a schematic with a second opening, or with its openings off the middle, is
refused ([`cases/two-openings`](cases/two-openings), [`cases/openings-off-the-middle`](cases/openings-off-the-middle)).

**Finding the hypothesis.** "The distances between the middle doors are right" is true but can't be
proven by induction, because a walk in the larger room may try the other border places. An induction needs
a statement about everything the step can ask. When a proof gets stuck, look for what the hypothesis
doesn't say.

The table carries two laws in its type:

```fable
data Links { MkLinks(rows : Four<Four<Option<Bin>>>, erased tri : IsTrue(triangle(rows)),
    erased back : IsTrue(bothWays(rows))) }
```

They are tested once, when a room is solved, and used at each of its copies in the templates above.

## 5. The same map, from outside

The puzzle expands from the inside: every square of the current map grows at once. The induction wants to
look from outside: room t after k + 1 expansions is t's template with each square replaced by *that room
after k expansions*.

```fable
function blk(w : Plan, k : Nat, t : Fin[w.cn]) -> Vec<Vec<Tile>[size(w, k)]>[size(w, k)] = switch k {
  Z => smallOf(w, t);
  S(j) => paste(size(w, j), (x : Fin[w.cn]) => blk(w, j, x), bigOf(w, t));
}
```

"Of course it's the same map" is a paper argument, so it is a lemma. It is associativity of `paste`, used
once per level:

```fable
erased function sameLook<h : Nat, v : Nat>(w : Plan, k : Nat, g : Vec<Vec<Fin[w.cn]>[v]>[h], r : Nat, c : Nat)
    -> Id<Option<Tile>>[look(build(w, k, g), r, c), look(paste(size(w, k), asRooms(w, k), g), r, c)] = switch k {
  Z => Refl;
  S(j) => trans(sameLook(w, j, expand(w, g), r, c),
    pasteAssoc(last(w.e, j), w.e, asRooms(w, j), (x : Fin[w.cn]) => bigOf(w, x), g, r, c));
}
```

`pasteAssoc` compares the two grids place by place, not as values. Their types are different terms
(one has (hn)s rows, the other h(ns)), so an `Id` between them wouldn't even be well typed
without a cast. Two grids that agree at every position have the same walks (`toBlocks`, `fromBlocks`), and
that is all we need.

## 6. Blocks and steps: `lib/paste.fab`

Everything the proof knows about geometry is in four lemmas of the new module. `spot(k, s, i)` is ks + i,
place i of block k, and `place(s, p, x)` is the same for positions.

- `pasteLookP`: what is at place x of block p is place x of the block pasted there.
- `split`: every number is a place in some block. `spotInj`: and in one only. Together they are division
  with remainder, without `/` or `%`.
- `moved`: a step from a place inside block p ends inside p, or crosses the side of p into the next block
  at the same place along the side.
- `stepIn`, `stepOver`: and back.

```fable
erased function moved(m : Nat, p : Pos, x : Pos, d : Dir, q : Pos, hx : IsTrue(inside(S(m), x)),
    e : Id<Option<Pos>>[nbP(place(S(m), p, x), d), Some(q)]) -> Moved(m, p, x, d)[q] =
```

`Moved` is an indexed family with two constructors, `Within` and `Across`, so a `switch` on `moved(…)` is the
case split "did this step leave the room?", with the facts of each case in hand.

## 7. The certificate of a mundane room

The solver leaves **fields of marks**. A mark at a tile says: from border door a, v steps. The test is
local, as in Day 10: if a tile is marked, each empty neighbour is marked from the same door, with at most
one step more.

```fable
function gsideBy(m : Option<Mark>, f : Bool, y : Option<Mark>) -> Bool =
  switch m { None => true; Some(k) => switch k { MkMark(a, v, r) => f ? near(a, inc(v), y) : true; }; }
```

By induction on a walk of n steps from door a, the mark where it ends is from a and at most n (`gfollow`).
At a border door b, the test then demands what the claim says: b is a itself, or a link from a to b no
longer than the mark (`reach`). So a room with an extra way out can't pass: the mark at the extra opening
is from another door, and there is no link for it.

`lib/grid.fab`'s `gridOk` runs the test, both ways over every edge, and `labelGrid` lays the marks over the
room so that a wrong field can fail the test but can't change the room (Day 10).

**One field for many doors.** A search per border place would give 4n fields per room. But doors
that don't reach each other never touch the same tile, so they can share one field: each mark names its
door. The solver puts a search in the first field that is still free at its start (`freeField`).

## 8. The certificate of a room of rooms

One level up, a place is a side of a square, so there are four marks per square. Crossing a border is
one step, the same test as before. Going through a square is the new part. The obvious test compares, for
each pair of sides, the mark at q with the mark at p plus the link: twelve additions and comparisons of
long binary numbers for every square.

**Let a proof do the comparisons.** Each mark also says by which side the search *entered* the square, and
its distance must be that entry's plus a link (`rooted`). If p and q were both reached from entry r, then

> mark(q) = mark(r) + link(r, q) ≤ mark(r) + link(r, p) + link(p, q) = mark(p) + link(p, q)

and the middle step is the triangle inequality of the table, tested once per room. Nothing is left to
compare. That paragraph is the lemma `nextMark`, with one case for each way p and q can have their marks.

**The case we had missed.** Our first test demanded that all sides of a square have the *same* entry. Every
square of the example and of the input does. The random sweep refused five schematics that the reference
could solve: with a **loop** in the template, the search enters a square by two sides, from both ends of the
loop. A refusal isn't a wrong answer, but it is a bug. Now two entries mean one comparison:

```fable
function sameEntry(s : Bool, u : Bin, d : Bin, v : Bin) -> Bool = s ? true : binLeq(u, add(d, v))
```

[`cases/loop`](cases/loop) is one of those five. **A certificate is sound by proof, but complete only by testing**: no theorem says
that the solver's output passes. That half needs the sweep.

**Adding without adding.** "This mark is that mark plus this link" was first `binEq(add(d, u), v)`, which
builds the sum, compares it, and throws it away. `lib/bin.fab`'s `sumIs(v, d, u)` walks the three numbers bit by
bit and allocates nothing, and `sumIsSound` proves that it means the same.

**One search saved by symmetry.** Links are symmetric (`bothWays`), and a walk can be walked back:

```fable
erased function walkBack<h : Nat, w : Nat>(g : Vec<Vec<Tile>[w]>[h], from : Pos, to : Pos, n : Nat,
```

So the middle door of the left side needs no field: a walk from there is the reverse of a walk to there. The
test skips that door, and the proof turns its walks round (`skipped`, `claimBack`).

## 9. No walk is shorter

`lb` proves the claim for every room after every number of expansions. The base case is section 7. For the
step, take a walk of n steps through a room of rooms. We know nothing about its shape. Cut it where it
crosses from one square into the next:

```fable
// A walk cut at the borders of the squares: each crossing with the claim of the room it leaves.
prop Trip(w : Plan, k : Nat, b : Vec<Links>[w.cn], t : Fin[w.cn], p0 : Pos, d0 : Dir, i0 : Nat)[p : Pos, d : Dir,
    i : Nat, n : Nat] {
    Begin -> Trip(w, k, b, t, p0, d0, i0)[p0, d0, i0, Z]
```

A `Trip` ends at door (d, i) of square p after n steps. Its other constructor, `Cross`, adds: through the
room in square p, whose walk has the claim *by the induction hypothesis*, and one step over the border.
`tripOf` builds it by induction on the walk, with `moved` deciding for each step whether it stays inside.
Then the walk itself is forgotten, and two cases remain:

- **From a middle door** (`fromMid`): follow the trip over the marks. Each `Cross` adds at least a link and
  one step, and the two tests say the marks grow by no more than that (`onMarks`).
- **From any other place** (`fromDoor`, `stays`): the claim of the first room says that a walk from there
  can only come back to where it started. Leaving the square by that door would leave the whole map, since
  it is on the outer border. So the trip has no crossing at all.

The second case needs no marks, which is why the search starts only at middle doors of the squares on the border.
(`fromDoor` splits the two, and `fromOff` is the second.)

## 10. And one is that long

The links must also be lengths of real walks, or the answer could be too small. Each link comes with a
**route**, a list of directions: steps on tiles, or the sides by which the squares are left. `gways` and
`sways` follow it and add up. Theorem `up`: a tested route of rooms is a walk, because each link on it is a
walk by induction, carried into its square by `stepIn` and over the border by `stepOver`.

The walk of 8 · 10¹⁴ steps that `there` holds is never built. It is a proof, and it is erased.

## 11. Putting the levels together

```fable
  | Next(k : Nat, b : Vec<Links>[w.cn], low : Levels(w)[k, b], links : Vec<Links>[w.cn],
    erased fs : Vec<List<Field>>[w.cn], erased ok : IsTrue(stepAll(w.e, half(w.e), b, w.rooms, links, fs)),
      erased ws : Vec<Ways>[w.cn], erased okw : IsTrue(swaysAll(w.e, half(w.e), b, w.rooms, links, ws)))
        -> Levels(w)[S(k), links]
```

`Levels(w)[k, links]` says: these are the tables after k expansions, and each level below was tested. The
program holds it only as an `erased` field of `Tower`. At run time a tower is its top row of tables, and the
marks and routes are garbage as soon as a room has passed. `addStep` is the only place where the tests of a
level run:

```js
function addStep(w, b, r, done, l, f, y) {
  return whenTrue(stepRoom(w.e, half(w.e), b, r.big, l, f), (ok) => whenTrue(sways(w.e, half(w.e), b, r.big, l, y), (okw) => Some(MkStepped(VCons(l, done.links))), None), None);
}
```

and in the JavaScript `MkAnswer = (steps) => ({ tag: "MkAnswer", steps })`. The loop over the levels counts
with `shift` (Day 9's accumulator), so each level has the right type with no cast. `exactly` changes
`shift(k, Z)` into `k` once, at the end, in the erased fields.

## 12. The proof that took a minute to check

The first complete version checked in 55 s. The proofs weren't hard for the checker. Deciding that
they *terminate* was. `lb` calls `stepLb`, which calls a dozen helpers, which call `lb` on the level below:
one large group of mutually recursive functions with up to twenty-four parameters each. The totality checker
collects how every call relates every parameter to every other and composes all of them with each other.
37 of the 55 seconds went there (`node --cpu-prof`). An earlier grouping didn't finish in two minutes, and printed nothing.

It takes very little to see it. One lemma, six numbers, two calls that shuffle them:

```js
erased function f0(x0 : Nat, x1 : Nat, x2 : Nat, x3 : Nat, x4 : Nat, x5 : Nat) -> IsTrue(true) = switch x0 {
  Z => trivial;
  S(y) => switch x1 { Z => f0(x1, y, x2, x3, x4, x5); S(z) => f0(x1, x2, x3, x4, x5, y); };
}
```

This takes 67 s to check. With five numbers instead of six it takes 1.4 s, and with four 0.6 s. It isn't about
proofs: the same function into `Nat` takes as long once a signature names it, because a type may only name total
functions. Our helpers passed up to twenty-four parameters around.

The cure is the textbook shape of an induction. The helpers don't need to *call* `lb`. They need what it
proves about the level below, and that is a type:

```fable
function Claims(w : Plan, k : Nat, b : Vec<Links>[w.cn]) -> Prop =
  (t : Fin[w.cn], p : Dir, i : Nat, q : Dir, j : Nat, n : Nat)
  -> (wk : Walk(blk(w, k, t), doorPos(w, k, p, i))[doorPos(w, k, q, j), n])
    -> IsTrue(claim(index(t, b), door(w, k, p, i), door(w, k, q, j), n))
```

The helpers take `ih : Claims(w, k, b)`, and only `lb` itself is recursive. The check went from 55 s to 14 s (17 s
now, with the examples of section 13).

**Pitfall: where a hypothesis may be applied.** Day 11 noted that a function parameter can't be applied
inside a proof term. The rule is narrower: it can't be applied in a proof field of a constructor, nor in a
parameter marked `erased` that takes an `IsTrue`. `Cross(…, ih(t2, d, i, …)(…), …)` is refused:

```
totality error: `ih` is applied in an `erased` argument but is not a named definition (it is a parameter or a projected local), so the checker cannot prove it total: it may not terminate, so it cannot appear in an `erased` argument. …
```

A plain parameter of an `erased function` is no such slot: the function is erased as a whole. So `crossed` is `Cross` again, written as a lemma with
the same parameters, and `crossed(…, ih(t2, d, i, …)(…), …)` checks.

**A name for a type** is a `const` (`type Field = …` is ``parse error: expected a declaration``), and with a
parameter it is a function. Both work as explicit type arguments, `gridOk<Square(w.cn)>(…)`:

```fable
const Field : Type = List<List<Four<Option<Mark>>>>;
function Square(c : Nat) -> Type = Labelled<Fin[c], Four<Option<Mark>>>
```

## 13. Pinned at compile time

The theorems say the number is right for `workshop`. Only an example can say that `workshop` is the puzzle's.
The puzzle prints two maps, and the compiler builds both from the example's rooms: the map after one
expansion (its first six rows, `onceExpanded`) and the deployed 25 × 25 map, all of it:

```fable
const deployed : Id<String>[joinWith("/", tileRows(workshop(exPlan, Z, rT), Nil)),
```

`exampleReads` checks that those rooms print as the example's 44 lines, so the format is pinned too.
Swapping `#` and `.` in both the printer and the parser would go unnoticed by a round trip, and fails here.

A pin must also say *no*. `namesDiffer` takes two rooms of one tile and calls both `T`, then one of them
`tt`, and then starts in the room `t`. Each text prints back, and `reads` must refuse all three. Without that pin,
deleting `plainNames` from `reads` checked and gave the right answer on the input.

## 14. Running it

```
fable run 2026/day12/part1.fab 2026/day12/example        # 19472200
fable run 2026/day12/part1.fab 2026/day12/input          # 810884065213664
fable run 2026/day12/part1.fab 2026/day12/example 0      # 40: the puzzle's first map
scripts/run.sh 2026 12                                   # both JavaScript builds, timed
python3 2026/day12/reference/part1.py 2026/day12/input   # the reference
python3 2026/day12/reference/literal.py 2026/day12/input 1   # the real map, 6859 x 6859 tiles
python3 2026/day12/reference/sweep.py 2000               # random schematics against both
```

| Input | plain | `--opt` | digits of the answer |
|---|---|---|---|
| the example, 8 expansions | 0.05 s | 0.05 s | 8 |
| the example, 80 | 0.14 s | | 58 |
| the example, 200 | 0.36 s | | 142 |
| **the input, 8 expansions** | **1.0 s** | **0.90 s** | 15 |
| the input, 16 | 2.1 s | | 27 |
| the input, 40 | 8.2 s | | 63 |
| the input, 80 | 30 s | 30 s | 122 |

The median of three to five runs, one run for 80, on a machine that had other work too. The answers for 16, 40
and 80 expansions of the input, and for 80, 200 and 800 of
the example, are the reference's digit for digit (800 expansions give a number of 561 digits). The input with
800 expansions was stopped after 110 s. The Python reference, which certifies nothing, takes 1.5 s for eight.

**The budget is missed.** We aim at well under a second, and this is about one. The time goes
to distances in `Bin`, linked lists of bits that the test adds and compares for every mark. `Int` would be
faster and can't be reasoned about in the release (Day 7).

**The cost.** Per level and room there is a shortest-path search from 4n border doors over 4n² nodes, so
O(n³) for the solver. The check visits each field once, O(n²) per field, and the routes are no longer than
the fields. The solver uses a plain queue and queues a node again when its distance improves, which costs up to
O(nodes · edges) in a bad case, where Dijkstra's heap wouldn't. On the input it never happened: of 352,221
distances found, none was improved later. (The same counter isn't always zero: 19 of 400 random schematics of
the sweep had a distance improved.) The time grows with the *square* of the number of
expansions: each level adds digits to every distance, and `Bin` adds bit by bit. For eight expansions that is
nothing. For eighty it is all there is.

Our first complete version took 2.2 s. `sumIs`, the triangle inequality instead of comparisons, and the skipped left
door brought it to about one.

The sweep compares both bundles with the reference on random schematics, some with loops, some with
no way through, some with openings off the middle, and with the literal map where that is small enough:
2,000 schematics, 1,619 of them also on the literal map, no difference. All builds agree with `fable run`
([`results.md`](results.md)).

## 15. Try breaking it

| Change | Result | Caught by |
|---|---|---|
| the edge test allows two steps per tile | `cannot unify IsTrue(gsideBy(Some<Mark>(MkMark(b, v, r)), f, y)) with IsTrue(f ? near(b, inc(v), y) : true)` | the checker (`gsideUse`) |
| `sameEntry` always true | `cannot unify IsTrue(sameEntry(false, vq, d, vp)) with IsTrue(binLeq(vq, add(d, vp)))` | the checker (`eitherEntry`) |
| the square test looks at three sides | `cannot unify IsTrue(passAll(l, f)) with IsTrue(allDirs((x : Dir) => markBy(l, f, x, pick<Option<Mark>>(x, f))))` | the checker |
| the triangle test always true | `cannot unify IsTrue(triangle(l.rows)) with IsTrue(allDirs(…))` | the checker |
| every middle door skipped, not only the left one | `cannot unify IsTrue(skipped(h, d, i)) with IsTrue(both(eq(d, Left), natEq(i, h)))` | the checker |
| `addStep` without `stepRoom`, or without `sways` | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(stepRoom<w.cn>(w.e, half(w.e), b, r.big, l, f))` | the checker |
| one level more than asked for | `cannot unify Option<Answer(w, shift(S(k), Z), t)> with Option<Answer(w, shift(k, Z), t)>` | the checker |
| `expand` with the tiles, `build` without `expand` | `cannot unify Vec<Vec<…>[…]>[…] with Vec<Vec<…>[…]>[…]` | the checker (sizes and elements) |
| `#` and `.` swapped in printer and parser | `cannot unify Truth with IsTrue(reads(exPlan, exNames, rT, …))` | the checker (a pin) |
| two rooms with one name, a longer name, or a start that isn't T accepted | `cannot unify Truth with IsTrue(both(printsFrom("T", "t", FZ), …))` | the checker (`namesDiffer`) |
| the solver forgets the step over a border | `no answer: no crossing found, or a check failed` | the run-time test |
| the solver never improves a distance | the right answer on the example, on the input and on `cases/loop` | nothing: harmless there |

The last row is worth a thought. On the input the first distance found was the shortest all
352,221 times, so this bug can't show there. Where it isn't, the certificate would refuse.

## What is *not* proven

- **The specification**: that `Plan`, `workshop`, `Walk`, `Crossing` and `Answer` say what the puzzle says.
  Two printed maps pin `expand` and `deploy`; the rest is short and meant to be read.
- **The printer is the puzzle's format** (`printRooms`, `plainNames`), pinned on the example. Blank lines, and
  spaces at either end of a line, are dropped before the comparison (`textLines`).
- **Completeness.** If a room has a way through off the middle of a side, or if the solver made a mistake,
  the program refuses. No theorem says that it always answers when it should. The sweep tests that.
- **`main`**: the file, the default of eight expansions, the messages. The printed number goes through
  `binInt`, which is proven to be the value of the `Bin` (`binIntOk`); `showInt` is the library's.
- **The compiler** and node.
