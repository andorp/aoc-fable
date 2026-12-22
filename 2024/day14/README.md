# 2024 Day 14: Restroom Redoubt. A walk around the edge, and a division that knows where it ends

**Puzzle.** 500 robots move in straight lines in a space 101 tiles wide and 103 tall. A robot that runs into an edge comes back in on the other side. Where are they
after 100 seconds? Count the robots in each quadrant, leaving out those exactly in the middle, and multiply the four counts. The example (11 × 7 tiles) has
1, 3, 4 and 1 robots in its quadrants: **12**.

For our input the Python reference ([`reference/part1.py`](reference/part1.py)), which walks every robot tile by tile, gives **217132650**.

**Plan.**

1. Say what a second is as the puzzle does: the robot walks, one tile at a time, and teleports at the edge. No remainder in sight.
2. Jump to the last second with one division per axis, and test the result.
3. Prove that a passed test names the tile on which the walk ends.

Today's ideas:

- **A specification without `%`.** "Position plus speed times time, modulo the width" is already a solution. The puzzle talks about edges and teleports, and so does the type.
- **Going back is going forward, undone.** Negative speeds need no second theory of remainders: n steps down undo n steps up.
- **Mistakes that every proof agrees with.** If specification and program share a wrong idea, it all checks. We show three such mistakes, and the pins that catch them.

## 1. One tile, one second, all the seconds

One step on an axis, from [`lib/wrap.fab`](../../lib/wrap.fab) (new today):

```fable
function wrapUp(size : Nat, x : Nat) -> Nat = natEq(S(x), size) ? Z : S(x)
```

"When a robot would run into an edge ..., they instead teleport to the other side." `wrapDown` goes the other way, from 0 to the last tile. A second is as many
steps as the speed says:

```fable
function moved(size : Nat, v : Speed, x : Nat) -> Nat = switch v {
  Onward(n) => iter<Nat>(numValue(n), (z : Nat) => wrapUp(size, z), x);
  Back(n) => iter<Nat>(numValue(n), (z : Nat) => wrapDown(size, z), x);
}
```

A speed is a direction and a natural number, so the position never leaves `Nat` and no sign has to be thought about later. `iter(n, f, x)`
([`lib/iter.fab`](../../lib/iter.fab), from [2025 Day 1](../../2025/day01/README.md)) is f applied n times. `second` moves both axes, and `after` is `second`, repeated:

```fable
function after(s : Space, secs : Num, r : Robot) -> Tile = switch s { MkSpace(w, h) => switch r { MkRobot(x, y, vx, vy) =>
  iter<Tile>(numValue(secs), (t : Tile) => second(numValue(w), numValue(h), vx, vy, t), MkTile(numValue(x), numValue(y))); }; }
```

The size of the space and the seconds are parameters. The example needs that anyway, since its space is smaller.

**The middle.** A robot at x has x tiles before it. If there are as many after it, the size is x + 1 + x, so the side is a comparison of 2x + 1 with the size:

```fable
function side(size : Nat, x : Nat) -> Side = sideBy(natLt(S(dbl(x)), size), natEq(S(dbl(x)), size))
```

No half of the size appears, so there is no rounding to get wrong, and an even size simply has no middle.

The safety factor is then what the puzzle says: the quadrant of every robot, four counts, a product. The answer is a number with the proof that it is that one:

```fable
data Answer(s : Space, secs : Num, rs : List<Robot>) { MkAnswer(factor : Bin, erased ok : Id<Nat>[toNat(factor), safety(s, secs, rs)]) }
```

## 2. The jump

**The naive way** is the specification itself: 500 robots · 100 seconds · about 50 tiles · 2 axes, 5 million steps. For this input that is no problem (0.2 s in Python). Its
cost grows with the seconds, though, and a division's doesn't.

n tiles onward from x end at the remainder of x + n. Stated with sums:

```fable
erased function upLands(size : Nat, n : Nat, x : Nat, q : Nat, r : Nat, e : Id<Nat>[natAdd(x, n), natAdd(natMul(q, size), r)],
    lx : Id<Bool>[natLeq(S(x), size), true], lr : Id<Bool>[natLeq(S(r), size), true]) -> Id<Nat>[iter<Nat>(n, (z : Nat) => wrapUp(size, z), x), r] = switch n {
```

The proof is an induction on n that takes the first step. Inside the space, one tile moves from n to x and the sum stays the same. At the edge, x + 1 is the size and the
robot goes to 0: a whole round leaves the sum, and q goes down by one. When no steps are left, x and r are both remainders of the same number, so they are equal (`remUnique`,
from [Day 7](../day07/README.md)).

**Going back.** x − n modulo the size is where most programs get this puzzle wrong, because `%` of a negative number is negative in JavaScript (and in FableScript).
In naturals the difference doesn't even exist. So we ask the question the other way round: the robot ends at r if n steps *onward* from r lead to x.

```fable
erased function downLands(size : Nat, n : Nat, x : Nat, q : Nat, r : Nat, e : Id<Nat>[natAdd(r, n), natAdd(natMul(q, size), x)],
    lx : Id<Bool>[natLeq(S(x), size), true], lr : Id<Bool>[natLeq(S(r), size), true]) -> Id<Nat>[iter<Nat>(n, (z : Nat) => wrapDown(size, z), x), r] =
  trans(cong((y : Nat) => iter<Nat>(n, (z : Nat) => wrapDown(size, z), y), sym(upLands(size, n, r, q, x, e, lr, lx))), undo(size, n, r))
```

That is the whole proof: `upLands` with x and r exchanged, and `undo`, n steps down after n steps up change nothing. One step down undoing one step up is `downUp`, two cases.

**The test.** The program proposes q and r with plain `Int` arithmetic (`hintUp`, `hintDown`) and tests the equation in binary:

```fable
function landsUp(size : Bin, n : Bin, x : Bin, q : Bin, r : Bin) -> Bool = both(binLt(r, size), sumIs(add(x, n), mul(q, size), r))
```

The division itself is never trusted, and the test costs a few operations on short binary numbers.

**Seconds times speed.** The specification repeats a second of k steps n times, the test is about n · k steps. `iterMul` says that these are the same, and `rounds` applies
it. It also changes from the binary values to the numbers written in the input. `apartAxes` says that a walk on both axes is a walk on each.

## 3. Counting what the proof can use

A robot put on the wrong side changes a count, and nothing else would notice. So the binary comparison is proven *equal* to the specification's, not only sound:

```fable
function sideBin(size : Bin, x : Bin) -> Side = sideBy(binLt(B1(x), size), binEq(B1(x), size))
```

`B1(x)` is the binary number x with a 1 after it: 2x + 1, exactly the number the middle needs.

`placeAll` goes through the robots from the last one with a tail call and keeps the list of quadrants with a proof that it is the specification's. The counts and
the product are then a total function of that list. `tallyBin` ([`lib/tallybin.fab`](../../lib/tallybin.fab), new) counts in binary as a loop, and `factorIs` proves the product.
The factor is about 2 · 10⁸, a number that must never be built in unary.

The compiler emits `placeAll` as a `while (true)` loop, and `onward` keeps nothing of its proof:

```js
function onward(size, x, m, l) {
  const r = l.at;
  const $s = decideBool(landsUp(size.bin, m, x.bin, l.rounds, r));
```

## 4. Reading

A robot is printed as `p=0,4 v=3,-3`, and `readBack` keeps a guess only if it prints back as the line ([2026 Day 11](../../2026/day11/README.md)). `v=+3`, a missing number, a
position with a minus or a blank line in the middle is a refusal. `-0` and `03` are accepted, since they say which number they are.

The puzzle takes for granted that every robot starts inside the space. `upLands` needs it, so the program has to test it. Running the example without its size is fine (11 × 7 fits in 101 × 103),
but the input in the example's space is refused with the first robot that doesn't fit.

## Running it

```
fable run 2024/day14/part1.fab 2024/day14/example 11 7   # 12: width and height, then the seconds if they aren't 100
fable run 2024/day14/part1.fab 2024/day14/input          # 217132650
scripts/run.sh 2024 14 1                                 # both bundles, with timings
python3 2024/day14/reference/sweep.py                    # random spaces, robots and times against the walk
```

Either bundle takes 0.05 s on the input and 0.8 s on a hundred times the input, in time linear in the robots. The number of seconds only adds digits:
[`cases/long-time`](cases/long-time) asks for 10³⁰ + 1. `fable check` takes about 9 s, most of it for the library modules it imports. All cases are in [`results.md`](results.md).

## Try breaking it

Refused by the checker:

- **Skip the test** (`trivial` for its result): `cannot unify Truth with IsTrue(landsUp(size.bin, m, x.bin, q, r))`.
- **Skip the test that a robot starts inside**: `cannot unify Truth with IsTrue(binLt(x.bin, w.bin))`.
- **Move a robot onward that should go back**: `cannot unify Id<Nat>[iter<Nat>(toNat(m), (z : Nat) => wrapUp(…), …), …] with Id<Nat>[iter<Nat>(toNat(m), (z : Nat) => wrapDown(…), …), …]`.
- **Use the horizontal speed on both axes**: `cannot unify Option<Landed(h, secs, vx, y)> with Option<Landed(h, secs, vy, y)>`.
- **Go for one second only** (`n.bin` for `mul(secs.bin, n.bin)`): `cannot unify Id<Bin>[…, mul(secs.bin, n.bin)] with Id<Bin>[…, n.bin]`.
- **Count the middle as the second half** in `sideBin`: `sideBinIs` fails.
- **Count one quadrant twice** in `factorBin`: refused at `factorIs`, with an unhelpful message, `budget error: conversion nested too deeply` (the checker says that for any
  two binary products that differ in the second factor).

Refused when the program runs:

- **Propose the landing tile of the wrong direction** (`hintUp` for a robot going back): `refused: p=9,5 v=-3,-3 has a proposed tile that failed its test`.

**Caught only by a pin.** These three change specification and program together, so every proof still holds:

| mistake | without the pins: example | input | the pin that refuses it |
|---|---|---|---|
| a positive speed goes left and up | 18 | 226164736 | `fiveSeconds`, the puzzle's trace of `p=2,4 v=2,-3` |
| the middle belongs to the second half | 36 | 242093124 | `middles`, columns 4, 5 and 6 of 11 |
| the top left quadrant counted twice, the bottom right one never | 12 | 246474900 | `eachOnce`, counts of 1, 2, 3 and 5 |

All three are plausible numbers with a proof attached. The last one gets even the example right: its counts are 1, 3, 4 and 1, and the first and the last are the same number. A proof compares a program with a specification, and only examples compare a specification with the puzzle. The trace is a good one:
in five seconds it shows which axis is which, what a minus means, and a teleport on each axis.

`exampleCounts` pins the counts 1, 3, 4, 1 on the puzzle's picture after 100 seconds, with the twelve robots written out. We first sent the example's robots through the program inside the checker.
That took about 25 s more, 2 s for each robot. Walking a robot through all 100 seconds isn't possible there at all: `budget error: definitions force too deeply (force budget 103)`.

## What is *not* proven

- **The specification**: section 1 of [`part1.fab`](part1.fab), with `wrapUp` and `wrapDown`. That a robot with speed 3 passes the tiles in between is our reading. Since the robots don't interact, only
  the last tile matters.
- **The grammar**: that `robotText` prints a robot as the puzzle writes it (pinned on one line).
- **The numbers 101, 103 and 100**, pinned as their text, and that the optional arguments are used as given.
- **That the program always answers.** A failed test is a refusal. The sweep (200 random files) and the input had none.
- **The compiler**, and `showInt`. `shownIs` proves that the text printed is `showInt` of the safety factor.

# Part 2

**Puzzle.** "Very rarely, most of the robots should arrange themselves into a picture of a Christmas tree. What is the fewest number of seconds that must elapse?"
There is no example, no picture, and no size. For our input the reference ([`reference/part2.py`](reference/part2.py)) gives **6516**.

Most people solve this one by looking at pictures. A program has to say what it looks for, and a certified one has to say it in a type.

Today's ideas:

- **A specification of something the puzzle leaves open.** We choose one sentence, write it down, and look for evidence that the choice doesn't matter.
- **Two short periods in place of one long one.** 204 tests of one coordinate each rule out every second before the answer.
- **"No window is too full"** as a chain of a few wider windows, with a theorem that they cover every start.
- **"Never" as a theorem.** The robots repeat, so a search that ends without a hit is a proof about every second there is.

## 5. What is a picture?

"Most of the robots" is more than half of them. A picture is in one place, so most of the robots are close together. How close is our choice: in one box, a third as wide and a third as tall as the space.

```fable
function crowded(w : Nat, h : Nat, n : Nat, ts : List<Tile>, l : Nat, t : Nat) -> Bool = most(tally<Tile>((z : Tile) => inBox(l, third(w), t, third(h), z), ts), n)
function eggIn(w : Nat, h : Nat, n : Nat, ts : List<Tile>) -> Bool = someBelow((l : Nat) => someBelow((t : Nat) => crowded(w, h, n, ts, l, t), h), w)
```

`egg(w, h, rs, t)` says it of the robots' tiles at second t, after part 1's walk. The question is about the first such second:

```fable
data Answer(w : Num, h : Num, rs : List<Robot>) { MkAnswer(seconds : Nat, erased ok : Least((t : Nat) => IsTrue(egg(w, h, rs, t)), seconds)) }
```

`Least` ([`lib/largest.fab`](../../lib/largest.fab)) says that this second has the property and that every second with it is at least as late. `oneAnswer` proves that no input has two answers.

No proof can say that this is what the author of the puzzle meant. What we have is evidence, measured with the reference:

| reading | best second | its value | the next best |
|---|---|---|---|
| no two robots on one tile | 6516 | 500 different tiles | 499 |
| smallest safety factor (part 1's number) | 6516 | 1.03 · 10⁸ | 1.32 · 10⁸ |
| longest line in a row | 6516 | 31 | 6 |
| smallest spread | 6516 | 740 | 1110 |
| robots next to another robot | 6516 | 357 | 211 |

The size of the box matters little either. We counted the fullest box at every one of the 10,403 seconds:

| box | fullest box, at 6516 | the next best second |
|---|---|---|
| 1/5 of the width and height | 221 of 500 | 82 |
| 1/4 | 268 | 112 |
| 1/3 | 354 | 156 |
| 2/5 | 361 | 189 |
| 1/2 | 375 | 239 |

From a quarter to a half, 6516 is the only second with more than 250. A fifth is too small for this tree, and the answer would be `never`. A half would still be right, but section 6's shortcut would be lost: random robots put more than half of
themselves into some half of the columns on *every* day. `part2.py --draw` shows the tree.

## 6. Rows and columns have their own calendars

The naive check of one second counts the robots in 101 · 103 boxes, 5 million steps, for thousands of seconds. But a robot's column repeats every 101 seconds, and its row every 103. If a box holds most of
the robots, then so do its columns, and so do its rows. So we ask 101 + 103 questions about one coordinate, and a second can only be the answer if its column day *and* its row day pass.

On our input one column day of 101 passes (at most 380 robots in 33 columns; the next has 196) and one row day of 103 (387; the next has 197). The Chinese remainder theorem would give the second right away. We walk the calendar
instead, one look at two verdicts per second: 6517 steps cost little, there is no case for sizes with a common factor, and "no second before" needs no argument about congruences.

The proof that a robot returns to its column is part 1's jump, used once more. 101 seconds of k steps are k times round:

```fable
erased function roundUp(size : Nat, k : Nat, x : Nat, lx : Id<Bool>[natLeq(S(x), size), true]) -> Id<Nat>[iter<Nat>(natMul(size, k), (z : Nat) => wrapUp(size, z), x), x] =
  upLands(size, natMul(size, k), x, k, x, roundSum(size, k, x), lx, lx)
```

([`lib/wrap.fab`](../../lib/wrap.fab).) It needs x inside the space. A robot that starts at column 105 of 101 walks away and never comes back.

## 7. No third of the columns is crowded

A quiet verdict is a claim about every start of a window:

```fable
function Calm(size : Num, ks : List<Walk>, a : Nat) -> Type = (l : Nat, li : Id<Bool>[natLt(l, numValue(size)), true]) ->
```

101 starts times 500 robots times 204 days are 10 million range checks. A few wider windows are enough: if the columns from a to c + 32 hold at most half of the robots, then so does every
window of 33 that starts between a and c, because it lies inside. So the proposal is a list of such c, each as large as possible, and the test counts once for each ([`lib/crowd.fab`](../../lib/crowd.fab), new):

```fable
function coverOk(w : Bin, k : Bin, n : Bin, xs : List<Bin>, from : Bin, cuts : List<Bin>) -> Bool = switch cuts {
  Nil => binLeq(w, from);
  Cons(c, rest) => fewIn(n, xs, from, add(c, k)) ? coverOk(w, k, n, xs, inc(c), rest) : false;
}
```

`coverSound` proves the claim for every start. Where the links begin and end comes from prefix sums in plain code, and nothing trusts it: a chain with a hole fails the test, and the day counts as busy, which costs time and no correctness.

The verdicts are kept in a family indexed by the day, `Days(size, ks)[a, m]`: m verdicts from day a on. Each day's coordinates are the day before's plus the speeds, tested with part 1's `landsUp` and `landsDown` for one second.

## 8. The search

```fable
data Now(size : Num, ks : List<Walk>, t : Nat) {
  MkNow<a : Nat, m : Nat>(verdict : Verdict(size, ks, a), more : Days(size, ks)[S(a), m], erased same : Id<List<Nat>>[rowOf(numValue(size), t, ks), rowOf(numValue(size), a, ks)], erased end : Id<Nat>[natAdd(S(a), m), numValue(size)])
}
```

"Second t looks like day a, and m more verdicts follow before the circle closes." `next` moves both on by one, and after the last verdict it starts at the first again, which `rowRound` justifies. `search` holds one `Now` per axis and a proof that
nothing happened before t:

- a quiet verdict on either axis rules t out (`quietX`, `quietY`);
- if both are busy, `look` decides. A proposed box is tried first. If it is not full, all boxes are tried, but for the left columns whose own third of the space holds too few robots (`tryColumns`).

`look` returns `Decided(egg(w, h, rs, t))`: the box is there, or it is proven that none is. A "no" has to be proven too: if the program could just skip a second it can't settle, "the fewest" would be false. Two different majorities, one in the columns and another in the
rows, get this far and are refuted ([`cases/two-majorities`](cases/two-majorities)).

If w · h seconds pass without a hit, the program says `never`, and that is a theorem about all seconds:

```fable
  First(answer : Answer(w, h, rs)) | NotEver(erased no : (t : Nat) -> Id<Bool>[egg(w, h, rs, t), false]) | Refused(why : String)
```

`everyPeriod` ([`lib/someday.fab`](../../lib/someday.fab), new) says that a test which repeats after p and fails below p fails everywhere. After w · h seconds every robot is back. The real period can be shorter: on 9 × 6 tiles it is 18 seconds. We noticed when our generator
couldn't make robots meet for the first time at second 31 there. The proof only needs *a* period. The puzzle's example is a `never` as well; nobody claimed a tree for it.

(`Never` is a reserved name, so the constructor is `NotEver`.)

## Running it

```
fable run 2024/day14/part2.fab 2024/day14/input            # 6516
fable run 2024/day14/part2.fab 2024/day14/cases/cluster 9 7  # 31: the space is 9 wide and 7 tall
scripts/run.sh 2024 14 2                                   # both bundles, with timings
python3 2024/day14/reference/part2.py 2024/day14/input --draw
python3 2024/day14/reference/part2.py 2024/day14/input --readings
python3 2024/day14/reference/sweep2.py                     # random robots with planted meetings, against the second-by-second search
```

Both bundles take 0.25 s on the input, 1.3 s on ten times the robots and 14 s on a hundred times (50,000 robots, 1.5 GB: every day's coordinates are kept until the test has run). A second that is busy on both axes and shows nothing took about
2 s with 500 robots in our test (one pair of different majorities), and more if many columns are crowded; our input has none. `fable check` takes 15 s, of which part 1's file and the library take 9.

## Try breaking it

Each of these is a type error at the step that needs what was dropped (we removed the pins first, since a failing pin hides other errors):

- **Call every day quiet** (`trivial` for the chain's result): `cannot unify Truth with IsTrue(coverOk(size.bin, k, n, xs, BZ, cuts))`.
- **Skip the test of a day's coordinates**: `cannot unify Truth with IsTrue(stepOk(size.bin, ks, xs, qs, ys))`.
- **Walk back where a robot goes onward**: `cannot unify IsTrue(stepsTo(…)) with IsTrue(landsUp(size.bin, n.bin, x, q, y))`.
- **Skip a second that neither axis settles**: `cannot unify Before(w, h, rs, t) with Before(w, h, rs, S(t))`.
- **Print the second after**: `cannot unify Least(…, t) with Least(…, S(t))`.
- **Search one second fewer**: `cannot unify Id<Nat>[natAdd(S(p), Z), S(p)] with Id<Nat>[natAdd(p, Z), S(p)]`.
- **Forget to move the columns on**: `cannot unify Now(w, …, t) with Now(w, …, S(t))`.
- **Skip the test that robots start inside**: `cannot unify Truth with IsTrue(startsIn(w.bin, …))`.

**Caught only by a pin.** With a quarter in place of a third everywhere, in the specification, the program and the hints, everything checks. It even prints 6516, but `never` for [`cases/cluster`](cases/cluster).
`boxes` refuses it: five small drawings on 9 × 6 tiles that fix the size of the box (one tile further apart is too far) and that two of four robots are not most.

## What is *not* proven

- **That this is the picture.** "More than half of the robots in a box a third as wide and as tall as the space" is our reading of "most of the robots should arrange themselves into a picture". The table in section 5 is evidence, not a proof. An input whose tree is larger than
  a third of the space would get another answer or `never`. The box doesn't wrap around the edges ([`cases/over-the-edge`](cases/over-the-edge)).
- **The specification of the walk**, and the grammar, from part 1.
- **That the program is fast.** The hints only save time. With useless chains every second needs the slow look, by our estimate hours for a run (we stopped one after a minute). A wrong coordinate is a refusal.
- **How large a space may be.** The days of an axis are built by a plain recursion: a space of 3 × 2,000 tiles works, 3 × 5,000 overflows node's stack. The search also walks up to w · h seconds: 2,000 × 2,000 tiles
  with three robots and no early answer didn't finish in 90 s.
- **The compiler**, and `showInt`. `shownIs` proves that the text printed is `showInt` of the second.
