# 2024 Day 2: Red-Nosed Reports. A test that decides the rules, proven both ways

**Puzzle.** Each line of the input is a report: a list of numbers, the levels. A report is safe when the levels are all increasing or
all decreasing, and any two adjacent levels differ by at least one and at most three. How many reports are safe? In the example,
`7 6 4 2 1` and `1 3 6 7 9` are, and the other four aren't: **2**.

Our input has 1,000 reports of 5 to 8 levels each, the levels between 1 and 99. The Python reference
([`reference/part1.py`](reference/part1.py)) tests the two rules as written, three passes over the adjacent pairs ("all increasing",
"all decreasing", "the differences"), and gives **299**.

**Plan.**

1. Write the rules literally: three tests over the adjacent pairs, joined as the sentence joins them. That is the specification,
   and nothing runs it.
2. Write the program the way one would by hand: read the direction off the first two levels, then walk the report once, testing
   each step against one condition, "one to three above the last" (or below).
3. Prove, for every report, that the program's test *decides* the specification: it says yes exactly when the report is safe, and no
   exactly when it isn't. Then the count is the specification's count, with no run-time check.

Today's ideas:

- **A count needs both answers right.** A test that is only *sound* (its "yes" implies safe) can undercount without anyone noticing:
  every wrong "no" is a report missing from the total. So the program's test returns its answer with the evidence either way,
  `Decided(b)`, and a loop that counts such answers gives `tally` of the specification (`tallyDecided`,
  [`lib/pairs.fab`](../../lib/pairs.fab)).
- **"Either all this or all that", decided by the first step.** If the first two levels increase, they don't decrease, so "all
  decreasing" is already false: the "or" of two "for all"s is one of them, picked by one comparison.
- **Two chain tests are one.** "Every level and the next are increasing" and "every level and the next differ by one to three" are
  together "every level and the next are one to three apart, upwards" (`inOrderBoth`, [`lib/sorted.fab`](../../lib/sorted.fab)).

On the FableScript side: a checker loop that refuses an equation between two different recursive functions, and how two implications
replace it; a function parameter applied inside the implicits of `trans`, refused in an erased argument. Hitchhiker sections: §7 (Π
types), §9 (`Id`), §23 (erasure), §24 (totality). Checked with the released fable 0.48.0.

It builds on [Day 1](../day01/README.md): `inOrder` is the test Day 1 wrote for "in ascending order", used here with other relations;
the input is read by printing back, as there ([2026 Day 11](../../2026/day11/README.md)), with numbers read once into binary (`Num`,
[2025 Day 5](../../2025/day05/README.md)).

## 1. A report

```fable
data Report { MkReport(first : Num, more : List<Num>) }
function levels(r : Report) -> List<Nat> = switch r { MkReport(a, more) => map(numValue, Cons(a, more)); }
```

A report has a first level and the rest. "A report with no levels" would be safe by both rules (nothing breaks them), and a blank line
in the middle of the input would then count as a safe report. With a first level in the type it can't be written: a blank line doesn't
print back as any `Report`, so the reading refuses it.

Each level is a `Num` ([`lib/decimal.fab`](../../lib/decimal.fab)): the digits as written, their number in binary, and an erased proof
that the two agree (`numBinIs`). The specification reads the number as a `Nat` (`numValue`); the program compares the binary. A `Nat`
of a 30-digit level would never finish being built, and the specification is never run, so that costs nothing.

## 2. The rules, as written

```fable
function increasing(a : Nat, b : Nat) -> Bool = natLt(a, b)
function decreasing(a : Nat, b : Nat) -> Bool = natLt(b, a)
```

"Increasing" is strict: the puzzle's "`4 4` is neither an increase or a decrease" says so, and a pin holds it (section 8).

```fable
const three : Nat = S(S(S(Z)));
function gentle(a : Nat, b : Nat) -> Bool = both(natLeq(S(Z), apart(a, b)), natLeq(apart(a, b), three))
```

"Differ by at least one and at most three", with `apart` (|a − b| on `Nat`, [`lib/nat.fab`](../../lib/nat.fab)). Both rules are about
*adjacent* levels, every level and the next. Day 1 wrote exactly that test for "in ascending order", and it never looks at what the
relation is:

```fable
function leads<A>(le : (A, A) -> Bool, a : A, xs : List<A>) -> Bool = switch xs { Nil => true; Cons(b, rest) => le(a, b); }
function inOrder<A>(le : (A, A) -> Bool, xs : List<A>) -> Bool = switch xs {
  Nil => true;
  Cons(a, rest) => both(leads<A>(le, a, rest), inOrder<A>(le, rest));
}
```

So the specification is three `inOrder`s, joined as the sentence joins them:

```fable
function safe(xs : List<Nat>) -> Bool =
  both(either(inOrder<Nat>(increasing, xs), inOrder<Nat>(decreasing, xs)), inOrder<Nat>(gentle, xs))
function safeReport(r : Report) -> Bool = safe(levels(r))
```

and the answer is how many reports pass it:

```fable
function Answer(rs : List<Report>) -> Type = Tallied<Report>(safeReport, rs)
```

with `Tallied` from [`lib/pairs.fab`](../../lib/pairs.fab), new today:

```fable
data Tallied<A>(f : (A) -> Bool, xs : List<A>) { MkTallied(n : Nat, erased ok : Id<Nat>[n, tally<A>(f, xs)]) }
```

`tally(f, xs)` ([`lib/list.fab`](../../lib/list.fab)) is the number of elements that pass f, the plainest "how many" there is, and
`exactly` turns it into the repository's other reading of "how many": exactly n positions of the input hold a safe report
(`HowMany`, by `tallyIs`).

**A rule that says nothing new.** "At least one" is implied by the first rule: a strictly increasing pair differs by at least one. Drop it
from `gentle` and the proofs below still go through (after one `cong` that spells `gentle` out is changed), with the same answers.
Only a pin says that `5 5` is not gentle (section 8). We keep it because the puzzle says it, and the pin because a specification should
be the puzzle's sentence, not an equivalent one we worked out.

## 3. The algorithm, and why it needs no technique

1,000 reports of at most 8 levels: about 7,000 comparisons, whichever way one tests them. The reference makes three passes per report
and takes 20 ms in Python. There is no algorithmic problem to solve, and we don't pretend otherwise: the work of the day is in what the
program is *proven* to compute.

Still, the program is written the way one would test a report by hand, and not as the specification is:

```fable
const threeBin : Bin = B1(B1(BZ));
function binUp(a : Bin, b : Bin) -> Bool = binLt(a, b) ? binLeq(b, add(a, threeBin)) : false
function numUp(x : Num, y : Num) -> Bool = binUp(x.bin, y.bin)
function numDown(x : Num, y : Num) -> Bool = binUp(y.bin, x.bin)
```

One step up is a + 1 ≤ b ≤ a + 3, in binary ([`lib/bin.fab`](../../lib/bin.fab)), so a level of 30 digits costs its 100 bits, not its
value. The direction comes from the first two levels, and then one walk tests every step against it:

```fable
function decide(r : Report) -> Decided(safeReport(r)) = switch r {
  MkReport(a, more) => switch more {
    Nil => Passes(safeReport(MkReport(a, Nil)), Refl);
    Cons(b, rest) => decideDir(a, b, rest, binLt(a.bin, b.bin), Refl);
  };
}
function decideDir(a : Num, b : Num, rest : List<Num>, s : Bool, erased e : Id<Bool>[binLt(a.bin, b.bin), s]) -> Decided(safeReport(MkReport(a, Cons(b, rest)))) {
  if (s) { return decideUp(a, b, rest, e, inOrderLoop<Num>(numUp, Cons(a, Cons(b, rest))), Refl); }
  return decideDown(a, b, rest, e, inOrderLoop<Num>(numDown, Cons(a, Cons(b, rest))), Refl);
}
```

One pass per report instead of three, and it stops at the first bad step. The walk is `inOrderLoop`, the same test as `inOrder` written as a
loop: `inOrder` calls itself inside `both`, which is not a tail call (an argument is computed before the call), so a report of 100,000
levels would need 100,000 stack frames.

```fable
function inOrderLoop<A>(r : (A, A) -> Bool, xs : List<A>) -> Bool = switch xs {
  Nil => true;
  Cons(a, rest) => leads<A>(r, a, rest) ? inOrderLoop(r, rest) : false;
}
```

The `?` with a recursive call in an arm is a loop; the `--opt` bundle's `inOrderLoop` is a `while (true)`.

A report of one level is safe: `decide` passes it with `Refl`, since the checker computes `safeReport(MkReport(a, Nil))` to `true`
whatever `a` is (every `inOrder` of a one-element list is `both(true, true)`).

## 4. A decision, with its evidence

`decide` doesn't return a `Bool`. It returns

```fable
data Decided(b : Bool) { Passes(erased yes : Id<Bool>[b, true]) | Fails(erased no : Id<Bool>[b, false]) }
```

([`lib/prop.fab`](../../lib/prop.fab), new): "b is true" or "b is false", with the equation erased. In the JavaScript, `Passes` and `Fails` are two constants,
and the data parameter `safeReport(…)` is gone; nothing computes the specification.

Why both ways? The certificates of earlier days were *sound*: a `true` came with a proof, and a `false` became a refusal. Here a `false`
is an answer too: an unsafe report counts zero. If the program's test were only sound, say it wrongly required steps of at most *two*,
every safe report with a step of three would be counted as unsafe, and the total would be wrong with nobody the wiser. On our input that
gives 39 instead of 299. With `Decided`, the `Fails` arm needs a proof that the report is *not* safe, and there is none for such a report.

The count is then a loop over the decisions ([`lib/pairs.fab`](../../lib/pairs.fab)):

```fable
function tallyWalk<A>(erased f : (A) -> Bool, decide : (x : A) -> Decided(f(x)), erased xs : List<A>, rest : List<A>, acc : Nat,
    erased inv : Id<Nat>[tally<A>(f, xs), natAdd(tally<A>(f, rest), acc)]) -> Tallied<A>(f, xs) = switch rest {
  Nil => MkTallied(f, xs, acc, sym(inv));
  Cons(x, more) => switch decide(x) {
    Passes(yes) => tallyWalk(f, decide, xs, more, S(acc), passStep<A>(f, xs, x, more, acc, inv, yes));
    Fails(no) => tallyWalk(f, decide, xs, more, acc, failStep<A>(f, xs, x, more, acc, inv, no));
  };
}
```

Its state carries "the whole count is what is left plus what we have" as an erased equation, as Day 1's sum did. `f` is erased: the
specification is a type here, never a value. The day's answer is one line:

```fable
function certify(rs : List<Report>) -> Answer(rs) = tallyDecided<Report>(safeReport, decide, rs)
```

**A refusal you won't see.** We first wrote the step's proof inline, `trans(inv, failStep(f(x), tally<A>(f, more), acc, no))`. The checker
refused it:

```
lib/pairs.fab:165:54: totality error: `f` is applied in an `erased` argument but is not a named definition (it is a parameter or a
projected local), so the checker cannot prove it total: it may not terminate, so it cannot appear in an `erased` argument. …
```

`f` is a parameter, so the checker can't know that `f(x)` terminates, and an erased proof built on a diverging term would be no proof.
Writing the `Bool` as an implicit (`failStep<f(x)>(…)`, which [2026 Day 10 part 2](../../2026/day10/README.md) found to be accepted) didn't
help here. With small files, one change at a time, the refusal turned out to depend on the erased slot's *type*, not on the term: the same
`step<f(x)>(n, e)` is accepted in a slot of type `Id<Nat>[n, n]` and refused in one of type `Id<Nat>[pick(f(x), n), n]`, with or without
`trans`, in a loop or not. Our loop's slot, `Id<Nat>[tally<A>(f, xs), …]`, mentions `f`. The fix is to take the whole step into a lemma and
pass `f` *unapplied*: `passStep<A>(f, xs, x, more, acc, inv, yes)` is accepted in that same slot. Inside the lemma, `f` is an ordinary
parameter and may be applied anywhere.

## 5. The proof: the program's test decides `safe`

What has to be shown, for a report `a b rest`: if the walk up passes, the report is safe; if it fails (and the first two levels increase),
it isn't; the same for the walk down. Three steps, each an *equation*, so that both answers carry over.

**Binary is the numbers.** `binLtIs` and `binLeqIs` ([`lib/bin.fab`](../../lib/bin.fab)) say that `binLt` and `binLeq` *are* `natLt`
and `natLeq` of the numbers, not only that they imply them ([2025 Day 9 part 2](../../2025/day09/README.md) proved them complete), and
`addSound` gives the sum. So the binary step is a step in numbers:

```fable
function natUp(a : Nat, b : Nat) -> Bool = natLt(a, b) ? natLeq(b, natAdd(a, three)) : false
```

```fable
erased function binUpIs(a : Bin, b : Bin) -> Id<Bool>[binUp(a, b), natUp(toNat(a), toNat(b))] =
  bothCong(binLt(a, b), natLt(toNat(a), toNat(b)), binLeq(b, add(a, threeBin)), natLeq(toNat(b), natAdd(toNat(a), three)),
    binLtIs(a, b), trans(binLeqIs(b, add(a, threeBin)), cong((z : Nat) => natLeq(toNat(b), z), addSound(a, threeBin))))
```

`bothCong` ([`lib/prop.fab`](../../lib/prop.fab), new) rewrites both tests of an "and"; `binUp`'s `c ? d : false` is `both(c, d)` unfolded,
so the checker takes one for the other. `numUpIs` carries it to the numerals with `numBinIs`. That `toNat(threeBin)` is `three` the checker computes.

**One step up is "increasing and gentle".** This is the one fact about numbers the day needs, and it is an induction on both levels:

```fable
erased function risesIs(a : Nat, b : Nat) -> Id<Bool>[natUp(a, b), both(increasing(a, b), gentle(a, b))] = switch a {
  Z => switch b { Z => Refl; S(q) => Refl; };
  S(p) => switch b { Z => Refl; S(q) => risesIs(p, q); };
}
```

Every case but the last computes: from 0, both sides are `natLeq(b, 3)` once b is positive (`apart(Z, b)` is `b`), and both are `false`
for b = 0. One more on both sides changes neither: `natLt`, `natLeq`, `natAdd` and `apart` each peel one `S` off both arguments. The
representation is why it is this short: with `apart` and `natAdd` recursing on their first argument, "b − a between 1 and 3" never needs a
subtraction. Down is up with the levels swapped, and `apartSym` for the distance (`fallsIs`).

**Two chain tests are one.** The walk tests "one to three above" at every step, the specification tests "increasing" and "gentle" at every
step, separately. In general ([`lib/sorted.fab`](../../lib/sorted.fab), S7):

```fable
erased function inOrderBoth<A>(p : (A, A) -> Bool, q : (A, A) -> Bool, r : (A, A) -> Bool, e : (a : A, b : A) -> Id<Bool>[r(a, b), both(p(a, b), q(a, b))],
    xs : List<A>) -> Id<Bool>[inOrder<A>(r, xs), both(inOrder<A>(p, xs), inOrder<A>(q, xs))] = switch xs {
```

by induction, with `bothSwap` ((a ∧ b) ∧ (c ∧ d) = (a ∧ c) ∧ (b ∧ d), [`lib/prop.fab`](../../lib/prop.fab)) to regroup. `inOrderMapIs`
moves a chain test through `map(numValue, …)`: when the two relations agree at every pair, the tests are *equal* (Day 1's `inOrderMap` was
only the implication). Together:

```fable
erased function upIs(xs : List<Num>) -> Id<Bool>[inOrder<Num>(numUp, xs), both(inOrder<Nat>(increasing, map<Num, Nat>(numValue, xs)), inOrder<Nat>(gentle, map<Num, Nat>(numValue, xs)))] =
  trans(inOrderMapIs<Num, Nat>(numUp, natUp, numValue, (x : Num, y : Num) => numUpIs(x, y), xs),
    inOrderBoth<Nat>(increasing, gentle, natUp, (a : Nat, b : Nat) => risesIs(a, b), map<Num, Nat>(numValue, xs)))
```

**The direction.** "All increasing or all decreasing" is an "or" of two "for all"s; the program evaluates one. If the walk up passed,
"all increasing" and "gentle" hold, and the "or" holds by its left side (`upSafe`, a lemma about three `Bool` variables). If it failed, we
need "not safe", and here the first comparison matters: the first two levels increase, so they don't decrease (`natLtAsym`,
[`lib/natprops.fab`](../../lib/natprops.fab)), so "all decreasing" is `both(false, …)`, false, and a safe report would have to be all
increasing:

```fable
erased function upOnly(u : Bool, d : Bool, g : Bool, ed : Id<Bool>[d, false], h : IsTrue(both(either(u, d), g))) -> IsTrue(both(u, g)) =
  switch ed { Refl => upOnlyBy(u, g, h); }
```

`upNo` puts it together as a contrapositive (`falseBy`): a safe report would be all increasing and gentle, so (`upIs` backwards) the walk
would pass, and it didn't. The walk down is the mirror, where "the first two levels don't increase" rules out "all increasing" directly.
Equal first levels go down, and fail at the first step, as they should: neither direction holds.

**The checker problem we went around.** The walk is `inOrderLoop`, the specification `inOrder`, and the natural lemma between them is an
equation, proven by the same induction as everything else:

```
erased function inOrderLoopIs<A>(r : (A, A) -> Bool, xs : List<A>) -> Id<Bool>[inOrderLoop<A>(r, xs), inOrder<A>(r, xs)] = switch xs {
```

The release refuses it, with each of the two proofs we tried (a `cong`, and the other side passed as a variable):

```
lib/sorted.fab:517:122: budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to compare; raise --force-depth or reduce the index
```

`CLAUDE.md` records the problem from [2025 Day 11 part 2](../../2025/day11/README.md): two different recursive functions applied to one
unknown argument, on the two sides of an `Id`. Today's version is sharper. Even a lemma that only passes such an equation on is refused:

```
function f(xs : List<Int>) -> Bool = switch xs { Nil => true; Cons(a, rest) => f(rest); }
function g(xs : List<Int>) -> Bool = switch xs { Nil => true; Cons(a, rest) => g(rest); }
erased function same(t : Bool, n : Bool, e : Id<Bool>[t, n]) -> Id<Bool>[t, n] = e
erased function viaId(xs : List<Int>, e : Id<Bool>[f(xs), g(xs)]) -> Id<Bool>[f(xs), g(xs)] = same(f(xs), g(xs), e)
```

(returning `e` itself checks). So no `trans`, `cong` or `sameBy` can produce one either. One recursive function on both sides is fine,
also with different arguments, and so is `inOrder(up, xs)` against `inOrder(down, xs)` with non-recursive relations; but `h(f, xs)`
against `h(g, xs)` with recursive `f` and `g` is refused too. We didn't try to state "the program's test equals `safeReport`" after that:
the two unfold into `inOrderLoop` and `inOrder`, and the day counts through `Decided`, which needs only the two implications below. ([`lib/list.fab`](../../lib/list.fab) has `tallyCong` now, tests equal at every element count alike, for the days whose tests
can be proven equal; we wrote it for this day before we met the problem.)

What does check is each direction as an implication, with the hypothesis as a goal lambda:

```fable
erased function inOrderLoopSound<A>(r : (A, A) -> Bool, xs : List<A>) -> (h : IsTrue(inOrderLoop<A>(r, xs))) -> IsTrue(inOrder<A>(r, xs)) = switch xs {
  Nil => (h) => trivial;
  Cons(a, rest) => (h) => andI(leads<A>(r, a, rest), inOrder<A>(r, rest), andL(leads<A>(r, a, rest), inOrderLoop<A>(r, rest), h),
    inOrderLoopSound<A>(r, rest)(andR(leads<A>(r, a, rest), inOrderLoop<A>(r, rest), h)));
}
```

and `inOrderLoopComplete` the other way. `andL` accepts `h : IsTrue(leads ? inOrderLoop(…) : false)` as `IsTrue(both(…))`, since `both`
unfolds to exactly that. Two implications are all `Decided` needs: `Passes` uses the first, `Fails` the second (through `falseBy`).

## 6. The reading

```fable
function render(r : Report) -> String = joinWith(" ", map(numText, nums(r)))
```

The printer is the grammar ([2026 Day 11](../../2026/day11/README.md)): `guess` splits a line at single spaces and reads each word with
`numGuess`, checking nothing, and `readBack` keeps the reports only if every one prints back as its line. Two spaces, a trailing space, a
tab, a sign, a letter or a blank line in the middle don't print back, and the program says so instead of counting. Leading zeros do
print back (`007` is 7, as Day 1 allows), and so do carriage returns, which `exactLines` drops.

## 7. The answer, printed

```fable
function shown(erased rs : List<Report>, answer : Answer(rs)) -> String = showInt(natToIntAcc(answer.n, 0))
erased function printed(rs : List<Report>, answer : Answer(rs)) -> Id<String>[shown(rs, answer), showInt(natToInt(tally<Report>(safeReport, rs)))] =
  trans(cong((z : Int) => showInt(z), natToIntAccIs(answer.n, 0)), cong((z : Nat) => showInt(natToInt(z)), answer.ok))
```

The count is a `Nat` of at most the number of lines, and `natToIntAcc` turns it into an `Int` in a loop (`natToInt` would take a stack
frame per unit). `printed` proves, for every answer, that the text is the specification's count: the read-out needs no pin
([2025 Day 1 part 2](../../2025/day01/README.md)).

## 8. Pins

The proof says that the program computes what `safe` says. What `safe` says is held by pins, one per sentence of the puzzle, evaluated by
the checker:

```fable
const unsafe5 : IsTrue(not(safe(natList(Cons(8, Cons(6, Cons(4, Cons(4, Cons(1, Nil))))))))) = trivial;
const fourFour : IsTrue(not(either(increasing(intToNat(4), intToNat(4)), decreasing(intToNat(4), intToNat(4))))) = trivial;
```

and likewise for the other five reports and their reasons ("`2 7` is an increase of 5": `apart` is 5), the edges of "at least one and at
most three" in both directions (`edges`), a report of one level (`single`), the example's lines printed back (`exampleRead`), the levels
of a report, all of them in their order (`exampleLevels`), and the count:

```fable
const twoSafe : Id<Nat>[tally<Report>(safeReport, exampleReports), intToNat(2)] = Refl;
```

Two pins hold what no answer shows. `safe` treats "increasing" and "decreasing" alike, so swapping their definitions changes no count:
`allUp` (`1 3 6 7 9` is all increasing) and `allDown` say which is which. And `edges` holds "at least one", which the first rule already
implies (section 2).

Does our input exercise the rules? With steps of at most two it would have 39 safe reports, with at most four 341, and 40 of its reports
have gentle steps that change direction; 336 have two equal levels next to each other. A wrong bound or a missed turn would show.

## 9. Try breaking it

Each variant was checked in the scratchpad with `fable check`. All are type errors, none a wrong number.

| variant | caught by | error |
|---|---|---|
| `binLeq(a, b)` for `binLt(a, b)` in `binUp` (a step of 0 passes) | `binUpIs` | ``cannot unify Id<Bool>[binLt(a, b) ? binLeq(b, add(a, threeBin)) : false, …] with Id<Bool>[binUp(a, b), natUp(toNat(a), toNat(b))]`` |
| `threeBin` is 4 | `binUpIs` | ``cannot unify Id<Bool>[binLeq(b, add(a, threeBin)), natLeq(toNat(b), natAdd(toNat(a), toNat(threeBin)))] with Id<Bool>[…, natLeq(toNat(b), natAdd(toNat(a), three))]`` |
| `threeBin` is 4 and `natUp` adds 4, together | `risesIs` | ``cannot unify Id<Bool>[natUp(Z, S(q)), natUp(Z, S(q))] with Id<Bool>[natUp(Z, S(q)), both(increasing(Z, S(q)), gentle(Z, S(q)))]`` |
| the walk takes a step in either direction (`binUp(x, y) ? true : binUp(y, x)`) | `numUpIs` | ``cannot unify Id<Bool>[binUp(x.bin, y.bin), …] with Id<Bool>[numUp(x, y), …]`` |
| a report of one level `Fails` | `decide` | ``cannot unify Id<Bool>[safeReport(MkReport(a, Nil<Num>)), safeReport(MkReport(a, Nil<Num>))] with Id<Bool>[safeReport(MkReport(a, Nil<Num>)), false]`` |
| the walk up always `Passes` | `decideUp` | ``cannot unify Id<Bool>[inOrderLoop<Num>(numUp, …), t] with Id<Bool>[inOrderLoop<Num>(numUp, …), true]`` |
| the count plus one (`MkTallied(safeReport, rs, S(n), ok)`) | `certify` | ``cannot unify Id<Nat>[n, tally<Report>(safeReport, rs)] with Id<Nat>[S(n), tally<Report>(safeReport, rs)]`` |
| `both` for `either` in `safe` | `upNo` (and the pins) | ``cannot unify IsTrue(safeReport(MkReport(a, Cons<Num>(b, rest)))) with IsTrue(both(either(…` `` |
| "increasing" and "decreasing" swapped | `numLtIs` (and the pins) | ``cannot unify Id<Bool>[binLt(x.bin, y.bin), natLt(numValue(x), numValue(y))] with Id<Bool>[binLt(x.bin, y.bin), increasing(numValue(x), numValue(y))]`` |
| `levels` drops the first level | `upNo` (and the pin `exampleLevels`) | ``cannot unify IsTrue(safeReport(MkReport(a, Cons<Num>(b, rest)))) with IsTrue(both(either(inOrder<Nat>(increasing, map<Num, Nat>(numValue, Cons<Num>(a, Cons<Num>(b, rest)))), …`` |
| "at least one" dropped from `gentle` | the pin `edges` only | ``cannot unify Truth with IsTrue(both(both(gentle(intToNat(1), intToNat(4)), …)) (that is, Absurd, …)`` |

Three of them need a word. With the two directions swapped, the program's first comparison no longer means `increasing`, so `numLtIs`
fails; but `safe` with both names swapped is the same `Bool` on every report (`either` doesn't care which side is which), so no count can tell
the two names apart. Without "at least one", the only proof that fails is
`fallsIs`, whose `cong` spells `gentle` out; with that `cong` adapted and the pin `edges` removed, the file checks and prints 299 and 2,
because strictly increasing levels already differ by one. And a `levels` that drops a level is caught by the proof, since the program
reads every level; changed together with the program, the example's six verdicts and its count stay the same, and only `exampleLevels`
notices. In these cases the pins are what hold the words.

## 10. Running it

```
fable run 2024/day02/part1.fab 2024/day02/example     # 2
fable run 2024/day02/part1.fab 2024/day02/input       # 299
scripts/run.sh 2024 2 1                               # both bundles, timed
python3 2024/day02/reference/sweep.py                 # 300 random inputs against the reference
```

`fable check` takes 10.6 s, of which 8.7 s are the imported `lib/` modules, about a second the day's proofs, and a second the pins.
`fable run` pays the same before it starts.

Both bundles take about 85 ms on the input, 0.25 s on it ten times over and 3.4 s on it a hundred times (100,000 reports). A profile of the
last shows where: the garbage collector (1.4 s) and reading the numerals (`digitsOf` in [`lib/decimal.fab`](../../lib/decimal.fab), 0.5 s);
the test and the count are a few percent. A single line of 400,000 levels takes 4 s and 1 GB, and nothing overflows the stack: the
reading, the walk and the count are loops.

The cases in [`cases/`](cases/) cover one level, two equal levels, a turn at the last pair, steps of exactly three and four in both
directions, leading zeros, 30-digit levels, two lines of 20,000 levels (up by one, down by three), CRLF, no newline at the end, an empty input, and the
refusals (two spaces, a trailing space, a tab, a sign, a letter, a blank line). [`results.md`](results.md) has every case under `fable
run` and both bundles: they agree. The sweep ([`reference/sweep.py`](reference/sweep.py)) draws reports that walk with steps of −4 to 4,
reports that go one way with one bad step anywhere, short reports, padded and 30-digit levels, and spoiled lines; 300 inputs, 3,743
reports, 0 differences (since part 2 it draws more shapes and runs both parts: section 17).

## What is *not* proven

- **The specification**: `increasing`, `decreasing`, `gentle`, `safe`, `levels`, `tally` and `render` say what the puzzle says. They are
  short and pinned on its sentences, including the two things no count can show (which direction is which, and "at least one").
- **That the printer is unambiguous**: no two reports print as the same line. That needs facts about `strcat` and `showInt` on unknown
  strings, which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines` (dropping the trailing newline and carriage returns).
- **Enough memory**: a line of 400,000 levels takes 1 GB. Reading a numeral of 3,000 digits overflows node's stack in `binFrom`
  (as on Day 1; 2,000 are fine); that is a crash, not a wrong number.
- **The compiler** and node.

The test itself has no unproven part: there is no run-time check and no refusal but the reading's.

# Part 2

**Puzzle.** The Problem Dampener lets a report through if removing one level would make it safe. In the example, `1 3 2 4 5`
becomes safe without its 3 and `8 6 4 4 1` without one of its 4s: **4** safe reports. The reference
([`reference/part2.py`](reference/part2.py)) reads the sentence literally (every report with each level left out, tested with
part 1's three passes) and gives **364**.

**Plan.**

1. The specification is the sentence: safe, or one of the lists with one level left out is safe. A new list function, `removals`, is the
   only new trusted piece.
2. The program doesn't build those lists. In each direction it finds the first step that fails, between levels a and b, and tries the
   two lists without a and without b, nothing else.
3. Prove that "nothing else" loses nothing: every other removal keeps a and b side by side, so it fails at the same step. Then the
   program's test decides the specification both ways, as part 1's did, and the count needs no run-time check.

Today's ideas:

- **"Some removal works" from two tries, as a theorem about any relation** (`oneOut`, [`lib/sorted.fab`](../../lib/sorted.fab) S8). The
  argument is about neighbours, so it needs neither transitivity nor anything about numbers.
- **The direction is no longer fixed by the first two levels.** Part 1 read it off the first step; here that step may be the one
  removed. Both directions are decided, and part 1's theorems join them.
- **`Decided` values combine**: `decidedOr` joins two, `decidedIff` moves one along two implications ([`lib/prop.fab`](../../lib/prop.fab)).
  The answer's type is the specification, and the program's pieces are tests about something else.

## 11. The specification

```fable
function tolerated(xs : List<Nat>) -> Bool = either(safe(xs), anyWith<List<Nat>>(safe, removals<Nat>(xs)))
function toleratedReport(r : Report) -> Bool = tolerated(levels(r))
```

`safe` is part 1's, imported. "Removing a single level" is `removals` ([`lib/list.fab`](../../lib/list.fab) L11), every list with one
element left out, in order of the element:

```fable
function removals<A>(xs : List<A>) -> List<List<A>> = switch xs {
  Nil => Nil;
  Cons(x, rest) => Cons(rest, map<List<A>, List<A>>((ys : List<A>) => Cons(x, ys), removals<A>(rest)));
}
```

Leave out the first element, or keep it in front of each removal from the rest. It is pinned on a list of three (`threeOut`), and
`removalsLength` proves there are as many removals as elements. `anyWith` (part of [`lib/pairs.fab`](../../lib/pairs.fab) since 2025 Day 9)
is "some element passes".

The `either` is the puzzle's sentence ("the same rules apply as before, except …"). Whether its first half could be dropped is not
asked: nothing here claims or uses an equivalence.

The answer is part 1's `Tallied` with the new test:

```fable
function Answer2(rs : List<Report>) -> Type = Tallied<Report>(toleratedReport, rs)
function certify2(rs : List<Report>) -> Answer2(rs) = tallyDecided<Report>(toleratedReport, decide2, rs)
```

## 12. The algorithm: the first bad step, and two tries

The literal reading costs a report of n levels n lists of n − 1 levels: O(n²). That is nothing at 8 levels (the reference: 30 ms for the
input), but our case of one report with 20,000 levels and a bad last level takes the reference 67 s. The program is linear.

Fix a direction, say up: the report must be a chain where each level is one to three above the one before it. Walk it until the first
step that fails, from a to b. If there is none, the report is safe as it is. Otherwise every list that keeps both a and b still has them
next to each other (whatever is removed lies before a or after b), and their step still fails. So only two lists can work: without a, and
without b. Test both, each with one more walk. Three walks at most, O(n).

Two subtleties, each a case in [`cases/`](cases/):

- **Both candidates are needed.** In `1 4 2 7`, going up, the step 4 → 2 fails: without 4, `1 2 7` fails, and without 2, `1 4 7`
  passes, so only "without b" works. In `9 1 2 3` the step 9 → 1 fails, and only "without a" does. On our input both kinds occur: of the 65 reports the dampener saves, 28 need "without b",
  17 "without a", and 20 work either way.
- **Both directions are needed.** `3 4 3 2 1` goes up at first, but is saved going down, without its first level. Part 1 picked the
  direction from the first step; here that step may be removed. 13 reports of our input are saved in the other direction than their
  first step's.

**The new neighbour.** Removing a makes the level before it the neighbour of b. Testing only `[b] ++ post`, the part after the break,
lets `1 2 8 9` through: without its 2, `8 9` is fine, but `1 8` is too far. The program tests the whole list `pre ++ [b] ++ post`.
(For "without b" the shortcut looks right, since the scan got as far as a, so `pre ++ [a]` is in order. That is not proven: we test the
whole list, which costs one more walk over `pre`.)

The scan is generic, over any relation `r` ([`lib/sorted.fab`](../../lib/sorted.fab) S8). It returns where the chain breaks, with the evidence:

```fable
data Scan<A>(r : (A, A) -> Bool, xs : List<A>) {
  Clean(erased ok : Id<Bool>[inOrder<A>(r, xs), true])
| Break(pre : List<A>, a : A, b : A, post : List<A>, erased at : Id<List<A>>[xs, appendList(pre, Cons(a, Cons(b, post)))],
    erased bad : Id<Bool>[r(a, b), false])
}
```

`Break` says: xs *is* `pre ++ [a, b] ++ post`, and r(a, b) is false. The loop carries the levels it has passed, newest first, with two
erased invariants: the order of the whole is the order of what is left, and the whole is `seen` put back in front of what is left:

```fable
function scanFrom<A>(r : (A, A) -> Bool, erased xs : List<A>, seen : List<A>, x : A, rest : List<A>,
    erased e1 : Id<Bool>[inOrder<A>(r, xs), inOrder<A>(r, Cons(x, rest))], erased e2 : Id<List<A>>[xs, reverseOnto(seen, Cons(x, rest))])
    -> Scan<A>(r, xs) = switch rest {
  Nil => Clean(r, xs, e1);
  Cons(y, more) => switch decideBool(r(x, y)) {
    Passes(yes) => scanFrom<A>(r, xs, Cons(x, seen), y, more, keepStep<A>(r, xs, x, y, more, e1, yes), e2);
    Fails(no) => Break(r, xs, reverse(seen), x, y, more, trans(e2, revOntoAppend<A>(seen, Cons(x, Cons(y, more)))), no);
  };
}
```

`e2` costs no step at all: `reverseOnto(Cons(x, seen), Cons(y, more))` *is* `reverseOnto(seen, Cons(x, Cons(y, more)))` by computation.
Only at the break is the prefix turned around once (`reverse(seen)`, with `revOntoAppend` for the equation): O(n) at the end, not per step.

**A `Bool` split with its evidence, and why it must be a `switch` here.** `decideBool(b) : Decided(b)` ([`lib/prop.fab`](../../lib/prop.fab))
is an `if (b)` that returns `Passes` or `Fails` with `Refl`; a `switch` on it gives each arm the equation it needs. Part 1 split such
`Bool`s differently: pass the value as a variable `s` with `e : Id<Bool>[test, s]` and `Refl` to a helper, and `if (s)` there
(`decideDir`). That form checks here as well, but the helper and `scanFrom` then call each other, and mutual recursion is not turned into
a loop: the bundles overflowed node's stack on a report of 20,000 levels (`RangeError: Maximum call stack size exceeded`). With the
`switch` in the loop's own body, the recursive call is a tail call, and the `--opt` bundle's `scanFrom` is a `while (true)`.

The decision, one scan and at most two walks (`inOrderLoop`, part 1's loop):

```fable
function decideAlmost<A>(r : (A, A) -> Bool, xs : List<A>) -> Decided(almostInOrder<A>(r, xs)) = switch scanChain<A>(r, xs) {
  Clean(ok) => Passes(almostInOrder<A>(r, xs), cleanAlmost<A>(r, xs, ok));
  Break(pre, a, b, post, at, bad) => switch decideBool(inOrderLoop<A>(r, appendList(pre, Cons(b, post)))) {
    Passes(y1) => Passes(almostInOrder<A>(r, xs), withoutA<A>(r, xs, pre, a, b, post, at, y1));
    Fails(n1) => switch decideBool(inOrderLoop<A>(r, appendList(pre, Cons(a, post)))) {
      Passes(y2) => Passes(almostInOrder<A>(r, xs), withoutB<A>(r, xs, pre, a, b, post, at, y2));
      Fails(n2) => Fails(almostInOrder<A>(r, xs), neitherOut<A>(r, xs, pre, a, b, post, at, bad, n1, n2));
    };
  };
}
```

where `almostInOrder` is the generic form of the specification, "in order, or some removal in order":

```fable
function almostInOrder<A>(r : (A, A) -> Bool, xs : List<A>) -> Bool =
  either(inOrder<A>(r, xs), anyWith<List<A>>((ys : List<A>) => inOrder<A>(r, ys), removals<A>(xs)))
```

The `Passes` arms are easy: `pre ++ [b] ++ post` is one of the removals of `pre ++ [a, b] ++ post` (`removedFirst`, `removedSecond`,
[`lib/pairs.fab`](../../lib/pairs.fab) P10), and `inOrderLoopSound` turns the loop's `true` into `inOrder`. The `Fails` arm is the theorem.

## 13. The theorem: two tries are enough

```fable
erased function oneOut<A>(r : (A, A) -> Bool, c : List<A>, pre : List<A>, a : A, b : A, post : List<A>, bad : Id<Bool>[r(a, b), false])
    -> (h : IsTrue(anyWith<List<A>>((ys : List<A>) => inOrder<A>(r, reverseOnto(c, ys)), removals<A>(appendList(pre, Cons(a, Cons(b, post)))))))
    -> IsTrue(either(inOrder<A>(r, reverseOnto(c, appendList(pre, Cons(b, post)))), inOrder<A>(r, reverseOnto(c, appendList(pre, Cons(a, post)))))) = switch pre {
```

If some removal of `pre ++ [a, b] ++ post` is in order, then the one without a or the one without b is. The induction is on `pre`:

- `pre` empty: the removals are "without a", "without b", and a and b in front of each removal of `post`. The last kind are never in order,
  since they start with the failing step (`noneLater`); `eitherDrop` drops them.
- `pre = q :: more`: the removals are "without q", and q in front of each removal of the rest. "Without q" keeps a next to b, so it fails
  (`brokenAt`), and `eitherSkip` drops it; q in front of a removal moves into the context, and the induction hypothesis takes over.

**The context `c`.** The hypothesis talks about lists with q in front, the claim at `more` about lists without it. Rather than proving
"`q :: ys` in order implies …" with an `appendList` lemma at each level, the theorem is stated for lists put behind a kept prefix `c`,
*reversed*: `reverseOnto(c, ys)`. Moving q into it is `reverseOnto(Cons(q, c), ys)`, which is `reverseOnto(c, Cons(q, ys))` by
computation. The same trick as `scanFrom`'s `seen`, and the call from `almostOut` starts it at `c = Nil`.

`brokenAt` is the one fact about chains the proof needs: a failing step breaks the chain wherever it stands, behind any context.

```fable
erased function brokenAt<A>(r : (A, A) -> Bool, c : List<A>, u : List<A>, a : A, b : A, zs : List<A>, bad : Id<Bool>[r(a, b), false])
    -> Id<Bool>[inOrder<A>(r, reverseOnto(c, appendList(u, Cons(a, Cons(b, zs))))), false] = switch c {
```

Nothing about r is assumed. That matters: the reasoning one would write on paper ("the levels before a go up, so …") reaches for
transitivity, which "one to three up" doesn't have (1 → 3 and 3 → 6 pass, 1 → 6 doesn't). Every list the program accepts is tested in
full, and every list it rejects without a test keeps a broken step: neither side needs more.

## 14. From one direction to the report

The program tests `almostInOrder(numUp, …)` or `almostInOrder(numDown, …)` on the report's `Num`s; the specification asks `tolerated` of
its `Nat` levels. Part 1 proved that a walk up passes exactly the reports that are increasing and gentle (`upIs`), and down likewise.
From these, section 3 of `part2.fab` proves two implications:

```fable
erased function toleratedOf(ns : List<Num>)
    -> (h : IsTrue(either(almostInOrder<Num>(numUp, ns), almostInOrder<Num>(numDown, ns)))) -> IsTrue(tolerated(values(ns))) =
```

and `toleratedOnly`, the converse. The steps (the first in `part2.fab`, the others in `lib/`):

- in order up or down is safe (`upSafeOf`, `downSafeOf`), and safe is in order up or down (`safeSplit`, by `bothEither`: "(u or d) and g"
  is "(u and g) or (d and g)");
- the removals of the numbers' list are the numbers' lists of the removals (`removalsMapIn`, `removalsMapOut`), so "some removal of the
  levels is safe" is "some removal of the `Num`s is";
- a test that implies another implies it for some element too (`anyImp`), and "some list is up or down" gives "some list is up, or some list
  is down" (`anyEitherOut`). That last step is why the program may decide the two directions separately.

Then the report's decision joins the two directions and moves the answer to the specification:

```fable
function decide2(r : Report) -> Decided(toleratedReport(r)) = switch r {
  MkReport(a, more) => decidedIff(
    either(almostInOrder<Num>(numUp, Cons(a, more)), almostInOrder<Num>(numDown, Cons(a, more))), toleratedReport(MkReport(a, more)),
    decidedOr(almostInOrder<Num>(numUp, Cons(a, more)), almostInOrder<Num>(numDown, Cons(a, more)),
      decideAlmost<Num>(numUp, Cons(a, more)), decideAlmost<Num>(numDown, Cons(a, more))),
    (h) => toleratedOf(Cons(a, more))(h), (h) => toleratedOnly(Cons(a, more))(h));
}
```

`decidedIff(b, c, d, sound, complete)` turns a `Decided(b)` into a `Decided(c)` when each implies the other. Two implications, not an
equation: as in part 1, an `Id` between `tolerated(…)` and `either(almostInOrder(…), …)`, two different recursive functions, sends the
checker into its budget error. In the JavaScript `decidedIff` and the proofs are gone; `decide2` is
`decidedOr(decideAlmost(numUp, …), decideAlmost(numDown, …))` and a switch that re-tags its answer.

## 15. Pins

The proof says that the program computes `tolerated`. What `tolerated` says is pinned on the puzzle's sentences:

```fable
const third5 : Id<Option<List<Nat>>>[nth(removals<Nat>(natList(Cons(8, Cons(6, Cons(4, Cons(4, Cons(1, Nil))))))), S(S(Z))),
  Some(natList(Cons(8, Cons(6, Cons(4, Cons(1, Nil))))))] = Refl;
const safe5 : IsTrue(safe(natList(Cons(8, Cons(6, Cons(4, Cons(1, Nil))))))) = trivial;
```

"Safe by removing the third level": the third removal is that list, and it is safe. Likewise for `1 3 2 4 5` (`second4`, `safe4`), the two
reports that stay unsafe "regardless of which level is removed" (`regardless2`, `regardless3`: no removal is safe), the two that were
safe already, the list of three (`threeOut`), and the count:

```fable
const fourSafe : Id<Nat>[tally<Report>(toleratedReport, exampleReports), intToNat(4)] = Refl;
```

## 16. Try breaking it

Each variant was checked in the scratchpad with `fable check`. All are type errors.

| variant | caught by | error |
|---|---|---|
| only "without a" is tried | `decideAlmost` | ``cannot unify Id<Bool>[inOrderLoop<A>(r, appendList<A>(pre, Cons<A>(b, post))), false] with Id<Bool>[inOrderLoop<A>(r, appendList<A>(pre, Cons<A>(a, post))), false]`` |
| without a, only `[b] ++ post` is tested (the new neighbour isn't) | `decideAlmost` | ``cannot unify Id<Bool>[inOrderLoop<A>(r, Cons<A>(b, post)), true] with Id<Bool>[inOrderLoop<A>(r, appendList<A>(pre, Cons<A>(b, post))), true]`` |
| the scan returns `seen` unreversed as `pre` | `scanFrom` | ``cannot unify Id<List<A>>[xs, appendList<A>(reverse<A>(seen), …)] with Id<List<A>>[xs, appendList<A>(seen, …)]`` |
| the scan returns a and b swapped | `scanFrom` | ``cannot unify Id<List<A>>[xs, …Cons<A>(x, Cons<A>(y, more))…] with Id<List<A>>[xs, …Cons<A>(y, Cons<A>(x, more))…]`` |
| one direction only (up twice) | `decide2` | ``cannot unify Decided(either(almostInOrder<Num>(numUp, …), almostInOrder<Num>(numUp, …))) with Decided(either(almostInOrder<Num>(numUp, …), almostInOrder<Num>(numDown, …)))`` |
| down is never tried (`decideBool(false)`) | `decide2` | ``cannot unify Decided(false) with Decided(almostInOrder<Num>(numDown, Cons<Num>(a, more)))`` |
| the specification without the dampener (`either(safe(xs), false)`) | `fourSafe`; without the pins, `toleratedOnly` | ``cannot unify IsTrue(tolerated(values(ns))) with IsTrue(safe(values(ns)) ? true : anyWith<List<Nat>>(safe, removals<Nat>(values(ns))))`` |
| `removals` leaves out only the first element | `removalsLength` (in `lib/list.fab`), and `threeOut` | ``cannot unify Id<Nat>[S(lengthNat<List<A>>(map<…>(…, removals<A>(rest)))), S(lengthNat<A>(rest))] with Id<Nat>[lengthNat<List<A>>(removals<A>(Cons<A>(x, rest))), …]`` |
| the report always `Passes` | `decide2` | ``cannot unify Truth with IsTrue(either(almostInOrder<Num>(numUp, …), almostInOrder<Num>(numDown, …)))`` |

The first two are the bugs one would write. Each makes the program wrong on some report (`1 4 2 7` and `1 2 8 9` above), and the
input doesn't have to contain one: the error comes from the proof, not from a test. The same shortcut for "without b" (only `[a] ++ post`)
is refused too, though it looks right (section 12): the proof is about the whole list, so a type error may mean a missing lemma, not a bug.

## 17. Running it

```
fable run 2024/day02/part2.fab 2024/day02/example     # 4
fable run 2024/day02/part2.fab 2024/day02/input       # 364
scripts/run.sh 2024 2 2                               # both bundles, timed
python3 2024/day02/reference/sweep.py                 # both parts, 300 random inputs
```

`fable check` takes 13 s: part 1, imported with its pins, is 10.5 s of it, and part 2's pins about 1.7 s.

Measured with `scripts/run.sh`, back to back with part 1: both bundles take 65 ms on the input (part 1: 60 ms), 0.25 s on it ten times
over (part 1 the same) and 2.9 s a hundred times (part 1: 2.7 s). Two directions and up to three walks cost almost nothing: most of
the time is reading. A report of 20,000 levels
takes 0.17 s, whether it is safe, saved by its first, middle or last level, or broken twice; the reference's brute force takes 67 s on the
one saved by its last level. A report of 400,000 levels with one bad level in the middle takes 4.2 s and 1 GB, and nothing overflows the
stack.

New cases in [`cases/`](cases/): the level to remove first (`out-first`), last (`out-last`), in the middle (`spike`), the second of the
failing pair (`out-second-of-pair`), a direction other than the first step's (`turn-after-first`, `turn-after-second`), two bad levels
(`two-bad`), a report whose only near miss is the new-neighbour bug's (`new-neighbour`, `1 2 8 9`), three equal levels (`three-equal`), a report of two levels far apart (`far-pair`), the example's reports with others
(`dampener-mix`), and four of 20,000 levels (bad first, last, in the middle, and twice). Every case runs under both parts.
The sweep now also draws safe reports with one level put in anywhere (`near`) or two (`near2`), and runs both parts: 300 inputs, 3,967
reports, 0 differences; among the reports that a removal saves, the removed level was the first 562 times, the last 566 times and one in
between 1,013 times.

## What is *not* proven (part 2)

- **The specification**: `removals` and `tolerated` say what the puzzle says, on top of part 1's. Both are short and pinned on the puzzle's
  sentences; `removalsLength` proves the number of removals.
- Everything in part 1's list (the printer, getting to the lines, memory, the compiler).

The test has no unproven part, and no refusal but the reading's.
