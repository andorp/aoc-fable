# 2024 Day 13: Claw Contraption. Two equations, and every plan bounded at once

[Part 1](#1-the-question-as-a-type) below, [Part 2](#part-2) after it.

**Puzzle.** Each claw machine has two buttons, A (3 tokens) and B (1 token), that move the claw by fixed steps along X and Y, and one prize. The
claw must stop exactly above it. What is the smallest number of tokens that wins as many prizes as possible? In the example two of four
machines can be won, for 280 and 200 tokens: **480**.

Our input has 320 machines, steps between 11 and 99, prizes up to 19,689. The Python reference ([`reference/part1.py`](reference/part1.py)) tries
all 101 · 101 pairs of 0 to 100 presses for each machine and gives **37680**; 169 machines can be won, and none needs more than 99 presses.

**Plan.**

1. State the question as the puzzle asks it, about the whole arcade: a plan says how often each button of each machine is pressed; the best
   plan wins the most prizes, and is the cheapest that does. There is no bound on the presses, so this is a type, never run.
2. Solve each machine with Cramer's rule, a few multiplications and two divisions, and test the result in binary.
3. Prove that a passed test says something about *every* pair of numbers of presses: "this is the cheapest way", or "there is none".

Today's ideas:

- **A question about all plans, taken apart machine by machine.** "As many prizes as possible" and "the fewest tokens" are two bounds over every
  plan. Two lemmas (`skip`, `win`) say how a verdict on one machine changes both.
- **Subtraction-free algebra.** Cramer's rule is full of differences, and naturals cut them at 0. Written as sums, one lemma (`elim`) serves both
  unknowns and both signs of the determinant, by exchanging its arguments.
- **Trading as an induction.** With two parallel buttons a prize can have many winning ways. Trading presses of the dearer button away never costs
  more, so only a few ways need to be looked at.

## 1. The question as a type

The rule for one machine is the puzzle's own arithmetic, "80\*94 + 40\*22 = 8400", on each axis:

```fable
function lands(a : Nat, b : Nat, stepA : Num, stepB : Num, prize : Num) -> Bool =
  natEq(natAdd(natMul(a, numValue(stepA)), natMul(b, numValue(stepB))), numValue(prize))
```

`Num` ([`lib/decimal.fab`](../../lib/decimal.fab)) is a number as written, its digits, with its binary value beside it; `numValue` is what the digits mean.
`wins(m, a, b)` asks for both axes, and `price(a, b)` is 3a + b.

The question is about all the machines, so a plan covers all of them. Its type is indexed by the list, so a plan for another list, or one that
forgets a machine, can't be written:

```fable
data Plan[ms : List<Machine>] {
  Home -> Plan[Nil]
  | Play<m : Machine, rest : List<Machine>>(a : Nat, b : Nat, more : Plan[rest]) -> Plan[Cons(m, rest)]
}
```

`prizes(ms, plan)` counts the machines it wins, `tokens(ms, plan)` adds up all its presses, also those that win nothing. The question then reads:

```fable
data Best(ms : List<Machine>, k : Nat, n : Nat) {
  MkBest(plan : Plan[ms], won : Id<Nat>[prizes(ms, plan), k], spent : Id<Nat>[tokens(ms, plan), n],
    most : (q : Plan[ms]) -> IsTrue(natLeq(prizes(ms, q), k)),
    fewest : (q : Plan[ms], e : Id<Nat>[prizes(ms, q), k]) -> IsTrue(natLeq(n, tokens(ms, q))))
}
```

Some plan wins k prizes for n tokens; no plan wins more; none that wins k is cheaper. We could have written "the sum of the cheapest price of each
winnable machine" instead. That is what the program computes, but it is already an answer to the question, with an argument behind it. Here that
argument is a proof.

A specification with "best" in it should allow one answer. `onePrizes` and `oneTokens` prove it: two `Best` results for the same machines have
the same k and the same n, because each is at least as good as the other.

**The 100 presses.** "You estimate that each button would need to be pressed no more than 100 times" is an estimate, not a rule of the machines, so
`Best` doesn't mention it. The program checks it instead: if a cheapest way needs more than 100 presses of a button, the output says so
([`cases/over-100`](cases/over-100) prints `700 (over the estimate of 100 presses of a button: 1 of the cheapest ways)`). On our input nothing does, so both
readings give the same number.

## 2. From one machine to all of them

A verdict on one machine is a statement about every x and y:

```fable
data Verdict(ax : Num, ay : Num, bx : Num, by : Num, px : Num, py : Num) {
  Cheapest(a : Bin, b : Bin, erased won : IsTrue(above(ax, ay, bx, by, px, py, toNat(a), toNat(b))),
    erased least : (x : Nat, y : Nat, h : IsTrue(above(ax, ay, bx, by, px, py, x, y))) -> IsTrue(natLeq(price(toNat(a), toNat(b)), price(x, y))))
  | Lost(erased none : (x : Nat, y : Nat, h : IsTrue(above(ax, ay, bx, by, px, py, x, y))) -> Absurd)
}
```

`Lost` needs a proof as much as `Cheapest` does. A machine wrongly called lost adds nothing to the total, and nobody would notice.

`skip` takes a `Lost` machine and a `Best` for the rest, and gives a `Best` with the same k and n. `win` takes a cheapest way and gives k + 1 and
its price more. The one step that needs care is in `win`: a plan with k + 1 prizes must win *this* machine, since the rest gives at most k. That is
why `most` is needed to prove `fewest`, and why the question must be asked about both numbers together.

`playAll` goes through the machines from the last to the first with a tail call, which the compiler emits as a `while (true)` loop. The proofs are erased: the bundles never build a `Best`, and a `Lost` is a bare constant. (Since part 2 the file exports its specification, and `--opt` keeps what is exported, called or not.)

## 3. Cramer's rule without subtraction

**The naive way** tries every pair of presses: 10,201 per machine, 3.3 million for the input. That is fast enough here (0.2 s in Python with the
bound of 100). Without the bound there are up to prize / step values for each button, and the cost grows with the distance of the prize.
**Cramer's rule** costs the same for every distance. With a·ax + b·bx = px and a·ay + b·by = py,

    a · (ax·by − ay·bx) = px·by − py·bx        b · (ax·by − ay·bx) = py·ax − px·ay

If the determinant ax·by − ay·bx isn't 0, there is at most one (a, b), and it exists if both divisions come out exact and not negative.

In naturals 3 − 5 is 0, so we don't subtract. With the determinant d given by ax·by = ay·bx + d, the first equation is a sum on each side:

```fable
erased function elim(ax : Nat, ay : Nat, bx : Nat, by : Nat, px : Nat, py : Nat, d : Nat, det : Id<Nat>[natMul(ax, by), natAdd(natMul(ay, bx), d)],
    x : Nat, y : Nat, onX : Id<Nat>[natAdd(natMul(x, ax), natMul(y, bx)), px], onY : Id<Nat>[natAdd(natMul(x, ay), natMul(y, by)), py])
    -> Id<Nat>[natAdd(natMul(x, d), natMul(py, bx)), natMul(px, by)] =
```

It is new in [`lib/cramer.fab`](../../lib/cramer.fab). The equation for b is the same lemma with A and B, and X and Y, exchanged (`forB`). If ax·by is the *smaller*
product, `turn` exchanges X and Y of the whole machine, which changes neither the presses nor the price.

What is left is one unknown, v·d + low = high, and a test that no v solves it:

```fable
function misses(d : Bin, low : Bin, high : Bin, q : Bin, r : Bin) -> Bool =
  binLt(high, low) ? true : (isZero(d) ? not(binEq(low, high)) : both(not(isZero(r)), both(binLt(r, d), sumIs(high, mul(q, d), add(low, r)))))
```

High is below low; or d is 0 and they differ; or dividing leaves a remainder r between 0 and d. The quotient q and the remainder r come from plain `Int`
`/` and `%` and are not trusted. `missNever` proves that a passed test excludes every v, from the uniqueness of quotient and remainder
([Day 7](../day07/README.md)'s `remZero`). If neither equation misses, the two quotients are the presses, and `winTest` checks them against the
machine itself.

"Cheapest" then costs nothing more: `onlyWay` shows that any other winning way has the same a and the same b.

All of this is done in binary (`Bin`, [`lib/bin.fab`](../../lib/bin.fab)), with proven `add`, `mul` and comparisons, and the statements are about `Nat`. A natural of
the size of the products (two million) is never built.

## 4. Two buttons that point the same way

With determinant 0, both buttons move the claw along one line, and there may be many winning ways. Then "the cheapest way" is a real choice. Our input has no
such machine, but it is a valid one, and the specification covers it, so the program settles it too.

First, the equations of section 3 still hold with d = 0. They then say that the prize lies on the line of the buttons, and `misses` refutes a machine
whose prize doesn't.

For the rest, take the smallest c and e such that c presses of A move the claw exactly as e of B. If e ≤ 3c, replacing c of A by e of B never costs
more. Repeat that, and a winning way with fewer than c presses of A is left, at most as dear as the one we started from. So it is enough to look at a = 0 … c − 1, and c is
at most a button's step, wherever the prize is. If e > 3c, trade B away instead. The induction is `trade` in `lib/cramer.fab`, for any goal:

- `small`: the goal holds at every solution with x < c (the program tests these rows with `misses` and `divides`);
- `back`: the goal holds before a trade if it holds after it (`tradeBack`, from the 3-to-1 price);
- then it holds at every solution.

The goal is "costs at least n" when a way was found, and `false` when none was, so one theorem gives both verdicts.

**What the sweep found.** Our first version tested only the rows and refused `A (6, 3), B (0, 0), prize (6, 39)`. X divides exactly (1 press) and so does Y (13 presses);
only the two together are impossible, and each row test looked at one axis. A refusal isn't a wrong answer, but no proof warns about it: a sound test may
refuse too much. [`reference/sweep.py`](reference/sweep.py) counts refusals separately, and `misses` at d = 0 closed the gap. The machine is now
[`cases/collinear-two-quotients`](cases/collinear-two-quotients).

## 5. Reading, and the pins

The parser is not trusted. `writeAll` prints the whole list of machines, and `readDoc` keeps the guess only if it prints back as the input, line by line
([2026 Day 11](../../2026/day11/README.md)'s idea). `X-3`, a missing empty line, or a machine cut short is a refusal without a line of code for it.

The pins at the end of the file run the specification on small cases: which number is A's, that both axes count, the example's prices (280, 200, and 480 for the
plan with both). The puzzle's `80*34 + 40*67 = 5400` was a pin at first. The checker counts to 5,400 in unary for it, and that took 10 s of `fable check`; the
small machine that replaced it takes none that we could measure.

## Running it

```
fable run 2024/day13/part1.fab 2024/day13/example     # 480
fable run 2024/day13/part1.fab 2024/day13/input       # 37680
scripts/run.sh 2024 13 1                              # both bundles, with timings
python3 2024/day13/reference/sweep.py                 # 2,400 random machines against the brute force
```

`fable check` takes about 9 s, and either bundle 0.05 s on the input. The work is linear in the number of machines: 32,000 of them (the input a hundred times) take
1.5 to 1.7 s. [`results.md`](results.md) has every case under `fable run` and both bundles.

## Try breaking it

Refused by the checker:

- **Hand `trivial` to the determinant** (`settle(…, d, trivial)`): `cannot unify Truth with IsTrue(detIs(ax, ay, bx, by, d))`.
- **Skip the test that the determinant isn't 0**: `cannot unify Truth with IsTrue(not(isZero(d)))`. With d = 0 "the only way" is false.
- **Accept any remainder in `misses`**, 0 included. The first error is only that `missBy`, which writes the test out, no longer matches it. Change it there too, and the
  error moves to the step that needs the dropped part: `cannot unify IsTrue(true) … with IsTrue(not(isZero(r)))`, in the call of `remZero`.
- **Check X only in `winTest`**, there and in `winOf`: `cannot unify IsTrue(true) … with IsTrue(sumIs(py.bin, mul(a, ay.bin), mul(b, by.bin)))`.
- **Trade at any rate** (the comparison dropped from `rateOk` and `tradeFrom`): refused where `tradeBack` needs it. **Try only half of the rows** (`half(c)` for `c`):
  `cannot unify IsTrue(below(…, half(c))) with IsTrue(below(…, c))`.
- **Forget to count a prize** (`MkAnswer(t.won, …)` for `inc(t.won)`): `cannot unify Best(…, toNat(inc(t.won)), …) with Best(…, toNat(t.won), …)`.
- **Swap the prices in `priceBin`**: `priceIs` fails. Swapped in `price` as well, the pin `firstPrice` fails.

Refused when the program runs:

- **A quotient one too large** (`quotHint`): `refused: a proposed number failed its test`.
- **Trade by the wrong rate** (`e <= c` for `e <= 3 * c`): the example and the input still give the right answers, since they have no parallel buttons.
  [`cases/collinear-b-cheaper`](cases/collinear-b-cheaper) is refused.

## What is *not* proven

- **The specification**: that `Best`, with `wins` and `price`, is what the puzzle asks. In particular, that the 100 presses are an estimate and not a limit.
- **The grammar**: that `line` and `writeOnto` print the machines as the puzzle writes them (pinned on two of the example's), and that no
  two lists print alike.
- **That the program always answers.** A test proven sound can still refuse. 4,800 random machines, over 2,000 of them collinear, gave no refusal.
  One refusal is deliberate: parallel buttons that need more than 10,000 rows ([`cases/too-many-rows`](cases/too-many-rows)). The rows are numbered in unary, so
  their cost is quadratic: about a second at 10,000 rows, and at 100,000, our first limit, no answer after 50 s. The puzzle's two-digit steps need fewer than 200.
- **Termination** of the plain helpers (`gcd`, `firstWay`), and the remark about more than 100 presses, which is plain code.
- **The compiler**, and `showInt`. `shownIs` proves that the text printed is `showInt` of the proven number.

# Part 2

**Puzzle.** Every prize is really 10,000,000,000,000 further away on both axes. Same question. For the example the answer is **875318608908**, for our input
**87550094242995**: 151 of the 320 machines can be won, with 10¹¹ to 4 · 10¹¹ presses of the more pressed button.

This is where the naive way ends: trying the presses would take up to 10¹² steps for one machine. Part 1's program needs no change. Cramer's rule takes the same few
multiplications, on numbers of about 50 bits instead of 21, and the 100 presses were never in the specification. What part 2 adds is one question: how do we
say "the same machines, with corrected prizes", and be sure that the answer is about those?

## 6. A number of the input, changed

Part 1 keeps each number as its digits (`Num`), because a numeral is a specification: what it is worth is Horner's rule, and the binary value beside it is proven.
A corrected prize has to be such a number too. We could compute it with `Int` and turn the text back into digits, but then the type would name whatever that
code returned.

So the digits are added as at school, column by column from the last with a carry. That is general, so it is in the library, [`lib/decadd.fab`](../../lib/decadd.fab):

```fable
function addLow(xs : List<Digit>, ys : List<Digit>, c : Bool) -> List<Digit> = switch xs {
```

`plusNum(x, y)` turns both numerals round, adds, and turns the result back. Its theorem is all that a user needs:

```fable
erased function plusNumIs(x : Num, y : Num) -> Id<Nat>[numValue(plusNum(x, y)), natAdd(numValue(x), numValue(y))] =
```

The proof has three parts. One column is a finite fact, 10 · 10 digits and two carries, so the checker evaluates all 200 cases (`columnIs`). A column in front of a sum is
algebra on `Nat` (`columnStep`). The two reversals are accounted for by `low(ds)`, the number that ds writes last digit first: `lowReverse` and `reverseLow` are inductions whose
every step is `Refl`, because `low` is written in the same shape as Horner's rule.

## 7. The corrected machines, and the same answer type

```fable
function corrected(far : Num, m : Machine) -> Machine = switch m { MkMachine(ax, ay, bx, by, px, py) => MkMachine(ax, ay, bx, by, plusNum(far, px), plusNum(far, py)); }
```

`corrected` is part of the specification, and it calls a function with a carry in it, so it isn't obviously the puzzle's sentence. A theorem says what it means:

```fable
erased function correctedMeans(far : Num, m : Machine, a : Nat, b : Nat) -> Id<Bool>[wins(corrected(far, m), a, b), landsFurther(far, m, a, b)] = switch m {
```

`landsFurther` is the sentence itself: a·ax + b·bx is far + px, and the same on Y. Whoever trusts that needn't read the adder.

The rest is part 1's `certify` on another list, and the type says on which:

```fable
function fewestTokens(far : Num, ms : List<Machine>) -> Outcome(correctedAll(far, ms)) = certify(correctedAll(far, ms))
```

The distance is a parameter. `main` takes it as an optional second argument, so part 2's code also answers part 1:

```
fable run 2024/day13/part2.fab 2024/day13/input       # 87550094242995
fable run 2024/day13/part2.fab 2024/day13/input 0     # 37680
scripts/run.sh 2024 13 2
python3 2024/day13/reference/sweep.py 40 1 2          # 2,400 random machines, corrected by 10¹³ or by a small distance
```

**The size.** Both bundles take 0.08 s on the input and 0.4 s on ten times the input; `fable check` takes about 17 s, half of it part 1, whose pins it checks again. Parallel buttons are no harder either: the number of rows to try depends on the buttons and not on the prize
([`cases/diagonal`](cases/diagonal)).
The distance itself can be long: 10²⁴⁹⁹ (2,500 digits) gives the reference's answer in both bundles, and at 4,000 digits `binInt` overflows node's stack.

## 8. Try breaking it

- **Forget the correction** (`certify(ms)`): `cannot unify Outcome(ms) with Outcome(correctedAll(far, ms))`. Printing the answer as one about the uncorrected list
  is refused in the same way, `cannot unify Answer(correctedAll(far, read.doc)) with Answer(read.doc)`.
- **Correct X only**: `correctedMeans` no longer holds. With the pins in place the checker reports the pin `firstMoved` instead: a failing pin hides the failing proof.
- **Lose a carry** in `addLow`: `addLowIs` fails at that column. A carry from 9 on (`>= 9` for `>= 10`): the case D0, D8 with a carry in `columnIs` fails, 19 against 9.
- **One zero less in the distance**: only the pin `furtherWritten` fails. A constant copied from the puzzle has nothing else to be compared with.

## What part 2 adds to the unproven

- **The distance**: that `further` is the puzzle's number, pinned as its text.
- **`landsFurther`**, the sentence that says what a corrected machine is.
- That the program's optional second argument is used as given is plain code. Anything that isn't digits is refused.
