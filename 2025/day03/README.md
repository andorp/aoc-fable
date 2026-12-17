# 2025 Day 3: Lobby. The largest, for every bank, with nothing left to test

**Puzzle.** A bank is a line of batteries, each labeled with a digit from 1 to 9. Turn on exactly two of them. Their
digits, in the order they stand in, make a two-digit number. Find the largest one for each bank, and add them up. The example gives
98 + 89 + 78 + 92 = **357**.

Our input has 200 banks of 100 batteries. The Python reference ([`reference/part1.py`](reference/part1.py)) makes the number of every two
batteries, 990,000 in all, and gives **17092**.

**Plan.**

1. Write down what "the largest joltage a bank can produce" means: the bank can produce it, and everything it can produce is at most that.
2. Go through a bank once, and keep the best battery and the best two so far.
3. Prove that each step keeps them the best. Then the program is right for every bank, and there is nothing to check at run time.

Today's ideas:

- **"Some of them, in their order" as an inductive relation.** Each battery is on or off, and a value of the relation says which.
- **A maximum is a witness and a bound.** The bound is a function: give it anything the bank can produce, and it proves that it isn't larger.
- **A loop invariant that is proven at each step**, in place of a run-time test.

On the FableScript side: dead arms, a hypothesis that can't be used where one expects it, and what it costs in the checker to read an argument
twice. Hitchhiker sections: §6 (indexed families), §9 (`prop`), §5 (`impossible`), §23 (erasure). Checked with the released fable 0.48.0.

## 1. A bank

```fable
data Bank { MkBank(one : Digit, two : Digit, more : List<Digit>, erased rated : IsTrue(all<Digit>(notZero, Cons(one, Cons(two, more))))) }
function batteries(bank : Bank) -> List<Digit> = Cons(bank.one, Cons(bank.two, bank.more))
```

`Digit` is `D0` to `D9` ([`lib/decimal.fab`](../../lib/decimal.fab)). Two batteries have to be turned on, so a bank has at least two: the first
two are fields of their own, and a shorter bank can't be written. `rated` is a proof that no label is 0. It is erased, so in the JavaScript a bank is
`{ one, two, more }`.

This pays off later. The function that finds the largest joltage gets a `Bank`, so it never has to say what happens if there are too few.

## 2. Turning on two batteries

```fable
prop Sub<A>[ys : List<A>, xs : List<A>] {
    SubNil -> Sub<A>[Nil, Nil]
  | Keep<x : A, ys : List<A>, xs : List<A>>(rest : Sub<A>[ys, xs]) -> Sub<A>[Cons(x, ys), Cons(x, xs)]
  | Leave<x : A, ys : List<A>, xs : List<A>>(rest : Sub<A>[ys, xs]) -> Sub<A>[ys, Cons(x, xs)]
}
```

This is general, so it is in [`lib/elem.fab`](../../lib/elem.fab). `Sub<A>[ys, xs]` says that ys is what is left of xs when some elements are left out. A
value of it goes through xs and decides for each element: `Keep` or `Leave`, on or off. Nothing can change places, which is the puzzle's "You cannot
rearrange batteries".

```fable
function jolts(a : Digit, b : Digit) -> Nat = numeral(Cons(a, Cons(b, Nil)))
prop Makes(bank : List<Digit>)[n : Nat] { Two<a : Digit, b : Digit>(on : Sub<Digit>[Cons(a, Cons(b, Nil)), bank]) -> Makes(bank)[jolts(a, b)] }
```

`Makes(bank)[n]` means that the bank can produce n jolts. "Exactly two" is in the shape of the list `[a, b]`. The puzzle's example is a value of it:

```fable
erased function twoAndFour() -> Makes(oneToFive)[intToNat(24)] = Two(oneToFive, Leave(Keep(Leave(Keep(Leave(SubNil))))))
```

Read it as the bank 12345: off, on, off, on, off. The checker computes the number, 24.

A specification should also refuse. The bank 12 can't produce 21, and the 2 can't be used twice:

```fable
erased function notTwentyOne(p : Sub<Digit>[Cons(D2, Cons(D1, Nil)), Cons(D1, Cons(D2, Nil))]) -> Absurd = switch p {
  Leave<x, ys, xs>(rest) => switch rest { Keep<y, ys2, xs2>(none) => impossible "nothing after the 2"; Leave<y, ys2, xs2>(none) => impossible "nothing at all"; };
}
```

There is no arm for `Keep` in the first `switch`: it would need the 2 to be the 1. The checker sees that by itself.

## 3. The largest

```fable
data Largest(bank : List<Digit>, n : Nat) { MkLargest(can : Makes(bank)[n], most : (m : Nat, h : Makes(bank)[m]) -> IsTrue(natLeq(m, n))) }
```

Both halves are needed. Without `can`, 99 would be right for every bank. Without `most`, any two batteries would do. Together they allow one number only, since two
largest ones are each at most the other:

```fable
erased function oneLargest(bank : List<Digit>, n : Nat, m : Nat, a : Largest(bank, n), b : Largest(bank, m)) -> Id<Nat>[n, m] =
  natLeqAntisym(n, m, isTrueId(natLeq(n, m), b.most(n, a.can)), isTrueId(natLeq(m, n), a.most(m, b.can)))
```

`Makes` and `Sub` are `prop`s and `Largest` is a `data`. This proof is the reason: it takes a `Largest` apart to give an `Id`, which isn't a proposition. With `prop Largest`
it is refused: `a proposition eliminates only into a proposition; the exception is an empty one (ex-falso)`.

`Total` adds one such number for each bank, and `oneTotal` proves that the total is unique as well.

## 4. The algorithm: one pass

**The obvious way** tries every two batteries: n(n − 1)/2 for a bank of n. With n = 100 that is 4,950 for each bank and 990,000 in all, and it is fast enough.
With 5,000 batteries in a bank it is 12 million for one bank, and the Python reference takes 2.2 s.

**The tempting shortcut is wrong**: take the two largest digits. In 811111111111119 they are 9 and 8, but the 8 stands first, so the answer is 89. In 28 banks of our
input the two largest digits stand in the wrong order for that. Taking the largest digit first doesn't work either when it is in the last place (5 banks).

**One pass.** Suppose the best two of the batteries so far are known, and one more comes, d. What are the best two now?

- They may not include d. Then they are the old ones.
- Or d is one of them. It stands last, so it is the second digit. The first is any battery before it, and the best choice is the largest.

So keep two things: the best battery so far (`Top`) and the best two so far (`Pair`). Each new battery costs two comparisons, and a bank of n costs O(n).
This is dynamic programming in its smallest form: the best two are computed from the best one.

For 2342 it goes like this:

| battery | best one before it | best one and the battery | best two |
|---|---|---|---|
| 2, 3 | | | 23 |
| 4 | 3 | 34 | 34 |
| 2 | 4 | 42 | 42 |

## 5. The state carries its proofs

```fable
data Pair(seen : List<Digit>) { MkPair(a : Digit, b : Digit,
  erased isIn : Sub<Digit>[Cons(b, Cons(a, Nil)), seen],
  erased most : (x : Digit, y : Digit, p : Sub<Digit>[Cons(y, Cons(x, Nil)), seen]) -> IsTrue(natLeq(jolts(x, y), jolts(a, b)))) }
```

`seen` is what has been looked at, the newest first. `most` is the loop's invariant, as a function: for any two of the batteries seen, it proves that
they don't make more. `Top` is the same for one battery.

The step is the case analysis from above. In `pairMost` z is the new best number, and it is at least both candidates:

```fable
erased function pairMost(d : Digit, seen : List<Digit>, top : Digit, a : Digit, b : Digit, z : Nat,
    topMost : (x : Digit, p : Sub<Digit>[Cons(x, Nil), seen]) -> IsTrue(natLeq(digitNat(x), digitNat(top))),
    most : (x : Digit, y : Digit, p : Sub<Digit>[Cons(y, Cons(x, Nil)), seen]) -> IsTrue(natLeq(jolts(x, y), jolts(a, b))),
    old : Id<Bool>[natLeq(jolts(a, b), z), true], own : Id<Bool>[natLeq(jolts(top, d), z), true],
    x : Digit, y : Digit, p : Sub<Digit>[Cons(y, Cons(x, Nil)), Cons(d, seen)]) -> IsTrue(natLeq(jolts(x, y), z)) = switch p {
  Keep<y1, ys, xs>(rest) => ownPair(d, seen, top, z, topMost, own, x, rest);
  Leave<y1, ys, xs>(rest) => oldPair(seen, a, b, z, most, old, x, y, rest);
}
```

The two cases of the argument are the two constructors of `Sub`. `Keep` says that the newest battery d is on. Then y is d, and what is left, `rest`, says that x is one of the batteries
before it. `topMost` bounds x, and a smaller first digit makes a smaller number (`firstMono`). `Leave` says that d is off, and then the old invariant applies.

Nothing in here is about 100 batteries or about our input. `largest` takes any bank and returns the two batteries with the proof, without an `Option`:

```fable
data Jolts(bank : Bank) { MkJolts(a : Digit, b : Digit, erased ok : Largest(batteries(bank), jolts(a, b))) }
function largest(bank : Bank) -> Jolts(bank) = switch bank {
```

Day 2's program had to test its hints and could refuse. This one can't: every input that is a list of banks gets an answer.

**Backwards and forwards.** The loop puts each battery in front of `seen`, so in the end it holds the bank backwards. The theorem is about the bank. What connects them is a general lemma: if ys is what
is left of xs, the same holds of the two lists reversed.

```fable
erased function subReverse<A>(ys : List<A>, xs : List<A>, p : Sub<A>[ys, xs]) -> Sub<A>[reverse(ys), reverse(xs)] = subRevOnto(ys, xs, p)(Nil, Nil, SubNil)
```

`subRevOnto` is its version with accumulators, three lines, one for each constructor. The proof goes through the same steps as the reversal itself. No list is reversed at run time for this, since the lemma is erased.

## 6. Comparing numbers by their digits

The invariant speaks of numbers in `Nat`, and the program should not count to 98 to compare two of them. The release has no laws for `<` on `Int`. So the program compares digits from the front,
like one compares words, and the library now has the proof that for equally many digits this is the order of the numbers ([`lib/decimal.fab`](../../lib/decimal.fab)):

```fable
function digitsLeq(xs : List<Digit>, ys : List<Digit>) -> Bool = switch xs {
  Nil => true;
  Cons(d, xr) => switch ys { Nil => false; Cons(e, yr) => digitLt(d, e) ? true : (digitLt(e, d) ? false : digitsLeq(xr, yr)); };
}
erased function digitsLeqIs(xs : List<Digit>, ys : List<Digit>, same : Id<Nat>[lengthNat(xs), lengthNat(ys)]) -> Id<Bool>[digitsLeq(xs, ys), natLeq(numeral(xs), numeral(ys))] = switch xs {
```

- It is an equation between two `Bool`s, not "if this, then that". A maximum needs both directions: if the test says yes, the new number is at least the old one, and if it says no, it is at most that.
- `same` is needed. By its digits 9 comes after 10.
- The proof: the first digits differ, a < b. Then a·t + x < (a + 1)·t ≤ b·t ≤ b·t + y, where t is the power of ten for the rest, and x is below t. If they are equal, the same a·t is added on both sides,
  and the rest decides.

`digitLtIs`, the order of two digits, is proven by computing all hundred pairs.

## 7. Two things the checker taught us

**A hypothesis can't be applied directly in an arm of a `switch` on a proof.** We first wrote the `Leave` arm of `pairMost` in one line, with `most(x, y, rest)` in it:

```
totality error: `most` is applied in an `erased` argument but is not a named definition (it is a parameter
or a projected local), so the checker cannot prove it total: it may not terminate, …
```

There is no erased argument in sight. With a four-line file we tried what it depends on (`f` is the hypothesis, `p` the proof):

| | |
|---|---|
| `switch p { MkP<k>(q) => f(n, q); }`, where `P` is a `prop` | refused |
| the same, where `P` is a `data`, or with a `switch` on a `Nat` | accepted |
| `switch p { MkP<k>(q) => (u) => f(n, q); }`, under a lambda | accepted |
| `switch p { MkP<k>(q) => h(f, n, q); }`, where the lemma `h` applies `f` | accepted |

We took the last way, so `oldPair`, `ownPair`, `oldTop` and `forwardOne` exist. The third is the goal lambda of 2026 Day 7, with the hypothesis as an argument of the result.

**Take a state apart before using it twice.** The loop first passed `t` on as it was:

```
Cons(d, rest) => run(rest, Cons(d, seen), nextTop(d, seen, t), nextPair(d, seen, t, p));
```

That is fine as a program. But the pins below run it in the checker, which computes an argument again each time it is read (2026 Day 8). `t` is read for both results, and each of them reads it more than once. A pin with
5 batteries took about 11 s, and one with 8 didn't finish in a minute. With a `switch` on `t` and `p` first, 15 batteries take about a second:

```fable
  Cons(d, rest) => switch t {
    MkTop(top, topIn, topMost) => switch p {
      MkPair(a, b, isIn, most) => run(rest, Cons(d, seen), nextTop(d, seen, MkTop(seen, top, topIn, topMost)), nextPair(d, seen, MkTop(seen, top, topIn, topMost), MkPair(seen, a, b, isIn, most)));
    };
  };
```

`addBank` needed the same before the whole example could be pinned: the file wasn't checked after 110 s, and now takes 10 s, half of it for the pins.

## 8. Reading, and the pins

The banks are read back as on 2026 Day 11 ([`lib/reading.fab`](../../lib/reading.fab)): a guess that nobody trusts, kept only if the banks print as the very lines of the input. A 0, a letter, or a
bank with one battery prints as something else, so it is refused without code of its own. For an empty file the program refuses too. Its total would be 0, but that is hardly what was asked.

The four banks of the example and the whole way from its lines to the text printed are evaluated by the checker:

```fable
const eightAndNine : Id<String>[joltsText(bank2), "89"] = Refl;
const exampleAnswer : Id<String>[shown(exampleLines, answerOf(exampleLines, exampleDoc)), "357"] = Refl;
```

The proofs say that the program meets the specification. The pins say that the specification is the puzzle's. `printed` covers the last step for every input: the text is the number that the specification allows.

## 9. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Result |
|---|---|
| the first digit may be d itself (99 from one 9) | `cannot unify Top(Cons<Digit>(d, seen)) with Top(seen)` |
| always take the new pair | `cannot unify Id<Bool>[true, true] with Id<Bool>[true, natLeq(jolts(p.a, p.b), jolts(t.top, d))]` |
| keep the smaller battery | `cannot unify Id<Bool>[natLeq(digitNat(top), digitNat(d)), s] with Id<Bool>[natLeq(digitNat(top), digitNat(d)), true]` |
| compare only the first digits | `cannot unify Id<Bool>[digitsLeq(…), natLeq(…)] with Id<Bool>[joltsLeq(a, b, x, y), …]` |
| skip a battery | `cannot unify Top(Cons<Digit>(d, seen)) with Top(seen)` |
| stop before the last battery | `cannot unify Pair(seen) with Pair(reverseOnto<Digit>(Cons<Digit>(d, rest), seen))` |
| add ba instead of ab | `cannot unify Id<Int>[digitsInt(…), …] with Id<Int>[joltsInt(a, b), natToInt(jolts(a, b))]` |
| one more in the sum | `cannot unify Total[…, 10*(0+digitInt(a))+digitInt(b)+n] with Total[…, 10*(0+digitInt(a))+digitInt(b)+n+1]` |
| print one more | `cannot unify Id<String>[showInt(answer.n), showInt(s)] with Id<String>[shown(text, answer), showInt(s)]`, in `printed` (shown once the pin `exampleAnswer` is deleted: it fails as well, and hides this one) |
| `digitsLeq` goes on when the first digit is larger | `cannot unify Id<Bool>[digitLt(d, e) ? true : digitLt(e, d) ? false : …] with Id<Bool>[digitsLeq(…), …]`, in `lib/decimal.fab` |
| the specification lets batteries change places | `cannot unify Sub<Digit>[Cons<Digit>(y, …), bank] with Sub<Digit>[Cons<Digit>(x, …), bank]` |
| the specification without `most` | `` `Largest` has no field most ``, in `oneLargest` |
| a bank may have a 0 | `cannot unify IsTrue(true) … with IsTrue(all<Digit>(notZero, …))`, in `ratedAll` |

All of them are refused by the checker, none by the running program: it has no test that could refuse.

## 10. Running it

```
fable run 2025/day03/part1.fab 2025/day03/example      # 357
fable run 2025/day03/part1.fab 2025/day03/input        # 17092
scripts/run.sh 2025 3                                  # both JavaScript builds, timed
python3 2025/day03/reference/part1.py 2025/day03/example --trace   # bank by bank, like the puzzle
python3 2025/day03/reference/sweep.py                  # 300 random lists of banks
```

Times with the plain build in node, start-up included, the best of three runs on a machine that was busy with other things:

| Input | FableScript | Python, every two batteries |
|---|---|---|
| ours, 200 banks of 100 | 0.06 s | 0.19 s |
| 2,000 banks of 100 | 0.19 s | 1.7 s |
| 20,000 banks of 100 | 1.4 s | not run |
| one bank of 5,000 | 0.05 s | 2.2 s |

The optimized build takes about the same. [`results.md`](results.md) has every case three ways: all agree. The sweep compared 6,021 banks with the reference, with no wrong answer and no refusal.

## What is *not* proven

- **The specification**: `Sub`, `jolts`, `Makes`, `Largest`, `Total` and `render` say what the puzzle says. They are short, and pinned on its sentences.
- **That the printer is unambiguous**: no two banks print as the same line. That needs facts about `strcat` and `showInt` on unknown strings, which the release doesn't have.
- **Getting to the lines**: reading the file, and dropping blank lines and the spaces around a line (`textLines`).
- **Enough stack**: printing a bank back takes one stack frame for each battery (`digitsText`). 5,000 batteries in a bank are fine, and with 10,000 node stops with
  `RangeError: Maximum call stack size exceeded`. It is a crash, not a wrong number. The search itself is a loop.
- **The compiler** and node.
