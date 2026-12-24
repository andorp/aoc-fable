# 2024 Day 25: Code Chronicle. Two descriptions of one overlap, and when to stop optimizing

**Puzzle.** A list of drawings, each of a lock (pins hanging from the top) or a key (columns standing on the bottom), five columns wide. Every lock is tried with every key. In how many pairs do pin and key overlap in no
column? In the example, **3** of 6.

Our input has 250 locks and 250 keys. The Python reference ([`reference/part1.py`](reference/part1.py)) counts twice, by comparing the drawings and by adding the heights, and gives **2950** both times.

**Plan.**

1. Represent a schematic by its heights, and draw it. The drawing is the grammar of the input and the subject of the specification.
2. Say "without overlapping" about the drawings, and prove the puzzle's rule about sums of heights as a theorem.
3. Decide each pair with evidence, column by column, and count in two nested loops.

Today's ideas:

- **Two descriptions, one definition and one theorem.** The puzzle explains an overlap in two ways. We define it one way and prove the other, so nobody has to choose which of the two the program should be trusted for.
- **A specification over a list that isn't built.** The count is about the list of all pairs. The program never makes that list; only the types mention it.
- **Knowing when brute force is enough.** 62,500 pairs take milliseconds.

Hitchhiker sections: §5 (or-patterns), §6 (indexed families), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. A schematic and its drawing

```fable
data Height { H0 | H1 | H2 | H3 | H4 | H5 }
const Shape : Type = Vec<Height>[five];
data Schematic { Lock(pins : Shape) | Key(columns : Shape) }
```

Between the row that is always filled and the row that is always empty are five rows, so there are six heights. With this type a column with a hole can't be written, nor a pin of height 6, nor a drawing with six columns, nor one that is
neither a lock nor a key.

Which places are `#`? For a pin, row 0 (the top) and as many below it as the height says. A key is the same thing upside down:

```fable
function pinAt(h : Height, row : Nat) -> Bool = natLeq(row, num(h))
function keyAt(h : Height, row : Nat) -> Bool = natLeq(natSub(bottom, row), num(h))
function drawnBy(at : (Height, Nat) -> Bool, shape : Shape) -> List<String> = map((row : Nat) => joinWith("", map((h : Height) => mark(at(h, row)), toList(shape))), rows)
function drawing(s : Schematic) -> List<String> = switch s { Lock(pins) => drawnBy(pinAt, pins); Key(columns) => drawnBy(keyAt, columns); }
```

The file is read by printing it back ([2026 Day 11](../../2026/day11/README.md)). `guess` counts the `#` of each column and checks nothing, `written` draws all schematics with an empty line between two, and `readDoc` keeps the guess only if
it draws the very text of the file. So a hole, a missing row, a sixth column, a full bottom row under a full top row and a missing empty line are refused, and no code looks for any of them. The files in
[`cases/`](cases) try each.

**A loop for the writer.** Our first `written` looked at the rest of the list in the middle of an expression to decide whether an empty line follows, and compiled to a plain recursion, one frame per schematic. Written with the empty line in front of
every schematic but the first, the recursive call is the last argument of `appendList`, and that becomes a loop:

```fable
function others(ss : List<Schematic>) -> List<String> = switch ss { Nil => Nil; Cons(s, more) => appendList(Cons("", drawing(s)), others(more)); }
```

## 2. What "fit" means

"Without overlapping in any column": in one column, no row is filled by both.

```fable
function freeIn(rs : List<Nat>, pin : Height, key : Height) -> Bool = switch rs { Nil => true; Cons(r, more) => both(both(pinAt(pin, r), keyAt(key, r)) ? false : true, freeIn(more, pin, key)); }
function free(pin : Height, key : Height) -> Bool = freeIn(rows, pin, key)
prop Fits[n : Nat, pins : Vec<Height>[n], columns : Vec<Height>[n]] {
    NoColumn -> Fits[Z, VNil, VNil]
  | NextFree<n : Nat, p : Height, k : Height, ps : Vec<Height>[n], ks : Vec<Height>[n]>(here : IsTrue(free(p, k)), rest : Fits[n, ps, ks]) -> Fits[S(n), VCons(p, ps), VCons(k, ks)]
}
```

`pinAt` and `keyAt` are the functions that draw the schematics, and the drawings have been compared with the file. So `Fits` is about the `#`s of the input. Both shapes have the same length n, so no column can be without a partner.

The puzzle has a second description: they overlap if "the sum of the lock height and key height is more than the available space". That is arithmetic, and it isn't obvious that it says the same. Is the bound 5, or 6, or 7, the number of
rows? With `<` or `<=`? We don't have to be careful. It is a theorem, by computation:

```fable
erased function sumRule(pin : Height, key : Height) -> Id<Bool>[free(pin, key), natLeq(natAdd(num(pin), num(key)), five)] = switch pin {
  H0 | H1 | H2 | H3 | H4 | H5 => switch key { H0 | H1 | H2 | H3 | H4 | H5 => Refl; };
}
```

The checker evaluates both sides for each of the 36 pairs. With another bound it names a pair that disagrees (section 7). On our input this matters: of the 2950 pairs that fit, 2628 have a column where the sum is exactly 5.

## 3. "How many unique lock/key pairs"

```fable
data Pairing { MkPairing(lock : Shape, key : Shape) }
function CouldOpen(p : Pairing) -> Prop = Fits[five, p.lock, p.key]
function pairings(ss : List<Schematic>) -> List<Pairing> = product<Shape, Shape, Pairing>(MkPairing, locksOf(ss), keysOf(ss))
data Answer(ss : List<Schematic>) { MkAnswer(n : Int, erased ok : Tallies<Pairing>(CouldOpen)[pairings(ss), n]) }
```

"Try every key with every lock": `product` ([`lib/product.fab`](../../lib/product.fab), [Day 23](../day23/README.md)) is the list of all pairs, and `Tallies` ([`lib/settled.fab`](../../lib/settled.fab), [Day 19](../day19/README.md)) says that n of its
elements fit. Only one n is possible (`oneTallies`), and `printed` carries that to the text on the screen.

**What does "unique" mean?** That each lock meets each key once, certainly. But if a schematic is listed twice, is that one lock or two? The puzzle doesn't say. We count two: the list is of "every lock and every key for the floor", and two doors can
have locks of one shape. `cases/lock-listed-twice` gives 2 for that reason. All 500 schematics of our input are different (checked with a few lines of Python, not by the program), so it can't tell the two readings apart, and either gives 2950.

## 4. One pair

```fable
function column(pin : Height, key : Height) -> Decided(free(pin, key)) = switch pin {
  H0 => switch key { H0 | H1 | H2 | H3 | H4 | H5 => Passes(Refl); };
  H1 => switch key { H0 | H1 | H2 | H3 | H4 => Passes(Refl); H5 => Fails(Refl); };
  H2 => switch key { H0 | H1 | H2 | H3 => Passes(Refl); H4 | H5 => Fails(Refl); };
  H3 => switch key { H0 | H1 | H2 => Passes(Refl); H3 | H4 | H5 => Fails(Refl); };
  H4 => switch key { H0 | H1 => Passes(Refl); H2 | H3 | H4 | H5 => Fails(Refl); };
  H5 => switch key { H0 => Passes(Refl); H1 | H2 | H3 | H4 | H5 => Fails(Refl); };
}
```

The program doesn't draw anything to compare two columns: it looks the answer up in a table written by hand. A table like this is normally where the typing mistakes are. Here each entry has a type, `Decided(free(pin, key))` ([2024 Day 2](../day02/README.md)),
and the checker computes `free` to see whether `Passes` or `Fails` belongs there.

`decide` goes through the columns and stops at the first overlap. It returns a `Settled(Fits[…])`, a proof or a refutation, because a count needs both answers to be right:

```fable
function decide<n : Nat>(pins : Vec<Height>[n], columns : Vec<Height>[n]) -> Settled(Fits[n, pins, columns]) = switch pins {
  VNil => switch columns { VNil => Proved(NoColumn); };
  VCons(p, ps) => switch columns { VCons(k, ks) => switch column(p, k) {
    Passes(yes) => settledBy(decide(ps, ks), (f) => NextFree(idIsTrue(free(p, k), yes), f), (f) => othersFree(p, k, ps, ks, f));
    Fails(no) => Refuted((f) => transport((b : Bool) => IsTrue(b), no)(firstFree(p, k, ps, ks, f)));
  }; };
}
```

In the JavaScript the evidence is gone, and `Proved` and `Refuted` are two constants.

## 5. All pairs: the list that isn't there

`countSettled` could count over `pairings(ss)` directly. It would first build a list of 62,500 pairs, and of 60 million for the largest input below. Instead the new [`lib/crossing.fab`](../../lib/crossing.fab) has two nested loops with the same
specification:

```fable
function countCross<A, B, C>(erased P : (C) -> Prop, f : (A, B) -> C, decide : (x : A, y : B) -> Settled(P(f(x, y))), xs : List<A>, ys : List<B>) -> CountIn<C>(P, product<A, B, C>(f, xs, ys)) =
```

The outer loop's invariant has two erased parts. `sofar` says that n of the pairs in the list `done` have the property. `whole` says that `done`, with the product of what remains, is the whole product:

```fable
erased sofar : Tallies<C>(P)[done, n], erased whole : Id<List<C>>[appendList<C>(done, product<A, B, C>(f, rest, ys)), product<A, B, C>(f, xs, ys)]) -> CountIn<C>(P, product<A, B, C>(f, xs, ys)) = switch rest {
```

After a row, `done` grows by that row. `talliesAppend` adds the two counts, `talliesMap` turns a count of keys into a count of pairs, and `appendAssoc` moves the brackets in `whole`. `done` is `erased`, so it exists in the types only:

```js
default: { let x = $v.head; let more = $v.tail; let $v1 = countOnto((y) => decide(x, y), ys, 0n); {
```

## 6. How fast, and what we didn't do

Trying every key with every lock is L · K · 5 comparisons at most: 312,500 here. There is a faster way. A schematic has one of only 6⁵ = 7776 shapes, so one can count the keys per shape, sum that table along each of its five dimensions (prefix sums, about
5 · 7776 additions), and then read, for each lock, how many keys are at most 5 − h in every column. That takes the same time for any number of keys.

We measured before deciding (`plain` and `--opt`, node included):

| input | locks × keys | answer | plain | `--opt` |
|---|---|---|---|---|
| ours | 250 × 250 | 2950 | 0.06 s | 0.06 s |
| ours, 3 times | 750 × 750 | 26550 | 0.11 s | 0.10 s |
| ours, 10 times | 2500 × 2500 | 295000 | 0.42 s | 0.33 s |
| random | 2500 × 2500 | 429504 | 0.57 s | 0.43 s |
| random, many locks | 20000 × 20 | 30002 | 0.46 s | 0.43 s |
| each shape once | 7776 × 7776 | 4084101 | 3.0 s | 2.3 s |

For our input the table would do less counting than brute force, but there is no time to save. Without repeated schematics no input is larger than the last row, and that takes three seconds. So the prefix sums would be another theorem and another module for nothing. The last row has a closed form to check it: a column fits for
6 + 5 + 4 + 3 + 2 + 1 = 21 of its 36 pairs, and 21⁵ = 4084101.

`fable check` spends most of its time on the imported modules; the 36 cases twice and the pins of the examples add little.

## 7. Pins, and trying to break it

Checked at compile time: the first lock and the first key drawn as in the puzzle, the six columns of locks and the six of keys, and the example's answer. One pin found something in the puzzle's text:

```fable
const exampleClashes : Id<List<Option<Int>>>[map((p : Pairing) => firstClash(p.lock, p.key, 1), pairings(exampleDoc)),
  Cons(Some(5), Cons(Some(2), Cons(None, Cons(Some(1), Cons(None, Cons(None, Nil))))))] = Refl;
```

We had first pinned *all* columns that overlap, with one per pair, as the puzzle says: "Lock 0,5,3,4,3 and key 4,3,4,0,2: overlap in the second column". It was refused. They also overlap in the third, where 3 + 4 is 7. The puzzle names the first
overlap only, and so does the pin now.

| change | what happens |
|---|---|
| H1 and H5 fit, in the table | `column`: ``cannot unify Id<Bool>[free(H1, H5), free(H1, H5)] (that is, Id<Bool>[false, false], …) with Id<Bool>[free(H1, H5), true]`` |
| the sum may be 6 | `sumRule`, at `H1` and `H5` again: 6 is where the bounds 5 and 6 differ |
| measure a key from the top, like a pin | `sumRule`, at `H0` and `H0` |
| after an overlap, go on with the next column | `decide`: a decision about `ps` and `ks` isn't one about `VCons(p, ps)` and `VCons(k, ks)` |
| exchange locks and keys | `solve`: ``cannot unify CountIn<Pairing>(CouldOpen, product<Shape, Shape, Pairing>(MkPairing, keysOf(ss), locksOf(ss))) with CountIn<Pairing>(CouldOpen, pairings(ss))`` |
| `n + 1` in the answer | `answerOf`: ``cannot unify Tallies<Pairing>(CouldOpen)[pairings(ss), n] with Tallies<Pairing>(CouldOpen)[pairings(ss), n+1]`` |
| print `a.n + 1` | `printed` |
| guess heights wrongly | it checks without the pins, and then refuses both files, since they don't print back |
| read and draw the columns from right to left | only the pins of the drawings refuse it (the checker reports `lockIs`). Without the pins it checks and prints 3 and 2950: the order of the columns can't be seen in any count, as long as it is the same for locks and keys |
| `keysOf` forgets a key at the end of the list | only the pins of the example refuse it. Without them it prints 1 for the example, and 2950 for our input, whose last schematic is a lock |

The last one is the reason to pin the example even when "everything is proven": `keysOf` is part of the specification, so a mistake in it is a mistake in what is proven, and our input is one of those on which it doesn't show.

## 8. Running it

```
fable run 2024/day25/part1.fab 2024/day25/example    # 3
scripts/run.sh 2024 25 1                             # both bundles on the input, with times
scripts/build-js.py 2024/day25                       # rebuild js/ and results.md
python3 2024/day25/reference/part1.py 2024/day25/input
python3 2024/day25/reference/sweep.py 300            # random texts, half of them damaged
python3 2024/day25/reference/gen.py all              # each lock and key once, on stdout
```

The sweep ran 300 texts through both bundles. Of the 150 damaged ones, 132 were refused, by the reference as well. All others gave the reference's number.

To try: write the prefix sums as a hint, and find out what a certificate for them would have to say. Or read "unique" the other way, with each shape counted once.

## What is *not* proven

- **The specification**: that `Fits`, `locksOf`, `keysOf` and `Answer` say what the puzzle means, with our reading of a schematic that is listed twice (section 3). `sumRule` proves that the puzzle's two descriptions of an overlap agree.
- **That no two lists of schematics are drawn as the same text.** The pins `pinColumns` and `keyColumns` show the twelve possible columns, no two alike. That this makes whole drawings differ is not proven: it would need laws about joining strings.
- **Reading the file and splitting it into lines.** That the schematics are read right is tested by drawing them, with `written` as the grammar.
- **How long it takes.** Every loop is structural, so it ends.
- **The compiler**, and node.
