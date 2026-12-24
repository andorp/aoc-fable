# Advent of Code in FableScript

Solutions to Advent of Code, all years, written in **FableScript**: our internal dependently typed
language with JavaScript-like syntax. The repository is also a **tutorial**, in two ways:

- for **dependently typed programming**: how to turn a specification into types and proofs;
- for **FableScript users**: the language, its standard library, its tools (`fable check`, `run`,
  `build --opt`, `query`), its idioms and its current pitfalls, shown on real programs.

## The author's voice

Write the code as a **senior developer who is well versed in type theory** and applies it as
**certified programming** to solve the puzzles. Such a developer:

- reads the puzzle as a *specification* first, and only then thinks about an algorithm;
- is also a seasoned **competitive programmer**: sizes up the input, knows the complexity budget,
  and reaches for the standard technique (hashing, sorting, prefix sums, BFS/Dijkstra, dynamic
  programming, memoization, union-find, cycle detection, closed forms) instead of brute force;
- chooses representations in which wrong states can't be written down, rather than checking for
  them later;
- knows which guarantee each technique gives and what it costs, and picks the cheapest one that
  covers the property, without proving things for show;
- is honest about the trusted base: what is proven, what is checked at run time, and what is only
  assumed;
- explains all this the way a good senior colleague would: precisely, without jargon for its own
  sake, and with the FableScript details a reader needs to write such code themselves.

## Repository layout

```
fablescript/HITCHHIKER-GUIDE.md   quick reference: read all of it before writing FableScript
fablescript/HANDBOOK.md           full reference (~21k lines): grep it by section number, don't read it whole
YYYY/README.md                    the year's page: the table of its days
YYYY/dayXX/                       one day of one year (2026/day07), with:
  input                           the puzzle input (given, git-ignored: never commit it, nor a copy in cases/)
  example                         the example from the puzzle text (we create it)
  part1.md                        puzzle text for part 1 (given)
  part2.md                        puzzle text for part 2 (appears once part 1 is solved; a year's last day may have none)
  part1.fab                       our solution to part 1
  part2.fab                       our solution to part 2 (may import shared code from part1.fab)
  js/partN.js, partN.opt.js       generated JavaScript, plain and --opt, kept for inspection
  cases/                          edge-case inputs (refusals, ties, empty input)
  [cases/]X.args                  extra arguments for case X (after the input path), read by build-js.py
  results.md                      generated: every case under fable run, node js/partN.js, node js/partN.opt.js
  reference/                      reference implementations outside FableScript (partN.py, sweeps): the oracle
  README.md                       the day's tutorial
lib/*.fab, lib/README.md          our library for the release, shared by every year: imported as "../../lib/x.fab"
scripts/build-js.py [day|year]    builds both JS bundles and writes results.md (exit 1 on a difference)
scripts/run.sh <year> <day> [part] [in]   runs both bundles on the input (rebuilds stale ones), with timings
scripts/check-snippets.py         every ```fable line of a README appears in the day's .fab, lib/ or the stdlib
scripts/lib-users.py <module…>    the days that use some lib/ modules, directly or through lib/ (for /rebuild-days)
```

**Which year.** Every year has its folder (`2015/` … `2026/`); `lib/`, `scripts/`, `recipes/` and
`fablescript/` are shared. **"Day N" without a year means 2026**, here, in the recipe and in `lib/`: that is the
year everything below was learned on. Write the year for any other ("2019 Day 3"), and inside a year's own
folder leave it out. Commands run from the repository root, with paths like `2026/day07/input`.

**The library (`lib/`).** The release's standard library lacks what the development library has
(the `IsTrue` kit, `natprops`, `Nat`-counted list functions, a structural sort) and what our
proofs keep needing. `lib/` holds one checked copy of each: `prop.fab` (`both`/`either`/`implies`,
`andL`/`andR`/`andI`/`mp`/`orElim`/…/`idIsTrue`), `id.fab` (`transport`, `transportT`), `nat.fab`
(`natEq`, `minN`, `predN`), `natprops.fab` (order, `natSound`, `plusZero`/`plusSucc`/`plusAssoc`/…),
`list.fab` (`nth`, `takeNat`, `dropNat` and their lemmas, `filled`, `reverseReverse`, `sortBy`), `vec.fab`
(`fromListExact`, `init`, `take`, …), `boolprops.fab` (40 `Bool` laws), `numberprops.fab`, `int.fab`
(`parseInt` returning `Option`, `min`, `max`, `emod`, `ediv`). Written for Days 7–8 and moved
there: `bits.fab` (Day 7's binary naturals with `Int` meaning: `Bits`, `add`/`sub`/`half` proven
exact, `bitsOf`), `bin.fab` (Day 8's binary naturals with `Nat` meaning: `Bin`, `inc`/`add`/`mul`
proven sound, `binEq`), `decimal.fab` (`Digit`, `numeral`, `binNum` proven equal, `numeralOf`),
`elem.fab` (generic `Elem<A>`, `Suffix<A>`, `Listed<A>`, `listedAll`), `linear.fab` (`toZero`/
`fromZero`/`plus`/`minus`, `mul` with `Step`/`Zero`/`Cancel`, `times`, `mAdd`/`mMul`/…), `option.fab`
(`Done`, `Settles`), and in `nat.fab`/`natprops.fab` `dbl`, `tri`, `natToIntAcc`, `dblAdd`, `dblInj`,
`mulDbl`, `triDbl`, …. From Day 9: `eqB` and its lemmas (`prop.fab`), `orElse` (`option.fab`), the
walks `allOk`/`pairsOk`/`zipOk` with `allAt`/`pairsAt`/`zipAt` and `nthNext`/`nthBeyond`
(`list.fab`), `shift` (`nat.fab`), and `grid.fab` (`Dir`, `Pos`, `nb`, `nth2` over a `List<List<A>>`,
the grid test `gridOk` with `cellOf`/`facingOf`, the position-aware `gridIx` with `gridIxAt`).
And `parseUnsigned`, `isqrt`, `isqrtF` (`int.fab`). From Day 10: `setNth`, `sumNat`, `sumSet`
(`list.fab`), the order with addition `leqSucc`/`leqPlusSelf`/`leqPlusL`/`leqPlusR` (`natprops.fab`,
N8), and in `grid.fab` `posEq`, `atPos`, `where` and `labelGrid`/`labelAt` (a hint grid laid over
the input, proven to give the input back). From Day 10 part 2: `tab.fab` (`Tab<K, V>`, a search
tree a type can read, routed by an untrusted `Int` code, with `tabFound`: a hit is sound),
`binLeq` + `binLeqSound` (`bin.fab`), `maxN`, `succIf` (`nat.fab`) and their order laws
(`natprops.fab` N9, `plusMono`, `leqOfEq`), `posSound`, `posListEq` + `posListSound` (`grid.fab`).
From Day 11: `reading.fab` (`Read<A>(render, text)`: items with the proof that they print back as
the input's lines, built by `readBack` from an untrusted `guess`; `printsAt`, `textLines`, `word`).
From Day 11 part 2: `steps.fab` (`Steps`, step functions from `Int` to `Int` as a sparse difference
array: `slideBy`, `mirror`, `before`, `since`, `add`, each with its value at every integer),
`intorder.fab` (`IntOrder`: the order laws of `Int` as a hypothesis, tested on a grid), and
`Distinct`, `Counted`, `elemCase` (`elem.fab`).
From Day 12: `paste.fab` (blocks pasted into a `Vec` grid: `paste`, what is at each place, `split` into
block and place, `pasteAssoc`, `moved`/`stepIn`/`stepOver` for a step seen from the blocks), `grid.fab` G6
(`nbP`, `sidePos`, `Four`/`pick`, `allDirs`/`dirIn`), `below` (`nat.fab`), `natprops.fab` N10 (`natEq` and
`natLt` against sums, `LtOr`, `LtCase`, `belowAt`, `mulAssoc`), `sumIs` + `sumIsSound` and `binInt` (`bin.fab`),
`half` (`nat.fab`), `allSome` (`list.fab`), `someInj` and `noneSome` (`option.fab`), `refute` (`prop.fab`), and
`andLI`, `andRI`, `idIsTrueI` (moved to `prop.fab`).
From 2025 Day 1: `iter.fab` (`iter`, a step done n times, with its laws: `iterAdd`, `iterMul`, `iterSame`,
`iterPeriod`, …; `iterLoop` to run it), `digitsText`, `nextDigit`, `prevDigit` (`decimal.fab`).
From its part 2: `iterRounds` (`iter.fab`; p steps that are one big step, `iterPeriod` is a case of it), `write` with
`writeInt`, `digitsIntIs` (`decimal.fab`; a numeral carried along as an `Int`), `plusInt` (`natprops.fab` N11).
From 2025 Day 2: the size of a numeral in `decimal.fab` (`tens`, `numAppend`, `numSplit`, `numBelow`, `leadBig`, `tensOfLeq`:
a number without a leading zero has no more digits than a larger one; `nextNumeral` + `nextNumeralIs`, one more, with a
carry), and `natprops.fab` N12 (`plusComm`, `mulMonoL`, `mulMonoR`, `subBack`, `leqLtAbsurd`, `leqFalse`).
From its part 2: `rangesum.fab` (`Adds(bad, from)[n, s]`: the sum of the numbers in a range with any property `bad : (Nat) -> Prop`, as
a relation that is never run; `oneSum`: it allows one sum; `skipTo`: over a gap without such numbers the sum carries over), a sequence of
digits written k times (`repeatMono`, `repeatMore`, `tensAppend`) and `nextLeads` (`decimal.fab`), `mulMono` (`natprops.fab`).
From 2025 Day 3: `Sub<A>[ys, xs]` (`elem.fab`; some elements of a list in their order, `Keep` or `Leave` for each) with `subReverse`, `digitsLeq` +
`digitsLeqIs` (`decimal.fab`; numerals of equal length compared digit by digit, equal to `natLeq` of their numbers), `natprops.fab` N13 (`ltNotLeq`, `leqAdd`).
From its part 2: `subShorter` (`elem.fab`), `frontSame` (`decimal.fab`; the same digit in front of two numerals keeps their order), `natprops.fab` N14 (`upTo`, `leqSelf`,
`otherWay`, `leqNotLt`: the steps of a proof that something is the largest).
From 2025 Day 4: `howmany.fab` (`HowMany<A>(P, n)`: exactly n things have the property P, as a list of them that is never built; `oneHowMany`: one number only; `fits`, the pigeonhole
principle), `around.fab` (`eight`, `around`, `passes`: a test of an element and its eight neighbours; `countPasses` with `countIs`: one walk counts the positions that pass, proven for every
test and grid), `exactLines` (`reading.fab`; the lines of a grid, where `textLines` would drop blank lines and leading spaces).
From its part 2: `removal.fab` (things removed one at a time by a rule `can(gone, x)`: `Legal`, `Stuck`, `Removed`; if more gone never forbids a removal, `mostRemoved` and `oneRemoved`: every order
ends with the same number; `rounds`: a schedule that is right round by round can be carried out), `allPass` + `allPassAt` (`around.fab`; does every element pass a test with its eight neighbours), `sameHowMany` (`howmany.fab`),
`Or`, `InL`, `InR`, `orCase` (`prop.fab`; "or" of two propositions), `binLt` + `binLtSound` (`bin.fab`), `elemFst`, `elemSnd`, `elemSplit` (`elem.fab`; membership in `appendList`), `posIn` with `posInElem`, `elemPosIn`
(`grid.fab`), `tally` + `tallyLeq` (`list.fab`; how many elements pass a test), `succIfMono` (`natprops.fab`).
From 2025 Day 5: `intervals.fab` (`Ivs[l, h]`, disjoint intervals in a search tree whose indices keep it sorted; `covers` the meaning, `member` the search with
`memberOut`: a miss is sound; `spanned` + `spannedIn`: a range inside one interval; `ivsOf`, a balanced tree from sorted intervals, tested node by node), and `Doc<A>(write, text)` + `readDoc`
(`reading.fab`; printing back with a printer of the whole document, for lines of different kinds), `beforeBlank`, `afterBlank`, and lemmas about `a ? true : b`
(`firstTrue`, `laterTrue`, `neither`, `fstOf`/`sndOf`/`thdOf`/`noneOf`, `bothFalseL`/`bothFalseR`, `falseBy`; `prop.fab`).
From its part 2: the numbers of a tree in `intervals.fab` (`span` with `spanIn`/`inSpan`/`spanCount`/`spanDistinct`; `listOf`, never built, with `listDistinct`
and `coversElem`; `sizeOf` + `sizeIs`: the sum of the widths is the list's length; `blocksOf`, `InBlocks`, `blocksIn`) and the chain test (`linkFrom`/`linked`, generic over the
links, with `linkedIn`: every number of every block is `Within` a link), `distinctAppend` and `dconsOf` (`howmany.fab`), `trueBy`, `oneOf2`, `oneOf3`, `pickTrue`, `pickFalse` (`prop.fab`).
From 2025 Day 6: `pieces.fab` (`pieces(sep, xs)`, a list cut at its separators, `nonEmpty`, `closeAll`: the fold over the pieces; `runPieces`, the same in one pass, a loop,
with `runPiecesIs`/`runPiecesFrom`: they agree for every list and fold), columns and rows in `vec.fab` (`rowsAcross(h, cols)`, a list of columns read across as h rows,
`rowsAcrossFast` + `rowsAcrossFastIs`; `stepAll`, `foldRows`, `foldAcross`: folding the columns one step in every row is folding each row), `appendAssoc`, `foldlAppend` (`list.fab`).
From its part 2: `foldlPush` (a fold that pushes onto a stack is `reverseOnto` of the `map`) and `mapCong` (`list.fab`).
From 2025 Day 7: `reach.fab` (`Reach<A>(start, step)[x]`, the least set closed under rules, never run; `reachIn`: marks closed under the rules hold
at everything reached; `Before` + `reachAll`: marks that each have a marked reason of lower rank are all reached), and `charsOf`/`charsFrom` moved to `reading.fab`.
From its part 2: counting by construction in `howmany.fab` (`singleHowMany`, `mapHowMany` with `Preimage`, `addHowMany`: a singleton, a one-to-one image, a disjoint union),
membership in `map` (`elemMap`, `elemUnmap`, `From`; `elem.fab`), `lenMap` and `nthPast` (`list.fab`; nothing past the end, at `shift(lengthNat(xs), r)`).
From 2025 Day 8: `linked.fab` (`Linked<A>(edge)[a, b]`, the equivalence closure of a relation, never run; `keepTo`/`keepFrom`: what every edge keeps both ways every chain
keeps; `Parent` + `linkedRoot`/`linkedIn`: marks that each have a marked parent of lower rank are all linked to the root), `pairs.fab` (`tallyIs`: `tally` is a `HowMany` of the
positions that pass; `pairAt`/`pairsOf`, `countPairs` + `countPairsIs`: the same for pairs i < j; `tallyAcc`, `countPairsAcc` as loops; `allWith`/`allPairs` with `allWithAt`/`allPairsAt`;
`noneHowMany`, `howManyIs`), `binComplete`, `binEqSym`, `binEqTrans` and `natBin` + `natBinSound` (`bin.fab`), `allIxSome` (`grid.fab`), `natToIntAccIs` (`natprops.fab` N15).
From its part 2: `linkedMap` + `edgeOf` (`linked.fab`; a chain of one relation's edges is a chain of another's), `pairAtMono` (`pairs.fab`; a pair passing a test passes a weaker one),
`numberFrom` + `numberAt` (`list.fab`; each element with its position), `notTrue` exported from `intorder.fab`.
From 2025 Day 9: `largest.fab` (`Largest(P, n)`: n has the property `P : (Nat) -> Prop` and nothing larger has it; `oneLargest`), `apart` (`nat.fab`; |a − b| on `Nat`) with `natprops.fab` N16
(`apartPlus`, `apartSym`, `apartInside`: numbers between two others are no further apart), `apartBin` (unproven) + `apartIs` + `apartIsSound` (`bin.fab`; a difference tested by adding it back),
`Num` moved from 2025 Day 5 to `decimal.fab` (a numeral read once into binary, with the proof), `pickTwo` + `Picked`, `subHead`/`subTail` (`elem.fab`; two places of a list as a `Sub`),
`pairs.fab` P7 (`allWithElem`, `allPairsSub`, `crossAll` + `crossAt`, `anyWith` + `Found` + `anyFound`: tests by element, and a search that gives its witness), and `binLeq` made complete for
numerals with zeros above the top bit (`zeroGe`).
From its part 2: `cycle.fab` (a list as a closed loop: `loopAll`, `loopAny`, `loopXor`, the handshake `loopXorPair`: a parity over the lines
that changes by its ends' sides is the same at both, and congruence lemmas), `rectilinear.fab` (a loop of points along rows and columns:
`onLoop`, `inside` by the even-odd rule, `enclosed`, `Filled`; `boxFilled`: a rectangle no line enters, with an inside tile next to a corner,
is filled; the tests `fillsBox` in binary, proven equal to the specification, `fillsBoxSound`, `notFilled`), `xor` and its laws (`prop.fab`),
the binary order proven complete (`binLeqIs`, `binLtIs`, `binEqIs`: equal to `natLeq`, `natLt`, `natEq`; `bin.fab`), `hintedPairs` + `hintedSub`
(`pairs.fab` P8: every pair with a hint of its own), and `natprops.fab` N17 (`halfLeq`, `halfLt`).
From 2025 Day 10: `cube.fab` (`Cube<V>[n]`, a value at every corner of the n-cube, a total table read by a `Vec<Bool>[n]`: `cubeAt`, `cubeOf` +
`cubeOfAt`, `cubeAll` + `cubeAllAt`: a test at every corner, `cubeTake`: a table from a list in bit-mask order), `Least` + `oneLeast` (`largest.fab`;
"the fewest"), `vecAll` + `vecAllAt` (`vec.fab`; `fable:vec`'s `all` uses `&&`), and `natprops.fab` N18 (`natIsZeroSound`).
From its part 2: `natvec.fab` (vectors of naturals and a 0/1 matrix acting on them: `vadd`, `vhalf`, `vodd`, `vtotal`, `vecEqN` + `vecEqNSound`, `combo`
with its linearity `comboAdd`/`comboZero`/`comboBump`, `lowHalfV`, `oddV`, `childV`; `Subset` + `subsets` + `subsetsAll`: every set of columns with its
sum, built one addition at a time, proven complete), `cube.fab` C4 (`cubeUpdate`, `corners` + `cornersAll`, `cubeGroup` + `cubeGroupIn`: a bucket per
corner, proven to miss nothing), `odd` (`nat.fab`), `natprops.fab` N19 (`lowHalf`, `oddPlusDouble`, `subPlus`, `halfDouble`, `halfFuel`: a measure for
halving), `elemRevOnto` (`elem.fab`).
From 2025 Day 11: `letters.fab` (`Letter`, `La` … `Lz` with the derived `eq` proven sound by computation; `Word`, words of them, with `wordEq` +
`wordSound`/`wordRefl`/`wordApart`, `wordsEq` + `wordsSound`; `wordCode` to route a search, `wordOf` a guess for printing back: names a proof can compare),
`pairs.fab` P9 (`distinctOf`: a pairwise test gives `Distinct`; `AnyOf`, `sumOf`, `unionHowMany`: a union of disjoint parts over a list of distinct keys has
the sum of their counts, the overlap excluded in Leibniz's form).
From its part 2: `howmany.fab` M5 (`Kept(P, t)`, the things with P that pass a `Bool` test; `splitHowMany`: of n, m pass, so n − m fail, the step of
inclusion-exclusion; `keptHowMany`, `keptSame`, `keptSwap`, `distinctFilter`), membership in `filter` (`elemFilter`, `filterIn`, `filterPasses`; `elem.fab`),
and `And` with `andOf`, `andFst`, `andSnd`, `decideBy`, `notBoth` (`prop.fab`).
From 2025 Day 12: the positions of a rectangle in `grid.fab` G7 (`rect(w, h)`, `inRect`, `rectLength`: h · w of them, `rectIn`/`rectInside`: listed exactly
when inside, `rectDistinct`: none twice; with `fits` the pigeonhole principle for a rectangle), `thrice`/`third` (`nat.fab`) and `natprops.fab` N20
(`thirdPlus`: ⌊(3a + d)/3⌋ = a for d < 3, `thriceBelow`, `plusCancelL`).
From 2024 Day 1: `sorted.fab` (`inOrder(le, xs)`, `SameCounts<A>(xs, ys)`: every test counts alike, a rearrangement with no equality;
`sortedUnique`: two lists in order with the same counts are equal, for any partial order; `sortCounts` and `sortInOrder`: `list.fab`'s
`sortBy`, unchanged, gives such a list, the order when `leOf(c)` is total; `countsMap`, `inOrderMap`; `natSortedUnique`, `binCmp` with
`binTotal`, `binInOrder`), `tallyMap` (`list.fab`), and `pushRuns`/`carryRun`/`mergeRuns` exported from `list.fab`.
From its part 2: `sumCounts` (`sorted.fab` S6; lists with the same counts have the same sum of any `g : (A) -> Nat`, by the layer cake),
`sumCong` (`list.fab`), and `natprops.fab` N21 (`eqAbove`, `eqBelow`, `natEqSym`).
From 2024 Day 2: `Decided(b)` with `Passes`/`Fails` (a `Bool` decided with its evidence both ways), `bothCong` and `bothSwap` (`prop.fab`), `Tallied` +
`tallyDecided` (`pairs.fab`; counting the answers of such a test is `tally` of what it decides, as a loop), `sorted.fab` S7 (`inOrder` as a chain test
over any relation: `inOrderLoop` with `inOrderLoopSound`/`inOrderLoopComplete`, `inOrderMapIs`, `inOrderBoth`), `tallyCong` (`list.fab`).
From its part 2: `sorted.fab` S8 (`almostInOrder`: in order with at most one element left out, `decideAlmost` in linear time, `Scan`/`scanChain`, the
theorem `oneOut` for any relation), `removals` + `removalsLength`, `revOntoAppend` (`list.fab` L11), `pairs.fab` P10 (`anyWith` through `map`, an
implication, an `either` and `removals`), and the `Decided` combinators `decideBool`, `decidedOr`, `decidedIff` with lemmas about `either` (`prop.fab`).
From 2024 Day 3: `scan.fab` (`suffixSum(f, xs)`, f at every position summed, the specification of "find every match"; `scan`, a one-pass
state machine with a gain per step, a loop; `ScanLaw` + `ScanEnds`, a potential that accounts for each step; `scanIs`/`scanTotal`: then the pass
is the sum, so a scanner is proven by a case split on its states and the input symbols).
From its part 2: `scan.fab` S3 (`modeSum(set, f, c, xs)`: f at every position with the mode that earlier positions set, the most recent applying;
`ModeLaw` + `ModeMoves`, a second potential, the specification's mode seen from the pass; `modeIs`/`modeTotal`: the pass is that sum).
From 2024 Day 4: `ways.fab` (`Way`, the eight ways in the order of `around.fab`'s `eight`, with `waySound`, `wayIn`, `waysDistinct`; `wayStep`,
`wayOn`; `ringAt` + `ringAtIs`: the ring's neighbour that way is the cell at `wayStep`; `Ray`, a start and a way; `byWays`: counts of positions,
one per way, add up to a count of rays). From its part 2: `wayBack` with `wayBackBack` and `wayReturns` (`ways.fab`; the opposite way, a step
there and back returns).
From 2024 Day 5: `tabFoundSame` + `tabMissApart` (`tab.fab`; a lookup sees its query only through the code and `same`, so after a test that
found every key of a list a miss is sound), `pairs.fab` P11 (`allWithOf`, `allSwap`, `pairsAllOut`/`pairsAllIn`: every pair with every r is every
r at every pair; `decideAllWith`, `decideAllPairs`: decisions per element or pair joined in a loop; `sumWhere` + `Summed` + `sumDecided`: a sum over
the elements that pass a test, computed from decisions).
From its part 2: `sorted.fab` S9 (`forced(eq, ok)`, neighbours equal or the second forced behind the first; `chainUnique`: a list of forced
neighbours is the only list with its counts that `ok` allows, for any relation; `decideInOrder`, the chain test decided from decisions per pair),
`pairs.fab` P12 (`elemCount`, `tallyFound`, `countSkip`: a member and a positive count give each other; `allPairsMapIn`).
From 2024 Day 6: `grid.fab` G8 (`turnRight`, `turnLeft` with `rightLeft`/`leftRight`, `nbReturns`: a step back and forth returns), `sides` +
`sidesIs` (`around.fab`; the four neighbours across the sides out of the eight, the one across side d at `nbP(p, d)`), `condThen` and
`condElse` (`prop.fab`; the branch of `b ? u : v` that a known `b` selects, for a `b` that is an expression).
From its part 2: `grid.fab` G9 (`setAt`, a grid with one cell replaced, with `atSetIs`: what is at every position after it, and its cases
`atSetSame`/`atSetApart`/`atSetHere`), `nthSet` (`list.fab`) and `refill` (`option.fab`), `reach.fab` H4 (`Path`/`Path1` with `pathJoin`, `pathSnoc`,
`pathReach`; `Functional`, a step relation with one step on, and `trapped`: a start that reaches a cycle never ends), and `howmany.fab` M6 (`Verdict`,
holds with a proof, lacks with a refutation, or open; `countVerdicts`: one verdict per place of a list that covers, counted into a `HowMany`).
From 2024 Day 7: `natprops.fab` N22 (`mulZero`, `mulComm`, `quotUnique` + `remZero`: v · n = q · n + r with r < n gives v = q and r = 0, the
uniqueness of division), `sumTried` (`pairs.fab`; `sumDecided` for decisions that may give up, `Option<Decided(f(x))>`).
From its part 2: `natprops.fab` N23 (`divUnique`, `remUnique`: a · m + r = b · m + s with r, s < m gives a = b and r = s), `tensBin` + `tensBinIs`
(`decimal.fab`; 10 to the number of digits, in binary, proven to be `tens`), `bothMono`, `bothCase` (`prop.fab`; a test a flag switches on, `c ? a : false`).
From 2024 Day 8: `whereIn` with `holdsAt` (`grid.fab` G10; `where` misses nothing: every position whose element is there and passes is listed),
`hereIf`, `thereIf` (`elem.fab`; membership in `s ? Cons(y, ys) : ys`).
From its part 2: `nthLt` (`list.fab` L12; a found index is in range), `widest` + `widestAt` (`grid.fab` G11; the longest row, none longer).
From 2024 Day 9: `run.fab` (`Ends<A>(step, done)[a, e]`, a process that steps until it stops, with steps in `Type`; `Forced`, `Stuck` and `endsOne`:
one step per state and none from a stopped one give one end; `SoFar` + `soFarEnds`: the steps so far, as a loop keeps them), `cut.fab` (`firstCut`,
`lastCut`: a cut at the first failing element after only passing ones, or before only passing ones, is in one place; `appendCancel`, `consHead`,
`consTail`, `Snoc` + `snocOf`: a list of length k + 1 as its front and its last element, `revOntoApp`, `allWithRevOnto`).
From its part 2: `maxtree.fab` (`MaxTree<A>(size)[xs]`, a list in a balanced tree indexed by the list, each node with the largest `size` below it;
`leftmost`: the first element of size at least s replaced, as a cut with a smaller front, or a proof that none is; `unsnoc`, `maxTreeOf`),
`natprops.fab` N24 (`capLeq`, `capLt`: a size capped at K against a bound s ≤ K), `pairs.fab` P13 (`allWithFst`, `allWithSnd`, `allWithApp`, `allWithImp`).
From 2024 Day 10: `reach.fab` H5 (`Reversed<A>(step)`, `PathTo`, `pathBack` + `backPath`: a path to a goal is a `Reach` from the goals by the steps turned round),
`pairs.fab` P14 (`Counts<A, K>(F)[ks, n]`, a sum of `HowMany`s over a list of keys as a relation, with `countsOf` and `oneCounts`; `sumOfAcc` + `sumOfAccIs`),
`anyDirs` + `SomeDir` + `anyDirIs` (`grid.fab`; some direction passes, and which).
From its part 2: `grid.fab` G12 (`dirList` with `dirListIn` and `dirsDistinct`: the four directions as a list, complete and without repeats; `nbInj`: two directions
with the same neighbour are one), `noSucc`, `noSucc2` (`natprops.fab` N25: n is not n + 1 nor n + 2).
From 2024 Day 11: `spread.fab` (`spread(f, xs)`, every element replaced by a list at once, `spreadN` n times, `spreadCount`; `spreadNApp`: each
element evolves on its own, and the recurrence `countCons`/`countOne`; `Levels<A>[k]`, a `tab.fab` table per number of steps left, with `levelsOk` +
`levelsSound`: a memo table of counts by (element, steps left), tested against the level below, holds the specification's counts), `iterHom` and
`iterFixed` (`iter.fab`; an iterate of a homomorphism is one, a fixed point stays).
From 2024 Day 12: `forest.fab` (`Under<A>(up)[x, y]`, a forest given by parent pointers, never run; `underRoot`, `underLinked`: a chain of parents
ends at a marked root and is a `Linked` chain; `subtreeHowMany`: sizes that are a node's own count plus its children's, found in slots, are `HowMany`s
of what lies under each node, for any measure), `readorder.fab` (`posBefore`/`posUpTo`, the reading order, with `beforeIrr`, `upToBefore`; `nbBack`;
`whereOnly`: what `where` lists passes), and `sum4.fab` (`addInt`, `binEqInt`, `add4`, `add4Int`: `Int` sums proven through binary, without
`fable:intprops`; `sumOf4`: `sumOf` congruence over the four directions).
From its part 2: `diagonals` with `diagonalsIs`, `diagonalSwap` (`around.fab`; the four diagonal neighbours out of the eight), and `linked.fab` K5
(`firstOne`: if at most one edge leads into each thing, a class of `Linked` has at most one first element). Moved then: `ltDown` to `natprops.fab` (N26), `consHead`
and `consTail` to `list.fab`.
From 2024 Day 13: `cramer.fab` (two linear equations in two unknowns over `Nat`, with no subtraction: `elim`, Cramer's rule with the determinant d given by
ax · by = ay · bx + d; `misses` + `missNever` and `divides` + `dividesOnly`: v · d + low = high has no solution, or only the quotient, tested in binary with hints from
`quotHint`, `remHint`; `trade`: with parallel columns, c of one unknown are worth e of the other, so a goal that undoing a trade keeps holds everywhere once it holds below c).
From its part 2: `decadd.fab` (`plusNum(x, y)`, the sum of two `Num`s written digit by digit with a carry, as a `Num`, with `plusNumIs`: its value is `natAdd` of theirs;
`addLow` + `addLowIs`, the sum last digit first; `low` with `lowReverse`, `reverseLow`: a numeral read from its last digit).
From 2024 Day 14: `wrap.fab` (a circle of `size` places walked one step at a time, `wrapUp`/`wrapDown`, and where n steps lead: `upLands`, x + n = q · size + r, and `downLands`,
r + n = q · size + x, the first one undone; `landsUp`/`landsDown`, the equations as tests in binary with hints `hintUp`/`hintDown`), and `tallybin.fab` (`tallyBin` + `tallyBinIs`: `tally` in binary, as a loop).
From its part 2: `crowd.fab` (`most`, `inSpan`, `coverOk` + `coverSound`: no window of k numbers holds more than half of them, whatever its start, from a chain of a few wider windows; `mostLess`, `tallyMono`),
`someday.fab` (`someBelow` with `someAt`, `noneBelow`, `decideBelow`: "for some number below n" decided with evidence; `everyPeriod`: a test that repeats after p and fails below p fails everywhere; `failsNext`, `leastOf`),
`roundUp`, `roundDown` (`wrap.fab`; size · k steps end where they began).
From 2024 Day 15: `drive.fab` (`Runs<S, I>(step)[s, is, t]`: a list of inputs, one step of a relation for each; `Obeyed` + `heardRuns`, the run so far as a loop keeps it, with no cast at the end; `OneWay` + `runsOne`: one outcome per step gives one end),
`shove.fab` (`Shoved`: a set of places of a grid moved one step together, a rule per place; `shoved` + `shovedOk`, computed from a list; `oneShoved`; `shape` + `gridExt`: grids of one shape with the same at every place are equal).
From its part 2: `explore.fab` (`explore`: a worklist search proven to return exactly the things in a `Reach`, `Explored` with `into` and `outOf`, from a `Graph` (a function that lists the steps) and a bound on how many things
there are, its fuel shown to suffice by the pigeonhole principle; `Same`, `isIn`; `checkAll`: every element passes, with proofs, or one fails).
From 2024 Day 16: `shortest.fab` (`Costs<A>(start, step)[x, n]`, the costs at which a thing can be reached, never run; a table of distances tested at each step: no way costs less than the label, `costsIn` with
`labelUnder`, `atMost`, `underBy`, and some way costs it, `costReal` with the reasons `AtStart`/`Paid`, which need every cost above zero), `laid.fab` (a hint grid laid over a grid and tested with `allPass`, read back at a position: `here`, `round`,
`itemHere`, `sideHere`, `fitsFour`, `fitsHere`; what 2024 Days 6, 10 and 12 each wrote for themselves).
From its part 2: `shortest.fab` D4 (`Via`: a way to x that passes m; `Through`: such a way to a goal; `viaMarkedBy` + `markReal`: marks tested along the tight steps of a table of distances are exactly the things on the
lowest ways), `anyDirOf` (`grid.fab`; a direction that passes makes `anyDirs` true).
From 2024 Day 17: `bitwise.fab` (`pow2`; `Quot`, `Rem`, `IsXor`: a quotient, a remainder and a bitwise exclusive or as types that say what the result is, each with a theorem that one number fits, `oneQuot`, `oneRem`, `oneXor`;
`sameBits`; on `Bin`, `bxor` + `bxorSound` and `shr` + `shrSound`, a shift right whose count may be huge), `emit.fab` (`Emits<S, O>(step, done)[s, os, e]`: a process that says things while it runs, the step a relation to an `Event`;
`Spoken` + `spokenEmits`, the run so far as a loop keeps it, newest first; `emitsOuts`, `emitsLast`: one event per state gives one output and one end).
From its part 2: `leastof.fab` (`leastOf`: the least number with a property, from a list of candidates that holds every number with it and a test that settles each with evidence; `LeastOf`: `LeastIs` with a `Least`,
`NoneHas` with a refutation, or `Undecided`; `ValueIn`).
From 2024 Day 18: `marked.fab` (`blank` + `blankIs`, `markAll` + `markAllIs`: a rectangle with the places of a list marked, and what is at every place afterwards), `walk.fab` (`Walks(free, from, to)`, a step
up, right, down or left at a time; `walkFrom`: breadth-first search and its tests, giving a `Trip`: `Fewest` with a `Least`, `NoWalk` with a refutation, or `Unproven`; labels bound every walk from below, `walkLow`, and a path is the witness, `walkReal`).
From its part 2: `threshold.fab` (`Upward(P)`: a property of numbers that stays once it holds; `leastNext`: it fails at j and holds at j + 1, so j + 1 is the `Least`; `leastZero`; `bisect`, an untrusted binary search for that place),
`walkMore` (`walk.fab`; where more is free, a walk is still a walk), `firstMore` and `firstAll` (`marked.fab`; a place among the first m of a list is among the first n ≥ m, and among all).
From 2024 Day 19: `settled.fab` (`Settled(P)`: a proposition with a proof or a refutation, erased, carried over by `settledBy`; `Tallies<A>(P)[xs, n]`: how many elements of a list have P, repeats included, with `oneTallies`,
and `countSettled`, the count as a loop), `suffixes.fab` (`Suffixes<A>(V)[xs]`: a value about every suffix of a list, the table of a dynamic program from the right, filled in a loop by `suffixesOf`), `trie.fab` (`NonEmpty`, `Compared`, `Trie` with its
meaning `Word`; `trieHas`, `trieOnly`: exactly the words of a list; `front`: does a word stand at the front of a list, with a rest that a `Suffixes` table approves of, decided both ways).
From its part 2: `counted.fab` (`HowManyOf(P)`: a number with an erased `HowMany`; `countAll`: one per key of a list, added up in a loop, with `Counts` as the result), `triecount.fab` (`Neat`: siblings of a trie have different letters, proven of
every `trieOf`; `countFront`: how many words stand at the front of a list, each with the ways to go on, from a `Suffixes` table of counts).
From 2024 Day 20: `distances.fab` (`Distances<A>(free, from)`, a table with the exact distance to every place, `low` for no shorter walk and `real` for a walk as long, from `distancesFrom`, search and tests;
`walkBack`: a walk turned round; `walkJoin`: two in a row; `walkFirst`, `walkOn`), `taxicab.fab` (`taxi`, `anywhere`, `hopLow`, `hopReal`: the fewest steps with no walls; `eitherWay`), `nearpairs.fab` (`nearPairs` + `nearPairsIs`: pairs of places
of two grids that pass a test, counted with a window; `atHowMany`, `windowHowMany`: a sum over a list, or a window of it, as a `HowMany`).
From its part 2: `reachpairs.fab` (`reachPairs` + `reachPairsIs`: the same pairs when the test is a list with one entry per distance, counted by walking outward with no distance computed; `outFrom` + `outHowMany`: such a walk along
any list, `ends`: what is left of the list after each step), `binsub.fab` (`subIs`: `bin.fab`'s `sub` proven when `binLeq` says that it fits; `countdown` + `countdownAt`: room, room − 1, …, the k-th entry bounds b exactly if k + b fits).
From 2024 Day 21: `relay.fab` (`Button`, `typed`: what a pointer types when it is moved by arrows, `None` if it leaves the keys; `Relay`: n such pointers in a row; `spell`: the fewest presses that make the last one type a word, as a `Least`, from prices per pair
of neighbouring buttons that are passed on from pointer to pointer, `Prices`; `typedLow`, the bound from two local tests, `typedReal`, the witness from one route per pair; `listed` + `listedElem`: a list holds every value of a finite type, by computation),
`digitEq` + `digitEqSound` (`decimal.fab`).
From 2024 Day 22: `register.fab` (registers of w bits, `Vec<Bool>[w]`, lowest bit first, and their numbers: `lowBits` a remainder, `regXor` an `IsXor`, `downBy` a `Quot`; `MulMixed`, `DivMixed`: shift, mix in by exclusive or, prune, as sentences
about numbers, computed by `mixUp`, `mixDown`; `upSound` for a number of any length), `xorlinear.fab` (`Linear`: a map that commutes with exclusive or; `columns` + `columnsIs`: it is a matrix of bits; `matrixPower` + `matrixPowerIs`, `leap` + `leapIs`: any
number of steps by squaring).
From its part 2: `lastdigit.fab` (`digitThen(b, d)`: the last digit of 2n + b from that of n; `lastDigit` + `lastDigitIs`: the `Rem` modulo ten; `oneDigit`; `digitThen3`, three bits per look-up), `firsts.fab` (`Trit`; `Sums[n]`: a total for every key of n trits, as a tree;
`addFirsts` + `addFirstsIs`: of a list, the first thing with each key earns its worth, for all keys at once; `topOf`: the largest total with a key and the bound), `regMask`, `holesUp`, `holesDown` with `mixUpBits`, `mixDownBits` (`register.fab` R5; the mixes without
the exclusive ors with 0, so that a step unrolled for one width is proven by `Refl`).
From 2024 Day 23: `byletter.fab` (`ByLetter<V>`, a value for each of the 26 letters as a record: `letterAt` can't miss, `letterPut` + `putAt`; `letters`, all of them; the order `letterLt` with its laws), `product.fab`
(`product(f, xs, ys)`, every x with every y: `productIn`, `productFrom`), `ascending.fab` (`Ascending`, `sameMembers`: two strictly ascending lists with the same members are the same list, so a set has one spelling).
From its part 2: `clique.fab` (`largest`: the largest list of candidates that are all linked, by a branch and bound proven to miss nothing: `OneLargest`, or `TwoLargest` for a tie; `anyLink`; lemmas about `Sub`: `subFilter`, `subPasses`,
`subTrans`, `subWhole`), `inorder.fab` (`ascendingSub`/`subAscending`: the sets of things in xs are its `Sub`s; `eitherWay`, `ascendingOf`, `productUp`), `once.fab` (`lettersOnce`, `productOnce`, moved out of `byletter.fab` and `product.fab`: they load the counting modules).
From 2024 Day 24: `alnum.fab` (`Alnum`, a letter or a digit, for names like `x00`: `alnumEq` with `alnumSound` and `alnumRefl`, `alnumCode` from 0 to 35, `alnumOf`, a guess that computes in types).
From its part 2: `fulladder.fab` (one column of a binary addition: `sumBit`, `carryBit` and `addBit`, the sum bit in front of the rest is the sum, for any integers above; `halfBit` for the lowest
column; `bothSym`, `eitherSym`: the two inputs of a gate in either order).
From 2024 Day 25: `crossing.fab` (`countCross`: how many of all the pairs of two lists have a property, in two nested loops, with a `Tallies` over `product(f, xs, ys)` as the result, a list that is never built;
`talliesAppend`, `talliesMap`: such counts over two lists in a row and over the images of a list).
From 2023 Day 1: `outermost.fab` (`FirstOf`, `LastOf`: the first and the last element of a list that a `read : (A) -> Option<B>` reads as something, as cuts with only `silent` elements on one side; `oneFirst`, `oneLast`: one fits; `outermost`: both with their proofs,
or the proof that nothing can be read), `relsum.fab` (`SumsTo(V)[xs, n]`: the sum of numbers that a relation `V : (A, Int) -> Type` gives to the elements, some of which may have none; `oneSumTo`; `sumValued`, a loop: the sum, or an element without a number and the proof that there is no sum).
From its part 2: `spelled.fab` (`places`: the places of a list, each as the list from there on, with `placeAt`, `placesLength`; `frontIs` + `frontSound`; `Stands`: a word of a table stands at the front of a list, and `readFront`, the look-up,
proven to read it (`readSound`), and to miss none (`readFinds`, `readNone`) if no word of the table begins another, `prefixFree`).
From 2023 Day 2: `part.fab` (a part and the rest: `subRest`, n + (m − n) = m from the test n <= m, and `leqOfSum` back).
From its part 2: `highest.fab` (`highest(w, xs, acc)`, the largest w(x) of a list in binary, a loop, described by its bounds: `highestOut`, `highestIn`: it is at most m exactly when every w(x) is), `sumEvery` (`relsum.fab`; the sum of a relation's numbers when
every element has one: `Has`, `EverySum`).
From 2023 Day 3: `sumover.fab` (`SumOver(P, value, n)`: n is the sum of the values of exactly the things with the property P, a list that is never built; `oneSumOver`: one sum fits; `noneSumOver`, `sameSumOver`, `moreSumOver`: nothing, an equivalent property, one more thing),
`ringmap.fab` (`ringMap(f, g)`: a grid mapped by a function that also sees the eight neighbours, one walk, with `ringMapAt`: what is at every place), `nextplace.fab` (a walk in reading order: what is before the next place, one column on, `nextRight`, or one row on, `nextDown`).
From its part 2: `exactly.fab` (`Exactly(P, f, vs)`: vs are the values f(x) of exactly the things with the property P, each thing once; `noneExactly`, `oneExactly`, `joinExactly`, `sameExactly`, `exactlyLength`), `gridsum.fab` (`gridSum`, a grid of `Int`s added up, a loop; `gridSumIs`: if the number at each
place is the sum over the things at that place, and nothing stands off the grid, it is the `SumOver` of all of them), `backring.fab` (`backRing`: q is around p exactly when p is around q, for `eight`), `singleSumOver`, `addSumOver` (`sumover.fab`; one thing, two disjoint kinds).
From 2023 Day 4: `common.fab` (`InCommon(xs, ys, both)`: both lists exactly the things on two lists, each once; `sameCommon`: all such lists are equally long; `swapCommon`; `placesAmong`: with nothing twice in ys, counting places is counting things; `common`: the program, a loop,
for elements that stand for a value, with a test that is right in both directions, `SameValue`), `padded.fab` (`Padded`: a number with the spaces in front of it, so that aligned columns of any width print back; `samePad` with `samePadSound`, `samePadComplete`, `padsText`, `padsGuess`).
From its part 2: `onward.fab` (`Onward(leads)[xs, js]`: a way through a row of things, each leading to some of those behind it, as a list of steps; `countOnward`: how many ways there are, as a `HowManyOf`, from the last thing to the first, given for each thing the number n of the next things it leads to, `Leads`).
From 2023 Day 5: `allof.fab` (`AllOf(val, P)`: a list that a program builds, with proofs that everything on it has the property P and that everything with P is on it, repeats allowed, elements standing for things by `val`; `nothingHas`, `onlyOne`,
`gather`: what some element of a list is related to, a loop; `recast`; `lowest`: the `Least` of them, or a proof that there is none).
From its part 2: `spans.fab` (`Spans(P)`: the same for numbers in long runs, a list of non-empty half-open spans [lo, hi) with `sound` and `full`: `between`, `recastSpans`, `joinSpans`, `gatherSpans`; `imageSpans`: what a relation makes of them, given for one span;
`outsideSpans`: what is left when a list of blocks, `Window`, is cut out; `slide`: the part on n numbers moved to another place; `lowestSpan`: the `Least`; `placedIn`/`inPlaced`: "k below n places after s" and "in [s, s + n)").
From 2023 Day 6: `bisection.fab` (`turnBetween`: a binary search that returns two neighbours, P false at one and true at the next, with the proofs, `Turn`; structural in the bits of the distance, P need not be monotone), `evener.fab` (`evener`: of two pairs with
the same sum the more even one has the larger product), `stretch.fab` (`stretchHowMany`: a property that holds exactly from a to b, as a `HowMany`), `relproduct.fab` (`ProductOf(V)[xs, n]`, `oneProductOf`, `productEvery`: `relsum.fab` for products).
Days 7–12 import every general helper from there; what stays in a day is about its puzzle. Import from it
before writing a helper again. `lib/README.md` has the full list and what couldn't be copied (the
`Int` laws).

**Missing from the libraries? Write it in `lib/`.** When a day needs something that neither the
release's standard library nor `lib/` has (a function, a data structure such as a grid, a graph,
a queue or a map, a lemma or proven property, a proof-carrying variant of an existing function),
implement it in `lib/`, not in the day. Extend the module it belongs to (a list lemma goes in
`list.fab`, a `Nat` fact in `natprops.fab`), or start a new module when no existing one fits. The
same holds when a `lib/` piece falls short: generalize or extend it in place, and update the days
that use it.

**Which earlier days to rebuild.** An *addition* to `lib/` (a new function, lemma, section or module,
and the import, export and header lines that come with it) changes nothing an earlier day uses: don't
rebuild or re-run those days. Check the new code with `fable check lib/x.fab` and the day that uses
it. **One exception: an addition to a shared module takes stack in the checker from every day that loads the
module** (2024 Day 12 part 2). After one, also `fable check` the days closest to the limit, 2024 Day 9 part 2
and 2024 Day 10 part 2, and put lemmas that few days need in a module of their own. The earlier days' committed plain bundles (`js/partN.js`) then lack the new definitions, since the plain
bundle copies each imported module whole. That is harmless: nothing calls them. `scripts/run.sh` rebuilds a day's
bundles whenever any `lib/*.fab` is newer, so running an earlier day rewrites its `js/`: `git checkout` those files, don't commit them. Only a *change* to
an existing definition (its signature, its body, a lemma's statement or proof) needs the days that
import the module, directly or through another `lib/` module, checked and rebuilt: `/rebuild-days`
(`.claude/commands/rebuild-days.md`). `lib/` is the starting point for additions to the FableScript distribution, so write
it to that standard:
- **general**: generic over the element type where the release allows it, with no puzzle names
  or puzzle-specific assumptions;
- **documented**: the module header says what it provides and which day it comes from, and
  `lib/README.md` lists it in the table and, under "Toward the distribution", what adapting it
  would take;
- **checked with the release**, with every lemma `erased` so that none reaches the JavaScript;
- **certified where cheap**: ship the lemmas that make a function usable in proofs (soundness,
  lengths, what a lookup returns), not only the function.

If a checker limitation stops a piece from being general, write it as generally as the release
allows and note the limitation in `lib/README.md`. The day then imports it from `"../../lib/…"`, and
the day's README still teaches the piece where the day first uses it, with a link to the module.

The two docs share section numbers. Each Hitchhiker section ends with a `More: HANDBOOK §N` line.
To find a section in the handbook, run `grep -n '^## N\.' fablescript/HANDBOOK.md`.
The stdlib source is at `$(dirname $(readlink -f $(which fable)))/../lib/*.fab`. Read it to check
exact signatures.

## Workflow for each day

The detailed order of work is in `recipes/solve-day.md`. The local `/solve-day <year> <day> [part1|part2]`
command (`.claude/commands/`, git-ignored) runs it, and `/rebuild-days [module…]` rebuilds the days that use a `lib/` module
whose existing definitions changed. Summary:

1. Read `YYYY/dayXX/part1.md` (or `part2.md`) and look at the shape of `YYYY/dayXX/input`. Compute a
   reference answer outside FableScript and save the program in `YYYY/dayXX/reference/partN.py`.
2. Work out the example from the puzzle text by hand. Use it as the first test, before the real
   input.
3. Write `YYYY/dayXX/partN.fab`. It takes the input path as its first argument and defaults to
   `YYYY/dayXX/input`.
4. `fable check YYYY/dayXX/partN.fab`, then `fable run YYYY/dayXX/partN.fab YYYY/dayXX/input`.
   Then `scripts/build-js.py YYYY/dayXX` (rebuild after every change to a `.fab`).
   Report compiler and library issues upstream (see the recipe), but never mention the upstream
   issues (numbers, links, tracker) in this repository.
5. Write or extend `YYYY/dayXX/README.md` as the tutorial (see below).
6. Report the answer to the user. **The user submits it.** Part 2 appears only after that.
7. Commit the day's work once the part is implemented and verified. Push only when the user asks.

## Implementation strategy: certified solutions

Work through these steps for every part. `recipes/solve-day.md` has the full order of work.

1. **Specification first.** Write the puzzle's rule as literally as possible, as a total function
   (usually `-> Bool`) that may appear in a type: Day 2's `arrivesFirst` (a walk, one waypoint at a
   time) and `followsTrick`; Day 1's `isTopThree`. A specification should be *obviously* right
   before it is fast, but it also runs as the run-time check, so it must fit the budget (step 5).
   It must talk about the **input**, not about the program's intermediate results: Day 1's first
   certificate checked our own count table, and a counting bug was certified.
2. **Make wrong states unrepresentable.** Pick types so that invalid values can't be built:
   - a finite `data` for a fixed set of values (`Color`), with derived `Eq`/`Finite`;
   - `Nat`, not `Int`, for anything that can't be negative (Day 2's `Bag`); decrease it by matching
     `S(k)`;
   - indexed families for sizes and shapes: `Vec<A>[n]` (Day 1's board), a typed path `Trip[from]`
     whose legs must join (Day 2);
   - a `data` with an `erased` proof field to pair a value with its proof (Day 2's `Leg`).
3. **Choose how each property is established**, preferring the earlier options:
   1. *by construction*, from the types in step 2;
   2. *by computation at compile time*, when the domain is finite: split on every variable and
      let the checker evaluate (Day 2's `distCorrect`, `noTies`);
   3. *by proof*, with lemmas, structural recursion and `Id`, when it is worth the effort.
      A good split: run a cheap test, and prove once that it implies the literal statement
      (Day 4: a clash for every shorter length proves `NoShorter`, "no shorter program works").
      If the literal statement ranges over too much to test (all programs, all paths), write it
      as a Π type into `Prop`, not a `Bool`, and prove it from the cheap test;
   4. *by a run-time certificate*: a **certifying algorithm**. The answer is a proof-carrying
      value, `data Answer(input) { MkAnswer(x, erased ok : IsTrue(spec(input, x))) }`, and
      `whenTrue` produces the proof. A bug then gives a refusal, never a wrong number. Put the
      proof in the *result* (`Option<Answer(input)>`), not only in a parameter of a function
      returning `Int`, whose body nothing checks. Certify what the specification talks about: the
      count itself (Day 3's `SquareCount`), or the board or route that a spec function then turns
      into the number (Day 1's `TopThree` with `product`, Day 2 part 2's `Rearranged` with `travel`).
4. **Keep the algorithm independent of the specification.** If both call the same helper, the
   certificate checks the helper against itself. Day 2 part 2's `firstInBag` walks the cycle
   backwards; `followsTrick` compares distances.
5. **Make it fast: competitive-programming practice.** Advent of Code inputs grow quickly, and a
   naive algorithm stops finishing after the first week. Before writing the algorithm:
   - **Size the input** (`wc`, counts of items, value ranges, a part 2 that says "now 1000 times")
     and set a budget: well under a second for both bundles in node (`scripts/run.sh`).
   - **Estimate the complexity** of the obvious approach in operations (n², n·m, 2ⁿ) and compare it
     with the budget. If it doesn't fit, pick the standard technique that does: a hash set or map
     instead of a search, sorting and two pointers, prefix sums, binary search, BFS/Dijkstra/A* on
     graphs and grids, DP or memoization for overlapping subproblems, union-find, cycle detection
     plus arithmetic for "after 10⁹ steps", coordinate compression, closed-form maths, bit tricks.
   - **The certificate must be cheap too.** It runs at run time, so a brute-force specification
     can cost more than a clever algorithm saves. Day 3 part 2's first spec walked the map for
     each of ~2M lookups and took 1.5 s; a pure balanced search tree (`PosSet`) made it 0.3 s.
     Day 1's first, O(n²) check took 1.5 s at ten times the input; sorting and counting runs made it
     86 ms (at the price of trusting the sort). Prefer checks that are easier than solving: verify a
     witness (a path, an assignment, a cut) instead of searching for one, check local conditions
     of an optimum (each edge relaxed, each choice the trick's), recount in linear time. When even
     that is too slow, prove the property instead, or certify a smaller statement and say in "What
     is *not* proven" what was given up.
   - State the complexity of the algorithm **and** of the checker in the code notes, and measure.
6. **Make proofs free.** Erased proofs must vanish from the JavaScript. Check the emitted code
   (`YYYY/dayXX/js/`): a proof in a built-in Σ pair is *not* erased.
7. **No paper proofs: translate them into FableScript.** Whenever the design relies on an
   argument made in prose (in a comment, the README or the design notes: "a clash rules this
   length out", "this test implies the spec", "the loop keeps this invariant"), that argument is
   a lemma to write as an `erased function`, not a sentence to trust. A paper argument that links
   the run-time check to the specification is the weakest point of a certificate: if it is wrong,
   the program certifies wrong answers. Day 4's first version argued on paper that a clash rules a
   length out, and nothing actually stood in the way of proving it. To translate one:
   - state each step of the argument as a type: a Π type for "for all", `IsTrue`/`IsFalse` for
     `Bool` facts, `Id` for equalities, and write the theorem's type before its proof;
   - if the proof gets stuck on the representation, **change the representation**, not the
     goal: Day 4 replaced `Int` `%` with the printer's own `Nat` counter, and the arithmetic
     argument became a structural induction. The spec must stay obviously the puzzle's rule;
   - prove it with small lemmas over variables (`andL`, `contra`, `byCases`), splitting by
     `if`/`switch`, and explore goals with holes (`?name`, `fable query goal`);
   - only if it is truly impractical (a library axiom is missing, the checker refuses it), keep
     the argument, say so in "What is *not* proven" with the reason, and report the missing piece
     upstream.
8. **Name the trusted base.** Each README ends with "What is *not* proven": the specification
   itself, parsing, the compiler, and nothing else unless a step above explains why. Re-read the
   README and the code comments for "argued", "clearly", "it follows", "on paper": each one is
   either a proof in the `.fab` file or an entry here.
9. **Break it on purpose** and keep what the experiments teach, including the cases where a
   "bug" is harmless (Day 2's "forget to move").

Stay pragmatic. Parsing and heavy I/O can stay in plain effectful code (`-{IO}->`, `Array`,
`HashMap`, `Heap`): that is where the fast algorithm usually lives. Keep the solution fast enough
for the real input (step 5). If a proof would be impractical, say why in the tutorial rather than
faking it, or leaving it as a paper argument (step 7).

The toolbox so far: indexed families (`Vec<A>[n]`, `Fin[n]`; §6, §19), `prop` proofs and
`Id<A>[x, y]` (§9), Π types into `Prop` for "for all" claims and `IsTrue` lemmas proven by case
split (§7, §9; Day 4), refinement by `switch` so impossible cases are omitted (§5), structural
recursion and `decreasing` for totality (§24, §25), `Dec(b)` for decisions with evidence, derived
instances (§16), erasure (§23), an inductive relation as the specification (a `prop` with one
constructor per rule, its values derivations) and induction over derivations against a closed
model (Day 7), a specification over all models proven from a linear-combination certificate,
with an unprovable law as a hypothesis in the answer's type (Day 7 part 2), "fewest" over every
plan from a potential (heights passing a local test bound every plan from below, a witness plan
meets the bound: Day 10), a potential that is partly a stored table, each entry tested by
running the specification's own step (Day 10 part 2), parsing certified by printing back, with the
printer as the grammar (Day 11), a specification that is never run (a list too long to build) with a
theorem that the fast program computes its length, and order laws as a tested hypothesis (Day 11
part 2), induction over a self-similar map with a claim about every pair of border places, a walk cut
into pieces by an inductive family, and the induction hypothesis passed as a function (Day 12), the laws of
"a step done n times" with periodicity among them, a worked example as an indexed table (2025 Day 1), a count
that travels with the state, and examples evaluated through the proven fast program (2025 Day 1 part 2), a sum over
a range as an inductive relation with a proof that it allows one number, and "nothing is missed" from a gap lemma
about two neighbours (2025 Day 2), a specification with the puzzle's rule as a parameter `(Nat) -> Prop`, and a "for all k" from a list
with one entry per k whose end speaks for all larger k (2025 Day 2 part 2), a maximum as a witness and a bound that is a
function, kept as an invariant by each step, so that a total function gives the proven answer with no run-time test (2025 Day 3), a dynamic program as a table indexed by its size, whose entries are
the best choice or a proof that there is none (2025 Day 3 part 2), "how many" as a list of exactly the things with a property, with the list only in the proof (2025 Day 4),
"the order doesn't matter" as a theorem about any rule that a removal never makes worse, and a schedule as a hint whose local test proves what happens over all rounds (2025 Day 4 part 2),
"in none of them" from a search tree whose type keeps it sorted and a test, run once, that it covers every range: a miss is proven sound, a hit needs a witness instead (2025 Day 5), "exactly these" as two halves with two certificates, a list that is a function of a structure with a theorem about its length, and a chain whose links meet as a one-pass test (2025 Day 5 part 2), a one-pass program proven equal to a specification that cuts at separators and reads by rows, from two general fold laws (2025 Day 6), a stack that reads from the right in a pass from the left, and an order that no answer can see held by a pin (2025 Day 6 part 2), the least set closed under rules as an inductive relation, with marks proven exactly that set by a local test in two halves, closed (nothing missing) and a reason of lower rank for each mark (nothing made up) (2025 Day 7), the table of a dynamic program as the certificate, read back as counts of an inductive specification by
singleton, one-to-one image and disjoint union, with an induction on the rows left (2025 Day 7 part 2), connected components as an equivalence closure, with labels
proven to be exactly them by a closed test and a spanning forest of decreasing rank, and "the K closest" as a threshold with exactly K pairs below it (2025 Day 8), "the first threshold at which" as true just above and false at it, with a theorem that it
has one answer, and the same tests run on both sides of it, a spanning tree above and a cut below (2025 Day 8 part 2), a bound over every pair from a test of a few (every element dominated by an element of four short lists, and the
pairs of opposite lists tested), the lists hints that need not even be elements, and a skip in the test proven never to skip a pair the theorem uses (2025 Day 9), "every tile of a rectangle is inside a loop" from one tile and a parity that no
step inside the rectangle changes, by a handshake over the loop's corners, and "no larger pair" from a witness tile outside the loop per pair, each tested once and
refuting every box it lies in, with tests in binary proven *equal* to the specification where a parity needs both answers right (2025 Day 9 part 2),
"the fewest presses" over every plan, repeats and any order included, from a height at every state of a finite system in a table that can't miss (a
`Cube` indexed by the states themselves), zero at the goal and lowered by at most one per step: the search's distances as a potential (2025 Day 10),
"the order doesn't matter" as a theorem (a plan adds the matrix times its counts), a recursion that halves as an induction on the presses with a
measure lemma, the recursion's memo table as the certificate, each state tested against a bucket proven to hold every candidate, and the same table
with "no plan" at the root as a proof that nothing works (2025 Day 10 part 2), the recurrence of a graph certified by a table with a rank per entry (each
output of lower rank, so an induction on the rank replaces the topological order, and a cycle can't pass), each line of the input tested against the table so
that a miss is proven to have no line, and the paths from a device as a union over its outputs, disjoint in Leibniz's form (2025 Day 11), and a certified program reused on transformed
inputs, with a theorem that says what a filtered input's answer means for the original, and counts subtracted by inclusion-exclusion (2025 Day 11 part 2), and a count that is only partly decidable as a proven range, each region a fit (a layout proven for every region with
enough 3 × 3 boxes, or a placement tested cell by cell), a proof that nothing fits (more cells than the rectangle has, by the pigeonhole
principle), or open, with the true count proven to lie between the two ends (2025 Day 12), and "the list in ascending order" as a description (in order, the same counts under
every test) with a theorem that only one list fits it, and a library sort proven after the fact, without changing it (2024 Day 1), and a sum over
a list that depends only on its counts, by the layer cake, and a walk over two sorted lists as a state machine whose states carry the invariant,
proven step by step so that no run-time check is needed (2024 Day 1 part 2), and a count from a test that decides the specification
both ways, a decision with its evidence (`Decided`), since a test that is only sound undercounts unseen, with an "or" of two "for all"s
picked by the first step and two chain tests fused into one (2024 Day 2), and "some deletion works" decided by two tries at the first
failing step, from a theorem that every other deletion keeps that step, for any relation, with the decisions of two directions joined
and carried to the specification along two implications (2024 Day 2 part 2), and "every match in the text" as a sum over every
position of an anchored reader, computed by a one-pass state machine proven equal to it by a potential (what the match begun is still
worth, the specification's reader resumed where the state is), with the restart after a failed match a case of a local law (2024 Day 3), and a mode that earlier positions set, the most
recent applying, as a fold from the left inside that sum, with a second potential, the mode the specification will have once the
toggle begun is read, so that a pass that learns the mode late is proven by local laws, the lag included (2024 Day 3 part 2), and an occurrence of a word as a ray (a start and one of eight ways), counted one way at a time and added up
because a ray names its way, with a property three cells long checked one cell at a time by flags laid over the input, each tested against
its neighbour that way, and an induction from the end of the word unrolled into one lemma per letter (2024 Day 4), and no certificate at all when the property fits in the window of a walk: a
test proven equal to the specification at every position, the specification's reading order turned into the test's by a lemma over independent
`Bool`s (2024 Day 4 part 2), and a search table with no order in its type whose misses are proven, from a test run once that it finds every key
and a lemma that a lookup sees its query only through the code and the key test, with "every rule at every pair" and "every pair with every rule"
exchanged by a theorem for any test (2024 Day 5), and "the right order" as a description that may fit several lists, with the
answer's type proving that every fitting list has the printed sum, from a linear test of the one list built (its neighbours forced) and a
uniqueness theorem for any relation, no transitivity needed, the list itself from an untrusted topological sort steering a proven sort
(2024 Day 5 part 2), and a simulation certified by its own trace: the step at which each state was first met, laid over the map and tested to be
closed under the rules and to give each mark a reason with an earlier step, so the marks are exactly the reachable states (the step numbers
break a made-up circle of marks), with "she never leaves" proven from the same closed marks when none faces off the map (2024 Day 6), and a count over 16,077 maps settled
place by place with a verdict each, the places off her walk by one theorem (every state of the old map is one of the new, from part 1's closed
marks), the others by a walk in jumps from a table of runs tested once, each jump proven step by step in erased code, and a loop from a cycle
of a deterministic system (2024 Day 6 part 2), and a backward search that decides a specification over every placement of operators, the
goal a parameter so that a placement cuts in two at the last number, each step carried along two implications between goals, with division
certified by a hint and the uniqueness of quotient and remainder, so that a nonzero remainder is a refutation (2024 Day 7), and the operator set
as a flag of the specification and the program, its branch placed where it computes away when the flag is down, so that part 1 is the
instance without the new operator and part 2 the one with it, a theorem carrying part 1's verdicts over, and concatenation specified by
its digits and undone as division by a power of ten whose remainder must be the number itself (2024 Day 7 part 2), and "exactly these places" from a hint that names a witness per mark (a pair of antennas, so a mark is justified by the
input and needs no rank), tested in two halves: each mark's pair makes it an antinode, and every pair of the input has its antinode marked or off
the map, walked over a list proven to miss no antenna, with the specification's own equation as a guard where truncated subtraction would
make up a place (2024 Day 8), and "every place of a line" tested one row at a time, the line's column in a row the solution of a linear
equation whose quotient and remainder are a hint, so that the uniqueness of division turns a nonzero remainder into "no place in this
row", with the induction over the rows written once for any row test as a Π type (2024 Day 8 part 2), and a process "do this until that holds"
as a relation (a step is a witness: the cut that the puzzle's sentence describes, with the proofs that it is the right one) with a theorem
that it has one end, which is also the test of the specification's wording, and two pointers with no run-time check at all, proven to be
the process by an invariant that carries the moves so far (2024 Day 9), and a relation with two kinds of step whose wording ("leftmost",
"whole files") is held by the uniqueness theorem, with a search tree indexed by the list it holds, so that a search's cut and a pop are
types the proof uses as they are, its sizes capped at the largest query and the cap kept sound by an invariant (2024 Day 9 part 2), and "the 9s
a trailhead reaches" as the marks of the paths read backwards from each 9 (a `Reach` by reversed steps), tested once for all the 9s by a list
per position, with the heights themselves as the rank that rules out made-up marks, and a sum of counts stated as a relation with a uniqueness
theorem where the sum's congruence can't be proven (2024 Day 10), and "distinct trails" as a relation indexed by the positions a trail passes, so that
trails are lists that can be counted, a dynamic program's table of `Int` counts tested with `===` at every position and read back by an induction on the
levels left, each count a union over the four directions, disjoint because a neighbour names its direction (2024 Day 10 part 2), and a
specification in the puzzle's own terms (digits are text: `showInt`, `substr`, `parseIntStr` compute in types, so the puzzle's whole trace is a pin),
"each stone evolves on its own" as a theorem (a step that replaces every element by a list commutes with `++`, and so do its iterates), and a memo table
by (number, blinks left) as the certificate, a table per level in a family indexed by the level, tested with the specification's own rule against the
level below and read back by an induction on the levels (2024 Day 11), and a part 2 that is part 1 at another parameter, since the number of steps
was a parameter of the specification, the answer's type, the certificate's index and the program from the start, with the specification a list of
2 · 10¹⁴ stones that only types name (2024 Day 11 part 2), and connected components with their sizes from one breadth-first
search: the spanning forest's parent pointers prove the labels exactly the regions, and sizes tested as "mine plus my children's" are proven
to count what lies under each root by a theorem about subtrees, one forest for two measures (the plots and the fenced sides) (2024 Day 12), and
what is counted as a parameter of the whole certificate (a specification `W`, a rule of the test and a law between them), so that part 2 is a
new rule and its law, with straight sections counted by their first fences and a theorem that every section has exactly one (2024 Day 12 part 2), and "as many prizes as possible for the fewest tokens" as two
bounds over every plan of the whole arcade, with a uniqueness theorem for both numbers and two lemmas that carry a verdict per machine ("this way is the cheapest", or "there is
none", each about every pair of presses) into them, Cramer's rule in naturals with every difference written as a sum and the other sign by exchanging the axes, and an exchange
argument as an induction on the presses traded away, for the machines with many winning ways (2024 Day 13), and an input changed before the same certified program
runs on it, the change a function of the specification (numerals added digit by digit, proven), with a theorem that says in the puzzle's words what a changed machine means (2024 Day 13 part 2), and modular arithmetic specified as a walk with a teleport at the edge, the
jump to its end a tested division, and walking back as the same theorem with start and end exchanged (2024 Day 14), and a question the puzzle leaves open made a specification with the evidence for the choice beside it,
"the first second" searched with a verdict per second from two short calendars (one coordinate each, their periods proven), a claim about every window from a chain of wider ones, and "never" as a theorem from the period (2024 Day 14 part 2), and a simulation
proven with no run-time check at all: "everything that is pushed" as a least set, what is where afterwards as a rule per place, a walk proven to find exactly that set, and one outcome per step as the theorem that keeps "nothing moves"
from being allowed too often (2024 Day 15), and a worklist search proven, not tested: its invariant an erased argument (what is done leads to what is done or still to do, all of it reachable, nothing twice), its fuel a count of
all there is, so that running out is a contradiction by the pigeonhole principle, and a part 2 that only adds a rule to a least set because the specification never said "line" (2024 Day 15 part 2), and the lowest cost over every way as a `Least` from an untrusted Dijkstra's table, by
two local conditions: no step leads to more than the label plus its cost, and every label is a lower one plus a cost above zero, so that the labels are their own rank; the same test with no answer proves that there is no way (2024 Day 16), and "on at least one of the best paths" as a relation that remembers one place of the way, with marks laid over the tested table and
asked from both sides: a mark has a reason (a tight step to a mark, below a ceiling that stops the walk), a gap has slack (a strict inequality), so that both sides need only sound tests (2024 Day 16 part 2), and a machine's manual as an
operational semantics (a rule per instruction over naturals, its arithmetic as sentences: a quotient, a remainder, an exclusive or), an interpreter in binary whose every step returns its proof, one output per start as the test of the rules, and a run too
long for the checker replaced by a theorem about what that program prints for every input (2024 Day 17), and an input found backwards from the output it must give: a theorem that takes apart *any* run the rules allow through one round of a loop, a list per output that is proven to miss no input, narrowed with an interpreter
whose registers may be unknown (`Knows`: if it is known, it is right), and the least of the last list, each candidate run for real and refuted by the uniqueness of the output (2024 Day 17 part 2), and the fewest steps to one place from two hints with separate jobs, labels that
only bound from below and one path that is walked, so that no reasons for the labels are needed, with a specification by places and a program on a grid joined by one equation per place (2024 Day 18), and "the first time at which" from two neighbours, by a theorem that the property stays once it holds (a walk past more
obstacles is one past fewer), so that part 1's program, asked twice, settles a claim about every earlier time, at a place that an untrusted binary search found (2024 Day 18 part 2), and
a dynamic program that is total and proven, its table a family over the suffixes whose entries are proofs or refutations, so that a count needs no test at the end, with a trie that three theorems reduce to the list of its words (2024 Day 19), and the same table with a proven count per entry, where counting needs an invariant that finding didn't (no word in the trie twice), so that "it holds exactly these words" is a complete
description for one part and not for the other (2024 Day 19 part 2), and a table that is exact at every place, since a count needs every entry: each label a bound for every walk and the length of some walk, by two local tests, with the distances to
the end from a search at the end and a theorem that turns walks round, a rule that is switched off as a parameter of the walk ("through walls" is a walk where every place is free), and "look only near" as a theorem for any test
that passes near places only (2024 Day 20), and a test made cheap by a table of what may still be left, one entry per distance, proven equal to the sum it replaces, with one outward walk used for the rows and along each row, the counting function a
parameter of the program whose type asks for the proof (2024 Day 20 part 2), and a chain of machines, each steered by the one before, bounded by one lemma used once per machine: a potential whose step costs are the prices of the layer below, and
whose values are the prices of the layer above, with a tested route per pair of keys as the other half, so that sequences of 8 · 10¹⁰ presses exist in the proof only (2024 Day 21), and a part 2 that is one literal, since the length of the chain was an index of the specification, with a second reference of another technique where brute force no longer reaches (2024 Day 21 part 2), and an algebraic law of
the step (it commutes with exclusive or) as the theorem that a fast algorithm rests on: 2000 steps of a generator as a matrix of bits found by squaring, with nothing tested at run time, a specification in numbers and a program in bits joined by one lemma per operation, and the
constants kept as an abstract parameter so that no proof meets 2²⁴ in unary (2024 Day 22), and a table with a total for every key,
its loop's invariant a claim about every key at once (absent keys included, since a look-up is total), "the first time" from a split that keeps the order, the largest entry with a bound over all sequences and nothing tested at run time, and hand-unrolled code proven by `Refl` on unknown bits (2024 Day 22 part 2), and a count of sets as a count of lists in one order, with two theorems that
no set is counted twice and none is left out, a sum over all the names there can be, so that no list made from the input needs a proof, and tables that the proofs know only by the law of writing to them (2024 Day 23), and "the largest, and the only one" from a search that is proven
to miss nothing, by an invariant about every list there is (under the limit, or part of the best), with a tie as a second constructor of the answer, and fuel whose running out is a contradiction (2024 Day 23 part 2), and
the settled state of a circuit as a least relation, with values that carry their derivation (nothing made up, by construction, so the marks need no rank) and one closure test for the rest (nothing missing, one value per wire), and a read-out that may end only
where no later name is in the input (2024 Day 24), and a claim about every input of a circuit (2^90 assignments of bits, a Π type over a function from wires to bits) from a hint that names the wires inside each
bit of an adder, tested by looking its gates up and read back by an induction over the bits, with one value per wire from the wiring alone, and with the puzzle's promise that its solution is the only one named as unproven and tested by enumeration on small instances (2024 Day 24 part 2), and
two descriptions of one rule in the puzzle, one of them the specification (no place filled in both drawings) and the other a theorem by computation (the sum of the heights), with a hand-written table whose entries the checker computes, and a count over the list of all pairs
that two nested loops carry in erased arguments (2024 Day 25), and "the first" and "the last" as cuts of a list, with a theorem that one element fits each, and a partial
specification (a relation that gives some lines no value) whose sum is either proven or proven not to exist, with a theorem per outcome about the text that is printed (2023 Day 1), and the places of a text as
the elements of the list, so that things several characters long that may overlap fit a theorem about single elements, with a look-up table proven unambiguous by a test of the table (2023 Day 1 part 2), and a
theorem about the specification alone (its comparisons hold exactly when a handful and some cubes that stayed make the bag), which refuses mistakes that the program shares with it, and pins at and next to every limit for what a theorem about every bag can't know (2023 Day 2), and
"the fewest of each" as a point that works and is at most every point that works in all directions at once, its existence a theorem, from a maximum described by its bounds (at most m exactly when every element is) (2023 Day 2 part 2), and "the sum of all things with a property" as a list of exactly these things, each once, that only the proof sees, with a loop invariant in the specification's own words (the sum over those that start
before this place in reading order), so that no two recursive functions are ever compared and nothing is tested at run time (2023 Day 3), and things
counted by what is seen of them (several digits of one number around a place), with the place where a number starts as the name that tells whether two digits belong to one number, a list whose type says that it has the values of exactly the things with a property, each once, and a sum over a grid from one statement
per place (2023 Day 3 part 2), and an intersection as a description (exactly the things on both lists, each once) that many lists fit, all equally long, found by a loop whose invariant is "in common means found or still to come", and an accumulator that carries the equation saying what it is, in place of a
proof that two recursive functions agree (2023 Day 4), and copies told apart by their history: what is counted is plain data (how one got there), a relation says which
histories there are, and the number comes from a table over the suffixes, one entry per card, with one loop for the next n entries and for the whole pile (2023 Day 4 part 2), and "all things with a property" as a list with two proofs, nothing made up and nothing missing, put together
by one loop at three levels (the lines of a map, the maps in a row, the seeds), where an empty list that misses nothing is itself the proof that a number isn't mapped (2023 Day 5), and two billion numbers carried through
relations as a few spans, each step saying in its type which numbers they are, so that an end that is off by one is a type error and nothing is tested at run time (2023 Day 5 part 2), and a binary search whose invariant ("no" here, "yes" there) is
all it needs, with no monotonicity and no fuel, and a hill whose two sides are one lemma about more and less even splits, so that two neighbouring tests settle a race of any length (2023 Day 6), and a part 2 that only reads the paper anew, with what is to be ignored kept in the value and ignored by the specification (2023 Day 6 part 2).

### Solution file format (`YYYY/dayXX/partN.fab`)

Follow `2026/day01/part1.fab`:

- A short header: what the part computes, and how to run it on the example and the input.
- A `READING THE CHALLENGE` comment block. It maps the puzzle's key sentences (quoted) to the parts
  of the code that handle them, and notes any assumption the puzzle makes that the program checks
  instead. Don't paste the full puzzle text into the file.
- Above each definition, a `Challenge:` note quoting the sentence that makes it necessary, or
  saying it is a helper the challenge doesn't ask for directly.

- **Style: a function whose body is a single `return` is written with `=`**, not a block:
  `function next(c : Color) -> Color = switch c { … }`, `function more(a : Int, b : Int) -> Bool = a > b`.
  If the header is long, break the line after `=` and indent the expression by two spaces. Use a
  `{ … }` block only when there are several statements.

### Tutorial style (`YYYY/dayXX/README.md`)

- Open with the puzzle in a sentence or two, then the plan.
- Build the solution step by step. Show each code piece, then explain the dependent-types idea it
  uses: what the type guarantees, and what the checker evaluates or refines.
- **Teach the algorithm too, competitive-programming style.** For each technique: the naive
  approach and why it fails, with numbers (input size, operation count, or a measured time); the
  key idea; its complexity; how it is written in FableScript (which structures: `HashMap`,
  `Array`, `Heap`, loops vs. tail recursion); and its pitfalls (off-by-one, overflow-free `Int`,
  key collisions). Also the cost of the certificate, and why it is cheaper than solving (or why
  it isn't, and what that costs).
- Introduce one or two new concepts per day, building on earlier days. Link back to earlier days
  rather than repeating them.
- Point to the relevant `HITCHHIKER-GUIDE.md` / `HANDBOOK.md` sections.
- Teach FableScript too, not only the theory: the syntax and library functions used, the tools
  (`fable check`/`run`/`build --opt`/`query`), the real error messages, and the pitfalls hit.
- End with how to run it, and what to try (e.g. a deliberately broken variant and the error it
  gives).
- The code in the README must match the `.fab` file that actually runs.

## FableScript gotchas we've hit (found with fable 0.48.0)

**Which build.** Every day is checked with the **released** fable 0.48.1 (`0.48.1 (release f37f0fb53,
2026-12-20)`, installed globally); the whole repository moved to it on 2026-12-20, 2026 Days 4–6 included,
which until then needed the development checkout (`fable:intprops`, the `IsTrue` kit in `fable:prop`,
implicit constructor data parameters: 0.48.1 has all three). The move changed one thing in our code:
**a constructor's data parameters are implicit** (below). Rebuilding every day with it moved no answer
or refusal; the one row that changed is Day 2's `cases/not-a-color`, where 0.48.1's `--opt` no longer
miscompiles an early `return` inside a `for` loop. The plain bundles grew by up to 1,300 lines each:
0.48.1 emits every type, `prop`s included, as a stub (`const Elem = (x, xs) => "Elem";`), and copies its
larger stdlib modules whole; the `--opt` bundles hardly changed. The gotchas were found with 0.48.0, and the
headings say so (*The release, 0.48.0 (Day 7)* and on); they were not re-tested one by one with 0.48.1,
so a fixed problem may still be listed, and their examples keep 0.48.0's spelling of constructor calls
(`MkSpot(seed, toNat(p), c, …)`, `Unmet2(…, why, mm, …)`: data parameters first; the code now gives only the
fields). 0.48.1's standard library is much larger (`fable:intprops`,
`fable:natprops`, `fable:listprops`, `fable:elem`, `fable:bin`, `fable:grid`, `fable:intdiv`, …): look there
too before writing a piece in `lib/`.

- `===` is refused on `String` (`cannot unify String with Int`). Use `eq(a, b)` (prelude) or
  `isEmptyStr` (`fable:string`).
- `Int` is a BigInt (exact). Write `5`, never `5n`. `Number` is a double, and the two never mix
  in one operator.
- Every function needs full parameter annotations. If you omit `-> R` the return type is `Unit`.
- `_` is not a name. Every binder must be named, including pattern binders.
- A nullary constructor is a bare value: `Nil`, not `Nil()`.
- Statement `if` outside a loop must `return` on every branch. Use the ternary to produce values.
- `Array`/`HashMap`/`HashSet`/`Heap` operations are all `-{IO}->`, so call them with `!`.
- A function becomes a loop (no stack growth) when its body is a single expression (`= …`) whose
  recursive calls are tail calls. Otherwise use loops or accumulators for long inputs. (A
  recursive call directly under a constructor, like Day 2's `plan`, is also turned into a loop.)
- No nested patterns: `VCons(a, VCons(b, t))` is a parse error. Use nested `switch`es, or the
  total `head`/`tail` from `fable:vec`.
- A statement `switch` whose arms fall through (e.g. each arm only `print`s) is refused outside a
  loop. Use an expression `switch`, e.g. `print(switch x { … })`.
- `showInt` must be imported (`fable:int`). Only `print`, `strcat`, `strlen` and the four
  prelude traits need no import.
- `<`, `>` etc. on an unknown `Int` don't reduce, so e.g. `IsFalse(n < n)` can't be proven. For
  facts like that, check at run time and carry `IsTrue`, or index by `Nat`.
- A proof inside a built-in Σ pair `[n, proof]` is **not** erased: it runs at run time. To make it
  free, use a `data` with an `erased` proof field. Use implicit parameters
  (`data Leg<a, b> { MkLeg(n, erased ok : …) }`): a constructor with forced implicit fields (an
  indexed `Leg[a, b]`) can't be projected with `.n`. Check the output with
  `fable build f.fab -o <scratch>.js`.
- Proof by computation over a finite `data` works: split on each variable with or-patterns
  (`R | O | … => switch b { R | O | … => trivial; }`). Each alternative is checked separately with
  the goal evaluated, and a failing case is named in the error.
- `stringSplit(s, "")` splits a string into its characters.
- `parseIntStr` never fails: a non-digit counts as 0 (`"5x7"` gives 507, `""` gives 0). Guard it with
  a round trip, `eq(showInt(parseIntStr(s)), s)` (Day 1's `parseId`), or use `lib/int.fab`'s
  `parseInt`, which returns `None` for a malformed string (but accepts leading zeros, `"007"`),
  or its `parseUnsigned` (the round trip plus `>= 0`: digits only, no sign, no leading zero).
- A top-level `const` needs a closing `;`. An `=` function body doesn't (`function f(…) -> T = e`).
- `has <Finite>` on an enumeration (`import { Finite } from "fable:finite"`) gives
  `has Finite(Color).all()`, every constructor in declaration order. It computes in types too.
  Derived instances travel with the type across `import`: part 2 needs no re-derive.
- A recursive call at the end of `a && b && f(…)` counts as a tail call: it becomes a loop.
- A count that can't be negative should be a `Nat` field, not `Int`: then a negative value can't
  be written (`cannot unify Int with Nat`). Decrement by matching (`switch n { Z => …; S(k) => … k … }`),
  never by subtracting. Adding/removing one `S` is O(1), so Peano counts are cheap for that.
- **`--opt` miscompiles an early `return` inside a `for` loop** (0.48.0). It treats
  `for (…) { … return None; } return Some(…)` as always returning `Some` and drops the caller's
  `None` arm. Depending on the caller, the optimized JS crashes or silently
  gives a wrong answer where `fable run` is right. **Fixed in 0.48.1**: the row in Day 2's
  `results.md` now says `same`, which is what the kept case is for. The compiler is under active
  development: **don't work around compiler bugs**. Keep the code, add a case in `YYYY/dayXX/cases/`
  that triggers it, and let `results.md` record it (Day 2's `parseProgram`, `cases/not-a-color`).
- For equality on your own `data`, derive it (`data Color { … } has <Eq>`, no import) and use
  `eq(a, b)` instead of comparing hand-written indices. The derived `eq` still reduces in types,
  so proofs by computation go through it.
- A part can reuse another part's code: `export { … }` in `part1.fab`, then
  `import { … } from "./part1.fab"`.
- Use typed holes (`?name`) and `fable query goal file.fab@?name` to explore a goal.
- A size learned at run time goes in an explicit field that a later field's type names:
  `data Forest { MkForest(n : Nat, rows : Vec<Vec<Cell>[n]>[n]) }` (Day 3, a square map). `.n`
  and `.rows` project fine, unlike forced implicit fields:
  `forest.rows : Vec<Vec<Cell>[forest.n]>[forest.n]`. The same `toVec` checks rows and columns.
- A local variable or parameter may shadow an imported function (`let all = 0` next to
  `fable:list`'s `all`): the local name hides the import only in its own scope.
- `fable:vec`'s `fromList` gives `Vec<A>[lengthNat(xs)]`, not `Vec<A>[w]` for a `w` you already
  have. `lib/vec.fab`'s `fromListExact(w : Nat, xs) -> Option<Vec<A>[w]>` recurses on `w`: no
  length proof needed (Day 3 wrote it as `toVec`).
- `fable:list`'s `zip` stops at the shorter list (use it for "c and c + k inside the row");
  `fable:vec`'s `zip`/`zipWith` can't, since both sides share the index.
- Inside a loop, a statement `switch` arm may fall through, even as an empty block
  (`Ground => { }`).
- An **expression** `switch` arm can't be a block: `T => { const x = 1; return x; };` is
  ``parse error: expected `|` between tags, or `}` to close the variant type`` (the `{` is read
  as a variant type). Move the block into a helper function, or use a statement `switch`.
- **Put the proof in the result, not only in a parameter.** A gate function
  `certified(…, erased ok : IsTrue(spec)) -> Int = n` compiles with the body `n + 1`. Return a
  `data Count(forest : Forest) { MkCount(n : Int, erased ok : IsTrue(… n … forest …)) }` instead:
  a value parameter and an erased field, both gone from the JS (`MkCount = (n) => …`), and
  `count.n` projects. Day 3.
- A type's value parameter may be a function: `data BestThree(better : (Int, Int) -> Bool, ids : List<Int>)`
  (Day 1 part 2). A function that takes an `Option<BestThree(better, ids)>` must take `better` and
  `ids` too, so they are in scope for its type.
- A specification needs fast lookup but `Array`/`HashMap`/`HashSet` are `-{IO}->`: build a pure
  balanced search tree (Day 3 part 2's `PosSet`), built from a *sorted* list with a stack of
  perfect trees, merging equal heights like a binary carry (`carry`, `stackUp`, `foldStack`):
  structural, no measure needed.
- **`decreasing (m)`** (HANDBOOK §24, after the return type) proves termination the size-change
  checker can't see. It accepts structural descent and `Int` descent like `n - 1` or `n - 2` under
  a lower-bound guard (`if (n <= 0) { return …; }`; without the guard it is refused). It refuses
  halving (`n / 2`, `idiv(n, 2)`) and descent through a call (`length(rest) < length(xs)`). For
  divide and conquer, measure a budget that drops by one per level: Day 1's
  `msort(fuel, xs) decreasing (fuel)`, started at `length(xs)`.
- `fable:list`'s `sort`/`sortBy` can't be reached from a type: `totality error: … it reaches
  `sortBy`, whose recursion has no argument that gets structurally smaller`. Use Day 1's
  `sortInts` (merge sort with a `decreasing (fuel)` budget).
- `Array`, `HashMap` (and `String`, `Map`, …) are builtin type names: import only their functions.
  `import { Array, arrayFill } from "fable:array"` is refused with the misleading
  `` scope error: `Array` is a reserved builtin name and cannot be bound by an import alias ``
  (there is no alias). Day 4.
- A non-empty `Vec<A>[S(k)]` needs only the `VCons` arm in a `switch` (§5): the type of the
  printer program in Day 4 (`data Program { MkProgram(k : Nat, ins : Vec<Color>[S(k)]) }`) makes
  "zero instructions" unwritable. Build one from a list with `VCons(c, fromList(rest))` and
  `k = lengthNat(rest)`: the types line up with no proof.
- **Proving with `IsTrue`** (Day 4's section 4): `Bool` has no constructors, so
  `switch x { true => … }` is `` coverage error: `true` is not a constructor ``. Split with
  `if (x)` on a `Bool` *variable* (it refines the goal per branch), and close an `IsTrue(false)`
  hypothesis with `switch p { }`. Write small lemmas over variables (`andL`, `andR`, `orFalse`,
  `contra`, `byCases`) and call them with the real expressions. Soundness of a derived `eq` is a
  proof by computation (`colorSound`, 36 cases with or-patterns).
- A universally quantified claim is a Π type into `Prop`:
  `function NoShorter(code, k) -> Prop = (j : Nat, …, ins : Vec<Color>[S(j)]) -> IsFalse(…)`. A
  proof is an `erased function` returning a lambda. It can be an `erased` field of a `data`.
- Prefer representations that make the proof structural: Day 4 replaced `d % q === 0` on `Int`
  with the printer's own `Nat` counter, and "the same instruction" became `natEq(t, s)`.
- **Checker problem (0.48.0):** after a `switch` refines a hypothesis to `IsTrue(true && y)`, it is
  not accepted as `IsTrue(y)` (it is accepted without the `switch`), and the error prints the
  *unrefined* type. `fable query goal` on a hole shows the refined one. Workaround: split the
  `&&` with `andL`/`andR` before the `switch` (Day 4's `noClash`/`noClashAt`).
- A list of certified values: an inductive family indexed by the input list,
  `data Plan[codes] { Done -> Plan[Nil] | Next<code, rest>(prog, erased …, more : Plan[rest]) -> Plan[Cons(code, rest)] }`.
  Build it back to front in a **tail call** over the reversed list, indexed by
  `revOnto(back, done)` (Day 4's `certifyBack`), then cast with a reverse-twice lemma. Plain
  recursion overflowed node's stack at ~12,000 elements, and recursing inside `whenTrue` callbacks
  overflowed `fable run` at 4,000.
- A run-time value can't be transported along an **erased** `Id` (`` quantity error: `same` is
  erased (0 runtime uses) but is used 1 time ``), and the library's `substInt`/`substBool` are
  erased. Make the equality lemma an ordinary function (Day 4's `revRev`: a loop returning `Refl`).
- **`fable:nat`'s `natToInt` overflows node's stack** around 10,000 (`1 + natToInt(p)` is not a
  tail call). Count with an accumulator, `countNat(n, acc)` (Day 4's `size`). `intToNat` is fine.
- **A file name starting with a digit breaks `fable run` and the plain build** (0.48.0) when the
  file defines a function that an imported module also defines: the local one is prefixed with
  the file name (`6-x…$m$tryLength`), not a JS identifier, and the only message is
  `Invalid or unexpected token`. `--opt` works. Name scratch variants `v6-…`, not `6-…`.
- **Rewriting with an equation about an expression.** `if`/`switch` refine only variables. Prove
  `Id<Bool>[natEq(n, k), false]` by induction, then `cong((c : Bool) => c ? Z : S(n), eqn)`: the
  checker unfolds `nextSlot(n, k)` to that lambda applied to `natEq(n, k)`. Chain equalities with
  `fable:id`'s `trans`/`cong` (implicit endpoints). Day 4 part 2's `stepUp`.
- **Periodicity without arithmetic** (Day 4 part 2): for a step function iterated by `stepN`,
  prove "one step first or last" (`stepLast`), then "n and a steps commute" (`stepSwap`), then
  the period from 0 only (`backToStart`); `stepSwap` carries it to every reachable state. No
  `+`, `-` or commutativity lemmas needed.
- **A witness per case of a "for all"**: a `Nat`-walk witness (`MkClash(a, m)`: spot a and the
  spot S(m) periods on, found by dropping, not by `natMul`) is cheap to check and keeps the proof
  structural. Day 4 part 2: part 1's program took 7.4 s on the long barcode, part 2's 0.27 s.
- `lower` and `lift` are reserved builtin names: a binder `lower` is
  `` type error: `lower` is a reserved builtin name and cannot be redefined `` (`lift` likewise;
  Day 7 renamed its lemma `widen`).
- A `HashSet<Int>` key `r * width + c` is unique only for `0 <= c < width`: bounds-check every
  looked-up point that can lie off the map (Day 3 part 2's `treeAt`).
- `import { answer as alignedAnswer } from "./part1.fab"` reuses a function whose name the
  importing file also defines.
- **An elided implicit in a hypothesis loops the checker** (0.48.0). After `switch xs` refines
  a hypothesis `IsTrue(f(x, xs))`, where `f<A>` or `f<n : Nat>` has its implicit left to inference,
  converting it to its unfolding ends in `budget error: conversion nested too deeply` (any
  `--force-depth`). `fable:list`'s `any`/`all` included. Write the supply in the hypothesis
  (`IsTrue(any<Int>(p, xs))`), or make the parameter explicit and `erased` (Day 5's
  `data Entry(n : Nat)`, `listed(erased n : Nat, …)`, gone from the JS). An implicit index the
  `switch` refines (`allLead<k : Nat>` over `Vec<_>[k]`) is fine, and so is one fixed by an
  argument's type (`inTrie<d : Nat>(x, t : Trie[d])`, Day 5 part 2).
- **A `switch` on a projection `e.left` refines only the goal** (0.48.0), not hypotheses that
  name `e.left`, and a hypothesis about a sibling `e.v` then stops converting with `e.v`
  (`` … these print alike, but they part at `e.v` ``). `switch e { MkE(v, left) => switch left … }`
  doesn't refine them either. State the test over the fields
  (`closedFrom(…, w : Int, left : Nat)`), let the caller project, and split the variable. Day 5.
- To rewrite with `Id<Int>[a, b]` (`switch same { Refl => … }`), `a` and `b` must be variables:
  move the fact in a small helper that takes them as parameters (Day 5's `along`).
- `eqSound(a, b, isTrueId(a === b, h))` (`fable:intprops`, `fable:prop`) turns a run-time
  `IsTrue(a === b)` on `Int` into `Id<Int>[a, b]`. Linear `Int` arithmetic then converts by
  itself, so `cong`/`trans` chains need no ring lemmas (Day 5's `addExact`).
- `fable:prop` (0.48.0) has the `IsTrue` kit: `andL`, `andR`, `andI`, `orElim`, `orFalse`,
  `andFalseBy`, `bothWays`, `contraT`, `byCases`, `isTrueId`, `idIsTrue`. Import them; only
  `||` introduction (`orL`, `orR`) is missing.
- **`stringSplit` is total but not evaluated in types**, even on literals. `showInt`,
  `parseIntStr`, `strcat`, `substr`, `strlen` and `joinWith` are. A compile-time example
  (`const ex : IsTrue(press(…) === 1353 && …) = trivial;`) can't go through `stringSplit`.
- A recursive call that passes a fresh `Nil` where the matched argument already is `Nil`
  (`addOct(Nil, yr, …)` in the `xs = Nil` arm) is refused by the totality checker: pass the
  variable itself (`addOct(xs, yr, …)`).
- `decreasing` refuses `v / 8`, so a base conversion by division can't be named in a type. Day 5
  builds octal from the decimal digits with Horner's rule over `data Oct8 { O0 | … | O7 }`:
  structural, and proven exact.
- **An inferred ternary with a nullary constructor is refused** (0.48.0):
  `switch (b ? Some(0) : None) { … }` is `cannot unify Option<Int> with <A> -> Option<A>` (`Nil`
  likewise). It is fine where the type is known (a function's return, an annotated `const`, an
  argument). Annotate, or write `None<Int>`.
- **An index inside a certificate needs only soundness.** For a closure test with many lookups,
  build a pure index (Day 5 part 2's bit trie `data Trie[d : Nat]`, depth in the type) and prove
  only "what `find` finds was inserted", against a routing-free `inTrie`. A routing bug then
  only makes lookups miss: a refusal, not a wrong answer, and no `%`/`/` facts are needed.
- To split a proof on a computed `Bool` (`key % 2 === 0`), make it a parameter of a helper
  (`insertBy(low : Bool, …)`, `findBy`) and split with `if (low)` in the helper's proof: an `if`
  on the expression itself refines nothing.
- `fable:prop`'s `orElim` drops only the **left** disjunct. Order a lemma's disjunction so the
  side to discard comes first, or write `orCases` (case analysis on `||`, via `byCases`).
- `fable:intprops`' order lemmas (`ltTrans`, `neqOfLt`, `eqSymFalse`) take and give
  `Id<Bool>[…, true/false]`: convert with `isTrueId`/`idIsTrue`, and with a small `falseOf` for
  `Id<Bool>[b, false]`. `neqOfLt(x, y, …)` is about `x === y`; for `y === x` add `eqSymFalse`.
- **Distinct in O(k):** sort, check strictly ascending neighbours (`below`, `ascending`), and prove
  that it implies the O(k²) "not listed further down" (Day 5 part 2's `notListed`, `distinctOf`).
  The sort stays untrusted: the check runs on its output.

- **An index fixes a length, not the elements.** `mid(j, tail(tail(v)))` type-checks as well as
  `mid(j, init(tail(v)))` (both give `Vec<A>[Side(j)]`) and picks the wrong light. A compile-time
  example (`const exampleChecks : IsTrue(… middle(examplePicture) === 6) = trivial;`) pins the
  meaning (Day 6).
- **Write the size function the recursion needs.** For an odd side use your own
  `double(S(j)) = S(S(double(j)))` and `Side(k) = S(double(k))`. `fable:nat`'s `natAdd` recurses
  on its left argument, so with `S(natAdd(k, k))` the step `init(tail(v))` is refused:
  `cannot unify Vec<A>[natAdd(j, S(j))] with Vec<A>[S(natAdd(j, j))]` (Day 6's `mid`).
- `HashSet` is *not* a builtin type name, unlike `Array` and `HashMap`: a signature that names
  `HashSet<Int>` needs `import { HashSet, … } from "fable:hashset"`, else
  `` scope error: `HashSet` is not in scope here — it is defined in another module but not imported ``.
- **Distinct by an injective lookup** (Day 6): number the list, store `(x, i)` in any pure map, and
  test `lookup(x) === i` for each entry. A lookup is a function, so equal entries would get equal
  numbers: the test proves `distinct` with no sort and no soundness lemma for the map
  (`numbered`, `distinctOf`). Rewrite with `eqSound` + `switch same { Refl => … }` on variables,
  then `cong((z : Int) => z < i, …)` and `ltIrr`.
- A "hidden structure" answer (the grid isn't in the input) is certified by the structure:
  `data Answer(m) { MkAnswer(grid : Layout, erased ok : IsTrue(unfolds(m, grid))) }`, and the
  number is a spec function of it (`middle(answer.grid)`). Make degenerate witnesses
  unrepresentable (a non-empty `Manual`, so the one-cell layout is refused: `oneCellRefused`).

- **Constructors take their data parameters implicitly** (0.48.1, and the development checkout of
  2026-12-09; in 0.48.0 they were explicit, and every day from 2026 Day 7 to 2024 Day 8 was written so
  before the move). `MkAnswer(m, g, ok)` for `data Answer(m : Manual) { MkAnswer(…) }`
  is ``a constructor's data parameter is not written among its arguments: `m` is implicit, …
  drop the argument `m` written for it, or supply it as `<m>` before the fields``. Write
  `MkAnswer(g, ok)`. A pattern binds only the fields, as before. **`<…>` is positional over every
  implicit, type parameters first**: for `data AnyOf<A, K>(F, ks, x)`, `MkAnyOf<A, K, F, ks, x>(k, m, h)`;
  `MkC<isPos>(…)` for `data C<A>(p)` is ``cannot unify (Int) -> Bool with Type``. Inference fails for a
  predicate parameter that only occurs applied in a field's type (`h : F(k)(x)`): ``cannot unify
  AnyOf<A, K>(?F, Cons<K>(k, ?t), ?x) with …``, so such calls write the implicits out (`lib/pairs.fab`,
  `lib/ways.fab`; three calls in all of `lib/` and the days).
- A Π type whose result is an `Id<…>` lives in `Type`: `function Settled(…) -> Prop = (…) -> Id<…>[…]`
  is `cannot unify Type with Prop`. Write `-> Type` (Day 6 part 2). Into `IsTrue`/`IsFalse` it
  is a `Prop` (Day 4's `NoShorter`).
- **A `switch`-refined hypothesis is accepted only as written, not at its unfolding** (the
  same problem as the `IsTrue(true && y)` one above, through a plain call). After
  `switch pl { MkPlacement(t, dx, dy) => … }`, `andL(…, h)` on `h : IsTrue(at(placeAt(pl, o), a1))`
  is refused, whether the called function reads `pl.dx` or matches. Pass `h` to a helper whose
  hypothesis is the refined call with the fields as parameters
  (`forcedAt(t, dx, dy, c, a1, h : IsTrue(at(placeAt(MkPlacement(t, dx, dy), Some(c)), a1)))`);
  there it unfolds normally.
- **A "for all" over an infinite domain from a finite test** (Day 6 part 2): reduce the infinite
  part with a lemma (any shift that puts light 1 on its point is *the* shift:
  `cong((z : Int) => z - u, eqSound(…))` gives `Id<Int>[d, a - u]`), then test the finite part
  over `has Finite(T).all()` and read the test back by induction, with a coverage lemma by
  computation (`switch t { A | B | … => trivial; }` for `IsTrue(turnIn(t, allTurns()))`) and a
  soundness lemma for the derived `eq` (64 cases, `Refl` or `switch h { }`).
- Keep a trusted table small: build the eight turns from two one-line moves (`quarter`, `flip`)
  and let the compiler check that they are eight different moves (`apart(images(allTurns(), p))`
  for a point with no symmetry). A typo in the table is then a compile error.
- **Pin the read-out after the proof.** The function that turns a certified value into the
  printed answer (`coordinates`, `middle`) is checked by nothing. Build a whole certified value
  for the example at compile time (`MkPlaced(MkAnswer(examplePicture, trivial), F1, trivial,
  settled(…, trivial))`, every proof computed) and check the read-out on it (Day 6 part 2's
  `exampleAnswered`).
- `fable run f.fab -1,0` is ``unrecognised option `-1,0` ``: arguments of the program go after
  `--` (`fable run f.fab -- input -1,0`). Node bundles take them as they are.

Working input skeleton:

```fable
import { readText } from "fable:fs"
import { args } from "fable:env"
import { stringSplit, trim, isEmptyStr } from "fable:string"
import { parseIntStr } from "fable:int"
import { List, Cons, Nil } from "fable:list"
import { Option, None, Some } from "fable:option"

effect function main() -{IO}-> Unit {
  const path = switch args()! { Cons(p, rest) => p; Nil => "2026/day01/input"; };
  const txt = switch readText(path)! { Some(t) => t; None => ""; };
  const lines = stringSplit(txt, "\n");   // last element may be "" (trailing newline)
  // ...
}
```

### The release, 0.48.0 (Day 7)

- **No `fable:intprops`, and `fable:prop` has only `IsTrue`, `IsFalse`, `trivial`, `whenTrue`,
  `whenFalse`, `whenTrueElse`.** `andL`/`andR`/`mp` are in `lib/prop.fab`. Nothing turns
  `IsTrue(a === b)` on `Int` (or `eq` on `String`) into an `Id`. A proof that compares two
  computed numbers needs a structural number type: binary `Bits` (`lib/bits.fab`, from Day 7),
  whose equality is proven sound by induction, with `add`/`sub`/`half` proven exact against `toInt`.
- **`&&` doesn't reduce in a type when an operand is unknown**: `IsTrue(false && b)` is not
  `Absurd` (`switch h { }` is refused with `coverage error: empty switch: …`), and
  `IsTrue(true && b)` is not `IsTrue(b)`. Define `both(a, b) = a ? b : false` (and
  `implies(a, b) = a ? b : true`) and use them in every `Bool` a proof splits. A recursive call
  in a ternary arm (`c ? allClosed(…) : false`) is still a loop.
- **`parseIntStr` reads a leading `-`**, so Day 1's round trip alone accepts `"-1"`: `+-1`
  passed as an offset. For unsigned digits add `parseIntStr(s) >= 0` (`lib/int.fab`'s `parseUnsigned`, from Day 7). A name
  check by spelling back can let a non-letter through too, when the encoder maps every unknown
  character to one code: test the character range directly (`capitals`).
- **A `switch` on a proof of an indexed `prop` (an `Elem`, a derivation) refines the goal, not
  a hypothesis** that mentions its indices. The same holds for a `switch p { MkP(x, y) => … }`
  when the hypothesis reads `p` through a projection (`p.x`). A `switch` on a variable *does*
  refine a hypothesis whose function matches on it (`bitsSound`'s `h`), and so does `if (a)`
  for `h : IsTrue(both(a, b))` (with `&&` it fails, but because of `&&`). The fix is the
  **goal lambda**: take the hypothesis as an argument of the goal,
  `-> (h : IsTrue(posEq(a, b))) -> Id<Pos>[a, b]`, and return `(h) => …` from each branch
  (Day 7's `posSoundBy`, `closedOf`, `agrees`). Rewriting along an `Id` the same way:
  `transport<A, x, y>(P, e) -> (h : P(x)) -> P(y) = switch e { Refl => (h) => h; }` (`lib/id.fab`).
- **Linear `Int` arithmetic converts in the release too.** `cong((z : Int) => 2 * z + 1, ih)` meets
  a goal `Id<Int>[2 * t + 1, (2 * a + 1) + (2 * b + 1) + 1]` with no ring lemmas (Day 7's
  `addExact`, `subExact`).
- **An indexed `prop`'s constructors bind its indices**: `Here<x : Instr, t : List<Instr>>() ->
  Elem[x, Cons(x, t)]`. Without `x` in the binder list: `scope error: unbound variable: x`.
- **A `const` read by a function reached from an earlier `const`'s initializer** is refused:
  `` `fuel5` is not established yet: initializing `shovel` calls `nameOf`, which reaches
  `lettersOf`, whose body reads `fuel5` before its own `const` has run ``. Declare it above.
- **No default for an `Array` of proof-carrying values**: `arrayGetOr(listed, k, d)` needs a
  `d : Listed(ins)`, which needs a membership proof. Use `arrayGet` (an `Option`).
- **A data parameter used only in types** can be `erased` in a function's signature
  (`viaFrom(erased ins : List<Instr>, …)`), and disappears from the JavaScript. If the function
  runs a test over it (`allClosed(…, ins)`), it is `` quantity error: `ins` is erased (0 runtime
  uses) but is used between 0 and many times ``.
- **A recursion as deep as a derivation overflows node's stack** (Day 7: 3,000 steps). Build
  proof-carrying values in a topological order instead, with a memo array (the worklist's
  placing order: `deriveAll`).
- **Membership without equality**: `prop Elem<A>[x, xs] { Here … | There … }`, and every element
  with its proof from one loop carrying an erased `Suffix<A>(xs)[t]` (`listedAll`, `widen`, now
  generic in `lib/elem.fab`; `A` is inferred at each use: `Elem[At(n, p), ins]`).
  A test over the list holds at each member by induction on `Elem` (`closedOf`).
- **Proof by linear combination** (Day 7 part 2). The release normalizes linear `Int` sums with
  literal coefficients; a product of two unknowns is an opaque atom (`k * (a + b)` is not
  distributed). Prove `Id<Int>[G1, G2]` as `fromZero(G1, G2, plus(minus(toZero(e1), toZero(e2)), …))`
  with `toZero(e : Id[a, b]) : Id[a - b, 0]`, `fromZero`, `plus`, `minus` (four one-liners). If
  the combination is wrong, the error prints both sides as sums of atoms: count them.
- **No `Int` cancellation, distributivity or order in the release.** Multiply by a `Nat` through
  a *parameter* `mul : (Nat, Int) -> Int` with laws `Step(mul)`, `Zero(mul)` as further
  parameters, and prove `mAdd`/`mMul`/`mSub` by induction; `times` satisfies both laws by
  `Refl`. What can't be proven ((k + 1)·d = 0 ⇒ d = 0) goes in the answer's type as a hypothesis,
  `erased forced : (c : Cancel(times)) -> Forced(…)`, and first in "What is *not* proven".
- **Checker loop on two stuck calls of one recursive function** (0.48.0, also the dev checkout):
  `times(j, u) + times(j, v)` vs its swap, or `Id<Int>[times(S(k), a), times(S(k), b)]` reached
  through a definition (even `c : Cancel(times)` returned as itself), gives `budget error:
  definitions force too deeply (force budget 103)`; `--force-depth=1000` (with `=`) only
  overflows the stack. Different stuck naturals, one atom, or a non-recursive function are fine.
  Keep `mul` abstract and instantiate with `times` only in types that mention it once (state
  laws against zero: `Id<Int>[mul(S(k), d), 0]`).
- **An applied function parameter whose result is a Π type into a proposition can't be handed
  on in an erased position**: with `F(v) = (w : Int) -> Id<Int>[w, v]` and `p : (c : Int) -> F(v)`,
  `take(v, p(c))` is ``totality error: `p` is applied inside a value handed at … but is not a
  named definition (a parameter, a projected local, …)`` (the parenthetical lists what `p` *is*).
  The same holds for a projected field (`a.pinned(c)`, Day 7 part 2). Eta-expand:
  `take(v, (w) => p(c)(w))` is accepted. Day 7 part 2 stores the consequence as its own field
  (`forced`) instead.
- **Splitting on a computed `Bool` in a proof**: pass it as a variable `s` with
  `e : Id<Bool>[nameEq(m, n), s]` (the caller passes `nameEq(m, n)` and `Refl`), split with
  `if (s)`, and recover `IsTrue(nameEq(m, n))` with `idIsTrue(b, e : Id<Bool>[b, true])` (`lib/prop.fab`)
  (Day 7 part 2's `insertBy`, `onlyBy`).
- **The `Unit` value is `{}`** (the empty record, HANDBOOK §11): `return {};`. `return;` is
  ``parse error: `;` cannot begin an expression``, and `return ();` is refused with "`()` is not
  the unit". So a `-> Unit` effect function whose statement `if` must return on both arms
  writes `if (…) { …; return {}; }` (Day 7's `store`).
- `===` on `Bool` is refused (`cannot unify Bool with Int`): write `u ? v : !v`.
- **A certificate's world can be any fitting one** (Day 7 part 2's `twoWorlds`): when the
  claim is "every model agrees on X", a second model from the plain code cancels the unknown
  constant, so the constant is never computed. It also shows the claim isn't empty. Check
  first that such a model exists: Day 7's whole input has none in natural numbers.

### The release, 0.48.0 (Day 8)

- **`fable:list`'s `nth`, `take` and `drop` count with `Int`**, so a proof can't split on the
  index. For list positions in a specification, use `lib/list.fab`'s `nth`/`takeNat`/`dropNat`
  over `Nat`, which recurse on the number first (Day 8). `appendList`, `reverse` (= `reverseOnto(xs, Nil)`),
  `lengthNat` and `joinWith` are structural and reduce in types as they are.
- **State a list lemma in the shape the induction peels.** `natAdd` recurses on the left, so a
  length `S(natAdd(j, k))` loses one `S` per step of j with no lemma, and `natAdd(q, S(k))` needs
  `plusSucc`. Only `plusZero` and `plusSucc` were needed for all of Day 8's list lemmas (`nth`
  through `appendList`, `reverseOnto`, `takeNat`, `dropNat`, and four length lemmas, now in `lib/list.fab`).
- **An arm whose refinement empties a hypothesis must be `impossible`.** In the `Nil` arm of a
  lemma with `e : Id<Nat>[lengthNat(xs), S(…)]` (or `h : Id<Option<A>>[nth(xs, i), Some(x)]`),
  `switch e { }` is refused: ``coverage error: arm Nil can never match: its refinement gives `e`
  the type …, which no constructor inhabits — mark the arm `impossible` ``. Write
  `Nil => impossible "why";`. An `IsTrue(false)` hypothesis is different: `switch h { }` in the
  arm is accepted (Day 7's `bitsSound`, Day 8's `natSound`).
- **The checker's evaluator behaves as if it doesn't share arguments.** A function that a type
  evaluates and that reads an argument twice in a recursion blows up at check time (×4–5 per
  level, measured; the mechanism is inferred):
  `f(S(m)) = S(twice(f(m)))` with `twice(x) = minN(x, x)` takes 3 s and 1.4 GB at n = 10 and
  exhausts node's 4 GB heap at 12. With `twice(x) = x`, n = 100 is 0.5 s. Day 8's length after
  a step, `natAdd(minN(S(m), natSub(l, m)), l)`, made the compile-time example take ~14 s
  (3 s after the fix). Read
  each argument once (`addCut`, `addMin`: one pass, peeling `l`) and prove the single-pass
  function equal to the readable formula. The JavaScript is unaffected.
- **Checker bug: a family with an implicit type, a value parameter and an index** (0.48.0).
  `data W<A>(seed : List<A>)[p : Nat, q : Nat]` checks and runs, but when the checker
  evaluates a `switch` on one of its values (a compile-time example), it fails with
  `type error: switch: constructor arm does not line up with the value — more field values
  than the arm has binders`, with **no location** (`"site":{}` under `--json`). Without the
  `<A>`, or without the index, it checks. Day 8 made such families monomorphic (`Word`, and part 2's `Letters`). **Fixed in
  0.48.1**: the reproducer, with the constructors' data parameters implicit, checks and evaluates; `lib/maxtree.fab`'s
  `MaxTree<A>(size)[xs]` is such a family (2024 Day 9 part 2), and Day 8's `Word<A>` and `Letters<A>` are generic again, their
  compile-time examples evaluating a `switch` on them.
- **An indexed list built in a tail loop, with no cast**: count the remaining letters r
  *down* and index the accumulator by `natAdd(r, s0)`. When r is `S(q)` that is
  `S(natAdd(q, s0))` by computation, so a letter at `natAdd(q, s0)` goes in front, and at `Z`
  the index is `s0` (Day 8's `spell`). Counting up gives `natAdd(s0, i)` and needs a lemma
  per step.
- **Splitting a proof on a computed `Option`**: pass it as a variable `o` with
  `e : Id<Option<A>>[expr, o]` (the caller passes `expr` and `Refl`), and `switch o` refines
  `e` (Day 8's `settleAt`, `settle`), the `Option` analogue of Day 7's `Bool` trick.
- **Pin a list specification against the puzzle's diagram** with `joinWith("", …)`, which
  evaluates in types: `const ex : Id<String>[joinWith("", grow(seed, intToNat(11))), "abcde…"] = Refl;`
  (Day 8). A proof only shows the code meets the specification as written.
- **Big numbers: compute in binary, reason in `Nat`** (Day 8 part 2). `data Bin { BZ | B0(h) |
  B1(h) }` (low bit first), `toNat` as the meaning, and `inc`/`add`/`mul` proven against
  `natAdd`/`natMul` by induction on the bits (`incSound`, `addSound`, `mulSound`). Six `Nat`
  facts suffice, no commutativity: `plusSwap`, `plusAssoc`, `dblAdd`, `dblPlus`, `mulSucc`,
  `mulDbl`. Equality must let a zero match `B0(BZ)` (`mul` produces it). `toNat(p)` may appear
  in run-time code as a data parameter or in erased fields (`MkSpot(seed, toNat(p), c, …)`):
  neither the JavaScript nor the checker computes it there. Guard the one place that really
  converts (a seed read) with a cheap unproven test, so a bad hint refuses instead of
  building a huge `Nat`.
- **A witness instead of a division**: to use m(m + 1)/2, take t from the plain code and test
  2t = m(m + 1); `dblInj` (doubling is injective) gives t. No halving lemma needed.
- **An inequality as an addition.** To show `minN(S(m), natSub(l, m))` is `S(m)` for all m,
  prove l = m + (m + 1) + slack by induction (`lenShape`); `subAdd` and `minAdd` then compute
  it away. Pick the starting step so the slack only ever grows (Day 8 part 2 starts at step 1).
- **A numeral is a specification.** An `Int` → `Bin` conversion by halving can't be proven in
  the release, and a type naming its result certifies whatever it returns. Read the digits
  (`data Digit … has <Finite>`) and give their meaning as Horner's rule in `Nat`
  (`numFrom`); the binary fold is proven equal (`binFromSound`). Plain-code `Bin`s stay hints.
- **The checker evaluates erased arguments, and re-evaluates them per use.** A loop that passes
  an erased proof both to a helper and into the next step's proof doubles its check time per
  step: `loop(q, trans(e, Refl), use(trans(e, Refl), acc))` with `use` ignoring its erased
  argument takes 1.3 s at 16 steps, 4.1 s at 18, 16.5 s at 20. Don't chain proofs through a
  loop that a compile-time example runs: give each link its own local proof (Day 8 part 2's
  `Letters`, `Then<p, b, e>(spot, erased next, rest)`), and check global facts once at the end.
- **Horner's rule in the checker is ×3 per digit** (the accumulator is read more than once):
  a 9-digit numeral took 16 s, 11 digits 141 s. Keep compile-time examples to short numerals.
- **A type can only name total functions**: plain code with general recursion (Newton's
  `isqrt`) gives `totality error: … it reaches `newton`, whose recursion has no argument that
  gets structurally smaller`. To run the plain code in a compile-time example, give its loops a
  `Nat` of fuel (`newtonF(…, f : Nat)`): running out is a wrong hint, which the certificate
  refuses.
- **A failing compile-time example can hide an earlier type error** (0.48.0): an error in a
  constructor argument whose implicits are inferred (`Then(seed, sp, bf.e, acc)` for
  `Then<p, b, e>`) is not printed when a later `const … = Refl` example fails; only the
  example's mismatch is. When an example fails unexpectedly, delete the examples and check
  again. (When the example passes, the error is reported: nothing ill-typed is accepted.)

### The release, 0.48.0 (Day 9)

- `Row` is a reserved builtin type name: ``type error: `Row` is a reserved builtin name and
  cannot be redefined``. Day 9's row family is `Line`.
- **A function-typed invariant can't be applied in an erased argument.** An erased parameter
  `inv : (j : Nat) -> Id<…>` used as `inv(Z)` in an erased slot, or a hypothesis
  `tl : Tiles(b, vs)` (a Π type into `Type`) applied as `tl(r, c)`, is
  ``totality error: `inv` is applied in an `erased` argument but is not a named definition (it is
  a parameter or a projected local), so the checker cannot prove it total …``, in an
  `erased function` too. Carry a **first-order** equation instead (`Id<List<A>>[dropNat(c, row), cells]`)
  with named lemmas (`dropNth`, `dropStep`), or replace the parameter by a named lemma that
  computes it (Day 9's `tileEq(b, g, r, c)`).
- **A grid that knows where it is** (Day 9): `data Line(b, r)[c] { LEnd<c>(erased off : Id<…>[at(b, r, c), None]) | LCell<c>(cell : Cell(b, r, c), rest : Line(b, r)[S(c)]) }`,
  and `Grid(b)[r]` likewise. Neighbours line up by type (the right one is `Cell(b, r, S(c))`),
  so proof-carrying facts about neighbours need no position comparison. Walk the row above
  and below in step (`Above`, `Below`). A worklist with an `Array` would lose the positions.
- **Mark positions `erased` in run-time functions** whose `r`, `c`, `b` only state types. A
  constructor's implicit `qr` passed on as an ordinary parameter is
  ``quantity error: `qr` is erased (0 runtime uses) but is used between 0 and many times``.
  Marked, they are gone from the JavaScript (`sweepLine(line, nl, up, down)`).
- `shift(k, a) = switch k { Z => a; S(j) => shift(j, S(a)); }` makes "offset j
  from column c + 1" and "offset j + 1 from column c" the same term by computation, so a
  lemma over a `Line(b, r)[c]` recurses with no arithmetic lemma (Day 9's `tilesL`, `soundL`;
  `shiftZ` at the end).
- **A failing compile-time example also hides an earlier failing `Refl`** in an
  `erased function` (Day 9's `shapeOfPoints`), not only a constructor argument (Day 8).
- **A block body is not a loop either**: `{ const y = …; return LCell(…, f(…)); }` compiles to
  plain recursion, like `= g(…)` with `g` calling `f` under the constructor. Only a single
  expression with the call directly under the constructor is turned into a loop. Depth n is
  fine for a 420-wide grid.
- A bare `break;` followed by a statement is
  ``parse error: unreachable statement after `break` — nothing after it can run``.
- **Profile the certified program** (`node --cpu-prof`): Day 9's proofs cost nothing at run
  time. A change count after each sweep cost about as much as the sweep (a second walk over a
  large linked structure costs about as much as updating it). **Return the "changed" flag with
  the result instead**: a non-indexed `data Swept(b, r, c) { MkSwept(line : Line(b, r)[c], changed : Bool) }`
  (projectable), OR-ed on the way back up. It was as fast as an `Array` flag set with `!`, and
  keeps the sweep pure.
- **A `while` loop can't be named in a type** (``totality error: `runIt` may not terminate, so
  it cannot appear in a type: it reaches `deduce`, whose `while` loop … has no proven ranking
  function``): a fixpoint computed by "repeat until nothing changes" can't be a compile-time
  example. Pin the parts after it instead (Day 9's read-out on hand-written views).

- `fail` is a reserved builtin name, like `lower` and `lift`: a function `fail(st)` is
  ``type error: `fail` is a reserved builtin name and cannot be redefined`` (Day 9 part 2's `stop`).
- **A type computed from a value** (large elimination) types a choice per element:
  `function Choice(t : Tile) -> Type = switch t { Wall => Done; Trace(s) => Done; Damaged => Shape; }`,
  and an indexed list `Fixes[ts]` with `FTile<t, ts>(ch : Choice(t), rest : Fixes[ts])`. A
  function returning `Choice(t)` splits on `t`, and a shape for an obstruction is
  ``cannot unify Shape with Choice(Wall) (that is, Done, …)``: a repair can't touch what it
  mustn't (Day 9 part 2).
- **A whole certified value at compile time**: `const ringAnswer : Answer(ringBoard) = MkAnswer(…,
  closedOf(…, trivial), connectedOf(…, trivial))` runs the run-time test in the checker and
  applies the theorems to it. On a 2 × 2 board it cost 3 s of `fable check`; the JavaScript keeps
  only the non-erased fields (`MkAnswer(ringFix)`).

### The release, 0.48.0 (Day 10)

- **`for (x of xs)`, not `for (const x of xs)`**: the JavaScript spelling (and `let x of`) is
  ``parse error: expected `=` or `:` after the binder's name``.
- **`both(a, f(rest))` is not a loop.** The recursive call is an argument, evaluated before
  `both` (the `--opt` build inlines `both` but still computes both operands). `a ? f(rest) : false`
  is a loop. Fine for a short list (Day 10's robots); use the ternary for a long one.
- **A lower bound over every plan, from a potential** (Day 10): a height per tile with a local
  test (targets at 0, no step down by more than one) proves "every plan has at least Σ heights
  instructions" by induction on the plan, one `natLeqTrans` per step. State the induction with
  the length on the left, `natLeq(Φ(st), natAdd(lengthNat(plan), Φ(run(st, plan))))`: one more
  instruction is `S(natAdd(…))` by computation. Make the test hold from *every* tile (walls
  included), and the proof needs no invariant about where the robots stand.
- **A hint laid over the input**: to test a hint grid tile by tile, build `labelGrid(input, hint)`
  (`lib/grid.fab`) and use `labelAt` to read the input back out of it. A bad hint fails the test;
  it can't change what the test is about.
- **Split a specification into helpers with a parameter per choice** (`stepFrom(…, o : Option<Pos>)`,
  `moveIf(free : Bool, taken : Bool, …)`), called with `nth(st, i)`, `open(…)`: a lemma then splits
  with `switch o` / `if (free)` and the caller passes the expression and `Refl`. The specification
  reads the same, and the proof needs no `Id<Bool>[expr, s]` bookkeeping for the `Bool`s.
- **A tight certificate proves more than the bound.** When the witness meets the lower bound
  exactly, every step must be extremal: Day 10 proves "no instruction of the plan is refused"
  (`tight`) instead of testing it (the test took a large region from 0.65 s to 1.4 s). Prove such facts by
  induction with the **recursive call outside the case split**: compute the IH
  unconditionally (`tight(…, step(…), rest)(hz)(hl')`), pass it to a non-recursive helper that
  splits on the computed `Bool` (`tightBy(…, ih, …, s, e)`), and nothing calls back.
- **A pin can agree by accident.** Day 10's first read-out pin, 3 · 2 = 6, let a `product` that
  adds through (3 + 2 + 1 = 6). Pin numbers where the plausible bugs differ (3 · 3 · 2 = 18 vs 9).
- **A rule the proof doesn't use is pinned only by an example.** Day 10's bound never used the
  collision rule (`taken`); dropping it from `step` and `allowed` together still checked and gave
  the same answer. Only `ontoRobot` and `refusedNotAllowed`, compile-time examples on a two-robot
  map, caught it. (Dropping it from `step` alone, the proof `stuckIf` catches.)

### The release, 0.48.0 (Day 10 part 2)

- **An applied function parameter in an explicit argument of an erased field is refused, but
  the same term as an implicit argument is accepted.** `MkAt(test, x, idIsTrue(test(x), e))` is
  ``totality error: `test` is applied in an `erased` argument but is not a named definition (it is
  a parameter or a projected local), so the checker cannot prove it total: …``; with
  `idIsTrueI<b : Bool>(e : Id<Bool>[b, true]) -> IsTrue(b)`, `MkAt(test, x, idIsTrueI<test(x)>(e))`
  checks. `lib/prop.fab` has `andLI`, `andRI`, `idIsTrueI` for generic code.
- **An implicit is not inferred through an unfolding**: `andLI(andRI(h))` on
  `h : IsTrue(tabAll<K, V>(test, Node(l, k, key, v, r)))` is
  `cannot unify IsTrue(tabAll<K, V>(test, Node<K, V>(l, k, key, v, r))) with IsTrue(both(?a, both(tabAll<K, V>(test, l), ?b)))`,
  and one unknown is enough (`andRI(h)` with its result type known). The call would unfold to
  `both(…)`; with no unknowns it does. Write the implicits out (`andRI<test(key, v), both(…, …)>(h)`).
- **`both(a, b)` and `either(a, b)` compute both operands**, in the specification too, which
  also runs. `posEq` with `both` compared the columns of positions whose rows already
  differed, and `occupied` with `either` walked the whole list after a hit. Write the ternary
  (`natEq(pr, qr) ? natEq(pc, qc) : false`, `posEq(p, q) ? true : occupied(rest, q)`): the
  `IsTrue` kit splits it with `if` just as well. Keep `both` where a proof needs `andL`/`andR`.
- **Unary values cost their size at run time.** A table of values up to 533 compared with
  `natLeq` 500,000 times was the largest cost of the check (0.76 s); `lib/bin.fab`'s `binLeq`
  (proven sound against `natLeq`) made it 0.42 s. Keep the meaning in `Nat` (`toNat(v)`) for
  the proofs.
- **A search tree for a specification** (`lib/tab.fab`): route by an untrusted code and decide
  with a key test proven sound. The only lemma needed is "a hit is an entry"; a wrong code or
  an unsorted build makes lookups miss, and the certificate refuses.
- **The size of a table certificate is the search's.** For A* with a consistent heuristic h,
  the table must hold every settled state with depth + h below the answer, at answer − depth.
  A stronger h (Day 10 part 2's letters) shrinks the table as much as the search: region 1's
  table went from 25,504 entries to 2,297.

### The release, 0.48.0 (Day 11)

- **Don't trust the parser: print back** (`lib/reading.fab`). Write the printer `render : (A) -> String`,
  a total `guess : (String) -> A` that checks nothing, and take the items from
  `readBack<A>(render, guess, lines)`. `5x7`, `007`, `-0`, double spaces and trailing words need no
  code. Not covered: an ambiguous printer (two items, one text), and a mistake made in both
  `guess` and `render`, so pin `render` on real lines.
- **`showInt` recurses once per digit**: it overflows node's stack at about 8,000 digits (the plain
  build between 7,000 and 8,000, `--opt` between 8,000 and 9,000), and is quadratic in the digits.
- **`strcat`, `showInt` and `eq` on strings compute in types**, so a printer is pinned with a whole
  `Read` value whose proof is `trivial` (Day 11's `exampleRead`, 12 lines).
- **Check that the input exercises the rule.** With `<=` for `<` Day 11 still gives both right
  answers. Let the reference's trace count the comparisons of equal numbers, pin the bound at
  compile time, and make the sweep draw thresholds at and next to the running value.
- **A pin must vary every argument.** With only item 2026 pinned, a `location` that ignored its
  item number and used 2026 passed everything. A second pin with another item catches it.
- **A failing compile-time example hides an error in an imported module too**: the importing file's
  `fable check` reports only the example. Check the `lib/` module by itself.
- `switch h { }` on a hypothesis that became `IsTrue(true)` is
  ``coverage error: switch is not exhaustive: missing case trivial``: the test is weaker than the
  lemma says.

### The release, 0.48.0 (Day 11 part 2)

- **Comparing calls of two different recursive functions on one unknown argument never ends.**
  `erased function t(ys : List<Int>) -> Id<Int>[f(ys), g(ys)] = switch ys { … }` is
  `budget error: conversion nested too deeply (kernel depth budget 103) …` even when `g` is a copy
  of `f` under another name, on `Nat` as on `List`, and with a hole in the arm. It seems to
  unfold both instead of answering "not equal". Naming the type is fine (`e : Id<Int>[f(ys), g(ys)]`
  returned as itself), and so is one function on both sides. Keep one of the two out of the type:
  state one of them as an inductive relation (`Counted<A>[xs, n]`, `lib/elem.fab`).
- **`fable:list`'s `length` can't be used in a lemma**: it runs in a helper (`lengthAcc`) that the
  module doesn't export. Use `lengthNat`, or `Counted`.
- **An induction hypothesis can't be passed as a function** and applied inside a proof term
  (`` totality error: `ih` is applied in an `erased` argument but is not a named definition ``).
  Make the helper and the theorem mutually recursive and call the theorem by name on the smaller
  argument (Day 11 part 2's `originsOnly`, `ranOnly`, `stayedOnly`). Or wrap the constructor whose erased
  slot refuses it in a lemma, and pass the hypothesis as a parameter: see Day 12.
- **A specification may be impossible to run.** Write the witness as a total function (a list of
  2 · 10¹⁴ elements), prove what it is, and prove that the fast program computes its length. Both
  sides must recurse on the same thing from the same end; state the theorem for every start value of
  the accumulator.
- **Assume the function you test.** When a law must be a hypothesis, state it as a `Bool` function,
  let the hypothesis assume `IsTrue(law(x, y))` for all x and y, and evaluate the same function on a
  grid at compile time. A law written twice can be tested right and assumed wrong. Put the
  hypothesis on the one field that needs it, not on the whole answer.
- **Compile-time examples grow exponentially with the length of a run** when each step reads the
  accumulator more than once (the checker doesn't share it): 12 instructions of `run` take 2.5 s,
  12 of the undoing `starts` more than 60 s. Pin short runs, and leave the long one to `cases/`.
- **A repeated input is not a stress test** when the size that matters is built by the algorithm:
  Day 11's input × 100 kept 171 jumps, while 4,000 instructions whose cuts don't cancel kept 8,000 and
  overflowed node's stack in a read-out that wasn't a loop. Generate the input that reaches the bound.
  A lemma can keep the plain recursion (`rise`) and the program the accumulator (`riseOnto`), with one
  induction between them.
- **How many, not which.** When a set has too many pieces (73,792 intervals backwards), push the
  counting function forwards (123 jumps).

### The release, 0.48.0 (Day 12)

- **A large group of mutually recursive lemmas is slow to check because of termination, not typing.** A
  theorem and its ~20 helpers, up to 24 parameters each, took 55 s, 37 of them in the size-change
  analysis (`composeRows` under `node --cpu-prof`); another grouping didn't finish in two minutes and
  printed nothing. State what the theorem says of the smaller case as a type
  (`function Claims(w, k, b) -> Prop = (t : …, …) -> IsTrue(claim(…))`), give the helpers a parameter
  `ih : Claims(w, k, b)`, and only the theorem is recursive: 14 s. The theorem passes itself as a lambda.
  The cost explodes with the number of parameters that the calls permute. One lemma of `Nat`s with two
  self-calls, `f0(x1, y, x2, …)` and `f0(x1, x2, …, y)`, takes 1.4 s with five and 67 s with six. The same
  function into `Nat` takes as long once a signature names it. So keep each argument in its place.
- **Test the control too.** Naming a call in the *body* of `function named() -> Type = …` doesn't check that it
  is total: `f0(x) = f0(S(x))` passes there, until a signature uses `named()`. We had "measured" that functions
  into `Nat` are cheap that way. Name the function in a signature, and check that a bad one is refused.
- **Where a hypothesis `ih : (n : Nat) -> …` may be applied** (tested with results in `IsTrue`, `Id` and an
  indexed `prop`): not in a field of a `prop`'s constructor, whatever its type, marked `erased` or not
  (``totality error: `ih` is applied in an `erased` argument but is not a named definition …``), nor in an
  `erased` parameter of type `IsTrue(…)` (at `Id<Nat>[n, n]` or the indexed `prop` it is accepted). An *unmarked*
  parameter of an `erased function` accepts all three, and so does the result position. So write the
  constructor once more as a lemma (`both2(n, ok) = MkBoth(n, ok)`) and call `both2(n, ih(n))`. Day 9's
  refusals are of the marked kind.
- **A type alias is a `const`**: `const Field : Type = List<…>;`, usable in signatures, fields and as a type
  argument (`gridOk<Field>(…)`). `type N = Nat` is ``parse error: expected a declaration — …``. With a
  parameter it is a function: `function Square(c : Nat) -> Type = …`.
- **Pin refusals too.** A rule that only rejects (distinct names) leaves every proof and every good example
  alone when it is deleted. Evaluate `not(reads(…))` on a bad value at compile time (Day 12's `namesDiffer`).
- **A `switch` on an indexed `LtOr[j, m]` hides a descent.** It replaces the variable the recursion is on, and
  the checker no longer sees that it gets smaller (``totality error: `doorOf` may not terminate, but its
  result is a PROPOSITION…``). Use a family with no index that carries the equation as a field
  (`LtCase`, `lib/natprops.fab`).
- `substr`, like `strlen` and `strcat`, needs no import. Importing it is
  `` `substr` is a reserved builtin name and cannot be bound by an import alias ``.
- Constructors share one namespace with functions and with each other: reusing a constructor's name in a
  second `data` of the file is `duplicate top-level name`.
- **A proven certificate is sound, not complete.** Nothing proves that the solver's honest output passes
  the test. Day 12's first test refused valid schematics with a loop; the example and the input have none.
  Let the sweep report refusals separately, and make its generator produce solvable inputs: our first
  one almost never did, so it tested nothing.
- **Replace run-time comparisons by a law tested once.** If marks come from one entry by links that satisfy
  the triangle inequality, the pairwise comparisons are a lemma (Day 12's `nextMark`).
- **Test a sum without building it** (`sumIs(c, a, b)`, `lib/bin.fab`): `binEq(add(a, b), c)` allocates the sum.
- Truncated output looks like an answer: a 122-digit number cut by `cut -c1-70` had 56 plausible digits.
  Check the size (here: at least the map's width).

### The release, 0.48.0 (2025 Day 1)

- **A loop with an accumulator doubles its cost per step in the checker**, even when the step reads its argument
  once: `loop(m, next(x))` takes 0.7 s at 20 steps, 2.5 s at 24, 8.8 s at 26, and `next(nest(m, x))` takes
  0.5 s at 24 and at 99. In a specification put the step on the outside (`lib/iter.fab`'s `iter`), run the
  loop (`iterLoop`), and cross over with `iterLoopIs`.
- **About 100 nested steps are the limit**: `budget error: definitions force too deeply (force budget 103)`. A
  worked example that is a chain of computations fails this way even if each link is short. State it as the
  puzzle's table, an indexed family whose rows start from *written* values (`Table`), and prove that a
  table gives the answer.
- **Don't name a closed, expensive list in a type** that a lemma is instantiated at: comparing two copies of
  `password(exampleDoc.items, start)` runs it. State the lemma for any list with the property
  (`exampleAnswer(rs, t : Table[rs, start, exampleStops])`).
- **`p.tens` and `p.ones` read `p` twice.** A step that projects both, done ten times in 200 cases, hadn't
  checked after four minutes; with `switch p { MkDial(t, o) => … }` it takes under four seconds.
- **`cong` across two recursive functions** that rewrites `f(x)` to `g(x)` inside a larger term is a budget error
  in a small file, and in a real one ran for 110 s without a message until we stopped it. Make both variables of a helper, with the equation between them (`followStep`).
- **A position in 0..99 is two digits.** A finite `data` makes "for every position" a proof by computation, and
  the remainder modulo a power of ten is the last digits: no `%`, no laws about it.
- **A lemma can't initialize a `const`**: `` `tableIs` is erased but referenced at runtime ``. Make the pin an
  `erased function` with no parameters. (`Row` as a constructor is a reserved name too, with a misleading
  ``parse error: parameter `Refl` needs a type annotation``.)
- **Say when brute force is fast enough.** 583,422 clicks take 0.06 s, against 0.05 s for the last two digits.
  The theorem buys independence from the size of the distances, not speed on this input.

### The release, 0.48.0 (2025 Day 1 part 2)

- **Prove the read-out instead of pinning it.** With the proof in the answer as `ok : Id<Int>[n, spec(…)]`, the text
  printed is right for every answer: `printed(lines, answer) -> Id<String>[opened(lines, answer), showInt(spec(…))] =
  cong((z : Int) => showInt(z), answer.ok)`. It refuses `answer.n + 1` like a pin does, and costs nothing
  measurable. The pin, a whole answer built by `open`, added 17 s to the check, and the same pin with a variable for
  the erased proof nothing: an erased proof is free in the JavaScript, not always in the checker.
- **An example too slow for the specification can go through the theorem.** 99 clicks with a count are already
  over the force budget. Pin where the *fast* program ends, and let `fast = spec` say what that means (`tableIs`).
- **A proof by cases can carry an unknown `Int`**, if it is only added to: split the dial, keep n a variable,
  and n + 0 + 1 + 0 normalizes to n + 1 (`tenTicksIs`).
- **`natToInt` of a product** can be proven for a literal factor (`timesTenInt`: `cong((z : Int) => 10 + z, ih)`), not for
  two unknowns, since the release doesn't distribute `Int` products.
- **Passing an unevaluated value to a helper that reads it twice** costs as much as reading it twice yourself:
  `look(click(side, p), n)`. Take it apart first (`switch click(side, p) { MkDial(t, o) => look(MkDial(t, o), n); }`).
  200 cases of ten steps: 31 s before, 16 s with both step functions written so. 68 steps in a row: over 100 s before.
- **Explain a check time only after a control.** Time the file cut off after each lemma to find the expensive one, then
  change one thing at a time. Two of our explanations here were wrong, and the timings alone had looked convincing.
- **`fable run` takes as long as `fable check`, also the second time** (18.9 s against 18.4 s, for a one-line input), so a slow
  check is paid once per case in `cases/`.
  `scripts/build-js.py` runs five cases at a time for that reason.

### The release, 0.48.0 (2025 Day 2)

- **List the answers, don't search for them**, and prove completeness with a gap lemma: between two neighbouring
  candidates nothing qualifies (`quiet`). One monotonicity lemma and one induction on the length of the gap cover any range.
- **A relation as the specification of a fold over a range** (`Adds(from)[n, s]`, one constructor per way past n) is never
  run, so its length doesn't matter. Prove that it is functional (`oneSum`). That is a test of the specification: with the proof
  in `Ignore` left out, the program's own proof still checks, and only `oneSum` fails.
- **Make such a relation a `data`, not a `prop`**, if a proof about it ends in an `Id`: else it is
  `type error: a proposition eliminates only into a proposition; the exception is an empty one (ex-falso)` (`addsUp`).
- **An indexed family on both sides of a lemma** (`a : Adds(from)[n, s]`, `b : Adds(from)[n, t]`): split a, then pass b to a helper with its
  own index m and an equation `e : Id<Nat>[m, S(k)]` as a goal lambda. Each arm uses e through `predEq`.
- **`Nil => None;` can be a coverage error**: when a hypothesis says `Id<Nat>[numeral(q), S(…)]`, the checker evaluates
  `numeral(Nil)` to `Z` and wants `Nil => impossible "…";`. The emitted JavaScript then has no branch for it.
- **The loop's invariant as erased fields of its state** (`Search`): every step has to bring the proofs, and the loop stays a tail call,
  which recursing inside a `whenTrue` callback doesn't: `switch step(st) { None => None; Some(later) => loop(k, later); }`.
- **Count with `Bin` where a proof compares**: the release has no laws of `<` on `Int`, and `binLeq`/`binLeBy` are proven sound.
- **Large numbers in a pin**: a search over IDs of up to six digits is evaluated in seconds, with seven it isn't in 90. Pin the
  spelling of the long ones instead (`digitsText(…)` is `"1188511885"`).
- **An endpoint mistake can be invisible in the input.** None of the 66 ends is an invalid ID, so `<` and `<=` agree there. Let the sweep
  draw its ends at and next to the interesting values, and count how often it hit one.
- **`--opt` keeps an unused `const` that a constructor builds** (`const r : P = MkP(3, 3);`, also one that only a type mentions), and drops an unused
  `Int` one (HANDBOOK §1: a `const` whose initializer isn't a value form is kept). So the data of compile-time examples ends up in the
  optimized bundle: harmless, a few lines.

### The release, 0.48.0 (2025 Day 2 part 2)

- **A data type may have a predicate as a parameter**: `data Adds(bad : (Nat) -> Prop, from : Nat)[n : Nat, s : Int]`, with fields of type `bad(n)` and
  `(h : bad(n)) -> Absurd`. Theorems about it hold for every rule, and part 2 only passes another one. Give the rule a name
  (`function IsRepeated(n : Nat) -> Prop = Repeats[n]`). In functions that run, mark it `erased`.
- **A hypothesis may be applied inside a lambda that is a `data` constructor's argument**: `Ignore(bad, from, …, (h) => none(natAdd(j, n), …, h))` checks.
  We had wrapped `Ignore` in a lemma because of Day 12's refusals, which are about a `prop`'s constructor. Try the direct form first.
- **"For every k" from a finite list**: an indexed family `Tracks(at)[k]` with one entry per k. Its end holds one number that is at most everything
  from k on, and `more copies, larger number` (`repeatMore`) makes one comparison settle the rest. Nothing has to be proven about where to stop.
- **`shift(j, k)` as the index that goes along a list**: the entry for `shift(S(i), k)` in a list from k is the one for `shift(i, S(k))` in its tail, by computation.
- **A minimum can be a hint** when the step has to test "every candidate is at or after g" anyway.
- **Take a loop's state apart once per step** (`switch st { MkSearch(at, sum, ts, …) => … }`) instead of reading `st.at` and `st.tracks` in several places: a pin went
  from 24.7 s to 12.3 s (8.3 s without pins). The same change to a small helper (`binLeq(a.value, b.value) ? a : b`) made no difference: time each change alone,
  and one check at a time.
- `(p, q) -> R` and `(p) -> (q) -> R` are different types: an alias used as the motive of `transport` must have the arrows of the lemma it rewrites.
- **`Later` is a reserved builtin name** (HANDBOOK §26), so it can't be a constructor. `idiv` needs `import { idiv } from "fable:int"`; `/` on `Int` truncates and needs none.

### The release, 0.48.0 (2025 Day 3)

- **A hypothesis can't be applied directly in an arm of a `switch` on a `prop`**, not even as the result: with `f : (x : Nat) -> IsTrue(natLeq(x, Z))` and `p` a proof of a `prop`,
  `switch p { MkP<k>(q) => f(n); }` is ``totality error: `f` is applied in an `erased` argument but is not a named definition …``, though there is no erased
  argument. (0.48.1 accepts this: 2024 Day 19.) On a `data` family or a `Nat` the same arm checks, and so it does under a lambda (`MkP<k>(q) => (u) => f(n)`, so the goal-lambda form is fine). Or move the application into an
  `erased function` that takes `f` as a parameter, and call that from the arm (`oldPair`).
- **Take a loop's state apart before passing it to two functions.** `run(rest, nextTop(d, t), nextPair(d, t, p))` reads `t` twice per step: a pin with 5 batteries
  took 11 s, and one with 8 more than a minute. `switch t { MkTop(…) => … MkTop(…) … }` first, and 15 batteries take a second. The same for the two values that
  `addBank` joins: without it the pin of the whole example didn't end in 110 s.
- **A left-to-right loop proves facts about the list backwards.** State the invariant about `seen`, newest first, and carry it over at the end with a lemma about `reverseOnto` (`subReverse`).
  The run-time fields don't change, so nothing is cast at run time.
- **A `prop` or a `data`?** `Makes` and `Sub` are only used to prove propositions. `Largest` is a `data`, since uniqueness (`oneLargest`) takes it apart to prove an `Id` (as a `prop`: `a proposition eliminates only into a proposition …`).
- A comparison proven as an equation, `Id<Bool>[test(a, b), natLeq(…)]`, gives both directions, which a maximum needs (`sym(e)` in one branch, `leqFalse` in the other).
- A constructor of a `prop` with a data parameter took it written out in 0.48.0, and the implicits were found: `Two(bank, on)`. Since 0.48.1 it is
  `Two(on)` (the data parameters are implicit, see the first section).
- `new` is a reserved word (``lex error: `new` is a JavaScript reserved word and cannot be used as an identifier``).
- `digitsText` is not a loop: a line of 10,000 digits overflows node's stack when it is printed back, 5,000 are fine.

### The release, 0.48.0 (2025 Day 3 part 2)

- **Start a fold from the end that the relation's constructors peel.** `Sub<A>[ys, Cons(d, seen)]` takes the list apart from the front, so going through the bank from its last element makes the algorithm's two cases
  `Keep` and `Leave`, and no fact has to be carried through a reversal (part 1 went forward and needed `subReverse`).
- **An erased contradiction can't end an arm that runs**: `Few(few) => switch absurd(few) { };` is ``quantity error: `few` is erased (0 runtime uses) but is used between 0 and many times``. If the arm's result is a
  `data` with an erased proof field, return any value and prove the field from the contradiction in an `erased function` (`notFew`). If the binder's own type already computes to `Absurd`, write `impossible "…"`.
- **A projection of an implicit in a constructor's field can make the unifier mix up a sum in the index.** `More<x : L, n : Nat, s : Int>(b : F(x.v, n), m : T[s]) -> T[natToInt(n) + s]`, used at exactly that type, is
  `cannot unify switch n { Z => 0; S(p) => 1+natToInt(p); } with s`. Use a function instead of `x.v` (`labels(k, long)`), or make x an explicit field.
- **No `numeral` of a long known number in a type**: four pins with twelve digits each took `fable check` from 13 s of CPU to 101 s. Pin the digits and their count (`Sub<Digit>[on3, bank3]`).
- **Taking the state apart doesn't always help the checker**: in part 1 it was the difference between a second and never. For part 2's table, a `switch` on the part that two functions read took a pin from 21 s to more
  than 200 s, and rebuilding each new entry took it to 43 s. Measure it. (A value rebuilt from its fields isn't structurally smaller either: recurse on the fields.)
- **A check that fails tells you nothing about the time of one that passes.** It stops at the first error. We blamed `fable build` for those 101 s because the only `fable check` we had timed had failed early.
- **For a program that is proven, pin the specification**: witnesses that the puzzle spells out, and the search on a small instance only. `fable run` pays for each pin every time.

### The release, 0.48.0 (2025 Day 4)

- **Prove the pass for any test, then instantiate.** The walk over a grid takes the neighbour test as a parameter, so the theorem (`countIs`) knows nothing about rolls, and the day's proof is one call.
- **An unmarked function hypothesis carries a loop's invariant well**: `same : (j : Nat) -> Id<Bool>[window(…, j), f(MkPos(r, shift(j, c)))]` with j counted from the current column. The next step's hypothesis is
  `(j) => trans(winStep(…, j), same(S(j)))`, with no equation about which part of the row is left (Day 9 needed `dropNat` equations, since its hypotheses were marked `erased`).
- **Let a missing row be `Nil`.** `nth` and `tailOf` of `Nil` compute to `None` and `Nil`, so the proof about the window needs only `Z`/`S` cases at the edges of the grid.
- **A hypothesis about `addIf(b, acc) + …` is not refined by `if (b)`** (`cannot unify Id<Int>[n, addIf(b, acc)+…] with Id<Int>[n, acc+1+…]`). Prove the equation between the two forms by the split (`keepCount`), and chain it with `trans`.
- **A hypothesis applied under a constructor of a `prop` in a generic lemma** (`There(others(y, later, apart))`) is refused as on Day 12. Write the constructor as a lemma (`thereOf`).
- **Don't hand an unevaluated tail to the next step of a loop.** A walk that goes on with `tailOf(us)` passes `tailOf(tailOf(us))` next: in a compile-time example the time almost doubles
  per column (a full 12 × 12 grid takes 13.5 s, and 1.4 s with `switch us { Nil => …; Cons(u, ut) => … }`). The same for a row passed as `orNil(nth(rest, Z))`. The example through the whole certified answer went from 146 s to 57 s to 15 s.
  It grows in the same way when the test ignores the neighbours: a profile has over 80% of the time in the checker's walk through the nested, unevaluated tails. node doesn't care. Prove once that the arms agree with the one-line form (`lineNext`, `gridNext`, `Refl` in each case), and keep the other proofs about that form.
- **Find out why a pin is slow before you drop it.** We had first concluded "pin the specification, not the fast program". A copy of the walk without proofs, with one change at a time, showed the cause in minutes.
- **`textLines` is wrong for a grid**: it drops blank lines inside and leading spaces, which moves rows and columns, and printing back compares with the lines after that. Use `exactLines`.

### The release, 0.48.0 (2025 Day 4 part 2)

- **"The order doesn't matter" is a theorem to prove once** (`lib/removal.fab`). State the steps (`Legal`) and the end (`Stuck`), not the order, and prove for the day's rule that nothing goes twice (`Once`) and that more gone never
  forbids a removal (`Grows`). Uniqueness and "no way removes more" follow.
- **Keep the input and grow a list of what is gone.** A specification over the original grid and a list `gone` needs no lemma about a grid that changes.
- **Where a hypothesis `ih : (n : Nat) -> …` may be applied**, measured with nine small files: in an argument of a lemma it is accepted, also in an arm of a `switch` on a `Nat`. Anywhere in an arm of a `switch` on a proof of a `prop` it is refused
  (`` `ih` is applied in an `erased` argument … ``), unless it is under a lambda there (`InL(e) => (u) => use(n, ih(n))`). In an argument of a lemma that returns a function it is refused if the function is returned as it is
  (`later(n, ih(n))`: `` `ih` is applied inside a value handed at … ``), and accepted with the last argument written out: `(b) => later(n, ih(n))(b)`. For `Or` use `orCase(o)((a) => …)((b) => …)` in place of the `switch`.
- **A constructor of a `prop` with propositions as data parameters took them written out** in 0.48.0: `InL(A, B, a)`; since 0.48.1, `InL(a)`.
- **A prop or a data?** `Rounds` is a `data`, since `Removed`, which holds an `Id<Int>`, is built from it. Both are only in erased positions, so neither costs anything.
- **One counting function with the test as a parameter** (`tally`), so that two counts over the same list compare with one lemma (`tallyLeq`). It isn't a loop: it is for short lists, like eight neighbours.
- **Measure the naive way first.** 83 rounds over our grid take 0.07 s in plain JavaScript, less than our program. What grows is the number of rounds: two full rows of 20,000 take 10,000 rounds, 32 s against 0.2 s. A large full square, our first
  idea of a hard case, takes one round.
- **Let the test ask for less than the algorithm delivers.** The test accepts every schedule that can be carried out, not only the earliest one. It is simpler so, and numbering the rounds 0, 2, 4, … is no bug.

### The release, 0.48.0 (2025 Day 5)

- **A negative claim from a structure tied to the input once.** "No range holds y" is a claim about every range. Put intervals into a search tree, test once that each range lies inside one
  interval, and prove that a miss of the search is not covered (`lib/intervals.fab`'s `memberOut`, the day's `spoiledBy`). How the intervals were found is never trusted.
- **Bounds as indices**: `Ivs[l, h]` with `INode<l, h, m>(a, b, left : Ivs[l, Some(toNat(a))], right : Ivs[m, h], erased …)`. Out of order or overlapping can't be written, the bounds are `Nat`s nobody computes, and the skipped
  subtree of a search is ruled out by its type. A hit isn't proven (`binLt` is only sound); let the hint name a witness instead.
- **`print` is a reserved builtin name, also for a parameter**: ``type error: `print` is a reserved builtin name and cannot be redefined``.
- **Types and constructors share one namespace across modules.** Importing `Suffix` from `lib/elem.fab` brings its constructor `Whole`, and a type `Whole` from another module is then
  ``scope error: ambiguous name `Whole` — qualify it; candidates: a.Whole (…), elem.Whole (lib/elem.fab:87:14)`` (with `Whole as W2` too). Qualify it (`reading.Whole`, also in a type) or pick another name.
- **Time every day that uses a `lib/` function before changing it.** `binFrom` with `mul(tenBin, acc)` instead of `mul(acc, tenBin)` (and `mulComm` in its proof) was 10–20% faster in node,
  and reading an 8-digit numeral in a pin by itself took 14.7 s instead of 29.5 s, yet 2025 Day 2 part 2's check went from 18 s to 31 s. We didn't find out why, and kept the old order.
- **An expression written twice runs twice**: `whenTrue(test(guess(text)), (ok) => Some(MkDoc(…, guess(text), ok)), None)` parsed the whole input twice (the JavaScript keeps both calls). Pass the value
  to a helper that takes it as a parameter (`readDoc` calls `keepDoc(write, text, guess(text))`, as `readBack` calls `keepRead`): 5.5 s to 3.8 s on a large input.
- **Carry a value with its proof**: `data Num { MkNum(…, bin : Bin, erased binOk : Id<Nat>[toNat(bin), numeral(…)]) }` reads each number into binary once; the proofs use `x.binOk` where they used `binFromSound(BZ, digits(x))`.
- **A bug in the hints can be invisible in the input**: merging ranges across a gap of one still gives the right answer on ours, since no ID lies in such a gap. Made-up cases show it (as a refusal).
- **Pins that run the program cost**: 14 s of `fable check` with them, 7 s without; `fable run` pays them each time.

### The release, 0.48.0 (2025 Day 5 part 2)

- **"Exactly the things with P" is two claims; find the evidence for each.** Every fresh number is in the tree's list: part 1's cover test, read the other way (`trueBy` turns `spoiledBy`'s
  "not covered, so not fresh" around). Every number in it is fresh: a new test, a chain of ranges across each interval (`linkedIn`).
- **A list that is a function of a structure** (`listOf(t)`, the numbers of a tree) can stand in a `HowMany` for 3 · 10¹⁴ elements: only types name it. The program computes `sizeOf(t)`,
  and `sizeIs` proves it is the length. "No element twice" came from the tree's indices, with no test.
- **A loop's proof speaks of the loop's state.** `linkFrom(…, bs, p, cs)` carries where the current block is still to be covered from; the claim is about `pending(bs, p)`, the block cut at p,
  and `pendingNone` connects it to the blocks at the start.
- **A list built by appending at the end is exponential in the checker.** `snocUp(S(c)) = appendList(snocUp(c), Cons(S(c), Nil))`: `lengthNat(snocUp(20))` exhausts node's 4 GB heap (1.5 GB at 16,
  3.0 GB at 18); built front first, 1.6 s. A pin over `span(Z, 25)` didn't check in four minutes; a walk up one number at a time (`freshFrom`) took 7 s. Use the `appendList` form only in lists no pin evaluates.
- **A `prop`'s constructor refuses an argument that applies a function parameter** (`lo(x)` in `MkWithin`'s proof field), as on Day 12: wrap the constructor in a lemma (`withinOf`). And a lemma that
  returns a function, called with arguments that apply `lo`, is ``` `lo` is applied inside a value handed at … ```: write its last arguments out, `(ok) => (a, …) => linkStep(…)(ok)(a, …)`.
- **A list made for run time goes onto an accumulator**: `blocksOnto(left, Cons(blk, blocksOnto(right, acc)))` recurses as deep as the tree; `appendList(blocksOf(left), …)` would recurse as deep as the left list is long.
  Keep the `appendList` form for lists that only proofs name (`listOf`).
- **A plain-code bug a part makes visible**: merging across a gap of one passed part 1 on our input and is refused on it in part 2 (the gaps are there, no ID was in one).

### The release, 0.48.0 (2025 Day 6)

- **`substr(s, start, end)` takes an end, not a length**: `substr(s, i, 1)` is `""` for every i > 0. The characters of a string,
  in a form that computes in types (`stringSplit` doesn't): `charsFrom(s, i, n) = … Cons(substr(s, i, i + 1), charsFrom(s, i + 1, m))`, with
  n = `intToNat(strlen(s))` as fuel.
- **Pin a comparison of computed lists as a `Bool` test, not as `Refl`.** `Id<List<String>>[write(sheet), lines] = Refl` took the checker 16 s and
  4.2 GB on a 15-column sheet (18 columns: out of memory); `IsTrue(sameLines(write(sheet), lines)) = trivial` takes 0.4 s. Deciding the equation
  seems to re-evaluate the unevaluated transposition many times, evaluating the test forces each cell once. `Id<Bool>[test, true] = Refl` is in between.
- **A theorem over every input can replace the certificate** when the program is the specification walked in another order. State the general
  law once (`foldAcross`: columns vs rows; `runPiecesIs`: one pass vs pieces) and keep the day's proof to the per-cell automata. Spec and program
  then share only the puzzle's arithmetic and what a separator is: pin those (swapping `+` and `*` in the shared `apply` still checks).
- **A loop invariant about a piece already begun**: state the one-pass theorem for every prefix p of the current piece (`foldl(step, start, p)`,
  `isCons(p)`), so the induction can go on from the middle of a piece; "x joins p" is `p ++ [x]`, one more step by `foldlAppend`.
- **Make both recursive calls before splitting on an applied function** (`sep(x)`): pass the test to a helper as a `Bool` variable b, with the
  goal written as `b ? … : …` on both sides; the caller passes `sep(x)` and both sides unfold to that conditional, with no equation needed (`runCase`).
- **Walking several lists in step: take them apart once per step.** A transposition that reads `rows` twice per column (`map(firstChar, rows)` for the
  column, `map(tailOf, rows)` handed on) made one pin through it cost +1.8 s at 11 columns, +18 s at 15, +233 s at 19 (one check at a time). One walk that
  returns both (`cut`, a `MkCut(heads, tails)`) costs +0.5 s at 15 and +0.8 s at 19, and 0.01 s more in node.
- Joining a puzzle input side by side (`paste -d' ' input input …`) makes a valid larger sheet where stacking copies wouldn't.

### The release, 0.48.0 (2025 Day 6 part 2)

- **A pass from the left that reads from the right: push onto a stack.** `foldlPush` (`lib/list.fab`): a fold that pushes f(x) is
  `reverseOnto(map(f, xs), acc)`. State it for every `acc`, so that the hypothesis is used at the stack after one push. Nothing is reversed at run time.
- **An order that no answer can see is held only by a pin.** With `+` and `*` the totals don't depend on the order of the numbers. A variant that reads
  left to right *consistently* (specification, program and proofs changed together) checks, and prints the right answer. Pin the list itself in the
  puzzle's order (`exampleNumbers`). Reading in the puzzle's order also spared us commutativity of `*` on `Int`, which the release can't prove.
- **A failing example hides an error a change to the specification causes far away.** Dropping `reverse` from `numbers` broke the `trans` chain of
  `stackIs`, and only `exampleNumbers`, 50 lines below, was reported: the message suggests the specification is wrong, not that a theorem stopped
  holding (the same mechanism as Days 8 and 9). Delete the examples and check again.
- `mapCong<A, B>(f, g, e : (x : A) -> Id<B>[f(x), g(x)], xs)` checks with `e(x)` inside `cong`'s argument, and the day passes a lemma as `e`:
  `(c : Column(S(k))) => columnIs<S(k)>(c)`.
- **A random sweep must produce inputs each part answers.** Part 1's sheets (a number per row) put gaps inside columns: part 2 refused 96 of 174 of
  them without a defect. Lay out half of the sheets by columns (part 2 refused none of 226), give every sheet to both parts, and count each part's
  refusals per layout.
- **`*` on `Int` has no laws in the release, `+` has them by conversion**: `Id<Int>[a + b, b + a] = Refl` checks, `Id<Int>[a * b, b * a] = Refl` doesn't,
  nor does associativity, whose refusal prints both sides as `a*b*c` (the printer drops the parentheses of `a*(b*c)`; `a-(b-c)` and `a*(b+c)` keep theirs).

### The release, 0.48.0 (2025 Day 7)

- **"Exactly the reachable places" from a local test, in two halves** (`lib/reach.fab`). Closed under the rules gives "nothing missing"
  (`reachIn`); every mark with a marked reason *of lower rank* gives "nothing made up" (`reachAll`). Without the rank the second is false:
  two splitters side by side, both marked, are each other's reason. Pick a rank that every honest reason lowers (twice the row, plus one
  off a splitter), and let the test refuse the reasons that don't: the certificate is then sound but not complete, so say where it refuses.
- **A function parameter can't be applied in an arm of a `switch` on a `prop`, nor in a `prop` constructor's argument**, in generic lib code
  too (`` `t` is applied in an `erased` argument but is not a named definition ``): the hypotheses of `reachIn` come last, as a function
  (`reachInBy`), `rank` is applied in a helper that returns a lambda (`fromBefore`), and `Next` is wrapped as a lemma (`nextOf`).
- **`lower` is reserved as a field name of a `prop`'s constructor too** (`less` it is).
- **Take a list of neighbours apart once.** A test reading the up, left and right neighbours with three `nth`s over `around`'s eight took the
  checker 9 s on the example's 240 places; one nest of `switch`es that binds all five it needs, 2.6 s.
- **A counting walk with an accumulator in a pin didn't finish** (`countPasses` = 21 on a 16 × 15 grid, two minutes); a structural count without an
  accumulator (`tallyRow`, `succIf(t(x), tallyRow(t, rest))`, summed with `natAdd`) took a second. Naming the theorem at the example
  (`HowMany<Pos>(…, countPasses<L>(…))` in a pin's type) didn't finish in 100 s either; we guess it compares two copies of the closed `countPasses` by running them.
- **A pin over computed example data**: `map(guess, lines)` and the drawing read into marks, used by several pins, are re-evaluated by each
  (the checker doesn't share a `const`): 17 s against 12 s with the same data as literals. We kept the computed form, which needs no pin of its own.
- **`arraySet` out of range answers `false` and changes nothing**: the neighbours of a splitter at an edge need no bounds test.

### The release, 0.48.0 (2025 Day 7 part 2)

- **Count lists, not derivations.** Two proofs of one `prop` can't be told apart, so "different timelines" can't be "different derivations". Index the relation by what tells them
  apart (`Run(g)[o, js]`, the choices) and count the index with `HowMany<List<Went>>`: lists compare with `cong`.
- **A recurrence that counts is a proof by construction**: one thing (`singleHowMany`), a one-to-one image (`mapHowMany`), a disjoint union (`addHowMany`), each with an inversion lemma of the
  relation ("a journey from a free place is a `Falls`", the other arms contradictions). A dynamic program's table, tested entry by entry against the recurrence, is then the certificate.
- **`singleHowMany` with membership in `[x0]`, not `Id<A>[x, x0]`**: its "only that one" is proven by a `switch` on the derivation, a `prop`, which eliminates only into a proposition.
- **Induction on the rows left, with `shift`**: `Claim(f) = (r, c, near : Id<…>[nth(g, shift(f, r)), None]) -> …`; at `S(k)` the place below gets `near` as it is, since `shift(S(k), r)` is
  `shift(k, S(r))` by computation, and `nthPast` starts it at `lengthNat(g)`. A step that stays in the row (a splitter's sides) can't use the hypothesis: make the test ask that it ends at once.
- **Importing a part pays for its pins**: `part2.fab` checks `part1.fab` again, pins included, on every `fable check` and `fable run` (22 of part 2's 33 s).
- **A table of `Bin` counts costs O(places × bits) in time and memory**: the certificate keeps every count until the test has run. 410,000 places with counts of 1,888 bits took
  16 s in node; 1.6 million with 7,579 bits ran out of heap. Fine at puzzle size; say where the limit is.
- **A theorem instead of a refusal pin for one table**: "no table passes on this diagram" (`pairNever`) reads the test at one place with `settledHere`, `andL`/`andR`, and `toCell`, until the
  checker computes `IsTrue(false)`. Two lists of constructors that differ: `(e : Id<List<Went>>[a, b]) -> Absurd = switch e { }`.
- **`arrayGetOr` out of range gives its default**: reading `c - 1` at column 0 gives the count off the diagram with no bounds test.

### The release, 0.48.0 (2025 Day 8)

- **`Box` and `box` are reserved builtin names** (HANDBOOK's `Box(P)` for a proposition). `box` as a binder is
  ``type error: `box` is a reserved builtin name and cannot be redefined``. A `const` alias of a reserved name is refused too, but as soon
  as anything uses it, only ``scope error: ambiguous name `Box` — qualify it; candidates: Box, box1.Box (box1.fab:2:7)`` is printed,
  which hides the reason (`Number` and `Lift` likewise; `data Box` gets the right message). Delete the uses to see the real error.
  `const Int : Type = Bool;` alone is worse: ``type error: duplicate instance: `Bool has Eq` is already declared in this module``, located
  in the installed `prelude.fab`. Day 8's type alias is `JBox`.
- **State a lemma over the element, and pass `nth(xs, i)`.** A lemma that takes `o : Option<A>` and splits it needs no equation when all its hypotheses mention `o`: the caller
  passes `nth<JBox>(boxes, x)` for `o`. Add `e : Id<Option<A>>[nth<A>(xs, x), o]` (with `Refl` at the call) only when the result names the element another way (`rankAt(boxes)(x)`).
  lib/grid.fab's `allIxSome` gives a test at a position in that form (`atSome(g, k, nth<A>(xs, k))`).
- **Compute once, carry the equation.** A value used by several tests (`labelRow(pts, hs)`) is built once per mention at run time. Pass it as a parameter with
  `erased eb : Id<List<JBox>>[boxesOf(pts, hs), boxes]` and `Refl` at the call, and use `eb` in the one lemma that needs the definition (`itemAt`). The same for values read out of
  a structure (`labelOfBox(nth(…))` with `ea`, `sizeOf(…)` with `esa`): the JavaScript computes each once.
- **Don't let a test build a number from a hint.** `natEq(toNat(l), i)` is right, but `toNat` of a wrong 64-bit label is a `Nat` of 2⁶⁴ constructors: a hang, not a refusal.
  `binEq(l, natBin(i))` (`lib/bin.fab`) builds nothing larger than the position i.
- **`whenTrue<A>` is generic**: a certificate can return `Checked(pts, k)`, `Certified(answer)` or `Refused(why)`, so a refusal says which test failed. A refusal message should not
  guess the cause: "a tie at the K-th distance" was printed for a program bug (a threshold without `+ 1`) before it became "not exactly K pairs are closer than the threshold".
- **Pin the tests, not `certify`**: the four tests on a six-box instance cost 0.6 s of `fable check`; `certify` on the same instance, which builds the whole answer, 6.5 s, since the
  checker evaluates the erased proofs inside it.
- **A bounded heap for "the K smallest of P"**: `heapNewBy` puts the smallest by its comparator on top, so reverse it for a max-heap of K. 499,500 pairs: 0.12 s, against 2.29 s
  for `arraySortBy` of all of them.
- **Union-find has no certificate of its own**: it knows that a box and its root are joined, not by which pairs. Keep the pairs as neighbour lists and run a breadth-first
  search from each root: the parent and depth are the hint that `linkedRoot` reads.
- **A failing pin hides a proof error again** (Days 8, 9): dropping the rank test from `parentOk` was reported only at the pin `smallMerged`; without it, at `parentAt`.

### The release, 0.48.0 (2025 Day 8 part 2)

- **"The first time P holds", for P monotone in a threshold: true just above, false at it** (`after : OneCircuit(pts, d + 1)`, `before : OneCircuit(pts, d) -> Absurd`), and
  prove that this has one answer (`oneLast`). The proof is the test of the specification: with `before` deleted, 161 of the example's 190 pairs would qualify, and only the
  proof notices (`scope error: unbound variable: before`), not the program's own certificate. Carrying `after` up to a larger threshold took two monotonicity lemmas
  (`pairAtMono`, `linkedMap`) and the `IntOrder` hypothesis.
- **Write tests for any threshold, and a later part runs them twice**: part 1's `forestOk` and `sameIfNear`, exported, certify part 2's spanning tree at d + 1 and its cut at d.
  Part 2 needed no new lemma about circuits.
- **A pair walk that must know positions**: `allPairs` sees elements only. Walk `numberFrom(Z, xs)` (each element with its position) and get the element back with
  `numberAt` (stated with `shift`). Compare the unary positions only under the expensive condition (`dist(p, q) === d ? both(natEq(a, i), natEq(b, j)) : true`): they cost nothing.
- **Kruskal's last merge is the minimum spanning tree's longest edge** (with distinct distances): Prim on the complete graph is O(n²) with no sort and no heap. Scan only the
  vertices still outside (an array, the last one moved into the chosen one's slot): n²/2 distances.
- **Importing a part checks it again, pins included**, also here: 11.4 of part 2's 12.8 s of `fable check` are part 1 (2025 Day 7 part 2 measured the same).

### The release, 0.48.0 (2025 Day 9)

- **A test proven only sound can refuse a right answer, and nothing tells you.** `binLeq` took `B0(BZ)` (a zero above the top bit, which `sub` and `mul` leave) for larger
  than `BZ`, so 56 spelled in seven bits was "larger" than 63 in six. The example and the input passed; a random sweep of 300 small inputs found it once. Fixed in `lib/bin.fab`
  (`isZero(x)` in that arm, `zeroGe` in the proof). Let every sweep count refusals separately from wrong answers.
- **Prove the case split, run the test without it.** The bound on every pair splits four ways on `natLeq` of the `Nat` columns and rows, in the proof only (`boundBy`). The
  program never decides which case holds, so `binLeq` needs soundness only.
- **A skip in a test is a promise to prove.** `(binLt(b.x, a.x) ? true : …) ? true : fits(…)` skips pairs the theorem never asks about: `held` reads a skip as b < a and
  contradicts the order the theorem has (`leqLtAbsurd`). 246,017 pairs became 497 areas on an anti-diagonal.
- **`[0, 1, 2]` is a tuple, not a list** (§10): `for (a of [0, 1, 2])` is ``type error: a `for (x of xs)` loop iterates a `List<A>` — … the iterable here is not a `List` ``,
  which doesn't say what it is. Write `Cons(0, Cons(1, …))`.
- **A nullary constructor in an arm of an inferred `switch`** is refused like the ternary's (Day 5): `const xs = switch o { Some(d) => d; None => Nil; };` is
  `cannot unify List<Int> with <A> -> List<A>`, in either order of the arms. Write `Nil<Tile>`, or give the `const` a type.
- **Write cases that make the input's luck visible.** Two real bugs (searching only one diagonal for the best pair, an area without the `+ 1`) gave the right answer on the example
  and the input, whose best pair happens to be on the other diagonal, and whose first two tiles are not on a line. `best-up-right` and `one-row` (best pair not first) refuse them.
- **`Found<A>(g, ys)` is a `data`**, so a proof ending in an `Id` can take the witness apart (2025 Day 2's rule for relations holds for witnesses too).

### The release, 0.48.0 (2025 Day 9 part 2)

- **A test inside a parity must be complete, not only sound.** `inside` is an `xor` over the lines, so a wrong `false` from `binLeq` flips the
  answer. Prove the binary test *equal* to the specification (`binLeqIs : Id<Bool>[binLeq(a, b), natLeq(toNat(a), toNat(b))]`), and every twin
  built from such tests is equal by congruence lemmas over the walks (`loopXorCong`, …). Soundness was enough as long as only `true` was used.
- **A `Bool` lemma: split every variable, even where both branches look alike.** A generated proof that collapsed alike leaves left goals such as
  `xor(X, X)` with `X` unsplit, which don't reduce: `cannot unify Id<Bool>[A ? B … ] with …`. Split all of them with `if` and close each leaf with
  `Refl`, `trivial` or `switch h { }` (`vBool`: seven `Bool`s, 128 leaves, generated by a script).
- **A witness against a Π type.** `Filled(l, p, q)` is "every tile of the box is enclosed", a function nobody runs. A tile of the box tested
  not enclosed refutes it (`notFilled`: apply the function there). Carry the test's result with the tile (`data Outside(l) { MkOutside(w, erased out : …) }`),
  so it runs once per tile and refutes every box it lies in.
- **The checker doesn't share a `const`** (again): a pin over `loopOf(exampleTiles)` read the numerals again at every tile. Write the value out
  (`exampleLoop`, the points in `B0`/`B1`), prove `Id<List<Pt>>[loopOf(exampleTiles), exampleLoop] = Refl` once, and pin over the literal: a
  row of the drawing cost +2.8 s instead of +5.4 s. Going through the binary twin instead saved nothing.
- **A drawing as a pin**: `drawn(test, rows, Z)` compares a test of the tiles with a picture, `.` for false and anything else for true. The
  puzzle's 9 × 14 picture of the green tiles costs about +25 s of `fable check` (every tile walks the loop twice).
- **A refusal of a puzzle's promise is a message, not a proof**, when the specification is defined without the promise. Deleting the
  alignment refusal still compiles, and the answers are right for the specification's reading of a diagonal line (its box). Say so.
- **Two readings of "inside".** The even-odd rule and a flood fill over the tiles differ only when two parallel lines are neighbours and
  close off a pocket with a slit of width zero. Make the sweep's brute force the flood and count refusals: the pocket shows up as one.
- **Compressed coordinates: a gap between neighbouring values is no class.** The reference's flood leaked through it between two lines one
  column apart, on 19 of 300 random loops; a brute force over the tiles found it.
- **A witness for a box by binary search over 2D prefix sums**: the first row with an outside cell, then the first column, O(log C). A pool
  scanned per pair took 5.5 s at 1,496 corners, the search 2.4 s. Remember the cells already tested (an `Array` of indices into the pool).
- `fable:array` has no `arrayClear`: start a new one (`let ties = arrayNew()!; … ties = arrayNew()!;`).

### The release, 0.48.0 (2025 Day 10)

- **No bitwise operators**: `a ^ b` is ``lex error: illegal character `^` is not a token of the language`` (`&` likewise), and `fable:int` has no
  `xor`. Write it digit by digit with `%` and `/` (`xorCode`). It costs: JavaScript's `a ^ b` in its place takes the input from 0.31 s to 0.16 s.
- **A total table over a finite domain** (`lib/cube.fab`): index the tree by the domain itself (`Cube<V>[n]` read by a `Vec<Bool>[n]`), and the
  lookup needs no `Option` and no lemma that it hits. A test at every corner (`cubeAll`) curries the corner's coordinates into the test as it descends.
- **Ask in the test what the proof needs at one place**: `implies(lightsEq(s, goal), natIsZero(h))` at every state, so the proof meets the plan's end
  with `IsTrue(lightsEq(…))` and needs no soundness lemma for `lightsEq`. And a test the proof uses with an extra comparison (a table of zeros passes
  `heightsOk` and bounds nothing; the plan's length against the start's height is the third test).
- **A value behind a helper function can make a pin slow**: a pin over `heights(list)`, with `heights(xs) = cubeTake(four, Z, xs).cube`, took 22 s;
  the same `cubeTake(four, Z, …).cube` written inline in the pin, or the table written out with `Split`/`Corner`, 1–3 s. The list's form (`intToNat`
  or literal `Nat`s) made no difference; we don't know why the helper does. Time a slow pin with the helpers inlined, one change at a time.
- **Two derivations of one family at once**: after `switch x` refines a shared index to `Cons(m, more)`, `switch y` has only its `Cons` arm, and the arm's
  implicits are solved to `m` and `more` (`oneTotal`): no helper with an equation about the index.
- `fable:vec` and `fable:list` both export `map`: import one under another name (`map as vmap`).
- **A loop that builds an indexed answer from the back**: a relation that adds an element in front (`Total[Cons(m, more), …]`) is built by a tail call
  over the list from the last element, `solveBack(back, erased done, a : Answer(done)) -> Outcome(reverseOnto(back, done))`: one step is the
  next one's type by computation. The result is for `reverse(reverse(ms))`, and an erased `transportT` along `reverseReverse` makes it one for `ms`.
  The recursion it replaced overflowed node's stack at 20,000 elements. Mark the lists that only types read `erased`: the JavaScript then builds none.

### The release, 0.48.0 (2025 Day 10 part 2)

- **A test over a bucket must cover the bucket.** When a local test looks only at the candidates in a group (the sets of buttons with a state's
  parities), the proof needs every candidate in its group: prove the grouping complete once (`cubeGroupIn`, `subsetsAll`) and the test can't skip one.
  A wrong bucket (`vodd(vhalf(key))`) is then a type error.
- **A recursion that halves, as an induction on a `Nat` measure.** `decreasing` refuses `half`; the theorem recurses on a fuel f, the number of presses,
  and `halfFuel` (s + 2t ≤ f + 1 gives t ≤ f) carries the bound to the half. The program's recursion is plain code and needs no measure.
- **Build a certificate's data as incrementally as the search does, the proof in each element.** Grouping the 2^b sets of buttons by `combo` of each
  (b · n additions per set) took 310 ms of 770; `subsets` builds each set's sum from a shorter one's, each a `Subset` with an erased proof that its sum is
  `combo` of its set, and the program ran in 520 ms. The proof field costs nothing in the JavaScript (`MkSubset(s, a)`).
- **A table that bounds from below can be right and weak.** A search that adds w where it should add 2w builds a table that passes every local test
  (min(k + w) ≤ k + 2w): only the root's comparison with the plan's length refuses it. Keep the comparison as its own test, with its own message.
- **One certificate, two answers.** A memo table whose entries may say "no plan" (`None`) proves "nothing works" with the same theorem: the bound it would
  give for `None` is `false`. A refusal "can't be done" is then a proven outcome (`Unmet2(why, erased m, erased member, erased none)`), not the
  search's word; our first version printed it whenever the search found nothing, also for a search bug.
- **An erased field can be bound by a pattern in run-time code** and handed on to another erased field: `Unmet2(why, mm, member, none) =>
  Unmet2(…, why, mm, elemRevOnto<Machine>(mm, rest, Cons(m, done), member), none)` checks, and only `why` reaches the JavaScript.
- **Size the oracle too.** The reference's enumeration of free variables grows as the product of their bounds: a random sweep with three free variables
  and requirements up to 520 ran for more than ten minutes. Keep the sweep's inputs where the reference finishes (b ≤ n + 2), and let the real input
  cover the larger machines.
- **A rebuild of every day takes over an hour** (2–7 minutes a day): run it only when an existing `lib/` definition changed, or the release did.
  (Until the move to 0.48.1, `scripts/build-js.py 2026` also rewrote 2026 Days 4–6's `results.md` with the release's failure; they build now.)

### The release, 0.48.0 (2025 Day 11)

- **A constructor named like an imported one makes every use ambiguous**: `data Letter { A | … | Z }` in a module turned each `Z` of
  `fable:nat` in an importing file into ``scope error: ambiguous name `Z` ``. Constructors share one namespace across modules (2025 Day 5's
  `Whole`); give an enumeration's constructors a prefix (`La` … `Lz`).
- **Soundness of a derived `eq` by computation scales**: 676 cases for a 26-constructor enumeration, written in 26 lines with or-patterns
  (`La => switch b { La => (h) => Refl; Lb | … | Lz => (h) => switch h { }; };`), check in about a second. Comparing positions in the
  alphabet as `Nat`s needs 26 cases but builds unary numbers at run time: a third of the time on 20,000 devices (1.31 s against 0.87 s).
- **"Equal" from a `prop`, in Leibniz's form.** A lemma that switches on a derivation (a `prop`) can't conclude `Id<K>[k, j]`
  (``a proposition eliminates only into a proposition``). State it as `(P : (K) -> Prop) -> (p : P(j)) -> P(k)`, a `Prop`, and let the
  consumer pick the one `P` it needs (`unionHowMany`'s `one`, used with `P = (z) => Elem<K>[z, rest]`).
- **An order the program found, as a rank in the certificate.** A table that asks each entry's outputs to have a lower rank (`binLt`) turns
  "computed in a topological order" into an induction on a `Nat` bound of the rank, and a cycle can't pass. The order itself is never trusted.
- **A table needs a test from the input's side too.** A test of each entry can't see an entry that is missing, and a missing device would count
  as having no outputs. Test every line of the input against the table (found, with the same outputs): then a miss proves "no line".
- **A function parameter applied in a `prop`-switch arm, again**: in `lib/pairs.fab`'s `anySplit` the arm called `elemCase<K, Or(F(k)(x), …)>(…)`
  with `F(k)(x)` in its type and lambda arguments, and was refused (`` `F` is applied in an `erased` argument … ``). Moving the arm's body to a helper
  that takes the binders as parameters (`splitAt`) checks.
- **A term that the input never needs can be wrong unseen**: the arrival term of a device with a line, and the count of a missing output, matter
  only for `out` with a line or a missing device other than `out`. Both bugs printed 5 and 552; `cases/out-with-line` and `cases/dangling` refuse them.
- **Stress every dimension a walk recurses on.** Racks of 20,000 devices with three outputs each ran fine; one line of 6,000–8,000 outputs overflowed
  node's stack in the sum over a line and in the printer, which aren't tail calls. A printer as a loop would need `strcat`'s associativity, which the
  release can't prove: state the limit (`gen.py star N`).

### The release, 0.48.0 (2025 Day 11 part 2)

- **Run a certified program on a transformed input, and prove what that means.** Part 2 has no certificate of its own: part 1's runs on the input
  with some lines filtered out, and a theorem (`keptPaths`) says that the filtered rack's paths are the original's that avoid those devices. The
  transformation is plain code; pass each transformed input on with an erased `Refl : Id<…>[keep(…), gx]`, and a wrong filter is a type error.
- **Subtract counts with `splitHowMany`** (`lib/howmany.fab`): filter the witness list by the negated test, add, and let `oneHowMany` give
  m + k = n; `cong((z : Int) => z - m, e)` then converts to `Id<Int>[k, n - m]` with no lemma, since the release normalizes linear sums.
  `a - b - c + d` and `a - b - (c - d)` are the same number to the checker, so either spelling of the answer is accepted.
- **Arguments are values: four `table(…)!` passed to one function keep four tables alive** until it returns. On a rack of 20,000 devices with
  2,333-bit counts that was 3.85 GB, at node's default heap limit, and 49 s plain, 53 s `--opt`; with `--max-old-space-size=8192`, 15.6 s at 3.1 GB,
  so the rest was the collector. Built, used and dropped one at a time (each certified in turn by one effect function): 2.3–2.8 GB, 14.9 s and 21.3 s.
- **A function parameter applied in a field of a `prop`'s constructor is refused anywhere**, also in an `if` branch of a lemma with no `switch` at all
  (`There(ih(m))`). Use the constructor as a lemma (`elemStep`, `andOf`, `hopOf`).
- **Look for a lemma in `lib/` before adding it to another module.** `lib/letters.fab` had its own `notBoth` (exported), written again for `prop.fab`;
  the copy in `letters.fab` was removed, and it imports the one from `prop.fab`.
- **A data parameter of a constructor may be an erased variable**: `combine(erased g : …, …) = MkAnswer2(g, from, to, x, y, …)` checks, and the
  JavaScript is `MkAnswer2(n)`.

### The release, 0.48.0 (2025 Day 12)

- **A count you can't decide everywhere: certify a range.** A region is proven to fit, proven not to, or left open; `Range[rs, lo, hi]`
  counts the first kind in both ends and the open ones in `hi` only, and `rangeBounds` proves that every count the specification
  allows is between them. `lo = hi` gives the `Tally` itself (`rangeTally`). The input closes; the example leaves one region to an
  unproven search, and the program says so instead of printing a number it can't stand behind.
- **Two cheap bounds as theorems, instead of a search.** "One present per 3 × 3 box" is a layout proven for every region (`boxesFit`: its
  cells are distinct and inside), so the test is three comparisons and no placement is built. "More cells than the region" is the
  pigeonhole principle against the list of the rectangle's positions (`rect`, `lib/grid.fab` G7, with `fits`). Together they settle all
  1,000 regions of the input.
- **A shape that is a run-time field can't be an index alone.** `PPut<s, rest>(t, x, y, more) -> Placed[Cons(s, rest)]` checks, but
  `cellsAll` then reads the erased `s`: ``quantity error: `s` is erased (0 runtime uses) but is used between 0 and many times``. Make it
  a field that the index names: `PPut<rest>(s : Shape, t, x, y, more) -> Placed[Cons(s, rest)]`.
- **An `Id` between two different literals wants `impossible`**: in `val3Inj`, the arm `D0`/`D1` with `e : Id<Nat>[val3(D0), val3(D1)]` and
  `switch e { }` is ``coverage error: arm D1 can never match … mark the arm `impossible` ``; write `D1 => impossible "different distances";`.
- `fail` is reserved as a field name too (`data S { MkS(fail : Int) }`: ``type error: `fail` is a reserved builtin name and cannot be redefined``).
- **An O(k²) test in a pin is costly.** `packOk` on the example's second region (42 cells, 861 pairs of unary positions) cost 9.5 s of
  `fable check`; the drawing of the same placement, about 2 s. We kept the drawing, which pins more (the letters in the puzzle's places).
- **A guard that no type holds is a message.** The reading refuses shapes that don't reach every side of their box (`spans`), because a
  `Nat` offset of the box can't say "one column left of the region". Deleting the guard still compiles, and the answers are then right for
  the specification's reading (offsets of at least zero). The same for `countsFit` (`wanted` stops at the shorter list) and the size cap.

### The release, 0.48.0 (2024 Day 1)

- **A permutation without equality: count under every test.** `SameCounts<A>(xs, ys) = (p : (A) -> Bool) -> Id<Nat>[tally(p, xs), tally(p, ys)]`
  (a `Type`, its result is an `Id`). A merge keeps it by arithmetic on `succIf`, a map by `tallyMap`, and uniqueness of sorted lists uses the
  test "not at least b" (`notAbove`): no cancellation lemma for an inductive `Perm` is ever needed (`lib/sorted.fab`).
- **Prove a library function without touching it.** `sortBy`'s decisions (`c(a, b) <= 0`, `top.height === r.height`) are split by helpers that
  take the comparison as a `Bool` variable, both branches' values and, where needed, `e : Id<Bool>[c(a, b) <= 0, s]` with `Refl` at the call.
  Only lemmas and three export names were added, so no earlier day needed a rebuild.
- **A lemma returning a `SameCounts` (a function type), called with an applied hypothesis** (`an(a, b, …)`) in a recursive call's argument is
  ``totality error: `an` is applied inside a value handed at `(p : (A) -> Bool) -> Id<Nat>[…]` …``: eta-expand, `(p) => tailCounts<A>(…)(p)`
  (2025 Day 5 part 2's rule, also for a lemma's own result).
- **`--opt` drops a `switch` arm that the scrutinee's producer never returns**: `switch walk(…) { Going(w) => …; Ended(…) => …; Stuck(why) => … }`
  became two cases and a `default` reading `$s.why`, since `walk` only exits at `Ended` or `Stuck`. Not a miscompile: where the same `switch`
  also gets a `Going` from elsewhere, the arm stays.
- **Reading a long numeral overflows node's stack** in `lib/decimal.fab`'s `binFrom`: `mul(acc, tenBin)` takes a frame per 1 bit read so far.
  2,000 digits are fine, 3,000 are `RangeError: Maximum call stack size exceeded` in `mul`, in both builds.
- **A `Bin` comparison costs about 8× a `BigInt` one** in a sort (100,000 numbers with `sortBy`: 0.48 s against 0.06 s). Fine at puzzle size.
- **A pin must name the specification's own function.** `upIsUp : IsTrue(inOrder<Nat>(natLeq, sortedLeft))` pinned the words, not the
  specification: with `Ascending`'s order flipped, it kept passing. Give the condition a name (`ascending`), use it in the `data` and in the pin.
- **Scratch variants that import `../../lib/`**: put them two folders deep in the scratchpad next to a symlink, `$S/v/lib -> <repo>/lib`, and
  check them in `$S/v/a/b/`; the relative imports resolve as in the day's folder.

### The release, 0.48.0 (2024 Day 1 part 2)

- **A sum invariant under rearrangement, with no equality: the layer cake.** u is the number of layers k < u, so Σ g(x) is the sum over
  layers of `tally(g(x) > k)`, and `SameCounts` gives each layer. Bound the layers by the sum itself; the other list stays under it, since
  "over b" is one more test with a count of zero (`lib/sorted.fab`'s `sumCounts`).
- **A comparison split with evidence in run-time code**: pass the test's value and an erased `e : Id<Bool>[binEq(b, a), s]` (with `Refl`)
  to a helper, and `if (s) { … }` refines `e` to `true` there and to `false` after it. Hand the `false` on to the next comparison, so the last
  branch has both "not equal" and "not less". The JavaScript keeps the `Bool` only. `if (!s)` refines nothing: an `if` refines a variable.
- **An algorithm with several kinds of step as a state machine**: a `data` with one constructor per kind of state, each carrying the
  invariant it needs as erased fields, a non-recursive step function per kind, and one loop `walk(st) = switch st { … => walk(step(…)) }`,
  which `--opt` and the plain build emit as `while (true)`. The steps' proofs are local, so the whole algorithm is proven with no run-time test.
- **A loop with no measure can't be pinned**: `walk` is general recursion, so `certify(example)` in a type is ``totality error: `certify`
  may not terminate, so it cannot appear in a type: it reaches `walk`…``. Pin the specification, and list termination as not proven.
- **A symmetric answer can't say which input is which.** The similarity score is x · (count on the left) · (count on the right) summed, so a
  `score` and a program that both swap the lists check and print the right answers. A pin of the terms (`map(term(right), lefts)`) holds the
  term and the order, not which list `score` passes: say so, and let the reader check that one line.
- **A field of an erased value built by an erased function** projects in a proof: `ascendingOf(…).same` unfolds `ascendingOf` to its
  `MkAscending(…)`. Nothing builds it at run time.

### The release, 0.48.0 (2024 Day 2)

- **A count needs a test that is complete, not only sound.** A wrong `false` is an answer too: a report counted as unsafe. Let the test return
  `Decided(b)` (`lib/prop.fab`: `Passes` with `Id<Bool>[b, true]`, `Fails` with `Id<Bool>[b, false]`, both erased) and count with
  `tallyDecided` (`lib/pairs.fab`), whose result is `tally` of the specification. A test that wrongly required steps of at most two would
  have printed 39 instead of 299; with `Decided` its `Fails` arm has no proof.
- **No `Id` between two different recursive functions, not even passed on.** The 2025 Day 11 part 2 problem is wider than a lemma's own
  statement: `same(f(xs), g(xs), e)` with `same(t, n, e : Id<Bool>[t, n]) -> Id<Bool>[t, n] = e` is
  `budget error: conversion nested too deeply (kernel depth budget 103) …`, though returning `e` itself checks. So `trans`, `cong` and
  `sameBy` can't build one. Same head with different recursive *function arguments* (`h(f, xs)` against `h(g, xs)`) is refused too; one
  function with different lists (`f(xs)`, `f(ys)`), or `inOrder(up, xs)` against `inOrder(down, xs)` with non-recursive relations, is
  fine. (One function with the same unknown list and another argument different is not: 2024 Day 3 part 2.) State such a fact as two implications with goal lambdas (`inOrderLoopSound`, `inOrderLoopComplete`): they check.
- **An applied parameter in an erased argument: the slot's type decides.** The same term `step<f(x)>(n, e)` (`f` an erased parameter, `f(x)`
  written as an implicit, 2026 Day 10 part 2's fix) is accepted in a slot of type `Id<Nat>[n, n]` and refused, ``totality error: `f` is applied
  in an `erased` argument but is not a named definition …``, in one of type `Id<Nat>[pick(f(x), n), n]`, with or without `trans`, in a loop or
  not. A loop's invariant usually mentions `f` (`Id<Nat>[tally<A>(f, xs), …]`). Take the step into a lemma and pass `f` unapplied
  (`passStep<A>(f, xs, x, more, acc, inv, yes)`): accepted in the same slot.
- **A pin for what the program and the specification read alike.** A `levels` that drops a level is caught by the proof only because the program
  reads every level; changed together, the example's verdicts and count stay the same. Pin the read-out of the input itself (`exampleLevels`).
- **A rule implied by another is held only by a pin.** "Differ by at least one" follows from "strictly increasing": dropped from `gentle`, the
  proofs still go through (after one `cong` that spelled `gentle` out) and print the same answers. Pin it (`5 5` is not gentle). Likewise a
  specification symmetric in two names (`increasing`, `decreasing`) can't tell them apart: pin which is which.
- **`andL` reads `IsTrue(c ? d : false)` as `IsTrue(both(c, d))`**: `both` unfolds to that ternary, so a loop written with `?` (for the tail call)
  and a specification written with `both` meet with no lemma.
- **The `lib/` imports dominate a small day's check**: 8.7 of 10.6 s (`sorted`, `pairs`, `howmany`, `decimal`, `reading`, `bin`); the day's proofs
  took about a second and its pins another.

### The release, 0.48.0 (2024 Day 2 part 2)

- **Split a test inside a loop with `switch decideBool(t) { Passes(yes) => …; Fails(no) => … }`, not with a helper.** Part 1's idiom (pass
  `t` as a variable `s` with `e : Id<Bool>[t, s]` and `Refl` to a helper, `if (s)` there) checks in a loop too, but the loop and the helper
  then call each other, and mutual recursion is not turned into a loop: a scan over a report of 20,000 levels overflowed node's stack. With
  the `switch` in the loop's own body, the recursive call is a tail call, and `--opt` emits a `while (true)`.
- **Combine decisions, then move them**: `decidedOr` joins two `Decided`s by `either`, and `decidedIff(b, c, d, sound, complete)` turns a
  `Decided(b)` into a `Decided(c)` along two implications (`lib/prop.fab`). The program's test can be about other things (two directions, the
  `Num`s) than the specification (`tolerated` of the `Nat` levels), and only these two implications connect them: no `Id` between the two
  recursive functions, which the checker refuses (part 1).
- **A context that is kept, reversed, makes a list induction structural.** A claim about lists behind a fixed prefix, stated as
  `reverseOnto(c, ys)`, moves one element into the context by computation: `reverseOnto(Cons(q, c), ys)` is `reverseOnto(c, Cons(q, ys))`.
  `oneOut` needs no `appendAssoc` that way, and a scan's `seen` keeps "the whole list is `seen` put back in front of the rest" for free.
- **A type error in a variant is not always a bug.** Testing only `[a] ++ post` for "without b" looks right (the scan got as far as a, so
  `pre ++ [a]` is in order), but the proof is about the whole list, so it is refused: a lemma is missing. The same shortcut for "without a"
  is a real bug (the level before a meets b), refused with the same kind of message. Work out which before writing it up.
- **A theorem about neighbours needs no order laws.** "Every other deletion keeps a next to b" holds for any relation; the paper argument
  ("the levels before a go up, so …") reaches for transitivity, which "one to three up" doesn't have.

### The release, 0.48.0 (2024 Day 3)

- **A proof can't split on a `String`, so classify the characters first.** `eq(c, "m")` doesn't compute for an unknown `c`. Map each
  character once to a small `data` (`Tok { Sym(m : Mark) | Dig(d : Digit) | Junk }`), state the specification over the tokens, and a
  state machine's correctness is a case split on constructors with every leaf `Refl` (`step`, 12 states × 8 tokens, about 0.2 s; 13 tokens since part 2, no slower).
- **A one-pass scanner is proven by a potential** (`lib/scan.fab`): give each state what the match begun is still worth (the
  specification's reader resumed there), and prove only the local law, one state and one token with the rest unknown. The induction is
  the library's. Restarting at the character that broke a match, not after it, is one of the law's cases (`byToken`, `M`): forgetting it
  is a type error at exactly that case. Our input never needed the restart; only the proof and made-up cases notice.
- **One shape of equation between two recursive functions checks: a call against a sum.** `Id<Int>[g(xs, acc), acc + f(xs)]`, with `g`
  a sum with an accumulator and `f` a structural one, is proven by induction in a second (so is `lib/scan.fab`'s generic `scanIs`, and
  `f(xs) + acc` on the right works too). The rest of what we tried is the 2025 Day 11 part 2 budget error: two structural folds
  (`h(xs) = h(rest) + x` against `f(xs) = x + f(rest)`, also with `acc +` on both sides), two accumulator loops (`g(xs, acc)` against
  `k(xs, acc)`, which adds `acc + x` where `g` adds `x + acc`), and two copies of a tail-recursive `Bool` loop. We don't know the rule;
  our guess is that the two sides must differ at the top once unfolded (a call against `+`). Try that statement first.
- **`Digit` (`lib/decimal.fab`) has no `Eq`**, so a `data` with a `Digit` field can't derive it: `` no instance: `Digit has Eq` (for this
  call to method `eq`) ``. Derive `Eq` on an enumeration of the other symbols (`Mark`) and compare with a helper (`isMark`).
- **A joint mistake in the specification and the program is the pins' job**, and the puzzle's own examples may not be enough: a reader
  and a pass that both skip junk after a digit give 0 on `mul(4*` and `mul(6,9!`, which never reach a `)`. Run joint variants with the
  pins deleted (they check), then with them, and add the pin that was missing (`junkInside`).
- **Functions only types use are in the plain bundle**, uncalled (`pending`, `ScanLaw`, `suffixSum`), since it copies every function of
  the file and of its imports; `--opt` drops them. Erased lemmas are gone from both.

### The release, 0.48.0 (2024 Day 3 part 2)

- **`g(a, rest)` against `g(b, rest)` is a budget error** for a recursive `g` whose recursive call is under `+` or a constructor, and an
  unknown `rest` (2026 Day 7 part 2's `times(k, u)` against `times(k, v)`, on a list, and more of it): `cong((c : Int) => g(c, rest), e)` with `e : Id<Int>[a, b]` is ``budget error: definitions force too deeply (force budget
  103)`` (or ``conversion nested too deeply``), and so is `switch e { Refl => Refl; }`, even when `g` ignores its first argument
  (`g(c, xs) = … S(g(c, rest))`). A tail-recursive `g` is not always fine (2024 Day 5): `h(xs, q)` with `Nil => 0` and
  `Cons(x, rest) => h(rest, q)` is refused too, while the same with `Nil => q`, or with `x === q ? … : h(rest, q)`, checks; a tree walk
  with a dead query is refused whichever form. A different list (`g(a, xs)`, `g(a, ys)`), a non-recursive `g`, or the equation only
  passed on check. So a lemma that moves such an argument takes it as a variable with an equation, and uses the equation only where
  the variable meets something non-recursive (`lib/scan.fab`'s `modeIs`).
- **Hand on a value, not an unevaluated update.** A fold that passes `upd(c, x)` to its recursive call makes a pin re-read the whole
  chain of updates at every position: a pin of 10 junk positions cost 0.3 s, 16 cost 2 s, 20 cost 27 s, whatever the positions held, and
  the puzzle's 73-character example didn't finish in a minute. With the update an `Option` that a helper `switch`es on before the
  call (`modeRest`), what goes on is a variable or a constructor's field: 20 positions cost 0.1 s. node doesn't care.
- **An expression `if` holds expressions, not `return`s**: `= if (c) { return a; } else { return b; }` as a body is
  ``parse error: an `if` branch in expression position holds a single expression — its value; a branch with statements belongs to a
  statement `if` ``. A proof that splits a `Bool` with `if` is a block body with statement `if`s (`zeroBoth`, `onStep`).
- **`--opt` keeps every exported function**, called or not (a control: an uncalled function is dropped, the same one exported is kept):
  part 1's `export { … }` for part 2 put its specification and potential back into `part1.opt.js` (455 lines became 703). Harmless, but the optimized bundle of a part that exports is no longer a picture of what runs.
- **A refusal can be about states that never meet.** A lemma stated for every pair of states of two machines run side by side covers
  pairs the pass never reaches (part 1's `Y1` with `DoOpen`), so a variant we expect to be right on every text (`gain2` at the mode after
  the character: right on the example and the input) is a type error without an invariant tying the machines together. Work out which kind a refusal is.
- **A part's own example goes in `cases/`** (`cases/example2`): `scripts/build-js.py` runs `example`, `input` and every case under each part.

### The release, 0.48.0 (2024 Day 4)

- **A property k cells long, checked one cell at a time.** Label every cell with what the rest of the pattern does from there (a flag per way,
  "the rest of XMAS after my letter is read that way"), lay the labels over the input (`labelGrid`) and test each against its neighbour that way
  with `allPass`. Test with an equation (`eqB`), not an implication: a count needs the flags that are down to be right too.
- **A fixed, short induction unrolls into lemmas.** "The flags mean the word" is an induction on the letters left; for a four-letter word it is
  four lemmas, each taking the next one's result as an argument (`meansS` … `meansX`), and none of them recursive. The day's proofs and program
  check in about 1.2 s on top of the imports.
- **`around(g, p)` computes for a variable `p`** at a literal index: it is `map` over the literal list `eight(p)`, so "the ring's entry for way w is
  the cell at `wayStep(p, w)`" is one `Refl` per way, in one or-pattern arm (`ringAtIs`). That ties a direction type to the walk, and a step that
  disagrees with `eight` is a type error at the way that differs.
- **Count pairs one coordinate at a time.** Eight counts of positions from the same walk theorem (`countIs`) add up to a count of (position, way)
  pairs (`byWays`: `unionHowMany` over the ways, each part the `mapHowMany` image of a count of positions). Counting positions where a word starts
  would undercount: one X can start eight words.
- **Grid look-ups in lists are quadratic in the rows.** The specification run on every ray took 0.24 s on a 140 × 140 input and 9.4 s on it stacked
  ten times (each look-up walks the rows); the flags and walks, 0.16 s and 1.0 s. In the checker the same brute force is cheap at puzzle-example
  size: 800 rays of a 10 × 10 grid in about 1.5 s, a pin worth keeping.
- **`countPasses` builds each cell's ring even when the test ignores it**: eight walks with a test of the cell alone were 14% of the run. Fine
  here; a walk over the cells alone would be the cheaper count.
- **Time cuts of a file back to back, several runs each.** The same cut took 11.9 s once and 8.3–9.1 s three times in a row later; a pin
  measured as +0.05 s and +1.3 s in two sessions. A difference below a second between single runs is noise.

### The release, 0.48.0 (2024 Day 4 part 2)

- **A property that fits in the window needs no certificate.** A test of a cell and its eight neighbours (lib/around.fab's `countPasses`) proven
  *equal* to the specification at every position, with `countIs` and `sameHowMany`, gives the count by a total function: no hint, no run-time
  test, no `Option`. Part 1's flags were needed only because the word reaches past the ring.
- **"A step back, then forward" computes after splitting the row and the column** into `Z` and `S` (`wayStep(MkPos(S(k), S(j)), NorthWest)` is
  `Some(MkPos(k, j))`, and the step back from there is p). With the split, `reads` on a literal word and `ringAt(around(g, p), w)` unfold, and
  each of the four cases is one call of a lemma over the cell and its ring. No rewriting inside a recursive function is needed.
- **Reorder a specification's questions with a lemma over independent `Bool`s.** "M, then A, then S, either way" and "A, then the ends paired"
  are equal for any five `Bool`s, so the lemma (`dgIs`, 32 leaves of `if`, generated) needs no case split on letters; `cong` puts it in place.
- **A joint mistake in specification and test is the pins' job, again**: a plus in both `crossAt` and `xTest` checks, and prints 0 and 36.
- **Importing a part pays for its pins, measured once more**: part 2's check is 13.5 s, of which part 1 is 12.4 s; part 2's proofs are below
  the noise.

### The release, 0.48.0 (2024 Day 5)

- **A pin's form changes its cost, and which form is cheaper depends on the shape: time both.** Here `IsTrue(b) = trivial` cost about five
  times `Id<Bool>[b, true] = Refl` for the same `b`: one verdict of the example (an update against 21 rules) 21 s against 4.4 s, and in a
  control all pairs of 28 numbers with a structural `natEq` 3.6 s against 0.7 s; the six verdicts as `Id<List<Bool>>[map(…), …] = Refl`
  13 s. On 2025 Day 6 it went the other way (an `Id` between two lists of strings was the slow form, the `Bool` test the fast one).
- **A miss of a search table can be sound** with no order in its type (`lib/tab.fab`'s `tabMissApart`): test once that every key of the list
  is found, and prove that the query and the key it would have to be have the same code and can't be told apart by the key test. Compute
  the code from what the key test compares (`binInt` of the values, with `binIntOk`), and that half is a `cong`.
- **An equation between two lookups with different queries is a budget error** (`Id<Option<V>>[tabFind(…, q), tabFind(…, p)]`), even
  `switch e { Refl => Refl; }` with `e : Id<Int>[q, p]`, and even for a walk that ignores its query (`find(t, q) = … find(l, q)`). On a list
  it depends on whether the query is read anywhere: `has(xs, q)` with `Nil => 0` is refused, with `Nil => q` accepted. The implication
  "if q is found, so is p", as a goal lambda, checks (`tabFoundSame`).
- **`natToInt` of more than about 100 in a type is over the force budget** (``budget error: definitions force too deeply (force budget 103)``
  at 103, not at 100): `natToInt` recurses once per unit. Pin a `Nat` (`S(S(…))`) or use `natToIntAcc(n, 0)`.
- **A rule set need not be an order.** Every page of our input has 24 of the 48 others after it (a regular tournament, 4,900 cyclic triples),
  so "each page before the next" is not "every pair" in general. Within each update there is a rule for every pair and no cycle (measured: none
  of the 200 holds a cyclic triple), so there the rules are a total order and the neighbour test gives the same 4774. `cases/not-neighbours`
  tells them apart.
- **A stand-in that prints differently refuses by printing back.** A guess that can't build a value (an even-length update has no middle) puts
  one that prints differently from the line it stands for (`00` has no comma, an even-length line has one), and `readDoc` refuses; no
  `Option` in the guess.

### The release, 0.48.0 (2024 Day 5 part 2)

- **A projection of a constructor isn't reduced in a constructor's argument when the family has a data parameter.** With
  `data Holds(k : Bool)[q : P] { MkHolds<p : P>(ok : Id<Bool>[test(p), false]) -> Holds(k)[p] }` and `test(p) = p.mid`,
  `MkHolds(true, Refl)` at `Holds(true)[MkP(Nil, false)]` is ``cannot unify MkP(Nil<Bool>, false).mid with false``. Without the data
  parameter it checks, and so do `test` written with a `switch` on p and the same `Refl` as a lemma of its own passed as the argument
  (`wrongBad()`, `rightGood()` in the day's pin).
- **"The" answer when the puzzle assumes uniqueness**: let the specification allow every candidate (a relation, `Fixed`) and put
  `(k, f : Fixed[…, k]) -> Id<Nat>[k, n]` in the answer, proven from a test of the one candidate built. An input with several answers is then refused.
- **A comparison sort needs a total order.** Sorting by "a rule a|b exists" calls unordered pages equal, and merge sort may then leave them
  in a wrong order even when the rules force one (1|2, 2|3, update 3,1,2). Steer the sort with a topological order (Kahn's) instead; with
  `sortCounts` the steering can stay untrusted.
- **A sweep for a uniqueness test must produce unique answers without a rule for every pair**: random rules gave almost only refusals or
  complete orders (2 fixed updates in 150 manuals, both with a rule for every pair). `gen.py ordered` draws a hidden order with its neighbour
  rules and some others (106 fixed updates in 150 manuals, 43 with a pair with no rule).
- **Check what a uniqueness test asks against what the specification needs.** One order is more than one middle: the chain test refuses updates
  whose right orders share their middle page. A reference that refuses on the same criterion hides that; let it tell such refusals apart.

### The release, 0.48.0 (2024 Day 6)

- **`Never` is a reserved builtin name** (the empty type, Hitchhiker §5): `data Never { … }` is
  ``type error: `Never` is a reserved builtin name and cannot be redefined``. Day 6's type is `Trapped`.
- **A derivation written as one nested term can't infer a step's source through a function.** `Next(…, Next(…, Begin(…, trivial), Turn(g, trivial)), Turn(g, trivial))`
  at `Patrol(g)(At(mid, Down))` is ``cannot unify Truth with Starts(cornerRows)(At(?p, ?d))``: `Turn` lands on `At(p, turnRight(d))`, and
  `turnRight(?d) = Down` has no solution the unifier can find. Give each step its own definition with its type (`cornerStart`, `cornerRight`, …).
  With linear `Int` indices (`Step[a, a + 1]`) the nested form checks.
- **`switch` on an `Id` whose side is an expression** (`switch isTrueId(f(n), s) { Refl => … }`) is ``cannot refine index `true` against `n>3` of constructor
  Refl — no without-K unification rule decides this equation …``. Two contradicting facts about one `Bool` expression: `notBoth(b, s, w)` (`lib/prop.fab`).
- **A conditional whose condition is an expression** (`isBlock(kind(a)) ? … : …`) can't be split by `if`. `condThen(b, u, v, w, hb)` and `condElse(…, eb)`
  (`lib/prop.fab`) take the branch from a fact about `b`, called with the expressions.
- **Take a constructor-valued call apart before handing it on.** `fits(y, ns) = fitsBy(Some(y), sides(ns))`, with `fitsBy` reading the four sides once per way,
  made a pin of the test on the 10 × 10 example cost 12 s; `switch sides(ns) { MkFour(u, r, dn, l) => fitsBy(Some(y), MkFour(u, r, dn, l)); }`, 5 s.
- **A pin through the whole certificate can cost much more than the test.** On the 10 × 10 example `countPasses` costs the checker 28 s, and an erased
  pin naming the theorem at the example (whose type holds that `countPasses`) 56 s; the tests themselves 5 s. Pin the tests and the drawing, and
  count the drawing with a structural tally.
- **Count the input's luck**: none of our input's 140 turns is a double turn, so a walk that turned and stepped in one go would be right there; the
  certificate refuses it anyway (a turned state left unmarked breaks closure), and `cases/corner` has one.

### The release, 0.48.0 (2024 Day 6 part 2)

- **A type that quantifies over predicates lives one universe up.** `Functional<A>(step) = (…, P : (A) -> Prop, h : P(t)) -> P(z)` declared
  `-> Prop` is `cannot unify Prop 1 with Prop`; write `-> Prop 1` (the universes are predicative, HANDBOOK §9). It is still usable as an erased
  parameter's type (`once : Functional<A>(step)`).
- **`!=` is not an operator**: write `!==` (on `Int`). The message doesn't say so: as a function body `= a != b` it is
  ``parse error: expected a declaration — `function`, `data`, …`` at the `!`, in a statement ``expected ';' to end the statement``.
- **A theorem can replace most of the simulations.** Blocking a place she never stands on changes none of her steps: `reachIn` over the pair
  (reached on the old map, reached on the new) carries part 1's exit over, and 11,195 of 16,077 maps need no walk. Look for what a closed
  certificate of one input says about its variants before simulating them.
- **Jumps proven in erased code.** A table of runs tested once against the map makes a leg of the walk O(1) at run time, and the proof that
  she walks it, step by step by induction along the run (`walkFree`, `walkHit`), is erased: in the JavaScript a leg is one test. What makes the
  test sound is a fact about the *table*, not the map: two places with the same stop and as many steps left are one place (`runInj`).
- **Bound the untrusted loops.** A run table wrong by one made the plan's hint walk leave its arrays, where no stamp is ever found, and loop for
  ever, before the test of the table could refuse it. Cap the hint walk (4 · places legs) and let the tests refuse instead of hanging.
- **Unary numbers in hints: build them once.** `intToNat` per hint built a fresh `Nat` per leg count, 1.5 GB on a 410 × 410 spiral; one array
  of every natural up to the bound, whose entries share their tails, took it to 588 MB (the input: 219 MB to 163 MB, at the same speed).
- **A lambda that performs an effect needs the effect in its type.** In `main`, `const add = (x : Int) => arrayPush(a, x)!;` is
  ``type error: effect `-{IO}->` is performed but is not in the ambient effect row `-{}->` — declare it on the enclosing arrow …``.
  Annotate it, `const add : (Int) -{IO}-> Unit = (x : Int) => arrayPush(a, x)!;`, and call it with `!` (`add(1)!`; without the `!` it is
  ``this call performs the effect `-{IO}->` but is not marked with `!` ``). A lambda that only `print`s needs neither. Or write a top-level
  `effect function`, as part 2's `runAt` and `cellAt` are.
- **`scanGrid` (`lib/around.fab`) handles 169,000 positions** in both bundles without overflowing node's stack, so a list of every place is fine
  as `countVerdicts`' list.
- **A failing pin hides a proof error, again** (Days 8, 9, 2025 Day 8): a `put` with row and column swapped was reported only at `putPinned`;
  without the pins, at `putIs`.
- **Run scratch variants in parallel only with a file each**: four `fable check`s of one rewritten file raced, and all four "reported" the last one's error.

### The release, 0.48.0 (2024 Day 7)

- **A unary number walked 8,000 deep in a pin is refused, with a wrong message.** `natEq(intToNat(8000), intToNat(8000))` in a `Refl` pin is
  ``totality error: type-level evaluation exceeded its budget: a type-level definition may not terminate (it reduces without reaching a
  constructor)`` in 0.6 s; at 7,000 it checks. Every function involved is structural: it is a depth limit, and no flag (`--force-depth`
  included) raises it. A large product is fine when the walk stops early (`natEq(natMul(intToNat(3240), intToNat(27)), intToNat(3267))`, 0.9 s).
  The example's `21037: 9 7 18 13` fails so (14,742 against 21,037); `161011: 16 10 13` took about 100 s, `7290: …` 8 s, unexplained. Pin the
  small equations, and a sum that pins several verdicts at once (`exampleSum`, when no other choice of them has the same sum).
- **A goal as a parameter turns a search's moving target into one function.** `reaches(goal : (Nat) -> Bool, acc, xs)`: "the numbers before n reach
  a v with v + n = t" is `reaches((v) => …, a, b)`, and `splitOut`/`splitIn` cut a placement anywhere. Prove every step as two implications
  between goals (`reachesMono`), as `decidedIff` takes them. An `Id` between `reaches` at two goals that agree everywhere checks too, by induction
  with a congruence for `either`: the 2024 Day 2 budget error is about two *different* recursive functions.
- **Division as a tested hint.** `Int` `/` and `%` propose q and r, `both(sumIs(t, mul(n.bin, q), r), binLt(r, n.bin))` tests them, and
  `quotUnique`/`remZero` (`lib/natprops.fab` N22) turn the test into "v · n = t exactly when v = q and r = 0". Bound the hint's size by the
  number it divides (`binOfFuel(x, width(t))`): a wrong hint is then small and refused, not a huge number.
- **`x / 0` and `x % 0` are 0 on `Int`** at run time (Hitchhiker §1), not an exception: a branch that divides needs its own test of the divisor.
- **The plain build emits an empty `else`** after an `if` whose branch returns (`if (s) { return …; } else {` and a lone `}`): valid, harmless.
- **A consistent mistake in the specification's weight** (`testValue` reading the first number, `testInt` with it) checks and prints a wrong sum
  (102 on the example): only a pin of the sum notices. Pin the read-out of the answer, not only verdicts.
- **A failing pin hides a proof error, again** (Days 8, 9, 2025 Day 8, 2024 Day 6): `reaches` with `+` twice was reported at the pin `twoWays`;
  without the pins, at `splitOut`.

### The release, 0.48.0 (2024 Day 7 part 2)

- **A part that adds a case: make it a flag of the earlier part's code.** `reaches(cat, …)` tries the new operator only when `cat` is true,
  and part 1 runs `certify(false, …)`, part 2 `certify(true, …)`. A script added `cat` to every call and the third case to every lemma, and
  the file checked at the first try; part 1's check went from 21 s to 22 s (back to back), and node's time didn't move (old and new bundle
  back to back).
- **Put the optional branch where it computes away.** `either(cat ? … : false, rest)`: at `cat` = false that is `either(false, rest)`, which
  is `rest` by computation, so `reaches(false, …)` *is* the old rule and a lemma about it (`catMore`) needs nothing to drop the branch. With
  the branch last, `either(rest, false)` doesn't reduce for an unknown `rest`. Map and take apart `c ? a : false` with `bothMono`/`bothCase`.
- **`if (flag)` on a run-time `Bool` parameter refines the types in its branch**: after `if (cat) { … }`, the helpers are written for `true`
  alone (`catBy(…) -> Option<Decided(reaches(true, …))>`), and the code after it gets `false`. The flag stays in the JavaScript as a parameter.
- **An `erased function` whose type names a closed number of about 500 or more overflows the compiler's stack.**
  `erased function same() -> Id<Nat>[intToNat(500), intToNat(500)] = Refl` ends in ``budget error: the compiler ran out of JavaScript stack;
  the program is not judged ill-typed (module too wide, or a term too deeply nested)`` (300 checks); the same type as a `const`, or on a
  `function` that isn't `erased`, checks in 0.5 s, `intToNat(1000000)` included. A pin that applies a lemma must be an `erased function`, so
  pin what a `const` can hold (the digits, `Id<List<Digit>>[…] = Refl`) and let the lemma (`joinedDigits`) say what they mean; `joined(12, 345)`
  against 12,345 as a `const` is over the force budget. When timing such forms, look at each error: we first read this one as "the checker
  writes identical unary numbers out".
- **A third branch makes pins costly**: with three operators the verdict on `3267: 81 40 27` adds 29 s to the check and `292: 11 6 16 20`
  11.5 s, and part 1's sum over six equations is refused with the evaluation-budget message (unexplained: each checks alone). Pin fewer. A
  theorem (`possibleMore`: what part 1 counts, part 2 counts) carries the old verdicts over, but applying it at the two closed equations cost
  90 s, more than the verdicts: proving at a closed instance is not free either.
- **Time in parallel only to compare within a batch.** Six checks side by side reported 110 s for 3267 and 80 s for 292; one at a time they
  add 29 s and 11.5 s to a 22 s file. Our first "21 s to 26 s" for part 1 compared a loaded machine with an earlier session; back to back it
  was 21 s to 22 s.
- **A failing pin hides an error of an imported part**: with `joined` swapped, `part1.fab` fails at `joinedDigits`, and `part2.fab`'s check
  reports only its own pin `sixFifteen` (2026 Day 11's rule, for a part as for a `lib/` module).

### The release, 0.48.0 (2024 Day 8)

- **A computed list inside a pin's brute force is computed again at every use.** A pin counting antinodes over a 10 × 10 map with
  `where(antenna, g)` as the list of antennas cost +10 s of `fable check`; the same list written out, +2 s, and one pin that the literal list
  *is* `where(antenna, g)` (`Id<List<Pos>>[…] = Refl`) is nearly free. A literal grid in place of `gridOf(lines)` saved less (+7 s).
- **Order a brute force's tests cheapest first, in a pin.** With the map look-ups (`atPos`, `sameFrequency`) before the arithmetic on literal
  positions (`twiceAsFar`), the example's pin cost 43 s; with the arithmetic first, which rules out almost every pair, 6 s. node doesn't care.
- **A structural sum over more than about 100 elements is over the force budget**: `(t ? 1 : 0) + countAt(rest)` over the 100 places of a
  10 × 10 map is `budget error: definitions force too deeply (force budget 103)`. In a control, `count(xs) = (x ? 1 : 0) + count(rest)` over
  `trues(intToNat(n))` checks at 99 and fails from 102 on, while the accumulator form `countAcc(rest, (x ? 1 : 0) + acc)` checks at 1,000
  (a list *literal* 100 deep is refused either way, with `conversion nested too deeply (kernel depth budget 103)`). Sum each row, then the
  rows (`countRows`): no sum nests deeper than a row. (2025 Day 7 found an accumulator walk the slower one: time both.) Here
  `fable check --force-depth=300` makes the sum of 150 check, but `scripts/` and the readers run plain `fable check`: don't rely on it.
- **A guard that only keeps a test complete**: `natSub(2b, a)` truncates, so where 2b < a the test would demand a mark at a made-up place.
  Asking the specification's own equation there first (`twiceAsFar(q, a, b) ? … : true`) costs the proof nothing, since it only uses the test
  where the equation holds; deleting the guard still checks, and refuses the example. Work out which tests a proof needs and which only make
  the certificate pass.
- **A count of places, not pairs**: the antinodes of several pairs can coincide, so count the marked places with a walk and certify each mark by
  one witness pair; the second half ("every pair's antinode is marked") is the one that needs every pair, in any order the specification has it
  (`crossAll` of the list with itself, not `allPairs`, which gives i < j only and is a type error at the use).
- `fable:string`'s `isAlphaNum` accepts `_`: a guard for "a letter or a digit" excludes it by hand.

### The release, 0.48.0 (2024 Day 8 part 2)

- **A brute force over unary products in a pin is costly.** The shoelace is six `natMul`s: the example's 34 over 144 places and 49
  ordered pairs added 83 s to `fable check` with the frequency test first, and 117 s with the arithmetic first (part 1's doubling was
  the cheap test there, so the order that wins depends on what each test costs). Pin small maps (the T example, 3 × 3), and let
  `results.md` hold the large example.
- **An induction written once for any row test.** State what a row test must give as a Π type over the test,
  `RowLemma(t, …) = (row, r, x, y, …, ok : IsTrue(t(row, x, y, di))) -> RowGood(…)`, prove the walk (`rowsAll(t, …)`) for every `t` that
  has it, and prove the lemma for each test (`zeroLemma`, `succLemma`). The walk's `t(row0, …)` in a hypothesis needs `andLI`/`andRI`
  with the implicits written out (2026 Day 10 part 2's rule).
- **A small remainder in unary still costs.** A row test read its remainder (up to d) into unary and computed X − Y with `binInt` at every
  row; a profile at 150 rows had 27% in the test and 10% in `binInt`. With the remainder read into binary (`binOfFuel`) and compared
  with `binLt`/`binEq` (proven equal to `natLt`/`natEq`), and X − Y carried along the walk as an `Int`, both changes together took the
  500-row input from 81 s to 49 s.
- **A hint bug the input lets through needs a case each.** Walking by b − a without the gcd, and stopping at the first place off a ragged
  map, both print 927 on our input (no pair there has a common factor, no line leaves a row and comes back); `cases/common-factor`
  and `cases/reentry` refuse them.

### The release, 0.48.1 (2024 Day 9)

- **Write every implicit in a hypothesis that a `switch … Refl` refines, constructors included.** With
  `el : Id<List<Option<Int>>>[Cons(Some(x), l1), appendList(m, restL)]`, after `switch m` to `Cons(h, t)`, `switch el { Refl => … }` is
  ``cannot refine index `appendList<?A<x, l1, …>>(t, restL)` against `l1` of constructor Refl — no without-K unification rule decides this
  equation. Match at a generic index instead …``: the element type, fixed by `Id<List<Option<Int>>>`, is still a metavariable there, and the
  message points at the without-K rules instead. `appendList<Option<Int>>(m, restL)` fixes that one, and the same error comes back for
  `Some<?A<…>>(x)`. Annotated, `Cons<Option<Int>>(Some<Int>(x), l1)`, it checks. The day's file writes them everywhere (`<Block>`, `<Int>`), the
  simplest rule that holds.
- **A half-annotated hypothesis can run the compiler out of stack.** With `el`'s `Cons(Some(x), l1)` unannotated, a constructor argument
  `cong((n : Nat) => predN(n), ek)` (next to an `IsTrue(…)` field) is ``budget error: the compiler ran out of JavaScript stack; the program is
  not judged ill-typed …``; the same proof behind a lemma (`predEq`) checks, and so does the inline `cong` once `el` is annotated (25 lines
  reproduce it; without the `IsTrue` field it checks).
- **A specification that contains the program's run can still be wrong**: "the leftmost free block" weakened to "any free block" still has
  every move the two pointers make: with that change and one line of a lemma adjusted (it proved more than the weaker field asks), the
  rest of 2024 Day 9 checks and prints 1928 (a control with the uniqueness proof removed). The theorem that the process has one end (`onlyEnd`, from
  `Forced` and `Stuck`) is refused instead. Prove uniqueness for a "do this until" specification: it is what makes it say "the".
- **`appendList(xs, f(rest))` is a loop too**: the plain and `--opt` bundles emit `layout` (`appendList(replicate(…), layout(…))`) as a
  `while (true)` building the list front first. We had written a reversed loop (`layoutRev`) to avoid a stack overflow that a 200,000-digit map
  doesn't cause; it stays because it saves building the disk twice (0.62 s against 0.78 s on the input × 10). Measure before working around a stack.
- **An equation between two different recursive functions, a call against `reverseOnto`, checks**: `Id<Disk>[layoutRev(id, file, ds, acc),
  reverseOnto(layout(id, file, ds), acc)]` by induction with one lemma, as 2024 Day 3's guess predicts (the sides differ at the top once unfolded).
- **A trace pinned move by move is cheap; a pin through the program isn't needed.** Each line of the puzzle's trace as a `const` of type
  `Move(blocksOf("…"), blocksOf("…"))` with the cut written out, chained with `Go`, checks in well under a second for twelve moves; running the
  program on the example in a pin cost 10 s. With the uniqueness theorem, an `erased function` taking *any* answer for the example proves
  its number (`exampleAnswer`): the trace's end is the only end.
- **Names across `lib/` modules, again**: `lib/steps.fab` has a type `Steps` and `lib/rangesum.fab` a constructor `Start`, so `lib/run.fab`'s
  family is `SoFar` with `Begun`/`Took`. Grep `lib/` before naming a type or constructor there.
- A checksum from the wrong position (`checksumFrom(1, d)`), with the pins removed, is not a mismatch but
  `budget error: definitions force too deeply (force budget 103)` at the lemma that compares it with `checksumFrom(0, …)`: 2024 Day 3 part 2's
  "one recursive function at two first arguments".

### The release, 0.48.1 (2024 Day 9 part 2)

- **A specification function run on the whole input can overflow the stack.** Part 1's `checksumFrom` (`worth(p, b) + checksumFrom(p + 1,
  rest)`, one frame per block) was never run by part 1's program; part 2 called it on 95,177 blocks: `Maximum call stack size exceeded`.
  Run an accumulator twin (`checksumAcc`) and prove `Id<Int>[checksumAcc(p, d, acc), acc + checksumFrom(p, d)]` by induction (the "call
  against a sum" shape, which checks with no lemma).
- **Unary numbers in a data structure cost their size per comparison.** A segment tree whose nodes keep `maxN` of their children's tops
  compared two gaps of 90,000 blocks at every attempt: 26 s for 10,000 files. Cap the size at the largest query (`minN(rem, 9)`, files
  have at most nine blocks): 0.19 s. A miss then means "too small" only for s ≤ 9, so the invariant "every file has at most nine
  blocks" goes into the loop's state, and `capLt` (`lib/natprops.fab` N24) uses it. A cap below the longest file is refused at the digit 9.
- **`natAdd` recurses on its left argument, so add the small number on the left.** An accumulator `natAdd(pend, d)` costs O(pend) per
  step (5.4 s for one gap of 90,000 blocks); `natAdd(d, pend)` costs at most nine, and `plusComm` bridges the one lemma that wanted the
  other order.
- **Index a container by the list it holds**, `MaxTree<A>(size)[xs]` with `MTwo<ys, zs>(…) -> MaxTree<A>(size)[appendList<A>(ys, zs)]`,
  rather than defining its list by a function of the tree (which a node's own proof field would need while the type is being defined).
  Every operation states its effect on the list (`LHit`'s `was`/`isNow`, `HasLast`'s `e`), and the proofs about the contents never look
  inside the tree. Day 8's checker bug about a family with a type parameter, a value parameter and an index did not show: a compile-time
  `Refl` through `maxTreeOf`, `leftmost` and `mtTop` checks with 0.48.1 (with a function as the value parameter).
- **A function used only in types that reads an erased field must be `erased` itself**: `flat` over `MkPiece(erased xs, t)` as a plain
  `function` is ``quantity error: `xs` is erased (0 runtime uses) but is used between 0 and many times``.
- **A `switch` on an erased variable refines the hypotheses that mention it**, in an `erased function` with no goal lambda: `hitStepX`
  takes the library's hit `x : Cell` with `was : Id<List<Cell>>[rs, appendList<Cell>(pre, Cons<Cell>(x, post))]`, and after
  `switch x { MkCell(gx, i, lc) => switch gx { MkGap(m, rem) => … } }` both `was` and `big` are about `MkCell(MkGap(m, rem), i, lc)`.
- **Size the oracle on the inputs that stress the program.** `part2.py`'s first version fell back to an O(n · B) scan when a file had length
  zero, so the input repeated three times (which turns gaps into files, some of length zero) ran for minutes. Merging spans at the span level and
  bucketing lengths of nine or more together made it O(n log n).

### The release, 0.48.1 (2024 Day 10)

- **A sum's congruence can't be stated.** `Id<Int>[sumOf<K>(f, ks), sumOf<K>(g, ks)]` as the type of a lemma that switches on `ks`, with holes in
  both arms, is ``budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too
  deeply nested)``; over `List<Int>` without the type parameter it is ``budget error: definitions force too deeply (force budget 103)``, and
  passing such an equation through (no `switch`) checks. It is 2024 Day 3 part 2's "one recursive function at two arguments", with a function as
  the argument that differs. State a sum of counts as a relation with a uniqueness theorem instead (`Counts`, `oneCounts`, `lib/pairs.fab` P14).
- **A nullary constructor of a family with a predicate parameter needs its implicits**: `Nil => NoKeys;` is
  ``cannot unify Counts<A, K>(?F)[Nil<K>, 0] with Counts<A, K>(F)[Nil<K>, sumOf<K>(cnt, Nil<K>)]``; `NoKeys<A, K, F>` checks.
- **`implies` in a test computes its conclusion every time**, like `both` (2026 Day 10 part 2): `implies(rises(…), within(…))` scanned every
  neighbour's list, rising or not, and the input tiled 10 × 10 took 8.9 s; with `rises(…) ? within(…) : true` 4.9 s, and the proofs, which
  read it with `mp`, didn't change.
- **The heights can be the rank.** When every step of the specification goes up, "levels left" lowers along every step, so `reachAll` needs no
  ranks in the hints: one lemma over the 100 pairs of digits, with or-patterns.
- **"Has a path to the goal" is "reached from the goal backwards"** (`pathBack`, `backPath`): marks attached to the end of the paths are then
  proven with the `Reach` theorems as they are.
- **The pin forms again: `Id<Bool>[t, true] = Refl` cost 3 s where `IsTrue(t) = trivial` cost 24 s** (the window test over an 8 × 8 example
  with hints), the same way round as 2024 Day 5.
- **A pin of a trail written step by step catches a wrong step**: a `Path` of `MkClimb(d, Refl, trivial)` steps checks with every position
  inferred from `nbP`, and a wrong turn is ``cannot unify Truth with IsTrue(rises(…))`` at that step.
- **Unary positions cost their size at scale**: a window test that compares lists of positions takes two thirds of a 580 × 580 map's 4.9 s in
  `natEq` on rows up to 580; on the 58 × 58 input it is 0.07 s. Share the naturals (one array of them, each `S` of the one before) so that
  building the positions is free.

### The release, 0.48.1 (2024 Day 10 part 2)

- **A top-level name that an import also binds is not shadowed: a use is ambiguous, or silently the import's.** With `oneCounts` imported from
  `lib/pairs.fab` and a `const oneCounts : List<List<Int>>` later in the file, a use `oneCounts<List<Pos>, Pos>(…)` far above it is
  ``scope error: ambiguous name `oneCounts` — qualify it; candidates: part2.oneCounts (…), pairs.oneCounts (…)``, and nothing is said at the
  `const`. In a control, `const twice : Int = 3;` next to an imported function `twice` lets `twice(x)` check and run the import's (`use(5)`
  prints 10), and `twice + x` is ambiguous; with a generic import `ident<A>`, `ident(x)` is ambiguous too. A local *binder* does shadow an import (the gotcha above); a top-level one doesn't. Rename it.
- **`IsTrue(natLt(n, n))` doesn't compute for an unknown n**, so `switch h { }` on it is `coverage error: empty switch`. Transport it along
  `natLtIrr(n)` to `IsTrue(false)` first (`lib/natprops.fab`'s `noSucc`).
- **An equation between two `Option`s can't refute what both sides make `None`.** `nbInjAt(r, c, d1, d2, e : Id<Option<Pos>>[nb(r, c, d1), nb(r, c, d2)])`
  can't rule out `Up` against `Left` at (0, 0), where both are `None`: ``impossible arm for constructor Left is reachable``. State it with the
  common neighbour, `e1 : …[nb(…, d1), Some(q)]`, `e2 : …[nb(…, d2), Some(q)]`, which is all a use has anyway; the edge arms then become `impossible`.
- **A test's sum and the library's sum meet by conversion.** The test gives, through `eqSound`, `n = a + b + c + d` grouped from the left, and
  `unionHowMany` over the literal list of four directions gives `sumOf`, which computes to `a + (b + (c + (d + 0)))`: `sameHowMany` takes one for
  the other with no lemma.
- **A changed test first fails where a proof restates it, not where the proof needs it.** A helper that takes the test's hypothesis written
  out (`topOrNot(…, okv : IsTrue(s ? n === 1 : n === … ))`) reports every change of `cellOk` at its call, the same message for each. Change the
  restatement as well, and the error moves to the step that needs the dropped part (`topTrails` for a 9 counted 0, the union for a forgotten side).
- **A count certificate is simpler than a set certificate.** Part 1 needed lists of positions, a test for repeats and a second walk; counts
  need one `Int` per cell, the recurrence tested with `===`, and the heights as the rank. Part 2's own proofs and program took 11 s of the
  38 s check (part 1, imported, is checked again with its pins), its pins about 5 s.

### The release, 0.48.1 (2024 Day 11)

- **`iterSame` can't bridge two named steps.** With `after(n, row) = iter(n, blink, row)` and the library's theorems about
  `iter(n, spreadBy(rule), row)`, where `blink(ys) = spreadBy(rule)(ys)` is `Refl`, the proof is
  ``budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to compare; … (while comparing
  a call of `spreadBy` with a call of `blink`, which kept unfolding …)``, and so is the instance `iterSame(k, spreadBy(rule), blink, (ys) => Refl, row)`
  itself. It is 2024 Day 2's "one function at two different recursive function arguments", met through the lemma meant to connect them. Write the
  specification with the library's step (`spreadN(n, rule, row)`), so that only one step function ever appears in a type.
- **A helper the proof needs can break a loop.** `sumsTo` called `sumsAt` (the lookup's `Option` as a variable, for the proof to split) in its
  `Cons` arm, and the two were mutually recursive, not a loop: a row of 20,000 stones overflowed node's stack. With the `switch` on the lookup
  written inline in `sumsTo` it is a `while (true)`, and the proofs still call `sumsAt`: the checker converts `sumsTo`'s unfolded arm into
  `sumsAt` at `o := levelLook(…)` with no lemma.
- **A pin can't call `stringSplit`** (it doesn't compute in types, above): a refusal of the reading is pinned with the guess
  written out, `eq(render(Cons(7, Cons(1, Nil))), "007 1")` against `false`.
- **The puzzle's numbers as text compute in types**: `showInt`, `strlen`, `substr` and `parseIntStr` evaluate on 10-digit numbers, so all six lines
  of the example's trace check as `Id<String>[render(after(…)), "…"] = Refl`; with the day's other pins they cost about 3 s of a 12 s check.

### The release, 0.48.1 (2024 Day 11 part 2)

- **`fable:array`'s `arraySortBy` is about 5× slower than node's own sort**: 463,473 `Int`s took 1.47 s in the `--opt` bundle, and
  `Array.prototype.sort` with the same comparator 0.27 s. The emitted merge sort counts its indices as BigInts (`let k = 0n`, a
  `Number(i)` and a bounds check per access) and copies the scratch array back after every pass. `lib/tab.fab`'s `tabFromItems` sorts
  with it, which made building the search tables half of 2024 Day 11's run at 75 blinks. Fine at puzzle size; measure it before blaming
  the certificate.
- **A part that only changes a constant**: export part 1's `main` body as `runDay(default)` and write part 2's `main` as
  `effect function main() -{IO}-> Unit = runDay(75)!` (an `=` body with `!` is accepted for an effect function). The literal is then
  trusted, and only the reference in `results.md` pins it: `runDay(74)` checks and prints the right count for 74.
- **Stress the dimension a part scales.** Part 2 multiplied the blinks, and the levels of 2024 Day 11's certificate are built (`levelsOf`, a
  call under a constructor with `!`) and tested (`levelsOk`, `both(…, levelsOk(below))`) by plain recursion, one frame per blink: a single
  stone answers at 5,000 blinks and overflows node's stack at 5,500, in both bundles. Many stones or a long run would never have shown it.
- **Counts past 2⁵³ are where a double goes wrong silently**; `Int` is a BigInt, so a test case just above it (2024 Day 11's
  `cases/beyond-doubles`, where a double-based count is off by one) costs nothing and documents the point.

### The release, 0.48.1 (2024 Day 12)

- **`fable check` can run out of node's stack after judging the whole file, from the modules it loads.** The message is
  ``budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too deeply nested)``,
  with no location. Errors above it are reported first, so a file cut short to find the cause checks. The cost adds up over everything loaded:
  the day's import block needed 1,093 KB of stack with `fable:intprops` and 918 KB without (node's default is about 984 KB), `lib/letters.fab` was
  worth about 90 KB, and the day's own first 757 lines needed 987 KB checked directly and 990 KB through an import, so splitting a file doesn't
  help. Measure with `node --stack-size=N $(readlink -f $(which fable)) check f.fab` and a bisection on N; `scripts/` runs plain `fable`, so the
  day must fit the default. 2024 Day 12 needs 900–940 KB.
- **`eqSound` can't be copied out of `fable:intprops`**: it rests on host primitives, and in a non-`fable:` module naming one is
  ``scope error: `hostIntLtShift` is a host primitive of the standard library: only a `fable:` module names it — prove the law from `ltShift`,
  exported by `fable:intprops` ``. Every standard module with a sound `Int` equality goes through `fable:intprops`. For sums, compute in `Bin`
  and carry the result to `Int` with `binEqInt` and `addInt` (`lib/sum4.fab`).
- **A projection `hn.parent` of a variable that a proof later splits doesn't reduce in hypotheses.** A lemma that switches `o : Option<L>` to
  `Some(y)`, then `y`, then its label `Some(hn)`, is refused with ``impossible arm … is reachable`` or a mismatch at `upIn(c, o)` when the
  test read `hn.parent`. In a control, `switch o { …; Some(h) => h.par; }` fails where `switch h { MkH(x, p) => p; }` checks. Read the fields of
  a hint by small `switch` functions (`hRoot`, `hPar`, …) and never project it in anything a proof unfolds.
- **`stringCodeAt` doesn't compute in types** (`Id<Option<Int>>[stringCodeAt("C", 0), Some(67)] = Refl` is refused), like `stringSplit`: a
  guess built on it can't be pinned. `substr` with `natToInt` of a `Nat` does compute, so a printer through a string of capitals can.
- **A changed test fails first where a proof restates it**, again (2024 Day 10 part 2): every variant without a test the proof needs was refused
  at the lemma that spells the test out (`closedAt`, `upRank`, `areaAt`). Change the restatement as well, and the error moves to the step that
  needs the dropped part (`upSame` for the parent's plant, `plotsAt` for a plot's own 1).
- **A joint mistake in a product shows only in a pin**: area + perimeter in both the specification's `Price` and the program's `priceIn` checks
  (the proof only uses that they agree), and only the sum of the puzzle's 4 × 4 map, 140, refuses it.
- **A printer for printing back must be unambiguous on every value of its type, not only on what the guess makes.** With plants as
  `Nat` and `substr(capitals, n, n + 1)`, every plant from 26 up printed as `""`, so the text `AAA` printed back from three A's (price 24)
  and from A, 26, A, A (price 20): two gardens, two totals, an `Answer` for each, and no proof or test notices (the proofs are about the garden in the answer, and a run on
  the input never meets a garden the guess doesn't build). Give the extra values a self-delimiting spelling (`#26#`) and pin it.
- **`natToInt(lengthNat(row))` overflows node's stack on a long row** (12,000 plots), the 2026 Day 4 gotcha met in effectful code: count
  with a loop. A one-row input of 20,000 is the stress test that finds it; squares and columns don't.
- **Positions in reading order cost their size twice at scale**: the read-out `sumOfAcc(priceOf(lg), plots(g), 0)` looks each plot up with `atPos`
  (a walk over the rows), and roots are compared as unary positions, so the input ×10 took 7.6 s against 0.4 s for the input. Fine at puzzle size.

### The release, 0.48.1 (2024 Day 12 part 2)

- **What fills the checker's stack: one frame per recorded argument, over every module loaded.** After type checking, the release walks a list
  of recorded arguments with a function that isn't a loop (`ok(rest) && ok(head)`). It records an argument whose type it can't see to be inhabited: an
  element of an abstract type `A`, an `Id`, an `IsTrue`, a function hypothesis. node's default stack holds about 7,000 of them. So generic lemmas
  with long parameter lists are what costs (`lib/pairs.fab` 1,120, `lib/howmany.fab` 776), and a flat module of 10,000 functions costs nothing.
  Splitting a file doesn't help; *loading less* does. Counted with an instrumented scratch copy of the compiler.
- **A one-line import can cost hundreds of them**: `lib/linked.fab` took `ltDown` from `lib/reach.fab` and loaded all of it (269); 2024 Day 10 part 2
  took `consHead` from `lib/cut.fab` (125). Move such a lemma to a module that is loaded anyway. A module may re-export a name it imports, so the
  old import path keeps working.
- **An addition to `lib/` broke an earlier day.** 2024 Day 12 part 1's additions to `grid.fab`, `bin.fab` and `pairs.fab` pushed 2024 Day 10 part 2
  to 7,169 recorded arguments: it no longer checked, and nothing told us, since additions weren't re-checked. They are modules of their own now.
- **A part 2 that counts something else: make what is counted a parameter.** `W : Counting` (`(Garden, Pos) -> (Fence) -> Prop`) in the
  specification, a `rule` in the test, and `Law(W, rule)` between them as an erased argument of the program; part 2 is one rule and one law.
- **Count runs by their first element.** "Each straight section counts once" is the count of the fences that continue no other, a local
  property. That this counts sections is a theorem in two halves: from any fence back to a first one (induction on the coordinate, `sectionStart`),
  and no section has two (`firstOne`, `lib/linked.fab`).
- **An instrumented compiler lies about its own limits**: a counter inside the overflowing function made its frame bigger, and days that
  check with `fable` failed with the copy. Take counts from the copy, and pass or fail from the real one.

### The release, 0.48.1 (2024 Day 13)

- **One argument too many for a constructor of a parameterized family gives a misleading message.** `data P(n : Int) { MkP(a : Int, b : Int) }` with `MkP(1, 2, 5)` is
  ``a constructor's data parameter is not written among its arguments: `n` is implicit, … drop the argument `1` written for it``, though 1 is right and 5 is extra. Without the parameter
  it says `applied to too many arguments`. We met it by deleting a field from `Best`: the message pointed at the first argument of a call that had lost its fourth.
- **Write an algebraic identity as sums before proving it in `Nat`.** Cramer's a · det = px · by − py · bx needs subtraction and signs; `x·d + py·bx = px·by` with
  `ax·by = ay·bx + d` needs neither. The other unknown and the other sign are the same lemma with the letters exchanged.
- **A sweep must count refusals, and make the rare kind of input common.** A test per axis refused a collinear machine whose axes each divide exactly but not together
  (`cases/collinear-two-quotients`). All proofs held, and the input and the example were right; 40% collinear machines in the sweep showed it in 10 s.
- **A pin's numbers are walked in unary**: `80*34 + 40*67 = 5400` cost 10 s of `fable check`, and three such pins took the file from 9 s to 32 s. Pin the same rule on numbers below 10.
- **Run a limit before you write it down.** A cap of 100,000 rows was meant as a refusal; just below it the program ran for over 50 s, since `natBin(i)` counts i in unary and
  the rows cost c²/2. At 10,000 it takes a second. Keep a case on each side of a cap, and give the cap its own message.
- **Weaken a test and its restatement in the proof together** (2024 Day 10 part 2) before saying which step needs it: the first error of four of our variants was only the restatement.

### The release, 0.48.1 (2024 Day 13 part 2)

- **Give a computed part of the specification its own theorem.** `corrected` calls a digit adder with a carry; `correctedMeans` restates "wins the corrected machine" as the puzzle's sum, so a
  reader trusts that line and not the adder. The output type names the changed list (`Outcome(correctedAll(far, ms))`), so running on the unchanged one is a type error.
- **Write a second reading of a list in the shape of the first.** `low` (last digit first) as `natAdd(natMul(low(rest), 10), d)`, the shape of `numFrom`'s accumulator, makes both reversal lemmas
  `Refl` at every step. Written `d + 10 * low(rest)`, each step needs a `plusComm` under `cong((z : Nat) => numFrom(z, rest), …)`, which checks too: `numFrom` at two first
  arguments is not the budget error of 2024 Day 3 part 2, whose recursive call was under a `+` (here it is a tail call).
- **200 cases of a finite table are cheap** (`columnIs`, two or-patterns under an `if` on the carry): lib/decadd.fab checks in about 8 s, of which lib/decimal.fab, which it imports, takes 5.5 to 6.
- **An answer that needs no change of method is what a specification without the estimate buys.** Part 1 left "no more than 100 times" out of `Best`; with it, part 2 would have been a new specification.

### The release, 0.48.1 (2024 Day 14)

- **State a subtraction as the other direction's sum.** "x − n modulo w is r" is "n steps onward from r lead to x": one theorem (`upLands`) and `undo` cover negative speeds, with no `emod` in a proof.
- **Mistakes shared by specification and program print certified wrong numbers.** A sign read the wrong way (226164736) and the middle counted as a half (242093124) both check once the pins are gone. Try such joint
  variants with the pins deleted, and give each trusted choice a pin that differs: a worked trace from the puzzle fixes axes, signs and both edges at once.
- **An example with equal counts can't tell them apart.** With 1, 3, 4, 1 robots, a product that takes the first quadrant twice and never the last one prints 12, checks, and prints 246474900 on the input. Pin such a
  product on counts that are all different (1, 2, 3, 5).
- **Pin the specification on the puzzle's picture, not the program on the puzzle's input.** Twelve robots through `place` cost the checker about 25 s, by a list or one by one; the twelve tiles of the picture written out, counted by
  the specification, cost nothing we could measure. `results.md` runs the example through the program.
- **A lambda that calls a function with a known constructor converts by itself**: `iter(n, (z) => moved(size, Onward(k), z), x)` is accepted for `iter(n, (y) => iter(k, (z) => wrapUp(size, z), y), x)`, since `moved` isn't
  recursive. (2024 Day 11's budget error is about two *recursive* step functions.)
- **Take a step function as a parameter to prove two directions at once** (`rounds(…, step : (Nat, Nat) -> Nat, …)`), and call it with the named function.
- **`mul(a, b)` against `mul(a, c)` is a budget error, not a mismatch** (`conversion nested too deeply (kernel depth budget 103)`; `lib/bin.fab`'s `mul`, or a copy of it); `mul(a, b)` against `mul(c, b)`, or `add` in its place, is a
  plain `cannot unify`. So a budget error at a product of binary numbers can simply mean that a factor is the wrong one: compare the factors one by one.
- `default` is a reserved word (``lex error: `default` is a JavaScript reserved word and cannot be used as an identifier``).
- **`totality error: … it reaches `bitsOf``**: a hint function that halves an `Int` keeps the whole program out of the pins. Take the fuel from a `Bin`'s length instead (`bitsUpTo`, `lib/cramer.fab`'s `width`).

### The release, 0.48.1 (2024 Day 14 part 2)

- **An open question needs a specification and a robustness check, of the specification itself.** "A picture" has no definition. Write one sentence as a type, then vary its constant and try unrelated readings in the reference: boxes of 1/4 to 1/2 of the space and
  five other criteria all name the same second, and 1/5 is too small (221 of 500 robots). We first counted windows on each axis alone, which suggested that 1/5 works and that 1/2 doesn't: both wrong for boxes.
- **A shortcut can need a tighter constant than the specification.** With half the space, every day of either axis is crowded by chance (all 101 and all 103), no second is ruled out, and the program ran for over 50 s, though 6516 would still be the only answer.
- **A hint that only saves time hides its bugs.** A chain of windows that fails its test makes a day "busy", never the answer wrong. Time the program, and count how often the slow path runs.
- **Time the slow path by itself.** On the input `look` runs once and its hint is right. An input with two different majorities (`cases/two-majorities`, and one at full size) took 5.7 s for one second; a test per column before the boxes made it about 2 s.
- **A generator can ask for the impossible.** Robots on 9 × 6 tiles repeat after 18 seconds, not 54, so no input meets for the first time at second 31. Use sizes without a common factor for late answers, and keep one case with a common factor.
- **A list of proof-carrying days as a circle**: `Now` holds the current day, the days that remain and a proof that they end at the size; at the end it takes the first day's list again. No index into a table, no remainder.
- `Never` is reserved as a constructor name too (``type error: `Never` is a reserved builtin name and cannot be redefined``).

### The release, 0.48.1 (2024 Day 15)

- **`box` and `Map` are reserved, a constructor's field name included**: ``type error: `box` is a reserved builtin name and cannot be redefined``. Day 15's tile is `Crate`, its map `Layout`.
- **A specification with a "nothing happens" outcome needs a uniqueness theorem.** With the wall dropped from `Halted`, or the clear way from `Went`, the whole program still checks once the uniqueness proof is removed (measured both ways).
- **A proof of uniqueness can call the program.** Two grids with the same rules are equal place by place, but only by knowing whether something came to a place, and a `Prop` can't be tested. The list that the program's total walk finds can (`oneWent`).
- **Fuel with a proof that it suffices.** State the bound so that one step peels it: "off the map *within* f steps" (`isNone(…) ? true : runsOff(k, …)`) needed no more facts, "off the map after exactly f steps" needed "x is on the map" at each step.
  The arm where the fuel is used up then has an `IsTrue(false)`, and no refusal is needed.
- **A run in one pin can be out of reach where a pin per step is cheap** (cause not isolated). On an 8 × 8 map six moves in one `Refl` added a few seconds, seven about 25, and fifteen hadn't checked after 170 s; the same 15 moves as 15 pins, each from a written map to a written map, took about 6 s together. `Obey(goes(…, move1), …)`
  joins them into a run of the specification, and uniqueness makes it a theorem about any answer (`smallAnswer`).

### The release, 0.48.1 (2024 Day 15 part 2)

- **A pin as an `erased function` can be much cheaper than as a `const`.** One attempt that pushes nothing: `const m : Id<Room>[attempt(at7, Left, size, trivial, Refl).t, at8] = Refl;` added 6 to 8 s to `fable check`, the same equation as
  `erased function m() -> … = Refl` 1 to 2 s, and with the last proof as a parameter (`m(f : Fits(at7, size))`) less than one. Cause not isolated: a small loop with an erased proof argument shows no difference. Time both forms, and change one thing at a
  time: we first blamed the `Refl`, having changed the form as well.
- **Pin a step as the proof itself**: `erased function move1(f : …) -> Attempt[at0, Left, at1] = attempt(at0, Left, size, trivial, f).ok` checks only if the computed scene is `at1`, with no `Id` and no cast. Part 1's form (an `Id` pin, then `transportT`)
  cost about 4 s more per attempt when the run was put together (we think it evaluates the attempt again to compare): `fable check` took 78 s with it, 31 s with this form.
- **State a bound that needs no side condition.** "Everything reached is on the map" needs the robot on the map, a hypothesis that `runsOne`'s step has no room for. "Everything reached is the robot's place or on the map"
  (`Cons(p, places(g))`, one more unit of fuel) needs none, so the uniqueness proof can call the search on any scene.
- **A specification that names a least set outlives its algorithm.** Part 1's proofs about a line were all replaced. `Attempt` was copied word for word over the new tiles, and `Shoved`, `Runs` and their uniqueness theorems were used unchanged.
- **Measure whether a sweep reaches what is new.** Part 1's generator made one or two trees in 200 files. Count the new kind of event in the oracle, and shape the generator until it is common.

### The release, 0.48.1 (2024 Day 16)

- **A theorem applied to a small instance is a cheap pin of the whole specification.** `erased function westLowest() -> Least(Finishes(west, five), intToNat(11)) = lowestIs(west, westTable, …, trivial, …)` runs the test on a table written out
  by a script and states what the rules mean there. Two mazes of two and six tiles, with the other pins, added about 1.5 s to a 12 s check. Pick an instance where the plausible mistakes give other numbers.
- **Make a large constant of the puzzle a parameter of the specification** (`turn : Bin`): proofs hold for any cost, pins use 5, and only the answer's type names 1000, in binary. `trivial` proves `IsTrue(natLt(Z, toNat(thousand)))`.
- **A statement `if` without `else` outside a loop has to `return`**: ``type error: the branch of a guard `if (c) { ... }` (with no `else`) must end in `return` on every path``. We had guarded the search's start with one; it wasn't needed, since the maze's type
  says that there is exactly one `S` (and `arraySet` out of range changes nothing).
- **The best arrival may hide a bug in the examples**: both arrive at the end facing up, so a search that reads only that facing prints both right and is refused on the input.
- **A maze can't be stacked to make it larger**: three copies have three starts. Generate the large inputs (a serpentine, an empty room, one long row), each of which stresses something else.

### The release, 0.48.1 (2024 Day 16 part 2)

- **Turn "not equal" into "less".** A mark that must be there *if and only if* a sum fits needs the sum test to be right when it says no. When the numbers are known to lie on one side (a label is at most the mover's plus the cost), ask the gaps for a strict `binLt`
  instead: a yes on both sides, and `sumIsSound` and `binLtSound` are enough.
- **Lay a second hint over the first.** `labelGrid(labelGrid(g, h), ms)` is a grid whose items are the tiles with their scores; `lib/laid.fab`'s `itemHere` gives back part 1's labelled tile, so part 1's test and theorems are used unchanged.
- **Reasons that go up need a ceiling, reasons that go down have 0.** An induction along marks with growing labels takes "what is left up to n" as its measure, and the test has to ask that each label is at most n.
- **A pair has no `.0`**: `m.0` on a `[Int, Int]` is ``type error: a pair has no field 0``. Give the two a small `data`.
- **`natToInt` of a position again** (2024 Day 12): the column of the end tile, converted once, overflowed node's stack on a row of 20,000 tiles. Use `natToIntAcc` (`lib/nat.fab`), and keep the one-row input among the large ones.
- **Look for the smallest input on which each plausible mistake shows**, with a script that runs the mistakes in Python on random tiny inputs: it found a 2 × 2 and a 3 × 3 maze here, small enough to be pins, where both examples and the input can't tell one of the
  mistakes from the right program.

### The release, 0.48.1 (2024 Day 17)

- **Proven correct and exponentially slow.** `shr(k, a)` goes through the bits of k, two calls per bit, and `bxor` leaves zeros above the top bit: a count with 60 such zeros took 2^60 calls, each of them right. No proof,
  example or input noticed, only the random sweep, by hanging. Wherever a `Bin` drives a recursion, test `isZero` first, and give the sweep a time limit per run, so that a hang is reported as a difference.
- **Put the known factor first.** `Id<Nat>[natMul(n, S(S(Z))), dbl(n)]` refuses every proof we tried, by induction, by `trans` or by `Refl` (`budget error: conversion nested too deeply (kernel depth budget 103)`): two recursive
  functions of one unknown. `natMul(S(S(Z)), n)` computes to a sum, and the same statement checks. So `Quot` is n = d · q + r, divisor first.
- **A refined equation is held against a `switch` in the function's own type.** In `t(n, b, e : Id<Bool>[none(n), b]) -> Id<Nat>[b ? Z : (switch n { Z => Z; S(p) => p; }), …]`, after `if (b) { return …; }` the arm `Z` *in the signature* is
  ``coverage error: arm Z can never match: its refinement gives `e` the type `Id<Bool>[none(Z), false]` … mark the arm `impossible` ``, which would be wrong for b = true. State the lemma for any m in place of the `switch`, and
  let the caller pass it (`shrCase`, `lib/bitwise.fab`).
- **A run in a pin gets several times slower per round of a loop**: four rounds of three instructions 3 s, five 14 s, six more than 50 s (cause not isolated). Two or three rounds say nothing about ten. Prove what the program prints for every input by induction,
  and evaluate that function at the example (`halvingsPrinted`, `halvingsOnly`).
- **Write the implicits of a rule whose index is computed from its fields.** `Cdv(Refl, MkQuot(S(Z), Refl, Refl))` left `?v` and `?q` unsolved in `natAdd(natMul(pow2(?v), ?q), S(Z))` against 13; `Cdv<T5, Z, …>(…)` checks.
- `argAt` is a reserved builtin name (``type error: `argAt` is a reserved builtin name and cannot be redefined``).
- **Run the joint mistakes against the examples, not only against the proofs.** Of ten mistakes made in both the rules and the program, the first pins let four through: operand 3, `bxc` with the wrong register, `adv` with a literal operand, B and C swapped in the display.
- **A fuel of a million in unary costs 0.09 s and 75 MB**, more than the whole run on this input (0.02 s, node included). Measure `node -e 0` before writing "that is node starting up".

### The release, 0.48.1 (2024 Day 17 part 2)

- **Prove a search complete by inverting the specification, not by reasoning about the program.** "Every value that works is in the list" needs a theorem about any derivation of the rules (`follow`). State it for the middle of a round, for every
  register and output, with the code still to do as the induction variable (`dropNat(ip, prog)` is `flat(body)`), one lemma per opcode, and the induction hypothesis as a parameter `ih : Follows(prog, rest)`. It checked at the first try, in about 4 s.
- **Unknown is a value.** A backward search assumes that a step doesn't depend on what it can't know yet. Run it with `Option` registers and let the test accept `None`: the list then provably misses nothing. If `None` can't depend on the value tried, it means that no candidate is ever
  ruled out, so ask once at the start and refuse with that reason (ours first said "too many values").
- **Pin a run on a large number by its digits.** Six rounds on 117440 in binary, one written derivation per round, ran out of the checker's stack; a `Bool` test of the same rounds on its 17 bits, read several times per round, didn't finish in 55 s.
  (Cause not isolated: a type that only names `toNat` of that number checks.) Prove a theorem over a list of digits (`octal(ds)`), instantiate it at the list, and pin the list's value as an `Int`: no measurable cost.
- `lap` is a reserved builtin name (``type error: `lap` is a reserved builtin name and cannot be redefined``).
- **An arm of a nested `switch` whose binder has an empty type** must be `impossible` as well: `InR(m) => switch m { };` with `m : Elem[n, Nil]` is ``coverage error: arm InR can never match: its binder `m` has type … mark the arm `impossible` ``.
- **A test about the input's shape is a precondition of a theorem**, so weakening it is refused where the theorem uses it. Ask for the shape that the proof needs, and refuse the rest by name.
- **Sweep with an oracle that doesn't share the idea.** Trying every A below 8⁸ with numpy, dropping each A at its first wrong output, takes well under a second per program, and needs neither the digit search nor the assumption about B and C.

### The release, 0.48.1 (2024 Day 18)

- **For the distance of one place, don't prove the whole table.** Labels that grow by at most one per step bound every walk from below, and a path that is walked step by step bounds it from above. No label needs a reason
  (`costReal`, 2024 Day 16) unless the other distances matter too. A search that already remembers where it came from gives the path for free.
- **Look for a symmetry of the question before trusting the answers.** Exchanging X and Y mirrors the space with both corners in place, so no input can show it, and no sweep either. Only a pin of the drawing does.
- **A missing arm is excused when any hypothesis in scope is empty** (Handbook §5): `p(h : IsTrue(true), u : IsTrue(false)) -> IsTrue(false) = switch h { }` checks, and is `coverage error: switch is not exhaustive: missing case trivial`
  without `u`. So a weakened test whose lemma still checks may be harmless for a second reason. Look for the empty hypothesis before suspecting the checker.
- **Refuse on numbers in binary before a type's `Nat` is ever built.** `99999999999999999999,0` prints back correctly; comparing its `Bin` with the largest coordinate refuses it at once, `numValue` would never end.
- `byteAt` is a reserved builtin name (``type error: `byteAt` is a reserved builtin name and cannot be redefined``).

### The release, 0.48.1 (2024 Day 18 part 2)

- **A refutation in part 1's answer type pays off later.** `NoWalk` was a side case; part 2 is `Fewest` before the byte and `NoWalk` after it, with no new certificate. Give "there is none" its proof even when the input doesn't need it.
- **State the direction of a monotone property as a type** (`Upward(Blocked)`), and prove it about the specification. A binary search needs that fact to be right, the certificate needs it to say "first", and neither has to be argued in prose.
- **Off by one between "byte i" and "i bytes" is invisible to the proofs** when the specification and the program share it: it checks and prints the byte after the right one (28,28). Pins of the drawings name how many bytes have fallen, not the property, so
  they pass as well. Pin the answer on a tiny instance through the answer's own type (`smallAnswer`, four places and two bytes).
- **Draw the specification, not the program's grid, when many updates lie on it.** A drawing of `memory` after 12 marks cost 0.3 s of `fable check`, after 21 marks of the same list 33 s; the second one asked place by place from `safe` cost about 1 s, and a theorem already says that they agree.
- **A reserved type name as a constructor (`Never`, `Later`, `Box`) used in an `effect function`** is reported as ``scope error: ambiguous name `Never` — qualify it; candidates: Never, part2.Never (…)``, which hides that the name is
  reserved. The same use in a plain function gives the right message, at the `data` (``type error: `Never` is a reserved builtin name and cannot be redefined``). Rename it (ours is `StaysOpen`).
- **An `else { }` outside a loop** is refused like a missing one: ``type error: each branch of an `if`/`else` statement must end in `return` on every path …``. Turn the test round and return early.

### The release, 0.48.1 (2024 Day 19)

- **When every loop is structural, prove the program and drop the certificate.** A dynamic program over a list and a trie has no search order to distrust. `Settled` entries cost nothing at run time (two constants), and the only refusals left are the reading's.
- **Put the table's index in its type** (`V(Cons(x, xs))` for the entry in front of `xs`): asking about the wrong place is `cannot unify Suffixes<A>(…)[xs] with Suffixes<A>(…)[ys]`.
- **An optimization can need an invariant that the type doesn't state.** "The letter fits, so don't look at its siblings" is right for the tries we build and refused by the checker. Doing the extra look-up was cheaper than carrying the invariant.
- **A hypothesis whose index mentions a list that an outer `switch` takes apart isn't refined** (`w : Word<A>[trieOnto<A>(same, ws, t), x, xs]` in the `Cons` arm of `switch ws`, `cannot unify Word<A>[trieOnto<A>(same, ws, t), x, xs] with Word<A>[trieOnto<A>(same, more, …), x, xs]`):
  the goal lambda again.
- **0.48.1 lets a hypothesis be applied in an arm of a `switch` on a `prop`**: `switch p { MkP<k>(q) => f(k); }`, which 0.48.0 refused (2025 Day 3), checks when `f(k)` is the arm's result. Try the direct form before a goal lambda or a helper.
  We didn't test the other positions of 2026 Day 12 and 2025 Day 4 part 2 again (a `prop` constructor's argument, a lemma's argument).
- **A call under a constructor becomes a loop only in the constructor's LAST field.** `Trie`'s fields are letter, flag, `down`, `next`: `insert` loops along `next`, and `spine`, which recurses into `down`, takes a frame per letter (10,000 overflow node's
  stack). Put the field that gets deep last.
- **Check whether the input needs the algorithm.** Plain backtracking takes 7,194 calls on ours, since 131 of the 133 impossible designs have no towel that fits at their front. The exponential case is only in `cases/many-dead-ends`.
- **`HowMany` counts things, a puzzle may count lines.** A design listed twice counts twice; `Distinct` would have refused such an input, `Tallies` doesn't.

### The release, 0.48.1 (2024 Day 19 part 2)

- **Finding is not counting.** A theorem "exactly these words can be read" says nothing about how often. A trie with a new branch for every word passes all of part 1's theorems and gives its right answer; only `addHowMany`'s split asks for `Neat`.
- **Matching a proof at an index used twice needs axiom K**: `switch f` on `f : FrontAs(Q)[TNode(y, …), y, xs, k]` is ``coverage error: matching for constructor AEnd needs axiom K: the self-equation `y` = `y` at type `A` cannot be deleted …``. State the lemma for two letters x and y with `e : Id<A>[x, y]`,
  don't match on e, and use it by `transport`.
- **A step function's type can be pushed through a family**: `Q : (List<A>) -> (B) -> Prop` as a curried predicate makes `HowManyOf<B>(Q(r))` the table's entry type and `mapHowMany`'s argument with no lambda.
- **Don't wait with `pgrep -f name` in a command line that contains the name**: it finds itself. `scripts/build-js.py` takes `JOBS=9` for more cases at a time.

### The release, 0.48.1 (2024 Day 20)

- **To see which proof needs a test, swap the test for another one, not for `true`.** `switch decideBool(true) { Fails(no) => None; … }` is refused as ``coverage error: arm Fails can never match: its binder `no` has type `Id<Bool>[true, false]` … ``,
  before any proof is looked at. With another test in its place the error is at the proof (`cannot unify Id<Bool>[allLow<A>(open, g, h), true] with Id<Bool>[allReal<A>(open, g, h), true]`).
- **Run each plausible mistake in Python on the example and the input before trusting them.** "Only straight cheats" and "the distance to the end is the fair time less the distance from the start" print 44, 5 and 1530, all right. A script that tries random
  tiny maps finds the ones that tell them apart, small enough to be pins. Then run every mistake on the maps you pinned: ours missed one of four until we did.
- **Predict what a broken variant prints, then run it.** We had written that a specification where `E` isn't track prints `no way`; it prints a refusal, since the search from a place that isn't open fails its test.
- **A hypothesis can be stated about all elements of a family of predicates**: `F : (Nat, A) -> (C) -> Prop` with `each : (i : Nat, x : A) -> HowMany<C>(F(i, x), cnt(i, x))` and `key : (C) -> Nat` makes one induction serve four nested sums. Write the implicits of
  the family's constructor out (`MkUpon<A, C, F, i, xs, c>(…)`), as for `AnyOf` above.
- **"One way or the other" with an `Id` in it** needs its own `prop` with `Id` fields (`Either`, `lib/taxicab.fab`): `Or` takes propositions, and an `Id` lives in `Type`.

### The release, 0.48.1 (2024 Day 20 part 2)

- **Vary the puzzle's constant on the puzzle's example.** The numbers that the text gives for 20 picoseconds are the same for 19 and 21. The proofs don't know the constant either, so look for an argument where it shows (`example-20`), and keep a case whose size
  exceeds the window: our first such case counted 0 for every length.
- **If two functions recurse alike, use one as the precondition of the other.** `subBy(a, b, g)` is right if `binLeBy(b, a, g)`: both pass on the same borrow, so the hypothesis computes to the next step's and no inequality about halves is needed.
- **Make the function that is replaced a parameter with its result type** (`Counter`, ending in `Answer(text, most, least)`): the faster version has to bring the same proof, and the old program stays as it is.
- **Write the equation of the fast test for every yes and no** (`Id<Bool>[…]`): a count needs both, and then the old proofs (`savesBy`, `passesBy`) are used unchanged.
- **`natSub(Z, natAdd(Z, d))` doesn't compute to `Z`** for an unknown d: in the `Z` arm of a lemma about v, split d as well (`switch d { Z => Refl; S(k) => Refl; }`, `subLess` in `lib/reachpairs.fab`).
- **Run the old proven program at the new size first.** It gave the answer in 6 s, and was a second oracle for the fast one on the input.

### The release, 0.48.1 (2024 Day 21)

- **Two recursions on one unknown list: say it as a bound and as "whatever number the one is".** `Id<Nat>[weigh(one, last, w), lengthNat(w)]` is the budget error of 2024 Day 2, with `Refl` cases. `natLeq(weigh(…), lengthNat(w))` checks, and so does
  `(e : Id<Nat>[weigh(…), m]) -> Id<Nat>[lengthNat(w), m]` with m a variable, by induction on w with a `switch` on m. Together they do all that the equation would.
- **Give a lemma the result as a variable, too.** `typed(x, route ++ rest) = before(y, typed(y, rest))` compares one recursive function at two keys (`before(x, typed(x, rest))` against `before(y, typed(y, rest))` with `e : Id<K>[x, y]`: budget error, even with `switch e { Refl => Refl; }`).
  "If `typed(y, rest)` is `Some(out)`, then `typed(x, route ++ rest)` is `Some(Cons(y, out))`" checks.
- **Run the well-known shortcut on the example.** "Always sideways first" prints 126384 on it, and 159558 instead of 157230 on our input. Keep such a rule out of the specification, and out of the certificate.
- **Ask which entries of a drawing the pins touch.** The puzzle's rows for `029A` pinned both keypads, so we thought; the arm never moves onto 1, 4 or 7, and a door with 1 and 7 exchanged checked and printed a certified wrong 164364. Break every entry of a
  table once, not one of them. All five sequences that the puzzle shows are pins now; the whole check takes 22 s.
- **`numGuess` can't be used in a pin**: it goes through `stringSplit`, which doesn't compute in types. In a `Refl` that fails, the type before "with" is always the left side twice; the stuck side is the one after "with", printed as a call without a "(that is, …)".
  Write the digits (`numOfDigits`).
- **Declare results in `IsTrue` when they come from a `switch` on a `prop`**: `Id<Bool>[natLeq(a, b), true]` from a `Relay` is ``a proposition eliminates only into a proposition; the exception is an empty one (ex-falso)``, `IsTrue(natLeq(a, b))` checks.

### The release, 0.48.1 (2024 Day 21 part 2)

- **When a part 2 is out of brute force's reach, write a reference with another technique, not the first one with a larger number.** The memoized minimum over routes and a count of neighbouring pairs along fixed routes share no recursion. Compare both with brute force where it can go (six
  robots), then with each other at the puzzle's size.
- **A literal that part 1's examples pinned is unpinned in part 2** when the example is too long to write (here 8 · 10¹⁰ buttons). Say what the neighbouring numbers would mean (26 counts your own keypad as a robot's), and list the literal as trusted.
- **State the index, not the instance, in part 1.** "Two robots" as `Relay[n, …]` made part 2 one line; as two calls of `typed` it would have been a new specification and a new induction.

### The release, 0.48.1 (2024 Day 22)

- **Look for a law of the step before making the steps.** 4.8 million steps on `Vec<Bool>[24]` took 18.4 s; the step commutes with exclusive or, so 2000 of them are one matrix, and the input takes 0.08 s. A step made of shifts, masks and exclusive ors always does.
- **Prove "a linear map is its matrix" for all maps at once**: the induction hypothesis is used at `(v) => f(VCons(false, v))`, another map.
- **Keep the puzzle's large constants in a record that everything takes as a parameter** (`r : Rule`, `pow2(r.bits)`): the proofs never see 2²⁴, and nothing but `main` and the pins names the numbers.
- **`lowBits(w, b)` in a pin is slow far past the top bit of b**: `regInt(lowBits(intToNat(24), …))` of 123, written out in binary, didn't finish in 50 s; at width 8 it takes no time, and so does width 24 on a number of 27 bits. Cause not isolated. We first blamed the way
  the number was made (`binOfFuel`), and wrote that down without a control: alone, it is quick. The pins read the bits of an `Int` directly (`bitsFrom`).
- **A wrong `Id<Int>` pin can run on where a right one is quick.** With a wrong number (or a width of 23), `Id<Int>[regInt(lowBits(…)), 16113920] = Refl` didn't finish in 45 s, and `Id<Bool>[… === 16113920, true] = Refl` is refused in 4 s. Try each pin with a wrong value once.
- **Pin a composition stage by stage, from written values** (`Comes(a, b, Refl, Refl, Refl, …)`), and let a lemma join the stages: three stages at once hadn't finished after 40 s, thirty stages in rows add a few seconds to the check.
- **Try the direct proof before working around a known checker limit.** `cong((z : Bin) => lowBits(k, z), e)` checks, though `lowBits` recurses under a constructor (2024 Day 3 part 2's budget error). We had written `lowXor` around it, with a variable and an equation, for nothing.
- An implicit that the body uses at run time (`w` in `compose`, for `zeros(w)`) is ``type error: the implicit binder `w` is erased (0-quantity) but is used at runtime in the function body``: make it an explicit parameter.

### The release, 0.48.1 (2024 Day 22 part 2)

- **Print the exit code of a check.** `fable check f.fab | grep error` is silent when the compiler is aborted (out of heap: `FATAL ERROR: … JavaScript heap out of memory`, exit code 134), and silence looks like success. We believed it once.
- **Make a known function a parameter of the lemma.** Eight nested look-ups in a five-arm table against 24 small steps ran out of memory at 4.3 GB (about five times more per level: 6 levels 4.7 s, 7 levels 25 s); the same lemma for any f and g with an equation between them (`eightIs`) checks in seconds (we guess because a stuck `f(…)` has nothing to unfold). The
  definitions have to take the parameter too (`eightSteps(f, s)`, `pricesFrom(go, digit, k, s)`).
- **Unrolled straight-line code is `Refl` on unknown bits**: 24 formulas from 50 `xor`s, against the three stages composed and each stage against a mask, check in under a second. Only `xor(b, false)` for an unknown b stands in the way: leave a hole (`None`) where a shift brings
  nothing in, and prove once that a hole is a zero.
- **One lemma can take the file over the stack limit.** `movesIs` as 100 × 27 cases checked alone, needed over 60 KB of stack, and was too much in the whole file (cause not isolated: 2,700 cases of `Id<Digit>[p, p]` cost none, nor did a small copy with other tests). An inverse function (`spelled(by(c)) = c`, 27 cases) and `eqSound` replaced it. To find such a lemma, check the file cut off after
  each part with `node --stack-size=N`.
- **A naming that both sides share is invisible in a maximum.** With every change negated in specification and program, the best total is the same for every input: pin the direction.

### The release, 0.48.1 (2024 Day 23)

- **A deep look-up in a table that is a stuck call costs seconds each time a type mentions it.** A table by four letters is four nested `switch`es of 26 arms. A lemma with one look-up in `walk(xs, t)` or `f(t)` in its signature takes 2 s longer to check,
  even if nothing uses it, and each further mention adds one to two seconds. A look-up in a variable `t` costs nothing, and three levels hardly anything (we guess that the 26⁴ arms are written out). A day's worth of lemmas about it didn't check in 120 s.
  Prove them for unknown operations (`rowAt`, `rowPut`, and the law of writing as a hypothesis), and name the real table in the one call that runs. Even a single instance of the finished theorem at the real table cost 16 s.
- **We had two wrong explanations first**: an alias that has to be unfolded (it is as slow without one), and "every mention of a look-up" (not in a variable). Each took one run of small files with one change at a time to refute. Write an explanation down after its control.
- **A theorem about the printed text must name the function that prints.** Ours was about `showInt(c.n)`, and `report` could have printed `c.n + 1` or the count for another test. Give the text a function of its own (`shown(net, c)`), state the theorem about it, and call it.
- **The same for a long closed list**: a proof about a sum over the 676 names is ``budget error: definitions force too deeply (force budget 103)``. Prove it for any list `ks` with what you need of it (`Distinct`, every name in it), and make `ks` a parameter of the program's function as well.
- **Count over everything there can be, if that is few.** 676 names in a fixed list are complete and distinct once and for all. A list of the names in the input would need both proofs, and a table that may miss.
- **"Starts with t" and "contains a t" agree on the example** (7), not on the input (1314 and 2456). Look for the readings that an example can't tell apart, and pin one of them.
- `Row`, again (2026 Day 9): as a type alias it is ``ambiguous name `Row` — qualify it; candidates: Row, part1.Row (…)``, without the word "reserved".

### The release, 0.48.1 (2024 Day 23 part 2)

- **A part 2 that imports part 1 loads all of its modules, and that alone can be over the stack limit** (`budget error: the compiler ran out of JavaScript stack`, no location). Put what both parts share into a file of its own (`network.fab`). Then look at which modules the shared
  file loads and for what: two lemmas in `lib/byletter.fab` and `lib/product.fab` loaded `pairs.fab` and `howmany.fab`; in a module of their own (`lib/once.fab`) they cost only the day that counts. Measure with `node --stack-size=N`.
- **Lemmas added to a module that the earlier part loads broke the earlier part.** Check part 1 again after every addition to `lib/` that it loads, and prefer a new module.
- **An optimum without a witness: prove the search.** "No clique of 14" has no short certificate. State what is known about *every* list at every moment (`Beaten`), show that each step keeps it and that a finished search establishes it for all lists it was responsible for.
- **A `prop` or a `data`, again**: `Ascending` as a `data` couldn't be proven from a `Sub`, a `prop` (`a proposition eliminates only into a proposition`). As a `prop` it can, and the one lemma that ends in an `Id` (`sameMembers`) splits on the lists instead of the proof.
- **An invariant in a `prop` can't say "equal"**, since an `Id` lives in `Type`. "Part of, and as long" (`Sub` and `natLeq`) says the same and is a proposition; turn it into the `Id` at the end.
- **Recurse on the variable that was split, not on the rebuilt value**: in the arm `Cons(y, u)` of `switch t`, the call `ascendingOf(Cons(y, u))` is `` totality error: `ascendingOf` may not terminate, but its result is a PROPOSITION ``. A helper over the head and the tail (`risesFrom(x, t)`) recurses on u.
- **A theorem of the form "if there is a unique answer, it is printed" says nothing about the other arm.** A program that printed half of a tie checked, until a second theorem (`printedTie`) said what is printed if there is no unique answer. And a message made outside of the
  function that the theorem names (ours for an empty map) isn't covered at all, or makes the claim false.

### The release, 0.48.1 (2024 Day 24)

- **Values that carry their derivation need no rank.** A table of plain marks needs a reason of lower rank per mark (2025 Day 7). If the search can only make `Signal(d)`s, with an erased `Carries(d)[w, v]` in each, the marks are sound by construction, and the closure test alone gives completeness and uniqueness.
- **An untrusted code still has to be right.** `letterNum` counts from 1, so `10 + letterNum(l)` in base 36 gave `aaz` and `ab0` one number. Examples and input were right; a generated chain of 2,220 gates was refused. Pin a routing code's values (`codesApart`), and give generators names that are close.
- **A refusal can be your own bug.** Generate large inputs that must be *answered*, and don't let a message blame the input when the test that failed also covers the search.
- **"Read until there is no more" needs a condition on the rest.** Say in the specification when a reading may stop. Without it the program's own certificate still checks, and only the uniqueness theorem is refused.
- **0.48.1 turns `eq` on `String` into an `Id`**: `strEqSound(a, b, isTrueId(eq(a, b), h))` with `strEqSound` from `fable:stringprops` (and `strEqRefl`), so the notes above that say it can't be done are about 0.48.0. It loads `fable:intprops`.
  We noticed after writing `Alnum`, and kept that: only real names can be written.
- **A guess that uses `eq` and `substr`, not `stringCodeAt`, can be pinned with `Refl`**: `deviceOf(lines)` on ten written lines computes to the device.

### The release, 0.48.1 (2024 Day 24 part 2)

- **Give a lemma the conjunction written out, not the test's name.** `andLI(andRI(ok))` on `ok : IsTrue(rowOk(…))` is `cannot unify IsTrue(rowOk(gs, t, r, x, y, c, z)) with IsTrue(both(?a, both(…, ?b)))` (2026 Day 10 part 2's rule). Instead of writing every
  implicit out, state the hypothesis of the helper as `IsTrue(both(A, both(B, …)))` and pass `ok` as it is: the call converts, and `andLI`/`andRI` need no implicits inside.
- **Make the inputs a function to say "for any input"**: `valued(v, d)` replaces the start values by v's, and part 1's relation and theorems about one device apply to `valued(v, d)` for an unknown v. Only a certificate that listed values has to be replaced.
- **An answer that the input confirms can come from an incomplete search.** Ours wanted each exchange to make a whole bit right; the input was fine, 45 of 89 random adders weren't. Let the generator return what it did, so that a sweep can tell "refused, though there is an answer" from a deserved refusal.
- **Test an unproven uniqueness by enumeration on the smallest instance that has room for the question** (12 gates: 51,975 sets of four pairs, half a second each). It also shows how often the promise fails, here through swaps that change nothing (the two inputs of an OR gate).
- **Undo what an attempt changed, not the whole state**: 4.7 s to 0.27 s on 99 bits.
- `Row` once more (2026 Day 9). `i++` is ``parse error: expected an assignment step `i = ...` in the `for` header``: write `i = i + 1`.
- **An `if` guard outside a loop must return on every path, also when its body is another `if`**: `if (a) { if (b) { return …; } }` is refused at the outer one. Join the conditions or turn them round.

### The release, 0.48.1 (2024 Day 25)

- **If the puzzle explains a rule twice, define it once and prove the other.** The bound and the `<=` of an arithmetic rule are then found by the checker, not by care. Pick the version that talks about the input as the definition.
- **Pin what the text says about each example, not only the total.** "Overlap in the second column" was refused as a list of all overlaps: there is one in the third column too, and the puzzle names only the first.
- **`appendList(xs, switch more { … f(more) … })` is no loop**, `appendList(xs, f(more))` is. Put a separator in front of every item but the first, not between an item and a look at the rest.
- **Two shapes of mistake that proofs and input both let through**: a symmetry of the question (all columns reversed, on both sides), and a mistake in a function that the specification itself uses (`keysOf` losing the last key; our input ends with a lock).
- **Bound the largest input there can be before choosing a technique.** Without repeats, 6⁵ shapes make 60 million pairs at most, three seconds by brute force. Prefix sums over the shapes would be a second theorem that saves nothing.

### The release, 0.48.1 (2023 Day 1)

- **An arm that can't happen may have a true answer.** `outermost` searches from both ends, and "found from the front, not from the back" is absurd. An erased contradiction can't end an arm that runs (2025 Day 3 part 2). But "nothing from the back" by itself proves
  that there is nothing at all, so the arm returns that answer with that proof. Look at what the arm's own facts prove before looking for the contradiction.
- **For the last of something, reuse the search for the first on the reversed list**: one lemma about reversed cuts (`lastBack`) in place of a second loop with its own invariant, for a copy of the list.
- **Let the specification have no answer where the puzzle has none.** With a relation (`Calibration(line, v)`) a line without a digit has no value, and neither has the sum. A function would need an `Option`, or a 0 that nobody asked for. The refusal then carries a refutation.
- **Weaken each field of a specification once, with the uniqueness theorem removed as a control.** "Last" without "no digit after it" checks and prints the right answer; only `oneLast` refuses it.
- **Look for characters that the input doesn't have.** Ours has no `0`, so a reader that doesn't know it is right on the example and on the input. Pin all ten digits.
- `str.isdigit()` and `\d` in Python accept the digits of other scripts (`٣`, and `isdigit` also `²`). Write `[0-9]` in a reference.
- `scripts/build-js.py` takes a day or a year, and no options: `JOBS=6 scripts/build-js.py 2023/day01`. Each case pays for one `fable check`, so run it in the background when a day has many.

### The release, 0.48.1 (2023 Day 1 part 2)

- **If the things searched for are longer than one element, search the places**, each the list from there on. They share their tails (n cells for n places), overlapping words are no special case, and a theorem about elements applies as it is.
- **Try the common reading of a rule on the example before trusting the example.** Matches that don't overlap give 281 too, and a wrong number on the input (25 of 1000 lines). Pin the case that tells the readings apart (`twone`).
- **Making a fixed function a parameter of a whole proven file can be mechanical**: `charsOf` and `digitOf` became `places` and `read` in every definition of part 1, by a script, and it checked at once. Pass a named generic lemma as a lambda (`(l, v, w, p, q) => oneValue<A>(places, read, l, v, w, p, q)`).
- **Membership in a table as `Id<Option<…>>[nth(table, i), Some(…)]`, not as `Elem`**, when the lemma ends in an `Id`: `Elem` is a `prop` and can't be taken apart there.
- **`strEqSound` and `strEqRefl` make generic list lemmas usable on characters**: pass `sound` and `refl` for `(a, b) => eq(a, b)`.
- **Mutate a table row by row to see which rows the pins hold**, in the reference, not in the checker: 190 mutations in a moment. The puzzle's examples left nine of 19 rows open.

### The release, 0.48.1 (2023 Day 2)

- **Test the example before trusting it**: a table of plausible mistakes in Python, run on the example and on the input (`reference/mistakes.py`). Here nine of fifteen print the right 8 and a wrong number on the input, all orders of the three limits among them.
- **Prove what the specification means, if it already is a step away from the puzzle's words.** Comparisons are for the sum; "these cubes and some that stayed are the bag" is what "possible" says. The equivalence costs a few lines and refuses "less than" for "at most" also when specification and
  program share it. A theorem for every bag says nothing about the numbers in this one: pin each limit, and one more.
- **A `prop` may have a field that is a function into an `Id`** (`all : (c : Color) -> Id<Nat>[…]`), and a pattern-bound field may be applied in a lambda in an arm of a `switch` on that `prop` (`(c) => leqOfSum(…, stayed(c), …, all(c))`), with no wrapper lemma.
- **Two lemmas of two lines each in `lib/natprops.fab` were enough to stop 2024 Day 10 part 2 from checking** (`budget error: the compiler ran out of JavaScript stack`). Don't add to `natprops.fab` any more: a new module (`lib/part.fab`) costs only the days that import it.
- **An error at a proof's own copy of a changed test isn't evidence yet** (2024 Day 10 part 2). With "fewer than" in the specification the first error was such a copy. With the copies changed as well, it is at `leqOfSum`, where a bag with exactly these cubes needs the "at most". Quote the second one.

### The release, 0.48.1 (2023 Day 2 part 2)

- **Describe a maximum by its bounds, not by a second recursive function**: "highest <= m exactly when every element is <= m", as two implications for every m. Each is an induction of one comparison per step, no two recursive functions meet in an `Id`, and the two instances (m the highest itself, m any
  other bound) are "it works" and "nothing smaller does".
- **Take one field out of a minimum and see what prints.** Without `least` a file with sets that are too large checks and prints a wrong sum; the uniqueness theorem needs both fields and refuses either omission.
- **A digest of a crash is not a wrong answer**: comparing outputs by `md5sum` showed three different values, two of them stack traces. Look at the output before calling it a difference.

### The release, 0.48.1 (2023 Day 3)

- **State a loop's invariant as a property of the things, not of a list built so far**: "acc is the sum over exactly the part numbers that start before (r, c)". Each step needs one lemma about the order (`nextRight`, `nextDown`) and one about the sum (`moreSumOver`, `sameSumOver`). No list occurs, and no equation
  between two recursive functions, the shape that gives budget errors (2024 Day 2). The whole proof checked at the first try.
- **`shift(j, c)` in the hypothesis that ties the rest of a row to the grid**: `same : (j) -> Id<…>[nth(ts, j), … shift(j, c) …]` becomes the next column's as `(j) => same(S(j))`, with no arithmetic (2025 Day 4 used the same trick in the library). At the start `shiftZ` turns it into the plain index.
- **Pin a number as an `Int`, not as printed text.** `Id<String>[report(example), "4361"] = Refl` took 18 s of `fable check`, `Id<Int>[partSum(example), 4361] = Refl` about one. It takes an accumulator: the `showInt` of an expensive
  number alone costs nothing extra, but with `v` built by a loop `digits(k, 10 * v + f(…))` the time as text doubles per digit (4 digits 4.8 s, 6 digits 19 s,
  8 more than 60 s; as an `Int` 1.5 s for 8). Cause not isolated. A theorem says that the text is the number.
- **Ask where a rule can show at all.** "Only the first and the last digit" is right for every number of up to three digits, since a symbol next to the middle one touches the first as well. Our input has no longer number: the case has to be made up, and run through the wrong rules, to see that it tells them apart.
- **`scripts/build-js.py` pays one `fable check` per case**: 16 cases of 18 s don't fit in a two-minute limit. Run it in the background with `JOBS=9`, and take care that a `timeout` around it isn't mistaken for a result (exit code 124, no `results.md`).

### The release, 0.48.1 (2023 Day 3 part 2)

- **Give the thing behind a sighting a name that computes.** "Do these two digits belong to one number?" has no answer in values (`7*7`). Where the number starts (`startAt`) is a function of the place, and one lemma (numbers that cover places with one start are equal) carries all cases.
- **Look for the readings that the input can't tell apart before writing the pins.** Six of 20 wrong rules print the right answer on the example and on the input ("at least two", equal values, any symbol, …), since every `*` of ours has one or two numbers. Run the mistakes on the cases as well: ours had none for "each ratio once" until we did.
- **A hole at a deleted field shows a gap in your proof, not that the theorem is false.** We deleted `two` ("the two numbers differ") and wrote that uniqueness of the ratio needs it, since there was a hole. It doesn't: another proof exists, and only the program's theorem fails, for a `*` with one number. Prove in
  the variant what the weaker specification allows (`loneGear`: one number is a gear with its square) before saying which theorem notices.
- **`natEq` is in `fable:nat` and in `lib/nat.fab`**, and a proof that meets both is ``budget error: conversion nested too deeply (kernel depth budget 103) … (while comparing a call of `…lib.nat.natEq` with a call of `Nat has Eq.eq` …)``. Import `lib/nat.fab`'s: our lemmas are about that one.
- **`fable:intprops` can be too much for a day** (the checker's stack, 2024 Day 12), here for one law, `natToInt` of a product. Multiply in `Bin` (`mulSound`) and convert once (`binIntOk`). The day still needs between 880 and 920 KB of stack, of node's default of about 984: as close as 2024 Day 12.
- **Never wait with `pgrep -f` for a script whose name is in the waiting command** (2024 Day 19 part 2): we did it again, and the wait never ended. Keep the process id (`echo $! > pid`).

### The release, 0.48.1 (2023 Day 4)

- **Let an accumulator carry its equation.** `doubled(k, m, v, e : Id<Int>[v, worth(S(m))]) -> Worth(shift(k, S(m)))` with m and e erased: each step is one `cong`, no `Id` between the loop and `worth` is ever stated, and the JavaScript has k and v only. `shift` in the result makes the
  step's type the next call's by computation; `shiftS` and `shiftZ` bring it back to a plain number once, at the end.
- **Keep the spaces in the value when columns are aligned.** The example's card numbers are one column wide, the input's three. A printer with a fixed width refuses one of them; `Padded` prints back at any width. At least one space must be part of the type, or `4148` could be two numbers.
- **When a puzzle leaves a case open that the input doesn't have, prove that the readings agree there** (`countPlaces`: no number twice), and pin the one you chose on the case where they differ.
- **Look for a symmetry of the question** (2024 Day 18): "on both lists" can't tell the two lists apart, so exchanging them in printer and reader checks and prints 22897. Only a pin of the text and the matches holds it.
- **A deleted field is refused as `` `InCommon` has no field once ``**, wherever it is used. That says that a proof reads the field, not that the theorem needs it (2023 Day 3 part 2).

### The release, 0.48.1 (2023 Day 4 part 2)

- **If copies look alike, count histories.** "How many scratchcards" has no answer until it is said what makes two copies two. The list of choices that led to a copy is plain data, so `HowMany` applies.
- **Carry a window over a table as "the first i, and the table from there on"** (`addWays`): `Id<List<A>>[dropNat(i, xs), ys]` with `dropStep`, i counted up and erased, k counted down, the result at `shift(k, i)`. The same loop
  sums the next n entries and the whole table, and at the end of the row it goes on with an entry of 0, so that no lemma about "past the end" is needed.
- **A lambda among a call's `<…>` arguments needs parentheses**: `MkPreimage<…, (js : List<Nat>) => Cons<Nat>(i, js), …>(…)` is ``parse error: a `switch` arm needs `=> <expr>` after the pattern``, and in a smaller file `MkBox1<(n : Nat) => S(n)>(Z)` is
  ``cannot unify Bool with Box1<up>`` (it seems to read `<` as "less than"). `MkBox1<((n : Nat) => S(n))>(Z)` checks. We gave the function a name (`pushOn(i)`).
- **The list inside a `HowMany` can be named in a type, but comparing it was out of reach**: `Id<List<List<Nat>>>[owned(…).ok.xs, …] = Refl` was neither accepted nor refused after 90 s, run alone, for the three histories of two cards
  (cause not isolated); the file without that pin checks in 24 s. Pin derivations of single histories, and a refutation of one that must not be there.
- **A puzzle's table may count from the other end than the program.** Ours gives the ways that start at each card, the puzzle the instances that end there. Pin sums that both can say (the first k cards alone), not one table as the other.
- **Check the table of mistakes itself**: our "copies past the end count" first started the places past the end at 1, and seemed to be caught by the example. It isn't.

### The release, 0.48.1 (2023 Day 5)

- **A hypothesis "only this one" should end in a membership, not in an `Id`**, when it is proven by taking a `prop` apart: `(b, p : P(b)) -> Elem<B>[b, Cons(x, Nil)]` checks where `-> Id<B>[b, x]` is ``a proposition eliminates only into a proposition; the
  exception is an empty one (ex-falso)``. `isIt` (`lib/allof.fab`) makes the membership from the equation, inside the arm.
- **An empty list that is proven complete is a refutation**: "no line has x" is `full` at `Nil`. A second pass that asks whether anything matched, with its own proof, isn't needed.
- **A pin's cost can multiply with each element joined.** `report` of the example with one or two of its seeds took a few seconds, with four it hadn't finished after 50 s of `fable check` (cause not isolated). Pin the parts (one chain per seed) and the join on a small instance whose answer is in the middle.
- **Time checks in CPU seconds when other programs run.** The same file took 43 s, then 16 s of wall time, and we first blamed definitions that cost nothing. `TIMEFORMAT=%U`, with a control in the same batch.
- **Look where the input never goes.** None of our 20 seeds meets the end of a range, so all three off-by-one ranges print the right answer. The table in the puzzle's text goes through the ends: pin its rows.
- **A recursion's stand-in for an indexed family**: a guess must return some `Maps[from]` for every `from`, also at the end of a text that stops too early. Give it a value that isn't in the text (`ended`), and printing back refuses it.

### The release, 0.48.1 (2023 Day 5 part 2)

- **Put "not empty" into the span.** Half-open ends make lengths and touching spans simple, but the start of an empty span is a number that isn't in it, and "the lowest start" is then wrong. With `some : lo < hi` in the constructor, one function (`between`) decides it, once.
- **A shortcut of the usual algorithm can change the rule.** "Each line takes its numbers away from the lines behind it" is first-come-first-served, which is another reading as soon as two lines share a number. Our input can't show it. Give every line the whole span and cut the blocks out separately.
- **Let the property be an erased argument that grows** (`allBy(ms, P, all : Spans(P))`): each step passes on "comes from P by this map", and an associativity lemma per step brings it back. No invariant has to be written for the accumulator.
- **Read the message of every refused variant.** One of ours was "refused" for a missing import (`scope error`), which says nothing about the proof. We only noticed when the messages went into the README's table.
- **Large inputs must have the input's structure, not only its size.** Our generator's destinations overlapped, so spans were carried twice. In the puzzle's maps the destinations are the sources rearranged (`gen.py … permute`). Check such a property on the example and on the input first.
- **An inferred implicit refuses a proposition that is a stuck, curried `switch`.** With `function In(t : T) -> (Nat) -> Prop = switch t { MkT(n) => (x) => …; }` and `k : In(t)(y)`, `InR(k)` is ``cannot unify In(t)(y) with ?B — the implicit must be a proposition — displacement is one uniform k per
  use: this implicit is stationed at Prop``. It checks with the implicits written out (`InR<P(y), In(t)(y)>(k)`), or with `In(t : T, x : Nat) -> Prop`, where the `switch` ends in `Prop` itself.
- **An equal count in three sweeps is worth a look, and can still be chance.** Ours had 92 refusals for each of three seeds; 21 more seeds gave 84 to 109.
- **The whole example as a pin was out of reach again** (more than 80 s for two ranges and seven maps; one span through one map costs next to nothing). Pin each stage, and the read-out on a small almanac.

### The release, 0.48.1 (2023 Day 6)

- **Recurse on the distance, not on the ends, in a binary search.** With the distance as a `Bin`, both halves are its high bits, whichever way the search goes, so it is structural (`decreasing` refuses `n / 2`). An odd distance has two middles: test both, and the parts are equally long.
- **A shortcut in a specification can depend on the strictness of its test.** Leaving out "h <= t" is right for `d < h * (t - h)`, since `natSub` truncates, and wrong for `<=`: with d = 0 every h past t would qualify. The proof (`inTime`) refuses the second.
- **`*` on `Int` has no laws, so multiply in the relation's order**: walk the reversed list and put a factor in front (`productEvery`), where a sum could have carried an accumulator from the front.
- **Let the pins call the specification's own function.** Our first `wins` was a copy of the rule that `Beats` states, so a wrong `Beats` would have passed its pins (2024 Day 1 again). `Beats` is `IsTrue(wins(…))` now.
- **`fable:natprops` has the laws of `natMul` that `lib/natprops.fab` lacks** (`mulDistL`: a(b + c) = ab + ac). We had written it again. Importing the module next to ours cost no measurable stack here.
- **Look at a timeout's input before suspecting a loop.** 500-digit races seemed to hang; the cost is cubic in the digits (30: 0.1 s, 100: 1.4 s). Grow such an input step by step.

### The release, 0.48.1 (2023 Day 6 part 2)

- **An orphaned batch makes the next one time out.** We "found" that a function about a closed value takes more than 55 s to check, and committed it. Alone it costs nothing: the first batch of checks was still running beside the second one. Before
  blaming a definition, look for your own leftover processes, run the control in the same batch, and compare CPU seconds.
- **Pin large numbers written out in `Bin`, and pin once that they are the numbers read.** Through the digits (`binNum(ignoring(sheet.times))`) a pin wasn't finished after 80 s of CPU time, with `B0`/`B1` literals a whole binary search over 17 bits takes 9 s.
- **Keep in the value what the puzzle says to ignore.** Deleting the spaces before reading puts the puzzle's step outside of the specification, and printing back then compares with a text that was changed. As a function on a list of marks, it is in the type.
- **`wait` in a pipeline waits for nothing**: in `… & done; wait | grep -v Done`, `wait` runs in a subshell without the jobs. Let each job append its line to a file.

### Our library, `lib/` (Days 7–9 refactor)

- **There is no library path.** No `--lib` flag, no `fable.json` import map (HANDBOOK §13). Import
  by relative path, `"../../lib/prop.fab"`; it works the same in `check`, `run`, `build`, `--opt`.
  An absolute path is refused: ``scope error: cannot find module `/home/…/lib/id.fab` ``.
- **No cumulativity between `Prop` and `Type`.** A family into `Prop` passed where one into `Type`
  is expected (`transport((z : Bool) => IsTrue(z), e)` against `P : (A) -> Type`) is
  `cannot unify Prop with Type`, and the other way round. Hence `transport` (into `Prop`) and
  `transportT` (into `Type`).
- **The `IsTrue` kit over `both` takes the hypothesis as an argument.** With `&&` the lemmas need
  the curried goal-lambda form (and even then `IsTrue(false && b)` isn't empty); over `both`,
  `if (x)` refines `p : IsTrue(both(x, y))`, so `andL(a, b, h)` checks, as in the development
  library. Goal-lambda proofs call it the same way (`(h) => andL(a, b, h)`).
- **The plain bundle carries the whole imported module**; `--opt` drops unused functions. Erased
  lemmas are gone from both. Checking a day also checks its imports (+0.5–1 s).
- A name defined in both `lib/list.fab` and `fable:list` (`sortBy`, `mergeBy`) is fine in one
  bundle: the emitted names carry the module path (`…lib$dlist$m$sortBy`, `fable$nlist$m$sortBy`).
  Between our own modules it takes care: `lib/bits.fab` and `lib/bin.fab` both define `B0`, `B1`
  and `add` (and `bits.fab`'s `dbl` on `Bits` is not `nat.fab`'s on `Nat`). A function imports
  under another name (`import { add as binAdd } from "../../lib/bin.fab"`). A constructor can't be
  hidden that way: importing the type brings its constructors, so `B1(BE)` is
  ``scope error: ambiguous name `B1` — qualify it; candidates: bits.B1 (…), bin.B1 (…)`` even with
  `B1 as Z1`. In an expression, qualify it with the module, `bits.B1(BE)`; in a `switch` pattern
  write plain `B1(r)` (a qualified pattern is a parse error), and the scrutinee's type picks the
  constructor. Checked under `check`, `run`, the plain build and `--opt`.
- **A generic indexed `prop` with a value parameter checks** (0.48.0): `prop Suffix<A>(xs : List<A>)[t : List<A>]`,
  `data Listed<A>(xs : List<A>)`, and a compile-time example switching on a `Listed<A>` value
  all check (`lib/elem.fab`). Day 8's checker bug is about a `data` family with an implicit type,
  a value parameter *and* an index. A constructor of a generic `prop` must not rebind the type
  parameter: `Here<A, x : A, …>` is ``type error: constructor Here has a field named `A`, which
  shadows a data parameter``; write `Here<x : A, t : List<A>>`.

Add new gotchas to this section as we find them.
