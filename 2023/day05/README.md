# 2023 Day 5: If You Give A Seed A Fertilizer. All of them, and the lowest

**Puzzle.** An almanac lists some seeds and seven maps: seed to soil, soil to fertilizer, and so on until location. A line of a map, `50 98 2`, says that the 2 numbers from 98 on become the 2 numbers from 50 on. A number that no line mentions stays as it is. What is the lowest location of any seed? For the example: **35**.

Our input has 20 seeds and 124 lines in seven maps, with numbers up to 2³². The Python reference ([`reference/part1.py`](reference/part1.py)) gives **1181555926**.

**Plan.**

1. Say what "corresponds to" means, as a relation between numbers.
2. Follow each seed with one subtraction and one addition per map, and prove that nothing is missed and nothing made up.
3. Take the lowest, and prove that it is the text that is printed.
4. Read the almanac so that maps which don't join can't be written.

Today's ideas:

- **All things with a property, as a list with two proofs**: everything on it has the property, and everything with the property is on it. Such lists are put together from smaller ones.
- **A chain in the type**: a map that starts where the one before didn't end is a type error.

Hitchhiker sections: §5 (`data`, `switch`), §6 (indexed families), §9 (`Prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1. [Part 2](#part-2) is below.

## 1. The rule

```fable
data Line { MkLine(dest : Num, source : Num, len : Num) }
prop Converts(l : Line, x : Nat, y : Nat) {
  MkConverts(k : Nat, inside : IsTrue(natLt(k, numValue(l.len))), from : Id<Nat>[x, natAdd(numValue(l.source), k)], to : Id<Nat>[y, natAdd(numValue(l.dest), k)])
}
```

x is k places after the start of the source range, y is k places after the start of the destination range, and k is less than the length. There is no subtraction in it, so nothing can go below zero, and "less than" is the puzzle's "98 and contains two values: 98 and 99".

A map has two rules:

```fable
prop Corresponds(ls : List<Line>, x : Nat, y : Nat) {
    Mapped(l : Line, on : Elem<Line>[l, ls], by : Converts(l, x, y))
  | NotMapped(none : (l : Line, on : Elem<Line>[l, ls], z : Nat, by : Converts(l, x, z)) -> Absurd, same : Id<Nat>[y, x])
}
```

`none` matters: a number stays the same only if *no* line has it. Then the maps in a row, by recursion on their list, each with a number z in between:

```fable
function Through(ms : List<List<Line>>, x : Nat) -> (Nat) -> Prop = switch ms {
  Nil => (y) => Same(x, y);
  Cons(ls, rest) => (y) => Via((z) => Corresponds(ls, x, z), (z) => Through(rest, z)(y));
}
```

`LocationOf(al)(n)` says that some seed goes through all the maps to n, and the answer is the n with `Least(LocationOf(al), n)` ([`lib/largest.fab`](../../lib/largest.fab)): n is a location, and no location is lower. There is one such n at most (`oneLeast`).

## 2. Two lines for one number

What if two lines of a map both have the number 5? The puzzle doesn't say, and "each line within a map" gives no order of precedence. `Corresponds` takes the lines at their word: 5 then corresponds to two numbers, and both are followed. The input has no such lines, and there the question disappears, which is a theorem:

```fable
erased function oneNumber(ls : List<Line>, a : IsTrue(apart(ls)), x : Nat, y : Nat, z : Nat, c : Corresponds(ls, x, y), d : Corresponds(ls, x, z)) -> IsTrue(natEq(y, z)) = switch c {
```

`apart` says that of every two lines one ends before the other starts. It also tests the specification: without `none` in `NotMapped`, a number in a range would correspond to itself as well, and `oneNumber` is refused (so is the program, in `lineOf`). It ends in `IsTrue(natEq(y, z))` and not in `Id<Nat>[y, z]`, because `Corresponds` is a `prop`, and a proof of a proposition may only be taken apart to prove another proposition.

The program doesn't test `apart`. [`reference/mistakes.py`](reference/mistakes.py) compares the lines of our input pair by pair: no two share a number.

## 3. The program

**The algorithm.** The obvious mistake is to write the maps out as tables: the ranges of our input hold billions of numbers. A range needs no table. If x is in it, then k is `x - source` and the result is `dest + k`. Each seed looks at all lines of each map: 20 · 124, about 2,500 look-ups, in no time at all. With many more lines one would sort them and use binary search. Here that would be a second theorem that saves nothing.

**All of them.** For the lowest location we need all locations. The new [`lib/allof.fab`](../../lib/allof.fab) says what "all" is:

```fable
data AllOf<B, C>(val : (C) -> B, P : (B) -> Prop) {
  MkAllOf(list : List<C>, erased sound : (c : C, m : Elem<C>[c, list]) -> P(val(c)), erased full : (b : B, p : P(b)) -> Elem<B>[b, map<C, B>(val, list)])
}
```

The specification talks about natural numbers (`B` is `Nat`), and the program computes in binary (`C` is `Bin`); `val` is `toNat`. 4294967295 as a `Nat` is that many constructors, and it only ever exists in types. For the lowest number it doesn't matter if one is on the list twice.

One line makes one number of x, or none:

```fable
function convertAt(d : Num, erased s : Num, n : Num, erased x : Bin, k : Bin, erased at : Id<Nat>[toNat(x), natAdd(numValue(s), toNat(k))]) -> AllOf<Nat, Bin>(toNat, Lines(toNat(x))(MkLine(d, s, n))) = switch decideBool(binLt(k, n.bin)) {
  Fails(no) => nothingHas<Nat, Bin>(toNat, Lines(toNat(x))(MkLine(d, s, n)), (y, c) => tooHigh(d, s, n, x, k, at, y, no, c));
  Passes(yes) => onlyOne<Nat, Bin>(toNat, Lines(toNat(x))(MkLine(d, s, n)), add(d.bin, k), goesTo(d, s, n, x, k, at, yes), (y, c) => goesOnly(d, s, n, x, k, at, y, c));
}
```

Both arms need a proof. "Nothing" has to be right as well, or a number would stay the same that shouldn't. `tooHigh` proves it: any other k that x could have is this one, since adding the same `source` to both gives x (`plusCancelL`).

Then the same function, `gather`, is used three times: over the lines of a map, over the numbers that a map gives, and over the seeds.

```fable
function gather<A, B, C>(erased val : (C) -> B, erased R : (A) -> (B) -> Prop, xs : List<A>, f : (a : A) -> AllOf<B, C>(val, R(a))) -> AllOf<B, C>(val, RelatedTo<A, B>(R, xs)) =
```

From all the things that each element is related to, it makes all the things that some element is related to. It is one loop. Its invariant, erased: what is on the stack belongs to some element, and what belongs to some element is on the stack or belongs to an element still to come.

"If it isn't mapped, it stays the same" is then a look at the list for all lines together:

```fable
    Nil => onlyOne<Nat, Bin>(toNat, OfMap(ls, toNat(x)), x, itself(ls, toNat(x), full), (y, c) => onlyItself(ls, toNat(x), y, full, c));
```

An empty list that is `full` *is* the proof that no line has x.

**The lowest** is `lowest`, a loop with one comparison per element. The theorem is about the text:

```fable
erased function reportOnly(al : Almanac, n : Nat, l : Least(LocationOf(al), n)) -> Id<String>[report(al), showInt(natToInt(n))] = textOf(al, n, l, lowestLocation(al))
```

Whatever the lowest location is by the specification, the program prints it. Nothing about the answer is tested at run time. If there is no lowest location, the text is `no location: no seed is listed` (`reportNone`), and `someLocation` proves that it says the right thing: an almanac with a seed has a location.

In the JavaScript the proofs are gone:

```js
function convertAt(d, n, k) {
  const $s = decideBool(binLeBy(k, n.bin, true));
  switch ($s.tag) {
    case ":.:..:.:..lib.prop.Fails": { return MkAllOf(Nil); }
    default: { const c = add(d.bin, k); return MkAllOf(Cons(c, Nil)); }
  }
}
```

## 4. Maps that join

`seed-to-soil` has to be followed by a map that starts at `soil`. The type says so:

```fable
data Maps[from : Category] {
    End -> Maps[Location]
  | Map1<from : Category>(to : Category, lines : List<Line>, rest : Maps[to]) -> Maps[from]
}
```

A map stores only where it ends. `End` exists at `Location` only, and an almanac has a `Maps[Seed]`, so every almanac leads from seeds to locations. Which categories come in between, and in which order, is up to the file.

We read by printing back (2026 Day 11). The printer writes `soil-to-fertilizer map:` from the index and the field, so a file whose second map says `water-to-location` doesn't print back:

```
refused: line 6 doesn't fit here: "water-to-location map:"
```

The reader isn't trusted, but it has to return *some* `Maps[from]`, also when the text ends too early. It then adds a map that isn't in the text (`ended`), and that doesn't print back either.

## 5. What the example can't tell

[`reference/mistakes.py`](reference/mistakes.py) runs 24 other rules on the example and on the input. Ten of them print 35, and five of those print the right answer for the input as well (its last column is the first row of the puzzle's table that the rule gets wrong):

| Rule | example | input | what holds it |
|---|---|---|---|
| right | 35 | 1181555926 | |
| a range has one number more | 35 | 1181555926 | `behindTheRange` |
| a range starts one number later | 35 | 1181555926 | `soils` |
| the first line of every map is lost | 35 | 1181555926 | `soils` |
| sums in 32 bits | 35 | 1181555926 | [`cases/past-32-bits`](cases/past-32-bits) |
| the last line that fits, not the first | 35 | 1181555926 | the same rule, unless lines overlap |
| a range has one number less | 4 | 1181555926 | |
| the lowest seed's location | 35 | 4171767386 | |
| the last seed's location | 35 | 2492379176 | |
| the first map is lost | 35 | 212517114 | |
| every line of a map is applied in turn | 32 | 311025940 | |

No seed of our input ever meets the first or the last number of a range. The puzzle's text helps: its table of seeds and soils goes through the ends of both ranges, and we pin those rows (`soils`). 100, the first number behind a range, isn't in the table, so `behindTheRange` is ours. Each pin was also tried once with a wrong value, and refused. The chains that the text gives for all four seeds are pinned as well (`seed79` and the others).

Changes to our own file:

| Change | What `fable check` says |
|---|---|
| the program's range has one number more | ``cannot unify Id<Bool>[binLeq(k, n.bin), false] with Id<Bool>[binLt(k, n.bin), false]`` |
| the specification's range has one more | ``cannot unify IsTrue(natLeq(S(toNat(k)), numValue(n))) with IsTrue(natLeq(toNat(k), numValue(n)))`` |
| source and destination exchanged in the program | ``cannot unify AllOf<Nat, Bin>(toNat, Lines(toNat(x))(MkLine(s, d, n))) with AllOf<Nat, Bin>(toNat, Lines(toNat(x))(MkLine(d, s, n)))`` |
| a number that isn't mapped becomes 0 | ``cannot unify Corresponds(ls, toNat(x), toNat(x)) with OfMap(ls, toNat(x))(toNat(BZ))`` |
| the first line of every map is lost | refused in `correspond` |
| the maps in the opposite order | refused in `locations` |
| `report` prints one more | refused in `textOf` |
| `apart` lets two ranges share a number | refused in `notBefore` |
| `NotMapped` without `none` | refused in `lineOf`, and in `oneNumber` |
| the reader loses a seed | checks, and line 1 is refused when it runs |
| source and destination exchanged in the printer *and* the reader | refused by the pins; without them it checks, and prints 31 |

The last row is why the pins are there. The proofs hold the program to the specification. Only the pins and the reader hold the specification to the puzzle.

**A pin that was too expensive.** `report(planting)` is `"35"`, but the checker didn't get there: with one or two of the seeds, listing the locations adds a few seconds to the check, and with all four it hadn't finished after 50 s. We didn't isolate the cause. The four chains, one seed each, cost next to nothing, and `threeLowest` pins "lowest" on three seeds and one map, where the lowest location belongs to the seed in the middle. That the program prints 35 for the example is in [`results.md`](results.md).

## 6. Running it

```
fable run 2023/day05/part1.fab 2023/day05/example    # 35
scripts/run.sh 2023 5 1                              # both bundles on the input, with times
scripts/build-js.py 2023/day05                       # rebuild js/ and results.md
python3 2023/day05/reference/part1.py 2023/day05/input
python3 2023/day05/reference/mistakes.py             # the table of section 5
python3 2023/day05/reference/sweep.py 300            # random almanacs
python3 2023/day05/reference/gen.py 200 7 31         # a large almanac
```

Both bundles take less than 0.1 s on the input, node included. `fable check` took 26 s of CPU time on a busy machine, about 7 of them for the pins. An almanac can't be repeated to make it larger, so `gen.py` writes large ones: ten times the seeds take 0.1 s, ten times the lines 0.3 s, ten times the maps 0.3 s; 20,000 seeds take about 1 s, and maps of 20,000 lines 1.9 s.

The sweep compared 300 random almanacs (seed 1) with the reference: 215 numbers (38 of them with overlapping ranges), 17 without a seed and 68 refusals, all the same. Its seeds are drawn at and next to the ends of the ranges: one number more in a range would have changed 55 of the 177 without an overlap.

To try: say that the first line of a map that has a number counts, and no later one. Which rule changes, and does `oneNumber` still need `apart`?

## What is *not* proven

- **The specification**: that `Converts`, `Corresponds` and `Through` are what the puzzle means. Its table and its four chains are pinned.
- **Two lines for one number.** That both count is our reading. The program doesn't tell you when it happens.
- **That the printer is the puzzle's grammar.** The example's text is pinned. That no two almanacs print alike isn't proven either.
- **Reading the file and splitting it into lines**: `stringSplit` isn't evaluated in types. Which line a refusal names is only tested.
- **Resources.** The reader and `through` call themselves once per map. 1,500 maps are fine in both bundles, 2,000 overflow node's stack in the plain one and 3,000 in both: a crash, not a wrong number. And if the lines of many maps overlap, every way through is followed, which can double the work with each map.
- **The compiler**, and node.

# Part 2

**Puzzle.** The first line lists ranges, not seeds: `79 14 55 13` means the 14 numbers from 79 on and the 13 numbers from 55 on. What is the lowest location of any of these seeds? For the example: **46**.

Our input lists ten ranges with 1,917,300,386 seeds. The reference ([`reference/part2.py`](reference/part2.py)) gives **37806486**.

Part 1 needs about a second for 20,000 seeds (with maps of our input's size). At that speed two billion of them take more than a day. But a line of a map moves all its numbers by the same distance, so neighbours stay neighbours until a border of a range comes between them. The program carries *runs* of numbers through the maps, and cuts them at the borders. In our input the ten ranges become no more than 65 runs.

Today's ideas:

- **A set of numbers as a list of spans, with two proofs**: part 1's "all things with a property", with a pair of ends in place of a billion entries.
- **Interval arithmetic where a mistake by one doesn't check**: each cut says which numbers are on each side.

## 7. The rule

What a map does to a number is part 1's `Through`, unchanged. New is only which numbers are seeds:

```fable
data Range { MkRange(start : Num, len : Num) }
prop Contains(r : Range, x : Nat) { MkContains(k : Nat, inside : IsTrue(natLt(k, numValue(r.len))), from : Id<Nat>[x, natAdd(numValue(r.start), k)]) }
function SeedIn(rs : List<Range>) -> (Nat) -> Prop = RelatedTo<Range, Nat>(Values, rs)
function LocationIn(rs : List<Range>, maps : Maps[Seed]) -> (Nat) -> Prop = ImageOf(SeedIn(rs), ByMaps(mapLines(Seed, maps)))
```

`SeedIn(rs)(x)`: some range of the list contains x. `ImageOf(P, R)(y)`: y is what R makes of some x with P. So a location is what the maps make of some seed, and nothing here mentions borders, cuts or runs. That is the algorithm's business.

## 8. Spans

Part 1's `AllOf` lists the things with a property one by one. [`lib/spans.fab`](../../lib/spans.fab) does it with runs:

```fable
prop Between(lo : Nat, hi : Nat, x : Nat) { MkBetween(from : IsTrue(natLeq(lo, x)), below : IsTrue(natLt(x, hi))) }
data Span { MkSpan(lo : Bin, hi : Bin, erased some : IsTrue(natLt(toNat(lo), toNat(hi)))) }
data Spans(P : (Nat) -> Prop) { MkSpans(list : List<Span>, erased sound : (x : Nat, on : OnSome(list)(x)) -> P(x), erased full : (x : Nat, p : P(x)) -> OnSome(list)(x)) }
```

A span [lo, hi) contains lo and doesn't contain hi, so two spans that touch share no end, and the length is hi − lo. It can't be empty: `some` is part of it. That matters for "the lowest", because the start of an empty span would be a number that isn't there. `Spans(P)` is a list of them, in any order, with proofs that every number on them has P, and that every number with P is on one.

At run time a span is two binary numbers, and the proofs are gone:

```js
function movedBy(l, r) {
  const all = slide(l.source.bin, l.dest.bin, l.len.bin, r.lo, r.hi);
  return MkSpans(all.list);
}
```

**Moving.** `slide(s, d, n, lo, hi)` takes the part of [lo, hi) on the n numbers from s on, and moves it to d. With i = lo − s (0 if lo is below s) and j = hi − s, the numbers k places after s that count are those from i on and below both n and j. They go to [d + i, d + min(n, j)).

**What no line has.** `outsideSpans` cuts the source range of each line out of what is left. A cut leaves what is before the range and what is behind it, each of which may be nothing: `between(lo, hi)` makes one span, or none if lo isn't below hi.

One map is these two together:

```fable
function oneSpanBy(ls : List<Line>, r : Span) -> Spans(ImageOf(In(r), ByMap(ls))) = recastSpans(Either(Moved(ls, r), Kept(ls, r)), ImageOf(In(r), ByMap(ls)), (y, o) => bySome(ls, r, y, o), (y, i) => ofSome(ls, r, y, i),
  joinSpans(Moved(ls, r), Kept(ls, r), gatherSpans<Line>((l) => ImageOf(In(r), ByLine(l)), ls, (l) => movedBy(l, r)), outsideSpans<Line>(In(r), HasNumber, ls, sourceOf, oneOf(r))))
```

Read the type first: *the numbers that this map makes of the numbers on r*. `Mapped` numbers come from the first half and `NotMapped` ones from the second. `bySome` and `ofSome` are the two directions of that sentence.

**Two lines for one number.** A usual way to write this loop lets each line take its numbers away, so that the next line sees only the rest. If two lines share a number, the first one then wins. In part 1 we decided that both count, so here every line gets the whole span. For an almanac whose ranges don't overlap, like ours, there is no difference.

**All maps.** The numbers after one map are the seeds of the next:

```fable
function allBy(ms : List<List<Line>>, erased P : (Nat) -> Prop, all : Spans(P)) -> Spans(ImageOf(P, ByMaps(ms))) = switch ms {
  Nil => recastSpans(P, ImageOf(P, ByMaps(Nil)), (y, p) => image(P, ByMaps(Nil), y, y, p, MkSame(Refl)), (y, i) => atTheEnd(P, y, i), all);
  Cons(ls, rest) => recastSpans(ImageOf(ImageOf(P, ByMap(ls)), ByMaps(rest)), ImageOf(P, ByMaps(Cons(ls, rest))), (y, i) => inOne(P, ls, rest, y, i), (y, i) => inTwo(P, ls, rest, y, i),
    allBy(rest, ImageOf(P, ByMap(ls)), imageSpans(P, ByMap(ls), (r) => oneSpanBy(ls, r), all)));
}
```

The property P is erased and grows with each map, from "is a seed" to "comes from a seed through the maps so far". The list of spans is all that is there at run time.

**The lowest.** `lowestSpan` compares only the starts. Each start is a number on its span, and every other number there is larger, so the least start is the least number.

## 9. What is printed

`flat` writes ranges as a line of numbers, and `pairs` reads them back. These theorems are about the text, for all ranges and all maps:

```fable
erased function rangesOnly(rs : List<Range>, maps : Maps[Seed], n : Nat, l : Least(LocationIn(rs, maps), n)) -> Id<String>[report(MkAlmanac(flat(rs), maps)), showInt(natToInt(n))] = trans(textFor(rs, maps), textOf(rs, maps, n, l, lowestLocation(rs, maps)))
```

- `rangesOnly`: whatever number is the lowest location, that number is printed.
- `rangesNone`: if no range contains a seed (they may all have length 0), the text is `no location: there is no seed`.
- `someLocation`: every seed has a location, so with a seed there is always a number.
- `leftOver`: if a value is left over behind the pairs, the text is `refused: the seed numbers don't come in pairs`.
- `paired`: there are no other lines. Every list of numbers is `flat` of some ranges, or that and one value.

The answer needs no test at run time.

## 10. What the example can't tell in part 2

[`reference/mistakes2.py`](reference/mistakes2.py) changes one thing at a time in a right program. Eight of the 21 wrong rules print 46 for the example, and five of those print the right answer for the input as well:

| Rule | example | input | what holds it |
|---|---|---|---|
| right | 46 | 37806486 | |
| one seed more in each range | 46 | 37806486 | `theSeeds` |
| one seed less in each range | 46 | 37806486 | `theSeeds` |
| a line takes one number more | 46 | 37806486 | `threeWays` |
| what is behind a line's range is lost | 46 | 37806486 | `bothLines` |
| a line eats its numbers | 46 | 37806486 | the same rule, unless lines overlap; `bothLines` |
| a line takes one number less | 46 | 6683080 | |
| only the first range | 46 | 100644325 | |
| the first line that fits, the rest stays | 46 | 0 | |

The puzzle's text helps again: "79, 80, ..., 91, 92" gives the last number of a range, and `theSeeds` pins it. The other two pins are maps of one span each:

```fable
const threeWays : Id<List<List<Int>>>[ends(oneSpanBy(toSoil, MkSpan(two(D4, D5).bin, two(D9, D9).bin, trivial))), Cons(Cons(50, Cons(50, Nil)), Cons(Cons(52, Cons(99, Nil)), Cons(Cons(45, Cons(49, Nil)), Nil)))] = Refl;
```

The example's first map cuts 45 to 98 in three: 98 becomes 50, 50 to 97 become 52 to 99, and 45 to 49 stay.

Changes to our own files, with the pins removed, so that only the proofs can object:

| Change | What `fable check` says |
|---|---|
| a range has one seed more, in the program | ``cannot unify Spans(InBetween(toNat(s.bin), toNat(add(add(s.bin, n.bin), B1(BZ))))) with Spans(InBetween(toNat(s.bin), toNat(add(s.bin, n.bin))))`` |
| one seed more, in the specification | ``cannot unify IsTrue(natLt(k, numValue(n))) with IsTrue(natLeq(k, numValue(n)))`` |
| the numbers that no line has are forgotten | ``cannot unify In(r)(y) with OnSome(Nil<Span>)(y)`` |
| only the first line of a map is used | ``cannot unify Spans(ImageOf(In(r), ByLine(l))) with Spans(Moved(Cons<Line>(l, more), r))`` |
| a line's range starts one number later when it is cut out | ``cannot unify Between(toNat(inc(s.bin)), toNat(add(s.bin, n.bin)), x) with Between(toNat(s.bin), toNat(add(s.bin, n.bin)), x)`` |
| what is behind the cut is lost (`lib/spans.fab`) | ``cannot unify Spans(InBetween(toNat(b), toNat(b))) with Spans(InBetween(toNat(larger(a, e)), toNat(b)))`` |
| the moved part starts at the start of the range (`lib/spans.fab`) | ``cannot unify Spans(InBetween(toNat(d), toNat(add(d, lesser(n, j))))) with Spans(InBetween(toNat(add(d, i)), toNat(add(d, lesser(n, j)))))`` |
| the end of a span in place of its start, for the lowest (`lib/spans.fab`) | ``cannot unify IsTrue(natLeq(toNat(lo), m)) with IsTrue(natLeq(toNat(startOf(MkSpan(lo, hi, some))), m))`` |
| `pairs` reads the length first | refused in `pairsOf` |
| a value left over is ignored | refused in `noPairs` |
| `shown` prints one more | refused in `textOf` |
| `pairs` *and* `flat` have the length first | checks |

Most of these errors compare two types that name the numbers a step computes, so the type is the claim. If the claim is changed together with the step, the lemma about the step no longer fits it. We tried that for the seed more, the lost part behind the cut and the moved part:

```
type error: cannot unify InBetween(toNat(s.bin), toNat(add(add(s.bin, n.bin), B1(BZ))))(x) with Between(toNat(s.bin), toNat(add(s.bin, n.bin)), x)
```

The last row is held only by the pin `theLine`, which compares the two ranges in the puzzle's words with the example's line:

```
type error: cannot unify Id<List<Num>>[flat(twoRanges), flat(twoRanges)] with Id<List<Num>>[flat(twoRanges), Cons<Num>(two(D7, D9), …
```

As in part 1, the whole example is too much for the checker: `report(planting) = "46"` hadn't checked after 80 s. `inTheMiddle` pins a small almanac, the seeds 3 to 6 and one line, where the lowest location belongs to a seed in the middle of its range. That the program prints 46 is in [`results.md`](results.md).

## 11. Running part 2

```
fable run 2023/day05/part2.fab 2023/day05/example    # 46
scripts/run.sh 2023 5 2
python3 2023/day05/reference/part2.py 2023/day05/input
python3 2023/day05/reference/mistakes2.py            # the table of section 10
python3 2023/day05/reference/sweep2.py 300           # random almanacs
python3 2023/day05/reference/gen.py 20 7 310 1 permute
```

Both bundles take less than 0.1 s on the input, node included. `fable check` takes 35 s of CPU time, which includes checking part 1 again.

The reference goes the other way: it carries each border back to the seeds, and follows only those seeds forwards. The sweep compared both bundles with a third way, every seed by itself: 600 random almanacs (seeds 1 and 2), 362 numbers (61 of them with overlapping ranges), 54 without a seed and 184 refusals, all the same. 92 of the almanacs had only ranges of length 1, and there part 2 prints what part 1 prints without the lengths.

**The cost** is the number of spans times the number of lines, for each map, and larger almanacs have more of both. An almanac from `gen.py` with ten ranges and seven maps of 31 lines (`20 7 31 1 permute`) ends with 579 spans and takes 0.3 s of CPU time; with ten times the ranges it is 7,420 spans and 3.5 s, with ten times the lines per map 5,213 spans and 29 s, with ten times the maps 31 s. (The reference doesn't finish on that last one in 50 s; the forward solution in `mistakes2.py` agrees with our number.) Sorted lines and a binary search would find the few lines that a span meets. Our input doesn't need it.

To try: write `joined : (a : Span, b : Span) -> Option<Span>` for two spans that touch or overlap, and use it to merge neighbours in a `Spans(P)` from left to right. The property P stays the same. What do `sound` and `full` ask of `joined`?

## What is *not* proven in part 2

- **The specification**: that `Contains` and `SeedIn` are what the puzzle means by a range. Its two ranges, their first and last numbers and the chain of seed 82 are pinned.
- **Two lines for one number**: that both count is part 1's reading.
- **How many spans there are.** Nothing proves that they stay few. Spans that overlap aren't merged, and if the lines of many maps overlap, their number can double with each map.
- **Resources.** `allBy` and the reader call themselves once per map: 3,000 maps are fine in both bundles, 6,000 overflow node's stack. That is a crash, not a wrong number. 20,000 ranges, or 20,000 lines in one map, are fine.
- **Reading, printing back, the compiler and node**, as in part 1.
