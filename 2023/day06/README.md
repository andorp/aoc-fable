# 2023 Day 6: Wait For It. Two neighbours settle a whole race

**Puzzle.** A toy boat gains one millimeter per millisecond of speed for each millisecond that you hold its button, but the button costs time: in a race of 7 ms, a hold of 2 leaves 5 ms at speed 2, so 10 mm. In how many ways (whole milliseconds) can you beat the record of each race? Multiply the numbers. In the example they are 4, 8 and 9: **288**.

Our input has four races of at most 80 ms. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **512295**. Part 2 has its own section below.

**Plan.**

1. Write the rule as the puzzle tells it, and the count as "exactly the holds that win".
2. Prove that the winners lie side by side around the middle, with one lemma and no square root.
3. Find the first winner with a binary search that returns its own proof.
4. Multiply, with a theorem that a list of races has one product.

Today's ideas:

- **A binary search that needs no trust and no monotonicity**: "no" at one end and "yes" at the other is an invariant, and it ends at two neighbours.
- **One lemma for both sides of a hill**: of two splits of the same time, the more even one goes at least as far.

Hitchhiker sections: §5 (`data`, `switch`), §9 (`Id`, `Prop`), §23 (erasure), §24 (loops and termination). Written for the released fable 0.48.1.

## 1. The rule

```fable
data Race { MkRace(time : Padded, record : Padded) }
function distance(time : Nat, hold : Nat) -> Nat = natMul(hold, natSub(time, hold))
function wins(r : Race, hold : Nat) -> Bool = natLt(recordOf(r), distance(timeOf(r), hold))
function Beats(r : Race) -> (Nat) -> Prop = (hold : Nat) => IsTrue(wins(r, hold))
function Ways(r : Race, n : Int) -> Type = HowMany<Nat>(Beats(r), n)
```

"Speed times the time that is left", and "farther than the record", so a tie doesn't win. `HowMany(P, n)` (2025 Day 4) says that n things have the property P: there is a list of exactly these, each once. The program never builds that list.

`natSub` stops at 0, so a hold longer than the race goes 0 mm and never beats anything. That is why the rule doesn't have to say "at most the time".

The puzzle multiplies the numbers. [`lib/relproduct.fab`](../../lib/relproduct.fab) (new) says "n is the product of the numbers that a relation gives to the elements", and that there is one such n:

```fable
function Margin(races : List<Race>, n : Int) -> Type = ProductOf<Race>(ways())[races, n]
```

## 2. The winners lie side by side

Trying every hold is O(t) per race. For 80 ms that is nothing, and brute force would have been a fine answer. But the times are numerals of any length, and a count that walks through a race of twelve billion milliseconds doesn't end soon (`cases/long-race`).

The school answer is the quadratic formula. It needs square roots, and doubles get them wrong: with ties, as in the example's third race, where rounding the roots inwards prints 352 for the example, and with long numbers (`cases/longer-than-a-double` has 141421356237310 ways, and the formula in doubles gives 140737488355327). We don't need a root, only this, from [`lib/evener.fab`](../../lib/evener.fab) (new):

```fable
erased function evener(a : Nat, b : Nat, c : Nat, d : Nat, same : Id<Nat>[natAdd(a, b), natAdd(c, d)], ac : IsTrue(natLeq(a, c)), ad : IsTrue(natLeq(a, d)))
    -> Id<Bool>[natLeq(natMul(a, b), natMul(c, d)), true] = evenerOf(a, b, c, d, natSub(c, a), same, subRest(a, c, ac), ad)
```

If a + b = c + d and a is at most both c and d, then ab ≤ cd: a rectangle with a given perimeter grows as it gets closer to a square. The proof puts c = a + k, so b = k + d, and compares ak + ad with kd + ad.

Holding for h with r = t − h left is the rectangle h · r. Suppose a hold of j doesn't win, j + 1 does, and j + 1 is at most half of the time. Then:

- a hold of at most j is less even than j, so it doesn't win (`atLeast`);
- a hold that *leaves* at most j is the same rectangle turned round, so it doesn't win either (`atMost`);
- every hold from j + 1 to t − (j + 1) is at least as even as j + 1, so it wins (`inBetween`).

`c` and `d` have no order in the lemma, so the rising side and the falling side are the same proof. And if half of the time doesn't win, nothing does (`noneAt`): of h and r, one is at most half.

So the winners are the numbers from j + 1 to t − (j + 1), and there are t − 2j − 1 of them. [`lib/stretch.fab`](../../lib/stretch.fab) (new) turns "P holds exactly from a to b" into a `HowMany`.

## 3. A test without a subtraction

The program computes in binary (`Bin`, 2026 Day 8). h · (t − h) > d has a subtraction, and h · t > d + h · h says the same without one:

```fable
function far(t : Nat, d : Nat) -> (Nat) -> Bool = (h : Nat) => natLt(natAdd(d, natMul(h, h)), natMul(h, t))
function farBin(t : Bin, d : Bin) -> (Bin) -> Bool = (h : Bin) => binLt(add(d, mul(h, h)), mul(h, t))
```

`farBinIs` proves that the two are *equal*, not only that a "yes" is right: the search uses its "no" as well. `farIs` proves that `far` asks the puzzle's question.

## 4. A binary search that brings its proof

The usual worries about a binary search are the middle, the ends and the loop's exit. Here they are in the type ([`lib/bisection.fab`](../../lib/bisection.fab), new):

```fable
data Turn(P : (Nat) -> Bool, top : Nat) {
  MkTurn(at : Bin, erased no : Id<Bool>[P(toNat(at)), false], erased yes : Id<Bool>[P(S(toNat(at))), true], erased inside : Id<Bool>[natLeq(S(toNat(at)), top), true])
}
```

A `Turn` is a number where P fails, with the next one where it holds. `turnBetween` starts with a `lo` where P fails and a `hi` where it holds, and keeps both facts as erased arguments. It recurses on the *distance* between them, a binary number:

- an even distance 2h has one middle, and one of the halves has the two answers at its ends;
- an odd distance 2h + 1 has two neighbours in the middle. Either they are the turn, or one of the parts of length h has the two answers;
- at distance 0, `lo` and `hi` are one number with two answers, a contradiction (`noGap`).

In every case the distance loses its lowest bit. So the recursion is structural, there is no fuel, and there are at most two tests per bit. This arm is the whole step for an odd distance that isn't settled by its lower middle:

```fable
      Fails(m) => turnBetween(P, test, is, top, h, inc(add(h, lo)), hi, upperNext(h, lo, hi, e), meant(P, test, is, inc(add(h, lo)), false, m), yes, t);
```

**Nothing is assumed about P.** A binary search is usually said to need a monotone property. It needs that only to find *the* turn. It finds *a* turn for any property, and section 2 shows that for our races one turn below the middle settles everything.

The program is then short. `highBits(t)` is t without its lowest bit, half of the time:

```fable
function count(t : Bin, d : Bin) -> Count(toNat(t), toNat(d)) = switch decideBool(farBin(t, d)(highBits(t))) {
  Fails(no) => MkCount(0, noneHowMany<Nat>(Farther(toNat(t), toNat(d)), (h, b) =>
```

In the optimized JavaScript the search is a `while (true)` with three variables, and the count is `binInt(t) - 2n * binInt(turn.at) - 1n`. There is no run-time check and no refusal, except for the reading.

## 5. The product

```fable
data ProductOf<A>(V : (A, Int) -> Type)[xs : List<A>, n : Int] {
    NoFactors -> ProductOf<A>(V)[Nil<A>, 1]
  | Factor<x : A, xs : List<A>, v : Int, n : Int>(has : V(x, v), rest : ProductOf<A>(V)[xs, n]) -> ProductOf<A>(V)[Cons<A>(x, xs), v * n]
}
```

The checker knows no laws of `*` on `Int`: `a * b` and `b * a` are different to it. For sums a loop from the front was no problem (2023 Day 1). For products it would multiply in another order than the relation. So `productEvery` walks the *reversed* list and puts one factor in front at each step, which is exactly the constructor `Factor`.

`reportOnly` is the theorem about the printed text: whoever counts the ways correctly and multiplies them gets the number that is printed.

## 6. What the example can't tell

[`reference/mistakes.py`](reference/mistakes.py) runs 16 wrong rules and formulas. The example is a good one: its third race has a tie at both ends, and only two of the mistakes survive it. Our input is weaker, with five:

| mistake | example (288) | input (512295) | refused by |
|---|---|---|---|
| a tie wins | 352 | right | |
| roots rounded inwards | 352 | right | |
| roots both rounded down | 320 | right | |
| roots rounded outwards, minus one | right | right | `cases/tie-at-the-top` |
| races that can't be won left out | right | right | `cases/nobody-can-win` |

The last one is a question about the puzzle: a race with 0 ways makes the product 0. That is what "multiply these numbers together" says.

What the checker says to some changes of the program (with the examples deleted, since a failing example hides other errors):

| change | first error |
|---|---|
| `binLeq` for `binLt` in the test | `cannot unify Id<Bool>[binLt(add(d, mul(h, h)), mul(h, t)), …] with Id<Bool>[farBin(t, d)(h), …]` |
| the count without the `- 1` | `cannot unify HowMany<Nat>(…, binInt(t)-2*binInt(j)-1) with HowMany<Nat>(…, binInt(t)-2*binInt(j))` |
| the start test at a quarter of the time | `cannot unify Id<Bool>[farBin(t, d)(highBits(highBits(t))), false] with Id<Bool>[farBin(t, d)(highBits(t)), false]` |
| the search goes on in the wrong half | `cannot unify Id<Nat>[toNat(add(h, lo)), natAdd(toNat(h), toNat(lo))] with Id<Nat>[toNat(add(h, lo)), natAdd(toNat(h), toNat(add(h, lo)))]` |
| the search forgets the upper middle | `cannot unify Id<Nat>[hi, natAdd(toNat(h), toNat(inc(add(h, lo))))] with Id<Nat>[hi, natAdd(toNat(h), toNat(add(h, lo)))]` |
| the product starts at 0 | `cannot unify ProductOf<A>(V)[Nil<A>, 1] with ProductOf<A>(V)[Nil<A>, 0]` |
| a tie wins, in the rule only | `cannot unify HowMany<Nat>(Farther(padValue(t), padValue(d)), n) with ways()(MkRace(t, d), n)` |

We also let a tie win *everywhere*, in the rule, the test and the lemmas. It is still refused, at `inTime`: `cannot unify IsTrue(natLeq(d, Z)) with IsTrue(false)`. With a record of 0, a hold longer than the race goes 0 mm and ties, so the winners would have no end. The shortcut of section 1 is right for "farther" only. The example `thirdWins` refuses the rule by itself: holds of 10 and 20 give exactly 200.

The two labels exchanged, in the printer, pass every proof. The example's two lines (`examplePaper`) hold them.

## Part 2: one race, badly kerned

**Puzzle.** The spaces between the digits mean nothing. The example's paper says `71530` and `940200`, one race with **71503** ways to win. Our input's race lasts 8 digits of milliseconds, and the reference ([`reference/part2.py`](reference/part2.py)) gives **36530883**, by the formula and by trying every hold (4 s in Python).

The race is new only in its size, and part 1's `count` was proven for a race of any size, with O(log t) tests. So the algorithm, its proof and its certificate stay as they are: `part2.fab` imports `count` and says what the paper means now.

### 8. The spaces are part of the value

Part 1 read a paper as races, one per column. Now the columns mean nothing either: `Time:71530` over `Distance: 9 4 0 2 0 0` is a paper of part 2, and part 1 refuses it (`cases/uneven-pieces`). So a line is a list of marks, digits and spaces as they stand there, and the puzzle's sentence is a function on it:

```fable
data Mark { Space | Dig(d : Digit) }
data Sheet { MkSheet(times : List<Mark>, records : List<Mark>) }
function ignoring(ms : List<Mark>) -> List<Digit> = switch ms {
```

We could have deleted the spaces from the text and read what is left. Then the printing back (2026 Day 11) would have compared with a text that the program had changed first, and the step that the puzzle is about would have been outside of the specification. This way the file is printed back character by character, and "ignore the spaces" is a line that a type mentions:

```fable
function timeOn(s : Sheet) -> Nat = switch s { MkSheet(ts, ds) => numeral(ignoring(ts)); }
function Winning(s : Sheet) -> (Nat) -> Prop = Farther(timeOn(s), recordOn(s))
data Ways(s : Sheet) { MkWays(n : Int, erased ok : HowMany<Nat>(Winning(s), n)) }
```

`Farther` is part 1's rule. Doubles would still do for our input and the example: the four formulas of section 6 print the right numbers there. On `cases/long-when-joined`, with 25 digits of ways, rounding the roots inwards is wrong from the 16th digit on. The program runs `count` on the digits read in binary, and `binFromSound` (`lib/decimal.fab`) says that these are the same two numbers:

```fable
function waysOn(s : Sheet) -> Ways(s) = switch s { MkSheet(ts, ds) => onSheet(ts, ds, count(binNum(ignoring(ts)), binNum(ignoring(ds)))); }
```

`reportOnly` is again the theorem about the printed text. A line with no digit at all is refused (`cases/no-digit`). That is a message, not a proof: the specification would read it as 0.

### 9. Pins on large numbers

`samePaper` says that the sheet of part 2 prints as part 1's example, so both parts read the same paper. The two large numbers took more care. Our first pins named them as `binNum(ignoring(sheet.times))`, and the one for the 71503 ways wasn't finished after 80 s of CPU time on top of the file's 33: we think that the checker reads the digits again at every use. With the two numbers written out in binary, `71503` costs about 9 s, and one more pin says that these are the sheet's numbers.

```fable
const inBinary : Id<List<Bin>>[Cons(binNum(ignoring(sheet.times)), Cons(binNum(ignoring(sheet.records)), Nil)), Cons(theTime, Cons(theRecord, Nil))] = Refl;
const exampleWays : Id<Int>[numberOf(toNat(theTime), toNat(theRecord), count(theTime, theRecord)), 71503] = Refl;
const smallWays : Id<Int>[waysOn(small).n, 8] = Refl;
```

`smallWays` runs the whole answer, on `1 5` over `4 0`: with the spaces ignored it is part 1's second race. The puzzle's first winning hold, 14, is pinned with 13. Its last one, 71516, isn't: a pin of the four holds 13, 14, 71516 and 71517 took about 20 s, which every `fable run` would pay, and 14 with 71503 ways side by side gives it.

What the checker says to changes of part 2 (without the pins, where nothing else is said):

| change | refused by |
|---|---|
| time and record exchanged in the call of `count` | `cannot unify Count(toNat(binNum(ignoring(ds))), toNat(binNum(ignoring(ts)))) with Count(toNat(binNum(ignoring(ts))), …)` |
| the number plus one | `cannot unify HowMany<Nat>(…, n) with HowMany<Nat>(Winning(MkSheet(ts, ds)), n+1)` |
| the number plus one, only where it is printed | `cannot unify Id<String>[showInt(waysOn(s).n), showInt(n)] with Id<String>[report(s), showInt(n)]` |
| only the first piece of each line counts | nothing: `ignoring` is the specification. The pin `oneTime` refuses it |
| the labels exchanged | nothing. The pin `samePaper` refuses it |

## 10. Running it

```
fable run 2023/day06/part1.fab 2023/day06/example    # 288
fable run 2023/day06/part2.fab 2023/day06/example    # 71503
scripts/run.sh 2023 6                                # both bundles of both parts on the input, with times
JOBS=6 scripts/build-js.py 2023/day06                # rebuild js/ and results.md
python3 2023/day06/reference/part1.py 2023/day06/input
python3 2023/day06/reference/part2.py 2023/day06/input --by-hand
python3 2023/day06/reference/mistakes.py             # section 6
python3 2023/day06/reference/sweep.py 250 1          # random papers, both parts
```

Both bundles take about 0.03 s on the input, node included, 0.06 s with its races ten times in a row and 0.2 s with a thousand times. A race of n digits costs O(n³): O(n) tests with a multiplication each. Thirty digits take 0.1 s, a hundred digits 1.4 s, and we stopped one with 500 digits after more than a minute. `fable check` takes about 20 s. Part 2 takes less than 0.1 s on the input, 0.6 s with its digits ten times in a row (80 and 150 digits), and 30 s of `fable check`, of which 20 s are part 1.

The sweep compared 500 random papers (250 each for seeds 1 and 2) with the references, in both parts and both bundles, and found no difference. Part 1 gave 198 numbers and 302 refusals, since half of the papers are cut into pieces for part 2; part 2 gave 400 numbers and 100 refusals. 47 of part 1's numbers are 0, which says little, since one race that can't be won hides the others. The records are drawn at and next to real distances, so that ties are common: letting a tie win would have changed 94 papers in part 1 and 143 in part 2.

To try: replace `inc(add(h, lo))` by `add(h, lo)` in the arm quoted in section 4, and read which equation breaks.

## What is *not* proven

- **The specification**: that `distance`, `wins` and the product are what the puzzle means. The first race's eight distances, the ends of each race's winning holds, the numbers 4, 8 and 9 and the product are pinned. For part 2, that `ignoring` is what "ignore the spaces" means: the example's two numbers, its first winning hold and its 71503 ways are pinned.
- **That the printer is the puzzle's grammar.** The example's two lines are pinned. That no two papers print alike isn't proven either.
- **Reading the file and splitting it into lines and words**: `stringSplit` isn't evaluated in types. The numbers are safe, since they are printed back.
- **The running time.** That the search ends is checked. The number of its tests is read off the code, not proven.
- **Very long outputs and numerals** overflow node's stack: a product with 80,000 digits did, in `showInt`. A crash, not a wrong number.
- **The compiler**, and node.
