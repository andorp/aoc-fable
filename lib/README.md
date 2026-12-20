# `lib/`: the library the release is missing

This folder is shared by every year; "Day N" without a year means 2026. The days are checked with the
released fable 0.48.0. Its standard library lacks pieces that the
FableScript development library has: the `IsTrue` lemmas in `fable:prop`, `fable:natprops`, the
`Nat`-counted list functions, a sort a type may call. It also lacks the pieces our own proofs kept
needing (`nth` over `Nat`, the list and arithmetic lemmas). Days 7–9 each wrote their own copies.
This folder holds one copy of each, checked with the release, and the days import from it:

```js
// in YYYY/dayXX/partN.fab
import { both, andL, andR, idIsTrue } from "../../lib/prop.fab"
import { nth, takeNat, dropNat, nthDrop } from "../../lib/list.fab"
```

**No compiler flag needed.** The compiler has no library path (no `--lib`, no `fable.json`
import map: HANDBOOK §13, "Bare package specifiers and the `fable.json` import map are not
implemented"). A relative import is enough. It resolves against the importing file, works the
same in `fable check`/`run`/`build`/`build --opt`, and gives one module however it is reached, so
`2026/day08/part1.fab` and `2026/day08/part2.fab` importing `../../lib/list.fab` share one `nth`. A name that
both `lib/list.fab` and `fable:list` define (`sortBy`, `mergeBy`) is two functions in the bundle,
kept apart by the module's path.

## What is here

| module | contents | from |
|---|---|---|
| [`prop.fab`](prop.fab) | `both`, `either`, `implies`, `not`; `andL`, `andR`, `andI`, `orFalse`, `orElim`, `andFalseBy`, `bothWays`, `contraT`, `byCases`, `isTrueId`, `idIsTrue`; `andLI`, `andRI`, `idIsTrueI` (the same with the propositions as implicits, Day 10 part 2); `refute` (a test that is `false` doesn't hold, Day 12); `Or` (`InL`, `InR`: one of two propositions, with its proof) with `orCase` (go on from either one; 2025 Day 4 part 2); `And` (`MkAnd`, `andOf`: both of two propositions) with `andFst`, `andSnd`, `decideBy` (a proposition goes with a test or with its negation, as an `Or`), `notBoth` (a test and its negation can't both hold; 2025 Day 11 part 2); `Certified`, `certify`; `eqB` (Boolean equality) with `boolSame`, `eqRefl`, `eqSymm`, `eqTrans`; for `a ? true : b`, the "or" that stops at the first true test (2025 Day 5): `firstTrue`, `laterTrue`, `neither`, with three tests `fstOf`, `sndOf`, `thdOf`, `noneOf`; `bothFalseL`, `bothFalseR` (`both` is false if a part is), `falseBy` (b implies c and c is false: b is false); `trueBy` (the other way round: c false makes b false, and b holds, so c does), `oneOf2`, `oneOf3` (which test of `a ? true : …` holds, as an `Or`), `pickTrue`, `pickFalse` (what `s ? x : y` is when s is known; 2025 Day 5 part 2); `xor` (exclusive or, `a ? not(b) : b`) with `xorSelf`, `xorFalse`, `xorSym`, `xorSwap`, `xorCancel`, `xorSame` (a ⊕ b false: a = b), `sameBy`, `xorCong`, `eitherFalseL`, `eitherFalseR` (2025 Day 9 part 2); `Decided(b)` (`Passes`/`Fails`: b decided, with the equation either way, erased) `bothCong` (rewriting both sides of an "and") and `bothSwap` ((a ∧ b) ∧ (c ∧ d) = (a ∧ c) ∧ (b ∧ d)) (2024 Day 2); `decideBool` (any `Bool` as a `Decided`, to split a test inside a loop without a helper), `decidedOr` (two decisions joined by `either`, with `orYes`, `orLater`), `decidedIff` (a decision carried along two implications, with `passIff`, `failIff`), and for `either`: `eitherMono`, `eitherBoth`, `eitherCase` (each side implies c), `eitherSkip`, `eitherDrop` (a side known false is dropped), `bothEither` ((u ∨ d) ∧ g gives (u ∧ g) ∨ (d ∧ g)) (2024 Day 2 part 2) | development `fable:prop`, **adapted**: stated over `both`/`either` instead of `&&`/`\|\|`, and `MkCertified(p, x, ok)` with its data parameter written out. `orL`, `orR`, `mp`, the four `Bool` functions and `eqB` with its lemmas written here (Days 7–9) |
| [`id.fab`](id.fab) | `transport` (into `Prop`), `transportT` (into `Type`) | written here (Days 7–9) |
| [`nat.fab`](nat.fab) | `natEq`, `minN`, `maxN`, `succIf`, `predN`, `dbl`, `tri`, `natToIntAcc`, `shift`, `below` (a test of every number below n), `half`, `apart` (how far apart two numbers are, \|a − b\|, one recursion on both), `odd` (2025 Day 10 part 2), `thrice` and `third` (3n and ⌊n/3⌋, three steps at a time; 2025 Day 12) | `natEq` is the development `fable:nat`'s name and meaning, written structurally; the rest from Days 8–10 (`apart` 2025 Day 9, `thrice`/`third` 2025 Day 12) |
| [`natprops.fab`](natprops.fab) | N1–N4: order (`natLtIrr`, `natLtTrans`, `natLeqTrans`, `natLeqAntisym`, `ltOfLeNe`, …), decisions (`natEqId`, `natTrichotomy`), the derived `eq`/`cmp` (`eqNatSound`, `cmpNatTrans`, …), `natSound`. N5: `predEq`, `plusZero`, `plusSucc`, `plusSwap`, `plusAssoc`, `plusCancel`, `mulSucc`, `subAdd`. N6: `plusTwo`, `dblAdd`, `dblPlus`, `dblInj`, `mulDbl`, `minAdd`, `triDbl`. N7: `shiftS`, `shiftZ`. N8: `leqSucc`, `leqPlusSelf`, `leqPlusL`, `leqPlusR`, `plusMono`, `leqOfEq` (the order with addition). N9: `maxL`, `maxR`, `maxLub`, `maxMono`, `dblMono`, `succIfMono`, `succIfLeq`, `maxSuccIf` (the maximum, doubling and `succIf` with the order). N10: `natEqRefl`, `natEqOf`, `natEqAdd`, `natEqPast`, `natEqPastR` (`natEq` against sums), `ltSucc`, `ltStep`, `ltPlusL`, `ltWiden`, `LtOr`/`ltOr` and `LtCase`/`ltCase` (below m + 1: below m, or m), `belowAt` (what `below` gives), `plusMul`, `mulAssoc`. N11: `plusInt` (`natToInt` of a sum). N12: `plusComm`, `mulOne`, `leqPlusFst`, `mulMonoL`, `mulMonoR`, `mulMono` (a product keeps the order in each factor, and in both), `subBack` ((m - n) + n = m for n <= m), `leqLtAbsurd`, `leqFalse`, `falseTrue` (a comparison and its opposite). N13: `ltNotLeq` (b < a, so `natLeq(a, b)` is `false`), `leqAdd` (the same number added on the left changes nothing). N14, for proofs that something is the largest: `upTo` (a ≤ b ≤ c), `leqSelf`, `otherWay` (if not a ≤ b, then b ≤ a), `leqNotLt` (both a ≤ b and b < a: `Absurd`). N15: `natToIntAccIs` (the loop `natToIntAcc` is `natToInt`). N16: `apartSym`, `apartPlus` (a and a + d are d apart), `apartBelow`, `apartWithin` and `apartInside` (two numbers between two others are no further apart than they are), `apartSymL`, `apartSymR`. N17: `halfLeq` (2a ≤ 2b + 1 gives a ≤ b), `halfLt` (2a + 1 ≤ 2b gives a < b). N18: `natIsZeroSound` (`fable:nat`'s `natIsZero` is sound). N19: `lowHalf` (k is its parity plus twice its half), `oddDouble`, `oddPlusDouble` (adding 2y keeps the parity), `subPlus` ((a + c) − a = c), `halfDouble`, `plusSwap4`, `halfFuel` (s + 2t ≤ f + 1 gives t ≤ f: a measure for halving). N20, boxes of side three: `plusCancelL` (s + a = s + b gives a = b), `thirdPlus` (⌊(3a + d)/3⌋ = a for d < 3), `thriceLt`, `thriceMono`, `thriceBelow` (3a + d < w when a < n, d < 3 and 3n ≤ w); N21: `eqAbove`, `eqBelow` (a number strictly above another isn't equal to it, either way round), `natEqSym` | N1–N4 development `fable:natprops`, **as is** (except `natSound`, proved by its own induction); N5 from Days 7–8; N6 from Day 8 part 2; N7 from Day 9; N8 and N9 from Day 10; N10 from Day 12; N11 from 2025 Day 1 part 2; N12 from 2025 Day 2; N13 and N14 from 2025 Day 3; N15 (`natToIntAccIs`) from 2025 Day 8; N16 (`apart`) from 2025 Day 9; N17 from its part 2; N18 from 2025 Day 10; N19 from its part 2; N20 from 2025 Day 12, N21 from 2024 Day 1 part 2 |
| [`list.fab`](list.fab) | `nth`, `headOf`, `tailOf`, `allSome` (a list of options, if none is missing), `takeNat`, `dropNat`; `nthAppL`, `nthAppR`, `revOntoAt`, `nthRevOnto`, `nthTake`, `nthDrop`; `lenAppend`, `lenRevOnto`, `lenTake`, `lenDrop`, `filled`; `dropNth`, `dropStep`; `allOk`, `pairsOk`, `zipOk` (tests over a list, `None` past the end) with `allAt`, `pairsAt`, `zipAt` (what they give at every position), `nthNext`, `nthBeyond`; `reverseOntoTwice`, `appendNil`, `reverseReverse`; `sort`, `sortBy`, `mergeBy` (and its helpers `pushRuns`, `carryRun`, `mergeRuns`, exported for `sorted.fab`'s proofs); `setNth`, `sumNat`, `sumCong` (functions equal at every element sum alike; 2024 Day 1 part 2), `sumSet` (replacing one element by one whose value is at most one lower lowers the sum by at most one); `tally` (how many elements pass a test; plain recursion, for short lists) with `tallyLeq` (two readings of one list, when passing one test implies passing the other), `tallyMap` (a test of the images is a test of the elements; 2024 Day 1); `appendAssoc`, `foldlAppend` (a left fold over xs ++ ys is the fold over ys started where the fold over xs ended); `foldlPush` (a left fold that pushes onto a stack is `reverseOnto` of the `map`: a pass from the left that reads from the right), `mapCong` (functions equal at every element map alike); `lenMap` (`map` keeps the length), `nthPast` (past the end there is nothing, at `shift(lengthNat(xs), r)` for every r: the start of an induction on what is left of a list); `numberFrom` (each element with its position, from k), `tagOpt`, `numberAt` (the element at i of `numberFrom(k, xs)` is the one at i of xs, numbered `shift(i, k)`); L11: `removals` (every list with one element left out, in the order of the element) with `removalsLength`, and `revOntoAppend` (`reverseOnto(seen, ys)` is `reverse(seen) ++ ys`) | `takeNat`, `dropNat`, the reversal lemmas and the structural bottom-up merge sort from the development `fable:list`, **as is**; the rest from Days 8, 9 and 10, `tally` from 2025 Day 4 part 2, `appendAssoc` and `foldlAppend` 2025 Day 6, `foldlPush` and `mapCong` its part 2, `lenMap` and `nthPast` 2025 Day 7 part 2, `numberFrom` and `numberAt` 2025 Day 8 part 2, `tallyCong` 2024 Day 2, L11 its part 2 |
| [`vec.fab`](vec.fab) | `fromListExact` (+ `fromListExactToList`), `last`, `init`, `snoc`, `insertBy`, `pushOut`, `take`, `drop`; columns and rows: `rowsAcross(h, cols)` (a list of columns of height h read across, as h rows: a transpose that can't lose an element), `rowsAcrossFast` (the same as a loop) with `rowsAcrossFastIs`, `rowsOnto`, `rowsOntoIs`; `stepAll` (one step in every row), `foldRows` (each row folded from its own start), `foldAcross` (folding the columns with one step in every row is folding each row), `foldNone`, `foldCons`, `vconsCong`; `vecAll` (every element passes a test, written with the ternary: `fable:vec`'s `all` uses `&&`) + `vecAllAt` (the element at any `Fin` index passes) | development `fable:vec`, **as is**; columns and rows written here (2025 Day 6), `vecAll` 2025 Day 10 |
| [`boolprops.fab`](boolprops.fab) | 40 laws of `Bool` over `&&`/`\|\|`/`!`/`?:`: negation, commutativity, associativity, units, distributivity, absorption, De Morgan, the conditional, the derived `eq`/`cmp` (`eqBoolSound`, `cmpBoolTrans`, …) | development `fable:boolprops` sections B1–B6, **as is** |
| [`numberprops.fab`](numberprops.fab) | refutations of the laws `Number` breaks (`addNotAssoc`, `eqNotRefl`, `subSelfNotZero`, …) | development `fable:numberprops`, **as is** |
| [`option.fab`](option.fab) | `Done` (the unit type, the promise of a missing result), `Settles`, `orElse`; `someInj` (`Some(x)` = `Some(y)` gives x = y), `noneSome` (`None` is not `Some(y)`) | written here (Days 7–9; the last two Days 10 and 12) |
| [`bits.fab`](bits.fab) | `Bits` (`BE`, `B0`, `B1`): binary naturals, canonical, meaning `toInt : Bits -> Int`; `bitsEq` + `bitsSound`; `succ`, `add` (with carry), `pred`, `sub` (with borrow), `half`, each proven exact (`addExact`, `subExact`, `predExact`, `halfExact`, …, promises `SubOk`, `HalfOk`, `Means`); `bitsOfFuel`, `bitsOf` (checked by reading back); `bitsCmp` (an order on spellings, not numeric) | written here (Day 7) |
| [`bin.fab`](bin.fab) | `Bin` (`BZ`, `B0`, `B1`): binary naturals, zero may be `B0(BZ)`, meaning `toNat : Bin -> Nat`; `inc`, `add`, `mul` proven sound (`incSound`, `addSound`, `mulSound`); `binEq` (equality of values) + `binSound`; `lenBin` + `lenBinSound`; `binOfFuel` (unchecked, for hints); `isZero` + `zeroSound`; `binLeq` (the order, one pass from the low bit with a borrow flag, `binLeBy`) + `binLeqSound` (`binLeBySound`: `natLeq(succIf(g, toNat(a)), toNat(b))`); `binLt` (strictly less, the same pass) + `binLtSound`; `sumIs(c, a, b)` (c = a + b, tested in one pass with no number built) + `sumIsSound`; `binInt` (to print it) + `binIntOk` (it is `natToInt(toNat(b))`); `binComplete` (equal values are `binEq`, with `dblZero`, `zeroOf`, `evenOdd2`), `binEqSym`, `binEqTrans`; `natBin` (a `Nat` in binary, a loop of `inc`s) + `natBinSound`; `sub` (with a borrow, `subBy`) and `apartBin` (\|a − b\|, the smaller from the larger), not proven, and `apartIs(a, b, d)` (d is how far apart a and b are, by `sumIs` one way or the other) + `apartIsSound`; the order is complete too: `binLeByComplete`, and `binLeqIs`, `binLtIs`, `binEqIs` (the binary tests *equal* `natLeq`, `natLt`, `natEq` of the meanings), `natLeqZero` | written here (Day 8 part 2; the order Day 10 part 2; `sumIs`, `binInt` Day 12; `binLt` 2025 Day 4 part 2; `binComplete`, `natBin` 2025 Day 8; `apartBin`, `apartIs` 2025 Day 9; completeness its part 2) |
| [`decimal.fab`](decimal.fab) | `Digit` (`D0`…`D9`, `has <Finite>`), `numeral` (Horner's rule in `Nat`, the specification of a numeral), `binNum` + `binFromSound` (the binary reading is the numeral), `numeralOf` (parse digits), `digitsText` (print them), `digitsInt` (their value as an `Int`) + `digitsIntIs` (it is the numeral); `write` (Horner's step: a digit written after a number) with `writeInt`, `timesTenInt`, `digitIntIs` (the step in `Int`); `nextDigit`, `prevDigit` (one step around the circle of ten); `tens` (10 to the number of digits), `numAppend`, `numSplit` (digits written after digits), `numBelow`, `leadBig` (with `notZero`: no leading zero), `tensMono`, `tensOfLeq` (how large a numeral is, and that the smaller of two has no more digits); `nextNumeral` + `nextNumeralIs` (the numeral one larger, with a carry), `leads` + `nextLeads` (it has no leading zero either); `tensAppend`, `appendIs`, `repeatTens`, `repeatMono`, `repeatMore` (a sequence of digits written k times: the order of such numbers); `digitLt` + `digitLtIs`, `digitsLeq` + `digitsLeqIs` (two numerals with equally many digits compared digit by digit, proven equal to `natLeq` of their numbers), `frontSame` (the same digit in front of both keeps the order), `tensSame`; `Num` (`MkNum`: a numeral with its first digit, its value in binary and the proof that it is the numeral's, read once) with `numDigits`, `numValue`, `numOfDigits`, `numText`, `numGuess`, `numBinIs` | written here (Day 8 part 2; `digitsText`, `nextDigit`, `prevDigit` 2025 Day 1; `write` and the `Int` laws its part 2; the size of a numeral and `nextNumeral` 2025 Day 2, the repeated sequences its part 2; `digitsLeq` 2025 Day 3; `Num` 2025 Day 5, moved here 2025 Day 9) |
| [`iter.fab`](iter.fab) | `iter(n, f, x)`: f applied n times to x, for types, and `iterLoop`, the same as a loop, to run (`iterLoopIs`: they are equal); the laws, for any step on any type: `iterFirst`, `iterAdd` (a + b steps), `iterMul` (k rounds of p steps), `iterSame` (steps that agree everywhere), `iterStill` (a step that changes nothing), `iterRounds` (if p steps are always one big step g, k p + r steps are r steps and then k big ones), `iterPeriod` (its case where p steps lead back, so only r steps are left: cycle detection's arithmetic, without a division) | written here (2025 Day 1; `iterRounds` part 2) |
| [`rangesum.fab`](rangesum.fab) | `Adds(bad, from)[n, s]` (`Start`, `Ignore`, `Add`): s is the sum of the numbers from `from` up to n that have the property `bad : (Nat) -> Prop`, as a relation that is never run; `oneSum` (it allows one sum only, for any property), `addsUp`; `NoneIn` + `skipTo` (no number from n up to m has the property: the sum carries over), `skip` | written here (2025 Day 2; for any property since its part 2) |
| [`howmany.fab`](howmany.fab) | `HowMany<A>(P, n)`: exactly n things have the property `P : (A) -> Prop`, as a list of them (`once`, `only`, `every`, `size`) that a program never builds; `oneHowMany` (the property allows one number only); `fits` (a list without repetition whose elements are all in ys is no longer than ys: the pigeonhole principle, with no equality test), `without` (a list with one element taken out); `sameHowMany` (properties that imply each other hold of equally many things); `distinctAppend` (two lists without repetition and with no common element give one), `dconsOf` (`DCons` as a lemma; 2025 Day 5 part 2); counting by construction (M3, 2025 Day 7 part 2): `singleHowMany` (exactly one thing, as membership in `[x0]`), `mapHowMany` (a one-to-one map, with `Preimage` for "every Q comes from a P" and `distinctMap`), `addHowMany` (two properties that never hold together, and a third that is one or the other: the counts add), `notInNil`; split by a test (M5, 2025 Day 11 part 2): `Kept(P, t)` (the things with P that pass the `Bool` test t), `keptHowMany` (the filtered list counts them), `splitHowMany` (of n things with P, m pass t: n − m fail it, the step of inclusion-exclusion), `keptSame`, `keptSwap` + `swapAnd` (the same test on equivalent properties, two tests in either order), `distinctFilter` (a filter keeps a list without repetition) | written here (2025 Day 4) |
| [`removal.fab`](removal.fab) | removing things one at a time by a rule `can : (List<A>, A) -> Prop` (what can go when the things in a list are gone): `Legal` (each could go when its turn came), `Stuck` (nothing more can), `Removed(can, n)` (n things, then stuck: the specification); for a rule with `Once` (nothing goes twice) and `Grows` (more gone never forbids a removal): `allGone`, `mostRemoved` (no way removes more than a stuck one), `oneRemoved` (every way to the end removes the same number), `legalAll` (things that can all go now can go one by one); `Rounds`, `Ready`, `rounds` (a schedule that is right in each round can be carried out) | written here (2025 Day 4 part 2) |
| [`reach.fab`](reach.fab) | the least set closed under rules: `Reach<A>(start, step)[x]` (`Begin`, `Next`), x can be reached from a start `start : (A) -> Prop` by steps `step : (A, A) -> Prop`, as an inductive relation that is never run; `reachIn` (marks that hold at every start and that every step keeps hold at every place that can be reached: nothing missing); `Before` (`MkBefore`: a marked y one step before x, of lower rank) and `reachAll` (marks where each is a start or has a `Before`, for some rank `(A) -> Nat`, can all be reached: nothing made up), with `reachBelow`, an induction on a bound of the rank | written here (2025 Day 7) |
| [`pairs.fab`](pairs.fab) | positions and pairs of positions of a list that pass a test, counted and tested: `passesOpt`, `atPasses`, `passing` (position i holds an element that passes f, as a `Prop`); `tallyIs` (lib/list.fab's `tally` is a `HowMany` of those positions), `tallyAcc` + `tallyAccIs` (the same count as a loop); `pairOpt`, `pairAt`, `pairsOf` (a pair (i, j) with i < j whose elements pass f together); `countPairs` + `countPairsIs` (a `HowMany` of those pairs), `countPairsAcc` + `countPairsAccIs` (a loop); `okOpt`, `pairOk`, `allWith`, `allPairs` (every element, every pair passes, as loops) with `allWithAt`, `allPairsAt` (what they give at a position, at a pair); `noneHowMany` (nothing has the property: none), `howManyIs` (the count written another way); P6: `pairOptMono`, `pairIfMono`, `pairAtMono` (a pair that passes a test passes every weaker one). P7, tests by element instead of position: `allWithElem` (what `allWith` gives at a member), `allPairsSub` (what `allPairs` gives at two elements in order), `crossAll` + `crossAt` (every x of one list with every y of another), `anyWith` + `Found` + `anyFound` (some element passes: which one, where, and its proof). P8, every pair with a hint of its own: `hintedWith`, `hintedPairs` (a list of hints per element, for the elements after it; loops), `Hinted` (`MkHinted(h, ok)`: some hint passes), `hintedOf`, `hintedHere`, `hintedWithElem`, `hintedSub` (what `hintedPairs` gives at two elements in order). P9, a union over a list: `distinctOf` (a test that no two elements are the same, for any reflexive equality, gives `Distinct`), `AnyOf`/`AnyOfs` (x has the property of some key of a list), `sumOf`, `unionHowMany` (distinct keys, parts that don't overlap: the union has the sum of the counts; the overlap is excluded in Leibniz's form, so that it can be proven from a `prop`) ; `Tallied<A>(f, xs)` and `tallyDecided` (a count of the answers of a test that decides f with its evidence, `Decided`: as a loop, proven `tally(f, xs)`; 2024 Day 2). P10: `anyMapOut`, `anyMapIn` (`anyWith` through a `map`), `anyImp` (through an implication), `anyEitherOut` (some x passes p or q: some x passes p, or some x passes q), `removedFirst`, `removedSecond` (a list with one element left out is among the `removals`), `removalsMapOut`, `removalsMapIn` (the removals of a mapped list are the mapped removals) | written here (2025 Day 8; P6 its part 2; P7 2025 Day 9; P8 its part 2; P9 2025 Day 11; P10 2024 Day 2 part 2) |
| [`largest.fab`](largest.fab) | `Largest(P, n)` (`MkLargest(can, most)`): n has the property `P : (Nat) -> Prop` and no number that has it is larger, the specification of "the largest"; `oneLargest` (it allows one number only); its mirror `Least(P, n)` (`MkLeast(can, least)`, "the fewest") with `oneLeast` | written here (2025 Day 9; `Least` 2025 Day 10) |
| [`cube.fab`](cube.fab) | `Cube<V>[n]` (`Corner`, `Split(off, on)`): a value at every corner of the n-dimensional cube, a complete binary tree read by a `Vec<Bool>[n]`; `cubeAt` (total: no miss, no routing to trust); `cubeOf` (the table of a function) + `cubeOfAt`; `cubeAll` (every corner passes a test of its coordinates and its value, one walk) + `cubeAllAt` (the test at any corner); `Taken` (`MkTaken(cube, rest)`), `cubeTake` (a table read from a list in corner order, the first coordinate the leading binary digit). C4: `cubeUpdate` (a new value at one corner) + `cubeUpdateAt`, `cubeUpdateKeeps` (a property every update keeps holds after it); `corners(n)` (every corner, in order) + `cornersAll`; `cubeGroup(n, key, xs)` (the elements of a list grouped by a key into the corners, one pass) + `cubeGroupIn` (every element is in the list at its key) | written here (2025 Day 10; C4 its part 2) |
| [`natvec.fab`](natvec.fab) | vectors of naturals and a 0/1 matrix acting on them. V1: `vzero`, `vadd`, `vsub`, `vhalf`, `vodd` (the parities), `vtotal`, `vecEqN` (+ `vecEqNSound`, `vecEqNRefl`), `isZeroV`, `natsOf`, `scale`. V2: `combo(n, cols, xs)` (the columns times xs), `bump` (one more on component j). V3: `vaddAssoc`, `vaddLeftComm`, `vaddSwap4`, `scaleAdd`, `comboAdd`, `comboZero`, `comboBump` (linearity), `totalAdd`, `totalBump`, `totalNone` (a vector with sum zero is zero), `lowHalfV` (x = its parities + 2 · its half), `oddV`, `childV` ((a + 2y − a) / 2 = y). V4: `Subset(n, b, cols)` (`MkSubset(s, a, ok)`: a set of columns with its sum, proven), `subsets` (every set, one addition each) + `subsetsAll` (every set is listed, `SubsetIn`) | written here (2025 Day 10 part 2) |
| [`letters.fab`](letters.fab) | words of lower-case letters with an equality proven to be equality: `Letter` (`La` … `Lz`, `has <Eq>`), `letterText`, `letterEq` (the derived `eq`) + `letterSound` (by computation, 676 cases) + `letterRefl`, `letterOf` (a guess from a character); `Word` (= `List<Letter>`), `wordText`, `wordEq` + `wordSound` + `wordRefl`, `wordApart` (a test that says "different" refutes `Id`; with `prop.fab`'s `notBoth`, which was first written here), `wordsEq` + `wordsSound` (lists of words), `wordCode` (a number per word, base 27, to route a search; trusted for nothing), `wordOf` (a guess from text, for printing back) | written here (2025 Day 11) |
| [`cycle.fab`](cycle.fab) | a list as a closed loop, each element joined to the next and the last to the first: `loopAll`, `loopAny`, `loopXor` (a test of every line, of some line, the parity of a count over the lines; `cycAll`, `cycAny`, `cycXor` carry the first element along); `loopXorPair` (the handshake: if each line's two values differ by its ends' `g`, the two parities over the loop are equal, since every element is the end of two lines), with `cycXorPair`, `pairStep`; congruence (`loopXorCong`, `loopAnyCong`, `loopAllCong`, `cycXorCong`, …, `orCong`, `andCong`); `loopNone`, `loopSome`, `loopAnyBy` (from a rule per line to the whole loop), `falseOf`, `orFalseBy`, `orBy` | written here (2025 Day 9 part 2) |
| [`rectilinear.fab`](rectilinear.fab) | a loop of points joined along rows and columns: `Pt` (`MkPt(x, y)` in `Bin`, `ptX`, `ptY` their meaning), the specification `between`, `inBox`, `crossing`, `onLoop`, `inside` (the even-odd rule), `enclosed`, `Filled(l, p, q)` (every tile of a box on or inside the loop); the theorem `boxFilled` (a rectangle with a column and a row inside it, no line entering it, and the tile next to a corner inside, is filled), from the parity steps `hStep`, `vStep` (via `loopXorPair`) and the walks `rowWalk`, `colWalk`, `insideAll`; the run-time tests in binary, `fillsFat`, `holdsB` (one line holds a thin rectangle), `fillsRect`, `fillsBox` (two corners either way round), proven equal to the specification (`betweenIs`, `inBoxIs`, `insideIs`, `enclosedIs`, `okInIs`, …) and sound (`fillsBoxSound`); `notFilled` (a tile of the box that isn't enclosed refutes `Filled`) | written here (2025 Day 9 part 2) |
| [`linked.fab`](linked.fab) | the equivalence closure of a relation: `Linked<A>(edge)[a, b]` (`Same`, `Edge`, `Back`, `Then`), a and b are joined by a chain of edges crossed either way, as an inductive relation that is never run; `thenOf`, `backOf` (`Then`, `Back` as lemmas); `keepTo`/`keepFrom` (a property every edge keeps both ways is kept by every chain: nothing missing); `Parent` (`MkParent`: a marked parent linked to x, of lower rank) and `linkedRoot` (marks where each is linked to a root r or has a `Parent` are all linked to r: nothing made up), with `rootBelow`, an induction on a bound of the rank; `linkedIn` (two marked things are linked); K4: `edgeOf` (`Edge` as a lemma), `linkedMap` (a chain of one relation's edges is a chain of another's, if every edge is one) | written here (2025 Day 8; K4 its part 2) |
| [`elem.fab`](elem.fab) | `Elem<A>[x, xs]` (`Here`, `There`), `Suffix<A>(xs)[t]` (`Whole`, `Drop`), `widen`, `Listed<A>(xs)` (`MkListed`), `listedAll` (every element with its proof, in one loop); `elemCase` (a membership in `Cons(y, t)`, taken apart), `Distinct<A>[xs]` (`DNil`, `DCons`: no element twice), `Counted<A>[xs, n]` (`CNil`, `CCons`: n elements, as a relation); `Sub<A>[ys, xs]` (`SubNil`, `Keep`, `Leave`: ys is some elements of xs, in their order), `subNone`, `subShorter` (ys is no longer than xs), `subReverse` (with `subRevOnto`: the same holds of both lists reversed); `elemFst`, `elemSnd`, `elemSplit` (membership in `appendList(xs, ys)`, put in and taken apart); `elemMap`, `elemUnmap` with `From` (membership in `map(f, xs)`: put in, and taken back to an element of xs); `subHead`, `subTail` (a sublist taken apart), `PickedOne<A>(xs)`, `Picked<A>(xs)` with `pickOne`, `pickTwo` (one or two elements at given places, with the `Sub` proof that they are elements of xs in that order); `elemRevOnto` (a member of acc is one of `reverseOnto(t, acc)`); `elemFilter`, `filterIn`, `filterPasses` (membership in `filter(p, xs)`: an element that passes is in it; an element of it is in xs and passes) | written here (Day 7, for one type; generic here; `elemCase`, `Distinct`, `Counted` Day 11 part 2; `Sub` 2025 Day 3; `appendList` its Day 4 part 2; `map` its Day 7 part 2; `pickTwo` its Day 9; `elemRevOnto` its Day 10 part 2; `filter` its Day 11 part 2) |
| [`linear.fab`](linear.fab) | `toZero`, `fromZero`, `plus`, `minus` (proof by linear combination); `Step`, `Zero` (laws of a multiplication `mul : (Nat, Int) -> Int`), `times` (+ `timesStep`, `timesZero`), `mAdd`, `mMul`, `mSub`, `mSum`, `mZero`, `one`, `two`; `Cancel` (the law the release can't prove, to state as a hypothesis) | written here (Day 7 part 2) |
| [`grid.fab`](grid.fab) | G1: `Dir` (`Up`, `Right`, `Down`, `Left`, derived `Eq`), `opp`, `Pos` (`MkPos`), `nb` (the position across a side, `None` off the top and left). G2: `orNil`, `nth2` (the element at row r, column c of a `List<List<A>>`, `None` off the grid), `nbAt`. G3: `gridOk(cell, t, g)`, a cell test and a one-sided edge test run both ways across every edge, the grid's edges included (two walks, loops), with `cellOf` and `facingOf` (what it gives at any position, any side) and the row and edge lemmas under them (`lineAt`, `rightOf`, `leftEdgeOf`, `belowOf`, `topEdgeOf`). G4: `allIx`/`gridIx` (a test that sees the position, carried as a `Nat` counter) with `allIxAt`/`gridIxAt`. G5: `posEq` + `posSound`, `posListEq` + `posListSound`, `posIn` (is p in the list) with `posInElem` and `elemPosIn` (the same as an `Elem`), `atPos`; `Labelled`, `labelGrid` (a second grid laid over the first as labels, the shape the first's) with `labelAt` (without its labels it is the first grid, at every position); `where` (the positions that pass a test, in reading order). G6: `nbP` (`nb` of a `Pos`), `sidePos` (a place along a side), `dirSound`, `dirRefl`, `posRefl`, `Four<A>` + `pick` (a value per direction), `allDirs` + `dirIn` (a test of all four directions); `allIxSome` (+ `allIxSomeFrom`: `allIx`'s test at any position, as `atSome` of what is there). G7: the positions of a rectangle, `rect(w, h)` with `inRect` (its test), `rectLength` (h · w of them), `rectIn` and `rectInside` (a position is listed exactly when it passes `inRect`), `rectDistinct` (none twice); `rowPos`, `onRow`, `rowLength`, `rowIn`, `rowInside`, `rowDistinct` for one row | written here (Day 9: part 1's closure test made generic for part 2's loop test; both use it; G5 Day 10; G6 Day 12; `allIxSome` 2025 Day 8; G7 2025 Day 12) |
| [`around.fab`](around.fab) | `eight(p)` (the eight positions around p, in reading order, `None` above the top row and left of the left column), `around(g, p)` (what is there), `passes(t, g, p)` (there is an element at p and it passes a test of itself and its eight neighbours: the specification); `countPasses(t, g)` (how many positions pass, in one walk along three rows at a time, O(size), two loops) with `countIs` (it is `HowMany`, for every test and every grid); the walk has an arm for each way the rows above and below can end, only so that the checker can run it in an example, and `lineNext`/`gridNext` give its step in one line; `allPass(t, g)` (does every element pass, the same walk) with `allPassAt` (what it gives at any position, part 2); under it `windowIs` (the walk's window is the nine look-ups), `scanGrid` (the positions that pass, for proofs) with `gridIs`, `gridOnly`, `gridEvery`, `gridOnce` | written here (2025 Day 4) |
| [`ways.fab`](ways.fab) | the eight ways from a position and rays: `Way` (`NorthWest` … `SouthEast`, in the order of `around.fab`'s `eight`, derived `Eq` with `waySound`/`wayRefl` by computation), `allWays` with `wayIn` (every way is listed) and `waysDistinct` (none twice); `wayStep(p, w)` (the next position that way, `None` above the top row and left of the left column), `wayOn(o, w)`; `wayBack(w)` (the opposite way, 2024 Day 4 part 2) with `wayBackBack` and `wayReturns` (a step there and a step back return); `ringAt(ns, w)` (the entry of an `around` list for way w) with `ringAtIs` (around p it is what is at `wayStep(p, w)`, eight `Refl`s); `Ray` (`MkRay(from, way)`, `rayFrom`, `rayWay`), `AlongRay(P)`; `byWays(P, cnt, each)`: if cnt(w) positions have P(w) for each way, the rays with P of their way number `sumOf(cnt, allWays)` (`unionHowMany` over the ways, each part a `mapHowMany` image; `OnWay`, `onWayHowMany`, `oneWay`, `alongOf`, `anyOfAlong`) | written here (2024 Day 4) |
| [`paste.fab`](paste.fab) | `paste(s, f, g)`: the s × s block f(x) in the place of every element x of a grid `Vec<Vec<A>[w]>[h]`, the size of the result in its type; `at`, `look`, `lookP` (the element at a place, `None` off the grid); `pasteLook`/`pasteLookP` (what is at a place of the result); `spot` (ks + i), `split` and `spotInj` (every number is a place of one block), `place`, `placeInj`; `pasteAssoc` (pasting into a pasted grid is pasting pasted blocks, at every position); `moved` (a step stays in its block: `Within`, or crosses into the next: `Across`), `stepIn`, `stepOver` (and back); `rowsOf` + `rowsAt` (the grid as a list of rows) | written here (Day 12) |
| [`pieces.fab`](pieces.fab) | a list cut at its separators: `pieces(sep, xs)` (the pieces in order, empty ones included), `addFront`, `isCons`, `nonEmpty`; `closeAll` (each piece folded, the results folded into a total, from the left: the specification); `runPieces` (the same in one pass, a loop, closing a piece at each separator and at the end) with `runPiecesIs` (the pass is `closeAll` over the non-empty pieces, for every list, every fold, every piece already begun), `runPiecesFrom` (its instance at the start), `firstWith` | written here (2025 Day 6) |
| [`int.fab`](int.fab) | `parseInt` (`Option`, refuses `"5x7"`, `""`, `"+5"`), `min`, `max`, `emod`, `ediv`; `parseUnsigned` (strict: also refuses `"007"`), `isqrt`, `isqrtF` (with fuel, callable from a type) | development `fable:int`'s additions, **as is**; `parseUnsigned`, `isqrt`, `isqrtF` written here (Days 7–8) |
| [`tab.fab`](tab.fab) | `Tab<K, V>` (`Leaf`, `Node`): a search tree a type can read, routed by an `Int` code of the key that is trusted for nothing; `tabFind`/`tabFindBy` (the caller's key test decides), `tabAll` (a test of every entry), `Hit` + `tabFound` (a found value belongs to an entry whose key passed the key test, and every test `tabAll` ran holds of it); `TabItem`, `tabFromSorted`, `tabFromItems` (balanced, plain code) | written here (Day 10 part 2) |
| [`reading.fab`](reading.fab) | certified parsing by printing back: `printsAs` (the items print as these lines, none missing, none extra), `Read<A>(render, text)` (`MkRead`: the items with that proof, erased), `keepRead`, `readBack` (read every line with an untrusted `guess : (String) -> A`, keep the result only if it prints back), `samePrint` + `printsAt` (at every position the item prints as the line); for guesses, `textLines` (trimmed, no blank ones) and `word` (the word at a position, or `""`); `exactLines` (the lines as they are, for a grid: only a `\r` at the end of a line and empty lines at the end of the text are dropped); `Doc<A>(write, text)` (`MkDoc`) and `readDoc` (the same for a printer of the whole document, `write : (A) -> List<String>`, when the lines are of different kinds), `sameLines`, and for guesses `beforeBlank`, `afterBlank` (the lines before and after the first empty one); `charsOf`/`charsFrom` (the characters of a string, in a form the checker can run, where `stringSplit` isn't evaluated in types) | written here (Day 11; `exactLines` 2025 Day 4; `Doc` 2025 Day 5; `charsOf` 2025 Day 6, moved here 2025 Day 7) |
| [`intervals.fab`](intervals.fab) | a set of natural numbers as disjoint intervals: `Ivs[l, h]` (`IEnd`, `INode`), a search tree whose indices keep it sorted and its intervals apart (all of them lie in [l, h), the ends in binary, `Bin`, and the bounds `Nat`s that only types mention), `under`; `inBlock`, `covers` (y is in some interval: the meaning, looked for everywhere); `member` (the same along one path, O(depth)) with `memberOut` (a miss is sound: not covered); `spanned(t, p, q)` (all of [p, q] lies in one interval, along one path) with `spannedIn` (then every number of [p, q] is covered); `Block` (`MkBlock`), `ivsOf` (a balanced tree from intervals in ascending order, plain code that tests what the type asks, `None` if they aren't sorted or overlap), `ivsFrom`, `nodeOf`, `fits`, `ceilOf`. Every number of a tree (part 2): `span(a, b)` (the numbers from a to b) with `spanIn`, `inSpan`, `spanNil`, `spanCount` (b + 1 − a of them), `spanDistinct`; `listOf(t)` (all the tree's numbers in ascending order, never built) with `listLow`, `listHigh`, `listDistinct` (no number twice, from the indices), `coversElem` (covered, so in the list); `sizeOf(t)` (the sum of the widths) + `sizeIs` (it is the list's length); `blocksOnto`, `blocksOf` (the intervals as a list) with `InBlocks`, `blocksIn`, `keepIn`, `inBlocksThere`. A chain of things with an interval each across a list of blocks: `linkFrom`, `linked` (one pass, a loop) with `linkedIn` (then every number of every block is `Within` one of them: `Covered`), `linkIn`, `pending`, `pendingNone`, `startOf`, `Within`, `withinOf`, `withinMore` | written here (2025 Day 5) |
| [`intorder.fab`](intorder.fab) | the order of `Int` as a hypothesis: `IntOrder` (`MkIntOrder`) assumes five laws stated as `Bool` functions (`slideLaw`, `chainLaw`, `tieLaw`, `gapLaw`, `turnLaw`) and that `===` is equality; the laws as proofs use them (`slide`, `chain`, `tie`, `gap`, `turn`, `leqLess`), and `notTrue` (a `Bool` with `Id<Bool>[a, false]` gives `IsTrue(not(a))`), exported from 2025 Day 8 part 2; `lawsAt`, `lawsOnGrid` (the same five functions evaluated on numbers, at compile time) | written here (Day 11 part 2) |
| [`steps.fab`](steps.fab) | `Steps` (`MkSteps(base, jumps)`, `Jump`): step functions from `Int` to `Int`, a sparse difference array with no ends; `valueAt` (for proofs), `readAt` + `readAtOk` (the same as a loop, for running), `constant`; `slideBy`, `mirror`, `before`, `since`, `add`, each one pass, each with its value at every integer (`slideOk`, `mirrorOk`, `beforeOk`, `sinceOk`, `addOk`, given `IntOrder`); `sumEq` | written here (Day 11 part 2) |
| [`sorted.fab`](sorted.fab) | what "in ascending order" means, that there is one such list, and that `list.fab`'s merge sort gives it. S1: `leads` (a may stand in front of xs), `inOrder(le, xs)` (each element `le` the next), `SameCounts<A>(xs, ys)` (every test `p : (A) -> Bool` passes as many elements of one as of the other: a rearrangement with no equality on A), the laws `Reflexive`, `Transitive`, `Antisymmetric`, `Total`. S2: `sortedUnique` (two lists in order with the same counts are equal, for any partial order), with `noneBelow`, `headBelow`, `tailCounts`, `notAbove`, `consEq`. S3: `leOf(c)` (the order of a comparator, as `mergeBy` decides), `sortCounts` (`sortBy(c, xs)` has xs's counts, for every comparator), `sortInOrder` (and is in order, when `leOf(c)` is total), with `mergeCounts`, `mergeLeads`, `mergeInOrder`, `runsTally`, `runsInOrder`, `carryCounts`, `carryInOrder`, `pushCounts`, `pushInOrder`, `mergeRunsCounts`, `mergeRunsInOrder`. S4: `countsRefl`, `countsSym`, `countsTrans`, `countsMap`, `inOrderMap`. S5: `natSortedUnique` (at `natLeq`, with `natRefl`, `natTrans`, `natAnti`), `binCmp` (a comparator on `Bin`) with `binTotal` and `binInOrder` (its order is the numbers'). S6: `sumCounts` (lists with the same counts have the same sum of any `g : (A) -> Nat`, still with no equality on A), by the layer cake: `above`, `over`, `layerOne`, `layers`, `layersCons`, `layersNil`, `layerLow`, `layerHigh` (u lies above min(b, u) layers), `sumLayers`, `layersSame`, `underSum`. S7, the chain test for any relation, as a loop and fused: `inOrderLoop` (`inOrder` as a loop) with `inOrderLoopSound`/`inOrderLoopComplete` (implications: an equation between the two loops the release's checker), `inOrderMapIs` (through a map, an equation when the relations agree at every pair), `inOrderBoth` (r = p ∧ q at every pair: testing r is testing p and q), `leadsMapIs`, `leadsBoth`. S8, in order but for one element: `almostInOrder(r, xs)` (xs or one of its `removals` is in order), `decideAlmost` (decided in linear time, with the evidence both ways), `scanChain`/`scanFrom` with `Scan` (`Clean`, or `Break` at the first failing neighbours a, b, with what is before and after them), and the theorem `oneOut` (if a removal is in order, the one without a or the one without b is; for any relation), with `brokenIn`, `brokenAt`, `noneLater`, `keepStep`, `cleanAlmost`, `withoutA`, `withoutB`, `neitherOut`, `almostOut` | written here (2024 Day 1; S6 its part 2; S7 2024 Day 2; S8 its part 2) |
| [`scan.fab`](scan.fab) | a sum over every position of a list, and a one-pass scanner proven to compute it: `suffixSum(f, xs)` (f at every suffix, summed: the specification, f reading as far as it likes), `scan(next, gain, s, xs, acc)` (one pass with a state, a loop), `ScanLaw` (one step accounted for by a potential `pending(s, ys)`: gain plus the next state's potential is the current potential plus f here), `ScanEnds` (nothing pending at the end), `scanIs` (then the pass is acc + pending + the sum, for every state and list), `scanTotal` (from a state with nothing pending, the pass is the sum); S3: `modeSum(set, f, c, xs)` (f at every position with the mode c that the positions before it set, `set(ys) : Option<C>`, the most recent applying; `modeRest` its second half, a `switch` that hands on a value, and `modeRestIs`), `ModeLaw` (`ScanLaw` with f at the mode the specification has at the current position, `mode(s, ys)`), `ModeMoves` (one step moves that mode as the position read sets it), `modeIs`, `modeTotal` (the pass is `modeSum`) | written here (2024 Day 3, S3 from its part 2) |

Every lemma is an `erased function`, so none of them reaches the JavaScript.

**Two forms of `transport`.** The release has no cumulativity. A family into `Prop` (`IsTrue(…)`)
is refused where one into `Type` is expected (`cannot unify Prop with Type`), and the other way
round. Days 7 and 9 rewrite `IsTrue` facts (`transport`); Day 8 rewrites an `Id` (`transportT`).

**`andL(a, b, h)`, not `andL(a, b)(h)`.** Days 7–9 first wrote these lemmas curried, in the
"goal lambda" form. That was a workaround for `&&`, which the release doesn't reduce with an
unknown operand. Over `both`, `if (x)` refines the hypothesis `p : IsTrue(both(x, y))` as well,
so the development library's argument form checks, and the goal-lambda lemmas call it as they
called the curried one.

## Toward the distribution

The modules written here (all but the development copies above) are meant to be adapted into the
FableScript distribution later. What that will take, as far as we can see:

- **Two binary types.** `Bits` (Day 7: canonical, meaning in `Int`, with subtraction and halving)
  and `Bin` (Day 8: zero may be `B0(BZ)`, meaning in `Nat`, with multiplication) were written for
  different needs and kept as they are. One library type would want both meanings (`toInt` from
  `toNat`), all five operations, and one choice of spelling for zero. They share names (`B0`, `B1`,
  `add`), as do `bits.fab`'s `dbl` and `nat.fab`'s.
- **`Bits` exists because the release can't compare `Int`s in a proof.** With the development
  library's `eqSound` (`IsTrue(a === b)` to `Id<Int>[a, b]`), Day 7 could have computed on `Int`.
  `Bin` is different: it keeps huge numbers small at run time while the proofs speak `Nat`.
- **`linear.fab`'s `Cancel`** follows from the development `fable:intprops`. There it is a
  lemma, not a hypothesis. The `mul`-as-a-parameter style works around a checker loop (in the
  module's header) and could go if that is fixed.
- **`iter.fab`** is generic and complete as it stands. It needs two functions only because the
  checker's cost doubles per step through an accumulator; if that is fixed, the loop can be the
  definition. Its place is next to `fable:list`'s `iterateN` (the list of the places on the way), and
  a lemma linking the two is missing. 2026 Day 4 part 2's `stepN` is a special case with its own lemmas.
- **`elem.fab`** is plain and generic. `listedAll`'s name and argument order could follow the
  library's conventions.
- **`decimal.fab`'s `numeral`** is costly in the checker (about ×3 per digit, in the header). A
  distribution version would want it cheaper to evaluate. `timesTenInt` is `natToInt` of a product for the literal
  factor ten: for two unknowns the release would have to distribute `Int` products. `plusInt`
  (`natprops.fab` N11), `natToInt` of a sum, belongs next to `natToInt` in `fable:nat`.
- **2025 Day 2's pieces.** N12 completes the order of `Nat` with products; a library would also want the strict versions.
  `tens`, `numSplit` and the lemmas after them hold for any base, and `intToNat(10)` with `digitBelow` is all they know about ten. `tensOfLeq` is
  half of "comparing numerals by length, then digit by digit". The other half, for equal lengths, is `digitsLeqIs` (2025 Day 3), and
  a comparison of any two numerals without leading zeros that puts the two together is still missing. `nextNumeral` has no counterpart
  that counts down (2025 Day 2 has an unproven one, `oneLess`).
- **`rangesum.fab`.** A sum over the numbers of a range with a property, as a relation. For a library it should be a fold with any
  operation, not only the sum of `Int`s, and go along any list, not only n, n + 1, …; `oneSum` would be proven once for all of them.
- **2025 Day 3's pieces.** `Sub` is the sublist relation, next to `Elem`. A library would add that it is transitive, what it means for `filter`, `takeNat` and `dropNat`, and `Elem<A>[x, xs]` as `Sub<A>[Cons(x, Nil), xs]`.
  `digitsLeqIs` is an instance of "lexicographic order with equal lengths is the order of the numbers" for any base. `leqAdd` and N10's `natEqAdd` are one fact about two tests.
- **2025 Day 4's pieces.** `HowMany` is the size of a finite set given by a property. A library would add how it behaves under "or" for properties that exclude each other, under a one-to-one map, and for a
  property that is a test on a `Finite` type (there `all()` gives the list). `fits` belongs next to `Distinct`. `around.fab` is the eight-neighbour version of `grid.fab`'s walk: one walk with the size of the window as a parameter would cover both, and
  the same walk could build a new grid instead of a number (the Game of Life's step) with the theorem about each position. `scanGrid` is `where` with a test of the position and without `appendList`; one of the two would do.
  `allPass` is the third walk over the same window, and a fold with the window as its argument would give all three.
- **2025 Day 4 part 2's pieces.** `removal.fab` is confluence for a monotone rule: the reachable end is the largest set that can go, whatever the order. A library would build on it the two algorithms that are instances, Kahn's topological sort and
  the k-core of a graph, with a worklist that is proven, not tested. `Or` with `orCase` belongs in `fable:prop`. `orCase` would not be needed if an arm of a `switch` on a `prop` could apply a hypothesis. `tally` is `fable:list`'s `count` as a `Nat`, and would need to
  be a loop there. `elemFst`, `elemSnd`, `elemSplit` are the membership laws of `appendList`, and `map`, `filter` and `reverse` need theirs.
- **2025 Day 7's `reach.fab`.** The inductive closure of a relation from a set of starts, with the two halves of "exactly these": closure
  (`reachIn`) and well-founded reasons (`reachAll`). A library would add the reflexive-transitive closure of `step` itself
  (`Reach` from one start), transitivity, monotonicity in `start` and `step`, and a worklist search (BFS) that returns the marks with
  both certificates proven rather than tested. `reachIn`'s hypotheses come last as a function (`reachInBy`), and `reachBelow` hands
  its arm to `fromBefore`/`noneBefore`, only because an arm of a `switch` on a `prop` can't apply a function parameter; `nextOf` is `Next`
  as a lemma for the same reason in a constructor's argument. With a well-founded order on `A` in the library, the rank could be any such order, not only `Nat`.
- `charsOf`/`charsFrom` (`reading.fab`) are `stringSplit(s, "")` in a form the checker evaluates; if `stringSplit` were evaluated in types they could go.
- **2025 Day 7 part 2's pieces.** `singleHowMany`, `mapHowMany` and `addHowMany` are the cardinality of a singleton, of an image under an injection and of a
  disjoint union, the rules a library of finite sets is built from; with them a recurrence that counts (paths, partitions) becomes a proof. A library would add the product
  (pairs), the sum over a list (`addHowMany` n times), and `HowMany` for a test on a `Finite` type. `singleHowMany` asks for membership in `[x0]` rather than an `Id`, so that it
  can be used where the property is a `prop` (a proof about a derivation can only give a proposition); with `Id` as a proposition, or a squashed `Id`, it could say "equal".
  `elemMap`/`elemUnmap` are the membership laws of `map` promised under Day 4 part 2's pieces; `filter` and `reverse` still need theirs. `nthPast` is stated with `shift` so
  that an induction on what is left of a list needs no lemma about addition; with `natAdd` it would need `plusSucc` at every step.
- **2025 Day 8's pieces.** `linked.fab` is the equivalence closure, the specification of connected components. A library would add that it is an equivalence
  for any `edge` (it is, by construction), that it is the reflexive-symmetric-transitive closure of `Reach` from lib/reach.fab, and a union-find whose classes
  are proven to be its classes rather than tested: today the program's union-find is a hint, and a breadth-first spanning forest is what the certificate reads.
  `keepTo`/`keepFrom` and `linkedRoot` take their hypotheses as functions applied under lambdas for the reason given under 2025 Day 7. `pairs.fab`'s counts are
  `HowMany` of the positions and pairs of positions of a list; a library of finite sets would derive them from a product rule (`HowMany` of pairs from `HowMany` of
  each side) and a filter rule, where we did the induction by hand. `allPairs` and `allWith` are `all` over the pairs and the elements; `fable:list`'s `all` would need
  to be a loop and to come with `allWithAt`. In `bin.fab`, `binComplete` (equal values are `binEq`), `binEqSym`, `binEqTrans` make `binEq` an equivalence, and
  `natBin` is the inverse of `toNat` that a test can afford; in `grid.fab`, `allIxSome` is `allIxAt` for an element that may be missing; in `natprops.fab`, `natToIntAccIs`
  says the loop `natToIntAcc` is `natToInt` (N15).
  `linked.fab`'s `linkedIn` and `intervals.fab`'s `linkedIn` (2025 Day 5's chain test) share a name; a day importing both would rename one.
- **2025 Day 8 part 2's pieces.** `linkedMap` is the functoriality of `Linked` in its edges, which a library would state for every closure it has (`Reach` too);
  `pairAtMono` the same for `pairAt` in its test. With both, a fact proven at one threshold carries to every larger one, given the order of `Int`.
  `numberFrom` is `zip` with the positions from k (`zipWithIndex` elsewhere); `fable:list`'s version would come with `numberAt`, stated with `shift` like `nthPast`.
- **2025 Day 9's pieces.** `apart` is the distance of two naturals, the `Nat` analogue of `abs(a - b)`; `fable:nat` would
  want it with `natSub` and the triangle inequality, and N16's order lemmas next to it. `apartBin` is the one unproven
  function: `bin.fab` has no proven subtraction, so `apartIs` tests the difference by adding it back (`sumIs`), and a
  wrong difference is refused. A distribution would prove `sub` (`toNat(sub(a, b)) = natSub(…)` when b ≤ a) and drop the
  test. `binLeBy` answered `false` for `B0(x)` against `BZ` even when x is zero, so an area that `mul` had spelled with a
  zero above its top bit (`sub` leaves them) was "larger" than the same number spelled without: a refusal, found by the
  day's random sweep. It now asks `isZero(x)` (`zeroGe` in the proof), and its part 2 proved it complete (below). `Largest` is the maximum as a specification, generic over the property;
  2025 Day 3's `Largest` is the same idea for one property and was left as it is. `pickTwo` and `Found` are the
  proof-carrying versions of `nth` and `find`; `crossAll` with `crossAt` is the product of two lists, which `fable:list`
  could offer as `all` over `cartesian(xs, ys)` with its membership lemma. `Num` was 2025 Day 5's and is now shared.
- **2025 Day 9 part 2's pieces.** `xor` and its laws belong in `fable:prop` next to `both`/`either`. `binLeqIs`, `binLtIs`, `binEqIs` make
  the binary order a decision: a test that must give the *same* `Bool` as a specification in `Nat` (inside an `xor`, where false matters
  as much as true) needs them, and soundness alone isn't enough. `cycle.fab` is a list read as a closed loop; `loopXorPair` (the
  handshake) is the one lemma about it that isn't bookkeeping, and is generic in the element and all four tests. A distribution would
  want `loopXor` as a fold with `xor` and the lemmas stated once for folds. `rectilinear.fab` is geometry over `Nat` with a `Bin` twin
  for every test; a distribution version would make the twin generic (a test over any ordered type with a `Nat` meaning) instead of
  written out. `boxFilled` is sound, not complete: it refuses a filled rectangle with a slit (two neighbouring lines inside it) or one
  two tiles thick; a guillotine split of the rectangle into pieces, each covered by a hint rectangle, would remove both. The `Bool` lemmas
  (`hBool`, `vBool`, …, up to 128 leaves) were generated by a script; a tactic for proofs by case split on `Bool`s would replace them.
  `hintedPairs` is `allPairs` with a hint per pair, and could replace it (a hint of type `Unit`).
- **2025 Day 10's pieces.** `cube.fab` is a total map out of `Vec<Bool>[n]`, the finite function type `2ⁿ → V` as a trie. A distribution
  would generalize it to any finite index (`Fin[k]` per coordinate, or a `Finite` type), add the update with its two lemmas (the value
  where it changed, and everywhere else), and state `cubeAll`'s walk once for any `Finite` domain. `cubeTake` reads 2ⁿ values from a list
  in the order a program's bit masks give them; a version from an `Array` would need an effectful builder, which a pure library can't
  offer. `Least` is `Largest` turned round; one module of extremes would have both, and perhaps "the least with a property among those
  below a bound" as a decision. `vecAll`/`vecAllAt` replace `fable:vec`'s `all`, whose `&&` blocks proofs, and `natIsZeroSound` is a
  one-line law that `fable:nat` could ship.
- **2025 Day 10 part 2's pieces.** `natvec.fab` is the start of linear algebra over the naturals: a distribution would make it generic over
  a semiring (`Nat`, `Bin`, `Int` once its laws are provable), with matrices as a type of their own, `combo` as matrix times vector, and the
  linearity laws stated once; `vecEqN` would come from a derived `Eq` on `Vec` with a soundness law. `subsets` enumerates the 2^b subsets
  with their sums incrementally (a Gray code would make each step one addition *or one subtraction*, in place, but needs integers); it
  belongs with a module of finite enumerations next to `corners`. `cubeGroup` is a bucket sort into a `Cube`; with `cubeGroupIn` it is
  "group by a key, nothing lost", which a distribution would offer for any total map (and with its converse, that every element of a group
  has its key, which our proof didn't need). `odd`, `half` and the N19 laws belong in `fable:nat` and its properties; `halfFuel` is the
  measure lemma for any recursion that halves, and a `decreasing` that accepted `half` would make it unnecessary.
- **2025 Day 11's pieces.** `letters.fab` exists because the release can't turn `eq` on `String`s into an `Id`: with a law `IsTrue(eq(a, b)) -> Id<String>[a, b]`
  in `fable:string` (an axiom of the primitive), names could stay strings and the module could go. Until then it is a small alphabet type; a distribution
  version would derive the 676-case `letterSound` (a derived `Eq` on an enumeration could come with its soundness, as `has <LawfulEq>`), offer the other
  characters, and read a word with a proven parser instead of a guess. `wordCode` is base 27 and grows with the length of the word: a hash would route as
  well, since it is trusted for nothing. `unionHowMany` (`pairs.fab` P9) is the sum rule over a list of disjoint parts, `addHowMany` applied once per key; a
  library of finite sets would state it for any finite index. Its `one` asks for equality in Leibniz's form because the parts are usually given by a `prop`
  (a derivation), which can't eliminate into `Id`; with `Id` as a proposition it could ask for `Id<K>[k, j]`.
  From its part 2: the filter lemmas (`elemFilter`, `filterIn`, `filterPasses`, `distinctFilter`) belong next to `fable:list`'s `filter`, which has
  none; with `filter`'s step as a function of the test's verdict (a `Bool` variable), the lemmas would need no helper per step. `And` belongs in
  `fable:prop` next to `Or`, with `decideBy` and `notBoth`; `andOf` exists only because a `prop` constructor's field refuses an applied hypothesis.
  `splitHowMany` is the complement rule of finite counting (with `addHowMany`, inclusion-exclusion for any number of tests). A finite-set
  library would state it as |P| = |P ∩ T| + |P \ T| for a decidable T; `Kept(P, t)` is P ∩ T with T given by a `Bool` test.

- **Day 9's pieces.** `eqB` and its lemmas duplicate the derived `eq` at `Bool` and its laws
  (`boolprops.fab`, stated with `Id`): one of the two should go. `shift(k, a)` is `natAdd`
  with an accumulator, and its name is also a standard-library function's. The walks
  (`allOk`, `allAt`, …) are general and close to `all`/`any` over a list.
- **`grid.fab`** reads a grid as a list of rows by `Nat` position: simple to reason about, O(r + c)
  per lookup, so it is for specifications and linear walks, not for the fast code (the days use
  an `Array` there). Its edge test is one-sided by design (`t(x, dx, y, dy)`, run both ways by
  the walk), which suits tests stated per tile. A distribution version would want: rectangles
  and squares as types (`Vec`-based, Day 3's `Forest`), positions as `Fin`, and `gridIx`'s
  position comparisons without the O(n) `natEq` (an indexed walk that hands out
  `Id<Option<A>>[nth2(g, r, c), Some(x)]` instead of the counter). `Dir`, `opp` and `nb` would
  belong with the type; the eight neighbours are in `around.fab`, with a diagonal as two steps.
- **Day 10's pieces.** `labelGrid`/`labelAt` is the pattern for running a grid test over a
  hint without trusting it: the hint is laid over the input by a total function, and one lemma
  gives the input back. A distribution version could be a `zipWith` over grids with its `nth2`
  lemma, generic in the combining function. `sumSet` is one instance of "a sum is monotone in
  each term"; a library would state monotonicity of `sumNat` once and derive it. The N8 order
  lemmas are in the `Id<Bool>[…, true]` form of the module's others; an `IsTrue` form would
  save the conversions (`isTrueId`, `idIsTrue`) that callers write. `where` builds its list
  with `appendList` per row, which is fine for specifications, not for large grids.
- **Day 10 part 2's pieces.** `tab.fab` is a search tree whose only lemma is soundness of a
  hit, so its routing needs no `Int` order facts; with the development `fable:intprops` the
  tree could carry its ordering and prove completeness too (a key that was inserted is found).
  A distribution version would want insertion (it is built once from sorted items here), a
  key-ordered variant for keys with a structural order, and a name for the key test (`same`)
  that follows the library's `Eq`. `andLI`, `andRI` and `idIsTrueI` (now in `prop.fab`) exist only because the
  checker treats an applied function parameter in an explicit erased argument differently
  from the same term in an implicit (the module's header and section 13 of Day 10's README);
  if that is fixed they can go. `binLeq` refused a zero spelled `B0(BZ)` against `BZ` until 2025 Day 9, and is
  proven complete since its part 2 (`binLeqIs`: equal to `natLeq` of the meanings), so it is a decision. `maxN`'s laws (N9) and `succIf`
  are the pieces a "monotone in each argument" kit would generalize. `posListEq` is the
  derived equality of `List<Pos>`; a derived `Eq` with a soundness lemma for every `data`
  would replace it and `posEq`.
- **Day 11's `reading.fab`** turns any printer into a certified line parser. The parser is free to
  be wrong, so a distribution version could derive both the printer and the guess from one
  description of a line. It would also want a proof that the printer is injective (then the items
  are *the* reading, not only *a* reading), which needs laws of `strcat` and `showInt` that the
  release doesn't have, and a reading of a text that isn't split into lines.
- **Day 11 part 2's pieces.** `intorder.fab` exists only because the release has no `Int` order
  laws: with `fable:intprops` its fields are lemmas, the hypothesis `o : IntOrder` goes away, and
  `steps.fab`'s theorems hold outright. `steps.fab` could be generic in both types (an ordered
  group for the axis, any commutative group for the values), and a distribution version would add
  a product with a constant, the sum over a range, and a fast lookup (`readAt` is linear). It doesn't
  carry "sorted" in its type, because no lemma needs it; a bound on the number of jumps would.
  `Counted` is a relation because the checker can't compare two different recursive functions of one
  list (the module's header); with that fixed, an equation with `length` would do, given a
  `length` that proofs can unfold.
- **Day 12's pieces.** `paste.fab` is a block-structured grid over `Vec`, the shape that `grid.fab`
  should have had; a distribution version would share `Pos`, `Dir` and the look-ups between the two,
  allow rectangular blocks, and state `pasteAssoc` for the grids themselves (with a cast along
  `mulAssoc`) as well as for every position. `split` with `spotInj` is division with remainder; a `Nat`
  library would have it as `divMod` with its uniqueness. `LtOr` and `LtCase` are one disjunction twice,
  because a `switch` on the indexed one hides the descent from the totality checker. `Four<A>` is a
  function from `Dir` stored as a record: a derived one for every finite type would replace it and
  `allDirs`. `sumIs` is the pattern of a test that avoids building what it compares. `someInj`, `noneSome`,
  `allSome`, `half` and `refute` are one-liners that `fable:option`, `fable:list`, `fable:nat` and
  `fable:prop` could take as they are.
- **2025 Day 5's pieces.** `intervals.fab` proves only what a certificate needs: a miss of `member` is sound.
  A hit is not, because `binLeq`/`binLt` are only proven sound. (They compared a zero spelled `B0(BZ)`
  wrongly, as larger than `BZ`, until 2025 Day 9 fixed it; 2025 Day 9 part 2 proved them complete.)
  With `binLeqIs` and `binLtIs`, `member` could now be a decision with both directions proven. A distribution version would also insert and delete (it is built once here), and
  could be generic over an ordered key with a `Nat` meaning. `Doc` is `Read` for a document whose lines are
  not all of one kind; one module would have both, with `Read` as the case `write = map(render)`. And
  `binFrom` multiplies the number so far by ten with the general `mul`, which walks the number's bits.
  Multiplying ten by the number (with `mulComm`, `natMul(a, b) = natMul(b, a)`, in the proof) made the whole
  program 10–20% faster in node on 22,000 ranges of fifteen digits, and a pin that reads an 8-digit numeral
  took 14.7 s of `fable check` instead of 29.5 s. But 2025 Day 2 part 2's check went from 18 s to 31 s, for a
  reason we haven't found, so the old order stays until it is understood.
  Part 2 added the set's size: `listOf` and `sizeOf` with `sizeIs` are "the cardinality of a union of
  disjoint intervals", which a library of finite sets would state against its own `size`. `span` is a
  `Nat` range (`range(a, b)` with its membership lemmas); a distribution would put it in `list.fab` and
  might build it front to back. The chain (`linkFrom`, `linkedIn`) is a certificate that a sorted
  cover covers: generic over the links, it could serve any "this union is that interval" claim.
  `distinctAppend` belongs with `Distinct` in `elem.fab`; it is in `howmany.fab` only because it needs
  `freshOf` and `restOf` from there. `trueBy`, `oneOf2`, `oneOf3`, `pickTrue`, `pickFalse` are one-liners
  for `fable:prop`.
- **2025 Day 6's pieces.** `pieces.fab` is "split at separators" with the one-pass fold proven to be the fold over the
  pieces. A distribution version would name its two uses (`lines` keeps the empty pieces, `words` is `nonEmpty` of them),
  and add the laws of splitting and joining (joining the pieces with the separators gives the list back). `runPieces` takes four functions; a record of the
  fold (`start`, `step`, `close`) would read better. `rowsAcross` is `transpose` for a list of vectors; `fable:vec` would want
  the square case `Vec<Vec<A>[w]>[h] -> Vec<Vec<A>[h]>[w]` too, with "the cell at (r, c) is the cell at (c, r)", and
  `foldAcross` is one instance of "a pointwise fold over a zip is a zip of folds", which a `Vec` functor kit would state once.
  `appendAssoc` and `foldlAppend` are plain `fable:list` laws, and so are part 2's `foldlPush` (pushing is reversing) and `mapCong`;
  a distribution would add the other functor laws of `map` (`map` of a composition, of the identity) next to `mapCong`.
- **2025 Day 12's pieces.** `rect(w, h)` (`grid.fab` G7) is the finite set of a rectangle's positions as a list with its
  membership and "no position twice" proven; with `fits` (`howmany.fab`) it gives "at most w · h different positions inside",
  the pigeonhole principle for a rectangle. A distribution version would build it for any box of `Nat` coordinates (a product of
  two ranges, with `Distinct` of a product from `Distinct` of each factor) and offer it as a `Finite` instance for "positions
  below (h, w)". `thrice`/`third` with `thirdPlus` are division by three with its remainder, in the form a proof by induction wants;
  a `Nat` library would have `divMod` for any divisor with its uniqueness (Day 12's `split` is the same thing for another shape).
- **2024 Day 1's `sorted.fab`.** The development `fable:list` ships its merge sort without a single lemma; these are the two a
  user needs (the result is a rearrangement, and in order) and the one that makes "the sorted list" a specification (`sortedUnique`).
  A distribution version would put them next to the sort, state `inOrder` for a `Bool` order as the sort's primary interface (a
  `sortLe(le, xs)`, with `sortBy`'s `Int` comparator a wrapper, so that `leOf` and the `c(a, b) <= 0` splits go away), and add stability
  (equal elements keep their order), which `sortBy` has and nothing states. `SameCounts` is a permutation as "equal multisets",
  stated by counting under every test; a library would show it equivalent to the inductive `Perm` (swaps) and offer both, since some
  proofs want one and some the other. `natSortedUnique` and `binTotal` belong with `Nat` and `Bin`.
  Its part 2's `sumCounts` (a sum depends only on the counts) is the fact that makes `SameCounts` usable for more than counting: with
  it, any fold whose step is commutative and associative could be shown order-free, and a library would state it for a commutative
  monoid, not only `natAdd`. The layer-cake proof needs `Nat`'s order; for other monoids the inductive `Perm` route (remove one element,
  which needs equality on A) is the general one.
- **2024 Day 2's `Decided` and `tallyDecided`.** `Decided(b)` is the release's missing `Dec`: a decision with its evidence both ways,
  for a `Bool` b. A library would offer it as the return type of every decidable test it proves (`natEq`, `natLeq`, `binLeq`, `eq` of
  derived instances), with `decide(b) : Decided(b)` by computation, and `tallyDecided` with `filterDecided`, `partitionDecided` and
  `anyDecided` beside it: whatever uses the `false` answers needs completeness, not only soundness. The S7 lemmas of `sorted.fab`
  show that `inOrder` is a general chain test over any relation; a library would name it so (`chain(r, xs)`, with `inOrder(le, xs)`
  the order case) and ship `inOrderLoop` as its run-time form, with the equation to `inOrder` as one lemma once the checker accepts it.
  `tallyCong`, `bothCong` and `bothSwap` are one-liners a list and a `Bool` library would have.
  Its part 2 adds the combinators a `Dec` library is built from: `decideBool`, `decidedOr` (and `decidedAnd`, `decidedNot` would be
  next), and `decidedIff`, which moves a decision to an equivalent specification. A library would state "equivalent" as an `Iff`
  record and accept an equation where the checker allows one. `almostInOrder`/`decideAlmost` (S8) are "a chain up to one deletion";
  the general form is "up to k deletions", whose linear test is a DP over the last kept element, and `oneOut` is its k = 1 case,
  proven without transitivity. `removals` belongs in a list library next to `subsequences`, with its `anyWith` lemmas (P10).
- **2024 Day 3's `scan.fab`.** "Find every match" as a sum over every suffix, and a one-pass scanner (a DFA with an output) proven
  equal to it by a potential: the induction is done once, and a scanner for a pattern is proven by a case split on its states and the
  input symbols, with no induction of its own. A library would put `suffixSum` next to `fable:list`'s folds (with `tails`, of which it is
  the sum), and offer the same theorem for a scanner that emits a list (the matches, in order) rather than a sum, and for a state that
  depends on what came before (a mode switched by some symbols: S3, from part 2, where a position may only *replace* the mode, `set : (List<A>)
  -> Option<C>`; a general update `upd(c, ys)` is as easy to prove, but in a pin the checker re-reads the unevaluated chain of updates at
  every position, so S3 takes the mode apart with a `switch` first). The mode theorem needs the mode as a variable with an equation,
  since the release can't rewrite the mode argument inside `modeSum` along an `Id`. A `regex` module whose compiled automaton comes with such a potential,
  generated from the pattern, would make "the regular expression finds exactly the matches" a theorem for every pattern.
- **2024 Day 4's `ways.fab`.** `Way` is the eight-direction counterpart of `grid.fab`'s `Dir`, and a distribution would have one family of directions
  with both (four as a sub-type, `opp` for each, and `Finite` so that `allWays`, `wayIn` and `waysDistinct` come from `all()`). `byWays` is "count the pairs
  (a, k) one k at a time" for k in a finite type: a library would state it for any `Finite` key, as a sum over `all()`, with `Ray` as a dependent pair.
  `wayBack` would be `opp` of that family, with `wayReturns` stated once for every pair of opposite steps. `ringAtIs` ties a way to a place in `around`'s ring; with a record of eight named neighbours instead of a list, `ringAt` would need no index and
  no `joinOpt`. A generic word search (`reads` with an equality on the elements, and flags for every suffix of a word with repeated letters, where
  one bit per way is no longer enough) would be the next step; 2024 Day 4's day file has the version for a word of distinct letters.
- **`int.fab`'s `parseUnsigned`** is the strict sibling of `parseInt` (no leading zeros, no sign);
  a library would want one parser with the choice made explicit.
- **Two modules with the same constructor names** (`bits.fab`, `bin.fab`) need module-qualified
  names in expressions when both are imported (`bits.B1(BE)`): another reason for one type.

## What could not be copied

- **`fable:intprops`, `fable:intdiv`, `fable:int53props`**, and `fable:stringprops`, which imports
  them. The order and arithmetic laws of `Int` rest on facts about the host's integers that the
  development compiler supplies as built-in lemmas. The release has none of them, and it has no
  way to declare an axiom, so these laws can't be stated as theorems here. Days 7–8 compare
  numbers in structural types instead (`Bits`, `Bin`); Day 7 part 2 puts the one `Int` law it
  needs in the answer's type as a hypothesis.
- **`fable:boolprops` section B7** (the laws of `anyMonoid`/`allMonoid`, and `LawfulMonoid`):
  the release's monoids combine with `||`/`&&`, which don't reduce with an unknown operand
  (`anyAssoc` is refused at `true || y`).
- **`fable:lawful`** (lawful `Eq`/`Ord`/`Functor`/… traits): its trait heads use syntax the
  release can't parse (``parse error: a trait head declares bare subject parameters … (a
  superclass premise is not supported yet)``). The same holds for the development prelude's
  `ToString` trait.
- The other development modules (`fin`, `dec`, `bytes`, `boilerplate`) differ from the release
  only in comments.

Days 4–6 were written against the development build and still need it (they import
`fable:intprops`); they don't use this folder.

## What it costs

- **Check time.** Checking a day checks every module it imports. Before the library, with
  everything in the days, then with all general helpers in `lib/`: Day 9 3.3 s → 4.2 s, Day 8
  part 2 8.1 s → 9.7 s, Day 7 part 2 7.8 s → 7.7 s (measured on a busy machine; ±0.3 s).
- **The plain bundle.** `fable build` (without `--opt`) emits every function of an imported
  module, used or not: Day 9's `js/part1.js` grew from 3,760 to 4,215 lines (4,269 once its
  grid walk moved to `grid.fab`, 4,523 with Day 10's additions to `grid.fab` and `list.fab`).
  `--opt` drops what is unused (Day 9: 1,237 → 1,238 lines, then 1,252, still 1,252 after Day
  10), and run times are unchanged.

## Using it

- Import from `"../../lib/<module>.fab"`. A module here imports its own dependencies by `"./x.fab"`.
- `scripts/run.sh` rebuilds a bundle when any `.fab` of the day or of `lib/` is newer than it;
  `scripts/build-js.py` always rebuilds.
- Add to it only what checks with the release and is used by a day. Say in the module's header
  where each part comes from.
- Moved code keeps its day's section number: the day's section becomes a short note saying what
  is in `lib/` (Days 7 and 8), so the README's section references still hold.
- Keep a README's code snippets in step: `scripts/check-snippets.py` checks every ` ```fable `
  line of a README against the day's `.fab` files, this folder, and the installed standard library.
