# 2024 Day 7: Bridge Repair. Undoing the last operator, a search that decides every placement

**Puzzle.** Each line is an equation with its operators missing: a test value, a colon, and numbers. Placing `+` or `*` between the numbers,
evaluated left to right with no precedence and no rearranging, can the numbers make the test value? Add up the test values of the equations
that can. In the example three can (`190: 10 19`, `3267: 81 40 27`, `292: 11 6 16 20`), and the sum is **3749**.

Our input has 850 equations of 3 to 12 numbers each, the numbers between 1 and 999, the test values up to 6.3 · 10¹³ (46 bits). The Python
reference ([`reference/part1.py`](reference/part1.py)) tries every placement, 269,932 of them, and gives **1153997401072**; 376 equations can
be made true.

**Plan.**

1. Write the rule as the sentence: from the first number, each next number is added or multiplied, every choice is tried, and some placement
   must end at the test value. That is the specification, `possible`, and it tries 2^(k−1) placements for k numbers.
2. Search backwards instead: if the test value t ends with `+ n`, what came before was t − n (and needs t ≥ n); if with `* n`, it was t / n
   (and needs n to divide t). Each surviving branch is the same question with one number fewer.
3. Prove, for every equation, that the backward search *decides* `possible`: its yes means a placement exists, its no that none does. The
   difference and the quotient come from plain `Int` arithmetic and are tested in binary; a failed test is a refusal, never a wrong sum.

Today's ideas:

- **A placement cut in two.** The specification's goal is a parameter (`reaches(cat, goal, acc, xs)`), so "a placement of ys ++ zs" is "a placement
  of ys that ends where a placement of zs can go on" (`splitOut`, `splitIn`), and peeling the last number is one instance of it. The search
  changes the goal at every step (t, then t − n, then …), and each step is an implication between goals that agree at every value.
- **Division, certified by a hint.** The release has no division a proof can read. Plain code proposes q and r, the program tests
  t = n · q + r and r < n in binary, and a new lemma says that this pins q and r down: if v · n = t then v = q and r = 0 (`quotUnique`,
  `remZero`, new in [`lib/natprops.fab`](../../lib/natprops.fab) N22). So a remainder that isn't 0 *refutes* every placement ending in `* n`.
- **A sum from decisions that may give up** (`sumTried`, new in [`lib/pairs.fab`](../../lib/pairs.fab)): 2024 Day 5's `sumDecided` with an
  `Option` per element, for a decider whose hints may fail their test.

On the FableScript side: a pin that the checker calls non-terminating because its numbers are unary and walked too deep, and the order in
which a failing pin hides a proof's error. Hitchhiker sections: §7 (Π types), §9 (`Id`), §23 (erasure).
Checked with the released fable 0.48.0.

It builds on [Day 2](../day02/README.md) (`Decided`, a test with its evidence both ways, and moving it along implications with `decidedIff`),
[Day 5](../day05/README.md) (`Summed`, a sum computed from decisions) and 2025's binary numbers (`Bin`, `Num`, [2025 Day 5](../../2025/day05/README.md)).

## 1. An equation

```fable
data Equation { MkEquation(test : Num, first : Num, rest : List<Num>) }
```

A first number and the rest: an equation with nothing after the colon can't be written, and a line `5:` is refused when it is printed back
(section 6). Each number is a `Num` ([`lib/decimal.fab`](../../lib/decimal.fab)): its digits, its value `numValue` in `Nat` for the proofs, and the
same value in binary, read once, with the proof that they agree (`numBinIs`).

## 2. The rule, as written

```fable
function reaches(cat : Bool, goal : (Nat) -> Bool, acc : Nat, xs : List<Num>) -> Bool = switch xs {
  Nil => goal(acc);
  Cons(x, rest) => either(cat ? reaches(cat, goal, joined(acc, x), rest) : false,
    either(reaches(cat, goal, natAdd(acc, numValue(x)), rest), reaches(cat, goal, natMul(acc, numValue(x)), rest)));
}
function hits(t : Nat) -> (Nat) -> Bool = (v : Nat) => natEq(v, t)
function possible(cat : Bool) -> (Equation) -> Bool = (e : Equation) => switch e { MkEquation(t, f, r) => reaches(cat, hits(numValue(t)), numValue(f), r); }
```

The flag `cat` and the first branch are part 2's third operator ([Part 2](#part-2-a-third-operator)). Part 1 is `cat` = false: `false ? … : false`
is `false`, and `either(false, b)` is `b`, both by computation, so with the flag down `reaches` is the two-way rule above, and part 1's pins
evaluate it that way. Below, read every `cat` as false.

"Evaluated left-to-right" is the accumulator: the value so far, then the next number added or multiplied. "Cannot be rearranged" is the list,
taken in its order. "Any combination of operators" is the `either` at each number. Nothing here knows about precedence, so `2 + 3 * 4` is 20,
not 14 (a pin holds it, section 7).

The goal is a function, not a number. For `possible` it is "equal to the test value", but the proofs need other goals: "v + n is t",
"v · n is t", "a placement of the remaining numbers reaches t from v". With the goal a parameter, all of them are the same `reaches`.

The answer's type is 2024 Day 5's `Summed`: a number with the proof that it is the sum of `testValue` over the equations that are `possible`.

```fable
function Answer(cat : Bool, es : List<Equation>) -> Type = Summed<Equation>(possible(cat), testValue, es)
```

## 3. The algorithm: undo the last operator

**Brute force.** 2^(k−1) placements for k numbers: 269,932 for our input, a few hundred thousand multiplications. That is fast (Python takes
0.36 s), but it doubles with every number on a line, and it is the specification itself, so running it proves nothing new.

**Forward with pruning.** All values grow (the numbers are at least 1), so a partial value above t can be dropped: 370,187 nodes on our input,
*more* than the brute force's leaves, since the pruning rarely bites before the last few numbers.

**Backward.** Look at the last number n. If the last operator was `+`, the value before it was t − n, which exists only when t ≥ n; if `*`,
it was t / n, which exists only when n divides t. Most branches die at once: a random t is divisible by a random n rarely. Our input takes
21,472 nodes, an eighth of the brute force, and the first branch that succeeds ends the search. The worst case is a line of ones, where both
branches always survive (t − 1 and t / 1): 2^(k−1) nodes again. Twenty ones take 0.64 s.

Zero needs care, though the input has none. `v · 0 = t` holds for every v when t = 0, and for none otherwise: so the `*` branch with n = 0 is
decided at once, "is t zero?", whatever the numbers before it are (there is always a placement of them, all `+` say).

```fable
function decideAt(cat : Bool, first : Num, back : List<Num>, t : Bin) -> Option<Decided(reaches(cat, hits(toNat(t)), numValue(first), reverse(back)))> = switch back {
```

`back` is the list of numbers after the first, last first, so the last number is the head; the type says what is decided about the numbers in
their order, `reverse(back)`. The result is a `Decided` ([Day 2](../day02/README.md)): `Passes` with a proof that some placement reaches t,
`Fails` with a proof that none does. `None` means a hint failed its test (below).

The branches, `+` first, `*` only if `+` fails (and part 2's `||` only if both fail; with `cat` false it fails at once, `catOff`):

```fable
function lastOp(cat : Bool, first : Num, n : Num, b : List<Num>, t : Bin) -> Option<Decided(lastOps(cat, n, toNat(t), numValue(first), b))> =
  switch plusAt(cat, first, n, b, t) {
      Fails(no) => switch timesAt(cat, first, n, b, t) {
          Fails(no2) => switch catAt(cat, first, n, b, t) {
```

The `+` branch compares in binary first (`binLt`, proven equal to `natLt` in [`lib/bin.fab`](../../lib/bin.fab)), and asks plain code for the
difference:

```fable
  if (s) { return Some(Fails(reaches(cat, plusHits(numValue(n), toNat(t)), numValue(first), reverse(b)), plusNever(cat, first, n, b, t, e))); }
  return plusThen(cat, first, n, b, t, sub(t, n.bin));
```

`sub` is not proven, so its result p is a hint: `plusIf` tests `sumIs(t, p, n.bin)`, t = p + n, without building the sum, and only then goes on
with p. The `*` branch asks `Int` division for the quotient and the remainder, turns them into binary with a bound on their size (`hint`, at
most as many bits as t: a wrong hint can't make a huge number), and tests both facts at once:

```fable
  timesTested(cat, first, n, b, t, q, r, both(sumIs(t, mul(n.bin, q), r), binLt(r, n.bin)), Refl)
```

If the test passes, a remainder of 0 recurses on q, and any other remainder is a `Fails` with a proof. If it fails, the result is `None`: the
program can't say, and the answer is refused rather than guessed. A hint from correct plain code always passes, so on a good program `None`
never happens; the sweep (section 9) counts it separately and saw none.

Each helper takes the tested `Bool` as a variable `s` with `e : Id<Bool>[test, s]` and `Refl` at the call (2026 Day 7 part 2's trick), so that
`if (s)` refines `e` and the proof in each branch knows which way the test went. In the JavaScript only the `Bool` is left:

```js
function plusBy(cat, first, n, b, t, s) {
  if (s) {
    return Some(Fails);
  } else {
}
  return plusThen(cat, first, n, b, t, sub(t, n.bin));
}
```

(the plain build's empty `else` included; `Fails` is a constant, its proof gone.)

## 4. The proof: the search decides `possible`

The program says "a placement exists" or "none does" about `reverse(back)`, for a goal that changes on the way down. Three kinds of lemma connect
that to the specification.

**The peel.** A placement over `ys ++ zs` is a placement over `ys` whose end value is the start of a placement over `zs`:

```fable
erased function splitOut(cat : Bool, goal : (Nat) -> Bool, a : Nat, ys : List<Num>, zs : List<Num>)
    -> (h : IsTrue(reaches(cat, goal, a, appendList(ys, zs)))) -> IsTrue(reaches(cat, (v : Nat) => reaches(cat, goal, v, zs), a, ys)) = switch ys {
```

and `splitIn` the other way. With `zs = [n]`, the new goal `(v) => reaches(cat, goal, v, [n])` unfolds to "v + n hits t, or v · n does" (with `cat`, "v || n does" in front), and an
"or" of goals is an "or" of placements (`orOut`, `orIn`). `peelOut` and `peelIn` put these together for `reverse(Cons(n, b))`, which is
`reverse(b) ++ [n]` by [`lib/list.fab`](../../lib/list.fab)'s `revOntoAppend`.

**Goals that agree.** If f(v) implies g(v) at every v, a placement that reaches f reaches g (`reachesMono`): the same placement, an induction
over the numbers. If f(v) gives a fixed c at every v, a placement reaching f gives c (`reachesOut`); and if c makes f true everywhere, c makes
some placement reach it (`reachesAny`). The last one is the zero case: when n = 0 and t = 0, every placement of the numbers before reaches the goal "v · 0 is 0".

**Arithmetic, one value at a time.** These are about a single v, and each is short:

- `plusEq`/`plusUn`: with t = p + n, v + n = t exactly when v = p (`plusCancel`);
- `plusMiss`: with t < n, no v has v + n = t (v + n ≥ n, `leqPlusSelf`);
- `zeroEq`/`zeroUn`: with n = 0, v · n = t exactly when t = 0 (`mulZero`);
- `timesEq`, and `timesBack` with `quotUnique`: with t = n · q + r and r < n, v · n = t gives v = q, and v = q with r = 0 gives v · n = t;
- `remMiss`: with r ≠ 0, no v has v · n = t (`remZero`).

`quotUnique` is the one piece of number theory the day needed. It is new in [`lib/natprops.fab`](../../lib/natprops.fab) N22:

```fable
erased function quotUnique(v : Nat, n : Nat, q : Nat, r : Nat, e : Id<Nat>[natMul(v, n), natAdd(natMul(q, n), r)],
    lt : Id<Bool>[natLeq(S(r), n), true]) -> Id<Nat>[v, q] =
```

If v ≤ q − 1, then v · n ≤ (q − 1) · n < q · n ≤ q · n + r; if v ≥ q + 1, then v · n ≥ q · n + n > q · n + r. Both contradict e (`quotBelow`,
`quotAbove`, from `mulMonoL` and the order lemmas of N12), and the trichotomy is split with `natLeq(v, q)` and `natLeq(q, v)` passed as `Bool`
variables (`quotBy`). Then r = 0 follows by cancelling q · n (`remZero`). The specification's products are `natMul(v, n)`, the hint's are
`mul(n.bin, q)`: `mulComm` (also new) turns one into the other.

Each step of the search is then one `decidedIff` ([`lib/prop.fab`](../../lib/prop.fab)): a decision about one goal, carried to another along
two implications. For the `+` branch:

```fable
      Some(d) => Some(decidedIff(reaches(cat, hits(toNat(p)), numValue(first), reverse(b)), reaches(cat, plusHits(numValue(n), toNat(t)), numValue(first), reverse(b)), d,
        (h) => plusOn(cat, first, n, b, t, p, e)(h), (h) => plusBack(cat, first, n, b, t, p, e)(h)));
```

Why two implications and not an equation? Because `decidedIff` takes two, and because some facts at a value hold one way only: `plusMiss`
and `remMiss` are refutations, with no converse to state. An equation `Id<Bool>[reaches(f, a, xs), reaches(g, a, xs)]` for goals that agree at
every value does check, by the same induction with a congruence for `either` (tried in the scratchpad); nothing here needs it.

At the top, `decide` starts the search at the test value with `reverse(r)`, and `reverseReverse` and `numBinIs` carry its decision to
`possible(e)`:

```fable
function decide(cat : Bool, e : Equation) -> Option<Decided(possible(cat)(e))> = switch e {
```

## 5. The sum

```fable
function certify(cat : Bool, es : List<Equation>) -> Option<Answer(cat, es)> =
  sumTried<Equation>(possible(cat), testValue, testInt, (e : Equation) => testIntIs(e), (e : Equation) => decide(cat, e), es)
```

`sumTried` is new in [`lib/pairs.fab`](../../lib/pairs.fab). It is Day 5's `sumDecided` for a decider that returns `Option<Decided(f(x))>`: a
loop over the list with an `Int` accumulator, which adds w(x) when the decision passes, skips x when it fails, and returns `None` at the first
`None`. Its erased invariant says that the accumulator is the specification's sum over the elements already seen, so the result carries
`Id<Int>[total, natToInt(sumWhere(f, g, xs))]`. The weight is given twice, as `testInt` (the binary test value as an `Int`, what runs) and
`testValue` (its `Nat`, what the specification adds), with a proof that they agree (`testIntIs`). In the JavaScript it is a `while (true)`
loop and the proofs are gone.

Printing is proven too (2025 Day 1 part 2's way): `printed` says that the text printed is `showInt` of the specification's sum, for every answer.

## 6. The reading

The lines are read by printing back ([2026 Day 11](../../2026/day11/README.md), [`lib/reading.fab`](../../lib/reading.fab)): `guess` splits a line
at `": "` and at spaces and checks nothing, and `readBack` keeps the equations only if each prints back as its line.

```fable
function render(e : Equation) -> String = switch e {
  MkEquation(t, f, r) => strcat(numText(t), strcat(":", joinWith("", map((x : Num) => strcat(" ", numText(x)), Cons(f, r)))));
}
```

So two spaces, a missing colon, `5:` with no numbers and a blank line are refused with no code for them. A leading zero is not: `numText` prints
the digits as they were read, so `007: 7` is the number 7 (2025 Day 5's `Num` keeps its digits), and `cases/leading-zero` has one.

## 7. Pins

The proof says that the search computes `possible`; what `possible` says is held by pins, evaluated by the checker, one per sentence of the
puzzle:

```fable
const plus29 : Id<Bool>[reaches(false, hits(v(29)), v(10), Cons(n2(D1, D9), Nil)), true] = Refl;
const notPrecedence : Id<Bool>[reaches(false, hits(v(14)), v(2), Cons(n1(D3), Cons(n1(D4), Nil))), false] = Refl;
const leftToRight : Id<Bool>[reaches(false, hits(v(20)), v(2), Cons(n1(D3), Cons(n1(D4), Nil))), true] = Refl;
const noRearranging : Id<Bool>[reaches(false, hits(v(10)), v(4), Cons(n1(D2), Cons(n1(D3), Nil))), false] = Refl;
```

"Choosing + would give 29", "left-to-right, not according to precedence" (14 is not reachable from 2 3 4, 20 is), "cannot be rearranged"
(4 2 3 doesn't make 2 · 3 + 4). `twoWays` pins "81 + 40 * 27 and 81 * 40 + 27 both equal 3267" by the first operator chosen, and `oneWayPlus`, `notTimesFirst`, `notPlusNext`, `notTimesTimes` "292
can be solved in exactly one way" by four: `+` first works, `*` first doesn't, and after `11 + 6` neither `+` next nor `*` twice does. `exampleRead` prints the nine equations back as the example's lines. And the
sum, over six of the nine equations:

```fable
const exampleSum : Id<Int>[natToIntAcc(sumWhere<Equation>(possible(false), testValue, Cons(e190, Cons(e3267, Cons(e83, Cons(e156, Cons(e192, Cons(e292, Nil))))))), 0), 3749] = Refl;
```

No other choice of those six adds up to 3749, so the sum pins all six verdicts. Why not all nine? The checker computes in unary. One equation
at a time, `possible(e7290)` cost 8 s, `possible(e161011)` about 100 s, and `possible(e21037)` failed:

```
totality error: type-level evaluation exceeded its budget: a type-level definition may not terminate (it reduces without reaching a constructor)
```

The message is wrong about the cause: `reaches`, `natMul` and `natEq` are structural. It is a limit on how deep a unary number is walked:
`natEq(intToNat(n), intToNat(n))` checks at n = 7,000 and is refused at 8,000, in under a second either way. The size of a product doesn't
matter by itself: `natEq(natMul(intToNat(3240), intToNat(27)), intToNat(3267))` checks in 0.9 s, since `natEq` stops after 3,268 steps. For
`21037: 9 7 18 13` the placement `9 * 7 * 18 * 13` makes 14,742, and comparing it with 21,037 walks all of it. The three left out are false in
the puzzle, and the program decides them on every run (`results.md` has the example's 3749).

The pins cost 12 s of `fable check`'s 21 s, about 8 s of them the sum (measured by leaving it out); the day's proofs about 0.8 s; the imported
`lib/` modules 8 s. Since part 2 gave every lemma a third case, the file takes 22 s against 21 s before, the two checked back to back (11.1 s
against 10.1 s without the pins).

Does our input exercise the rules? 3 of the backward search's 21,472 steps meet t = n, the edge between `<` and `<=`. None of its numbers is 0
or 1, so the zero branch and the worst case come from `cases/` and the sweep only.

## 8. Try breaking it

Each variant was checked in the scratchpad with `fable check`, again after part 2 made the operator set a parameter (the messages below are
those of the generic code).

| variant | caught by | error |
|---|---|---|
| the remainder not tested: `timesRem(…, true, Refl)` for `isZero(r)` (r ≠ 0 recurses on q) | `timesTested` | ``cannot unify Id<Bool>[isZero(r), isZero(r)] with Id<Bool>[isZero(r), true]`` |
| `r < n` not tested (only t = n · q + r) | `timesLt` | ``cannot unify IsTrue(sumIs(t, mul(n.bin, q), r)) with IsTrue(both(sumIs(t, mul(n.bin, q), r), binLt(r, n.bin)))`` |
| `binLeq` for `binLt` in `plusAt` (t = n refused as "no v"), with `binLeqIs` in its proof | `plusNever` | ``cannot unify Id<Bool>[natLeq(toNat(t), toNat(n.bin)), true] with Id<Bool>[natLeq(S(toNat(t)), toNat(n.bin)), true]`` |
| the search peels the *first* number (`decideAt(cat, f, r, t.bin)`, no `reverse`) | `decide` | ``cannot unify Decided(reaches(cat, hits(toNat(t.bin)), numValue(f), reverse<Num>(r))) with Decided(reaches(…, reverse<Num>(reverse<Num>(r))))`` |
| a `+` that passes reported as `Fails` | `lastOp` | ``cannot unify Id<Bool>[lastOps(cat, n, toNat(t), numValue(first), b), true] with Id<Bool>[lastOps(cat, n, toNat(t), numValue(first), b), false]`` |
| `reaches` tries `+` twice and never `*` | `splitOut` (without the pins; with them, `twoWays` first) | ``cannot unify IsTrue(reaches(cat, goal, a, appendList<Num>(Cons<Num>(y, m), zs))) with IsTrue(cat ? reaches(cat, goal, joined(a, y), appendList<Num>(m, zs)) : false ? true : either(…))`` |
| `testValue` adds the first number instead of the test value, and `testInt` with it | only the pin `exampleSum` | ``cannot unify Id<Int>[natToIntAcc(sumWhere<Equation>(possible(false), testValue, …), 0), natToIntAcc(…)] with Id<Int>[…, 3749]`` |
| the quotient hint is one too many (`ti / ni + 1`) | the test, at run time | `refused: a difference or quotient of the search failed its test` on the example |

The first five are the search skipping or weakening a test a proof uses: type errors where the proof needs the test. The `<=` variant would
be harmless on our input (a value of 0 before `+ n` needs a zero among the numbers, and there are none), but it is wrong for `5: 0 5`, and the
proof notices. The sixth changes the specification, so the program's proof no longer fits it; the pin `twoWays` reports it first, and with the
pins deleted the error moves to the lemma that unfolds `reaches` (a failing pin hides a proof's error, as on 2026 Days 8 and 9). The seventh is a
mistake made consistently in the specification and the program: the proofs can't see it, and without `exampleSum` the file checks and prints 102.
The last is a bug of the plain code, which is not trusted: the hint fails its test and nothing is printed.

## 9. Running it

```
fable run 2024/day07/part1.fab 2024/day07/example     # 3749
fable run 2024/day07/part1.fab 2024/day07/input       # 1153997401072
scripts/run.sh 2024 7 1                               # both bundles, timed
python3 2024/day07/reference/sweep.py                 # 300 random inputs against the reference
```

Both bundles take about 0.12 s on the input, 0.23 s on it three times over and 0.62 s ten times over. A line of twenty ones (2^19 nodes) takes
0.64 s. A line of 700 numbers is fine; a line of 1,000 overflows node's stack, since `decideAt` recurses once per number (it is plain recursion
inside a `switch` on the recursive call's result, not a tail call); puzzle lines have twelve.

The cases in [`cases/`](cases/) cover zeros (`0: 5 0`, `7: 7 0`, `3: 2 0 3`, `0: 0`, `9: 0 9`), one number (`5: 5`, `5: 6`), precedence and order,
t = n and ones (`5: 1 5`, `2: 1 1`), numbers past 64 bits, a line of sixteen ones (true and false), a line of 500 numbers, a leading zero, an
empty input, and the refusals (no colon, no numbers, two spaces, a blank line). [`results.md`](results.md) has every case under `fable run` and
both bundles: they agree. The sweep ([`reference/sweep.py`](reference/sweep.py)) draws equations of 1 to 8 numbers with many zeros and ones and
some numbers up to 10¹⁵, whose test value is the value of a random placement, one off it, one of the numbers, or random: 300 inputs, 6,000
equations, 600 runs of the bundles, 0 refusals, 0 differences. (Since part 2 it draws placements with `||` too and runs both parts: 1,304 of
the 6,000 lines are true for part 1.)

## What is *not* proven

- **The specification**: `reaches`, `hits`, `possible`, `testValue`, `sumWhere` and `render` say what the puzzle says. They are short and pinned
  on its sentences; three of the example's equations walk unary numbers too deep for the checker and are pinned only by running.
- **That the hints pass**: the search is sound and complete *given* its hints, and a wrong hint is a refusal. Nothing proves that `sub` and
  `Int` division give hints that pass; they are plain code, and the sweep saw no refusal.
- **That the printer is unambiguous**: no two equations print as the same line (that needs facts about `strcat` on unknown strings).
- **Getting to the lines**: reading the file, and `exactLines`.
- **Stack depth**: a line of 1,000 numbers overflows node's stack (a crash, not a wrong number).
- **The compiler** and node.

# Part 2: a third operator

**Puzzle.** A third operator, concatenation: `12 || 345` is 12345, still evaluated left to right. In the example 156 (`15 || 6`), 7290
(`6 * 8 || 6 * 15`) and 192 (`17 || 8 + 14`) become possible too, and the sum is **11387**. On our input 526 of the 850 equations can be made
true, and the sum is **97902809384118**. The Python reference ([`reference/part2.py`](reference/part2.py)) keeps the set of values each
prefix can make (16,316,856 placements, 4.8 s), with `int(str(v) + w)` for `||`, w the number as written.

**What changes.** One more branch at every number, in the specification and in the search. Everything else (the peel, the sum, the
reading, the pins of part 1) stays. Copying part 1's specification, program and twenty-odd lemmas with a third case would give two files
that must be kept in step. Instead the operator set became a parameter of part 1's code: `reaches(cat, …)` tries `||` only when the flag
`cat` is true. Part 1 runs it with `false`, part 2 with `true`, and [`part2.fab`](part2.fab) holds only its pins, one theorem and `main`.

Today's ideas:

- **A rule with a flag, placed where it computes away.** The `||` branch comes first, `either(cat ? … : false, either(+, *))`, so that at
  `cat` = false it is `either(false, …)`, which *is* part 1's two-way rule by computation. The lemmas are proven for every `cat` at once.
- **Concatenation by its digits.** `joined(v, x)` is v · 10^d + x for the d digits of x, and a lemma says that for two written numbers
  this is the numeral of their digits one after the other. No `String` in a proof.
- **Undoing `||` is division by a power of ten**, certified like part 1's `*`: a hint, a test in binary, and the uniqueness of quotient and
  remainder, now with a remainder on both sides (`divUnique`, `remUnique`, new in [`lib/natprops.fab`](../../lib/natprops.fab) N23).

## 10. The flag

```fable
function reaches(cat : Bool, goal : (Nat) -> Bool, acc : Nat, xs : List<Num>) -> Bool = switch xs {
  Nil => goal(acc);
  Cons(x, rest) => either(cat ? reaches(cat, goal, joined(acc, x), rest) : false,
    either(reaches(cat, goal, natAdd(acc, numValue(x)), rest), reaches(cat, goal, natMul(acc, numValue(x)), rest)));
}
```

The order matters for the checker, not for the meaning. `either(a, b)` is `a ? true : b`, which reduces when `a` is known: `false ? … : false`
is `false`, and `either(false, b)` is `b`. With the branch last, `either(either(+, *), false)` is the same `Bool` for every input, but for unknown
`+` and `*` nothing reduces, and a proof would need a lemma to drop the `false`. Part 2's one theorem uses the reduction:

```fable
erased function catMore(goal : (Nat) -> Bool, a : Nat, xs : List<Num>) -> (h : IsTrue(reaches(false, goal, a, xs))) -> IsTrue(reaches(true, goal, a, xs)) = switch xs {
```

"Apart from the three equations that could be made true using only addition and multiplication": every placement of `+` and `*` is one of
`||`, `+` and `*`, so every equation part 1 counts, part 2 counts too (`possibleMore`). The hypothesis `h` at `Cons(x, rest)` is
`either(+, *)` with no lemma, by the reduction above, and the goal is "the `+`/`*` side of three" (`laterTrue`).

The lemmas of section 4 got a third case each, `cat ? … : false` mapped or taken apart by two new helpers in
[`lib/prop.fab`](../../lib/prop.fab):

```fable
erased function bothMono(c : Bool, a : Bool, b : Bool, imp : (h : IsTrue(a)) -> IsTrue(b), h : IsTrue(c ? a : false)) -> IsTrue(c ? b : false) {
erased function bothCase(c : Bool, a : Bool, d : Bool, imp : (h : IsTrue(a)) -> IsTrue(d), h : IsTrue(c ? a : false)) -> IsTrue(d) {
```

and `orOut`'s reshuffle of an "or" of goals now has seven `Bool`s (`swapOr`, split on `cat` first). The rewrite was mechanical: a script
added `cat` to every call and the third case to every lemma, and the file checked at the first try. Part 1 still prints 3749 and
1153997401072. Checked back to back with its previous version, it takes 22 s against 21 s: the third case cost the proofs about a second. In node the flag costs nothing: the old and
the new part 1 bundles take the same time back to back (0.72–0.81 s on the input ten times over).

## 11. Concatenation, specified

```fable
function joined(v : Nat, x : Num) -> Nat = natAdd(natMul(v, tens(numDigits(x))), numValue(x))
erased function joinedDigits(a : Num, b : Num) -> Id<Nat>[joined(numValue(a), b), numeral(appendList(numDigits(a), numDigits(b)))] =
  sym(appendIs(numDigits(a), numDigits(b)))
```

`tens(ds)` is 10 to the number of digits of ds ([`lib/decimal.fab`](../../lib/decimal.fab), from 2025 Day 2), and `appendIs` is the law of a
numeral cut in two, numeral(xs ++ ys) = numeral(xs) · 10^|ys| + numeral(ys). So "combines the digits from its left and right inputs" is a
theorem about `joined`, not a second definition to trust. The digits are those *as written*: `1 || 05` is 105. That is our reading of
"the digits"; our input writes no number with a leading zero, so it makes no difference there (a pin, `zeroWritten`, holds the choice, and
`cases/concat` has `105: 1 05`).

## 12. Undoing `||`

If the last operator was `|| n` and n has d digits, then t = v · p + n with p = 10^d, and n < p (`numBelow`). So v is the quotient of t by p,
and the remainder must be n itself. The program proposes q and r from `Int` division, tests t = p · q + r and r < p in binary, as for `*`,
and then compares r with n:

```fable
function catAt(cat : Bool, first : Num, n : Num, b : List<Num>, t : Bin) -> Option<Decided(reaches(cat, catHits(cat, n, toNat(t)), numValue(first), reverse(b)))> {
  if (cat) { return catBy(first, n, b, t, tensBin(numDigits(n)), tensBinIs(numDigits(n))); }
  return Some(Fails(reaches(cat, catHits(cat, n, toNat(t)), numValue(first), reverse(b)), catOff(first, n, b, t)));
}
```

`if (cat)` refines `cat` to `true` in its branch, so the helpers after it are written for `true` alone, and the `false` case is `catOff`: no
placement ends with a `||` that isn't there. The goal `catHits(cat, n, t)` is `(v) => cat ? natEq(joined(v, n), t) : false`, the shape that
peeling one number off `reaches` gives by computation. p is `tensBin(numDigits(n))`, 10^d in binary, with its proof `tensBinIs` (new in
`lib/decimal.fab`, by `mulSound`): the program never builds 10^d in unary.

```fable
  if (s) { return catRem(first, n, b, t, p, ep, q, r, e, binEq(r, n.bin), Refl); }
```

With r = n the search goes on at q; with r ≠ n the branch fails, with a proof. Both directions rest on one fact: if a · m + r = b · m + s with
r < m and s < m, then a = b and r = s. Part 1's `quotUnique` had r = 0 on one side; the `||` remainder is n, so N23 states it with two:

```fable
erased function divUnique(a : Nat, b : Nat, m : Nat, r : Nat, s : Nat, e : Id<Nat>[natAdd(natMul(a, m), r), natAdd(natMul(b, m), s)],
```

proven like `quotUnique` (a ≤ b − 1 would make the left side smaller, `divBelow`, and the other way round), and `remUnique` by cancelling. Then
`catBack` (a v with v || n = t is q), `catOn` (q is one, when r = n) and `catMiss` (no v at all, when r ≠ n) are one value at a time, as in
section 4.

**Cost.** The `||` branch is tried last and is very selective: on our input it is tried 18,343 times and its remainder matches n only
1,446 times. The search takes 29,167 nodes (21,472 in part 1), and both bundles about 0.18 s on the input, 0.43 s three times over and
1.2–1.3 s ten times over (part 1 under the same load: 0.15 s, 0.27–0.33 s, 0.75 s). The worst case is a line of ones against a test value
of ones: every branch survives (t − 1, t / 1, and (t − 1) / 10 while t ends in 1), and fourteen ones take 0.5 s, sixteen 2.4–2.7 s and eighteen
12–13 s, five times as long for every two ones. The search has no memo, and its node count grows like the placements'; puzzle lines have at most
twelve numbers (3¹¹ = 177,147 placements), and `cases/concat-ones` has fourteen. A memo of (value, position) would bound it by the number of
distinct values; its entries would have to carry their `Decided`, and we left it out.

## 13. Pins

```fable
const sixFifteen : Id<Bool>[natEq(joined(v(6), n2(D1, D5)), v(615)), true] = Refl;
const notFifteenSix : Id<Bool>[natEq(joined(v(6), n2(D1, D5)), v(156)), false] = Refl;
const zeroWritten : Id<Bool>[natEq(joined(v(1), n2(D0, D5)), v(105)), true] = Refl;
const cat192 : Id<Bool>[reaches(true, hits(v(192)), joined(v(17), n1(D8)), Cons(n2(D1, D4), Nil)), true] = Refl;
const catNotFirst : Id<Bool>[reaches(true, hits(v(24)), v(1), Cons(n1(D2), Cons(n1(D3), Nil))), false] = Refl;
```

`6 || 15` is 615 and not 156 (the order of the operands), `1 || 05` is 105, `17 || 8 + 14` makes 192, and left to right `1 2 3` makes 33 (`1 + 2 || 3`)
but not 24 (`1 + 23`). `cat156` pins that 156 needs the new operator, `at486` the first two steps of `6 * 8 || 6 * 15`. "12 || 345 would become
12345" is pinned on the digits, `digits12345`, and `joinedDigits` carries them to the number:

```fable
const digits12345 : Id<List<Digit>>[appendList(numDigits(n2(D1, D2)), numDigits(nm(D3, Cons(D4, Cons(D5, Nil))))), Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Nil)))))] = Refl;
```

Why not on the numbers? As a `const`, `Id<Nat>[joined(numValue(n2(D1, D2)), nm(D3, …)), numeral(Cons(D1, …))] = Refl` is refused with
``budget error: definitions force too deeply (force budget 103)``: the checker has to unfold `joined`, products and sums of unary numbers, to
compare it with 12,345. Applying the lemma `joinedDigits` at 12 and 345 instead takes an `erased function` (a `const` can't call an erased
lemma), and an `erased function` whose type names a closed number of about 500 or more ends in

```
budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too deeply nested)
```

even `erased function same() -> Id<Nat>[intToNat(500), intToNat(500)] = Refl` (300 checks). The same type as a `const`, or on a `function`
that isn't erased, checks in half a second, and so does `numeral` of the appended digits against `numeral` of 12345 as a `const` (3.9 s). The
digits are the part a `const` can pin. The sum over the example is pinned on four of its equations, all true now but 83:

```fable
const exampleSum2 : Id<Int>[natToIntAcc(sumWhere<Equation>(possible(true), testValue, Cons(e190, Cons(e83, Cons(e156, Cons(e192, Nil))))), 0), 538] = Refl;
```

538 is 190 + 156 + 192, and no other choice of the four adds up to it. Part 1's sum over six doesn't carry over: with three operators, the
verdict on `3267: 81 40 27` adds 29 s to the check and `292: 11 6 16 20` 11.5 s (83 adds 0.3 s; one check at a time, against the same file
without pins), and the six together were refused with the evaluation-budget message that part 1 met (each checks alone, and their sum is
4,097, so the walk-depth explanation of part 1 doesn't cover it; we don't know why). Part 1's pins hold 3267 and 292 without `||`, and
`possibleMore` carries that over: `erased function still3267() -> IsTrue(possible(true)(e3267)) = possibleMore(e3267)(trivial)` checks, but it
and its twin for 292 add 90 s, more than the verdicts themselves, so the file leaves them out. 7290, 161011 and 21037 are left to
`cases/unpinned`, run on every build. Part 2's pins and theorem cost about 2.5 s of its 24–25 s of `fable check`; the rest is checking
`part1.fab` again, pins included.

## 14. Try breaking it (part 2)

| variant | caught by | error |
|---|---|---|
| r compared with nothing: `catRem(…, true, Refl)` for `binEq(r, n.bin)` | `catTested` | ``cannot unify Id<Bool>[binEq(r, n.bin), binEq(r, n.bin)] with Id<Bool>[binEq(r, n.bin), true]`` |
| `r < p` not tested | `catIf` | ``cannot unify Id<Bool>[both(sumIs(t, mul(p, q), r), binLt(r, p)), both(…, binLt(r, p))] with Id<Bool>[both(…), both(sumIs(t, mul(p, q), r), true)]`` |
| p from the digits of the first number, not of n | `catAt` | ``cannot unify Id<Nat>[toNat(tensBin(numDigits(first))), tens(numDigits(first))] with Id<Nat>[toNat(tensBin(numDigits(first))), tens(numDigits(n))]`` |
| `||` never tried (the `if (cat)` line deleted) | `catAt` | ``cannot unify Id<Bool>[reaches(false, catHits(false, n, toNat(t)), …), false] with Id<Bool>[reaches(cat, catHits(cat, n, toNat(t)), …), false]`` |
| a `||` that fails reported as `Passes` | `catRem` | ``cannot unify Id<Bool>[reaches(true, catHits(true, n, toNat(t)), …), false] with Id<Bool>[reaches(true, catHits(true, n, toNat(t)), …), true]`` |
| `joined` with the operands swapped (x · 10^d + v) | `joinedDigits` in part 1 (part 2's check reports only the pin `sixFifteen`: a failing pin hides an imported module's error, as on 2026 Day 11) | ``cannot unify Id<Nat>[natAdd(natMul(numeral(numDigits(a)), tens(numDigits(b))), numeral(numDigits(b))), …] with Id<Nat>[joined(numValue(a), b), …]`` |
| the `||` branch moved last in `reaches` | `splitOut` | ``cannot unify IsTrue(reaches(cat, goal, a, appendList<Num>(Cons<Num>(y, m), zs))) with IsTrue(cat ? reaches(cat, goal, joined(a, y), appendList<Num>(m, zs)) : false ? true : either(…))`` |
| the quotient hint one too many (`ti / pi + 1`) | the test, at run time | `refused: a difference or quotient of the search failed its test` on the example |

The first five weaken or skip what a proof uses. The swap is a wrong specification that the digits lemma refuses: x · 10^d + v is not "the
digits of v, then those of x". The seventh is a *right* specification: the order of the branches doesn't change any answer, but every proof
was written for the other order, so the first lemma that unfolds `reaches` stops (the printer drops the parentheses around `cat ? … : false`).
Rewriting the proofs would work; `catMore` would then need a lemma to drop the `false`.

## 15. Running it

```
fable run 2024/day07/part2.fab 2024/day07/example     # 11387
fable run 2024/day07/part2.fab 2024/day07/input       # 97902809384118
scripts/run.sh 2024 7 2                               # both bundles, timed
python3 2024/day07/reference/sweep.py                 # both parts, 300 random inputs against the references
```

The new cases: `concat` (zeros around `||`: `100: 10 0`, `200: 2 00`; leading zeros: `105: 1 05`; the order: `34512: 12 345` is false;
left to right: `33: 1 2 3`), `concat-ones` (fourteen ones against 1…1, true and false: the worst case) and `unpinned` (the example's three
equations no pin covers). Part 1's cases run under part 2 too. The sweep now draws placements of all three operators, numbers with a leading
zero one time in twenty, and test values that end in the last number's digits (the `||` remainder matches and the quotient decides): 300
inputs, 6,000 equations (2,090 true for part 2), 600 runs of part 2's bundles, 0 refusals, 0 differences.

## What is *not* proven (part 2)

- **The specification**: `joined` and the `||` branch of `reaches`, besides part 1's list. `joinedDigits` ties `joined` to the digits, and
  "the digits as written" (leading zeros count) is our reading. Four of the example's equations are pinned with three operators; 3267 and 292
  are pinned with two, and `possibleMore` carries them over in a proof we checked once (90 s) and left out of the file; 7290, 161011 and
  21037 only run.
- **That the hints pass**: `Int` `/` and `%` by p are plain code, as in part 1.
- **The worst case**: the search is exponential in the length of a line of ones (18 ones: 12–13 s). That is a matter of time, not of
  correctness, and puzzle lines are short.
- Part 1's list: the printer's ambiguity, getting to the lines, stack depth, the compiler and node.
