# 2025 Day 3: Lobby. The largest, for every bank, with nothing left to test

**Puzzle.** A bank is a line of batteries, each labeled with a digit from 1 to 9. Turn on exactly two of them. Their
digits, in the order they stand in, make a two-digit number. Find the largest one for each bank, and add them up. The example gives
98 + 89 + 78 + 92 = **357**. In [part 2](#part-2-twelve-batteries) it is twelve batteries.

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

# Part 2: twelve batteries

**Puzzle.** The same banks, but now exactly twelve batteries are turned on, and they make a twelve-digit number. The example gives
987654321111 + 811111111119 + 434234234278 + 888911112111 = **3121910778619**, and our input **170147128753455**.

**What breaks.** Trying every choice is out: 100 batteries have about 10¹⁵ choices of twelve. Part 1's pass keeps the best one and the best two, with a type and a lemma
for each. Twelve types won't do.

**Plan.** Make the number of batteries a parameter k, in the specification and in the proof. Keep the best choice of *every* size from 0 to k. And go through the
bank from its last battery to its first, which makes the proof shorter than part 1's.

Today's ideas:

- **A table whose index is its size**: the type says that there is an entry for each size, and what each entry is the best of.
- **An entry that may not exist, with the reason**: "there are fewer than k batteries" is a proof, and it is what shows that the answer exists.
- **The recursion of the program, the relation and the proof is the same one.** Choosing the right end to start from does that.

## 11. The specification, for any number of batteries

```fable
prop Makes(k : Nat, bank : List<Digit>)[n : Nat] { On<ds : List<Digit>>(count : Id<Nat>[lengthNat(ds), k], on : Sub<Digit>[ds, bank]) -> Makes(k, bank)[numeral(ds)] }
```

"Exactly twelve batteries" was the shape of the list in part 1, `[a, b]`. Here it is an equation, `count`. The only place that says 12 is

```fable
function twelve() -> Nat = intToNat(12)
```

The puzzle says that the number of digits is "the only difference". That is a claim about two specifications, so it can be proven. For k = 2 each relation gives the other:

```fable
erased function fromTwo(bank : List<Digit>, n : Nat, h : MakesTwo(bank)[n]) -> Makes(intToNat(2), bank)[n] = switch h {
erased function toTwo(bank : List<Digit>, n : Nat, h : Makes(intToNat(2), bank)[n]) -> MakesTwo(bank)[n] = switch h {
```

`MakesTwo` is part 1's `Makes`, imported under another name: `import { Makes as MakesTwo, … } from "./part1.fab"`. `Largest` and `Total` are part 1's with a k. A bank is part 1's bank with a proof that it
has k batteries:

```fable
data Long(k : Nat) { MkLong(bank : Bank, erased enough : IsTrue(natLeq(k, lengthNat(batteries(bank))))) }
```

## 12. The algorithm: the best of every size

Suppose the best choice of each size is known for some batteries, and there is one more, d, *in front* of them. The best k + 1 of all of them are the larger of two:

- d is off: the best k + 1 of the others.
- d is on: d, followed by the best k of the others.

For 23423478, from the last battery to the first, with the sizes 1 to 4:

| d | seen | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 8 | 8 | 8 | few | few | few |
| 7 | 78 | 8 | 78 | few | few |
| 4 | 478 | 8 | 78 | 478 | few |
| 3 | 3478 | 8 | 78 | 478 | 3478 |
| 2 | 23478 | 8 | 78 | 478 | 3478 |
| 4 | 423478 | 8 | 78 | 478 | 4478 |
| 3 | 3423478 | 8 | 78 | 478 | 4478 |
| 2 | 23423478 | 8 | 78 | 478 | 4478 |

Each entry comes from the line above it: the one in the same column, or d in front of the one to its left. This is dynamic programming over (batteries seen, size). It makes k comparisons for each battery,
O(k·n) for a bank: 240,000 for our input. A comparison looks at up to twelve digits, but it stops at the first that differs.

**The standard trick is greedy**, and it is what the reference ([`reference/part2.py`](reference/part2.py)) does: the first digit is the largest one that leaves eleven batteries after it, the leftmost
of them if there are several. Then the same for the second digit, in what comes after. It is shorter and faster. Its proof needs an exchange argument: why the *leftmost*, and why a digit taken early is never regretted. The
table needs only the two cases above, and it is fast enough.

**Why from the back?** Part 1 went forward, and its new battery was the last digit. Then the batteries seen are the bank backwards, and the facts have to be carried over with `subReverse`. From the back,
the batteries seen are the end of the bank, in its own order, and the new battery is the *first* digit. So the two cases are literally the constructors of `Sub<Digit>[xs, Cons(d, seen)]`: `Keep` and `Leave`.
Nothing is reversed, neither a list nor a proof.

## 13. An entry, and the table

```fable
function AtMost(k : Nat, seen : List<Digit>, z : Nat) -> Prop = (xs : List<Digit>, count : Id<Nat>[lengthNat(xs), k], p : Sub<Digit>[xs, seen]) -> IsTrue(natLeq(numeral(xs), z))
data Best(seen : List<Digit>, k : Nat) {
  Few(erased few : IsTrue(natLeq(S(lengthNat(seen)), k)))
  | These(ds : List<Digit>, erased count : Id<Nat>[lengthNat(ds), k], erased isIn : Sub<Digit>[ds, seen], erased most : AtMost(k, seen, numeral(ds)))
}
```

`AtMost` is a name for a "for all": no choice of k batteries makes more than z. An entry is either the best k batteries with their proofs, or a proof that there are fewer than k. Without `Few` we would need a
number for "no choice", such as 0 or −1, and a comment that says what it means.

```fable
data Table(seen : List<Digit>)[k : Nat] {
  NoneOn -> Table(seen)[Z]
  | Sizes<k : Nat>(best : Best(seen, S(k)), less : Table(seen)[k]) -> Table(seen)[S(k)]
}
```

A `Table(seen)[k]` has the sizes k, k − 1, …, 1, and no choice at all is the only one of size 0. One more battery makes a table of the same size, entry by entry:

```fable
function next(d : Digit, erased seen : List<Digit>, erased k : Nat, table : Table(seen)[k]) -> Table(Cons(d, seen))[k] = switch table {
  NoneOn => NoneOn(Cons(d, seen));
  Sizes<j>(best, less) => Sizes(Cons(d, seen), step(d, seen, j, best, front(seen, j, less)), next(d, seen, j, less));
}
```

In an array, the classic mistake is to update it in the wrong direction, so that an entry is built from a *new* one and d is used twice. Here the new table is another value with another type, `Table(Cons(d, seen))`, and `step`
asks for entries of the old one.

## 14. The proof

```fable
erased function bound(d : Digit, seen : List<Digit>, k : Nat, ds : List<Digit>, z : Nat, count : Id<Nat>[lengthNat(ds), k], most : AtMost(k, seen, numeral(ds)),
    own : Id<Bool>[natLeq(numeral(Cons(d, ds)), z), true], old : AtMost(S(k), seen, z),
    xs : List<Digit>, p : Sub<Digit>[xs, Cons(d, seen)]) -> (c : Id<Nat>[lengthNat(xs), S(k)]) -> IsTrue(natLeq(numeral(xs), z)) = switch p {
  Keep<x, ys, zs>(rest) => (c) => isOn(d, seen, k, ds, z, count, most, own, ys, predEq(lengthNat(ys), k, c), rest);
  Leave<x, ys, zs>(rest) => (c) => old(ys, c, rest);
}
```

z is the new best. `own` says that it is at least d followed by the best k, and `old` that it is at least every choice without d. For any choice xs:

- `Leave`: d is off, so xs is a choice of the old batteries, and `old` is the answer.
- `Keep`: xs is d followed by ys, a choice of k of the old ones. `most` says that ys makes at most what ds makes. With the same digit d in front of both the order stays. That is `frontSame`
  ([`lib/decimal.fab`](../../lib/decimal.fab)), new today: both numbers grow by d·10ᵏ.

This one lemma replaces part 1's `topMost`, `pairMost`, `onlyOne` and `onlyTwo`. The length of the choice, c, is an argument of the *result*, so that the `switch` refines it (the goal lambda of 2026 Day 7). `old` is applied under that lambda,
where part 1 needed a helper (section 7).

**Too few batteries.** When no choice of size k + 1 was possible before, d in front of the best k is the only candidate, and `old` has to hold for choices that don't exist. If there were one, it would be longer than the list it is
taken from, and `subShorter` ([`lib/elem.fab`](../../lib/elem.fab)) says that this can't be:

```fable
erased function subShorter<A>(ys : List<A>, xs : List<A>, p : Sub<A>[ys, xs]) -> IsTrue(natLeq(lengthNat(ys), lengthNat(xs))) = switch p {
```

**The answer exists.** In the end the entry for k is `These` or `Few`. A `Long(k)` has k batteries, so it can't be `Few`. We would like to write that arm as a `switch` on the contradiction, with no cases. But the proofs are erased and the arm
is part of the program:

```
quantity error: `few` is erased (0 runtime uses) but is used between 0 and many times
```

So the arm returns something. What it returns doesn't matter, as a contradiction proves everything, also that no battery at all is the best choice:

```fable
  Few(few) => MkJolts(k, bank, Nil, notFew(k, bank, enough, few));
erased function notFew(k : Nat, bank : List<Digit>, enough : IsTrue(natLeq(k, lengthNat(bank))), few : IsTrue(natLeq(S(lengthNat(bank)), k))) -> Largest(k, bank, numeral(Nil)) =
  switch leqNotLt(k, lengthNat(bank), enough, few) { }
```

It looks like a default value, the thing we wanted to avoid. The difference is `notFew`: without the proof that the arm is dead it doesn't check. As in part 1, `largest` returns an answer for every bank, with no test that could fail.

## 15. A wrong guess by the unifier

`Total` first had `Largest(k, batteries(long.bank), n)` in it, and a proof that only puts a bank in front of a total was refused:

```
type error: cannot unify switch n { Z => 0; S(p) => 1+natToInt(p); } with s
```

The index of the result is `natToInt(n) + s`. The checker has to find n and s by itself, and here it compared the two parts of the sum crosswise. In a six-line file it happens when an earlier field's type reads an implicit through a projection,
`long.bank`. With a function in its place the same proof is accepted:

```fable
function labels(k : Nat, long : Long(k)) -> List<Digit> = batteries(long.bank)
```

If the checker mixes up two parts of a sum, look for a projection in the constructor's type before you doubt the proof.

## 16. What to pin, and what it costs

The checker can run the search for twelve of fifteen batteries. It takes 10 seconds for one bank, and about a minute for all four. With the sum and the text as well, `fable check` goes from 11 s to 184 s, and `fable run` pays that each
time. Part 1's remedy was to take the state apart before two functions read it. Here that is `less`, which `front` and `next` both read. With a `switch` on it first, the check with one bank went from 21 s to more than 200 s, where we stopped it.
Rebuilding each new entry before it goes into the table took 43 s. So `next` is as it was. We don't know why part 1's remedy fails here.

But what would that pin tell us? The program is proven for every k and every bank. What a pin can still test is the specification, and that doesn't need the search. The puzzle says which batteries are on:
"everything except a 2 battery, a 3 battery, and another 2 battery near the start".

```fable
const count3 : Id<Nat>[lengthNat(on3), twelve()] = Refl;
erased function turned3() -> Sub<Digit>[on3, bank3] = Leave(Leave(Keep(Leave(Keep(Keep(Keep(Keep(Keep(Keep(Keep(Keep(Keep(Keep(Keep(SubNil)))))))))))))))
```

Off, off, on, off, and then all the others on. The program runs on a smaller example, the one in the table of section 12:

```fable
const bestFour : Id<String>[onText(intToNat(4), labels(intToNat(4), eight), largest(intToNat(4), eight)), "4478"] = Refl;
```

We first wrote the four choices as `Makes(twelve(), bank1)[numeral(on1)]`, and the check took over a minute longer: a type that contains `numeral` of twelve known digits makes the checker work on that number. Then the two fields are pinned separately.

## 17. Try breaking it, part 2

| Change | Result |
|---|---|
| always put the new battery in front | `cannot unify Id<Bool>[digitsLeq(bs, Cons<Digit>(d, ds)), …] with Id<Bool>[true, …]` |
| never do it | the same with `Id<Bool>[false, …]` |
| keep the smaller one | `cannot unify Id<Bool>[natLeq(numeral(bs), numeral(Cons<Digit>(d, ds))), s] with Id<Bool>[natLeq(numeral(bs), numeral(Cons<Digit>(d, ds))), true]` |
| put d in front of the entry of the same size | `cannot unify Best(seen, S(j)) with Best(seen, j)` |
| put d behind instead of in front | `cannot unify Id<Nat>[S(lengthNat<Digit>(ds)), S(k)] with Id<Nat>[lengthNat<Digit>(appendList<Digit>(ds, …)), S(k)]` |
| skip a battery | `cannot unify Table(rest)[k] with Table(Cons<Digit>(d, rest))[k]` |
| still "few" when the new battery makes it enough | `cannot unify IsTrue(natLeq(S(lengthNat<Digit>(seen)), S(k))) with IsTrue(natLeq(S(lengthNat<Digit>(Cons<Digit>(d, seen))), S(k)))` |
| before the first battery, the best choice of each size is empty | `cannot unify Id<Nat>[lengthNat<Digit>(Nil<Digit>), lengthNat<Digit>(Nil<Digit>)] … with Id<Nat>[lengthNat<Digit>(Nil<Digit>), S(j)]` |
| `Long` doesn't ask for k batteries | `cannot unify IsTrue(natLeq(Z, …)) with IsTrue(natLeq(k, lengthNat<Digit>(labels(k, long))))` |
| one more in the sum | `cannot unify Total(k)[…, digitsInt(ds, 0)+n] with Total(k)[…, digitsInt(ds, 0)+n+1]` |
| print one more | `cannot unify Id<String>[showInt(answer.n), showInt(s)] with Id<String>[shown(text, answer), showInt(s)]` |
| the specification says eleven | `cannot unify Truth with IsTrue(not(eq(ofText(MkBank(…)), "12345678912"))) …`, in `elevenRead` |
| the specification doesn't count the batteries | `cannot unify Id<Nat>[k, k] with Id<Nat>[lengthNat<Digit>(ds), k]` |
| the specification without `most` | `this function is applied to too many arguments — it takes 4 but is given 5` |

## 18. Running it, part 2

```
fable run 2025/day03/part2.fab 2025/day03/example      # 3121910778619
fable run 2025/day03/part2.fab 2025/day03/input        # 170147128753455
scripts/run.sh 2025 3 2                                # both JavaScript builds, timed
python3 2025/day03/reference/part2.py 2025/day03/example --literal   # every choice of twelve, for short banks
python3 2025/day03/reference/sweep2.py                 # 300 random lists of banks
```

Times with the plain build in node, start-up included, the best of five runs on a shared machine:

| Input | FableScript, the table | Python, greedy |
|---|---|---|
| ours, 200 banks of 100 | 0.06 s | 0.02 s |
| 2,000 banks of 100 | 0.24 s | 0.04 s |
| 20,000 banks of 100 | 1.9 s | 0.21 s |
| one bank of 5,000 | 0.04 s | 0.02 s |

The optimized build takes the same. Greedy wins on every line: on the largest input it is nine times faster, in Python. For our input the difference is 40 ms, a fair price for a proof with two cases. The sweep compared 2,579 banks with the
reference, 1,338 of them also by the literal rule. No answer was wrong, and the 27 lists with a bank that is too short were all refused.

## What is *not* proven, part 2

The list of part 1 holds here too: the specification, the printer, getting to the lines, the stack and the compiler. In detail:

- **The specification** is `twelve`, `Makes`, `Largest` and `Total`. That it is part 1's for two batteries is proven (`fromTwo`, `toTwo`), for the joltages that a bank can make.
- **Enough stack.** `tableOf` calls itself once for each battery, so it isn't a loop, unlike part 1's `run`. A bank of 7,000 is fine. With 10,000 it is still `digitsText` that stops first, with the same `RangeError`.
- **That greedy is right** is not claimed by anything here. The reference uses it, and is checked against the literal rule on short banks.
