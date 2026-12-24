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

Hitchhiker sections: §5 (`data`, `switch`), §6 (indexed families), §9 (`Prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1.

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
