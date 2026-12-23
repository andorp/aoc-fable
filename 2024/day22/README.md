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

One lemma needed a detour. `lowXor` says that the low bits of `bxor(a, b)` are the exclusive or of the low bits. By induction, that compares `lowBits(k, x)` with `lowBits(k, y)`, one recursion at two numbers, which the checker is known to give up on. So the lemma takes a variable `c`
with an equation `c = bxor(a, b)`, and only ever uses the equation at a single bit.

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

Read `ok` as: for every number b, this matrix takes you to b's k-th new number. `leapOf` builds it once, `sumBack` uses it once per buyer and keeps `Totals` as its invariant, and the last theorem is about the number on the screen: `shownIs` says that it is t, for any t that the puzzle's rules allow as the sum.

In the JavaScript, `MkLeap` has one field and `sumBack` is a `while (true)`.

**At least one evolution.** After zero evolutions a buyer still has the first number, which may not fit 24 bits. So `leapOf` asks for a proof that the number of steps isn't zero, and `main` refuses 0.

## 7. Pins

Proofs join the program to the specification. If both have the same mistake, they still agree. The puzzle's own numbers stand against that: the four constants, 42 mixed with 15, 100000000 pruned, and the ten numbers after 123.

The ten numbers are a table, as in [2025 Day 1](../../2025/day01/README.md). A row goes from a *written* number to a *written* number, through the two in between:

```fable
  Comes(7867, 7758, Refl, Refl, Refl,
```

`nextInt(123) === 15887950` in one go hadn't finished after 40 s: each stage reads its register twice, and the checker computes it again each time. Three stages from written numbers take well under a second. `rowMeans` turns a row into an `Evolves`.

## 8. Try breaking it

| change | what happens |
|---|---|
| `next` in the order 2048, 32, 64, the specification unchanged | type error in `nextOf`: ``cannot unify MulMixed(r.again, r.bits, …) with MulMixed(…, regVal<r.bits>(next(r, lowBits(r.bits, b))))`` |
| 64 and 2048 exchanged in `monkeys`, so in both | the pin `powers` refuses it; without that pin, the table's first row; without any pin it checks and prints 20340129384 |
| 23 bits instead of 24 | the same: `powers`, or 10085384314 |
| the matrix for half the steps (`highBits(steps.bin)`) | type error in `leapOf`: ``cannot unify After(r)[…, leap(r.bits, steps.bin, …)…] with After(r)[…, leap(r.bits, highBits(steps.bin), …)…]`` |
| no test for zero steps | type error: ``cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(isZero(steps.bin) ? false : true)`` |
| a buyer left out of the sum | type error in `counted`: ``cannot unify Totals(r, k)[…, toNat(add(regBin<r.bits>(v), s.total))] with Totals(r, k)[…, toNat(add(BZ, s.total))]`` |
| `binInt(s.total) + 1` on the screen | type error in `shownIs` |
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

Things to try: write a `Rule` of your own (any shifts, any width) and leap 10¹⁸ steps. Or replace the exclusive or in `mixUp` by an "and": the program still runs step by step, but `mixUpHom` has no proof any more, and with it the matrix is gone.

## What is *not* proven

- **The specification**: that `Evolves`, `After` and `Totals` say what the puzzle says. The pins hold its constants and the order of its three operations.
- **The number 2000**, the literal `aDay`.
- **Reading the file.** Lines are printed back and compared ([`lib/reading.fab`](../../lib/reading.fab)), so each buyer is the number in its line. Blank lines and spaces at the ends of a line are dropped before that, and a leading zero is allowed (`007` is 7).
- **The compiler**, and `Int`'s arithmetic when the sum is printed.
