# 2024 Day 18: RAM Run. Labels bound every walk from below, and one path is enough of a witness

**Puzzle.** Bytes fall one after the other onto a square memory space, each at a given `X,Y`. A place that was hit can't be entered. After the first 1024 bytes, what is the fewest number of steps from the top left
corner to the bottom right one? The example is smaller, with coordinates 0 to 6 and 12 bytes, and gives **22**.

Our input has 3,450 bytes for a space of 71 × 71. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **324**.

**Plan.**

1. Say which places are safe, with no grid: inside the space, and not among the fallen bytes.
2. "The fewest" is a number of steps that some walk has and that no walk is below.
3. Let the bytes fall into a grid, as the puzzle says, and prove that the grid is right at every place.
4. Search breadth first, and don't trust the search. Test its labels and its path, and prove that the length of the path is then the answer.

Today's ideas:

- **Two hints with separate jobs.** [Day 16](../day16/README.md) proved a whole table of distances. Here the labels only have to bound from below, and a path does the rest. The test is smaller.
- **A specification by places, a program on a grid**, joined by one equation per place.
- **An answer that can't see a mistake.** Exchange X and Y, and every answer stays the same.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure), §24 (what a type may name). Written for the released fable 0.48.1.

## 1. The bytes

```fable
data Byte { MkByte(x : Num, y : Num) }
function byteText(b : Byte) -> String = strcat(numText(b.x), strcat(",", numText(b.y)))
```

The lines are read by printing them back ([2026 Day 11](../../2026/day11/README.md)), so `-1,2`, `5, 4`, `5,4,1` and a blank line are refused with no code for any of them.
`5,04` is accepted and means 4: a `Num` keeps its digits, leading zeros included, so it prints back as it was ([`cases/leading-zero`](cases/leading-zero)).

`Pos` in our library is a row and a column. The puzzle gives X, the distance from the left, first:

```fable
function placeOf(b : Byte) -> Pos = MkPos(numValue(b.y), numValue(b.x))
function fallen(count : Num, bytes : List<Byte>) -> List<Pos> = map(placeOf, takeNat(numValue(count), bytes))
```

`Setup` holds what the puzzle promises: every byte falls into the space, and there are as many as we ask for. Both tests compare numbers in binary (`binLeq`), before anything counts them out. `numValue` is a unary
number, and `99999999999999999999,0` would never finish ([`cases/huge`](cases/huge) is refused at once).

## 2. The specification

```fable
function inSpace(top : Nat, p : Pos) -> Bool = switch p { MkPos(r, c) => both(natLeq(c, top), natLeq(r, top)); }
function safe(top : Nat, hit : List<Pos>) -> (Pos) -> Bool = (p : Pos) => both(inSpace(top, p), not(posIn(p, hit)))
```

A walk is a sequence of steps to neighbours, all of them on safe places. That has nothing to do with bytes, so it is in a new module, [`lib/walk.fab`](../../lib/walk.fab), for any test `free` of places:

```fable
prop Stride(free : (Pos) -> Bool)[p : Pos, q : Pos, k : Nat] {
  Toward<p : Pos, d : Dir, q : Pos>(next : Id<Option<Pos>>[nbP(p, d), Some(q)], ok : IsTrue(free(q))) -> Stride(free)[p, q, S(Z)]
}
```

It is Day 16's `Costs` (`lib/shortest.fab`) with a cost of 1 for every step. `Walks(free, from, to)` is a property of numbers: "n steps lead from `from` to `to`". The answer is the least number that has it, or
the proof that none has:

```fable
data Trip(free : (Pos) -> Bool, from : Pos, to : Pos) {
    Fewest(n : Bin, erased ok : Least(Walks(free, from, to), toNat(n)))
  | NoWalk(erased none : (n : Nat, w : Walks(free, from, to)(n)) -> Absurd)
  | Unproven(why : String)
}
```

`Unproven` is for a hint that fails its test. `printed` proves that the text on the screen is *the* least number, whichever proof we found (`oneLeast`).

The puzzle doesn't say what happens if a byte hits the corner where we stand. We decided that a walk has to begin on a safe place, so the answer is then `no way` ([`cases/on-the-start`](cases/on-the-start)).

## 3. The bytes fall

The specification asks `posIn(p, hit)`, a walk over 1,024 bytes for each question. A search asks about 5,000 places and their neighbours, so it wants a grid:

```fable
function memory(top : Nat, hit : List<Pos>) -> List<List<Cell>> = markAll<Cell>(blank<Cell>(S(top), S(top), Safe), hit, Corrupted)
```

`blank` and `markAll` are new too, in [`lib/marked.fab`](../../lib/marked.fab), and each says what is at every place afterwards. After the marks, there is a mark at the places of the list, and elsewhere what was there before:

```fable
erased function markAllIs<A>(g : List<List<A>>, ps : List<Pos>, v : A, q : Pos)
    -> Id<Option<A>>[atPos<A>(markAll<A>(g, ps, v), q), posIn(q, ps) ? refill<A>(atPos<A>(g, q), v) : atPos<A>(g, q)] = switch ps {
```

It is an induction on the list, one `atSetIs` ([Day 6 part 2](../day06/README.md)) per byte. With a case split on two `Bool`s, the day gets the one fact that the search's certificate needs:

```fable
erased function memoryIs(top : Nat, hit : List<Pos>, p : Pos) -> Id<Bool>[holdsAt<Cell>(isSafe, atPos<Cell>(memory(top, hit), p)), safe(top, hit)(p)] = switch p {
```

Nothing is tested at run time here. The grid is right by a theorem. From then on, the program only looks at the grid, and the theorems only speak of `safe`.

**Cost.** One byte copies the rows above it and the cells to its left, so all of them take O(bytes · side), at most 145,000 list cells for our input.

## 4. The algorithm: breadth-first search

**The naive way** is to follow every walk. Their number grows exponentially with the open space.

**The idea.** Go outwards in rings. All places one step away come first, then all places two steps away, and so on. Every step costs the same, so a place is met first by a shortest way, and is never looked at again. That is O(places).

Day 16 needed Dijkstra's algorithm and a heap, since a turn cost 1000 and a step 1. With equal costs a plain queue is already in the right order:

```fable
    const at = arrayGetOr(queue, i, -1)!;
    if (at < 0) { break; }
    i = i + 1;
```

The queue is an `Array` that only grows, and `i` is its front. Reading past the end gives the default, −1, and ends the loop. For each place we also store the direction we came by. Going back from the exit along these gives one shortest path.

Pitfalls:

- **Test the column before stepping sideways.** The place number is `r * w + c`, so without `c < w - 1` the last place of a row would be next to the first of the next one.
- **Mark a place when it enters the queue, not when it leaves it.** Otherwise it can be queued several times.

## 5. The certificate

The search returns two hints:

```fable
data Hint { MkHint(labels : List<List<Option<Bin>>>, path : List<Dir>) }
```

**The labels bound every walk from below.** The start has the label 0, and from a place with label b, each open neighbour has a label of at most b + 1:

```fable
function stepsTo<A>(open : (A) -> Bool, y : Option<Labelled<A, Option<Bin>>>, b1 : Bin) -> Bool = holdsAt<A>(open, itemOf<A, Option<Bin>>(y)) ? atMost(labelIn<A>(y), b1) : true
```

Walk along any walk: the label grows by at most one with each step. So after n steps the label is at most n (`walkLow`, an induction with `costsIn` from `lib/shortest.fab`). `atMost` fails if there is no label, so a
place without one can't be reached at all. If the exit has none, that is a proof of `NoWalk`.

**The path is the witness.** `pathOk` follows the directions from the start, asks that every place is open, and that the last one is the exit. Each direction is one step of the specification, so there is a walk with exactly that
many steps (`walkReal`).

**Together.** If the path is no longer than the exit's label, then no walk is shorter than the path:

```fable
function notUnder(n : Bin, o : Option<Bin>) -> Bool = switch o { None => false; Some(b) => binLeq(n, b); }
```

**Why is this less than on Day 16?** There, every label also needed a reason, a neighbour from which its score is reached, and a proof that the reasons don't go in a circle. That makes every label a true distance. We only
want the distance of one place. A label that is too low elsewhere is harmless, since it only bounds less, and the path shows that the exit's label isn't too low. If the whole table matters, as in Day 16 part 2, use the
other test.

**Cost.** One walk over the grid with four comparisons per place, O(places), and one look-up in the grid's lists per step of the path, O(path · side). Times for both bundles in node:

| memory space | bytes | answer | time | memory |
|---|---|---|---|---|
| our input, 71 × 71 | 1,024 | 324 | 0.1 s | 82 MB |
| our input listed ten times, all bytes | 34,500 | no way | 0.8 s | 314 MB |
| an empty room, 401 × 401 | 0 | 800 | 0.8 s | 365 MB |
| 35% hit, 301 × 301 | 34,879 | no way | 1.9 s | 688 MB |
| a serpentine, 201 × 201 | 20,000 | 20,400 | 1.1 s | 403 MB |
| a serpentine, 401 × 401 | 80,000 | 80,800 | 7 to 9 s | 3.0 GB |

The last one is the limit of this design. In a profile, 44% of its time is the garbage collector and 14% is `markAll`, which copies up to 800 list cells for each of 80,000 bytes. For such sizes, build the grid in an `Array` as a hint, and test it.
The spaces come from [`reference/gen.py`](reference/gen.py).

## 6. Compile-time examples

The proof connects the program to the specification. Whether the specification is the puzzle is a question for examples, and this puzzle has a trap. Exchange X and Y in `placeOf`: the space is mirrored along the diagonal, both
corners stay where they are, and every walk is mirrored too. The answers are the same for *every* input. Without the examples that version checks, and prints 324.

The puzzle's drawing isn't symmetric, so it can tell:

```fable
function drawn(g : List<List<Cell>>) -> List<String> = map((row : List<Cell>) => joinWith("", map((x : Cell) => switch x { Safe => "."; Corrupted => "#"; }, row)), g)
const exampleDrawn : Id<List<String>>[drawn(memory(six, fallen(twelve, exampleBytes))),
  Cons("...#...", Cons("..#..#.", Cons("....#..", Cons("...#..#", Cons("..#..#.", Cons(".#..#..", Cons("#.#....", Nil)))))))] = Refl;
```

The list in the file has 13 bytes, one more than fall, so the drawing also pins "the first 12".

The puzzle's own path of 22 steps is checked against `safe` itself (`exampleWalks`). At last, the tests run on the whole example with the distances written out, and the answer has to be 22 (`exampleTests`). That one costs 8 of the 23 seconds of
`fable check`; the others cost nothing we could measure.

## Running it

```
fable run 2024/day18/part1.fab -- 2024/day18/example 6 12     # 22
fable run 2024/day18/part1.fab 2024/day18/input
scripts/run.sh 2024 18 1
python3 2024/day18/reference/part1.py 2024/day18/example 6 12
python3 2024/day18/reference/sweep.py                         # random spaces, against the Python reference
```

After the input come the largest coordinate (70 if left out) and the number of bytes (1024).

The reference has no queue. It repeats improvements over the whole space until none is left, so it shares no order of search with the program. In a sweep of 1,000 spaces (`sweep.py 1000 3`), half of them mazes, 824 had a way, 280 of these with a detour,
and 176 had none. No run differed, and nothing was refused. All cases are in [`results.md`](results.md).

## Try breaking it

Weaken a test, and the first error is usually where a lemma writes the test out. Change that too, and the step that needs the test fails:

- **Don't test the neighbour's label** (`true` in `stepsTo`): `lowGo`, `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(atMost(label<A>(g, h, q), inc(b)))`.
- **Allow two more per step**: also `lowGo`, `cannot unify IsTrue(atMost(…, inc(inc(b)))) with IsTrue(atMost(…, inc(b)))`.
- **Let the path go through walls** (no `f(q)` in `pathOk`): `followedBy`, which has to build a `Toward`:
  `cannot unify IsTrue(pathOk(f, q, rest, to)) with IsTrue(both(f(q), pathOk(f, q, rest, to)))`.
- **Accept any label at the start**: `noughtUnder`, `cannot unify IsTrue(isNought(o)) with IsTrue(isZero(b))`.
- **Accept a path longer than the exit's label**: `overLabel`, `cannot unify IsTrue(notUnder(n, o)) with IsTrue(binLeq(n, b))`.
- **Leave the space out of `safe`**: `cellIs`, whose last case is then `Id<Bool>[false, true]`.
- **Print one more**: `printed`.

Break the search, and the program refuses. With labels that grow by two per step it says `refused: a label is too high`.

One change is harmless: `None => true` in `notUnder` still checks. An exit without a label is `NoWalk` before that test runs. The proof agrees for a reason of its own. In that arm another hypothesis is already empty (no walk reaches a
place without a label), and the checker excuses a missing arm if any hypothesis in scope is empty (Handbook §5).

Some mistakes sit in the specification, and the program follows them faithfully. Without the examples, all of these check:

| mistake | prints for our input | refused by |
|---|---|---|
| X and Y exchanged | 324 | `exampleDrawn` |
| every byte falls, not the first 1024 | no way | `exampleDrawn` |
| the start one place to the right | 323 | `exampleWalks` |

## What is *not* proven

- **The specification**: `placeOf`, `fallen`, `safe`, the two corners, and in the library `Stride`, `Begins` and `Least`. The examples pin them, on one small space.
- **The constants** 70 and 1024, which are only the defaults of two arguments.
- **How a line is written** (`byteText`). The parser itself isn't trusted.
- **That the program always answers.** Nothing proves that the search's hints pass the tests; the sweep never saw a refusal.
- **The refusals** of bad arguments or a missing file, and the words `no way`. That there is no way is proven.
- **The compiler**, and `showInt`.
