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

# Part 2

There are no points. A card with n matches wins one copy of each of the n cards below it, a copy wins what its original wins, and so on until nothing more is won. How many scratchcards are there in the end? For the example: **30**. Our input gives **5095824** ([`reference/part2.py`](reference/part2.py)).

The matches are part 1's, and so are the cards and their reading: `part2.fab` imports them. What is new is a process that makes millions of things out of 209, and the question what exactly is being counted.

Today's idea: **count histories**. Two copies of card 3 look the same. What makes them two is how you got them. So a scratchcard *is* the way you got it, and "how many scratchcards" is "how many ways".

## 7. What is a scratchcard?

Your copy of card 3 may come from your original card 1, or from your copy of card 2, which came from your original card 1. We write down which original it started with (as the number of cards above it), and then for every win how many cards were passed over. "Card 1, which won card 2, which won card 3" is the list `0 0 0`; "card 1, which won card 3" is `0 1`.

First the rule for one win. A card wins the card below it with j others in between if j is less than its number of matches:

```fable
prop Wins(c : Card, j : Nat) { MkWins(both : List<Nat>, all : InCommon<Nat>(winning(c), have(c), both), few : IsTrue(natLt(j, lengthNat(both)))) }
```

`both` is any list of the matches, as in part 1. Then the chains, in the new [`lib/onward.fab`](../../lib/onward.fab), for any things in a row that lead to some of the things behind them:

```fable
prop Onward<A>(leads : (A, Nat) -> Prop)[xs : List<A>, js : List<Nat>] {
    Stop<x : A, xs : List<A>>() -> Onward<A>(leads)[Cons<A>(x, xs), Nil<Nat>]
  | GoOn<x : A, xs : List<A>, j : Nat, js : List<Nat>>(l : leads(x, j), more : Onward<A>(leads)[dropNat<A>(j, xs), js]) -> Onward<A>(leads)[Cons<A>(x, xs), Cons<Nat>(j, js)]
}
```

`Stop`: the scratchcard in hand is this one. `GoOn`: it won the one that j others separate from it, and the story goes on from there. Two things follow from the shape:

- **A copy has the rule of its original**, since `GoOn` asks the same `leads` at every step. A copy is no other kind of thing.
- **There is nothing past the end of the table.** Both constructors need a card in front, `Cons(x, xs)`, so no history goes to a place without a card. The puzzle promises that this never comes up. We don't need the promise.

The scratchcards you own start with one of the originals, any of the `lengthNat(cards)` first cards:

```fable
function Scratchcard(cards : List<Card>) -> (List<Nat>) -> Prop = FirstBelow<Card>(wins(), lengthNat(cards), cards)
```

The answer is the n in `HowMany<List<Nat>>(Scratchcard(cards), n)` ([`lib/howmany.fab`](../../lib/howmany.fab), 2025 Day 4): a list of exactly these histories, each once, n long. For our input it has 5,095,824 elements. No program builds it; it is in the proof.

**Why lists of numbers, and not derivations?** A derivation of `Onward` contains the matches of each card as a list, and two orders of the same matches would make two derivations out of one scratchcard. We count the index, plain data (2025 Day 7 part 2 has the same reason). The relation only says which lists are histories.

## 8. From the last card up

Processing the scratchcards one by one, as the puzzle tells it, takes as many steps as there are scratchcards. That is fine for five million. But 70 cards with three matches each are 5 · 10¹⁸ ([`cases/tripling`](cases/tripling)).

The usual solution goes from the top and adds, for each card, its number of instances to the next n cards. We go from the bottom. How many histories *start* at a card? One that stops there, and all those that start at the next n cards:

    ways(card) = 1 + ways(first card below) + … + ways(n-th card below)

When we reach a card, everything below it is known. It is 209 cards times at most ten additions. The other direction would do as well, but this one follows the constructors: `Onward` takes a history apart at its beginning, so `Stop` is the 1 and `GoOn` is the sum.

The table is a `Suffixes` ([`lib/suffixes.fab`](../../lib/suffixes.fab), 2024 Day 19), whose entry for the rest of the pile from some card on is a number with its proof about *that* rest. The sum over the next n entries is a loop:

```fable
function addWays<A>(erased leads : (A, Nat) -> Prop, erased xs : List<A>, k : Nat, erased i : Nat, erased ys : List<A>, table : Suffixes<A>(WaysFrom<A>(leads))[ys], erased e : Id<List<A>>[dropNat<A>(i, xs), ys],
    n : Int, erased a : HowMany<List<Nat>>(FirstBelow<A>(leads, i, xs), n)) -> HowManyOf<List<Nat>>(FirstBelow<A>(leads, shift(k, i), xs)) = switch k {
```

Read the erased part as the invariant: n histories start at the first i cards of xs, and the table in hand is about the row from there on. One more step adds the m of the next card, and `oneFurther` proves it: the histories that start at one of the first i + 1 cards start at one of the first i, or at the one after them, never both, and those of the second kind are the m histories of that card with an `i` in front (`addHowMany` and `mapHowMany`). In the JavaScript, k, the table and n are left.

The same loop gives the final sum: it is `addWays` with all the cards in place of the next n.

The day has to supply one thing, how far each card reaches, as a number that is right in both directions:

```fable
data Leads<A>(leads : (A, Nat) -> Prop, x : A) {
  MkLeads(n : Nat, erased into : (j : Nat, h : IsTrue(natLt(j, n))) -> leads(x, j), erased outOf : (j : Nat, l : leads(x, j)) -> IsTrue(natLt(j, n)))
}
```

A count needs both: `into` alone would allow a number that is too small, `outOf` alone one that is too large. `copies` makes it from part 1's `matches`. For `outOf` we are given *some* list of all the matches and have to compare it with ours, and that they are equally long is part 1's theorem `sameCommon`, which we had proven to say that a card is worth one number of points.

There is no run-time test of the count. The theorem is about the printed text:

```fable
erased function reportOnly(cards : List<Card>, n : Int, h : HowMany<List<Nat>>(Scratchcard(cards), n)) -> Id<String>[report(cards), showInt(n)] =
```

## 9. Pins, and what the example can't tell

The puzzle says how many instances there are of each card: 1, 2, 4, 8, 14 and 1. Our table has other numbers, 15, 7, 4, 2, 1 and 1, since it counts by where a history starts and not by where it ends. We pin the puzzle's numbers as sums: a card wins only cards below it, so the first k cards alone make 1, 1 + 2, 1 + 2 + 4, … scratchcards.

```fable
const pileInstances : Id<List<Int>>[map((k : Nat) => ownedOf(takeNat(k, pile)), Cons(S(Z), Cons(S(S(Z)), Cons(S(S(S(Z))), Cons(S(S(S(S(Z)))), Cons(S(S(S(S(S(Z))))), Cons(S(S(S(S(S(S(Z)))))), Nil))))))),
  Cons(1, Cons(3, Cons(7, Cons(15, Cons(29, Cons(30, Nil))))))] = Refl;
```

We first tried to look at the list of histories itself (`owned(pile).ok.xs`, possible in a type) and count how many end at each card. The checker hadn't finished after 110 s, and for a pile of two cards with three histories, all written out, it had neither accepted nor refused after 90 s. Two short proofs show the encoding instead: `copyOfCopy` writes out the history `0 0 0`, and `notTheSecond` refutes that a card with one match wins the second card below it.

[`reference/mistakes2.py`](reference/mistakes2.py) runs ten misreadings. Seven of them print another number on the example already. These three print the right one on the example *and* on the input:

| the mistake | where it shows |
|---|---|
| a number that you have twice is two matches | [`cases/repeats`](cases/repeats), and part 1's pins |
| copies past the end of the table count | [`cases/past-the-end`](cases/past-the-end), and the pin `pastTheEnd` |
| "below" is taken by the number after `Card`, not by the order of the lines | [`cases/numbers-out-of-order`](cases/numbers-out-of-order), and `pastTheEnd`, whose cards all have number 1 |

The last two are readings of ours for piles that the puzzle doesn't have. Its cards are numbered in order and none wins past the end.

**Breaking it on purpose.** One mistake at a time, in a copy of the files:

| the change | what `fable check` says |
|---|---|
| `copies` gives one card more | ``cannot unify IsTrue(natLt(j, S(lengthNat<Padded>(found)))) with IsTrue(natLt(j, lengthNat<Padded>(found)))`` |
| the rule `Wins` allows one card more, the program doesn't | ``cannot unify IsTrue(natLt(j, S(lengthNat<Nat>(both)))) with IsTrue(natLt(j, lengthNat<Nat>(both)))`` |
| the card itself isn't counted (`m` for `1 + m`) | ``cannot unify HowMany<List<Nat>>(OnwardFrom<A>(leads, Cons<A>(x, xs)), 1+m) with HowMany<List<Nat>>(OnwardFrom<A>(leads, Cons<A>(x, xs)), m)`` |
| an empty table holds 1 | ``cannot unify HowMany<List<Nat>>(OnwardFrom<A>(leads, Nil<A>), 0) with HowMany<List<Nat>>(OnwardFrom<A>(leads, Nil<A>), 1)`` |
| the table is built from the wrong end | ``cannot unify Suffixes<A>(WaysFrom<A>(leads))[reverse<A>(xs)] with Suffixes<A>(WaysFrom<A>(leads))[reverse<A>(reverse<A>(xs))]`` |
| `report` prints one more | refused in `reportOnly` |
| one card more in the rule **and** in the program | refused by `pileInstances`; without the pins it checks, and prints a certified 61 for the example |

The last row is why the pins are there: the proofs say that the program follows the rule, not that the rule is the puzzle's.

## 10. Running part 2

```
fable run 2023/day04/part2.fab 2023/day04/example    # 30
scripts/run.sh 2023 4 2
python3 2023/day04/reference/part2.py 2023/day04/input
python3 2023/day04/reference/mistakes2.py 2023/day04/example 2023/day04/input 2023/day04/cases/*
python3 2023/day04/reference/sweep.py 600            # both parts
```

Both bundles take less than 0.1 s on the input, 0.3 s on ten copies of it and 1.6 s on a hundred; nearly all of that is part 1's look-ups. 20,000 cards take about 1.4 s, and 5,000 cards with ten matches each 0.4 s, with an answer of about 1,500 digits. `fable check` takes 24 s, of which part 1, imported and checked again, is 11.

The sweep ran 600 random piles through both parts: 466 numbers and 134 refusals, all as the references say, and all 466 also as counted by hand, one scratchcard at a time. Copies past the end would have
changed 288 of them, repeated numbers 82. Its cards are numbered in order, so the third misreading is held by the case and the pin only.

To try: let a card with a match win a copy of itself as well. What does `Onward` look like then, and why is there no n for `HowMany`?

## What is *not* proven in part 2

- **The specification**: that a scratchcard is its history, and that `Wins` and `Onward` are the puzzle's rule. The example's numbers for every card are pinned, as sums. That such a sum counts the instances of the first k cards is our explanation above, not a theorem.
- **The two readings** in the table of section 9: "below" is about the order of the lines, and past the end there is nothing to win.
- Everything in part 1's list about reading, refusals and the compiler holds here as well.
