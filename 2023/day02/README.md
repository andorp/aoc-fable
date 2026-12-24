# 2023 Day 2: Cube Conundrum. What "possible" means

**Puzzle.** An Elf has a bag of red, green and blue cubes. In each game he takes out a handful a few times, shows it, and puts it back. Which of the recorded games were possible if the bag held only 12 red, 13 green and 14 blue cubes? Add up their IDs. In the example, games 1, 2 and 5 were
possible: **8**.

Our input has 100 games with 444 handfuls. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **2317**.

**Plan.**

1. Write the rule as comparisons, one per color and handful.
2. Prove that these comparisons mean what the puzzle says: the handful can come out of such a bag.
3. Do the same comparisons in binary, proven equal, and add up the IDs with a sum from the library.
4. Pin what neither the proofs nor the puzzle's example can tell.

The program is a few lines in any language. What makes the day worth a tutorial is step 4: **the example is weak**. Nine of the fifteen wrong programs we tried print 8 on it and a wrong number on the input. Today's ideas:

- **A theorem about the specification itself.** It doesn't mention the program. It catches mistakes that the program and the specification share.
- **What a theorem for every bag can't know**: what is in this one.

Hitchhiker sections: §5 (`data`, `switch`), §7 (function types), §9 (`Prop`), §16 (`has <Eq>`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The rule

```fable
data Color { Red | Green | Blue } has <Eq>
data Cubes { MkCubes(n : Num, color : Color) }
data Hand { MkHand(first : Cubes, more : List<Cubes>) }
data Game { MkGame(id : Num, first : Hand, more : List<Hand>) }
```

A handful has a first kind of cubes and perhaps more, so an empty one can't be written. The same holds for a game without handfuls. `Num` ([`lib/decimal.fab`](../../lib/decimal.fab)) is a number as the input spells it, together with its value in binary.

A bag says how many cubes there are of each color. That is a function:

```fable
const Bag : Type = (Color) -> Nat;
function elfsBag(c : Color) -> Nat = switch c { Red => intToNat(12); Green => intToNat(13); Blue => intToNat(14); }
```

`shown(c, xs)` is the number of cubes of color c in a handful, and the rule is:

```fable
function fits(bag : Bag) -> (Hand) -> Bool = (h : Hand) => everyColor((c : Color) => natLeq(shown(c, cubesOf(h)), bag(c)))
function possible(bag : Bag) -> (Game) -> Bool = (g : Game) => allWith<Hand>(fits(bag), handsOf(g))
```

`fits(bag)` is a test of a handful, and `possible(bag)` a test of a game: every handful fits. The cubes go back into the bag each time, so each handful is compared with the same, full bag.

**A question the puzzle leaves open.** What is `3 red, 4 red` in one handful? We read it as seven red cubes, since a handful is the cubes shown, and `shown` adds. A program that compares each number by itself gives the same answer on the example and on the input, because no handful there names a color twice.

## 2. Is that the rule?

`fits` compares numbers. The puzzle talks about cubes that are taken out of a bag. If you take a handful out, some cubes stay, and the two together are the bag:

```fable
prop FromBag(bag : Bag, h : Hand) {
  MkFromBag(stayed : Bag, all : (c : Color) -> Id<Nat>[natAdd(shown(c, cubesOf(h)), stayed(c)), bag(c)])
}
```

This is what "would have been possible" says, with no comparison in it. A proof names the cubes that stayed. `natAdd` counts in natural numbers, so nothing can stay a negative number of times. The file proves that the two descriptions agree, for every bag and every game:

```fable
erased function possibleOut(bag : Bag, g : Game, ok : IsTrue(possible(bag)(g)), h : Hand, m : Elem<Hand>[h, handsOf(g)]) -> FromBag(bag, h) =
erased function possibleIn(bag : Bag, g : Game, each : (h : Hand, m : Elem<Hand>[h, handsOf(g)]) -> FromBag(bag, h)) -> IsTrue(possible(bag)(g)) =
```

One way, what stayed is the difference (`subRest`: n and m − n make m if n ≤ m). The other way, a part is at most the whole (`leqOfSum`). Both are in the new [`lib/part.fab`](../../lib/part.fab). Then `allWithElem` and `allWithOf` turn "every handful" from a test into a statement about any member of the list, and back.

Why keep `possible` at all, and not use `FromBag` as the specification? A sum over the possible games needs a test, and the library's sum takes a `Bool`. So the comparisons are the working definition, and `FromBag` is the check on it. Section 6 shows a mistake that only this check finds.

## 3. The same in binary

`shown` counts in unary. That is fine for proofs and hopeless for a line with `99999999999 red`. The program adds binary numbers, in a loop:

```fable
function count(c : Color, xs : List<Cubes>, acc : Bin) -> Bin = switch xs { Nil => acc; Cons(x, rest) => count(c, rest, addTo(c, x, acc)); }
erased function countIs(c : Color, xs : List<Cubes>, acc : Bin) -> Id<Nat>[toNat(count(c, xs, acc)), natAdd(toNat(acc), shown(c, xs))] = switch xs {
```

`countIs` is the usual statement for a loop with an accumulator: what comes out is what was in `acc`, and the rest. From it, and from the library's `binLeqIs`, follows that the fast test equals the slow one:

```fable
erased function fitsIs(bag : Bag, load : Load, same : Holds(load, bag), h : Hand) -> Id<Bool>[fitsFast(load, h), fits(bag)(h)] =
```

An equation, not only "if the fast test says yes, the handful fits". A sum needs both directions: a wrong "no" would leave a game out, and nobody would see it.

The bag comes in twice, as `elfsBag` in natural numbers for the specification and as `elfsLoad` in binary for the program. `Holds(load, bag)` says that they are the same, and for the Elf's bag the checker computes it:

```fable
erased function elfsHolds(c : Color) -> Id<Nat>[toNat(elfsLoad(c)), elfsBag(c)] = switch c { Red | Green | Blue => Refl; }
```

## 4. The sum

```fable
function sumIds(erased bag : Bag, load : Load, erased same : Holds(load, bag), games : List<Game>) -> Summed<Game>(possible(bag), gameId, games) =
```

`Summed(f, g, xs)` ([`lib/pairs.fab`](../../lib/pairs.fab), from [2024 Day 5](../../2024/day05/README.md)) is a number with the proof that it is the sum of g over the elements that pass f. `sumDecided` computes it from a decision per game. `reportIs` then states the
result about the text that is printed:

```fable
erased function reportIs(games : List<Game>) -> Id<String>[report(games), showInt(natToInt(sumWhere<Game>(possible(elfsBag), gameId, games)))] =
```

The whole program is linear in the input, and the answer needs no test at run time.

## 5. Reading

As in [2026 Day 11](../../2026/day11/README.md), the grammar is a printer (`gameText`), and the reader (`gameGuess`) is not trusted: a line counts only if the game read from it prints back as that line. So the reader needs no error cases. It reads any unknown word as `red`:

```fable
function colorGuess(s : String) -> Color = eq(s, "green") ? Green : (eq(s, "blue") ? Blue : Red)
```

`3 yellow` becomes `3 red`, which isn't what the line says, and the line is refused: `refused: line 2 is not a game: "Game 2: 3 yellow"`. `-1 red`, `Game 2: ` and a stray `;` go the same way.

## 6. What the example can't tell

[`reference/mistakes.py`](reference/mistakes.py) runs plausible wrong tests on the example and on the input:

| Test | example | input |
|---|---|---|
| right | 8 | 2317 |
| the cubes of the whole game together, as if nothing went back | 8 | 325 |
| fewer than in the bag, instead of at most as many | 8 | 1830 |
| 12, 13 and 14 in any of the five other orders | 8 | 2159 to 2473 |
| green not looked at | 8 | 2960 |
| blue not looked at | 8 | 2552 |
| red not looked at | 11 | 3401 |
| the first handful only | 12 | 3714 |

So printing 8 says little. If such a mistake is made in the program alone, the proofs refuse it. The interesting ones are made in the specification *and* the program:

| Change | What happens |
|---|---|
| the program forgets blue | refused in `fitsIs` |
| `count` keeps the last number instead of adding | refused in `addToIs` |
| the program compares with `binLt` | refused in `enoughIs` |
| red and green exchanged in the program's bag | refused in `elfsHolds` |
| `report` prints one more | refused by the example, and without it by `reportIs` |
| "fewer than", in both | refused in section 2 of the file. Without that section and the pins it prints 1830 |
| the whole game together, in both | refused in section 2 of the file. Without that section and the pins it prints 325 |
| red and green exchanged in both bags | refused by the pins only; without them it prints 2159 |
| `green` and `blue` exchanged in the printer and the reader | refused by the pins only; without them it prints 2457 |

For the exchanged numbers, the checker computes both bags and finds 13 against 12 (shortened):

```
type error: cannot unify Id<Nat>[toNat(elfsLoad(Red)), toNat(elfsLoad(Red))] (that is, …) with Id<Nat>[toNat(elfsLoad(Red)), elfsBag(Red)] (that is, …)
```

The rows with "in both" show what the theorem about `FromBag` is for. The program agrees with its specification there, so no proof about the program can object. The theorem does.

**"Fewer than".** The first error is only a place where a proof repeats the test. With those copies changed as well, `fitsOut` can be repaired (fewer than 12 is also at most 12), and `fitsIn` can't:

```
type error: cannot unify IsTrue(natLeq(shown(c, cubesOf(h)), bag(c))) with IsTrue(natLeq(S(shown(c, cubesOf(h))), bag(c)))
```

From "these cubes and the rest are the bag" follows "at most", not "fewer": a bag with 12 red cubes *can* show 12 red cubes.

**The whole game together.** Here `possibleIn` has a proof for every handful that was shown, and would need one for all the cubes of the game as one handful. A hole in that place shows what is missing, and nobody can supply it:

```
?m : Elem<Hand>[together(handsOf(g)), handsOf(g)]
```

No such handful was shown, because the cubes went back.

The last two rows are beyond any such theorem. It holds for every bag, so it can't know what is in this one, or which color the word `green` means. Only an example can, and the puzzle's own isn't enough for the bag. These are ours:

```fable
const allOfThem : Id<List<Bool>>[map(fits(elfsBag), Cons(only(ten(D2, Red)), Cons(only(ten(D3, Green)), Cons(only(ten(D4, Blue)), Nil)))), Cons(true, Cons(true, Cons(true, Nil)))] = Refl;
const oneMore : Id<List<Bool>>[map(fits(elfsBag), Cons(only(ten(D3, Red)), Cons(only(ten(D4, Green)), Cons(only(ten(D5, Blue)), Nil)))), Cons(false, Cons(false, Cons(false, Nil)))] = Refl;
```

Every color with all of its cubes, and with one more. That leaves only one bag. The words are held by the five lines of the example (`lineOne` to `lineFive`), and the choice of section 1 by `sameHand`.

## 7. Running it

```
fable run 2023/day02/part1.fab 2023/day02/example    # 8
scripts/run.sh 2023 2 1                              # both bundles on the input, with times
scripts/build-js.py 2023/day02                       # rebuild js/ and results.md
python3 2023/day02/reference/part1.py 2023/day02/input
python3 2023/day02/reference/mistakes.py             # the table of section 6
python3 2023/day02/reference/sweep.py 300            # random records
```

Both bundles take about 0.03 s on the input, node included, and 0.35 s on a hundred copies of it. A game with 100,000 handfuls and a handful with 200,000 entries take 0.4 s at most. `fable check` takes about 13 s.

The sweep compared 300 random records with the reference: 229 sums and 71 refusals, all the same. Its numbers lie mostly at and next to the limits (960 times a color was exactly at its limit, 388 times one over it), and it counts the sums that each mistake of section 6 would have changed: at least 102 of the 229.

To try: which bag is the smallest that makes a game possible, and how would you prove that no smaller one does? Part 2 asks just that.

## What is *not* proven

- **The specification**: that `FromBag`, for every handful of a game, is what the puzzle means by "possible", that `elfsBag` is the Elf's bag, and that the IDs of those games are to be added. The examples hold the bag.
- **That a color named twice in a handful counts together.** It is our reading. The input has no such handful.
- **That the printer is the puzzle's grammar.** The five lines of the example are pinned. That no two games print alike isn't proven either.
- **Reading the file and splitting it into lines**: `stringSplit` isn't evaluated in types. With `textLines` for `exactLines` everything checks and the answer is the same, but an empty line in the middle is skipped, not refused: `cases/blank-line-in-the-middle` then gives 4.
- **Which line a refusal names.** The program looks for the first line that doesn't print back. The cases and the sweep check it.
- **Numbers with thousands of digits.** 1,000 digits are fine, 3,000 overflow node's stack while they are read into binary: a crash, not a wrong number.
- **The compiler**, and node.

# Part 2: the fewest cubes

**Puzzle.** For each game: what is the fewest number of cubes of each color that could have been in the bag? Multiply the three numbers, and add up these *powers* over all games. In the example that is 48 + 12 + 1560 + 630 + 36 = **2286**. The reference gives **74804** for our input.

The program is short: of each color, take the largest number shown in one handful. The question is why that is the *fewest*. Part 1's bag was a parameter of `possible` from the start, so there is nothing to change in the rule. Today's ideas:

- **A minimum in several directions at once.** "Fewest red" and "fewest green" could have been in conflict. That one bag has the fewest of every color is a theorem.
- **A maximum described by its bounds**: one sentence about every bound m gives both halves of the proof.

## 1. The minimum set

```fable
data Fewest(g : Game, bag : Bag) {
  MkFewest(can : IsTrue(possible(bag)(g)), least : (b : Bag, ok : IsTrue(possible(b)(g)), c : Color) -> IsTrue(natLeq(bag(c), b(c))))
}
```

The bag makes the game possible, and *every* bag that does has at least as many cubes of every color. The definition speaks about all bags there are, and says nothing of a largest number. The puzzle also explains it the other way round: "If any color had even one fewer cube, the game would have been impossible." That is a theorem here, for every color and whatever the other two numbers are:

```fable
erased function oneFewer(g : Game, bag : Bag, f : Fewest(g, bag), b : Bag, c : Color, less : IsTrue(natLeq(S(b(c)), bag(c)))) -> Id<Bool>[possible(b)(g), false] =
```

The power is a function of the bag, and `PowerOf(g, v)` says that v is the power of a minimum set of g:

```fable
function power(bag : Bag) -> Nat = natMul(natMul(bag(Red), bag(Green)), bag(Blue))
data PowerOf(g : Game, v : Int) { MkPowerOf(bag : Bag, fewest : Fewest(g, bag), is : Id<Int>[v, natToInt(power(bag))]) }
```

A relation may allow two answers, or none. `onePower` proves that it allows one: two minimum sets are each at most the other. Two bags are functions, and the proof doesn't claim that they are equal as functions, only at each color, which is all that `power` reads (`samePower`).

## 2. The most that was shown

```fable
function mostShown(g : Game) -> Load = (c : Color) => highest<Hand>((h : Hand) => count(c, cubesOf(h), BZ), handsOf(g), BZ)
```

`highest` is new in the library ([`lib/highest.fab`](../../lib/highest.fab)): the largest w(x) of a list, in binary, as a loop. How do you say that a loop computes a maximum? Not with a second recursive function for the maximum, but by its bounds. For every m:

- `highestOut`: if the highest is at most m, then every w(x) is;
- `highestIn`: if every w(x) is at most m, then the highest is.

Both are inductions with one comparison per step, and they are all that anybody needs. Take m to be the highest itself: `highestOut` says that nothing is above it. Take any other bound: `highestIn` says that it isn't smaller.

Translated to bags, with part 1's `count` and `countIs`, a bag makes a game possible exactly when it has at least `mostShown` of each color (`enoughIn`, `enoughOut`). Then the theorem is one line:

```fable
erased function fewestIs(g : Game) -> Fewest(g, asBag(mostShown(g))) =
  MkFewest(enoughIn(g, asBag(mostShown(g)), (c : Color) => leqSelf(asBag(mostShown(g))(c))), (b : Bag, ok : IsTrue(possible(b)(g)), c : Color) => enoughOut(g, b, ok, c))
```

The colors don't get in each other's way because `possible` asks a question per color. With a rule like "at most 39 cubes in the bag", `fewestIs` would be false.

## 3. The sum

Part 1 added the IDs of *some* games, those that pass a test. Here every game has a number, given by a relation. [2023 Day 1](../day01/README.md) has that sum, `SumsTo` ([`lib/relsum.fab`](../../lib/relsum.fab)), but its loop allows for elements without a number. Its new sibling `sumEvery` takes a number for each element and always returns a sum:

```fable
function powerOf(g : Game) -> Has<Game>(PowerOf, g) =
function sumPowers(games : List<Game>) -> EverySum<Game>(PowerOf, games) = sumEvery<Game>(PowerOf, powerOf, games)
```

The product is computed in binary (`mul`, proven by `mulSound`), and the theorem is about the text, as in part 1:

```fable
erased function reportOnly(games : List<Game>, n : Int, s : SumsTo<Game>(PowerOf)[games, n]) -> Id<String>[report(games), showInt(n)] =
```

Whatever number is the sum of the powers of the minimum sets, it is the one that is printed. The statement names no part of the algorithm. The whole is linear in the input, three passes over each game.

## 4. Breaking it

| Change | What happens |
|---|---|
| only the first handful is looked at | refused in `mostOut`: nothing is known about the others |
| `highest` starts at 1, so that a color never shown counts as one cube | refused in `mostIn`: a bag without that color works too |
| the smaller of two numbers, or the last one, in `highest` | refused in `pickOut` |
| red is multiplied twice, in the program | refused in `powerBinIs` |
| `report` prints one more | refused in `reportOnly` |
| `least` or `can` left out of `Fewest` | refused in `sameFewest`, which needs both |
| green instead of blue in the product, in specification and program | refused by the pins only; without them it prints 104386 |

For the second one, the comparison that would be needed is that 1 is at most every m:

```
type error: cannot unify Truth with IsTrue(natLeq(toNat(oneB), m))
```

Row four is reported as `budget error: conversion nested too deeply (kernel depth budget 103) …`, not as a mismatch: the checker compares two products of binary numbers whose second factors differ, and unfolds them until it gives up. If you see this at a `mul`, compare the factors.

**Is `least` worth its proof?** We took it out of `Fewest` and started `highest` at 10. What needs `least` had to go too: the uniqueness of the set and of the power, `oneFewer`, `reportOnly`, and the lemmas that prove "no fewer" (`enoughOut`, `mostIn`, `shownIn`). What is left checks and prints 160659. The sets make every game possible, and they aren't the fewest. The uniqueness theorem is the test of the specification that notices.

This time the example is a good one: of the ten mistakes in [`reference/mistakes.py`](reference/mistakes.py), eight give another number on it. The other two are invisible in the input as well: a color named twice in a handful, and a color that a game never shows. The first is our reading, as in part 1 (`together` pins it, and `cases/split-color` gives 24, not 14). The second follows from the text: the fewest number of green cubes is 0 if no green cube was seen, and so the power is 0 (`neverShown`, `cases/color-never-shown`).

## 5. Running it

```
fable run 2023/day02/part2.fab 2023/day02/example    # 2286
scripts/run.sh 2023 2 2                              # both bundles on the input, with times
python3 2023/day02/reference/part2.py 2023/day02/input
```

About 0.04 s on the input with node, 0.35 s on a hundred copies of it, and under half a second for 100,000 handfuls in one game. `fable check` takes about 16 s, most of it for part 1, which is checked again.

The sweep runs both parts on each record. In 166 of the 229 records without an error some game never shows a color, and each of the ten mistakes changes at least 149 of the sums. The reference itself is compared with a search through all small bags.

To try: prove part 1's answer from part 2's sets. A game is possible with the Elf's bag exactly when its minimum set fits into it, and `enoughIn` and `enoughOut` say nearly that.

## What is *not* proven (part 2)

- **The specification**: that `Fewest` is what the puzzle means by the minimum set, that `power` multiplies the right three numbers, and that the powers of all games are added, possible in part 1 or not. The five sets, their powers and the sum of the example are pinned.
- **Reading, splitting into lines, and the line that a refusal names**, as in part 1. The code is the same.
- **Very large numbers.** The product is read back from binary by a recursion on its digits. Factors of 700 digits are fine; with three factors of 1,000 digits node's stack overflows: a crash, not a wrong number.
- **The compiler**, and node.
