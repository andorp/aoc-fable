# 2025 Day 2: Gift Shop. Go through the halves, and prove that nothing is missed

**Puzzle.** The input is a list of ranges of product IDs, such as `95-115`. An ID is invalid if it is some
sequence of digits written twice: 55, 6464, 123123. Add up the invalid IDs in the ranges. The example
gives **1227775554**. In [part 2](#part-2-any-number-of-copies) the sequence may be repeated more often.

Our input has 33 ranges with 2,480,889 IDs. The Python reference
([`reference/part1.py`](reference/part1.py)) writes out each one, compares its halves, finds 734 invalid
IDs and gives **19605500130**.

**Plan.**

1. Write the rule as the puzzle tells it: look at every ID of a range, and add it if it is a sequence
   twice.
2. Don't run that. The invalid IDs are 11, 22, …, 99, 1010, 1111, …, one for each half 1, 2, 3, …, so go
   from half to half: 734 steps instead of 2.5 million.
3. Each ID found is easy to check. The risk is in the IDs *not* found, so prove that there is none between two
   neighbours.

Today's ideas:

- **A sum as an inductive relation.** The specification walks over every ID, but it is a type, not a
  function: nobody runs it. A value of it is a record of what was done with each ID.
- **Completeness from a gap lemma.** "No other ID is invalid" is a claim about millions of numbers. It
  follows from one fact about two neighbours.

On the FableScript side: hints, what the checker can refute by itself (an `impossible` arm), and pins for
numbers too large to count to. Hitchhiker sections: §6 (indexed families), §9 (`prop`), §5 (`impossible`),
§23 (erasure). "2026 Day N" below is a day of the year this repository started with. Checked with the
released fable 0.48.0, checked with 0.48.1.

## 1. Product IDs, valid and invalid

| The puzzle says | The code |
|---|---|
| "0101 isn't an ID at all" | `ProductId`: the first digit isn't 0 |
| "some sequence of digits repeated twice" | `Invalid` |
| "its first ID and last ID" | `Range` |
| "Adding up all the invalid IDs" | `Adds`, `Total` |

```fable
data ProductId { MkId(first : Digit, more : List<Digit>, erased lead : IsTrue(notZero(first))) }
function digits(x : ProductId) -> List<Digit> = Cons(x.first, x.more)
function number(x : ProductId) -> Nat = numeral(digits(x))
function double(ds : List<Digit>) -> Nat = numeral(appendList(ds, ds))
prop Invalid[n : Nat] { Twice<half : ProductId>() -> Invalid[double(digits(half))] }
```

An ID is kept as its digits. `first` is a field of its own, so there is no empty ID, and `lead` is a proof that
it isn't 0, so there is no 0101. The proof is erased: in the JavaScript an ID is `{ first, more }`.

`numeral` is the number that digits write (Horner's rule in `Nat`, [`lib/decimal.fab`](../../lib/decimal.fab),
2026 Day 8). `Invalid[n]` is the puzzle's sentence. Its only constructor takes a sequence of digits and
gives the proof for the number that the sequence makes when it is written twice. 101 has no such
sequence, so `Invalid[101]` has no value.

The sequence is a `ProductId` itself. Without that, 01 would be a sequence, and 101 = 0101 would be invalid.

## 2. The specification: every ID, one after the other

```fable
data Adds(bad : (Nat) -> Prop, from : Nat)[n : Nat, s : Int] {
  Start -> Adds(bad, from)[from, 0]
  | Ignore<n : Nat, s : Int>(before : Adds(bad, from)[n, s], fine : (h : bad(n)) -> Absurd) -> Adds(bad, from)[S(n), s]
  | Add<n : Nat, s : Int>(before : Adds(bad, from)[n, s], found : bad(n)) -> Adds(bad, from)[S(n), s + natToInt(n)]
}
```

This is [`lib/rangesum.fab`](../../lib/rangesum.fab). Nothing in it is about IDs: it is the sum of the numbers in a range that have
some property `bad`. The day says which property, and which range:

```fable
function IsTwice(n : Nat) -> Prop = Invalid[n]
function SumOf(bad : (Nat) -> Prop, r : Range, s : Int) -> Type = Adds(bad, number(r.from))[S(number(r.to)), s]
```

Read `Adds(bad, from)[n, s]` as: the IDs from `from` up to, but not including, n have been looked at, and the
invalid ones add up to s. It starts at the first ID with 0. To get past n, there are two ways. `Ignore` wants a proof that
n is *not* invalid (a function from `bad(n)` to the empty type), and `Add` wants a proof that it is. A
range is done when n is one more than its last ID, so both ends count.

A value of `SumOf(r, s)` for the range 5959566378–5959623425 would be a chain of 57,048 constructors. It is
never built. It occurs only in erased positions, and the checker only needs its type. That is why the
specification can be this literal, whatever it would cost to run.

Is a relation a good specification? It could allow two different sums for the same range. So that is proven
as well, and no ID can be both ignored and added:

```fable
erased function oneSum(bad : (Nat) -> Prop, from : Nat, n : Nat, s : Int, t : Int, a : Adds(bad, from)[n, s]) -> (b : Adds(bad, from)[n, t]) -> Id<Int>[s, t] = switch a {
```

(`Adds` is a `data` for this. As a `prop` it is refused: `a proposition eliminates only into a proposition; the exception is
an empty one (ex-falso)`, and an `Id` isn't a proposition.)

It is a check on the specification, not on the program. If `Ignore` didn't ask for its proof, the program could
skip any ID it likes, and its own proof would still go through. `oneSum` wouldn't (section 8).

`Total` adds the sums of all the ranges.

## 3. The algorithm: list the answers, don't search for them

The obvious program tests every ID: O(number of IDs). We wrote that in FableScript as well, with `showInt` and
two `substr`. It needs 1.6 s on our input, and it grows with the ranges.

When only a few candidates pass a test, see if the passing ones can be generated directly. The same trick
lists palindromes, perfect squares or powers. An invalid ID is fixed by its half, and a larger half makes a
larger ID, also when it gets longer: 99 gives 9999, and 100 gives 100100. So the halves in order give the
invalid IDs in order:

1. Find the last half whose double is *before* the range.
2. Take the next half. While its double is in the range, add it.

The cost is O(number of *invalid* IDs): 734 steps. Where to start can be read off the digits of the
range's first ID:

```fable
function lastHalf(ds : List<Digit>, equal : Bool) -> List<Digit> =
  lastOf(takeNat(half(lengthNat(ds)), ds), dropNat(half(lengthNat(ds)), ds), equal)
function lastOf(high : List<Digit>, low : List<Digit>, equal : Bool) -> List<Digit> =
  natEq(lengthNat(high), lengthNat(low)) ? (fits(digitsInt(high, 0), digitsInt(low, 0), equal) ? high : oneLess(high))
    : replicate(lengthNat(high), D9)
```

Take 1213: its halves are 12 and 13, and 1212 is before 1213, so 12 is the half wanted. For 1211 it is 11, since
1212 is too large. An ID with an odd number of digits, like 115, has no halves, and the last double before it is 99. The
same function with `equal` gives the last half for the end of the range, and the difference is the number of steps.

This is where off-by-one mistakes live: `<` or `<=`, 100 − 1 with one digit less, 1 − 1. Our input would hide one of them. None of its
66 ends is an invalid ID, so `<` and `<=` give the same answer. So these functions are
**hints**. Nothing is proven about them, and nothing depends on it.

## 4. The run-time tests

```fable
data Search(r : Range) { MkSearch(done : List<Digit>, at : Bin, sum : Int,
  erased adds : Adds(IsTwice, number(r.from))[toNat(at), sum],
  erased past : Id<Bool>[natLeq(S(double(done)), toNat(at)), true],
  erased inside : Id<Bool>[natLeq(toNat(at), S(number(r.to))), true]) }
```

`Search` is the state of the loop: the last half used, the next ID to look at, and the sum so far. The erased fields are
the loop's invariant: the sum is the specification's, the last double is behind us, and we are not past the end. An
invariant that is a field can't be forgotten. To make a new state, one has to bring the proofs.

`at` is a `Bin`, a binary number ([`lib/bin.fab`](../../lib/bin.fab), 2026 Day 8). The proofs speak of `Nat`,
but a `Nat` of 5,959,566,378 would be as many objects in memory. The release knows no laws about `<` on
`Int`. For `Bin` there is `binLeq`, which takes one pass over the bits and is proven to mean `natLeq`.

```fable
function inRange(d : Digit, at : Bin, g : Bin, hi : Bin) -> Bool = both(notZero(d), both(binLeq(at, g), binLeq(g, hi)))
function search(r : Range, hi : Bin, erased hiIs : Id<Nat>[toNat(hi), number(r.to)], k : Nat, st : Search(r)) -> Option<RangeSum(IsTwice, r)> = switch k {
  Z => finish(r, hi, hiIs, st);
  S(j) => switch addNext(r, hi, hiIs, st) { None => None; Some(later) => search(r, hi, hiIs, j, later); };
}
```

There are three tests, and each is needed by a proof:

- **At the start** (`begins`): the double of the first half is before the range.
- **At each step** (`inRange`): the next double is at or after `at`, and not past the last ID.
- **At the end** (`finish`): the double after the last one is past the range.

If a hint is wrong, one of the tests fails and the program refuses. The next half isn't a hint, because it was cheap
to prove. `nextNumeral` (`lib/decimal.fab`) adds one with a carry, and `nextNumeralIs` says that its number is one more:

```fable
erased function nextNumeralIs(ds : List<Digit>) -> Id<Nat>[numeral(nextNumeral(ds)), S(numeral(ds))] = carriedIs(tens(ds), numeral(ds), bump(ds), bumpIs(ds))
```

**What the checker knows by itself.** `addHalf` splits the next half q into its first digit and the rest. We
wrote `Nil => None;` for the empty one, and were corrected:

```
coverage error: arm Nil can never match: its refinement gives `next` the type
`Id<Nat>[numeral(Nil<Digit>), S(numeral(st.done))]`, which no constructor inhabits — mark the arm `impossible`
```

The empty numeral is 0, and q is one more than something. So there is no such case, and no `None` to think about. In the JavaScript there is no
branch for it either.

## 5. The proof: nothing between two neighbours

Let p and q be neighbouring halves, and i an ID strictly between their doubles. Claim: i is valid.

Suppose it is x twice. Either x ≤ p, and then the double of x is at most the double of p, which is below i. Or x is at
least p + 1 = q, and its double is at least the double of q, which is above i. Both are absurd.

```fable
erased function quiet(p : List<Digit>, d : Digit, rest : List<Digit>, lead : IsTrue(notZero(d)), next : Id<Nat>[numeral(Cons(d, rest)), S(numeral(p))], i : Nat)
    -> (above : Id<Bool>[natLeq(S(double(p)), i), true]) -> (below : Id<Bool>[natLeq(S(i), double(Cons(d, rest))), true]) -> (h : Invalid[i]) -> Absurd =
```

(q is `Cons(d, rest)`.) The argument needs one fact, that a larger half has a larger double:

```fable
erased function doubleMono(d : Digit, rest : List<Digit>, lead : IsTrue(notZero(d)), ys : List<Digit>, p : Id<Bool>[natLeq(numeral(Cons(d, rest)), numeral(ys)), true])
    -> Id<Bool>[natLeq(double(Cons(d, rest)), double(ys)), true] =
```

It isn't true for all sequences of digits: 01 is less than 2, but 0101 is more than 22. That is what `lead` is for, and the puzzle's
remark about leading zeros turns out to be what makes the algorithm work. The proof:

- A sequence of k digits with the number a makes a · 10ᵏ + a (`doubleIs`).
- The smaller number has no more digits (`tensOfLeq`). If it had more, then, as it has no leading zero, it would be at least
  10ᵏ, where k is the number of digits of the other, and the other is below 10ᵏ.
- So both a and 10ᵏ are at most their counterparts, and products and sums keep the order.

All of it is induction on `Nat` and on lists of digits. The general parts are now in the library: `mulMonoL`, `mulMonoR`, `leqLtAbsurd` and others
in [`lib/natprops.fab`](../../lib/natprops.fab) (N12), and `tens`, `numSplit`, `numBelow`, `leadBig`, `tensOfLeq` in `lib/decimal.fab`.

From one ID to a whole gap it is an induction on the length of the gap, with an `Ignore` for each ID. That is not about halves
either, so it is in `lib/rangesum.fab`. `NoneIn(bad, n, m)` says that no number from n up to m has the property, and then the sum carries over:

```fable
erased function skipTo(bad : (Nat) -> Prop, from : Nat, n : Nat, m : Nat, s : Int, sum : Adds(bad, from)[n, s], up : Id<Bool>[natLeq(n, m), true], none : NoneIn(bad, n, m))
    -> Adds(bad, from)[m, s] =
```

`passTo` is `skipTo` with `quiet` as the reason. A step of the search is a `passTo` and one `Add` (`added`), and the end is a `passTo` to the end of
the range.

## 6. Two ranges with the same ID

If two ranges overlapped, would an invalid ID in both count once or twice? The puzzle doesn't say, and our input has
no such ranges. Rather than choose silently, the program refuses, and the answer says what that buys:

```fable
prop Disjoint[rs : List<Range>] {
  Alone -> Disjoint[Nil]
  | Apart<r : Range, rest : List<Range>>(apart : (s : Range, e : Elem<Range>[s, rest], n : Nat, a : InRange(r, n), b : InRange(s, n)) -> Absurd, more : Disjoint[rest])
      -> Disjoint[Cons(r, rest)]
}
data Answer(bad : (Nat) -> Prop, text : List<String>) {
  MkAnswer(doc : Read<Range>(render, text), n : Int, erased ok : Total(bad)[doc.items, n], erased once : Disjoint[doc.items])
}
```

`Disjoint` says: whatever two ranges of the list, no number is in both. The test (`allClear`) compares the ends of every
two ranges, and `disjoint` proves the claim about all n from it.

`doc` is the certified reading of 2026 Day 11: ranges that print back as the pieces of the text, so `0101-0202`,
`11 - 22` and `+11-22` are refused without any code for them. The puzzle wraps its example over three lines, so
`pieces` puts the lines back together before it splits at the commas.

The number that gets printed is covered too. `printed` says that whatever sum the specification allows,
its digits are the text shown.

## 7. Pins, and numbers too large to count to

What is left to trust is the specification, and the checker can run the puzzle's sentences on it:

```fable
erased function fiftyFive() -> Invalid[intToNat(55)] = Twice<MkId(D5, Nil, trivial)>()
erased function oneHundredOne(h : Invalid[intToNat(101)]) -> Absurd = quiet(Cons(D9, Nil), D1, Cons(D0, Nil), trivial, Refl, intToNat(101))(Refl)(Refl)(h)
const bothEnds : Id<String>[sumText(range11), "33"] = Refl;
```

"101 is a valid ID" is the gap lemma at work: 9 and 10 are neighbours, and 101 is between 99 and 1010. `bothEnds`
runs the whole search on 11-22.

We tried to pin each of the example's eleven ranges that way. With IDs of up to six digits it takes seconds. With seven and more,
`fable check` hadn't finished after 90 seconds, four at a time. So the long ones are pinned as they are written, not as numbers:

```fable
const tenDigits : Id<String>[twice(MkId(D1, Cons(D1, Cons(D8, Cons(D8, Cons(D5, Nil)))), trivial)), "1188511885"] = Refl;
```

The whole example is run by `fable run`, with the same proof about its result as any other input.

## 8. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Result | Caught by |
|---|---|---|
| `begins` doesn't test the first half | `cannot unify IsTrue(begins(first, lo, hi)) with IsTrue(both(binLeBy(…), binLeq(lo, hi)))` | the checker |
| `finish` doesn't test that the next double is past the end | `cannot unify IsTrue(both(notZero(d), true)) with IsTrue(both(notZero(d), binLeBy(hi, …)))` | the checker |
| `inRange` without any one of its three tests | `cannot unify IsTrue(inRange(d, st.at, g, hi)) with …` | the checker |
| every second half is skipped | `cannot unify Id<Nat>[…, S(numeral(nextNumeral(st.done)))] with Id<Nat>[…, S(numeral(st.done))]` | the checker |
| the sum plus one | `cannot unify Adds(IsTwice, number(r.from))[S(number(r.to)), st.sum] with SumOf(IsTwice, r, st.sum+1)` | the checker |
| the specification leaves out the last ID | `cannot unify Adds(IsTwice, number(r.from))[S(number(r.to)), st.sum] with SumOf(IsTwice, r, st.sum)` | the checker |
| `Ignore` doesn't ask for a proof | `oneSum` can't be proven: where one sum adds an ID and the other ignores it, nothing is absurd any more | the checker |
| `Invalid` is a sequence three times | `cannot unify Id<Nat>[numFrom(Z, appendList(ds, ds)), …] with Id<Nat>[double(ds), …]` in `doubleIs` | the checker |
| `answerOf` skips the overlap test | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allClear(spans(doc.items)))` | the checker |
| two ranges may share an end | `cannot unify IsTrue(clear(spanOf(r), spanOf(s))) with …` | the checker |
| `<=` for `<` in the starting hint, or one step too many or too few | `… Id<String>["refused", "refused"] … with … Id<String>["refused", "33"] …` at `bothEnds` | the certificate, seen in a pin |

The last row is the interesting one. The hints are wrong and no proof complains, since none is about them. The program
doesn't give a wrong sum either: it refuses, and the pin notices that.

## 9. Running it

```
fable run 2025/day02/part1.fab 2025/day02/example      # 1227775554
fable run 2025/day02/part1.fab 2025/day02/input        # 19605500130
scripts/run.sh 2025 2                                  # both JavaScript builds, timed
python3 2025/day02/reference/part1.py 2025/day02/example --trace   # range by range, like the puzzle
python3 2025/day02/reference/sweep.py                  # 300 random lists of ranges, IDs up to 40 digits
```

Times with the plain build in node, start-up included:

| Input | IDs | invalid IDs | time |
|---|---|---|---|
| ours, every ID tested (the obvious program) | 2.5 million | 734 | 1.6 s |
| ours | 2.5 million | 734 | 0.05 s |
| 330 ranges | 25 million | 756 | 0.10 s |
| `1-10000000000` | 10¹⁰ | 99,999 | 0.6 s |
| `1-1000000000000` | 10¹² | 999,999 | 7.9 s |
| 3,300 ranges | 250 million | 756 | 10.3 s |

The last line is the overlap test, which compares every two ranges: 5 million pairs, and 96% of that run in a profile
(`node --cpu-prof`). Sorting first would leave neighbours to compare, at the price of a proof about sorting. With the 33 ranges of a puzzle input it doesn't matter.

One could go further: the doubles of all halves with k digits are an arithmetic series, (10ᵏ + 1) times the sum of the
halves, so a range needs only a few multiplications. With 734 halves there is nothing to gain.

[`results.md`](results.md) has every case three ways: all agree. The sweep finds no wrong answer and no refusal. The input has
no invalid ID at an end of a range, so the sweep puts them there on purpose: 1,269 of them in 300 lists.

## What is *not* proven

- **The specification**: `Invalid`, `Adds`, `Total` and `render` say what the puzzle says. They are short, pinned on
  the puzzle's sentences, and `oneTotal` proves that they allow one number only.
- **That there is always an answer.** The proofs say that the number is right, not that the program finds one. If a hint were
  wrong for some range, the program would refuse it. The sweep has found no such range.
- **That counting each ID once gives the same sum.** `Total` adds range by range. `Disjoint` says that no ID is in two of the ranges, but
  a sum over the set of all the IDs isn't defined, so there is no theorem that the two sums are equal.
- **That the printer is unambiguous**: no two lists of ranges print as the same text. That needs facts about `strcat` and
  `showInt` on unknown strings, which the release doesn't have.
- **Getting to the pieces**: reading the file, joining its lines, and splitting at the commas (`pieces`).
- **Enough stack and time**: the recursions over the digits of an ID aren't loops. 40 digits are tested.
- **The compiler** and node.

# Part 2: any number of copies

**Puzzle.** Now an ID is invalid if it is some sequence of digits repeated *at least* twice: 111, 12341234,
1212121212. The example gives **4174379265**. Our input gives **36862281418**: 802 invalid IDs, the old 734 and
68 new ones.

New ideas:

- **The rule as a parameter.** Everything that isn't about halves takes the property as an argument and is imported.
- **A "for all" over the number of copies** that a list of a few tracks settles, with an end that speaks for all the rest.
- **A k-way merge**, where an ID on several tracks is counted once and nobody has to check that.

The code is [`part2.fab`](part2.fab), checked with the same fable.

## 10. What breaks

Part 1 relied on one fact: the invalid IDs come in the order of their halves. Now there are sequences repeated twice, three times, and so on. For
each number of copies the fact is still true. Together they take turns:

```
2 copies:  … 88  99                1010  1111  1212 …
3 copies:            111 … 888 999
4 copies:                                1111 …
```

And they meet. 1111 is 11 twice and 1 four times. In our input 20 of the 802 IDs have more than one reading, and
adding up track by track would count those more than once. 222222 is on three tracks.

The specification of a range needs no change but the property. Part 1's `SumOf`, `Total` and `Answer` got the parameter
`bad` for this, and so did the theorems about them (`oneSum`, `oneTotal`, `printed`). The program that adds up one range is an argument as well. So part 2 is a
new property, a new `sumRange`, and one line in `main`:

```fable
  print(report(IsRepeated, sumRange, pieces(switch read { Some(t) => t; None => ""; })));
```

The types keep the two together. With `IsTwice` in that line:

```
type error: cannot unify (r : Range) -> Option<RangeSum(IsRepeated, r)> with (r : Range) -> Option<RangeSum(IsTwice, r)>
```

`bad` is `erased` in the functions that run, so the JavaScript doesn't know that there is a rule.

## 11. The new rule

```fable
function copies(k : Nat, ds : List<Digit>) -> List<Digit> = concat(replicate(k, ds))
prop Repeats[n : Nat] { Times<part : ProductId, more : Nat>() -> Repeats[numeral(copies(S(S(more)), digits(part)))] }
function IsRepeated(n : Nat) -> Prop = Repeats[n]
```

`concat` and `replicate` are the standard library's. They are structural, so the checker can evaluate them. "At least twice" isn't a
test. There are `S(S(more))` copies, and fewer can't be written.

The puzzle says that there are *still* invalid IDs, so the old ones should stay invalid. That is a lemma:

```fable
erased function stillInvalid(n : Nat, h : IsTwice(n)) -> IsRepeated(n) = switch h { Twice<part> => twoCopies(part); }
```

How often is an ID counted that has several readings? Nothing has to be done about it. `Adds` goes past each ID once, with one `Add`, whatever the proof
in it says. This is where a specification that walks over the IDs pays off: "the sum over all sequences and all
numbers of copies" would have been just as short, and wrong.

## 12. One track for each number of copies

Merging k sorted lists is a standard technique: keep the next element of each, take the smallest, and move that list on. (With many lists one
keeps the next elements in a heap. Here there are at most as many as an ID has digits, so looking at all of them is fine.)

```fable
data Tracks(at : Nat)[k : Nat] {
  Beyond<k : Nat>(value : Bin, erased is : Id<Nat>[toNat(value), numeral(copies(k, Cons(D1, Nil)))]) -> Tracks(at)[k]
  | Track<k : Nat>(part : ProductId, value : Bin, erased done : List<Digit>,
      erased next : Id<Nat>[number(part), S(numeral(done))],
      erased past : Id<Bool>[natLeq(S(numeral(copies(k, done))), at), true],
      erased is : Id<Nat>[toNat(value), numeral(copies(k, digits(part)))],
      rest : Tracks(at)[S(k)]) -> Tracks(at)[k]
}
```

`Tracks(at)[k]` is a list of tracks, for k copies, k + 1, and so on. The index makes it impossible to leave one out: what comes after
the track for k copies is a `Tracks(at)[S(k)]`. Each track is what part 1's search had. `part` is the next sequence, `value` the ID it makes, and the
erased fields say that the sequence before makes an ID before `at`. In the JavaScript a track is `{ part, value, rest }`.

**And the numbers of copies without a track?** There are infinitely many. `Beyond` ends the list at some k and holds one number, 1 repeated k times: 11111
after the tracks for 2, 3 and 4. Any sequence repeated k times *or more* is at least that. So a single comparison with this number settles all of them.

Before the program moves from `at` to m, it runs this test:

```fable
function noneBefore(erased at : Nat, m : Bin, erased k : Nat, ts : Tracks(at)[k]) -> Bool = switch ts {
  Beyond<c>(v, is) => binLeq(m, v);
  Track<c>(part, v, done, next, past, is, rest) => binLeq(m, v) ? noneBefore(at, m, S(c), rest) : false;
}
```

It looks at a handful of numbers. What it proves is about every sequence, every number of copies and every ID up to m:

```fable
erased function noneInvalid(at : Nat, m : Bin, ts : Tracks(at)[S(S(Z))], t : IsTrue(noneBefore(at, m, S(S(Z)), ts)), i : Nat, h : IsRepeated(i))
    -> (above : Id<Bool>[natLeq(at, i), true]) -> (below : Id<Bool>[natLeq(S(i), toNat(m)), true]) -> Absurd = switch h {
```

The proof (`noRepeat`) goes down the tracks and the number of copies together:

- If the number of copies is the track's, it is part 1's argument (`quiet`): x is at most the sequence before, or at least the next one.
- If it is larger, go on with the next track.
- At `Beyond`, x repeated j more than k times is at least 1 repeated k times (`onesLeast`).

"j more than k" is `shift(j, k)` (2026 Day 9, [`lib/nat.fab`](../../lib/nat.fab)), not `natAdd(j, k)`: one more than `j` from k, and `j` from k + 1, are the same term by computation, so
going down one track needs no lemma about sums.

Two facts about repeated sequences are behind it. They are general, and now in [`lib/decimal.fab`](../../lib/decimal.fab):

- `repeatMono`: a larger sequence with no fewer digits makes a larger number when it is written k times. Part 1 had this for two
  copies only (`doubleMono`). The proof is an induction on k, with the powers of ten going along (`tensAppend`, `repeatTens`).
- `repeatMore`: more copies make a number at least as large.

## 13. One step

```fable
function smallest(erased at : Nat, erased c : Nat, ts : Tracks(at)[S(S(c))]) -> Found = switch ts {
  Beyond<k>(v, is) => MkFound(v, isBad(c, v, MkId(D1, Nil, trivial), is));
  Track<k>(part, v, done, next, past, is, rest) => lesser(MkFound(v, isBad(c, v, part, is)), smallest(at, S(c), rest));
}
```

`smallest` gives an ID with the proof that it is invalid. That it is the *smallest* isn't proven. It is a hint, and `noneBefore` is the test: if every
track is at or after g, then g is the smallest. Checking that is easier than proving something about a search, and the test is needed anyway.

```fable
function inRange(at : Bin, g : Bin, hi : Bin, ts : Tracks(toNat(at))[S(S(Z))]) -> Bool = both(binLeq(g, hi), both(binLeq(at, g), noneBefore(toNat(at), g, S(S(Z)), ts)))
```

Then g is added, `at` is g + 1, and *every* track that stands at g moves on (`advance`). If one were forgotten, its ID would be before `at`, and at the next
step `binLeq(at, g)` would fail.

The end is the same test with m = hi + 1. Part 1 had two lemmas for the step and the end. Here one is enough (`passTo`).

The hints are where each track starts (`lastPart`: of 123456 for three copies the first two digits, one less if 121212 is too large, and 99…9 if
the number of digits isn't a multiple of 3), how many tracks there are (one for each number of copies up to the digits of the last ID), and how many steps are enough.

The cost is O(d) comparisons for each invalid ID, where d is the number of digits.

## 14. What the checker pays for reading twice

The pins for part 2 run the merge in the checker, and that can be slow. `search` first passed its state on as it was, and `turn` and what it calls read it
through `st.at`, `st.tracks` and `g.value`, several times each. The checker behaves as if it didn't share the value of an argument (2026 Day 8), so each reading computes it
again, and the state of one step is computed from the one before. Now `turn` takes both apart first, and the parts are passed on:

```fable
function turn(r : Range, hi : Bin, erased hiIs : Id<Nat>[toNat(hi), number(r.to)], st : Search(r), next : Found) -> Turn(r) = switch st {
  MkSearch(at, sum, ts, adds, inside) => switch next {
    MkFound(g, bad) => binLeq(g, hi) ? addNext(r, hi, hiIs, at, sum, ts, adds, g, bad) : finish(r, hi, hiIs, at, sum, ts, adds, inside);
  };
}
```

With the pin for 998-1012 alone, `fable check` went from 24.7 s to 12.3 s, and 8.3 s of that are the file without pins. We expected the same of `lesser` (`binLeq(a.value, b.value) ? a : b` reads both
arguments twice) and rewrote it as well. With and without, the times were the same within the noise, so it is back to the short form. Measure before
you make code longer.

One pin isn't there: from the text to the printed answer. It ran out of memory (4 GB) either way, and we don't know why. It would have repeated something proven: `printed` (section 6) holds
for every rule.

```fable
const takeTurns : Id<String>[sumText(MkRange(id2(D9, D5, trivial), id3(D1, D1, D5, trivial))), "210"] = Refl;
const addedOnce : Id<String>[sumText(MkRange(MkId(D1, Cons(D1, Cons(D1, Cons(D0, Nil))), trivial), MkId(D1, Cons(D1, Cons(D1, Cons(D2, Nil))), trivial))), "1111"] = Refl;
erased function sevenIsValid(h : IsRepeated(intToNat(7))) -> Absurd = noneInvalid(Z, eleven, Beyond(eleven, Refl), trivial, intToNat(7), h)(Refl)(Refl)
```

`takeTurns` is the puzzle's 95-115, with 99 and then 111. `addedOnce` is 1110-1112. `sevenIsValid` says what the rule leaves out: a sequence
written once is no reason. It needs no track at all, only the end, at 11.

## 15. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Result | Caught by |
|---|---|---|
| the tracks start with three copies | `cannot unify Tracks(toNat(lo))[S(S(S(Z)))] with Tracks(toNat(lo))[S(S(Z))]` | the checker |
| a track skips a sequence | `cannot unify Id<Nat>[…, S(number(nextId(part).id))] with Id<Nat>[…, S(numeral(digits(part)))]` | the checker |
| `noneBefore` doesn't test a track, or tests only the first | `cannot unify IsTrue(noneBefore(at, m, k, Track(…))) with IsTrue(both(binLeq(m, v), noneBefore(…)))` | the checker |
| `noneBefore` doesn't test the end | `cannot unify IsTrue(noneBefore(at, m, k, Beyond(…))) with IsTrue(binLeq(m, v))` | the checker |
| `inRange` without any one of its three tests | `cannot unify IsTrue(inRange(at, g, hi, ts)) with …` | the checker |
| `finish` without its test | `cannot unify IsTrue(true) … with IsTrue(noneBefore(toNat(at), inc(hi), S(S(Z)), ts))` | the checker |
| an ID is added twice | `cannot unify Adds(…)[…, sum+binInt(g)] with Adds(…)[…, sum+binInt(g)+binInt(g)]` | the checker |
| the rule allows one copy | `cannot unify Repeats[numeral(copies(S(c), digits(part)))] with Repeats[numeral(copies(S(S(c)), digits(part)))]` | the checker |
| a track that stands at g doesn't move on | `"refused"` for `"33"` at `bothEnds` | the certificate, seen in a pin |
| `smallest` takes the first track, or the largest ID | `"refused"` for `"210"` at `takeTurns`, for `"33"` at `bothEnds` | the certificate, seen in a pin |
| one track too few, one step too few, or a start at the first ID instead of before it | `"refused"` for `"33"` at `bothEnds` | the certificate, seen in a pin |

## 16. Running it

```
fable run 2025/day02/part2.fab 2025/day02/example      # 4174379265
fable run 2025/day02/part2.fab 2025/day02/input        # 36862281418
scripts/run.sh 2025 2 2                                # both JavaScript builds, timed
python3 2025/day02/reference/part2.py 2025/day02/example --trace   # range by range, like the puzzle
python3 2025/day02/reference/sweep2.py                 # 300 random lists of ranges, IDs up to 40 digits
```

Times with the plain build in node, start-up included (Python's literal walk over our input takes 2 s):

| Input | invalid IDs | time |
|---|---|---|
| ours | 802 | 0.05 s |
| `1-100000000` | about 10⁴ | 0.14 s |
| `1-10000000000` | about 10⁵ | 1.4 s |
| `1-1000000000000` | about 10⁶ | 17 s |

Part 1 takes 0.6 s and 7.5 s for the last two. There are hardly more IDs to find, but each step now goes through up to a dozen tracks.

[`results.md`](results.md) has every case three ways: all agree. The sweep finds no wrong answer and no refusal. Of its 96,671 invalid IDs
1,895 have several readings, and 1,334 are at an end of a range.

## What is *not* proven, part 2

Part 1's list holds here too, with these changes:

- **The specification** is now `Repeats` in place of `Invalid`.
- **That there is always an answer** rests on more hints: the number of tracks, where each starts, the smallest, and the number of steps. If one were wrong, the program would
  refuse. The sweep has found no such range.
