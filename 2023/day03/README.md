# 2023 Day 3: Gear Ratios. A sum over exactly these things

**Puzzle.** An engine schematic is a drawing of numbers, symbols and periods. A number is a *part number* if a symbol stands next to one of its digits, diagonals included. Add up the part numbers. In the example 114 and 58 are the only numbers that touch no symbol,
and the sum of the others is **4361**.

Our input has 140 rows of 140 characters. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **539637**.

**Plan.**

1. Say what a number of the schematic is, and when it is a part number.
2. Say what "the sum of all of them" is, without saying how to find them.
3. Mark each digit that has a symbol next to it, then read the rows once from left to right.
4. Prove that the loop has, at every place, the sum of the part numbers that start before it.
5. Pin what the proofs can't know, and what example and input don't show.

Today's ideas:

- **"All of the …" as a specification.** The sum is over a set of things given by a property. A list of them, each once, is the witness, and only the proof ever sees it.
- **A loop invariant in the specification's own words.** It isn't about lists of numbers found so far. It says which part numbers are in the sum: those that start before this place.
- **No run-time check at all.** The program is total and proven for every schematic.

Hitchhiker sections: §5 (`data`, `switch`), §7 (function types), §9 (`Prop`, `Id`), §23 (erasure), §24 (totality). Written for the released fable 0.48.1.

## 1. What a part number is

```fable
data Cell { Dig(d : Digit) | Dot | Sym(s : String, erased ok : IsTrue(isSymbol(s))) }
const Schematic : Type = List<List<Cell>>;
```

"Periods (.) do not count as a symbol" is in the type: `Sym(".")` needs a proof of `isSymbol(".")`, and there is none. The puzzle doesn't list the symbols. We take every visible ASCII character that is no letter, digit or period; the input uses ten of them.

A number is a place and some digits, at least one:

```fable
data Numeral { MkNumeral(row : Nat, col : Nat, first : Digit, more : List<Digit>) }
```

The place belongs to it. If 7 stands in the schematic twice, these are two numbers, and both count. Which `Numeral`s are part numbers?

```fable
function partNumber(g : Schematic, n : Numeral) -> Bool = switch n {
  MkNumeral(r, c, d, more) => both(opens(g, r, c), both(reads(g, r, c, Cons(d, more)), touches(g, r, c, Cons(d, more))));
}
```

- `opens`: no digit stands right before it.
- `reads`: its digits stand there, one after the other, and then no other digit. Together with `opens` this keeps 46 and 67 from being numbers of a schematic that says 467.
- `touches`: one of its digits has a symbol among its eight neighbours (`around`, from [`lib/around.fab`](../../lib/around.fab), written for [2025 Day 4](../../2025/day04/README.md)).

This is a slow test of one number and no way to find any. That is fine for a specification. It runs, so we can pin it on examples.

## 2. The sum of all of them

"The sum of all things x with the property P" needs three facts about a list of things, and its total. New in [`lib/sumover.fab`](../../lib/sumover.fab):

```fable
data SumOver<A>(P : (A) -> Prop, value : (A) -> Nat, n : Int) {
  MkSumOver(xs : List<A>, once : Distinct<A>[xs],
    only : (x : A, e : Elem<A>[x, xs]) -> P(x),
    every : (x : A, h : P(x)) -> Elem<A>[x, xs],
    sum : Id<Int>[natToInt(total<A>(value, xs)), n])
}
```

Nothing twice, only things with P, all of them. It is the sum next to `HowMany`, the count of 2025 Day 4. The day's specification is one line:

```fable
function PartSum(g : Schematic, n : Int) -> Type = SumOver<Numeral>(PartNumber(g), worth, n)
```

**Does it allow one number only?** The list may be in any order, so this needs a proof, `oneSumOver`. Take two such lists. Each element of the first is in the second, and nothing is there twice, so each uses up one of the second's elements: the first total is at most the second. The same holds the other way round. For
that the values must be natural numbers. With negative ones, a part can be more than the whole.

The proof never compares two things. It takes x out of the other list where the membership proof says it is.

## 3. The program

The naive way finds a number and then walks round it. Another one asks the eight neighbours of every digit, 19,600 places with eight look-ups each, and in FableScript a look-up in a list of rows walks to its row and column: 140 steps on average here. A schematic ten times as large in both
directions has a hundred times the places, and each look-up takes ten times as long.

We do the looking up once, for all places together. `ringMap` ([`lib/ringmap.fab`](../../lib/ringmap.fab), new) walks along three neighbouring rows at a time and puts f(cell, its eight neighbours) in place of each cell:

```fable
data Spot { Mark(d : Digit, near : Bool) | Gap }
function spotOf(x : Cell, ns : List<Option<Cell>>) -> Spot = switch x { Dig(d) => Mark(d, symbolAmong(ns)); Dot => Gap; Sym(s, ok) => Gap; }
```

After that only digits with a mark, and gaps, are left. `readOn` reads the number at the front of a row, and gives 0 if no digit had the mark:

```fable
function readOn(ts : List<Spot>, v : Int, near : Bool) -> Int = switch ts {
  Nil => near ? v : 0;
  Cons(t, rest) => switch t { Mark(d, b) => readOn(rest, 10 * v + digitInt(d), near ? true : b); Gap => near ? v : 0; };
}
```

and `sumRow` calls it where a number may start, that is, after a gap or at the start of a row:

```fable
function sumRow(opened : Bool, ts : List<Spot>, acc : Int) -> Int = switch ts {
  Nil => acc;
  Cons(t, rest) => sumRow(isGap(t), rest, opened ? acc + readOn(ts, 0, false) : acc);
}
```

Two traps are in here. A number may end with its row: that is the `Nil` arm of `readOn`. And it doesn't go on in the next one: `sumRows` starts every row with `true`. Each cell is read by at most one `readOn` and once by `sumRow`, so the whole is linear. All of these are loops in the JavaScript.

## 4. Why it is right

What does the program have in its hand in the middle of a row? The sum over the part numbers that start before this place in reading order:

```fable
function Earlier(g : Schematic, r : Nat, c : Nat) -> (Numeral) -> Prop = (n : Numeral) => And(IsTrue(partNumber(g, n)), IsTrue(posBefore(placeOf(n), MkPos(r, c))))
function SoFar(g : Schematic, r : Nat, c : Nat, n : Int) -> Type = SumOver<Numeral>(Earlier(g, r, c), worth, n)
```

At (0, 0) nothing is earlier, and the sum is 0. At the end everything is, and `SoFar` is `PartSum`. The steps between are of two kinds.

**One column on.** A number that starts before (r, c + 1) starts before (r, c), or at (r, c). At (r, c) there is at most one: its digits must be the run of digits that stands there.

```fable
erased function oneReading(g : Schematic, r : Nat, c : Nat, ts : List<Spot>, same : Marks(g, r, c, ts), ds : List<Digit>) -> (h : IsTrue(reads(g, r, c, ds))) -> Id<List<Digit>>[ds, runOf(ts)] = switch ts {
```

So the sum gets one more thing (`moreSumOver`) or stays (`sameSumOver`), and `readOnIs` says that what the program adds is exactly this.

**One row on.** What starts before (r + 1, 0) started before the place where the row ended, or would have to stand further right in row r, where there is nothing. The two lemmas about the reading order are `nextRight` and `nextDown` in [`lib/nextplace.fab`](../../lib/nextplace.fab), new too.

The link to the schematic is a hypothesis that goes along with the loop: the rest of the row is what the marking made of row r from column c on.

```fable
function Marks(g : Schematic, r : Nat, c : Nat, ts : List<Spot>) -> Type =
  (j : Nat) -> Id<Option<Spot>>[nth<Spot>(ts, j), mapAt<Cell, Spot>(spotOf, nth2<Cell>(g, r, shift(j, c)), around<Cell>(g, MkPos(r, shift(j, c))))]
```

One column later it is `(j) => same(S(j))`. No arithmetic is needed, because `shift(S(j), c)` *is* `shift(j, S(c))`. At the start it is the theorem of the library, `ringMapAt`.

The result holds for every schematic, also with rows of different lengths:

```fable
erased function partSumIs(g : Schematic) -> PartSum(g, partSum(g)) =
```

and with `oneSumOver` it becomes a sentence about the printed text: whatever number the specification allows, it is the one that is printed.

```fable
erased function reportIs(g : Schematic, n : Int, s : PartSum(g, n)) -> Id<String>[report(g), showInt(n)] =
```

**Why an invariant and not an equation?** "The fast sum equals the slow sum" would compare two different recursive functions on the same unknown list, and the checker often gives up on that with a budget error ([2024 Day 2](../../2024/day02/README.md)). A property that each step carries on never puts the two side by side.

## 5. Reading

Each line is guessed and printed back ([`lib/reading.fab`](../../lib/reading.fab), [2026 Day 11](../../2026/day11/README.md)). A character that we don't know is guessed as a period, which prints differently, and the line is refused by its number:

```
refused: line 2 is no line of a schematic: ".x3."
```

A `-` is a symbol and no sign: `-5.5-` has two part numbers and the sum 10 (`cases/minus`).

## 6. What example and input don't show

[`reference/mistakes.py`](reference/mistakes.py) runs 29 wrong rules on both files. These 15 print the right 4361 on the example:

| Mistake | Example | Input |
|---|---|---|
| only the first and the last digit of a number are asked | 4361 | **539637** |
| a number is added once per symbol that it touches | 4361 | **539637** |
| a number goes on in the next row | 4361 | **539637** |
| a number at the end of a row is lost | 4361 | 538237 |
| a number that occurs twice counts once | 4361 | 327999 |
| no look up and to the left | 4361 | 491599 |
| no look up, to the left, or down | 4361 | 539615, 489741, 539627 |
| `%`, `&`, `-`, `/`, `=` or `@` is no symbol | 4361 | six wrong numbers |

The first three are invisible on our input as well. No number there has more than three digits, so its middle digit never touches a symbol alone. No number touches two symbols. And there is only one place where a row ends with a digit and the next one starts with one, where it makes no difference.

Our own example has 36 places and gives another sum than 12367 for each of the first five ([`cases/small`](cases/small)):

```
7*7.12345
......*.6
8#.......
*........
```

The compiler checks it (`smallVerdicts`, `smallSum`), as well as the puzzle's example and a digit with a symbol on each of its eight sides:

```fable
const exampleSum : Id<Int>[partSum(drawn(example)), 4361] = Refl;
const tooFar : Id<Bool>[beside("...", ".5.*", "..."), false] = Refl;
```

**A pin can be cheap or dear.** Our first version compared the printed text, `Id<String>[report(drawn(example)), "4361"]`, and took 18 s of `fable check`. Comparing the number takes about one, and `reportIs` says that the text is that number. In a small test with a number built by an accumulator loop, the time as text doubled with each digit.

## 7. Breaking it

We deleted all pins and changed one thing at a time, so that only the proofs could refuse:

| Change | What happens |
|---|---|
| `readOn` keeps only the last digit's mark | refused in `readOnIs` |
| a number at the end of a row is worth 0 | refused in `readOnIs` |
| a number is read at every digit (467 + 67 + 7) | refused in `sumRowIs` |
| a number may start after a digit | refused in `sumRowIs`, at `opensNext` |
| every digit counts as marked | refused in `markRight` |
| `reads` allows another digit after the number (46 in 467) | refused in `oneReading` |
| `opens` allows a digit before it (67 in 467) | refused in `opensNext` |
| `touches` asks the first digit only | refused in `readOnIs` |
| `touches` left out of `partNumber` | refused in `partTouches` |
| `report` prints one more | refused in `reportIs` |
| a period counts as a symbol, for both sides | checks, and prints 604264; refused by the pins |
| the place up and to the left is skipped, for both sides | checks, and prints 491599; refused by the pin `allSides` |

For the fourth row:

```
type error: cannot unify Id<Bool>[opens(g, r, S(c)), isGap(t)] with Id<Bool>[opens(g, r, S(c)), true]
```

The last two rows are why the pins are there. `symbolAmong` is used by the specification and by the program, so a mistake in it is a mistake in both, and no proof can notice. The example lets the last one through.

For most rows the proof has its own copy of the changed line, and the first error is only that the copy differs. Change the copies too: the lemmas named here are the ones that refuse after that, where we tried it (the third, fourth, sixth, seventh and ninth rows).

## 8. Running it

```
fable run 2023/day03/part1.fab 2023/day03/example    # 4361
scripts/run.sh 2023 3 1                              # both bundles on the input, with times
python3 2023/day03/reference/part1.py 2023/day03/input
python3 2023/day03/reference/sweep.py                # random schematics against the reference
```

The input takes about 0.06 s with node, ten copies of it 0.2 s, one row of 200,000 characters 0.4 s and 200,000 rows of three 0.7 s. `fable check` takes about 18 s. The cases are in [`results.md`](results.md). In the sweep's 800 schematics every one of the 29 mistakes changes some sums, the rarest two.

To try: let numbers be read from top to bottom as well. What has to change in `Numeral`, and which numbers would then count twice?

## What is *not* proven

- **The specification**: that `partNumber` is the puzzle's rule, and that a number at two places counts twice. The pins hold it on the puzzle's example and on ours.
- **Which characters are symbols.** That is our choice. If one were missing, a line with it would be refused, so it couldn't make a sum wrong.
- **Reading**: that `cellText` prints a cell as the puzzle draws it, that `exactLines` finds the lines, and which line a refusal names.
- **Very long numbers.** `showInt` recurses once per digit. A number of 5,000 digits is fine, with 20,000 node's stack overflows: a crash, not a wrong number.
- **The compiler**, and node.

# Part 2

**Puzzle.** A *gear* is a `*` that is next to exactly two part numbers, and its ratio is their product. Add up the ratios. The example has two gears, 467 · 35 and 755 · 598, and a `*` that is none, because only 617 is next to it: **467835**. The Python reference
([`reference/part2.py`](reference/part2.py)) gives **82818007** for our input.

**What part 1 gives us, and what it doesn't.** Schematics, numbers, `partNumber`, the reading and the refusals are used as they are, and "the sum of all of them" is `SumOver` again. But part 1 never had to know *which* number stands somewhere. It added a number where it starts. Now a `*` sees digits, up to
eight of them, and has to know which of these belong to one number.

New ideas:

- **Counting things by what is seen of them.** Three digits around a `*` can be one number, or two. The proof needs a name for the number behind a digit: the place where it starts.
- **A list with only the values left.** The program hands on the numbers' values. That they are the values of exactly the numbers around the `*`, each once, is in the type (`Exactly`).
- **Local sums make the global one.** Each place holds the sum over the gears *there*, which is 0 or one ratio. A library theorem adds the places up.

## 9. What a gear is

A number is next to a place if one of its digits has the place among its eight neighbours:

```fable
prop Adjacent(n : Numeral, p : Pos) { MkAdjacent(q : Pos, on : Covers(n, q), near : Elem<Option<Pos>>[Some(p), eight(q)]) }
```

`Covers(n, q)` says that q is the place of one of n's digits. "Exactly two part numbers" is two that differ, and no other:

```fable
prop GearAt(g : Schematic, p : Pos, k : Nat) {
  MkGearAt(star : IsTrue(isStar(atPos<Cell>(g, p))), n : Numeral, m : Numeral,
    partN : IsTrue(partNumber(g, n)), partM : IsTrue(partNumber(g, m)), nearN : Adjacent(n, p), nearM : Adjacent(m, p),
    two : (e : Id<Numeral>[n, m]) -> Absurd,
    only : (x : Numeral, part : IsTrue(partNumber(g, x)), near : Adjacent(x, p)) -> Elem<Numeral>[x, Cons(n, Cons(m, Nil))],
    ratio : Id<Nat>[natMul(worth(n), worth(m)), k])
}
```

`two` compares numbers, not values. A `Numeral` has its place, so the two sevens of `7*7` differ and make a gear with the ratio 49.

The sum is over pairs of a place and a ratio:

```fable
data Gear { MkGear(at : Pos, ratio : Nat) }
function RatioSum(g : Schematic, n : Int) -> Type = SumOver<Gear>(IsGear(g), gearRatio, n)
```

If a place could be a gear with two different ratios, both would be added. The puzzle's "its gear ratio" says that there is one, and `oneRatio` proves it: whichever of the two numbers is called n, the product is the same.

## 10. The program

The naive program asks, for each `*`, its eight neighbours, and walks from each digit to both ends of its number. That is a look-up per step, and a look-up in a list of rows walks. As in part 1, we do the walking once for all: each row is read from left to right, and a run of digits becomes as many copies of its number.

```fable
data Look { Num(v : Bin) | Star | Other }
function looks(ts : List<Cell>, v : Bin, k : Nat) -> List<Look> = switch ts {
  Nil => copies(k, v, Nil);
  Cons(x, rest) => switch x {
    Dig(d) => looks(rest, binFrom(v, Cons(d, Nil)), S(k));
```

`467..` becomes 467, 467, 467, Other, Other. Now `ringMap` shows each `*` its eight neighbours, and every digit there knows its whole number.

Which of them are the same number? Compare the values, and `7*7` is wrong. We look at the row above the `*`, three places a, b, c:

- If b is a digit, then a and c, if they are digits, belong to the same number. There is **one**.
- If b is no digit, a and c belong to different numbers. There are as many as there are digits.

```fable
function two(a : Option<Look>, b : Option<Look>) -> List<Bin> = appendList(one(numAt(a)), one(numAt(b)))
function threeBy(mid : Option<Bin>, sides : List<Bin>) -> List<Bin> = switch mid { None => sides; Some(v) => Cons(v, Nil); }
function three(a : Option<Look>, b : Option<Look>, c : Option<Look>) -> List<Bin> = threeBy(numAt(b), two(a, c))
```

The row below is alike. In the row of the `*` the middle is the `*` itself, so there it is always `two`. The rest is short:

```fable
function gearAt(x : Look, ns : List<Option<Look>>) -> Int = switch x { Num(v) => 0; Star => ratioOf(numbers(ns)); Other => 0; }
function ratios(g : Schematic) -> List<List<Int>> = ringMap<Look, Int>(gearAt, map(rowLooks, g))
function ratioSum(g : Schematic) -> Int = gridSum(ratios(g), 0)
```

One pass for the looks, one for the ring, one for the sum. The work is linear in the size, apart from the arithmetic on long numbers.

## 11. Why it is right

**The number behind a digit.** Go left from a place while there are digits: `startAt`. If a number covers the place, that is where it starts (`numberFrom`), and what stands from there on can be read in one way only (`readsOnce`). So:

```fable
erased function oneNumber(g : Schematic, n : Numeral, m : Numeral, q : Pos, p : Pos, h : IsTrue(numberIn(g, n)), k : IsTrue(numberIn(g, m)), on : Covers(n, q), om : Covers(m, p),
    e : Id<Pos>[startOf(g, q), startOf(g, p)]) -> Id<Numeral>[n, m] =
```

Both cases of `three` follow. Two neighbouring digits have the same start (`startsMeet`). And if b is no digit, a number that covers c starts at c, so it can't cover a (`overGap`).

**What the looks say.** At each place the look is a number that covers it, with its value, or the place has no digit. This is `looksAre`, by induction on the row, with the digits read so far as the invariant.

**The numbers around a `*`.** The statement about a group of places os and a list vs of values is a new type, from [`lib/exactly.fab`](../../lib/exactly.fab):

```fable
function Found(g : Schematic, os : List<Option<Pos>>, vs : List<Bin>) -> Type = Exactly<Numeral, Nat>(OneOf(g, os), worth, map(toNat, vs))
```

`Exactly(P, f, vs)`: there is a list of exactly the things with the property P, each once, and vs are their values under f. `HowMany` keeps the length of such a list and `SumOver` its sum; here the program goes on with the values themselves. It is put together as the program is: one place (`oneTold`), two places
(`twoTold`), three (`threeTold`), and the rows, which no number shares (`rowsMeet`).

```fable
erased function ringTold(g : Schematic, ls : List<List<Look>>, tells : Tells(g, ls), r : Nat, c : Nat, gap : Id<Option<Digit>>[digitAt(nth2<Cell>(g, r, c)), None])
    -> Found(g, eight(MkPos(r, c)), numbers(around<Look>(ls, MkPos(r, c)))) = switch r {
```

**From the digit's side to the star's.** The specification asks whether the `*` is around a digit, the program whether a digit is around the `*`. That this is the same is obvious on paper, and a lemma here: `backRing` in [`lib/backring.fab`](../../lib/backring.fab), a case for each side and each kind of edge.

**Every number next to a `*` is a part number**, because a `*` is a symbol. The program never asks, and `numberPart` is the reason.

**The sum.** At each place the program has 0 or one product, and that is the sum over the gears at that place (`placeSum`). [`lib/gridsum.fab`](../../lib/gridsum.fab) has part 1's invariant once more, "the sum over what comes before this place", for any things that have a place:

```fable
erased function ratioSumIs(g : Schematic) -> RatioSum(g, ratioSum(g)) =
```

and `reportIs` says that the text printed is the sum, whatever number the specification allows. Nothing is checked at run time.

**A detour that the checker forced.** The product of two `Int`s is the product of the numbers: `fable:intprops` has that law, but with the modules of this day it takes the checker over node's default stack (`the compiler ran out of JavaScript stack`). So the program multiplies in binary (`mul`, with `mulSound`) and converts the
result.

## 12. What example and input don't show

[`reference/mistakes2.py`](reference/mistakes2.py) runs 20 wrong rules. 13 of them print the right 467835 on the example, and six of these the right answer on our input as well:

| Mistake | Example | Input | Held by |
|---|---|---|---|
| at least two numbers, the first two multiplied | 467835 | **82818007** | `threeNumbers` |
| at least two numbers, all multiplied | 467835 | **82818007** | `threeNumbers` |
| numbers with the same value are the same number | 467835 | **82818007** | `equalNumbers` |
| gears with the same ratio count once | 467835 | **82818007** | `equalRatios` |
| a number belongs to one gear only | 467835 | **82818007** | `sharedNumber` |
| any symbol can be a gear | 467835 | **82818007** | `otherSymbols` |
| one number at most in the row above, and below | 467835 | 76791034 | `twoAbove` |

(The other six leave out one of the eight directions.) In our input each of the 378 `*`s is next to one or two numbers, so "exactly" never matters. Each row of the table is a pin of our own, one line each:

```fable
const equalNumbers : Id<Int>[sumOf3("...", "7*7", "..."), 49] = Refl;
const threeNumbers : Id<Int>[sumOf3("2.3", ".*.", ".5."), 0] = Refl;
const sharedNumber : Id<Int>[sumOf3(".....", "2*3*5", "....."), 21] = Refl;
```

## 13. Breaking it

Again without the pins, one change at a time:

| Change | What happens |
|---|---|
| a digit in the middle, and the two next to it counted too | refused in `threeBySpot` |
| only the first of two numbers in a row above or below | refused in `threeBySpot` |
| three numbers make a gear, or one does | refused in `gearsBy` |
| added, not multiplied | refused in `gearsBy` |
| a digit has a ratio | refused in `placeGears` |
| the row below is forgotten | refused in `ringTold` |
| after a period the value goes on from the last number | refused in `looksTell`, where `fresh` starts a new number |
| a number is put down fewer times than it has digits | refused in `looksTell` |
| any symbol is a gear, in the specification only | refused in `looksTell` |
| `two` left out of `GearAt` | the proof stops in `pairLength`: a single number is a gear now |
| `only` left out of `GearAt` | the proof stops in `oneRatio` and in `pairLength`: any two of three numbers are a gear now |
| any symbol is a gear, for both sides | checks; refused by the pin `otherSymbols` |
| `+` is the gear, not `*`, for both sides | checks; refused by the pin `firstGear` |
| the ratio is the sum, for both sides | checks; refused by the pin `firstGear` |

For three numbers, the proof has shown that there is no gear, and the program has a product:

```
type error: cannot unify GearsHere(g, p, 0) with GearsHere(g, p, ratioOf(Cons<Bin>(v, Cons<Bin>(w, Cons<Bin>(z, more)))))
```

For the two rows about the fields of `GearAt` we put holes where the missing field was used, and `fable check` listed what is open. A hole only says that *our* proof has a gap, so we also proved in each variant what the weaker specification allows:

- Without `two`, a `*` with one number next to it is a gear with that number squared (n and m may both be it). The program adds 0 there, so its theorem is false. `oneRatio` doesn't notice: it can still be proven, with one more look at `only`.
- Without `only`, any two different numbers around a `*` make a gear. Three numbers then give a place several ratios, and "its gear ratio" has no meaning.

So the theorem that there is one ratio tests one of the two fields, and the program's proof tests both.

## 14. Running it

```
fable run 2023/day03/part2.fab 2023/day03/example    # 467835
scripts/run.sh 2023 3 2                              # both bundles on the input, with times
python3 2023/day03/reference/part2.py 2023/day03/input
python3 2023/day03/reference/mistakes2.py 2023/day03/cases/*-number*
```

The input takes about 0.06 s with node, ten copies of it 0.8 s, a random schematic of 600 × 600 with many `*`s 1.5 s, and one row of 100,000 characters 0.6 s. `fable check` takes about 26 s, and part 1, which is checked again with its pins, takes 17 s by itself. The random sweep gives every
schematic to both parts. In 800 of them every one of the 20 mistakes changes some sums, the rarest four.

To try: let a gear have two *or more* numbers, with the product of all of them. Which fields of `GearAt` go, and what becomes of `oneRatio`?

## What is *not* proven (part 2)

- **The specification**: that `GearAt` is the puzzle's gear. The pins hold it on the puzzle's three `*`s and on the cases of section 12.
- **Reading, symbols, the compiler and node**: as in part 1.
- **Very long numbers.** The product is made in binary, and reading it back (`binInt`) recurses once per bit. Numbers of 1,000 digits are fine, with 1,500 node's stack overflows: a crash, not a wrong number.
