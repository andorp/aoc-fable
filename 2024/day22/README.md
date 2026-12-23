# 2024 Day 22: Monkey Market. Two thousand steps of a random number generator, as one matrix of bits

**Puzzle.** Every buyer has a secret number. The next one comes from three operations: multiply by 64, divide by 32, multiply by 2048, and after each one mix the result into the number (exclusive or) and prune it (modulo 16777216). Add up the 2000th new number of
every buyer. The example, buyers 1, 10, 100 and 2024, gives **37327623**.

Our input has 2,397 buyers. The Python reference ([`reference/part1.py`](reference/part1.py)) makes all 4.8 million numbers and gives **20071921341**.

**Plan.**

1. Say the process in numbers: a product, a quotient, an exclusive or, a remainder. No bits, no algorithm.
2. Do it on registers of 24 bits, and prove that this is the process.
3. Prove that it commutes with exclusive or. Then 2000 evolutions are one matrix, and nobody makes them one by one.

Today's ideas:

- **A property of the step, used by the program.** `next(u xor v) = next(u) xor next(v)` is a theorem here, and the fast algorithm is right *because* of it.
- **A specification in one world, a program in another.** The puzzle speaks of numbers, the program has shifts. A few lemmas join them, one per operation.
- **No run-time check.** The program is proven for every list of buyers and every number of evolutions from one on.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`Id`), §19 (`Vec`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The specification

All four constants are powers of two, so we keep the exponents:

```fable
data Rule { MkRule(times : Nat, over : Nat, again : Nat, bits : Nat) }
const monkeys : Rule = MkRule(intToNat(6), intToNat(5), intToNat(11), intToNat(24));
```

Multiply (or divide), mix and prune is a sentence about two numbers, with the numbers in between as witnesses ([`lib/register.fab`](../../lib/register.fab), new):

```fable
data MulMixed(k : Nat, w : Nat, n : Nat, m : Nat) { MkMulMixed(x : Nat, mixed : IsXor(n, natMul(pow2(k), n), x), pruned : Rem(x, pow2(w), m)) }
data DivMixed(k : Nat, w : Nat, n : Nat, m : Nat) { MkDivMixed(q : Nat, x : Nat, divided : Quot(n, pow2(k), q), mixed : IsXor(n, q, x), pruned : Rem(x, pow2(w), m)) }
```

`IsXor`, `Quot` and `Rem` are [Day 17](../day17/README.md)'s. The process is three of these in a row, and a buyer's k-th new number is k processes in a row:

```fable
data Evolves(r : Rule, n : Nat, m : Nat) {
  MkEvolves(a : Nat, b : Nat, first : MulMixed(r.times, r.bits, n, a), second : DivMixed(r.over, r.bits, a, b), third : MulMixed(r.again, r.bits, b, m))
}
```

```fable
data After(r : Rule)[k : Nat, n : Nat, m : Nat] {
  Now<n : Nat>() -> After(r)[Z, n, n]
  | Then<k : Nat, n : Nat, m : Nat>(p : Nat, before : After(r)[k, n, p], last : Evolves(r, p, m)) -> After(r)[S(k), n, m]
}
```

`Totals(r, k)[buyers, sum]` adds up. `oneEvolves`, `oneAfter` and `oneTotal` prove that each of these allows one number only. That tests the specification: a forgotten `pruned`, say, would leave m free.

**Why the rule is a parameter.** `pow2(24)` is a unary number of 16 million constructors, and a checker that decides to compare two of them never comes back. Every definition and proof takes `r : Rule`, so 2 to the power `r.bits` stays an unknown. Only `main` and the pins say `monkeys`.

## 2. Registers

A register is a `Vec<Bool>[w]`, the lowest bit first. It has no room for bit 24, so pruning is what doesn't fit.

```fable
function shiftIn<w : Nat>(c : Bool, v : Vec<Bool>[w]) -> Vec<Bool>[w] = switch v { VNil => VNil; VCons(b, t) => VCons(c, shiftIn(b, t)); }
function shiftDown<w : Nat>(v : Vec<Bool>[w]) -> Vec<Bool>[w] = switch v { VNil => VNil; VCons(b, t) => snoc(t, false); }
```

`shiftIn` hands each bit to its neighbour, and the last one has no neighbour. The type says that nothing gets longer. `upBy(k, v)` and `downBy(k, v)` do k places, and mixing is

```fable
function mixUp<w : Nat>(k : Nat, v : Vec<Bool>[w]) -> Vec<Bool>[w] = regXor(v, upBy(k, v))
function mixDown<w : Nat>(k : Nat, v : Vec<Bool>[w]) -> Vec<Bool>[w] = regXor(v, downBy(k, v))
```

so the whole process is one line:

```fable
function next(r : Rule, v : Vec<Bool>[r.bits]) -> Vec<Bool>[r.bits] = mixUp(r.again, mixDown(r.over, mixUp(r.times, v)))
```

**From bits back to numbers.** `regVal(v)` is the number a register stands for, and `lowBits(w, b)` the w lowest bits of any binary number. The bridges:

| on bits | on numbers | lemma |
|---|---|---|
| `lowBits(w, b)` | the remainder modulo 2^w | `lowSound` |
| `regXor(u, v)` | the bitwise exclusive or | `regXorSound` |
| `downBy(k, v)` | the quotient by 2^k | `downSound` |
| `mixUp(k, lowBits(w, b))` | times 2^k, mixed into b, modulo 2^w | `upSound` |

The last one holds for a `b` of any length. The puzzle prunes after mixing, when the product may have 35 bits. The proof does that on unbounded numbers, and shows that the low bits of the result only depend on the low bits of `b`. As a bonus, a buyer whose first number is above 16777216 is no special case. The
puzzle doesn't say that there is none, and `cases/too-large-for-24-bits` has three.

## 3. The naive way, measured

Make every number: 2397 × 2000 × 3 mixes of 24 bits, about 10⁹ bit operations with the shifts one place at a time. This program is as easy to prove as ours, since `evolved` is all it needs. It takes **18.4 s** in the optimized bundle. (Python, with machine integers, takes 1.2 s.)

## 4. The process is linear

Take exclusive or as an addition. Shifting a sum is the sum of the shifted, bit by bit, and adding is adding. So

```fable
function Linear<n : Nat, w : Nat>(f : (Vec<Bool>[n]) -> Vec<Bool>[w]) -> Type = (u : Vec<Bool>[n], v : Vec<Bool>[n]) -> Id<Vec<Bool>[w]>[f(regXor<n>(u, v)), regXor<w>(f(u), f(v))]
```

holds of `next` (`nextLinear`, from one lemma per shift). Such a map is known from its values at the 24 registers with one bit set: every register is a sum of those. That is a matrix, with a column per bit ([`lib/xorlinear.fab`](../../lib/xorlinear.fab), new):

```fable
function columns<w : Nat>(n : Nat, f : (Vec<Bool>[n]) -> Vec<Bool>[w]) -> Vec<Vec<Bool>[w]>[n] = switch n {
  Z => VNil;
  S(k) => VCons(f(VCons(true, zeros(k))), columns<w>(k, (v : Vec<Bool>[k]) => f(VCons(false, v))));
}
```

```fable
function apply<n : Nat>(w : Nat, m : Vec<Vec<Bool>[w]>[n], v : Vec<Bool>[n]) -> Vec<Bool>[w] = switch m {
  VNil => zeros(w);
  VCons(c, rest) => switch v { VCons(b, t) => b ? regXor(c, apply(w, rest, t)) : apply(w, rest, t); };
}
```

**The theorem** is `columnsIs`: `apply(w, columns(n, f), v)` is `f(v)`, for every linear f. The induction is on the bits of v, *for all f at once*: the other columns belong to the map `v => f(0v)`, which is linear too, and is another f. For a first bit of 1, `f(1t) = f(10…0 xor 0t)`, and linearity splits it.

## 5. Matrix to the power 2000

Two evolutions are the product of the matrix with itself, four are that one squared. By the bits of the number of steps:

```fable
function matrixPower(w : Nat, steps : Bin, m : Vec<Vec<Bool>[w]>[w]) -> Vec<Vec<Bool>[w]>[w] = switch steps {
  BZ => columns<w>(w, (v : Vec<Bool>[w]) => v);
  B0(h) => matrixPower(w, h, compose<w, w>(w, m, m));
  B1(h) => compose<w, w>(w, m, matrixPower(w, h, compose<w, w>(w, m, m)));
}
```

This is the technique behind "the 10¹⁸-th Fibonacci number", over bits instead of numbers. `matrixPowerIs` proves that applying the power is taking the steps one at a time (`iter`, [`lib/iter.fab`](../../lib/iter.fab)). The induction halves the number of steps, and `iterTwice` says that 2n steps of f are n steps of "f twice".

2000 has 11 bits, so 11 squarings of 24 columns, at most 24 · 24 · 24 bit operations each: about 150,000. Then a buyer costs 24 columns of 24 bits, 1.4 million bit operations for all of them.

| | plain | `--opt` |
|---|---|---|
| input (2,397 buyers) | 0.08 s | 0.07 s |
| × 3 | 0.16 s | 0.16 s |
| × 10 | 0.44 s | 0.41 s |
| × 100 (239,700 buyers) | 3.9 s | 4.0 s |
| node alone | 0.02 s | |

The number of evolutions hardly matters any more. `cases/quintillion` asks for the 10¹⁸-th number. [`reference/period.py`](reference/period.py) confirms it another way: starting from 123, the numbers come back after exactly 16777215 evolutions, so all numbers but 0 lie on one circle, and 10¹⁸ can be reduced first.

**0 is a buyer who never changes.** Every linear map keeps 0 (`linearZero`), and `cases/zero` shows it.

## 6. The answer

The matrix travels with what it does, erased:

```fable
data Leap(r : Rule, k : Nat) { MkLeap(m : Vec<Vec<Bool>[r.bits]>[r.bits], erased ok : (b : Bin) -> After(r)[k, toNat(b), regVal(apply<r.bits>(r.bits, m, lowBits(r.bits, b)))]) }
```

Read `ok` as: for every number b, this matrix takes you to b's k-th new number. `leapOf` builds it once, `sumBack` uses it once per buyer and keeps `Totals` as its invariant, and the last theorem is about the text on the screen: `shownIs` says that it is t in digits, for any t that the puzzle's rules allow as the sum.

In the JavaScript, `MkLeap` has one field and `sumBack` is a `while (true)`.

**At least one evolution.** After zero evolutions a buyer still has the first number, which may not fit 24 bits. So `leapOf` asks for a proof that the number of steps isn't zero, and `main` refuses 0.

## 7. Pins

Proofs join the program to the specification. If both have the same mistake, they still agree. The puzzle's own numbers stand against that: the four constants, 42 mixed with 15, 100000000 pruned, and the ten numbers after 123.

The ten numbers are a table, as in [2025 Day 1](../../2025/day01/README.md). A row goes from a *written* number to a *written* number, through the two in between:

```fable
  Comes(7867, 7758, Refl, Refl, Refl,
```

All three stages in one equation hadn't finished after 40 s (we didn't isolate the cause). Taken one at a time, from written numbers, the thirty stages of the table add a few seconds to the check. `rowMeans` turns a row into an `Evolves`.

## 8. Try breaking it

| change | what happens |
|---|---|
| `next` in the order 2048, 32, 64, the specification unchanged | type error in `nextOf`: ``cannot unify MulMixed(r.again, r.bits, …) with MulMixed(…, regVal<r.bits>(next(r, lowBits(r.bits, b))))`` |
| 64 and 2048 exchanged in `monkeys`, so in both | the pin `powers` refuses it; without that pin, the table's first row; without any pin it checks and prints 20340129384 |
| 23 bits instead of 24 | the same: `powers`, or 10085384314 |
| the matrix for half the steps (`highBits(steps.bin)`) | type error in `leapOf`: ``cannot unify After(r)[…, leap(r.bits, steps.bin, …)…] with After(r)[…, leap(r.bits, highBits(steps.bin), …)…]`` |
| no test for zero steps | type error: ``cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(isZero(steps.bin) ? false : true)`` |
| a buyer left out of the sum | type error in `counted`: ``cannot unify Totals(r, k)[…, toNat(add(regBin<r.bits>(v), s.total))] with Totals(r, k)[…, toNat(add(BZ, s.total))]`` |
| `showInt(binInt(s.total) + 1)` on the screen | type error in `shownIs` |
| 1999 instead of 2000 | **checks**, and prints 20099579677 |

The last one is the literal nobody but the reader checks. `results.md` has the example without an argument, which is 37327623 only for 2000.

## 9. Running it

```
fable run 2024/day22/part1.fab 2024/day22/example        # 37327623
fable run 2024/day22/part1.fab 2024/day22/example 10     # the 10th new numbers instead
scripts/run.sh 2024 22                                   # both bundles on the input
python3 2024/day22/reference/part1.py 2024/day22/input   # 20071921341
python3 2024/day22/reference/sweep.py                    # random buyers and numbers of evolutions
```

The sweep's 150 files, a third of the buyers above 2²⁴, gave no difference and no refusal. `fable check` takes about 16 s.

Things to try: write a `Rule` of your own (any shifts, any width) and leap 10¹⁸ steps. Or replace the exclusive or in `mixUp` by an "and": `upSound` is refused first, since the specification says exclusive or. An "and" with a shifted copy isn't linear either, so with a specification changed to match, the matrix would still be gone.

## What is *not* proven

- **The specification**: that `Evolves`, `After` and `Totals` say what the puzzle says. The pins hold its constants and the order of its three operations.
- **The number 2000**, the literal `aDay`, and that `report` hands on all the buyers it read: `shownIs` is about the list it is given.
- **Reading the file.** Lines are printed back and compared ([`lib/reading.fab`](../../lib/reading.fab)), so each buyer is the number in its line. Blank lines and spaces at the ends of a line are dropped before that, and a leading zero is allowed (`007` is 7).
- **The compiler**, and `Int`'s arithmetic when the sum is printed.

# Part 2: one sequence for all buyers. A tree with a total for every sequence, and "no sequence earns more"

**Puzzle.** A buyer's price is the last digit of the secret number. You name one sequence of four price changes. At each buyer the monkey sells the first time the last four changes are that sequence, at the price of that moment, or never. The most bananas that one
sequence earns is **23** for the buyers 1, 2, 3 and 2024. The reference ([`reference/part2.py`](reference/part2.py)) says **2242** for our input, in 4.4 s.

**Plan.**

1. Say what a buyer's prices are, what a sequence earns there, and what "the most" means: a bound over *every* sequence.
2. Make all the prices. Part 1's matrix doesn't help, so the step itself has to be fast, and still be proven to be part 1's `next`.
3. One table with the total of every sequence, right for every sequence at once. Then its largest entry is the answer, by proof and with no test.

Today's ideas:

- **A claim about every key of a table, kept while the table grows.** "For all sequences, the entry is what the specification says" is the loop's invariant.
- **Unrolled code proven by `Refl`.** 24 unknown bits, about fifty exclusive ors, and the checker compares the two sides itself.
- **A parameter in place of a known function.** Twice a lemma about our own functions was too much for the checker, and the same lemma about *any* function was easy.

## 10. What changed, and why the matrix is gone

Part 1 needed the last number only. Part 2 needs all 2,001 of each buyer, and their last *decimal* digits. The digit isn't linear: 9 xor 3 is 10 and 19 xor 3 is 16, so two numbers that end in 9 and 3 give a 0 or a 6. So there are 4.8 million steps to make.

Part 1's code is reused as it is: the rule (`Evolves`), the theorem that a register step is that rule (`nextIs`), the uniqueness (`oneEvolves`), and the puzzle's table of ten numbers. `part1.fab` only got an `export` line.

## 11. The specification

A buyer's quotes are a relation again, with one number and one price more per step:

```fable
data Quotes(r : Rule)[k : Nat, n : Nat, ps : List<Digit>] {
  LastPrice<n : Nat>(p : Digit, price : Rem(n, ten, digitNat(p))) -> Quotes(r)[Z, n, Cons(p, Nil)]
```

The price is a remainder modulo ten, in the words of part 1 (`Rem`). A list for k steps has k + 1 prices: "the first price has no associated change".

What a sequence earns at one buyer is a function that walks along the prices and stops at the first sale:

```fable
function earned(s : Sequence, ps : List<Digit>) -> Int = switch ps {
  Nil => 0;
  Cons(p0, later) => switch sale(s, p0, later) { Some(p) => digitInt(p); None => earned(s, later); };
}
```

`sale` looks at the next four changes only. "First" is in the order of the walk, "never" is the 0 at the end. `Takings` adds this up over the buyers, with one `s` for all of them, and the answer is

```fable
data Best(r : Rule, k : Nat, buyers : List<Num>) {
  MkBest(n : Int, s : Sequence, erased can : Takings(r, k, s)[buyers, n], erased most : (z : Sequence, t : Int, h : Takings(r, k, z)[buyers, t]) -> Id<Bool>[t <= n, true])
}
```

a sequence with takings n, and for every sequence z, whatever it takes in is at most n. `most` speaks of any derivation of takings, not of our table. To bring the two together, the program needs that a buyer has one list of prices (`oneQuotes`) and a sequence one sum
(`oneTakings`): then a z that takes in t has exactly t in the table.

`oneBest` proves that two such answers have the same n. It is the test of the specification. Write `t <= t` for `t <= n`, and the program's proof stops fitting (``cannot unify Id<Bool>[u<=top.v, true] with Id<Bool>[u<=u, true]``), but it is easily adapted to the empty claim, with `leRefl(u)`,
and then everything checks except `oneBest` (we tried it with `oneBest` and `shownIs` removed).

**A change is three trits.** The changes go from −9 to 9. In balanced ternary, nines, threes and ones with digits −1, 0 and 1, that is three digits (`Trit`), so a sequence is twelve. `moves(p, c, q)` says in plain numbers that c takes the price p to q.
Three trits can also write 13, which no two prices differ by. Such a sequence earns 0 and does no harm in a "for every".

## 12. A step on 24 bits side by side

Part 1 measured `next` on a `Vec<Bool>[24]`: about 18 s for this many steps, since every shift walks a list. With the 24 bits in one record a shift is no work at all. It only decides which bit is written where:

```fable
    const x6 = xor(b6, b0); const x7 = xor(b7, b1); const x8 = xor(b8, b2); const x9 = xor(b9, b3); const x10 = xor(b10, b4); const x11 = xor(b11, b5); const x12 = xor(b12, b6);
```

That is the start of `step`. All together it has three groups of exclusive ors: 18 for "times 64", 19 for "divided by 32", 13 for "times 2048". (FableScript has no bitwise operators on `Int`. With them this would be three short lines.)

Nobody should have to read that to trust it. The three stages are also written one at a time (`one`, `two`, `three`), and each one is an equation with part 1's operation:

- `fused`: `step(s)` is `three(two(one(s)))`. After `switch s`, `Refl`: the checker compares 24 formulas over 24 unknown bits.
- `oneIs`, `twoIs`, `threeIs`: each stage is `regMask` with a shifted copy, `Refl` again.
- `mixUpBits`, `mixDownBits` (new in [`lib/register.fab`](../../lib/register.fab)): `regMask` is part 1's mix.

Why `regMask`? A shift brings in zeros, and `mixUp` xors them in too: `xor(b0, false)` where the fast step has `b0`. Those are equal, but for an unknown `b0` not by computation: `Refl` for `bitsOf(one(s))` against `mixUp(…)` is refused (``cannot unify … bitsOf(one(MkSecret(b0, …))) … with … mixUp<intToNat(24)>(intToNat(6), …)``). So the masks have holes (`None`) where nothing was shifted in, a bit across from a hole
stays as it is, and one induction, for every width and distance, says that a hole is as good as a zero.

**The last digit** comes from the bits, highest first. A further bit b makes 2n + b of n, and the last digit of that depends on the last digit of n only: ten states, no division (`digitThen`, new in [`lib/lastdigit.fab`](../../lib/lastdigit.fab)). `lastDigitIs` proves that
the result is the remainder. The program takes three bits per look-up (`digitThen3`), proven equal to three small steps.

The first price is special. A first number may have more than 24 bits, and pruning it before reading the digit would be wrong. `prices` takes that digit from the whole number, and `cases/first-price` is an input where it matters (9, not 10).

## 13. The table of every sequence

A buyer has 1,997 windows of four changes, mostly different. All 2,397 buyers together have 40,951 different sequences. The naive way, one sequence at a time over all windows, is 40,951 × 4.8 million. The standard technique is one table and one pass: at each window that a
buyer shows for the first time, add its price to the entry.

In a type, though, a mutable array can't be read, and "for the first time" would need a second table. [`lib/firsts.fab`](../../lib/firsts.fab) (new) does it with a tree of depth twelve, a branch per trit, and **splitting**:

```fable
function addFirsts<K, n : Nat>(worth : (K) -> Int, tests : Vec<(K) -> Trit>[n], xs : List<K>, t : Sums[n]) -> Sums[n] = switch xs {
```

Split a buyer's windows by their first trit into three lists, each in the old order, and go on with each in its own child. At a leaf all windows left have the same twelve trits, and the first of the list is the first that the monkey hears. No "seen before" mark is needed.
Most windows are soon alone, and one window goes straight down. That is twelve levels per window, and no more than twelve steps down.

What it does is said for one key and proven for all:

```fable
erased function addFirstsIs<K, n : Nat>(worth : (K) -> Int, tests : Vec<(K) -> Trit>[n], xs : List<K>, t : Sums[n], key : Vec<Trit>[n])
    -> Id<Int>[at(addFirsts<K, n>(worth, tests, xs, t), key), firstWorth<K, n>(worth, tests, key, xs) + at(t, key)] = switch tests {
```

The heart of it is `firstHaving`: among the things with the right first trit, the first with the rest of the key is the first with the whole key among all. A filter keeps the order, and that is all "first" needs.

`at` is total. A sequence that no buyer ever shows isn't in the tree, and `at` says 0, which is right. So "every sequence" costs nothing: the tree has no entry for it, and the theorem still speaks of it.

`topOf` then walks over the tree once and returns the largest total, its key, and a proof that no key has more, put together from the order laws of `Int` in `fable:intprops`.

## 14. Putting it together

The table's type is its invariant:

```fable
data Table(r : Rule, k : Nat, buyers : List<Num>) { MkTable(sums : Sums[twelve], erased ok : (s : Sequence) -> Takings(r, k, s)[buyers, at(sums, keyOf(s))]) }
```

For every sequence, the entry under its key is its takings from the buyers so far. `withBuyer` adds one buyer, and has to bring this proof for the longer list. Two lemmas join the day to the library:

- `movesIs`: "the change looked up for p and q is c" is the same `Bool` as "c takes p to q".
- `earnedIs`: the first window with the key of s is the sale.

There is no certificate here. What is refused is refused before the work starts: a line or a count that isn't a number, or more than 10000 evolutions. Every step is proven for all buyers and any number of evolutions.

## 15. What the checker said

**Out of memory, from a function it knew too well.** The first version of the digit lemma compared `digitOf(s)`, eight nested look-ups in a table, with 24 small steps. `fable check` ran to 4.3 GB and was aborted:
``FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed - JavaScript heap out of memory``. In a small file, five nested look-ups take 1.7 s, six 4.7 s, seven 25 s, and eight run out of memory. With the table as a *parameter* f, eight levels take about a second. Our guess is that the checker unfolds a known table into each of its arms, level by level, and `f(b2, b1, b0, f(…))` has nothing to unfold. `eightIs` holds for any f and g with
"f is three times g", and the program passes `digitThen3`.

The same with `pricesFrom`: it takes the step and the digit as parameters, so that a proof about k steps doesn't mention the bits of even one. Before that, the check of that part hadn't finished after 100 s.

**Out of stack, from one lemma.** `movesIs` by computation is 100 pairs of prices times 27 changes, a one-line proof with 2,700 cases that checks by itself. In the whole file it was too much:
``budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too deeply nested)``. The file without it needs over 60 KB of stack less. (Not because of the number of cases alone: the same 2,700 cases of `Id<Digit>[p, p]` cost no stack
that we could measure. We didn't isolate what does.) Now it is arithmetic. The number of c must be q − p (`eqSound`), and a change is known from its number
(`spelledIs`, 27 cases). That is a few hundred cases, and the file checks with 900 KB, under node's 984.

**A silent failure of our own.** We first saw no error at all, since we had filtered the output for the word `error` and dropped the exit code. An aborted compiler prints none of its own. Look at the exit code.

## 16. How fast

| | time |
|---|---|
| Python, a dictionary per sequence | 4.4 s |
| part 1's `next` on lists of bits, the numbers alone (part 1's section 3) | 18.4 s |
| this program, `--opt` | 6.7 s |
| this program, plain | 6.8 s |
| `fable run`, with the check | 53 s |

"Well under a second" isn't within reach here. In a prototype, making the numbers and their digits alone took 2.7 s, and we know of no shortcut for the digits. The rest is the tree. We tried six shapes for it before proving one: binary trees took
10 s, single insertions into the ternary tree 6.8 s, splitting 6.5 s. Splitting is the fastest of them and has the simplest proof.

It grows with the number of buyers, as it should: the input three times takes 20 s (`--opt`), ten times 66 s in 0.44 GB, and 7,000 random buyers 19 s, with the same answer as Python. No loop overflowed the stack, with 10,000 evolutions or with 24,000 buyers.

## 17. Pins

A specification and a program that share a mistake still agree. So the puzzle's own table for the buyer 123 is pinned:

- `quotes123`: the prices 3, 0, 6, 5, 4, 4, 6, 4, 4, 2 (and the next one, 4) are a derivation of `Quotes`, built from part 1's table of the ten numbers.
- `changesOf123`: the changes beside them, −3, 6, −1, −1, 0, 2, −2, 0, −2 (and the next one, 2).
- `sixBananas`: −1, −1, 0, 2 earns 6 there. `firstTime`: a sequence heard three times sells at the first. `threeChanges`: four prices are too few.

The direction of a change needs its pin more than the rest. If the specification and the program both took p − q for q − p, every sequence would only change its name, and the largest total would be the same. No input can show that mistake.

## 18. Try breaking it

| change | what happens |
|---|---|
| one wrong bit in `step` (`xor(b6, b1)`) | type error in `fused` |
| the three bits of a look-up in the wrong order | type error in `eightIs`: ``cannot unify Id<Digit>[f(b2, b1, b0, …)…`` |
| one wrong entry in `change` (`D3` to `D0` is `up3`) | type error in `changeIs`: ``cannot unify … MkChange(Nought, Plus, Nought) … with … MkChange(Nought, Minus, Nought)`` |
| a window with the price *before* the last change | type error in `earnedFrom` |
| the first price read from the 24 low bits | type error in `quotedBy`: ``cannot unify Quotes(r)[S(j), toNat(b), Cons<Digit>(lastDigit(b), …)] with …`` |
| one price fewer | type error in `quotedFrom` |
| the threes tested twice, the last trit never | type error in `agreesIs` |
| a buyer left out | type error in `sellBack`: ``cannot unify Table(r, k, reverseOnto<Num>(more, done)) with Table(r, k, reverseOnto<Num>(Cons<Num>(n, more), done))`` |
| `top.v + 1` as the answer | type error in `bestBy` |
| `earned` adds every sale, not the first only | type error in `earnedFrom` |
| the price before the last change, in specification and program | the pin `sixBananas`: ``Id<Int>[4, 6]`` |
| changes backwards in `moves` | the pin `forward` |
| the price before the last change in both, and no pins | **checks**, and prints 25 and 2279 |
| changes backwards in both, and no pins | **checks**, and prints 23 and 2242: the right numbers, for the wrong sequences |

## 19. Running it

```
fable run 2024/day22/part2.fab 2024/day22/cases/example2     # 23
fable run 2024/day22/part2.fab 2024/day22/example 10         # with 10 new numbers per buyer
scripts/run.sh 2024 22 2                                     # both bundles on the input
python3 2024/day22/reference/part2.py 2024/day22/input       # 2242
python3 2024/day22/reference/sweep.py 150 1 part2            # random buyers, against part2.py
```

The sweep's 150 files gave no difference and no refusal. `fable check` takes about 47 s, part 1 with its pins included.

The number of evolutions may be 0 here (nothing is sold), and at most 10000: it is counted down one at a time, and 10¹⁸ would never end.

Things to try: print the best sequence too (it is in `b.s`, and `by` turns a change into a number). Or let the monkey wait for the *last* time: change `earned`, and see which lemma of `lib/firsts.fab` asks for a new proof.

## What is *not* proven (part 2)

- **The specification**: that `Quotes`, `earned`, `Takings` and `Best` say what the puzzle says. The pins hold the reading of the prices, the direction of a change and "the first time".
- **The number 2000**, shared with part 1 (`aDay`), and that `report` hands on all the buyers and the number it read.
- **Reading the file**, as in part 1.
- **The compiler**, and that the program ends within node's memory and stack.
