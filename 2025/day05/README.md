# 2025 Day 5: Cafeteria. "In no range" from a search tree whose type keeps it sorted

**Puzzle.** The database lists ranges of fresh ingredient IDs (`3-5` means 3, 4 and 5), an empty line, and the available IDs. An ID is fresh if it is in any range.
How many of the available IDs are fresh? In the example it is **3**.

Our input has 177 ranges and 1,000 IDs. The numbers have up to 15 digits, and one range holds 8 · 10¹² IDs. The Python reference ([`reference/part1.py`](reference/part1.py)) tests every
ID against every range and gives **617**.

**Plan.**

1. Read the database and prove that it prints back as the input.
2. Write the rule: an ID is fresh if some range holds it, and the answer is how many of the listed IDs are fresh.
3. *Fresh* is easy to prove: name the range. *Spoiled* is a claim about every range. Merge the ranges into intervals, and put the intervals into a search tree whose type keeps it sorted.
   Test once that every range lies inside one interval. After that, an ID that the search doesn't find is in no range.
4. Count along the IDs, with the proof that the count is the specification's.

Today's ideas:

- **A negative claim from a structure that a test ties to the input.** "In no range" ranges over all ranges. One search in a tree answers it, if a test has shown once that the tree covers every range.
  How the tree was built is never trusted.
- **A search tree whose bounds are indices.** `Ivs[l, h]` can't hold intervals out of order or overlapping, and the bounds are `Nat`s that only types mention, so they cost nothing at run time.
- **A miss is all we need.** A search that finds nothing is proven sound. A hit isn't, and needs no proof: for a hit, the program shows a range that holds the ID.

Hitchhiker sections: §6 (indexed families), §9 (`prop`, `Id`), §23 (erasure), §25 (loops). Checked with the released fable 0.48.0.

## 1. The database

An ID is its digits (at least one), and it carries its value in binary:

```fable
data Num { MkNum(first : Digit, more : List<Digit>, bin : Bin, erased binOk : Id<Nat>[toNat(bin), numeral(Cons(first, more))]) }
function idOf(d : Digit, more : List<Digit>) -> Num = MkNum(d, more, binNum(Cons(d, more)), binFromSound(BZ, Cons(d, more)))
function number(x : Num) -> Nat = numeral(digits(x))
```

`number` is the meaning: Horner's rule in `Nat` ([`lib/decimal.fab`](../../lib/decimal.fab), from [2026 Day 8](../../2026/day08/README.md)). A `Nat` of 15 digits can't be built, so only types use it. The program
compares `bin`, and the erased field `binOk` says that `bin` is the same number. Read once, when the line is read: the first version read every number into binary again at each comparison, up to six times per range. (`Num` moved to [`lib/decimal.fab`](../../lib/decimal.fab) when [Day 9](../day09/README.md) needed it too.)

The database is two lists, and it is printed by `write`:

```fable
data Range { MkRange(from : Num, to : Num) }
data Database { MkDb(ranges : List<Range>, ids : List<Num>) }
function showRange(r : Range) -> String = strcat(showNum(r.from), strcat("-", showNum(r.to)))
function write(db : Database) -> List<String> = appendList(map(showRange, db.ranges), Cons("", map(showNum, db.ids)))
```

As on [2026 Day 11](../../2026/day11/README.md), the parser is not trusted: a `guess` reads the lines and checks nothing, and the database is kept only if `write` gives back the very lines of the input.
Until now `Read<A>(render, text)` ([`lib/reading.fab`](../../lib/reading.fab)) printed one item per line, all of one kind. Here the lines are of two kinds, so the library has a version for a printer of the whole document:

```fable
data Doc<A>(write : (A) -> List<String>, text : List<String>) {
  MkDoc(doc : A, erased ok : IsTrue(sameLines(write(doc), text)))
}
```

`readDoc(write, guess, text)` keeps `guess(text)` if it prints back. `"3 - 5"`, `"-4"`, a second empty line, a range among the IDs, an ID among the ranges and an empty file are all refused with no code for them (`cases/`).
Leading zeros are fine: `007` is read as the digits 0, 0, 7 and prints as `007`.

Two names didn't work at first. The parameter was called `print`, which is reserved: ``type error: `print` is a reserved builtin name and cannot be redefined``. And the type was called `Whole`, which `lib/elem.fab` already
uses as a constructor of `Suffix`. A file that imports both gets ``scope error: ambiguous name `Whole` — qualify it; candidates: a.Whole (…), elem.Whole (lib/elem.fab:87:14)``. Importing `Suffix` brings its constructors along, and
types and constructors share one namespace.

## 2. The rule

```fable
function inRange(r : Range, y : Nat) -> Bool = both(natLeq(number(r.from), y), natLeq(y, number(r.to)))
function fresh(rs : List<Range>, y : Nat) -> Bool = switch rs { Nil => false; Cons(r, rest) => inRange(r, y) ? true : fresh(rest, y); }
function freshCount(db : Database) -> Nat = tally<Num>(isFresh(db.ranges), db.ids)
```

`tally` ([`lib/list.fab`](../../lib/list.fab), from [Day 4 part 2](../day04/README.md)) counts the elements of a list that pass a test. The puzzle doesn't say whether an ID listed twice counts twice. "How many of
the available ingredient IDs" counts the list, so it does (`cases/same-id-thrice` gives 3). A range that ends before it starts holds nothing, as `inRange` says; the puzzle doesn't have one.

The specification is never run on the input. In a type, `number` of a 15-digit ID would be a `Nat` with 10¹⁴ constructors.

## 3. The algorithm

**Naive:** test every ID against every range, as the reference does. That is r · n = 177,000 comparisons on our input, 0.02 s in Python, and fine. But it doesn't grow well: 22,000 ranges and 20,000 IDs take 15 s in Python.
Walking through a range's IDs is out of the question at 8 · 10¹² of them.

**Sort and merge.** Sort the ranges by their start, O(r log r). Walk them once, and merge each into the interval before it if it starts at most one after that interval's end. The result is a few disjoint intervals
in ascending order: our 177 ranges become 74. For an ID, a binary search finds the last interval that starts at or before it, and the ID is fresh if that interval reaches it. O(log k) per ID, O((r + n) log r) in all.

For the proof of *fresh*, the program also needs a range that holds the ID. It keeps a prefix maximum of the ends over the sorted ranges, together with the range that reaches farthest. For an ID, the binary search over the starts
gives the last range that starts at or before it. If the farthest-reaching range up to there reaches the ID, that range holds it. If it doesn't, no range does.

All this is plain code with `Array`s and `Int`s (`plan`, section 8 of the file), and none of it is trusted. It produces **hints**: the intervals, and for each ID a range or nothing.

## 4. Fresh: one range is enough

A range from the list is a `Listed<Range>(rs)` ([`lib/elem.fab`](../../lib/elem.fab)): the range with an erased proof `Elem[r, rs]` that it is in the list. The hint for an ID is one of these, and it is tested with two
comparisons in binary:

```fable
function holds(erased rs : List<Range>, k : Listed<Range>(rs), y : Bin) -> Bool = both(binLeq(k.i.from.bin, y), binLeq(y, k.i.to.bin))
```

The proof that this makes the ID fresh goes by induction on the membership proof. The range is somewhere in the list, and `fresh` finds it there or earlier:

```fable
erased function freshBy(rs : List<Range>, r : Range, y : Nat, e : Elem<Range>[r, rs]) -> (h : IsTrue(inRange(r, y))) -> IsTrue(fresh(rs, y)) = switch e {
  Here<x, t> => (h) => firstTrue(inRange(x, y), fresh(t, y), h);
  There<x, z, t>(later) => (h) => laterTrue(inRange(z, y), fresh(t, y), freshBy(t, x, y, later)(h));
}
```

`binLeq` is proven sound against `natLeq` (`binLeqSound`, [`lib/bin.fab`](../../lib/bin.fab)), and `binIs` (the field `binOk`) carries the comparison from `toNat(bin)` to `number`. `holdsIn` puts the two together.

## 5. Spoiled: a search tree whose type keeps it sorted

*Spoiled* says that no range holds the ID. Testing every range is the naive algorithm again. Instead, the intervals go into a search tree from a new module, [`lib/intervals.fab`](../../lib/intervals.fab):

```fable
data Ivs[l : Nat, h : Option<Nat>] {
  IEnd<l : Nat, h : Option<Nat>>() -> Ivs[l, h]
  | INode<l : Nat, h : Option<Nat>, m : Nat>(a : Bin, b : Bin, left : Ivs[l, Some(toNat(a))], right : Ivs[m, h],
      erased la : IsTrue(natLeq(l, toNat(a))), erased ab : IsTrue(natLeq(toNat(a), toNat(b))),
      erased bm : IsTrue(natLt(toNat(b), m)), erased bh : IsTrue(under(toNat(b), h))) -> Ivs[l, h]
}
```

`Ivs[l, h]` holds intervals that all lie in [l, h), where `h = None` means no upper end. A node's interval [a, b] sits between its subtrees: the left one lies below a, and the right one from some m > b on. So a tree
whose intervals are out of order or overlap can't be written down. The bounds are indices, and the indices are `Nat`s that nobody computes: the JavaScript node is `INode(a, b, left, right)`.

What a tree covers is the meaning, and it looks everywhere:

```fable
function covers<l : Nat, h : Option<Nat>>(t : Ivs[l, h], y : Nat) -> Bool = switch t {
  IEnd => false;
  INode<l1, h1, m>(a, b, left, right, la, ab, bm, bh) => inBlock(a, b, y) ? true : (covers<l1, Some(toNat(a))>(left, y) ? true : covers<m, h1>(right, y));
}
```

The search looks along one path, as a search tree does:

```fable
function member<l : Nat, h : Option<Nat>>(t : Ivs[l, h], y : Bin) -> Bool = switch t {
  IEnd => false;
  INode<l1, h1, m>(a, b, left, right, la, ab, bm, bh) => binLt(y, a) ? member<l1, Some(toNat(a))>(left, y) : (binLt(b, y) ? member<m, h1>(right, y) : true);
}
```

**A miss is sound** (`memberOut`): if `member` says `false`, `covers` says `false`. Below a, the right subtree can't cover y, since everything in it is above b ≥ a (`coversLow`, from the indices `bm` and `ab`). Above b, the left
subtree can't, since everything in it is below a (`coversHigh`). That is where the indices pay off: the subtrees the search skips are ruled out by their types. A **hit** is not proven. That would need `binLt` false to mean
"not less", and `binLt` is only proven sound (and got a zero spelled `B0(BZ)` wrong, until [Day 9](../day09/README.md) fixed it). We don't need it: for a hit, the hint names a range.

**The tree covers every range.** For each range, one search along one path tests that the range lies inside one interval:

```fable
function covered(t : Ivs[Z, None], r : Range) -> Bool = binLt(hiOf(r), loOf(r)) ? true : spanned<Z, None>(t, loOf(r), hiOf(r))
function coverAll(t : Ivs[Z, None], rs : List<Range>) -> Bool = switch rs { Nil => true; Cons(r, rest) => covered(t, r) ? coverAll(t, rest) : false; }
```

A range that ends before it starts passes, because it holds nothing (`emptyRange`). `spannedIn` proves that a range that passed `spanned` has every number of it covered. Then the key lemma:

```fable
erased function spoiledBy(t : Ivs[Z, None], rs : List<Range>, y : Nat, out : Id<Bool>[covers<Z, None>(t, y), false]) -> (cov : IsTrue(coverAll(t, rs))) -> Id<Bool>[fresh(rs, y), false] = switch rs {
```

If the tree doesn't cover y and every range lies inside the tree, then no range holds y. It doesn't use how the intervals were found, so the merging needs no proof. The test costs one search per range, O(r log k), and it
runs once. Every ID then costs one search, O(log k), whatever the number of ranges.

**Building the tree** (`ivsOf`) is plain code too: the middle interval at the root, the ones before it on the left, the ones after it on the right, and at each node a test of what the type asks (`fits`: l ≤ a ≤ b < h).
A list that isn't sorted or that overlaps gives `None`, and the program says `refused: the intervals are not in ascending order`. The recursion runs on a `Nat` of fuel (the length), since halving isn't structural.

**A cover that is too large is harmless.** One interval from 3 to 20 covers every range of the example. The ID 8 then lies inside it and is found, the program asks the hint for a range, and there is none: refused
(the pin `wide`). Too large a cover costs answers, never correctness.

## 6. The verdict and the count

```fable
data Verdict(rs : List<Range>, x : Num) { MkVerdict(v : Bool, erased same : Id<Bool>[fresh(rs, number(x)), v]) }
```

`judge` searches the tree. A miss gives `spoiled`, with the proof from `spoiledBy`. A hit gives `fresh` if the hint names a range that `holds` the ID, and else no verdict. To split the proof on the search's result, the result is
passed as a variable `s` with `e : Id<Bool>[member<Z, None>(t, x.bin), s]`, and the caller passes `Refl` ([2026 Day 7 part 2](../../2026/day07/README.md)).

The count is a loop over the IDs and their hints. Its invariant says that what is counted so far and what the rest will count add up to the count of all:

```fable
function countFrom(erased rs : List<Range>, t : Ivs[Z, None], erased cov : IsTrue(coverAll(t, rs)), erased ids : List<Num>, rest : List<Num>, hints : List<Option<Listed<Range>(rs)>>,
    acc : Int, erased e : Id<Int>[natToInt(tally<Num>(isFresh(rs), ids)), acc + natToInt(tally<Num>(isFresh(rs), rest))]) -> Option<Count(rs, ids)> = switch rest {
```

One step is `countStep`: with `same : Id<Bool>[fresh(rs, number(x)), v]`, `succIf` of the specification and `v ? acc + 1 : acc` add up the same way. At the end, `rest` is `Nil` and `e` is the answer. The answer holds the
database and the number:

```fable
data Answer(text : List<String>) { MkAnswer(db : Doc<Database>(write, text), n : Int, erased ok : Id<Int>[n, natToInt(freshCount(db.doc))]) }
```

and `printed` proves that the text printed is `showInt` of the specification, for every answer, as on [Day 1 part 2](../day01/README.md).

In the JavaScript, `countFrom`, `coverAll`, `member` and `spanned` are `while (true)` loops, `judgeBy` is `if (s) … else return Some(MkVerdict(false))`, and nothing of the proofs is left: `grep` finds none of `spoiledBy`,
`memberOut`, `freshAt` or `binFromSound` in `js/part1.opt.js`.

## 7. Wrong hints refuse

The hints come from 50 lines of `Array` code with a binary search and a prefix maximum, the kind of code that has off-by-one errors. Two broken variants, each built and run:

| Change in `plan` | our input | `1-2`, `4-5`, IDs 3 and 4 | `1-100`, `5-6`, ID 50 |
|---|---|---|---|
| merge across a gap of one (`e.lo <= bEnd + 2`) | 617 | `refused: no range found for an ID` | 1 |
| the prefix maximum takes the last range, not the farthest | `refused: no range found for an ID` | 1 | `refused: no range found for an ID` |

Neither gives a wrong number. The first gives the right answer on our input, since no ID there lies in a gap of one between ranges: only a made-up case shows the bug (`cases/gap-of-one`). And our input has no ID at or next to an end of a range,
so it can't tell `<` from `<=` either. The sweep ([`reference/sweep.py`](reference/sweep.py)) draws IDs there on purpose.

## 8. Pinning the specification

The trusted part is `write`, `inRange`, `fresh` and `freshCount`. The checker runs them on the puzzle's own sentences:

```fable
const exampleRead : IsTrue(sameLines(write(exampleDb), exampleLines)) = trivial;
const exampleVerdicts : Id<String>[verdicts(exampleDb), "spoiled fresh spoiled fresh fresh spoiled"] = Refl;
const exampleThree : Id<Nat>[freshCount(exampleDb), intToNat(3)] = Refl;
```

and on the ends of a range, 3-5 with the IDs 2, 3, 5, 5, 7 (`endsVerdicts`, `endsCount`: 5 counts twice). Then the program runs on the example in the checker with hand-written hints (`exampleRun`, `"3"`), and with six
kinds of bad hints, each pinned to its refusal: an interval left out, intervals out of order, overlapping intervals, a hint naming the wrong range, a missing hint, a cover that is too large.

The pins that run the program cost: `fable check` takes 14 s with them and 7 s without. The specification pins cost nothing measurable. `fable run` pays the same each time.

## 9. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Result |
|---|---|
| skip the cover test (`trivial` for `cov`) | `cannot unify Truth with IsTrue(coverAll(t, db.doc.ranges))` |
| skip the hint test | `cannot unify Truth with IsTrue(holds(rs, k, x.bin))` |
| call a hit a miss (`Refl` for `e`) | `cannot unify Id<Bool>[member<Z, None<Nat>>(t, x.bin), member<Z, None<Nat>>(t, x.bin)] with Id<Bool>[member<Z, None<Nat>>(t, x.bin), false]` |
| count every ID | `cannot unify Id<Int>[…, (v ? acc+1 : acc)+natToInt(…)] with Id<Int>[…, acc+1+natToInt(…)]`, in `countFrom` |
| the upper end excluded in `inRange` | `exampleVerdicts`: `Id<String>["spoiled spoiled spoiled fresh fresh spoiled", …]` |
| print one more | `exampleRun`: `Id<String>["4", "3"]`; without that pin, `cannot unify Id<String>[showInt(answer.n), showInt(natToInt(freshCount(answer.db.doc)))] with Id<String>[shown(text, answer), showInt(natToInt(freshCount(answer.db.doc)))]`, in `printed` |
| `member` goes right when y = b (`binLeq`) | `cannot unify (Id<Bool>[binLt(y, a) ? … : binLt(b, y) ? … : true, false]) -> Id<Bool>[covers<l, h>(…), false] with (Id<Bool>[member<l, h>(INode<l1, h1, m>(…), y), false]) -> …`, in `memberOut`: the proof `nodeOut` is about `binLt` |
| `spanned` tests only one end | `cannot unify (IsTrue(binLt(q, a) ? … : binLt(b, p) ? … : both(binLeq(a, p), binLeq(q, b)))) -> IsTrue(covers<l, h>(…)) with (IsTrue(spanned<l, h>(INode<l1, h1, m>(…), p, q))) -> …`, in `spannedIn`: the proof `nodeIn` needs both ends |
| the right subtree may start at b (`natLeq` for `bm`) | `cannot unify IsTrue(natLeq(toNat(b), m)) with IsTrue(natLt(toNat(b), m))` |
| no a ≤ b in a node | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(natLeq(toNat(a), toNat(b)))` |

The last four are changes to `lib/intervals.fab`, checked by themselves. With `binLeq` for `binLt(b, y)`, the search would miss an ID at the very end of an interval, and `memberOut` would certify that miss. The type stops it.

## 10. Running it

```
fable run 2025/day05/part1.fab 2025/day05/example      # 3
fable run 2025/day05/part1.fab 2025/day05/input        # 617
scripts/run.sh 2025 5                                  # both JavaScript builds, timed
python3 2025/day05/reference/part1.py 2025/day05/input --trace
python3 2025/day05/reference/sweep.py 400             # random databases (300 without a count)
python3 2025/day05/reference/sweep.py 100 --big       # with 15-digit numbers
```

Times in node, start-up included, the best of three runs:

| Input | plain | optimized | Python, every ID against every range |
|---|---|---|---|
| ours, 177 ranges, 1,000 IDs | 0.09 s | 0.08 s | 0.02 s |
| three times ours | 0.20 s | 0.19 s | 0.06 s |
| ten times ours | 0.56 s | 0.56 s | 0.39 s |
| 22,000 ranges, 20,000 IDs | 3.9 s | 3.8 s | 15.3 s |

The large one is generated, with its IDs at and next to the ends of the ranges. A profile of it: reading takes 30% (most of it in `mul`, multiplying by ten while reading a number into binary),
the cover test and the count 55% (the comparisons in `binLeBy` and the two loops of the searches). The binary comparisons walk all 50 bits, two per level of the tree. On our input the naive way is faster; the
tree pays off when both lists are long. Two earlier versions were slower: one read every number into binary up to six times, and `readDoc` ran the guess twice, once for the test and once for
the result (`guess(text)` written twice). Taking the guess once, in `keepDoc`, cut the large input from 5.5 s to 3.8 s and ours from 0.13 s to 0.08 s.

Multiplying ten by the number so far, instead of the number by ten, made the large input 10–20% faster, but took the check of 2025 Day 2 part 2 from 18 s to 31 s for a reason we haven't found
(see [`lib/README.md`](../../lib/README.md)), so `lib/decimal.fab` keeps the old order.

[`results.md`](results.md) has every case three ways: all agree. The sweep compared 400 small databases and 100 with 15-digit numbers with the reference: 2,092 IDs at or next to an end of a range, no refusal, no difference.

## What is *not* proven

- **The specification**: `inRange`, `fresh`, `tally`, `numeral` and `write` say what the puzzle says. They are short, and pinned on its example and on the ends of a range.
- **That `write` is unambiguous**: no two databases print as the same lines. A range has a `-` and an ID hasn't, and the first empty line separates the lists, but the proof needs facts about `strcat` on unknown strings,
  which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines`.
- **That the program answers at all.** The certificate is sound, not complete: a bug in the hints, or (before [Day 9](../day09/README.md) fixed `binLeq`) a number with a zero spelled `B0(BZ)`, would give a refusal. `binNum` spells every number with no leading zero bit
  (checked on `0`, `00`, `007`, `10`, `100`, `8`), and the sweep had no refusal.
- **The compiler** and node.

# Part 2: every fresh ID

**Puzzle.** The available IDs no longer matter. How many IDs do the ranges consider fresh, all of them, that is how many numbers lie in at least one range? In the example it is **14** (3, 4, 5 and
10 to 20), and for our input **338258295736104**.

That number is the plan's first constraint: a list of 3 · 10¹⁴ numbers can't be built, not even in the checker. Day 4 had the tool for "how many" ([`lib/howmany.fab`](../../lib/howmany.fab)'s
`HowMany`: a list of exactly the things with a property, with its length), and there the list was only in the proof. Here it has to be: the list is a function of a tree that nobody runs.

**Plan.**

1. The specification: n numbers are fresh, as part 1's `fresh` and a `HowMany`.
2. The algorithm: sort the ranges, merge them into intervals, add up the widths. Part 1 already merges.
3. The list of every number of the intervals, as a function of part 1's tree, never built: its length is the sum of the widths, and it has no number twice because the tree's type keeps it sorted.
4. Every fresh number is in it: that is part 1's test, read the other way round.
5. Only fresh numbers are in it: a new test, a chain of ranges across each interval.

Today's ideas:

- **Exactly the ones with a property, in two halves.** "Nothing fresh is missing" and "nothing in it is spoiled" need different evidence. The first is part 1's cover test; the second is a chain of ranges that overlap or touch.
- **A list as a function of a structure, with its length.** `listOf(t)` is the numbers of a tree, `sizeOf(t)` the sum of its widths, and `sizeIs` proves them equal. The program computes `sizeOf` and nothing else.
- **A chain as a certificate**: one pass checks that links meet. A gap of one is the bug it has to catch, and our input has such gaps.

## 11. The specification

```fable
function Fresh(rs : List<Range>) -> (Nat) -> Prop = (y : Nat) => IsTrue(fresh(rs, y))
data Answer(text : List<String>) { MkAnswer(db : Doc<Database>(write, text), n : Int, erased ok : HowMany<Nat>(Fresh(db.doc.ranges), n)) }
```

`fresh` is part 1's, now asked of every number instead of the listed IDs. `HowMany<Nat>(Fresh(rs), n)` holds a list `xs` with no number twice (`once`), only fresh numbers in it (`only`), every
fresh number in it (`every`), and n elements (`size`). Day 4 proved that it allows one n (`oneHowMany`), so `printed` says that whatever list there is, its length is what gets printed:

```fable
erased function printed(text : List<String>, answer : Answer(text), n : Int, spec : HowMany<Nat>(Fresh(answer.db.doc.ranges), n)) -> Id<String>[shown(text, answer), showInt(n)] =
  cong((z : Int) => showInt(z), oneHowMany<Nat>(Fresh(answer.db.doc.ranges), answer.n, n, answer.ok, spec))
```

## 12. The algorithm: sort, merge, add the widths

Testing every number is out of the question (3 · 10¹⁴). Adding up the widths of the ranges counts overlaps twice. Two standard ways out:

- **Coordinate compression** ([`reference/part2.py`](reference/part2.py)): cut the number line at every start a and every end plus one, b + 1. Each piece between two cuts lies wholly inside a range or wholly
  outside every range, so test each piece against every range: O(r²), 354 pieces times 177 ranges here. It shares nothing with the FableScript program, which is why the reference uses it.
- **Sort and sweep**: sort by start, and walk once. A range that starts at most one after the current interval ends extends it, else it starts the next interval. The answer is the sum of b + 1 − a over the intervals.
  O(r log r). Part 1's `plan` does exactly this already.

The pitfall is in "at most one after": `3-5` and `6-8` touch and make one interval of six numbers, and `3-5` and `7-8` leave 6 out. Merging across a gap of one (`e.lo <= bEnd + 2`) gave the right answer for part 1 on our
input, since no ID lies in such a gap. For part 2 it would count the gaps, and our input has some: that variant is refused on it (section 17). `Int` is exact, so the widths add up without overflow.

The FableScript plan is part 1's merge, with one more output: the **chain** of each interval, the ranges that start it or move its end.

```fable
        if (j > 0 && e.lo <= bEnd + 1) {
          if (e.hi > bEnd) {
            b = e.hiB; bEnd = e.hi;
            chain = switch link { None => chain; Some(k) => Cons(k, chain); };
          }
```

Each link starts at most one after the previous link ends (that is why it was merged), and the last link of an interval reaches its end. Nothing in the program trusts this: section 14 tests it.

## 13. The numbers of a tree, as a list

Part 1's tree `Ivs[l, h]` holds intervals in ascending order, and the order is in the type: a node's right subtree starts after b, its left subtree ends before a. In
[`lib/intervals.fab`](../../lib/intervals.fab) the numbers of an interval and of a tree are a list:

```fable
function span(a : Nat, b : Nat) -> List<Nat> = switch b {
  Z => natLeq(a, Z) ? Cons(Z, Nil<Nat>) : Nil<Nat>;
  S(c) => natLeq(a, S(c)) ? appendList(span(a, c), Cons(S(c), Nil<Nat>)) : Nil<Nat>;
}
function listOf<l : Nat, h : Option<Nat>>(t : Ivs[l, h]) -> List<Nat> = switch t {
  IEnd => Nil<Nat>;
  INode<l1, h1, m>(a, b, left, right, la, ab, bm, bh) =>
    appendList(listOf<l1, Some(toNat(a))>(left), appendList(span(toNat(a), toNat(b)), listOf<m, h1>(right)));
}
```

Neither is ever run: they only appear in the types of the proofs, so it doesn't matter that `span` of our input would have 8 · 10¹² elements. `span` recurses on the upper end, so that its lemmas are
inductions on b: what is in it lies between a and b (`spanIn`), what lies between a and b is in it (`inSpan`), no number is in it twice (`spanDistinct`), and it has b + 1 − a numbers when a ≤ b (`spanCount`).

What the program computes is the sum of the widths, and one lemma ties it to the list:

```fable
function sizeOf<l : Nat, h : Option<Nat>>(t : Ivs[l, h]) -> Int = switch t {
  IEnd => 0;
  INode<l1, h1, m>(a, b, left, right, la, ab, bm, bh) => sizeOf<l1, Some(toNat(a))>(left) + (binInt(b) + 1 - binInt(a)) + sizeOf<m, h1>(right);
}
erased function sizeIs<l : Nat, h : Option<Nat>>(t : Ivs[l, h]) -> Id<Int>[sizeOf<l, h>(t), natToInt(lengthNat(listOf<l, h>(t)))] = switch t {
```

The step is linear arithmetic on six `Int`s, which the release normalizes by itself once the equations are variables (`sizeStep`: five `switch … { Refl => … }`, then `Refl`). `binIntOk`
(2026 Day 12) says that `binInt` of a binary number is the `Int` of its `Nat`.

"No number twice" (`listDistinct`) is where the tree's type pays. The three parts of a node are pairwise apart, because the indices bound them: everything in the left list is below a (`listHigh`),
everything in the right one at or above m, and m is past b (`listLow`). `distinctAppend`, new in [`lib/howmany.fab`](../../lib/howmany.fab), puts two lists with no common element together. Nothing is tested at run time for this.

## 14. Only fresh ones: a chain of ranges

"Every number of every interval is in some range" is the new claim. Testing it number by number is the brute force we can't afford, and the intervals came out of the untrusted merge. The chain makes it a
test of one pass, generic over what the links are (here the known ranges, `Listed<Range>(rs)`, which carry their place in the database):

```fable
function linkFrom<A>(lo : (A) -> Bin, hi : (A) -> Bin, bs : List<Block>, p : Option<Bin>, cs : List<A>) -> Bool = switch bs {
  Nil => true;
  Cons(blk, rest) => switch cs {
    Nil => false;
    Cons(x, more) => binLeq(lo(x), startOf(p, blk)) ? (binLeq(blk.b, hi(x)) ? linkFrom<A>(lo, hi, rest, None<Bin>, more) : linkFrom<A>(lo, hi, bs, Some(inc(hi(x))), more)) : false;
  };
}
```

p is where the current interval still has to be covered from: its start, or one past the last link. A link must start at or before p. If it reaches the interval's end, the next interval begins,
else p moves to one past the link's end. Every recursive call is in tail position of a ternary, so it compiles to a `while (true)` loop, O(k + c) for k intervals and c links. What it proves:

```fable
function Covered<A>(lo : (A) -> Bin, hi : (A) -> Bin, bs : List<Block>, cs : List<A>) -> Prop =
  (a : Bin, b : Bin, e : Elem<Block>[MkBlock(a, b), bs], y : Nat, ay : IsTrue(natLeq(toNat(a), y)), yb : IsTrue(natLeq(y, toNat(b)))) -> Within<A>(lo, hi, cs, y)
erased function linkedIn<A>(lo : (A) -> Bin, hi : (A) -> Bin, bs : List<Block>, cs : List<A>, ok : IsTrue(linked<A>(lo, hi, bs, cs))) -> Covered<A>(lo, hi, bs, cs) =
```

`Within<A>(lo, hi, cs, y)` is a `prop`: a link x, its membership in cs, and lo(x) ≤ y ≤ hi(x). The induction follows the loop, so its claim must speak of the loop's state: the blocks still pending,
the current one from p on (`pending(bs, p)`). When the link doesn't reach the end, y is either at most hi(x), and within x, or past it, and then at or after `inc(hi(x))`, where the next step starts:

```fable
  return switch q { Refl => withinMore<A>(lo, hi, x, more, y, ih(inc(hi(x)), b, Here, y,
    transport((z : Nat) => IsTrue(natLeq(z, y)), sym(incSound(hi(x))))(idIsTrue(natLeq(S(toNat(hi(x))), y), leqFalse(y, toNat(hi(x)), ev))), yb)); };
```

`leqFalse` turns "not y ≤ hi(x)" into hi(x) + 1 ≤ y, and `incSound` (2026 Day 8) says that `inc` adds one. This line is where a chain that allows a gap of one is refused (section 17).

Two refusals on the way, both from 2026 Day 12's family of "not a named definition" errors. A `prop`'s constructor doesn't take an argument that applies a function parameter:

```
lib/intervals.fab:491:5: totality error: `lo` is applied in an `erased` argument but is not a named definition (it is a parameter or a projected local), so the checker cannot prove it total: …
    upTo(toNat(lo(x)), toNat(start), y, idIsTrue(natLeq(toNat(lo(x)), toNat(start)), binLeqSound(lo(x), start, idIsTrue(binLeq(lo(x), start), ls))), isTrueId(natLeq(toNat(start), y), ay)), yx)
```

The cure is Day 4 part 2's: the constructor as a lemma, `withinOf(…) = MkWithin(…)`. And a lemma that returns a function can't be returned as it is when its arguments apply `lo`
(`` `lo` is applied inside a value handed at `(IsTrue(linkFrom<A>(…))) -> (a : Bin, …) -> Within<A>(…)` but is not a named definition ``): write its last arguments out,
`(ok) => (a, b, e, y, ay, yb) => linkStep<A>(…)(ok)(a, b, e, y, ay, yb)`.

## 15. The theorem

```fable
erased function counted(rs : List<Range>, t : Ivs[Z, None], cov : IsTrue(coverAll(t, rs)), cs : List<Listed<Range>(rs)>,
    chain : IsTrue(linked<Listed<Range>(rs)>(startK(rs), endK(rs), blocksOf<Z, None>(t), cs))) -> HowMany<Nat>(Fresh(rs), sizeOf<Z, None>(t)) =
  MkHowMany(Fresh(rs), sizeOf<Z, None>(t), listOf<Z, None>(t), listDistinct<Z, None>(t),
    (y, e) => freshIn(rs, cs, blocksOf<Z, None>(t), chain, y, blocksIn<Z, None>(t, Nil<Block>, y)(e)),
    (y, h) => coversElem<Z, None>(t, y)(trueBy(fresh(rs, y), covers<Z, None>(t, y), (out) => spoiledBy(t, rs, y, out)(cov), h)),
    sym(sizeIs<Z, None>(t)))
```

The four fields of `HowMany`, in order:

- **the list**: `listOf(t)`, never built;
- **once**: section 13;
- **only fresh**: a number of the list lies in one of the tree's intervals (`blocksIn`), the chain puts it within a link (`linkedIn`), and a link is a range of the database that holds it (`freshIn`, with part 1's `freshBy`);
- **every fresh number**: part 1's key lemma, `spoiledBy`, says "not covered by the tree, so not fresh". `trueBy` (new in [`lib/prop.fab`](../../lib/prop.fab)) reads it the other way: fresh, so covered.
  `coversElem` turns "covered" into "in the list";
- **the size**: `sizeIs`.

Part 1's cover test does double duty: there it made a miss of the search sound, here it makes the list complete. `blocksOf(t)` lists the tree's intervals onto an accumulator
(`blocksOnto`), so that the run-time walk goes as deep as the tree, not as long as the list; `listOf` can use `appendList`, since it never runs.

The answer runs both tests and computes `sizeOf(t)`; in the JavaScript that is all that is left of it:

```fable
function answerOf(text : List<String>, db : Doc<Database>(write, text), t : Ivs[Z, None], cs : List<Listed<Range>(db.doc.ranges)>) -> Option<Answer(text)> =
  whenTrue(coverAll(t, db.doc.ranges), (cov) =>
    whenTrue(linked<Listed<Range>(db.doc.ranges)>(startK(db.doc.ranges), endK(db.doc.ranges), blocksOf<Z, None>(t), cs), (chain) =>
      Some(MkAnswer(text, db, sizeOf<Z, None>(t), counted(db.doc.ranges, t, cov, cs, chain))), None), None)
```

```
function part2$m$answerOf(text, db, t, cs) {
  return whenTrue(coverAll(t, db.doc.ranges), (cov) => whenTrue(linked(startK(), endK(), blocksOnto(t, Nil), cs), (chain) => Some(part2$m$MkAnswer(db, sizeOf(t))), None), None);
```

## 16. Pinning the specification

The puzzle lists the fresh IDs of the example, and the checker computes them from `fresh`:

```fable
function freshFrom(rs : List<Range>, y : Nat, left : Nat) -> List<Nat> = switch left {
  Z => Nil;
  S(k) => fresh(rs, y) ? Cons(y, freshFrom(rs, S(y), k)) : freshFrom(rs, S(y), k);
}
const exampleFresh : Id<String>[shownAll(freshFrom(exampleDb.ranges, Z, intToNat(26))), "3 4 5 10 11 12 13 14 15 16 17 18 19 20"] = Refl;
```

The first version was `filter` over `span(Z, 25)`, which reads better and didn't check in four minutes (the whole file took 4 min 46 s). `span` puts each number at the end of the list so far,
with `appendList`, and that is what the checker can't do: `lengthNat` of a list built that way up to 20 runs out of node's 4 GB heap, with the memory doubling every two numbers (1.5 GB at 16,
3.0 GB at 18), while the same list built front first takes 1.6 s. It is not `filter`, and not the test in `span`: the bare `appendList` does it. Walking up one number at a time takes 7 s.
`span` keeps its form, since no type evaluates it on a known number: its lemmas are inductions.

The program runs on the example with the intervals 3-5 and 10-20 and the chain 3-5, 10-14, 12-18, 16-20 (`exampleRun`, `"14"`), and refuses a chain without 12-18 (15 is in no link), the chain out of
order, and one interval 3-20, which covers every range but also 6 to 9. `fable check` takes 26 s, of which 18 s are part 1's, imported.

## 17. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Result |
|---|---|
| skip the chain test (`trivial` for `chain`) | `cannot unify Truth with IsTrue(linked<Listed<Range>(db.doc.ranges)>(startK(db.doc.ranges), endK(db.doc.ranges), blocksOf<Z, None<Nat>>(t), cs))` |
| skip the cover test | `cannot unify Truth with IsTrue(coverAll(t, db.doc.ranges))` |
| print one more (`sizeOf(t) + 1`) | `cannot unify HowMany<Nat>(Fresh(db.doc.ranges), sizeOf<Z, None<Nat>>(t)) with HowMany<Nat>(Fresh(db.doc.ranges), sizeOf<Z, None<Nat>>(t)+1)` |
| a width of b − a | `cannot unify Id<Int>[sizeOf<…>(left)+binInt(b)+1-binInt(a)+sizeOf<…>(right), …] with Id<Int>[sizeOf<l, h>(INode<…>(…)), …]`, in `sizeIs` |
| `span` without its upper end | `cannot unify (Elem<Nat>[y, natLeq(a, S(c)) ? appendList<Nat>(span(a, c), Cons<Nat>(S(c), Nil<Nat>)) : Nil<Nat>]) -> … with (Elem<Nat>[y, span(a, S(c))]) -> …`, in `spanIn` |
| a chain may leave a gap of one (`inc(inc(hi(x)))` in `linkFrom` and its proof) | `cannot unify IsTrue(natLeq(toNat(inc(hi(x))), y)) with IsTrue(natLeq(toNat(inc(inc(hi(x)))), y))`, in `headOn` |
| a chain that runs out covers the rest (`Nil => true`) | `coverage error: switch is not exhaustive: missing case trivial`, in `linkIn` |

The last four are changes to `lib/intervals.fab`. Two bugs in the plain code compile, as they should, and are refused at run time:

| Change to `plan` | example | `cases/gap-of-one` | input |
|---|---|---|---|
| merge across a gap of one (`bEnd + 2`) | `14` | refused | refused |
| keep only the first range of each interval in the chain | refused | `4` | refused |

The second gives the right answer on `gap-of-one`, whose intervals are single ranges. Neither gives a wrong number anywhere.

## 18. Running it

```
fable run 2025/day05/part2.fab 2025/day05/example      # 14
fable run 2025/day05/part2.fab 2025/day05/input        # 338258295736104
scripts/run.sh 2025 5 2                                # both JavaScript builds, timed
python3 2025/day05/reference/part2.py 2025/day05/input --trace
python3 2025/day05/reference/sweep.py 400 --part2      # random databases, every number counted one by one
python3 2025/day05/reference/sweep.py 100 --part2 --big
```

Times in node, start-up included, the best of three runs:

| Input | plain | optimized | Python, coordinate compression |
|---|---|---|---|
| ours, 177 ranges, 74 intervals | 0.10 s | 0.09 s | 0.02 s |
| three times ours | 0.20 s | 0.21 s | 0.03 s |
| ten times ours | 0.67 s | 0.63 s | 0.04 s |
| 22,000 ranges, 20,000 intervals, 20,000 IDs | 4.1 s | 3.7 s | 44 s |
| 20,000 disjoint ranges | 0.98 s | 1.0 s | 31 s |
| 20,000 ranges, one interval | 0.67 s | 0.62 s | 18 s |

Repeating our input adds no interval, so ×10 mostly costs reading (and part 1's cover test). The generated inputs are what the chain test is about: 20,000 intervals in a row, and one interval
with a chain of 20,000 links. A profile of the disjoint one has the cover test (`coverAll`, `binLeBy`) at a third of the time, and `linkFrom` at 4%.

[`results.md`](results.md) has every case three ways, all agreeing, and they match the reference; [`cases/links`](cases/links) has a chain that skips nested ranges and equal starts. The sweep compared 400 small
databases (783 pairs of ranges touching or one apart) with a count of every number, one by one, and 100 with 15-digit numbers with `part2.py`: no refusal, no difference.

## What is *not* proven, for part 2

- **The specification**: part 1's `fresh` and `write`, and `HowMany`. Pinned on the puzzle's list of fresh IDs.
- **That the program answers at all.** The certificate is sound, not complete: a bug in the merge or in the chain gives a refusal (section 17). The sweep had none.
- Part 1's other entries: getting to the lines, that `write` is unambiguous, the compiler and node.
