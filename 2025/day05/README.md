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
compares `bin`, and the erased field `binOk` says that `bin` is the same number. Read once, when the line is read: the first version read every number into binary again at each comparison, up to six times per range.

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
"not less", and `binLt` is only sound, since a zero may be spelled `B0(BZ)`. We don't need it: for a hit, the hint names a range.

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

[`results.md`](results.md) has every case three ways: all agree. The sweep compared 400 small databases and 100 with 15-digit numbers with the reference: 1,916 IDs at or next to an end of a range, no refusal, no difference.

## What is *not* proven

- **The specification**: `inRange`, `fresh`, `tally`, `numeral` and `write` say what the puzzle says. They are short, and pinned on its example and on the ends of a range.
- **That `write` is unambiguous**: no two databases print as the same lines. A range has a `-` and an ID hasn't, and the first empty line separates the lists, but the proof needs facts about `strcat` on unknown strings,
  which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines`.
- **That the program answers at all.** The certificate is sound, not complete: a bug in the hints, or a number with a zero spelled `B0(BZ)`, would give a refusal. `binNum` spells every number with no leading zero bit
  (checked on `0`, `00`, `007`, `10`, `100`, `8`), and the sweep had no refusal.
- **The compiler** and node.
