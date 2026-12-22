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
