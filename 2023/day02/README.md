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

Both bundles take about 0.03 s on the input, node included, and 0.35 s on a hundred copies of it. A game with 100,000 handfuls and a handful with 200,000 entries take 0.4 s at most. `fable check` takes about 11 s.

The sweep compared 300 random records with the reference: 229 sums and 71 refusals, all the same. Its numbers lie mostly at and next to the limits (964 times a color was exactly at its limit, 374 times one over it), and it counts the sums that each mistake of section 6 would have changed: at least 106 of the 229.

To try: state "the bag needn't hold more than this" for a single game. Which bag is the smallest that makes it possible, and how would you prove that no smaller one does?

## What is *not* proven

- **The specification**: that `FromBag`, for every handful of a game, is what the puzzle means by "possible", that `elfsBag` is the Elf's bag, and that the IDs of those games are to be added. The examples hold the bag.
- **That a color named twice in a handful counts together.** It is our reading. The input has no such handful.
- **That the printer is the puzzle's grammar.** The five lines of the example are pinned. That no two games print alike isn't proven either.
- **Reading the file and splitting it into lines**: `stringSplit` isn't evaluated in types. With `textLines` for `exactLines` everything checks and the answer is the same, but an empty line in the middle is skipped, not refused: `cases/blank-line-in-the-middle` then gives 4.
- **Which line a refusal names.** The program looks for the first line that doesn't print back. The cases and the sweep check it.
- **Numbers with thousands of digits.** 1,000 digits are fine, 3,000 overflow node's stack while they are read into binary: a crash, not a wrong number.
- **The compiler**, and node.
