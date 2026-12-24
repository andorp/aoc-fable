# 2023 Day 4: Scratchcards. What two lists have in common

**Puzzle.** A scratchcard has a list of winning numbers and a list of numbers you have. The first of your numbers that wins makes the card worth one point, and each further one doubles that. What is the whole pile worth? The example's cards are worth 8, 2, 2, 1, 0 and 0 points: **13**.

Our input has 209 cards with 10 winning numbers and 25 numbers of ours each. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **22897**.

**Plan.**

1. Say what "which of your numbers are winning numbers" means, without saying how to find them.
2. Prove that this has one answer, so that a card is worth one number of points.
3. Find them in one pass, with a loop that carries its proof.
4. Read lines whose columns are aligned with spaces, by printing them back.

Today's ideas:

- **An intersection as a description**: a list of exactly the things that are on both lists, each once.
- **An equation that travels with a number**: a loop that doubles, and knows at every step what the number is.

Hitchhiker sections: §5 (`data`, `switch`), §9 (`Id`, `Prop`), §23 (erasure), §24 (loops and termination). Written for the released fable 0.48.1.

## 1. The rule

```fable
data Card { MkCard(id : Padded, winners : List<Padded>, mine : List<Padded>) }
function worth(matches : Nat) -> Int = switch matches { Z => 0; S(k) => switch k { Z => 1; S(j) => 2 * worth(k); }; }
```

`worth` is the puzzle's sentence: nothing for no match, one point for the first, and twice as much for each one after it. `Padded` is a number with the spaces in front of it, see section 4. `winning(c)` and `have(c)` are the two lists as natural numbers.

The matches are the numbers on both lists. The new [`lib/common.fab`](../../lib/common.fab) says so for lists of any type:

```fable
data InCommon<A>(xs : List<A>, ys : List<A>, both : List<A>) {
  MkInCommon(once : Distinct<A>[both], only : (x : A, m : Elem<A>[x, both]) -> OnBoth<A>(xs, ys, x), every : (x : A, h : OnBoth<A>(xs, ys, x)) -> Elem<A>[x, both])
}
```

`both` has nothing twice, holds only things that are on both lists, and holds all of them. There is no equality test in it and no order of search. The points of a card are a relation between the card and a number:

```fable
data Points(c : Card, v : Int) { MkPoints(both : List<Nat>, all : InCommon<Nat>(winning(c), have(c), both), is : Id<Int>[v, worth(lengthNat(both))]) }
```

**One answer.** Many lists fit `InCommon`, in different orders. They are all equally long:

```fable
erased function sameCommon<A>(xs : List<A>, ys : List<A>, us : List<A>, vs : List<A>, a : InCommon<A>(xs, ys, us), b : InCommon<A>(xs, ys, vs)) -> Id<Nat>[lengthNat(us), lengthNat(vs)] =
```

This is the pigeonhole principle, used twice (`fits`, from 2025 Day 4): `us` has nothing twice and all of it is in `vs`, so it is no longer than `vs`, and the other way round. The proof uses `once`, `only` and `every`. From it follows `onePoints`: a card is worth one number of points.

## 2. A number that is there twice

The puzzle doesn't say what happens if you have the same number twice. "Which of the numbers you have appear in the list of winning numbers" can be a question about numbers (one match) or about places in your list (two). We read it as numbers.

No card of the input repeats a number in either list, so the answer doesn't depend on this. That is a theorem as well:

```fable
erased function countPlaces(c : Card, once : Distinct<Nat>[have(c)]) -> Points(c, worth(lengthNat(filter<Nat>(wins(c), have(c))))) =
```

If you have no number twice, then counting the places of your list where a winning number stands gives the points of the specification.

There is also a mistake that no input can show: taking the winning numbers for yours and yours for the winning ones. "On both lists" is symmetric, and `exchangedSame` proves that a card with its lists exchanged is worth as much.

## 3. The program

**The algorithm** is the plain one: look each of your numbers up among the winning numbers. That is 209 · 25 · 10, about 52,000 comparisons, and any cleverer structure would cost more than it saves. For long lists you would sort them, or use a hash set. A match is also looked up among the matches so far, so that a repeated number counts once.

The loop is `common` in the library. Its state is the list of what is `found` and what is still to do, and the invariant travels along as an erased argument:

```fable
data Sofar<A>(xs : List<A>, ys : List<A>, found : List<A>, rest : List<A>) {
  MkSofar(once : Distinct<A>[found], only : (x : A, m : Elem<A>[x, found]) -> OnBoth<A>(xs, ys, x),
    part : (x : A, m : Elem<A>[x, rest]) -> Elem<A>[x, ys], left : (x : A, h : OnBoth<A>(xs, ys, x)) -> Or(Elem<A>[x, found], Elem<A>[x, rest]))
}
```

The last field is the important one: whatever is in common is found already or still to come. At the end nothing is still to come, and `Sofar` becomes `InCommon` (`atEnd`). There are three steps, one per outcome of the two tests, and each has its lemma: `loses`, `repeats` and `matches`.

A number that is wrongly passed over makes the count too small, so the test must be right when it says no. `SameValue` asks for both directions, and `samePadLaw` has them from [`lib/padded.fab`](../../lib/padded.fab), which gets them from the comparison of binary numbers.

**Doubling.** The program shouldn't call `worth`, which isn't a loop. It doubles an accumulator:

```fable
data Worth(n : Nat) { MkWorth(v : Int, erased is : Id<Int>[v, worth(n)]) }
function doubled(k : Nat, erased m : Nat, v : Int, erased e : Id<Int>[v, worth(S(m))]) -> Worth(shift(k, S(m))) = switch k {
  Z => MkWorth(v, e);
  S(j) => doubled(j, S(m), 2 * v, cong((z : Int) => 2 * z, e));
}
```

We could have written the loop first and then proven that it equals `worth`. That is an equation between two recursive functions, a shape the checker often gives up on (2024 Day 2). Here v comes with the equation that says what it is, and one step takes `v = worth(S(m))` to `2 * v = worth(S(S(m)))`, which holds by computation. `shift(k, a)` counts k steps up from a, so the result type needs no arithmetic either. In the JavaScript only k and v are left.

**The sum** is `sumEvery` from [`lib/relsum.fab`](../../lib/relsum.fab) (2023 Day 2 part 2), and the theorem is about the text that is printed:

```fable
erased function reportOnly(cards : List<Card>, n : Int, s : SumsTo<Card>(Points)[cards, n]) -> Id<String>[report(cards), showInt(n)] =
```

Whatever number the pile is worth by the specification, the program prints it. `totalIs` says that there always is one. Nothing is tested at run time except the reading.

## 4. Columns

```
Card 3:  1 21 53 59 44 | 69 82 63 72 16 21 14  1
Card   1: 33 34 29 ...
```

The numbers are aligned to the right, and so are the card numbers: one column wide in the example, three in the input. We read by printing back (2026 Day 11), so the printer has to produce these very spaces. A fixed width would fit one of the two files only. So each number keeps the spaces in front of it:

```fable
data Padded { MkPadded(extra : Nat, num : Num) }
function padText(x : Padded) -> String = switch x { MkPadded(k, n) => spaces(S(k), numText(n)); }
```

There is always at least one space: `extra` counts those beyond the first. Without that, `4148` could be two numbers. The reader splits at every single space, and an empty piece means one more space before the next number (`padsGuess`). It isn't trusted: if it loses a number, the line doesn't print back and is refused.

Two `Padded` numbers are the same if their values are, whatever their spaces: `samePad` compares the binary values, so ` 7` and `07` match.

## 5. What the example can't tell

[`reference/mistakes.py`](reference/mistakes.py) runs 20 wrong rules on the example and on the input. Nine of them print 13:

| Rule | example | input |
|---|---|---|
| right | 13 | 22897 |
| a number that you have twice, or that wins twice, or each pair of equal numbers counts (three rules) | 13 | 22897 |
| the two lists exchanged | 13 | 22897 |
| 8 points at most | 13 | 913 |
| the first five winning numbers only | 13 | 956 |
| the first eight numbers that you have only | 13 | 457 |
| a winning number that is part of the text of a number you have (`1` in `14`) | 13 | 23838 |
| the card's ID is a winning number too | 13 | 26104 |
| a card without a match is worth 1 | 15 | 22936 |
| the first match is worth 2 | 26 | 45794 |

And these are changes to our own files:

| Change | What happens |
|---|---|
| the program's first match is worth 2 | refused in `worthOf` |
| the program adds 2 instead of doubling | refused in `doubled` |
| the program's card without a match is worth 1 | refused in `worthOf` |
| the program looks up winning numbers in your list | refused in `matches`: right number, wrong theorem |
| `common` doesn't look among the matches so far | refused in `commonFrom` |
| `samePad` compares the spelling, so 7 isn't 07 | refused in `samePadSound` |
| `padsGuess` loses the last number | checks, and every line is refused when it runs |
| the first match is worth 2, in the specification and the program | refused by the pins only; without them it prints 26 and 45794 |
| the lists exchanged in the printer and the reader | refused by the pins only; without them it prints 13 and 22897 |

The second one, as the checker says it:

```
type error: cannot unify Id<Int>[2*v, 2*(switch m { Z => 1; S(j) => 2*worth(m); })] with Id<Int>[v+2, worth(S(S(m)))]
```

The proofs hold the program to the specification, and only the pins hold the specification to the puzzle. The puzzle names the matches of each card, so we pin those and not only the points: `pileLines`, `pileMatches`, `pilePoints` and `pileTotal`. `twice` pins our reading of section 2.

## 6. Running it

```
fable run 2023/day04/part1.fab 2023/day04/example    # 13
scripts/run.sh 2023 4 1                              # both bundles on the input, with times
scripts/build-js.py 2023/day04                       # rebuild js/ and results.md
python3 2023/day04/reference/part1.py 2023/day04/input
python3 2023/day04/reference/mistakes.py             # the table of section 5
python3 2023/day04/reference/sweep.py 600            # random piles
```

Both bundles take about 0.07 s on the input, node included, 0.3 s on ten copies of it and 1.6 s on a hundred. A card with 4,000 matches, whose value has more than 1,200 digits, takes 0.3 s, and a card with 100,000 winning numbers and one of yours less than a second. The look-ups are quadratic, though: a card with 15,000 numbers in each list, all of them matches, takes 10 s. No list is too long for the stack: every function on that path is a loop. `fable check` takes about 11 s.

The sweep compared 600 random piles with the reference: 476 numbers and 124 refusals, all the same. Its numbers come from a small range, so that repeated ones are common: counting a number twice that you have twice would have changed 174 of the 476.

To try: make `worth` triple instead of double, in the specification only, and see where the program is refused.

## What is *not* proven

- **The specification**: that `InCommon`, `worth` and the sum are what the puzzle means. The example's matches and points are pinned.
- **That a repeated number is one match.** It is our reading. The input has no such card.
- **That the printer is the puzzle's grammar.** The six lines of the example are pinned. That no two cards print alike isn't proven either.
- **Reading the file and splitting it into lines**: `stringSplit` isn't evaluated in types.
- **Which line a refusal names.** The program looks for the first line that doesn't print back. The cases and the sweep check it.
- **Numbers with thousands of digits** overflow node's stack while they are read into binary (2023 Day 2): a crash, not a wrong number.
- **The compiler**, and node.
