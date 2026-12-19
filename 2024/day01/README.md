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
takes 6.7 s, of which 0.6 s are the pins (0.1 s `exampleTotal`) and most of the rest is checking the imported `lib/` modules.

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
- **Enough stack and memory**: the sort, the walk and the reading of the lines are loops. Reading one numeral into binary is not: `binFrom`
  ([`lib/decimal.fab`](../../lib/decimal.fab)) multiplies by ten with `mul(acc, tenBin)`, which takes a stack frame per 1 bit of what it
  has read so far. IDs of 2,000 digits are fine, and with 3,000 both builds stop with `RangeError: Maximum call stack size exceeded` in
  `mul`. That is a crash, not a wrong number, and the puzzle's IDs have five digits.
- **The compiler** and node.
