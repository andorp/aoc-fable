# 2024 Day 15: Warehouse Woes. A push as a set, and a program that needs no check

**Puzzle.** A robot in a warehouse tries to make a list of moves. A box in its way is pushed, and so is the box behind it, and so on. If
anything would move into a wall, nothing moves. What is the sum of the boxes' GPS coordinates, 100 · row + column, at the end? The larger
example gives **10092**, the smaller one **2028**.

Our input is a 50 × 50 map and 20,000 moves. The Python reference ([`reference/part1.py`](reference/part1.py)) simulates them and gives
**1492518**. 2,387 of the attempts are stuck, 15,094 push nothing, and the longest push moves eight boxes.

**Plan.**

1. Say what one attempt does, as a relation between two scenes: *which places move* is a set, and *what is where afterwards* is a rule per place.
2. Write the program: walk along the boxes, and if floor comes at the end, write the new map.
3. Prove that the walk finds exactly that set, that the new map follows the rules, and that the rules allow no other map.

Today's ideas:

- **No certificate.** Most days test the answer at run time. The only test of a simulation is to run it again, so today every step returns its proof
  instead, and all of it is erased.
- **"Everything that is pushed" as a least set**, so the specification says nothing about lines, loops or the order of the writes.
- **A specification needs a uniqueness theorem.** Without one, "nothing moves" could be allowed too often and no proof would notice.

## 1. What moves

A scene is a map of three kinds of tile and the robot's position. The robot is not a tile, so there is exactly one:

```fable
data Tile { Wall | Crate | Floor }
```

(We wanted `Box` for a box, but `Box` and `box` are built-in names of FableScript, and so is `Map`.)

"If there are any boxes in the way, the robot will also attempt to push those boxes." One push goes from x to the place ahead of it, if a box is there:

```fable
prop Pushes(g : Layout, d : Dir)[x : Pos, y : Pos] {
  Push<x : Pos, y : Pos>(ahead : Id<Option<Pos>>[nbP(x, d), Some(y)], crate : Id<Option<Tile>>[atPos<Tile>(g, y), Some(Crate)]) -> Pushes(g, d)[x, y]
}
```

What takes part in the attempt is the robot's place, and everything pushed from there on. That is a least set closed under a rule,
2025 Day 7's `Reach` ([`lib/reach.fab`](../../lib/reach.fab)):

```fable
function Moving(g : Layout, p : Pos, d : Dir) -> (Pos) -> Prop = (x : Pos) => Reach<Pos>(IsAt(p), PushesTo(g, d))[x]
```

*Least* matters: a box that nobody pushes is not in the set, so it can't move.

## 2. What an attempt does

```fable
data Attempt[s : Scene, d : Dir, t : Scene] {
    Went<g : Layout, p : Pos, d : Dir, h : Layout, q : Pos>(
      clear : (x : Pos, m : Moving(g, p, d)(x)) -> IsTrue(canEnter(aheadOf(g, d, x))),
      robot : Id<Option<Pos>>[nbP(p, d), Some(q)],
      all : Shoved<Tile>(Floor, Moving(g, p, d), d, g, h)) -> Attempt[MkScene(g, p), d, MkScene(h, q)]
  | Halted<g : Layout, p : Pos, d : Dir>(x : Pos, m : Moving(g, p, d)(x), wall : Id<Bool>[canEnter(aheadOf(g, d, x)), false])
      -> Attempt[MkScene(g, p), d, MkScene(g, p)]
}
```

There are two outcomes, and each has to bring its evidence. `Halted` names something that moves and has a wall ahead. `Went` has a function: for
everything that moves, what is ahead can be entered. Off the map counts as a wall. The puzzle's maps are walled in, so it never says.

`Shoved` ([`lib/shove.fab`](../../lib/shove.fab), new) is the map afterwards. It works for any set of places and any type of tile:

```fable
    came : (x : Pos, y : Pos, m : S1(x), e : Leads(d, x, y)) -> Id<Option<A>>[atPos<A>(h, y), atPos<A>(g, x)],
    left : (y : Pos, m : S1(y), none : NoneCame(S1, d, y)) -> Id<Option<A>>[atPos<A>(h, y), Some(floor)],
    kept : (y : Pos, out : (m : S1(y)) -> Absurd, none : NoneCame(S1, d, y)) -> Id<Option<A>>[atPos<A>(h, y), atPos<A>(g, y)])
```

Where something moved to, there is what moved. A place that was left, and that nothing came to, is floor. Everything else is as it was. A fourth field says that
the rows keep their lengths. Think of the usual shortcut for a row of boxes: move the first box to the far end and leave the rest. It gives the same map, but
as a *specification* it would ask the reader to see that. These rules don't.

The moves in order are `Runs` ([`lib/drive.fab`](../../lib/drive.fab), new): a step relation driven by a list of inputs, one step for each.

```fable
function EndsIn(s : Scene, ds : List<Dir>, t : Scene) -> Type = Runs<Scene, Dir>(Attempts)[s, ds, t]
```

## 3. The walk

From the robot, look ahead. Floor ends the walk, a box continues it, a wall stops the attempt. The result has the evidence with it:

```fable
data Found(g : Layout, d : Dir, p : Pos, x : Pos) { Free(ms : List<Pos>, erased chain : Chain(g, d)[x, ms]) | Stopped(erased by : Blocked(g, d, p)) }
```

`Chain(g, d)[x, ms]` says that ms are x and the boxes ahead of it, with floor behind the last one.

**Why does the walk end?** The position is not getting structurally smaller: going down and right, the numbers grow. So the walk has a budget f of steps, and
for the checker f is what decreases. A budget brings a question: what if it runs out? Then a robot could be reported stuck when it isn't. Here that case is
ruled out by a proof. `runsOff(f, g, d, x)` says that within f steps the walk is off the map, and `enoughIs` proves it for the budget we give
(the row number plus one going up, the number of rows plus one going down, …). In the arm with the budget used up, the hypothesis is `IsTrue(false)`:

```fable
    Crate => switch f {
      Z => Stopped(neverHere(g, d, p, off));
```

`runsOff` stops at the first place that is off the map. Our first version asked for a place off the map after *exactly* f steps, and then every step needed
another fact, that x itself is on the map.

**The new map** is two passes over the list: empty all the places, then put what was on each one step on.

```fable
function shoved<A>(floor : A, g : List<List<A>>, d : Dir, ms : List<Pos>) -> List<List<A>> = putAll<A>(g, d, ms, emptied<A>(floor, ms, g))
```

`putAll` reads the *old* map g and writes the new one, so the order doesn't matter.

**Cost.** A map is a list of lists, so a look-up or a write walks to its row and column, at most 100 steps here. A move that pushes k boxes takes
O(k · (rows + columns)). For 20,000 moves with few boxes each that is a few million steps, and both bundles take 0.1 s.
An array would make the look-ups O(1), but a type can't talk about its contents.

## 4. The walk found exactly what moves

`Moving` is the least set, `ms` is a list. Three inductions on `Chain` connect them:

- `chainMoves`, *nothing made up*: everything on the list is pushed by the robot, one push after the other;
- `chainClosed`, *nothing missing*: what a listed place pushes is on the list. The least set is then inside it (`reachIn`);
- `chainClear`, *no wall*: what is ahead of a listed place can be entered.

`listed` puts the first two together, and `shovedOk` (in the library) turns "ms lists exactly the set" into `Shoved`.

One step of that proof is a fact about grids: two places that lead to the same place are the same place (`fromOne`). Without it, two boxes could land on one tile.

## 5. Only one end

A proof that the program follows the rules is worth as much as the rules. Suppose `Halted` didn't ask for a wall. "Nothing moves" would always be allowed, and
a program that never moves would be proven correct. So we prove that there is one outcome:

```fable
erased function oneAttempt(s : Scene, d : Dir, a : Scene, b : Scene, u : Attempt[s, d, a], v : Attempt[s, d, b]) -> Id<Scene>[a, b] = switch u {
```

`Went` against `Halted` is a contradiction, since one says that x can go on and the other that it can't. `Went` against `Went` is `oneShoved`: two maps with the same rows that agree at every
place are equal (`gridExt`). It has to know, for each place, whether something came there, and a `Prop` can't be tested. The list from the walk can, so
the proof calls the program: `look(…)` appears inside `oneAttempt`.

`runsOne` carries it over the list of moves, and the theorem about the output follows:

```fable
erased function printed(text : List<String>, a : Answer(text), t : Scene, spec : EndsIn(a.read.doc.start, allMoves(a.read.doc), t)) -> Id<String>[shown(text, a), showInt(total(t))] =
```

Whatever scene the specification allows at the end, its sum is what gets printed.

## 6. The loop

```fable
  Cons(d, rest) => switch attempt(s, d, on) { MkTried(t, ok, on2) => obey(start, Cons(d, back), rest, t, Heard(sofar, ok), on2); };
```

`Runs` is built from the front, but a loop learns its steps in order and can only add at the end. So it carries `Obeyed`, the same run built from the other
end, and its result is about `reverseOnto(back, ds)`: the moves done, newest first, turned round in front of those to come. Moving d from one list to the other
doesn't change that list, by computation, so nothing has to be cast. The erased arguments are gone from the JavaScript, and what is left is a `while` loop over the moves
([`js/part1.opt.js`](js/part1.opt.js)).

`on` is an invariant: the robot stands on floor. It is tested once, when the input is read, and each attempt proves it for the next scene: what was on the robot's old place, floor,
moved with it.

## 7. Reading

As since 2026 Day 11, the parser is not trusted. A sheet is written back and compared with the input's lines. The drawing puts `@` at the robot's position,
so a second `@`, an unknown tile or an unknown move prints differently and is refused. A map with no `@` does print back, with the robot off the map. That is what the floor test is for.

## Running it

```
fable run 2024/day15/part1.fab 2024/day15/example    # 10092
fable run 2024/day15/part1.fab 2024/day15/input
scripts/run.sh 2024 15 1
python3 2024/day15/reference/sweep.py                # random warehouses, both bundles against Python
```

Both bundles take 0.1 s on the input, node's own start included, 0.2 s with the moves three times and 0.5 to 0.6 s ten times over. A 200 × 200 map of 40% boxes with 20,000 moves takes 0.4 s. `fable check` takes about 20 s,
of which the pins are six. [`results.md`](results.md) has every case.

## Try breaking it

Each of these is a type error (we removed the pins first, since a failing pin hides other errors):

- **Stop at the first box**, and push the robot onto it: `cannot unify Id<Option<Tile>>[atPos<Tile>(g, y), a] with Id<Option<Tile>>[atPos<Tile>(g, y), Some<Tile>(Floor)]`.
- **Treat a wall as floor in the walk**: the same message, at the wall's arm.
- **Move the boxes and not the robot**: `cannot unify Id<Option<Pos>>[nbP(p, d), o] with Id<Option<Pos>>[nbP(p, d), Some<Pos>(p)]`.
- **Do the moves in reverse**: `cannot unify End(read.doc.start, reverseOnto<Dir>(…)) with End(read.doc.start, allMoves(read.doc))`.
- **One step less in the budget going down**: `cannot unify IsTrue(runsOff(S(lengthNat<List<Tile>>(g)), g, Down, MkPos(r, c))) with IsTrue(runsOff(enough(g, MkPos(r, c), Down), …))`.
- **Skip the floor test**: `cannot unify Truth with Stands(read.doc.start)`.
- **Drop the wall from `Halted`**, or the clear way from `Went`: the program still has its proof (without the uniqueness section, both files check), and `oneAttempt` is refused, with
  `cannot unify Id<Bool>[false, false] with Id<Bool>[canEnter(aheadOf(g, d, x)), false]` for the first. This is what section 5 is for.
- **Don't empty the old places** (in `lib/shove.fab`, with the proofs changed to match as far as they go): the boxes still arrive (`came`), and `left` is refused, since a place that was left isn't floor:
  `cannot unify Id<Option<A>>[atPos<A>(emptied<A>(floor, ms, g), y), Some<A>(floor)] with Id<Option<A>>[atPos<A>(g, y), Some<A>(floor)]`.

**Caught only by a pin.** Three mistakes made in the specification and the program alike pass every proof: rows and columns exchanged in `gps`, `^` read and written as down, and only the first line of moves used.
The puzzle's own numbers and pictures refuse them:

```fable
const gpsExample : Id<Int>[total(sceneOf(Cons("#######", Cons("#...O..", Cons("#@.....", Nil))))), 104] = Refl;
```

The sixteen pictures of the smaller example are pinned as fifteen attempts (`move1` … `move15`), and they give a theorem with them: *any* scene the
specification allows at the end of that example has the sum 2028 (`smallAnswer`). Running all fifteen moves in one pin didn't work: six moves
add a few seconds to the check, seven about 25, and fifteen were still running when we stopped them after 170 s. (We haven't isolated the cause. The seventh move is also the first that pushes four boxes, but from a written map that move alone is cheap.) One pin per move, from a written map to a written map, takes about six seconds for all of them.

## What is *not* proven

- **The specification**: sections 1 and 2 of [`part1.fab`](part1.fab), `Shoved` and `Runs` in the library, and what they share with the program (`gps`, `canEnter`, the directions). The pins are evidence for them.
- **That the edge of the map is a wall.** This is our choice, for maps the puzzle doesn't have ([`cases/open-edge`](cases/open-edge)).
- **The grammar**, `write`. A blank line at the end of a map could be an empty row or an empty line of moves. Neither changes the sum.
- **How long a row of boxes may be.** The walk is a plain recursion, one box deep per call: 1,500 boxes in a row work, 2,000 overflow node's stack.
- **The compiler**, and `showInt`.

# Part 2

**Puzzle.** Everything but the robot is twice as wide. A box is `[]`, two places, and the moves are the same. A box pushed up or down can stand under two others and
push both. The GPS coordinate of a box is that of its left half. The larger example gives **9021**.

Our input gives **1512860** ([`reference/part2.py`](reference/part2.py)). 1,803 of the 20,000 attempts are stuck, and the largest push moves ten boxes. 63 attempts
push two boxes of the same row at once.

**What didn't carry over.** Part 1's walk goes along a line, and its proof is an induction along that line. Now a push is a tree, whose branches can meet again.
What did carry over is the specification: it said "the least set closed under one push" and never "line". So today's new idea is small in the types and large in the
program: **a search proven to find exactly a least set**, with nothing to test at run time.

## 8. The wide map is part of the specification

```fable
function widenRow(row : List<Tile>) -> List<Wide> = switch row { Nil => Nil; Cons(x, rest) => Cons(leftOf(x), Cons(rightOf(x), widenRow(rest))); }
```

The input is read as in part 1, with the same `Sheet` and the same printer, and `widen` makes the room from it. The answer's type names it, so running on any
other map is a type error:

```fable
  MkAnswer(read : Doc<Sheet>(write, text), last : Room, erased ok : EndsIn(widen(read.doc.start), allMoves(read.doc), last))
```

The tiles are `Brick`, `Bare`, `BoxL` and `BoxR`. A box could also be one thing with one position (the Python reference does that). We kept places, because then `Shoved` from
part 1 applies as it is: a set of places moves one step.

## 9. One more way to push

```fable
prop Pushes(g : Hall, d : Dir)[x : Pos, y : Pos] {
    Push<x : Pos, y : Pos>(ahead : Id<Option<Pos>>[nbP(x, d), Some(y)], half : IsTrue(isHalf(atPos<Wide>(g, y)))) -> Pushes(g, d)[x, y]
  | WithRight<x : Pos, y : Pos>(beside : Id<Option<Pos>>[nbP(x, Right), Some(y)], l : IsTrue(isL(atPos<Wide>(g, x))), r : IsTrue(isR(atPos<Wide>(g, y)))) -> Pushes(g, d)[x, y]
  | WithLeft<x : Pos, y : Pos>(beside : Id<Option<Pos>>[nbP(x, Left), Some(y)], r : IsTrue(isR(atPos<Wide>(g, x))), l : IsTrue(isL(atPos<Wide>(g, y)))) -> Pushes(g, d)[x, y]
}
```

`Push` is part 1's rule. The other two say that a box stays in one piece: a half that moves takes its other half with it. That is all. "Two boxes at once"
needs no rule of its own: each half has something ahead of it, and the least set takes both. The rule asks for *both* halves, so it means something on every
map, and no proof has to show that halves always come in pairs.

`Attempt` is part 1's, word for word, over the new tiles. We copied those lines, the loop and the uniqueness proof (`oneAttempt`). A module generic in the tiles and in `Pushes` would hold them once; we didn't write it.

## 10. A search that is proven

`lib/explore.fab` ([source](../../lib/explore.fab)) is new. It is a plain worklist: take a thing from `todo`; if it is in `done`, drop it; else put it in `done` and what it leads to in `todo`.

```fable
data Explored<A>(start : (A) -> Prop, step : (A, A) -> Prop) {
  MkExplored(ms : List<A>, erased into : (x : A, r : Reach<A>(start, step)[x]) -> Elem<A>[x, ms], erased outOf : (x : A, e : Elem<A>[x, ms]) -> Reach<A>(start, step)[x])
}
```

The result has both halves of "exactly": all that can be reached is on the list, and all that is on the list can be reached. On earlier days such marks were tested after an untrusted
search (2025 Day 7). Here the loop carries an invariant, `Seen`, as an erased argument:

- what starts, and what a done thing leads to, is in `todo` or in `done`;
- everything in either list can be reached;
- `done` has no repetition.

When `todo` is empty, the first line says that `done` is closed, and `reachIn` does the rest.

**Why does it stop?** The list `todo` grows and shrinks, so nothing gets structurally smaller. The search has fuel, one unit for each *new* thing. Part 1 proved that its budget of steps
suffices by walking off the map. That works for a line. For a search the argument is a count: the things in `done` are all different and all on the map, so there can't be more of them than
the map has places. That is the pigeonhole principle, `fits` in [`lib/howmany.fab`](../../lib/howmany.fab):

```fable
    Fails(no) => switch fuel {
      Z => MkExplored(done, (z, r) => switch tooMany<A>(start, step, all, n, within, size, x, rest, done, (e) => notIn<A>(same, eqv, x, done, no, e), inv) { }, (z, e) => inv.madeD(z, e));
```

In the arm without fuel, `tooMany` proves a contradiction. The caller gives the number and, in types only, a list `all` that holds everything there is.

**What the day adds** is a function that lists what a place pushes, and the proof that it says what `Pushes` says (`nextIn`, `nextOut`):

```fable
function pushedBy(g : Hall, d : Dir, x : Pos, here : Option<Wide>) -> List<Pos> = appendList(onlyIf(isHalf, g, nbP(x, d)), otherHalf(g, x, here))
```

The fuel is the number of places plus one for the robot. It is counted once. No attempt changes the lengths of the rows (`rows`, a field of `Shoved`), so the count stays right, and the loop carries that as one more
erased equation (`Fits`).

With the list, one test decides the attempt. `checkAll` gives either a proof that every place can go on, or one that can't, and these are the two constructors of `Attempt`:

```fable
  OneFails(x, e, no) => MkTried(MkRoom(g, p), Halted(x, outOf(x, e), no), on, Refl);
  AllPass(pass) => advance(g, p, d, on, ms, l, (x, m) => pass(x, into(x, m)), nbP(p, d), Refl);
```

**Uniqueness** is shorter than in part 1. `oneAttempt` calls the search in its proof, as part 1 called the walk, and `oneShoved` applies unchanged.

**Cost.** Looking things up in the list `done` makes a push of m places cost about m² comparisons, and a comparison of two positions in a long row walks along their unary numbers. With at most 23 places
a push that is nothing: 0.14 s for the input, in both bundles, 0.3 s with the moves three times and 0.7 s ten times over. A 200 × 200 map with 20,000 moves takes 1 s. The
bad case is one long row: five moves against 500 boxes take 7 s, against 700 boxes 17 s. A search tree for `done` would mend that. A puzzle of this size doesn't ask for it.

## Running part 2

```
fable run 2024/day15/part2.fab 2024/day15/example    # 9021
fable run 2024/day15/part2.fab 2024/day15/input
scripts/run.sh 2024 15 2
python3 2024/day15/reference/sweep2.py               # random warehouses, and a second simulation in Python
```

The sweep compares the bundles with two Python programs. One keeps a set of boxes, the other moves characters in the drawing by recursion. Our first generator hardly ever made a tree
(one or two pushes in 200 files), so it tested part 1 once more. With wider rooms and moves in runs there are about 30 such pushes in 300 files, and hundreds of vertical pushes that are stuck
after part of the push had been found free. No run differed.

## Try breaking part 2

Type errors (again with the pins removed):

- **Forget the other half** of a box pushed at its left half: `cannot unify Elem<Pos>[y, onlyIf(isR, g, nbP(x, Right))] with Elem<Pos>[y, otherHalf(g, x, Some<Wide>(BoxL))]`.
- **Forget what is ahead**: `cannot unify Elem<Pos>[y, appendList<Pos>(onlyIf(isHalf, g, nbP(x, d)), …)] with Elem<Pos>[y, nexts(g, d)(x)]`.
- **Test only the robot** for a wall: `cannot unify Checked<Pos>(canGo(g, d), Cons<Pos>(p, Nil<Pos>)) with Checked<Pos>(canGo(g, d), ms)`.
- **Move only the robot**: `cannot unify Shoved<Wide>(…, shoved<Wide>(Bare, g, d, ms)) with Shoved<Wide>(…, shoved<Wide>(Bare, g, d, Cons<Pos>(p, Nil<Pos>)))`.
- **One unit of fuel less**: `cannot unify IsTrue(natLeq(lengthNat<Pos>(places(g)), n)) with IsTrue(natLeq(lengthNat<Pos>(Cons<Pos>(p, places(g))), n))`.
- **Start the robot at column c** instead of 2c (with a floor test of its own, so that only the answer can object): `cannot unify End(MkRoom(…, robotOf(read.doc.start)), allMoves(read.doc)) with End(widen(read.doc.start), allMoves(read.doc))`.

**Caught only by a pin.** Three mistakes made in the specification and the program alike pass every proof:

- the other half looked for on the wrong side, which tears boxes apart and glues neighbours together: 8805 for the example, 1510964 for the input;
- the right half counted: 9042 and 1513447;
- the robot on the right one of its two places, with the floor proof changed to match: 10816 and 1513300.

The first is refused at the sixth move of the puzzle's smaller example, the first that pushes a tree, the second by the box at 105, and the third by the
puzzle's widened map. The twelve pictures are pinned as eleven attempts:

```fable
erased function move6(f : Fits(at5, size)) -> Attempt[at5, Up, at6] = attempt(at5, Up, size, trivial, f).ok
```

This checks only if the room that `attempt` computes *is* the next picture. Part 1 compared the rooms first (`move1` …) and then built the `Attempt` with a cast (`goes`). Here that cast cost
about four seconds for each attempt (we think that the checker computes it again to compare). The form of the pin matters too.
For one attempt that pushes nothing, `const m : Id<Room>[attempt(…, Refl).t, at8] = Refl;` added 6 to 8 s to the check. The same equation as an `erased function` without parameters added 1 to 2 s, and with
the proof f as a parameter less than one. We haven't isolated the cause.

As in part 1 the pictures give a theorem, `smallAnswer`: whatever room the specification allows at the end of that example, its sum is 618. (The puzzle gives no number for it. 618 is the sum over its last picture.)

## What is *not* proven in part 2

- **The specification**: sections 1 and 2 of [`part2.fab`](part2.fab), with `widen`, and `Shoved` and `Runs` in the library. The pins are evidence for them.
- What part 1 lists: the edge of the map as a wall, the grammar, the compiler, `showInt`.
- **How long a push may be.** The search is a loop, but writing the new map recurses once for each place that moves. A column of 2,000 boxes in one push works; we didn't look for the limit, since the time grows first.
