# 2024 Day 1: Historian Hysteria. Sorting, proven once for every list

**Puzzle.** The input is two lists of location IDs side by side, one number of each list on a line. Pair the smallest number of
the left list with the smallest of the right list, the second-smallest with the second-smallest, and so on, and add up how far apart
the two numbers of each pair are. The example gives 2 + 1 + 0 + 1 + 2 + 5 = **11**.

Our input has 1,000 lines of two five-digit numbers. The Python reference ([`reference/part1.py`](reference/part1.py)) does what the
puzzle says, literally: it takes the smallest number out of each list, again and again. It gives **1258579**.

**Plan.**

1. Say what "the smallest, then the second-smallest, and so on" means without naming an algorithm: a list in ascending order with the
   same numbers, each as often.
2. Prove that only one list fits that description. Then the specification names one total, and a program may find the list any way it likes.
3. Sort with the merge sort that [`lib/list.fab`](../../lib/list.fab) already had, and prove once, for every list, that its result is that list.
   Nothing about the order is then tested at run time.

Today's ideas:

- **A rearrangement with no equality test**: two lists have the same elements, each as often, when every test `p : (A) -> Bool` passes
  as many elements of one as of the other (`SameCounts`).
- **"The" list in ascending order is a theorem** (`sortedUnique`): two lists in order with the same counts are equal, for any partial
  order. It is also the only thing that notices a specification that forgot half of the rearrangement.
- **A library function proven after the fact.** `sortBy` keeps its code, and lemmas next to it say what it does
  ([`lib/sorted.fab`](../../lib/sorted.fab), new).

On the FableScript side: splitting a comparison inside a library function without touching it, transporting a proof along the
equation that names the program's list, and an arm that `--opt` drops because it can't be reached. Hitchhiker sections: §7 (Π types),
§9 (`prop`, `Id`), §23 (erasure), §24 (totality). Checked with the released fable 0.48.0.

This is the first day of 2024 here. It builds on what the 2025 and 2026 days introduced: numbers read once into binary with their
proof (`Num`, [2025 Day 5](../../2025/day05/README.md)), printing back as the grammar ([2026 Day 11](../../2026/day11/README.md)), and a
relation with a proof that it allows one number ([2025 Day 2](../../2025/day02/README.md), [Day 9](../../2025/day09/README.md)).

## 1. A line, and the two lists

```fable
data Entry { MkEntry(left : Num, right : Num) }
function numbers(xs : List<Num>) -> List<Nat> = map(numValue, xs)
function lefts(es : List<Entry>) -> List<Num> = map(leftNum, es)
function rights(es : List<Entry>) -> List<Num> = map(rightNum, es)
```

A line holds one number of each list. The puzzle doesn't say that the lists are as long as each other, but reading them line by line
makes anything else unwritable: there is no list of lines whose left column is longer than its right. Each number is a `Num`, the
numeral as written with its value in binary and an erased proof that the two agree ([`lib/decimal.fab`](../../lib/decimal.fab)). Its
meaning, `numValue`, is a `Nat` that only types mention.

## 2. "In ascending order", without an algorithm

The puzzle's sentence is an algorithm: "Pair up the smallest number in the left list with the smallest number in the right list, then the
second-smallest left number with the second-smallest right number, and so on." Read as a description, it is about one list: the left list
in ascending order, whose first element is the smallest, the second the second-smallest, and so on. Two things make a list s the list xs in
ascending order:

```fable
function leads<A>(le : (A, A) -> Bool, a : A, xs : List<A>) -> Bool = switch xs { Nil => true; Cons(b, rest) => le(a, b); }
function inOrder<A>(le : (A, A) -> Bool, xs : List<A>) -> Bool = switch xs {
  Nil => true;
  Cons(a, rest) => both(leads<A>(le, a, rest), inOrder<A>(le, rest));
}
function SameCounts<A>(xs : List<A>, ys : List<A>) -> Type = (p : (A) -> Bool) -> Id<Nat>[tally<A>(p, xs), tally<A>(p, ys)]
```

`inOrder` is the local test, each element at most the next. `SameCounts` is the rearrangement. The usual definitions of a permutation
are inductive (swap two neighbours, or insert an element somewhere), and their proofs need cancellation lemmas ("x :: a is a
rearrangement of x :: b, so a is one of b"), which are the expensive part. Counting is simpler: s and xs have the same elements, each as often,
when **every** test passes as many of one as of the other (`tally`, from [`lib/list.fab`](../../lib/list.fab), counts what passes). A Π type
over all tests is a `Type` here, not a `Prop`, since its result is an `Id` (the 2026 Day 6 part 2 gotcha). It needs no equality on `A`: the
test "is it 3" is one of the tests, and so is "is it below 3". The proofs below use both kinds.

For the day:

```fable
function ascending(s : List<Nat>) -> Bool = inOrder<Nat>(natLeq, s)
data Ascending(xs : List<Nat>) {
  MkAscending(erased s : List<Nat>, erased up : IsTrue(ascending(s)), erased same : SameCounts<Nat>(s, xs))
}
function distance(ls : List<Nat>, rs : List<Nat>) -> Nat = switch ls {
  Nil => Z;
  Cons(a, l2) => switch rs { Nil => Z; Cons(b, r2) => natAdd(apart(a, b), distance(l2, r2)); };
}
data TotalDistance(es : List<Entry>, n : Nat) {
  MkTotal(l : Ascending(numbers(lefts(es))), r : Ascending(numbers(rights(es))), erased sum : Id<Nat>[n, distance(l.s, r.s)])
}
```

`apart(a, b)` is |a − b| on `Nat` ([`lib/nat.fab`](../../lib/nat.fab)). `TotalDistance(es, n)` says: n is the distance between *a* left
list in ascending order and *a* right list in ascending order. A later field's type may project an earlier field (`l.s`), and an `erased`
field may be projected in a type. `TotalDistance` holds an `Id`, so it is a `data`: as a `prop` it could not be taken apart to prove an `Id`
(2025 Day 2's rule).

`distance` stops at the shorter list, which would quietly drop numbers if the two sorted lists could differ in length. They can't, and the
counts say so: the test that passes everything counts the length, the input's two columns have one number per line each (`sidesAlike`, an
induction on the lines), and `same` carries that over to both sorted lists:

```fable
erased function noneUnpaired(es : List<Entry>, n : Nat, t : TotalDistance(es, n))
    -> Id<Nat>[tally<Nat>((x : Nat) => true, t.l.s), tally<Nat>((x : Nat) => true, t.r.s)] =
  trans(t.l.same((x : Nat) => true), trans(sidesAlike(es), sym(t.r.same((x : Nat) => true))))
```

## 3. There is only one, so there is one total

"A list in ascending order" would be a poor specification if two lists fitted it: `TotalDistance` could then allow two totals. It can't:

```fable
erased function sortedUnique<A>(le : (A, A) -> Bool, rf : Reflexive<A>(le), tr : Transitive<A>(le), an : Antisymmetric<A>(le),
    s : List<A>, t : List<A>, hs : IsTrue(inOrder<A>(le, s)), ht : IsTrue(inOrder<A>(le, t)), e : SameCounts<A>(s, t)) -> Id<List<A>>[s, t] = switch s {
```

Two lists in order with the same counts are the same list, for any order that is reflexive, transitive and antisymmetric. The argument is
the one you would give on a whiteboard, and every step of it is a lemma. Take s = a :: s' and t = b :: t'. Every element of t is at least b
(t is in order, and the order is transitive), so **no** element of t fails the test "at least b":

```fable
function notAbove<A>(le : (A, A) -> Bool, b : A) -> (A) -> Bool = (z : A) => not(le(b, z))
erased function noneBelow<A>(le : (A, A) -> Bool, tr : Transitive<A>(le), b : A, t : List<A>,
    hb : IsTrue(leads<A>(le, b, t)), ht : IsTrue(inOrder<A>(le, t))) -> Id<Nat>[tally<A>(notAbove<A>(le, b), t), Z] = switch t {
  Nil => Refl;
  Cons(c, u) => trans(skipTrue(le(b, c), tally<A>(notAbove<A>(le, b), u), hb),
    noneBelow<A>(le, tr, b, u, leadsTrans<A>(le, tr, b, c, u, hb, andL(leads<A>(le, c, u), inOrder<A>(le, u), ht)), andR(leads<A>(le, c, u), inOrder<A>(le, u), ht)));
}
```

The induction carries "b may lead what is left" (`leads`), not "b is the first", so that it goes on past the first element: `leadsTrans`
passes it from c to the rest by transitivity. With the same counts, none of s fails the test either, so a passes it: b ≤ a (`headBelow`).
The same the other way round gives a ≤ b, antisymmetry gives a = b, and the tails have the same counts, one fewer of a each (`tailCounts`,
with `succIfInj`: one more on both sides, or on neither). If one list is empty and the other isn't, the test that passes everything counts
0 on one side and at least 1 on the other (`nilCons`, an `Id<Nat>[Z, S(n)]` closed by `switch e { }`). Reflexivity is used once: b itself
is at least b.

For the day it is two calls:

```fable
erased function oneAscending(xs : List<Nat>, a : Ascending(xs), b : Ascending(xs)) -> Id<List<Nat>>[a.s, b.s] =
  natSortedUnique(a.s, b.s, a.up, b.up, countsTrans<Nat>(a.s, xs, b.s, a.same, countsSym<Nat>(b.s, xs, b.same)))
erased function oneTotal(es : List<Entry>, m : Nat, n : Nat, a : TotalDistance(es, m), b : TotalDistance(es, n)) -> Id<Nat>[m, n] =
```

`natSortedUnique` is `sortedUnique` at `natLeq`, with the three laws from [`lib/natprops.fab`](../../lib/natprops.fab) (`natLeqRefl`,
`natLeqTrans`, `natLeqAntisym`) turned into `IsTrue` form. Totality of the order is not needed here, only for the sort.

**`oneTotal` is the test of the specification.** Delete the field `same` from `Ascending`, and its proof from the program: the program
still checks, runs, and prints 11 on the example, because the program's own lists *are* rearrangements. But the specification now accepts
any list in ascending order, `[0, 0, 0, 0, 0, 0]` included, and the proof of uniqueness is refused (`` `Ascending` has no field same ``,
in `oneAscending`). Without it nothing would notice. The same holds for `up`: without it, and without `oneAscending`, `oneTotal` and
`printed`, the program checks and prints 11, while the specification accepts any rearrangement.

## 4. The algorithm: sort, then walk in step

**Naive.** Do what the puzzle says: find the smallest of what is left of each list, take it out, repeat. That is n searches of up to n
numbers, O(n²): 500,000 steps per list for our 1,000 lines, a tenth of a second in Python, but 6.6 s at 10,000 lines (the reference, which
does exactly this, measured).

**Sorting.** The k-th smallest of a list is the k-th element of the list sorted, so sort both lists, O(n log n), and walk them in step,
O(n). That is the whole algorithm. Since the IDs have five digits, a counting sort over 100,000 buckets would be O(n + 10⁵), but at
1,000 lines the comparison sort is cheaper, and it needs nothing about the range.

**In FableScript.** `fable:list` has `sortBy`, but its recursion isn't structural, so a type can't name it (`` totality error: … it reaches
`sortBy`, whose recursion has no argument that gets structurally smaller ``). [`lib/list.fab`](../../lib/list.fab) has a bottom-up
merge sort whose every recursion is structural: each element is pushed as a run of height 0, the two newest runs merge while their heights are
equal (a binary counter's carry), and at the end the stack is merged. It takes a comparator `c : (A, A) -> Int` and puts a first when
`c(a, b) <= 0`. The numbers are in binary (`Bin`), compared by `binLeq`, so the comparator is

```fable
function binCmp(a : Bin, b : Bin) -> Int = binLeq(a, b) ? 0 : 1
function sortedBins(xs : List<Num>) -> List<Bin> = sortBy(binCmp, map(numBin, xs))
```

Comparing two `Bin`s walks their bits, so it costs about 8 times a `BigInt` comparison: 0.48 s against 0.06 s to sort 100,000 numbers
in node, measured with the same `sortBy`. At 1,000 lines both are noise.

## 5. The merge sort, proven

[`lib/sorted.fab`](../../lib/sorted.fab) proves two things about `sortBy`, without changing a line of it:

```fable
erased function sortCounts<A>(c : (A, A) -> Int, xs : List<A>) -> SameCounts<A>(sortBy<A>(c, xs), xs) =
erased function sortInOrder<A>(c : (A, A) -> Int, tot : Total<A>(leOf<A>(c)), xs : List<A>) -> IsTrue(inOrder<A>(leOf<A>(c), sortBy<A>(c, xs))) =
```

The counts hold for **every** comparator, even one that answers at random: a merge only ever moves elements. The order needs one law,
totality: when a is not before b, b is before a.

```fable
function leOf<A>(c : (A, A) -> Int) -> (A, A) -> Bool = (a : A, b : A) => c(a, b) <= 0
function Total<A>(le : (A, A) -> Bool) -> Prop = (a : A, b : A, p : IsFalse(le(a, b))) -> IsTrue(le(b, a))
```

Transitivity is not needed, because `inOrder` is a test of neighbours. The key lemma is about the first element of a merge, which is the
first of one of the two lists. So whatever x may lead in both lists, x may lead in their merge, and no induction is needed:

```fable
erased function mergeLeads<A>(c : (A, A) -> Int, x : A, xs : List<A>, ys : List<A>,
    hx : IsTrue(leads<A>(leOf<A>(c), x, xs)), hy : IsTrue(leads<A>(leOf<A>(c), x, ys))) -> IsTrue(leads<A>(leOf<A>(c), x, mergeBy<A>(c, xs, ys))) = switch xs {
  Nil => hy;
  Cons(a, as) => switch ys {
    Nil => hx;
    Cons(b, bs) => leadsStep<A>(leOf<A>(c), x, c(a, b) <= 0, a, b, as, bs, mergeBy<A>(c, as, ys), mergeBy<A>(c, xs, bs), hx, hy);
  };
}
```

**Splitting a comparison you don't own.** `mergeBy`'s body decides with `c(a, b) <= 0`, an `Int` comparison of an unknown function's
result. `if` refines only variables, so the lemma hands the comparison to a helper as a `Bool` variable s, together with both possible
results, and the helper's goal is the ternary itself:

```fable
erased function leadsStep<A>(le : (A, A) -> Bool, x : A, s : Bool, a : A, b : A, as : List<A>, bs : List<A>, m1 : List<A>, m2 : List<A>,
    hx : IsTrue(leads<A>(le, x, Cons(a, as))), hy : IsTrue(leads<A>(le, x, Cons(b, bs)))) -> IsTrue(leads<A>(le, x, s ? Cons(a, m1) : Cons(b, m2))) {
  if (s) { return hx; } else { return hy; }
}
```

The caller passes `c(a, b) <= 0`, `mergeBy(c, as, ys)` and `mergeBy(c, xs, bs)`, and the helper's result type is then, by computation,
`mergeBy`'s unfolding. This is 2025 Day 6's trick (`runCase`). Where the proof needs to know *which* way the comparison went, the helper
also takes `e : Id<Bool>[c(a, b) <= 0, s]` (the caller passes `Refl`). In the false branch `e` becomes `IsFalse(c(a, b) <= 0)` (`falseIs`),
and totality turns it into "b before a" (`orderStep`). Both recursive calls of `mergeInOrder` are made *before* the helper splits, so the
helper isn't recursive, and the termination checker sees two calls that each shrink one list while the other stays (`mergeBy` itself is
accepted the same way). Pass the variable `xs`, not a rebuilt `Cons(a, as)`: a rebuilt value isn't structurally smaller.

The counts are the same pattern with arithmetic: `mergeCounts` (a merge counts what both lists count) splits the comparison in
`mergeStep`, with `succIfPlus` and `plusSuccIf` moving the extra one to the side it belongs to. The stack of runs gets a count
(`runsTally`) and a test (`runsInOrder`), and each of `carryRun`, `pushRuns` and `mergeRuns` keeps both (`carryCounts`, `pushCounts`,
`mergeRunsCounts`, and the `…InOrder` three). `carryRun`'s own decision, `top.height === r.height`, is split in `carryStep` the same way,
and nothing about heights is ever needed: they only decide *when* to merge, and a merge at any time keeps both properties.

**Test the control.** All of `lib/sorted.fab` checked almost at once, which is a reason to break it on purpose. In a copy of `lib/`, a
`mergeBy` that drops a when it comes first is refused in `mergeCounts`; one that puts the *larger* element first (and lemmas changed to
split on `c(a, b) > 0`) passes the counts and the leads, and is refused in `mergeInOrder`:

```
cannot unify Id<Bool>[c(a, b)<=0, c(a, b)<=0] with Id<Bool>[c(a, b)<=0, c(a, b)>0]
```

So a merge in the wrong order keeps every element, and only the order proof sees the difference.

## 6. From binary to the input's numerals

`binCmp`'s order is total, and it is the order of the numbers. Both come from `binLeqIs`, which proves `binLeq` *equal* to `natLeq` on the
values ([`lib/bin.fab`](../../lib/bin.fab), from 2025 Day 9 part 2), and `otherWay` (if a ≤ b fails, then b ≤ a):

```fable
erased function binTotal() -> Total<Bin>(leOf<Bin>(binCmp)) =
  (a, b, h) => cmpTotalBy(binLeq(a, b), binLeq(b, a),
    (e) => trans(binLeqIs(b, a), otherWay(toNat(a), toNat(b), trans(sym(binLeqIs(a, b)), e))), h)
```

`binInOrder` maps "in `binCmp`'s order" to "ascending as numbers" through `toNat` (`inOrderMap`), and `countsMap` maps the counts
(a test of the images is a test of the elements: `tallyMap`, new in [`lib/list.fab`](../../lib/list.fab)). What is left is that the binary
numbers mean the numerals the input wrote, which each `Num` carries (`numBinIs`). The day's lemma builds an `Ascending` from the program's
sorted list:

```fable
erased function ascendingOf(xs : List<Num>, sl : List<Bin>, el : Id<List<Bin>>[sortedBins(xs), sl]) -> Ascending(numbers(xs)) =
  MkAscending(numbers(xs), map<Bin, Nat>(toNat, sl),
    binInOrder(sl, transport((z : List<Bin>) => IsTrue(inOrder<Bin>(leOf<Bin>(binCmp), z)), el)(sortInOrder<Bin>(binCmp, binTotal(), map<Num, Bin>(numBin, xs)))),
```

`sl` is the list the program holds, and `el` says what it is. The program sorts each side once (`certify` calls `sumOf` with the sorted
lists and two `Refl`s), the walk reads `sl`, and the proof speaks of `sortedBins(xs)`: `transport` and `transportT` carry the facts from one
name to the other. Writing `sortedBins(xs)` in both places instead would make the JavaScript sort twice: an expression written twice runs
twice (2025 Day 5).

`Ascending`'s list is `erased`, and so is everything `ascendingOf` builds: the unary `map(toNat, sl)`, of numbers up to 99,999, is never
built. Only types mention it.

## 7. The sum: a loop whose state carries the rest

```fable
data Walk(ls : List<Bin>, rs : List<Bin>) {
  MkWalk(restL : List<Bin>, restR : List<Bin>, acc : Bin,
    erased inv : Id<Nat>[distance(nats(ls), nats(rs)), natAdd(toNat(acc), distance(nats(restL), nats(restR)))])
}
```

The two sorted lists are walked in step. The state holds what is left of each, the sum so far in binary, and the invariant: the whole
distance is the sum so far plus the distance of the rests. It starts as `MkWalk(sl, sr, sl, sr, BZ, Refl)` (0 plus everything, by
computation) and ends when a rest is empty, where `plusZero` leaves `toNat(acc)` alone. Each step needs one fact, the pair's distance. The
plain code computes it with `apartBin` (not proven), and `apartIs` tests it by adding it back (proven sound: `apartIsSound`, from 2025 Day 9):

```fable
function stepPair(erased ls : List<Bin>, erased rs : List<Bin>, a : Bin, l2 : List<Bin>, b : Bin, r2 : List<Bin>, acc : Bin,
    erased inv : Id<Nat>[distance(nats(ls), nats(rs)), natAdd(toNat(acc), distance(nats(Cons(a, l2)), nats(Cons(b, r2))))], d : Bin) -> Stepped(ls, rs) =
  whenTrue(apartIs(a, b, d),
    (ok) => Going(ls, rs, MkWalk(ls, rs, l2, r2, add(acc, d),
      addStep(distance(nats(ls), nats(rs)), acc, d, toNat(a), toNat(b), distance(nats(l2), nats(r2)), inv, apartIsSound(a, b, d, ok)))),
    Stuck(ls, rs, "a distance that doesn't add back"))
```

`addStep` is three rewrites: the tested distance in, `plusAssoc`, and `addSound` (binary addition is `natAdd`). The loop is
`walk`, which switches on `step`'s result and calls itself on `Going`: a tail call, so a loop in the JavaScript, where recursing inside
`whenTrue`'s callback would not be (2025 Day 2). The lists only types read (`ls`, `rs`) are `erased` parameters and data parameters,
and leave no trace:

```js
function stepPair(a, l2, b, r2, acc, d) {
  return whenTrue(apartIs(a, b, d), (ok) => Going(MkWalk(l2, r2, add(acc, d))), Stuck("a distance that doesn't add back"));
}
```

**An arm `--opt` dropped, rightly.** `sumOf` switches on `walk(…)` with three arms, `Going` (refused: "the walk stopped early"), `Ended`
and `Stuck`. The plain build keeps all three; the optimized one keeps `Ended` and a `default` that reads `$s.why`, a field `Going` doesn't
have. It looked like a miscompile, but `walk` can only return `Ended` or `Stuck` (its loop goes on at `Going`), and the optimizer knows
it: in a small file where the same `switch` also gets a `Going` value from elsewhere, the arm stays. Nothing to report.

## 8. The answer, the reading, and the pins

```fable
data Answer(es : List<Entry>) { MkAnswer(n : Bin, erased total : TotalDistance(es, toNat(n))) }
erased function printed(es : List<Entry>, answer : Answer(es), m : Nat, spec : TotalDistance(es, m)) -> Id<String>[shown(es, answer), showInt(natToInt(m))] =
```

`printed` proves the read-out for every answer, as on 2025 Day 9: whatever total the specification allows is what gets printed
(`binIntOk`, and `oneTotal`). A line is read by printing back (`render`, three spaces as in the puzzle, and a `guess` that checks
nothing: [`lib/reading.fab`](../../lib/reading.fab)), so a tab, one space, a sign or a third number is a refusal, and so is a blank line
inside the input. Leading zeros are accepted (`007` prints back as `007`, and is 7).

The trusted part is `ascending`, `Ascending`, `distance`, `TotalDistance` and `render`, and the checker runs them on the puzzle's sentences: the example's lines
print back (`exampleRead`), a 3 and a 7 are 4 apart and a 9 and a 3 are 6 (`threeSeven`, `nineThree`), the puzzle's pairs total 11 (`eleven`),
and the whole specification holds on the example at 11 (`exampleTotal`, a `TotalDistance` built by `ascendingOf`, so the checker sorts six numbers).

**An order no total can see.** Sorting both lists *descending* makes the same pairs in the opposite order, so it gives the same total on
every input, and a specification that said "descending" would be just as consistent. The proofs hold the program to the specification
whichever way it points (sorting descending under "ascending" is refused in `ascendingOf`). What holds the specification to the puzzle's word
is a pin: "ascending" accepts the puzzle's 1, 2, 3, 3, 3, 4 and refuses 4, 3, 3, 3, 2, 1, and the program's sorted lists are the puzzle's:

```fable
const upIsUp : IsTrue(ascending(sortedLeft)) = trivial;
const exampleLeft : Id<List<Nat>>[nats(sortedBins(lefts(exampleEntries))), sortedLeft] = Refl;
```

With `ascending` flipped to `natLeq(b, a)`, `upIsUp` is the error: `cannot unify Truth with IsTrue(ascending(sortedLeft)) (that is, Absurd,
…)`. A pin has to name the specification's own function to pin it: our first `upIsUp` wrote `inOrder<Nat>(natLeq, …)` out, and would have
kept passing.

This is 2025 Day 6 part 2's situation, where `+` and `*` didn't care about the order of the numbers. The pins cost little: `fable check`
takes 7.0 s (with `lib/sorted.fab` S6, which part 2 added), of which 0.6 s are the pins (0.1 s `exampleTotal`) and most of the rest is checking the imported `lib/` modules.

## 9. Try breaking it

Each variant was checked with `fable check`. Where a pin fails, it hides the proof's own error (the 2026 Day 8 gotcha), so those were
checked again with the pins deleted.

| Change | Caught by | Result |
|---|---|---|
| `trivial` for the order proof in `ascendingOf` | checker | `cannot unify Truth with IsTrue(inOrder<Nat>(natLeq, map<Bin, Nat>(toNat, sl)))` |
| don't sort (`sortedBins` is the list as read) | checker | pin `exampleLeft`; without pins, `cannot unify IsTrue(inOrder<Bin>(…, sortBy<Bin>(binCmp, …))) with IsTrue(inOrder<Bin>(…, sortedBins(xs)))` |
| sort descending (`binCmp(b, a)`) | checker | the same two messages |
| sort only the left list | checker | `cannot unify Id<List<Bin>>[sortedBins(rights(es)), sortedBins(rights(es))] with Id<List<Bin>>[sortedBins(rights(es)), map<Num, Bin>(numBin, rights(es))]` |
| add a number instead of its distance (`add(acc, a)`) | checker | `cannot unify Id<Nat>[…, natAdd(toNat(add(acc, d)), …)] with Id<Nat>[…, natAdd(toNat(add(acc, a)), …)]` |
| a wrong distance (`apartBin(a, a)`) | certificate | `refused: a distance that doesn't add back` |
| `distance` pairs every left number with the same right list | checker | pin `eleven`: `… (that is, Id<Nat>[S(S(S(S(Z)))), …]) with Id<Nat>[distance(sortedLeft, sortedRight), intToNat(11)]` |
| the specification without `same` (or `up`) | checker | `` `Ascending` has no field same ``, in `oneAscending` only |
| the specification descending (`natLeq(b, a)` in `ascending`) | checker | pin `upIsUp`; without pins, `cannot unify IsTrue(ascending(a.s)) with IsTrue(inOrder<Nat>(natLeq, a.s))` in `oneAscending`, whose lemma is about `natLeq` |
| in `lib/`: a merge that drops an element | checker | `cannot unify Id<Nat>[tally<A>(p, …)…] with …`, in `mergeCounts` |
| in `lib/`: a merge that puts the larger first | checker | `cannot unify Id<Bool>[c(a, b)<=0, c(a, b)<=0] with Id<Bool>[c(a, b)<=0, c(a, b)>0]`, in `mergeInOrder` |

Everything but `apartBin` is proven, so everything but a wrong distance is a type error.

## 10. Running it

```
fable run 2024/day01/part1.fab 2024/day01/example      # 11
fable run 2024/day01/part1.fab 2024/day01/input        # 1258579
scripts/run.sh 2024 1                                  # both JavaScript builds, timed
python3 2024/day01/reference/part1.py 2024/day01/input # the literal reading, O(n²)
python3 2024/day01/reference/sweep.py                  # 300 random inputs against both builds
```

Times in node, start-up included, the best of three runs:

| Input | plain | `--opt` | Python, smallest first |
|---|---|---|---|
| ours, 1,000 lines | 0.05 s | 0.05 s | 0.08 s |
| ours × 10 | 0.29 s | 0.28 s | 6.65 s |
| ours × 100 | 4.1 s | 4.0 s | not run |
| 200,000 random lines | 8.5 s | 8.7 s | not run |

10 times the lines cost 14 times the time, more than n log n accounts for; we measured it and didn't find out why. A profile of ×100 spends about 45% in the sort (`pushRuns`, where
node inlines the merges and the comparisons) and 20% in the collector. Reading the numerals into `Num`s and printing them back is about 1 s of
the 4. [`results.md`](results.md) has every case three ways: all agree. The sweep (small numbers with many ties, numbers of 1 to 12 digits
where string order and numeric order differ, leading zeros, and spoiled lines) found no difference and no refusal.

## What is *not* proven

- **The specification**: `ascending`, `Ascending`, `distance`, `TotalDistance` and `render` say what the puzzle says. They are short, pinned on its sentences,
  and `oneTotal` proves that they name one number.
- **`apartBin`**, the distance of a pair: tested by adding it back, so a bug in it is a refusal, never a wrong number.
- **That the printer is unambiguous**: no two entries print as the same line. That needs facts about `strcat` and `showInt` on unknown
  strings, which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines` (dropping the trailing newline and carriage returns).
- **That the walk ends**: it drops one pair per step, but `walk` recurses on the state that `step` returns, which FableScript treats as
  general recursion. A walk that didn't end would print nothing, not a wrong number.
- **Enough stack and memory**: the sort, the walk and the reading of the lines are loops. Reading one numeral into binary is not: `binFrom`
  ([`lib/decimal.fab`](../../lib/decimal.fab)) multiplies by ten with `mul(acc, tenBin)`, which takes a stack frame per 1 bit of what it
  has read so far. IDs of 2,000 digits are fine, and with 3,000 both builds stop with `RangeError: Maximum call stack size exceeded` in
  `mul`. That is a crash, not a wrong number, and the puzzle's IDs have five digits.
- **The compiler** and node.

# Part 2: a similarity score, proven without a certificate

**Puzzle.** Now each number of the left list counts as itself times how often it appears in the right list, and the score is the sum
of those. In the example, 3 appears three times on the right and adds 9 each time it is on the left, 4 appears once and adds 4, 2 and 1
don't appear: 9 + 4 + 0 + 0 + 9 + 9 = **31**. The Python reference ([`reference/part2.py`](reference/part2.py)) counts each left number
in the right list, literally, and gives **23981443**.

**Plan.** The specification is the sentence, over the input as it is. The program sorts both lists, with part 1's proven sort, and walks
them in step. Two things have to be proven that part 1 didn't need:

1. the left list's order doesn't change the sum, and the right list's order doesn't change a count, so the sorted lists have the same
   score as the input's;
2. the walk computes the score of the sorted lists.

Both are proven for every input, so part 2 has no run-time test at all: no certificate, and no refusal but the reading's.

Today's ideas:

- **A sum depends only on the counts** (`sumCounts`, [`lib/sorted.fab`](../../lib/sorted.fab) S6), for any `g : (A) -> Nat`, proven by
  the layer cake: still with no equality on the elements.
- **An algorithm as a state machine whose states carry the invariant**, and a three-way comparison split in run-time code, the
  evidence for each branch erased.

## 11. The specification: a count, and a sum over the left list

```fable
function appears(x : Nat, rs : List<Nat>) -> Nat = tally<Nat>((y : Nat) => natEq(y, x), rs)
function term(rs : List<Nat>) -> (Nat) -> Nat = (x : Nat) => natMul(appears(x, rs), x)
function similarity(ls : List<Nat>, rs : List<Nat>) -> Nat = sumNat<Nat>(term(rs), ls)
function score(es : List<Entry>) -> Nat = similarity(numbers(lefts(es)), numbers(rights(es)))
```

`appears` is part 1's `tally` (how many elements pass a test) with the test "equals x"; `natEq` is
[`lib/nat.fab`](../../lib/nat.fab)'s structural equality of naturals. `sumNat` ([`lib/list.fab`](../../lib/list.fab)) adds up a function
over a list, in the list's order. Both lists are `Nat`s that only types read (part 1, section 6): `natMul` of two five-digit numbers is
never computed. `natMul(n, x)` recurses on n, so "0 times x" is `Z` by computation, which the walk's proofs use.

The reading, the `Entry`s and the sort come from part 1 (`export` at its end, `import { … } from "./part1.fab"` here: the 2026 Day 1
pattern).

## 12. The algorithm: count by hash, or sort and walk

The literal reading counts every left number in the right list: n · m comparisons, a million for our input (0.03 s in Python) and a
hundred million at ten times the input (1.3 s). The standard answer is a hash map of the right list's counts, O(n + m)
(`part2.py --count`: 0.03 s at ten times). FableScript has one (`HashMap`), but its operations are effects (`-{IO}->`), and nothing about
what it returns can be proven. A certificate for its answer would need, for each left number, proof of how often it appears in the right
list. That is the question itself.

Sorting turns counting into reading off runs, and part 1 has a sort that is already proven. Walk the two sorted lists with a pointer
each, heads a (left) and b (right):

- **a < b**: everything on the right is at least b, so a appears nowhere in it. Drop a.
- **b < a**: everything left on the left is at least a, so no number still to come equals b. Drop b.
- **a = b**: count the run of a on the right (j of them), and add j · a for every a at the front of the left. Then go on. The next left
  number is larger, so the next comparisons drop the right run.

Each element is passed once, and each right run is counted once whatever the number of equal left elements: O(n + m) after the
O(n log n) sorts. The adversarial input for a careless walk, 100,000 equal lines (a run of 100,000 on each side, so 10¹⁰ for a walk that
counted the right run once per left element), takes 1.1 s.

## 13. Why sorting doesn't change the score: the layer cake

The right list enters the score only through `appears(x, rs)`, which is `tally` of a test. Part 1's `SameCounts` says the sorted list
has every test's count, so `appears(x, sorted) = appears(x, rs)` for every x, and a sum of functions equal at every element is equal
(`sumCong`, new in [`lib/list.fab`](../../lib/list.fab)).

The left list is harder: the score sums over its elements, and `SameCounts` only speaks of `Bool` tests. The way across is an old
picture. A natural number u is the number of layers 0, 1, 2, … below it, so the sum of g over a list is the sum, over the layers k, of how
many elements have g(x) above k:

```fable
function above<A>(g : (A) -> Nat, k : Nat) -> (A) -> Bool = (x : A) => natLeq(S(k), g(x))
function layers<A>(g : (A) -> Nat, b : Nat, xs : List<A>) -> Nat = switch b {
  Z => Z;
  S(k) => natAdd(tally<A>(above<A>(g, k), xs), layers<A>(g, k, xs));
}
```

Each layer is a `tally` of a test, so lists with the same counts have the same layers (`layersSame`, one line per layer). The sum equals
its layers up to any bound b that no g(x) exceeds (`sumLayers`, by induction on the list). The bound is the sum itself, and the other list
stays under it too, because "over b" is just another test, with count 0 on the first list:

```fable
erased function sumCounts<A>(g : (A) -> Nat, xs : List<A>, ys : List<A>, e : SameCounts<A>(xs, ys)) -> Id<Nat>[sumNat<A>(g, xs), sumNat<A>(g, ys)] =
```

The pieces: `layersCons` (a list's layers are its head's plus its tail's, swapping two sums with `plusSwap`), `layerLow` and
`layerHigh` (u lies above exactly min(b, u) layers, the two halves of that), `underSum` (no element exceeds the sum, `leqPlusFst` and
`leqPlusSelf`). None needs equality on A, so `sumCounts` holds for any element type, like the rest of `sorted.fab`. The bound is a
unary number as large as the sum, which is fine, because nothing runs it.

For the day it is two calls, with the counts that `ascendingOf` (part 1) proves for each sorted list:

```fable
erased function unsorted(es : List<Entry>, sl : List<Bin>, sr : List<Bin>,
    el : Id<List<Bin>>[sortedBins(lefts(es)), sl], er : Id<List<Bin>>[sortedBins(rights(es)), sr]) -> Id<Nat>[similarity(nats(sl), nats(sr)), score(es)] =
  trans(sumCong<Nat>(term(nats(sr)), term(numbers(rights(es))),
      (x : Nat) => cong((z : Nat) => natMul(z, x), ascendingOf(rights(es), sr, er).same((y : Nat) => natEq(y, x))), nats(sl)),
    sumCounts<Nat>(term(numbers(rights(es))), nats(sl), numbers(lefts(es)), ascendingOf(lefts(es), sl, el).same))
```

`ascendingOf(…).same` is a field of an erased value built by an erased function: the checker unfolds the function to find it, and the
JavaScript never builds it.

## 14. The walk: a state machine whose states carry the invariant

Part 1's walk had one kind of step. This one has three (comparing, counting a run, adding the run's terms), so the state is a sum type,
and each kind of state carries what its steps need:

```fable
function Holds(ls : List<Bin>, rs : List<Bin>, restL : List<Bin>, restR : List<Bin>, acc : Bin) -> Type =
  Id<Nat>[similarity(nats(ls), nats(rs)), natAdd(toNat(acc), similarity(nats(restL), nats(restR)))]
```

Every state has `Holds` (the score is what has been added plus the score of what is left) and both rests still ascending. `Counting`
also carries how far the run has been counted (`run : Id<Nat>[appears(toNat(a), nats(restR)), natAdd(toNat(j), appears(toNat(a), nats(scan)))]`),
and `Adding` carries the term each a adds (`each : Id<Nat>[natMul(appears(toNat(a), nats(restR)), toNat(a)), toNat(m)]`). A step is a
non-recursive function per kind of state, and one loop takes them in turn:

```fable
function walk(erased ls : List<Bin>, erased rs : List<Bin>, st : State(ls, rs)) -> Done(ls, rs) = switch st {
  Walking(restL, restR, acc, inv, okL, okR) => walk(ls, rs, walkStep(ls, rs, restL, restR, acc, inv, okL, okR));
```

Each step is one of four facts about lists in ascending order, each an induction of a few lines:

```fable
erased function absent(a : Nat, t : List<Nat>, h : IsTrue(leads<Nat>(natLeq, S(a), t)), ht : IsTrue(ascending(t)))
erased function skipSmall(b : Nat, xs : List<Nat>, r : List<Nat>, h : IsTrue(leads<Nat>(natLeq, S(b), xs)), hx : IsTrue(ascending(xs)))
erased function simNil(ls : List<Nat>) -> Id<Nat>[similarity(ls, Nil<Nat>), Z] = switch ls {
```

`absent` (a number below the head of an ascending list appears nowhere in it) serves twice: for a < b, and to end a counted run, where
the next number is at least a and not a, so above it. `skipSmall` (a number below every element of xs adds nothing to their counts) is
b < a. `simNil` is the end of the right list. Each turns "x ≠ y" into a `succIf` that adds nothing, with two facts new in
[`lib/natprops.fab`](../../lib/natprops.fab) N21 (`eqAbove`, `eqBelow`: a number strictly above another isn't equal to it, either way
round) and `natEqSym`. The arithmetic of a step is `addSound`, `mulSound` and `incSound` from [`lib/bin.fab`](../../lib/bin.fab), as in
part 1.

**A comparison split in run-time code.** The step must know *which* way the comparison of `Bin`s went, with evidence for the branch it
is in. The pattern is the one part 1's lemmas used on `sortBy`, here in code that runs: pass the test's value as a variable with an
erased equation, and branch on the variable.

```fable
    Cons(b, r) => sameHeads(ls, rs, a, l, b, r, acc, inv, okL, okR, binEq(b, a), Refl);
    s : Bool, erased e : Id<Bool>[binEq(b, a), s]) -> State(ls, rs) {
  if (s) {
```

Inside `if (s)`, `e` is `Id<Bool>[binEq(b, a), true]`, and `binEqIs` (`binEq` is `natEq` of the numbers) with `natSound` make it
`Id<Nat>[b, a]`. After the `if`, it is `false`, and the `false` is handed on to the next comparison (`lowerHead`, with `binLt` and
`binLtIs`), so the last branch knows both "not equal" and "not less", which `leqFalse` and `ltOfLeNe` (natprops) turn into b < a. The
JavaScript keeps only the `Bool` (the `--opt` build, where `binLt` is inlined as `binLeBy`):

```js
function sameHeads(a, l, b, r, acc, s) {
  if (s) {
    const $cse0 = Cons(b, r);
    return Counting(a, l, $cse0, $cse0, BZ, acc);
  } else {
}
  return lowerHead(a, l, b, r, acc, binLeBy(a, b, true));
}
```

(The empty `else` is the emitter's; it changes nothing.) `walk` becomes a `while (true)` loop over the four tags in both builds, and the states carry
only their run-time fields: `Walking(restL, restR, acc)`. With every step proven, the loop can only end in `Ended`, whose proof the
answer takes:

```fable
data Score(es : List<Entry>) { MkScore(n : Bin, erased ok : Id<Nat>[toNat(n), score(es)]) }
```

and `printed` shows, as in part 1, that the text printed is `showInt` of the score for every answer.

**Why no certificate this time.** A run-time check of the score would need the counts, which is the problem again. The walk's invariant
is easy to state and each step is one fact about sorted lists, so proving it was cheaper than checking it, and it costs nothing at run time.

## 15. Pins

The trusted part is `appears`, `term`, `similarity` and `score`. The checker runs them on the puzzle's sentences: 3 appears three times on the
right, 4 once, 2 never (`threeThrice`, `fourOnce`, `twoNever`), the terms in the left list's order are 9, 4, 0, 0, 9, 9 (`exampleTerms`),
and the score is 31 (`thirtyOne`). The terms pin goes through `term`, the function `similarity` sums (part 1's lesson: a pin names the
specification's own function). The walk itself can't be pinned: `walk` recurses on a state that gets smaller in no visible way, and a
type can only name total functions (the 2026 Day 8 part 2 gotcha). `const walkPin : Id<Nat>[toNat(certify(exampleEntries).n), intToNat(31)] = Refl;`
is ``totality error: `certify` may not terminate, so it cannot appear in a type: it reaches `walk`, whose recursion has no argument that
gets structurally smaller``. It needs no pin, though: its result is proven equal to `score`, so only termination is left to trust, and a
walk that didn't end would print nothing, not a wrong number.

**Which list is "left" no total can see.** The score is symmetric: it is x times its count on the left times its count on the right,
summed over the numbers (a fact we didn't prove, since nothing depends on it). A `score` that summed over the right list, with the
program swapped to match, checks and prints 31 and 23981443. `exampleTerms` doesn't catch it: it pins `term` and the left list's
order, not which list `score` hands to `similarity`. What holds that is reading `score`, one line; the mistake would be harmless.
Part 1 had the same kind of blind spot, the direction of the sort, which a pin could hold there.

`fable check` of part 2 takes 7.6 s, of which about 7 s are part 1, pins included, which it imports and checks again (the 2025 Day 7
part 2 gotcha).

## 16. Try breaking it

Checked with `fable check` on scratch copies. Specification changes were checked again without the pins.

| Change | Result |
|---|---|
| no `sumCounts`: the sum over the sorted left list taken for the input's | `cannot unify Id<Nat>[sumNat<Nat>(…, nats(sl)), sumNat<Nat>(…, nats(sl))] with Id<Nat>[similarity(nats(sl), nats(sr)), score(es)]`, in `unsorted` |
| the comparison read the wrong way round (`if (!s)` in `lowerHead`) | `cannot unify Id<Bool>[binLt(a, b), s] with Id<Bool>[binLt(a, b), true]`: an `if` refines only a variable, so `!s` gives no evidence |
| equal heads: drop the left one without counting | `cannot unify Id<Bool>[binEq(b, a), s] with Id<Bool>[binEq(b, a), false]` |
| add the number instead of its term (`add(acc, a)`) | `cannot unify Id<Nat>[…, natAdd(toNat(add(acc, m)), …)] with Holds(ls, rs, l, restR, add(acc, a))` |
| forget to count one (`j` for `inc(j)`) | `cannot unify Id<Nat>[…, natAdd(toNat(inc(j)), …)] with Id<Nat>[…, natAdd(toNat(j), …)]` |
| the right list unsorted | `cannot unify Id<List<Bin>>[sortedBins(rights(es)), sortedBins(rights(es))] with Id<List<Bin>>[sortedBins(rights(es)), map<Num, Bin>(numBin, rights(es))]` |
| `appears` with `natLeq` for `natEq` | pin `fourOnce` (4 "appears" 4 times); without pins, `absent` |
| the term as a sum (`natAdd` for `natMul`) | pin `thirtyOne`; without pins, `simNil` (0 + x is not 0) |
| the lists swapped in `score` and in the program | checks, and prints 31 and 23981443 (above) |
| in `lib/`: every layer one too high (`natLeq(k, …)` in `above` and `layerOne`) | `layerLow`: u no longer lies above exactly u layers |

Everything is proven, so every bug that changes the answer is a type error, and none is a refusal.

## 17. Running it

```
fable run 2024/day01/part2.fab 2024/day01/example        # 31
fable run 2024/day01/part2.fab 2024/day01/input          # 23981443
scripts/run.sh 2024 1 2                                  # both JavaScript builds, timed
python3 2024/day01/reference/part2.py 2024/day01/input   # the literal reading, O(n · m)
python3 2024/day01/reference/sweep.py                    # 300 random inputs, both parts, against both builds
```

Times in node, start-up included:

| Input | plain | `--opt` | Python, literal | Python, hash map |
|---|---|---|---|---|
| ours, 1,000 lines | 0.06 s | 0.06 s | 0.03 s | 0.02 s |
| ours × 10 | 0.35 s | 0.34 s | 1.30 s | 0.03 s |
| ours × 100 | 4.8 s | 5.0 s | not run | not run |
| 100,000 × `7   7` | 1.1 s | 1.1 s | not run | not run |
| 200,000 lines of 0–9 | 2.5 s | 2.7 s | not run | not run |
| 200,000 random lines | 10.7 s | 10.3 s | not run | not run |

Close to part 1's times, which go mostly into the sort and the reading (part 1, section 10); part 2 wasn't profiled. The equal and
few-valued inputs, all runs, are faster than random numbers, whose sort does more work. [`results.md`](results.md) has every case three
ways, with cases for long runs on both sides (`runs-both`, `left-runs`, `all-equal`), none in common (`no-common`) and a 30-digit run
(`long-equal`). On the input three times over both parts give exactly 3 and 9 times their answers, and every case matches its part's reference.
The sweep now gives every input to both parts, with a shape of up to 200 lines of numbers 0–3: no difference.

## What is *not* proven (part 2)

- **The specification**: `appears`, `term`, `similarity` and `score`, pinned on the puzzle's sentences, except which list `score` sums
  over, which no total shows (section 15).
- **That the walk ends**: each step drops an element or moves to a state that will, but no measure says so, so FableScript treats it as
  general recursion. A walk that didn't end would print nothing.
- The rest is part 1's: the printer's unambiguity, getting to the lines, the stack limit of reading a numeral of 3,000 digits, the
  compiler. Part 2 has no run-time test, and no `apartBin`.
