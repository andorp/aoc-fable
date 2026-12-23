# 2024 Day 20: Race Condition. Two exact tables, and a cheat as a walk that no wall stops

**Puzzle.** A racetrack is a map of track and walls. A race goes from `S` to `E`, one place per picosecond. Once per race a program may *cheat*: for up to 2 picoseconds walls don't stop it, and
it must be back on track at the end. A cheat is known by the place where it starts and the place where it ends. How many cheats save at least 100 picoseconds? In the example no cheat saves that much;
**44** of them save something, and 5 save at least 20.

Our input is 141 × 141, with 9,465 places of track, and the race takes 9,464 picoseconds. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **1530**.

**Plan.**

1. Say what a cheat saves without any distance in it: there is a race in three parts, and it is short enough.
2. Search twice, from `S` and from `E`. Test each table once, and prove that a table that passes is exact.
3. Then one sum decides a pair of places. Count the pairs with a window around each place, and prove that the windows miss none.

Today's ideas:

- **A rule that is switched off is a parameter.** "Collision disabled" is the same walk as before, over places that are all free.
- **A bound and a witness, for every place.** [Day 18](../day18/README.md) needed the distance of one place, and proved only a lower bound for the others. A count goes wrong with every wrong table entry, so today each label has to be a true distance.
- **A window as a theorem.** The program looks at 13 places per start, not at 9,465. That is an optimization, and it comes with a proof for any test that only passes near places.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The map

```fable
data Tile { Wall | Track | StartTile | EndTile }
function isTrack(t : Tile) -> Bool = switch t { Wall => false; Track => true; StartTile => true; EndTile => true; }
```

The map is read by printing it back ([2026 Day 11](../../2026/day11/README.md)), and the places of `S` and `E` are part of the value, with proofs that they are the only ones:

```fable
function onlyAt(f : (Tile) -> Bool, g : List<List<Tile>>, p : Pos) -> Bool = posListEq(where<Tile>(f, g), Cons(p, Nil))
data Race(text : List<String>) {
  MkRace(read : Read<List<Tile>>(render, text), start : Pos, end : Pos, erased s : IsTrue(onlyAt(isStart, read.items, start)), erased e : IsTrue(onlyAt(isEnd, read.items, end)))
}
```

`where` lists every place whose tile passes a test. If that list is `[start]`, there is one `S`. The map needs no border: off the map there is no track, so rows of different lengths are fine too.

## 2. The specification

`Walks(free, p, q)(n)` ([`lib/walk.fab`](../../lib/walk.fab), from Day 18) says that n steps up, right, down or left lead from p to q over places that pass `free`. A race is such a walk over track, and a cheat is one over anything:

```fable
prop Saves(g : List<List<Tile>>, start : Pos, end : Pos, most : Nat, least : Nat, fair : Nat, c : Cheat) {
  MkSaves(a : Nat, k : Nat, b : Nat, before : Walks(track(g), start, startOf(c))(a), cheat : Walks(anywhere, startOf(c), endOf(c))(k), after : Walks(track(g), endOf(c), end)(b),
    short : IsTrue(natLeq(k, most)), saved : IsTrue(natLeq(natAdd(least, natAdd(a, natAdd(k, b))), fair)))
}
```

Read it as the puzzle's text. a steps lead to where the cheat starts. k steps through anything, at most `most`, lead to where it ends. b steps lead to the end. "Back on normal track again" needs no line of its own, since the last walk is over track, and a walk over track begins on track.
With `least` added, the total is no more than `fair`. A subtraction would be wrong here: on `Nat`, a cheat that costs time would seem to save 0.

`c` is a pair of places, so two routes through the same wall are one cheat, as the puzzle asks.

The text says "there is only a single path from the start to the end". That is true of our input. It is a fact about the maps, not a rule, and nothing here uses it.

The answer holds the fastest race and the count, each with its proof:

```fable
data Answer(text : List<String>, most : Nat, least : Bin) {
    Counted(race : Race(text), fair : Bin, n : Int, erased ok : Least(Racing(race.read.items, race.start, race.end), toNat(fair)),
      erased all : HowMany<Cheat>(Saving(race.read.items, race.start, race.end, most, toNat(least), toNat(fair)), n))
  | NoRace(race : Race(text), erased none : (n : Nat, w : Racing(race.read.items, race.start, race.end)(n)) -> Absurd)
}
```

`Least` and `HowMany` each allow one number (`oneLeast`, `oneHowMany`), and `printed` uses both: whatever fastest time and count someone else proves for this map, that count is what the program prints.

## 3. Tables that are exact

**The naive way** is to remove the walls of a cheat and search again. About 9,465 places times 13 ends is 120,000 searches of 9,465 steps: 10⁹ steps. The standard technique is two searches. The distance from `S` to every place and the distance from every place to `E` are
all that a cheat needs: a + k + b.

The second table is a search *from* `E`. That is only right because a walk can be turned round, which is a lemma (`walkBack`, by induction on the walk, with `nbReturns` for one step).

The searches are ordinary effectful code, and not trusted. [`lib/distances.fab`](../../lib/distances.fab) (new) tests the table that each one leaves:

| test | what it asks at every place | what it proves |
|---|---|---|
| `allLow` | a neighbour's label is at most one more | no walk is shorter than the label (`walkLow`, Day 18) |
| `allReal` | a labelled place is open, and has label 0 or a neighbour with one less | some walk is as long as the label (`walkOfLabel`, new) |
| `onlyZero` | label 0 is at the source and nowhere else | where those walks begin |

A fourth test asks for label 0 at the source itself. A table that passes becomes a value that says all of this:

```fable
data Distances<A>(free : (Pos) -> Bool, from : Pos) {
  MkDistances(rows : List<List<Labelled<A, Option<Bin>>>>,
    erased low : (p : Pos, n : Nat, w : Walks(free, from, p)(n)) -> IsTrue(labelUnder(distanceAt<A>(rows, p), n)),
    erased real : (p : Pos, b : Bin, e : Id<Option<Bin>>[distanceAt<A>(rows, p), Some(b)]) -> Walks(free, from, p)(toNat(b)))
}
```

`low` also covers places without a label: `labelUnder(None, n)` is `false`, so no walk leads there.

Why does `allReal` suffice? Follow a label to a neighbour with one less, and so on. The labels go down, so this ends at a 0, which is the source. That is `costReal` ([Day 16](../day16/README.md)), an induction on the label. Marks that are each other's reason can't pass, since each would have to be one less than the other.

Two tests in one table can't replace each other. A table of zeros passes `allLow` and proves no walk. A table with no labels passes `allReal`, and proves no bound.

## 4. The shortest cheat

How long does a cheat from p to q take? With no walls it is the rows between them plus the columns: the taxicab distance. That is a claim about every walk, so it is proven ([`lib/taxicab.fab`](../../lib/taxicab.fab), new):

```fable
function taxi(p : Pos, q : Pos) -> Nat = switch p { MkPos(r, c) => switch q { MkPos(y, x) => natAdd(apart(r, y), apart(c, x)); }; }
```

- `hopLow`: no walk over `anywhere` has fewer steps. One step changes `taxi` by at most one (`taxiStep`).
- `hopReal`: some walk has exactly as many: along the column first, then along the row.

`hopReal` is the first proof here that *builds* a walk of unknown length. The walk along a line of places `at(0), at(1), …` is written once, for any `at` where a step leads from each place to the next, and used for a column and for a row.

## 5. One sum per pair

```fable
function pays(most : Nat, spent : Bin, fair : Bin, k : Nat, b : Bin) -> Bool = natLeq(k, most) ? binLeq(add(spent, add(natBin(k), b)), fair) : false
```

`spent` is the least saving plus the distance to the start of the cheat, computed once per start. The two directions of the proof use the two halves of the tables:

- **It passes, so it saves** (`savesBy`): the labels are lengths of walks (`real`), and so is the taxicab distance (`hopReal`). Together they are the race.
- **It saves, so it passes** (`passesBy`): someone has a race with this cheat, with any a, k and b. Each label is at most its part (`low`, `hopLow`), so the sum of the labels is at most their sum, and the test says yes.

The second is what makes it a count. A test that is only sound would undercount, and nobody would see it.

## 6. Counting near pairs

All pairs of 9,465 places are 90 million. Only places at most 2 steps apart matter, 13 per start. [`lib/nearpairs.fab`](../../lib/nearpairs.fab) (new) counts the pairs that pass a test t, for any two grids:

```fable
function nearPairs<A, B>(w : Nat, t : (Pos, A) -> (Pos, B) -> Bool, g : List<List<A>>, h : List<List<B>>) -> Int = sumPlaces<List<A>>(fromLine<A, B>(t, w, h), Z, g, 0)
```

For each place, `dropNat` and `takeNat` cut the rows from r − w to r + w out of the second grid, and from the row i lines away the columns that the remaining w − i steps allow. There is no index and no hash table. What it computes is a theorem:

```fable
erased function nearPairsIs<A, B>(w : Nat, t : (Pos, A) -> (Pos, B) -> Bool, close : Close<A, B>(t, w), g : List<List<A>>, h : List<List<B>>) -> HowMany<Duo>(Meets<A, B>(t, g, h), nearPairs<A, B>(w, t, g, h)) =
```

`close` is the promise that t only passes places at most w apart. `Meets` says that there are elements at both places and that they pass.

The proof is one lemma used four times. A sum over a list counts things if each thing tells which position it belongs to (`key`), since then the parts can't overlap: `uponHowMany`, a disjoint union per element. The positions are the four coordinates of the pair: row and column of the end, row and column of the start.
For the window, `toWindow` shows that whatever is near m survives the cut. Its arithmetic (`inFrom`, `inUpTo`) is where an off-by-one would be: a window from m − w to m + w has 2w + 1 positions, and `natSub(m, w)` stops at 0 near the edge.

## 7. The program, and what it costs

`solve` runs the two searches, `distancesFrom` tests them, and `count` puts the proofs together. All proofs are erased: the emitted `Counted` has three fields, `(race, fair, n)`, and `MkDistances` has one, the rows.

**Times.** Both bundles take about 0.4 s on the input, of which node itself is 0.02 s; the reference takes 0.07 s. In a profile no single part stands out: garbage collection is 16%, `taxi` 10%, the searches 7%.
Generated maps ([`reference/gen.py`](reference/gen.py)) take 0.4 s at 141 × 141, about 5 s at 421 × 421 (nine times the places) and 3.5 s for an empty room of 301 × 301.
Rows and columns are unary numbers here, and each window is cut out by walking along the list, so a place costs as much as its row and column: at 421 × 421, `windowSum` is 22% of the time and `taxi` 19%.
One row of 20,000 places takes about 8 s, and one column of 10,000 takes 5 s. At the puzzle's size that doesn't matter.

`fable check` takes about 20 s, about 5 of them for the pins.

## 8. Examples at compile time

A mistake that the specification and the program share passes every proof. So we looked for small maps on which plausible mistakes give another number, with a script that ran each mistake on random tiny maps. The example isn't enough:

| mistake | example, ≥ 1 (44) | example, ≥ 20 (5) | input (1530) |
|---|---|---|---|
| only straight cheats | 44 | 5 | 1530 |
| b as "the fair time less the distance from `S`" | 44 | 5 | 1530 |
| more than 100, not at least | 44 | 4 | 1501 |
| the cheat itself costs nothing | 211 | 5 | 1543 |

The first two can't show on the puzzle's maps. In our input two places of track that touch at a corner always share a neighbour that is track, so a cheat around a corner saves nothing there. The second mistake is right for a single path, and wrong as soon as there is a loop or a dead end. Two maps settle the four, both run through the tables, the tests and the count:

```fable
const oneThrough : Id<Option<Int>>[small(around, MkPos(Z, Z), MkPos(Z, two), aroundS, aroundE, B0(B1(BZ))), Some(1)] = Refl;
const noneSavesThree : Id<Option<Int>>[small(around, MkPos(Z, Z), MkPos(Z, two), aroundS, aroundE, B1(B1(BZ))), Some(0)] = Refl;
const twoCheats : Id<Option<Int>>[small(corner, MkPos(S(Z), Z), MkPos(two, two), cornerS, cornerE, B1(BZ)), Some(2)] = Refl;
```

`around` is a wall with a way around it, and one cheat that saves exactly 2: a program that asks for more than `least` counts 0, one with free cheats 4. `corner` has two cheats, one of them around a corner (straight cheats only: 1), and a dead end next to `E` (the second mistake: 3).

One reading makes no difference at all: that a cheat has to go *through a wall*. The puzzle doesn't say so, and `noWallNoGain` proves that it doesn't matter. If the way of the cheat is over track, then `walkJoin` makes one walk
of the three parts, which is a race without a cheat. So it is no shorter than `fair`, and saves nothing.

## Running it

```
fable run 2024/day20/part1.fab 2024/day20/example 1     # 44
fable run 2024/day20/part1.fab 2024/day20/example 20    # 5
fable run 2024/day20/part1.fab 2024/day20/input
scripts/run.sh 2024 20 1
python3 2024/day20/reference/part1.py 2024/day20/example 1 --table    # the table in the puzzle's text
python3 2024/day20/reference/sweep.py                                 # random maps, against a brute force
```

[`reference/brute.py`](reference/brute.py) is an oracle that doesn't share the idea: it walks every route of a cheat, and races from its end with a search of its own. In a sweep of 300 maps (`sweep.py 300 5`), 165 of them with a place that no fastest race passes, nothing differed and nothing was refused.
[`results.md`](results.md) has every file in [`cases/`](cases) under `fable run` and both bundles.

## Try breaking it

- **Leave out a test of the table**: put `allLow` in the place of `allReal` in `distancesBy`. `cannot unify Id<Bool>[allLow<A>(open, g, h), true] with Id<Bool>[allReal<A>(open, g, h), true]`. Each of the four tests is refused like this.
- **Take a label's word that its place is open** (`true` for `holdsAt` in `realBy`, and in the lemma that restates it): `reasonBy` has nothing to show that the walk's last place is track.
- **A window one too short** (`takeNat(natAdd(w, w), …)`): `cannot unify IsTrue(natLt(natSub(i, natSub(m, w)), S(natAdd(w, w)))) with IsTrue(natLt(natSub(i, natSub(m, w)), natAdd(w, w)))`, in `lib/nearpairs.fab`.
- **Count with a window of 1** (`nearPairs<L, L>(S(Z), …)`): `countIs` can't unify the two `HowMany`s.
- **Exchange the two tables** (`count(…, de, ds)` in `solve`): `cannot unify Distances<Tile>(track(race.read.items), race.end) with Distances<Tile>(track(race.read.items), race.start)`.
- **Search from the wrong place** (`MkPos(Z, Z)` for `from` in `distancesFrom`): it checks, since searches are hints. The program prints `refused: a table of distances failed its test`.
- **Ask for more than `least`, in `Saves` and in the test**: the proofs go through, and only `oneThrough` refuses it (0 instead of 1). With the pins gone it checks.
- **Say that `E` isn't track**: only a pin refuses it, since the specification and the program share `isTrack`. Without the pins it checks, and the program prints `refused: a table of distances failed its test`: a search from a place that isn't open can't have label 0 there.

## What is *not* proven

- **The specification**: `Saves`, `Tile` with `isTrack`, `render`, and that `main` asks for cheats of 2 picoseconds that save 100. The pins of section 8 hold the first against the puzzle's text.
- **That the searches leave a table that passes.** A bug there is a refusal, never a wrong number.
- **Two refusals are our choice.** A least saving of 0 is refused, because the puzzle doesn't say whether "no cheat at all" is a cheat that saves 0. A second `S` or `E` is refused as well.
- **The stack and the compiler.**

# Part 2: the same question at another number, and a walk that no longer adds

**Puzzle.** A cheat may now last up to 20 picoseconds. How many cheats save at least 100? In the example 285 cheats save at least 50, and 29 at least 72. The reference
([`reference/part2.py`](reference/part2.py)) gives **1033983** for our input.

The specification doesn't change. "At most 2" was a parameter of `Saves`, of `Answer` and of the program, and nothing said that a cheat goes *through one wall*. A cheat is still a pair of places, "even though the path taken during
the cheat is different". So part 1's program answers part 2, with its proofs:

```
node 2024/day20/js/part1.opt.js 2024/day20/input 100 20     # 1033983, in 6 s
```

(The third argument is new: the longest cheat.) What is left is to make it fast without losing the proof.

Today's ideas:

- **Precompute the answers to the comparison, not the sum.** A list with one entry per length of a cheat replaces the distance, the additions and the test of the length.
- **One walk, used twice.** "Outward from a position, with one entry per step" is a statement about a list. It works for the places of a row and for the rows of a map.
- **A subtraction that is proven by its own comparison.**

## 9. Where six seconds go

A window of 20 steps has 841 places. On our map that makes 7.3 million places for the 9,465 starts, 3.5 million of them track. For each of those, part 1 computes `taxi(p, q)` on unary numbers, turns it into binary, adds twice and compares.
All of it is repeated work. The next place of a row is one step further from the start than this one.

For one start with a picoseconds behind it, the test is

> k ≤ 20 and 100 + a + k + b ≤ fair

where k is the taxicab distance and b the distance to the end. Only k and b vary. So write down for k = 0, 1, 2, … how large b may be, once per start:

```fable
function budgetBy(most : Nat, spent : Bin, fair : Bin) -> List<Bin> = binLeq(spent, fair) ? countdown(S(most), sub(fair, spent)) : Nil
```

`countdown(n, room)` is room, room − 1, …, down to 0, but at most n numbers. The list ends where a cheat gets too long or where nothing is left. Either way there is no entry, and no entry means no. The two conditions have become the length of a list, and a
place needs one comparison, `binLeq(b, t)`.

That it says the same is a theorem, an equation between two `Bool`s, so it holds for yes and for no:

```fable
erased function budgetIs(most : Nat, spent : Bin, fair : Bin, k : Nat, b : Bin) -> Id<Bool>[underAt(b, nth<Bin>(budgetBy(most, spent, fair), k)), pays(most, spent, fair, k, b)] =
  budgetIsBy(most, spent, fair, k, b, binLeq(spent, fair), Refl)
```

`pays` is part 1's test, with its sum.

## 10. Subtraction

The release's `fable:bin` has a proven subtraction, over numbers of its own whose meaning is an `Int`. Ours mean a `Nat`, and until today `sub` in [`lib/bin.fab`](../../lib/bin.fab) was a hint, tested afterwards by adding the difference back. Here that would be a second test per start with nothing sensible to do when it fails. A proof is better, and it turned out to be short
([`lib/binsub.fab`](../../lib/binsub.fab), new):

```fable
erased function subSound(a : Bin, b : Bin, g : Bool) -> (h : IsTrue(binLeBy(b, a, g))) -> Id<Nat>[natAdd(toNat(subBy(a, b, g)), borrowed(g, toNat(b))), toNat(a)] {
```

Subtraction only makes sense if b, and the borrow g, fit into a. We could have written that with `natLeq`, and then needed a lemma for each bit about halves of inequalities. Instead the hypothesis is the comparison *function* that the library already had.
`binLeBy(b, a, g)` and `subBy(a, b, g)` go through the bits together and pass on the same borrow in every case. So after a `switch` on both numbers the hypothesis has computed to what the recursive call needs. **If two functions recurse alike, use one as
the precondition of the other.**

## 11. The valley

Take one row of the map, a start in column m, and its list t₀, t₁, t₂, …. The places of the row need the entries

> … t₂ t₁ t₀ t₁ t₂ …

with t₀ at column m: a valley. It is `reverseOnto(rest, ks)` for ks = t₀, rest. The rest is alignment: if the valley sticks out on the left of the map, drop its first entries, and otherwise drop the places of the row in front of it.

```fable
function along<K, A>(add : (K, A, Int) -> Int, ks : List<K>, xs : List<A>, acc : Int) -> Int = switch ks { Nil => acc; Cons(k, more) => switch xs { Nil => acc; Cons(x, rest) => along(add, more, rest, add(k, x, acc)); }; }
function outBy<K, A>(add : (K, A, Int) -> Int, m : Nat, v : Nat, vs : List<K>, xs : List<A>, acc : Int) -> Int = along(add, dropNat(natSub(v, m), vs), dropNat(natSub(m, v), xs), acc)
```

The loop needs no position and no distance, and it stops at the end of the row or of the valley.

For the rows it is the same walk. The row that is i lines away has i steps less left, so its entry is the list without its first i elements. `ends(ks)` lists those: ks, its tail, the tail of that, …. The walk over the rows hands each row its list, and
the walk along the row uses it:

```fable
function lineAdd<K, B>(s : (K, B) -> Bool, c : Nat) -> (List<K>, List<B>, Int) -> Int = (us : List<K>, line : List<B>, acc : Int) => outFrom<K, B>(cellAdd<K, B>(s), c, us, line, acc)
```

This is [`lib/reachpairs.fab`](../../lib/reachpairs.fab) (new), and `outHowMany` is its theorem: the walk from m counts what belongs to position i with the entry at `apart(m, i)`, for every i. Truncated subtractions are where off-by-one errors live, so here is all of the arithmetic:

- `valleyAt`: place j of the valley holds entry `apart(v, j)`, where v is where t₀ is.
- `apartSame`: after the two drops, entry j and element j are equally far from their centres: `apart(v, (v − m) + j)` is `apart(m, (m − v) + j)`.

Both split on whether one number is before or after the other. In part 1 that was a `prop` (`Either`). Here an `Id` follows from it, and a `prop` may not be taken apart for that, so it is a `data`:

```fable
data Side[v : Nat, j : Nat] { After<v : Nat, j : Nat>(d : Nat, e : Id<Nat>[natAdd(v, d), j]) -> Side[v, j] | Before<v : Nat, j : Nat>(q : Nat, e : Id<Nat>[v, S(natAdd(q, j))]) -> Side[v, j] }
```

It is only used in erased code, so it costs nothing either.

`reachPairsIs` then says for a whole map what `nearPairsIs` said in part 1, with the same specification `Meets`. The day's own proof is `reachedIs`, a case split on the labels that ends in `budgetIs`, and the two halves of part 1 (`savesBy`, `passesBy`), used unchanged:

```fable
function cheats(most : Nat, least : Bin, fair : Bin, g : List<List<L>>, h : List<List<L>>) -> Int = reachPairs<L, L, Bin>(budget(most, least, fair), near, g, h)
```

The program is part 1's as well. `runDay` takes the counting function as a parameter, whose type ends in `Answer(text, most, least)`. A faster count without its proof doesn't fit there.

## 12. What it costs

| | part 1's count | this one |
|---|---|---|
| cheats of 2 picoseconds | 0.38 s | 0.27 s |
| cheats of 20 | 5.7 s | 0.98 s |

Whole runs on our input, `--opt`; the plain bundle takes as long. About a quarter of a second of each is reading, the two searches and their tests. The rest of the second at 20 is 3.5 million comparisons of numbers of up to 14 bits, a bit at a time from the lowest: in a profile, the
walk along a row is 32% and `binLeBy` 30%. The reference, which lets numpy compare a whole map per offset, takes 0.2 s. A second is more than we aim for, but the cheap improvements are used up: skipping an intermediate `Option` per place changed nothing. A
comparison from the highest bit would decide sooner. It needs numbers of a fixed width.

Generated maps, with a least saving of 4: a single path on 141 × 141 (the size of the input) 1.0 s, a maze with loops on 201 × 201 2.1 s, an empty room of 141 × 141 1.6 s, one row of 20,000 places 2.1 s, and a maze of 421 × 421 13.6 s and 590 MB. A row is walked from its start to where the valley begins, so wide maps cost more than their number of places suggests.

`fable check part2.fab` takes about 30 s. 20 of them are part 1, which is checked again because part 2 imports it.

## 13. Pins

Part 1's two maps go through the new count, with the same results. A third one has two walls in a row:

```fable
const threeLong : Id<Option<Int>>[smallOut(wide, MkPos(Z, Z), MkPos(Z, S(two)), wideS, wideE, S(two), B0(B1(BZ))), Some(1)] = Refl;
const twoShort : Id<Option<Int>>[smallOut(wide, MkPos(Z, Z), MkPos(Z, S(two)), wideS, wideE, two, B0(B1(BZ))), Some(0)] = Refl;
```

The puzzle's own numbers are weaker than they look. In the example, 285 cheats save at least 50 whether a cheat may last 19, 20 or 21 picoseconds, and 29 save at least 72. The length only shows for savings up to 32. From the reference, at least 20: 1418, 1449 and 1469. On the input it matters: 909497,
1033983 and 1166527. So `twenty` is read from the puzzle's text and held only by two cases in [`results.md`](results.md) that agree with the brute force: `example-20`, and `wider-than-a-window`, where 19, 20 and 21 give 2, 3 and 4.

## Running part 2

```
fable run 2024/day20/part2.fab 2024/day20/example 50      # 285
fable run 2024/day20/part2.fab 2024/day20/example 72      # 29
fable run 2024/day20/part2.fab 2024/day20/input
scripts/run.sh 2024 20 2
python3 2024/day20/reference/brute.py 2024/day20/example 50 20    # by the rules alone
python3 2024/day20/reference/sweep2.py                            # random maps and lengths, against the brute force
```

On a small map 20 steps lead everywhere, and a sweep at 20 would never test the edge of the window. `sweep2.py` therefore draws the length as well, and makes a quarter of its maps longer than a window. On 120 maps both bundles, `part2.py` and `brute.py` agree; 35 of them have a cheat of exactly the greatest length, and on 40 a longer one would count.

## Try breaking part 2

- **One entry too few** (`countdown(most, …)`): the first error is only where the proof repeats the definition. Change that too, and `budgetIsBy` has `natLt(k, most)` from the list on one side and `natLeq(k, most)` from the rule on the other: `cannot unify`.
- **Subtract without asking** (no `binLeq(spent, fair)`): with the proof's copy changed as well, the error is in the branch where the time doesn't fit. The rule says `false` there, and the list has an entry, `underAt(b, nth<Bin>(countdown(…), k))`, that nothing is known about.
- **Go on below 0** (no `isZero(room)` in `countdown`): refused at `countdownAt`.
- **Forget the left edge** (`vs` in place of `dropNat(natSub(v, m), vs)` in `outBy`): refused at `outFromIs`, which relates the loop to the sum that the theorem is about.
- **A square window** (each row gets the whole list, not what is left): refused at `endsAt`.
- **`<` in place of `≤`** in `near`: `withLabel` is no longer `Refl`.
- **A place without a label counts** (`None => true` in `near`): refused at `noLabel`.
- **Exchange the two tables** in `countOutBy`: `cannot unify HowMany<Cheat>(…, cheats(most, least, fair, ds.rows, de.rows)) with HowMany<Cheat>(…, cheats(most, least, fair, de.rows, ds.rows))`.

## What is *not* proven in part 2

The same as in part 1, and that `main` asks for 20. The third argument is read like the least saving: printed back and compared, and otherwise trusted. Nothing about the faster count is assumed: `cheatsAre` proves the same statement about it as `countIs` does about part 1's.
The limit of 1,000 for the third argument is our choice, since the length is a unary number.
