# 2025 Day 11: Reactor. Counting paths in a graph without cycles, certified by a table with ranks

**Puzzle.** Each line names a device and the devices its outputs lead to: `bbb: ddd eee`. Data flows only along the outputs. How many different paths lead from the device
`you` to the device `out`? In the example there are **5**.

Our input has 613 lines, 1,656 connections, and 614 names (`out` is the only one without a line). Every name has three letters, a device has up to 24 outputs, and there is
no cycle. The Python reference ([`reference/part1.py`](reference/part1.py)) counts the paths twice, by following each one and by a memoized recurrence: **552**.

**Plan.**

1. Names are words of a 26-letter type, so that "the same device" is an equation a proof can use ([`lib/letters.fab`](../../lib/letters.fab), new).
2. The specification: a path is an inductive relation, `Path(g, to)[d, ds]`, indexed by the list of its devices; the answer is `HowMany` of those lists
   ([2025 Day 4](../day04/README.md), [2025 Day 7 part 2](../day07/README.md#part-2-timelines-a-count-at-every-place-proven-by-induction-down-the-rows)). Nothing runs it.
3. The program counts the paths from every device, outputs first (Kahn's algorithm), and puts each count in a search table with the device's line and a **rank**.
4. Two tests of the table, and one theorem: an entry that passes counts exactly the paths from its device. The proof is an induction on the rank.

Today's ideas:

- **The recurrence of a graph, certified without its order.** 2025 Day 7 part 2 counted paths on a grid, where "the row below" gave the induction for free. A graph has no rows:
  the program's topological order becomes a number per entry, and the test asks each output to have a lower one. A cycle can't pass that test.
- **A union over a list of disjoint parts** (`unionHowMany`, [`lib/pairs.fab`](../../lib/pairs.fab) P9): the paths from a device are "arrived" plus one part per output, and the
  parts don't overlap because the outputs are different devices.
- **Equality in Leibniz's form**: what a proof about a `prop` can say when it can't produce an `Id`.

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §16 (derived instances), §23 (erasure). Checked with the released fable 0.48.0.

## 1. The rack

```fable
data Device { MkDevice(name : Word, outs : List<Word>) }
function render(d : Device) -> String = switch d { MkDevice(n, outs) => strcat(wordText(n), strcat(":", outsText(outs))); }
```

The lines are read by printing back, as on [2026 Day 11](../../2026/day11/README.md) (`readBack`, [`lib/reading.fab`](../../lib/reading.fab)): `guess` splits a line at the colon and
the spaces and checks nothing; a line that `render` doesn't print back as itself is refused. So `You: out` (a capital), `you out` (no colon) and `you:  out` (two spaces) are refused,
each with a case in [`cases/`](cases/).

**Why not `String`?** The proof has to turn "the test found the names equal" into "the names are equal": an entry found under the key `q` is `q`'s entry. In the release, nothing
turns `eq` on `String`s into an `Id`. So a name is a `Word`, a list of `Letter`s:

```fable
data Letter { La | Lb | Lc | Ld | Le | Lf | Lg | Lh | Li | Lj | Lk | Ll | Lm | Ln | Lo | Lp | Lq | Lr | Ls | Lt | Lu | Lv | Lw | Lx | Ly | Lz } has <Eq>
function letterEq(a : Letter, b : Letter) -> Bool = eq(a, b)
erased function letterSoundBy(a : Letter, b : Letter) -> (h : IsTrue(eq(a, b))) -> Id<Letter>[a, b] = switch a {
```

The derived `eq` (§16) is proven sound **by computation**: a `switch` on both letters, 676 cases, written in 26 lines with or-patterns
(`La => switch b { La => (h) => Refl; Lb | Lc | … => (h) => switch h { }; };`). The checker takes about a second for all of them. `wordEq` and `wordSound` lift it to words by
induction, and `wordsEq`/`wordsSound` to lists of words.

The constructors are `La` … `Lz` and not `A` … `Z` for a FableScript reason: constructors share one namespace across modules, and a `Letter` constructor `Z` made every `Z` of
`fable:nat` in an importing file ``ambiguous name `Z` ``.

**A measurement changed the design.** The first `letterEq` compared each letter's position in the alphabet as a `Nat` (26 proof cases instead of 676). On a generated rack of
20,000 devices, `node --cpu-prof` put a third of the run time in `letterCode`, `natToInt` and `S`: unary numbers are built at run time. With the derived `eq` the run went from
1.31 s to 0.87 s.

`wordCode` turns a word into a number (base 27) that routes the search in the table. It is trusted for nothing: a search tree from [2026 Day 10 part 2](../../2026/day10/README.md)
([`lib/tab.fab`](../../lib/tab.fab)) counts a hit only when `wordEq` says the key is the name looked up.

## 2. The specification

```fable
prop Wire(g : List<Device>)[a : Word, b : Word] {
  MkWire<a : Word, b : Word, outs : List<Word>>(line : Elem<Device>[MkDevice(a, outs), g], output : Elem<Word>[b, outs]) -> Wire(g)[a, b]
}
```

A wire from a to b is a line of the input that names a, and b among its outputs: two memberships (`Elem`, [`lib/elem.fab`](../../lib/elem.fab)), with no claim that a has one line.
If the input had two lines for a device, both would count. That is the literal reading, and the certificate has to cope with it (section 4).

```fable
prop Path(g : List<Device>, to : Word)[d : Word, ds : List<Word>] {
    Arrive -> Path(g, to)[to, Cons(to, Nil)]
  | Hop<d : Word, o : Word, ds : List<Word>>(wire : Wire(g)[d, o], rest : Path(g, to)[o, ds]) -> Path(g, to)[d, Cons(d, ds)]
}
```

`Path(g, to)[d, ds]`: ds lists the devices of a path from d that ends at `to`. It has arrived, or it takes a wire and goes on. The index is the list of devices because the
puzzle counts *different* paths, and two derivations of a `prop` can't be told apart (2025 Day 7 part 2's lesson): two lists can.

**What "different" means here.** A line `aaa: bbb bbb` has two connections to `bbb`. Are the paths through them different? As lists of devices they are the same. The puzzle's
input has no such line; the specification counts device lists, and the program refuses such a line rather than count it twice (section 4).

```fable
data Answer(g : List<Device>, from : Word, to : Word) { MkAnswer(n : Int, erased ok : HowMany<List<Word>>(Paths(g, to, from), n)) }
```

`from` and `to` are parameters: the theorem is about any two devices, and part 1 asks for `you` and `out`. The printed number is right for every answer, by `oneHowMany`
(a `HowMany` allows one number), as on [2025 Day 4](../day04/README.md):

```fable
erased function printed(g : List<Device>, from : Word, to : Word, answer : Answer(g, from, to), n : Int, spec : HowMany<List<Word>>(Paths(g, to, from), n))
```

## 3. The algorithm: paths in a graph without cycles

**Naive.** Follow every path by depth-first search, as the reference's `walks` does. Our input has 552 paths, so that is instant here. But the number of paths grows
exponentially with the size of the graph: `cases/diamonds-100`, a hundred diamonds in a row (301 lines), has 2¹⁰⁰ = 1,267,650,600,228,229,401,496,703,205,376 paths, which no
enumeration finishes.

**The key idea.** The paths from a device depend only on the device. Call their number N(d):

- N(d) = [d is `out`] + Σ N(o) over the outputs o of d;
- a device without a line has no outputs: N is 1 for `out` and 0 for any other.

Compute N for each device after all its outputs: a **topological order** of the reversed graph. Kahn's algorithm gives one: count each device's outputs that have a line, start
from the devices with none, and when a device is done, lower the count of every device that leads to it; a device whose count reaches zero is ready.

```fable
effect function table(g : List<Device>, to : Word) -{IO}-> Tab<Word, Info(g)> {
```

O(devices + connections) steps, each a hash-map look-up or an addition. The counts are binary `Bin`s ([`lib/bin.fab`](../../lib/bin.fab)), with `add` proven against
`natAdd`: they can double at each diamond, and an addition costs their length. The rank of a device is its place in the order, a `Bin` counter (`inc`). Then
`tabFromItems` builds the table, sorted by `wordCode`: O(n log n).

**Pitfalls.**

- A device on a cycle is never ready. It gets no entry, and the test of its line refuses the input. The program needs no cycle detection of its own.
- A device can appear only as an output (`out` does). The arrival term `[d is out]` matters only for such a device, or for `out` with a line of its own, which our input doesn't
  have. Two bugs that we made on purpose show it: the arrival term left out of a device with a line (`let c = BZ;`), and a missing output counted as 1 instead of `arrives(to, o)`.
  Both print 5 and 552. The certificate refuses each on a case made for it (`cases/out-with-line`, `cases/dangling`), and on any input where it matters.

## 4. The certificate: a table of counts and ranks

```fable
data Info(g : List<Device>) { MkInfo(line : Listed<Device>(g), count : Bin, rank : Bin) }
```

An entry holds the device's line, as an element of the input with an erased proof that it is one (`Listed`, [2026 Day 7](../../2026/day07/README.md)), its count and its rank. The
first test is of each entry under its key k:

```fable
function deviceOk(erased g : List<Device>, t : Tab<Word, Info(g)>, to : Word, k : Word, d : Device, c : Bin, r : Bin) -> Bool = switch d {
  MkDevice(n, outs) => both(wordEq(k, n), both(allPairs<Word>(differ, outs),
    both(allWith<Word>((o : Word) => ranksBelow(g, r, find(g, t, o)), outs), sumIs(c, arrives(to, n), outsSum(g, t, to, outs)))));
}
```

- the line is k's (`wordEq(k, n)`);
- no output is listed twice (`allPairs(differ, outs)`): the parts of the sum below must not overlap;
- every output with an entry has a **lower rank** (`ranksBelow`, with `binLt`, proven sound);
- the count is the recurrence: `c` = arrival + the sum of the outputs' counts (`sumIs` tests c = a + b without building the sum, [2026 Day 12](../../2026/day12/README.md)). An output
  without an entry counts as `arrives(to, o)`: one if it is `to`.

```fable
function onward(erased g : List<Device>, to : Word, f : Option<Info(g)>, o : Word) -> Bin = switch f { None => arrives(to, o); Some(i) => countOf(g, i); }
```

"An output without an entry has no outputs" is a claim about the input, and the table alone can't make it: a table that leaves out a device's entry would get N = 0 for it. So the
second test is of each line of the input:

```fable
function lineOk(erased g : List<Device>, t : Tab<Word, Info(g)>, d : Device) -> Bool = switch d { MkDevice(n, outs) => found(g, find(g, t, n), outs); }
function found(erased g : List<Device>, f : Option<Info(g)>, outs : List<Word>) -> Bool = switch f { None => false; Some(i) => wordsEq(outsOf(lineOf(g, i)), outs); }
```

Every line's device has an entry, and the entry's line has the same outputs. A miss of the search then proves that the device has no line at all (`noWire`), and so no wire leaves it.
Two lines of one device with the same outputs pass, and are harmless: their wires are the same. Two with different outputs are refused (`cases/two-lines`), though the
specification would read them as one device with the outputs of both. Sound, not complete; the reference merges them and gives 2.

Both tests are linear in the input, apart from a search per output (O(log n) comparisons of words) and `allPairs` over each line, O(k²) for k outputs (at most 24² here). On our input
both bundles run in 60–75 ms, the reading included. One limit: the sum over a line's outputs (`outsSum`) and the printer (`outsText`) recurse once per output, so a single line of about
6,000 outputs overflows node's stack (section 7).

## 5. The proof: an induction on the rank

The claim, for a bound k on the rank:

```fable
function Claim(g : List<Device>, t : Tab<Word, Info(g)>, to : Word, k : Nat) -> Type =
  (q : Word, i : Info(g), e : Id<Option<Info(g)>>[find(g, t, q), Some(i)], lt : IsTrue(natLeq(S(toNat(rankOf(g, i))), k)))
    -> HowMany<List<Word>>(Paths(g, to, q), natToInt(toNat(countOf(g, i))))
```

Every entry found for q with a rank below k counts the paths from q. At k = 0 there is no such entry. At k + 1 the entry passed its test (`tabFound` says a hit is an entry of the
tree, which `tabAll` tested), and its outputs have ranks below its own, so below k: the hypothesis covers them. An output without an entry is covered by `missCount` (no line, so the
only path from it is the one that has arrived). The whole theorem:

```fable
erased function claims(g : List<Device>, t : Tab<Word, Info(g)>, to : Word, okT : IsTrue(tableOk(g, t, to)), okL : IsTrue(linesOk(g, t)), k : Nat)
```

**The step** (`countAt`) splits the paths from q into the one that has arrived (if q is `to`) and, for each output o, the paths that take the wire to o first. Each part is counted by
construction, with the lemmas of [`lib/howmany.fab`](../../lib/howmany.fab) that 2025 Day 7 part 2 introduced:

- "arrived": one list or none (`endsCount`, from `singleHowMany` or `noneHowMany`, split on `wordEq(d, to)` as a variable, [2026 Day 7 part 2](../../2026/day07/README.md)'s trick);
- "a step to o": the paths from o with q in front, `mapHowMany` with `Cons(q, ·)`, which is one-to-one (`stepCount`);
- the union over the outputs, new in [`lib/pairs.fab`](../../lib/pairs.fab):

```fable
prop AnyOf<A, K>(F : (K) -> (A) -> Prop, ks : List<K>, x : A) { MkAnyOf(k : K, m : Elem<K>[k, ks], h : F(k)(x)) }
erased function unionHowMany<A, K>(F : (K) -> (A) -> Prop, cnt : (K) -> Int, ks : List<K>, d : Distinct<K>[ks],
    each : (k : K, m : Elem<K>[k, ks]) -> HowMany<A>(F(k), cnt(k)),
    one : (k : K, j : K, x : A, h : F(k)(x), hj : F(j)(x), P : (K) -> Prop, p : P(j)) -> P(k))
    -> HowMany<A>(AnyOfs<A, K>(F, ks), sumOf<K>(cnt, ks)) = switch ks {
```

`AnyOf(F, ks, x)`: x has the property of some key in the list. If the keys are distinct (`d`), each key's part has `cnt(k)` things (`each`), and no thing is in two parts (`one`), then the
union has the sum. It is `addHowMany` applied once per key. The keys' distinctness comes from the test: `distinctOf` turns `allPairs(not ∘ same)` into a `Distinct` for any
equality that is reflexive (`wordRefl`).

**Leibniz's form.** `one` says: if x is in the parts of k and of j, then k and j are the same. The natural statement is `Id<K>[k, j]`. But here x being in a part is a `Step`, a
`prop`, and a `switch` on a `prop` eliminates only into a proposition, while `Id` is a `Type`. So `one` says it as Leibniz did: every property `P` of j is a property of k. That is a
`Prop`, and `unionHowMany` uses it with `P = (z) => Elem<K>[z, rest]`, the one property it needs. The day proves it from the paths (`sameStart`): two paths with the same devices start
at the same device, since `Arrive` and `Hop` both put their device first.

**The other way round: every path is in a part.** A path from q is `Arrive` or a `Hop` along some wire from q. The wire names *some* line of q, which may not be the line in the table.
`wiresOf` uses the line test: that line's outputs are the table's (`wordsSound`), so o is an output the sum went over.

**Arms that can't happen.** A path from o with an empty list of devices doesn't exist, and the checker sees that: in `startArrived` and `stepNotOne` the arm's refinement gives a
hypothesis the type `Path[o, Nil]`, which no constructor makes, and the checker asks for `impossible "…"` (as [2026 Day 8](../../2026/day08/README.md) describes).

From the rank to the answer: `fromCount` starts `claims` at rank + 2, and `answerOk` turns the count into the printed `Int` with `binIntOk`. The proof, sections 2–4 of the file,
checks in about 7.5 s with its imports.

## 6. Pinning the specification

The proofs say the program meets `Path` as written. The pins say `Path` is the puzzle's:

- the printer, on the example's ten lines (`exampleRead`: `render` must give each line back);
- **the puzzle's five paths** (`viaBbbDddGgg`, …, `viaCccFff`), each a derivation of `Path(exampleRack, out)[you, …]` whose wires point at a line of the example and an output on
  it, such as `MkWire(exampleRack, There(Here), Here)` for "the second line, its first output";
- the whole certified answer on a rack of two lines, with the table written out (`smallTab`): `"2"`, and two refusals, a count one too high and a rank that its output doesn't lower:

```fable
const smallTwo : Id<String>[reportOn(smallRack, smallTab(B0(one), one, one, BZ)), "2"] = Refl;
const smallThree : Id<String>[reportOn(smallRack, smallTab(three, one, one, BZ)), refusedTable] = Refl;
const smallFlat : Id<String>[reportOn(smallRack, smallTab(B0(one), BZ, one, BZ)), refusedTable] = Refl;
```

The pins cost about 4 s of `fable check` (12 s in all). A printer that writes `": "` fails `exampleRead`
(``cannot unify Truth with IsTrue(printsAs<Device>(render, exampleRack, exampleLines)) (that is, Absurd, …)``), and a `smallTwo` pinned at `"3"` prints both sides
(`Id<String>["2", "3"]`).

## 7. Try breaking it

Each weakened test is a type error at the lemma that reads it. Without the rank test (`both(true, …)` in `deviceOk`):

```
type error: cannot unify IsTrue(deviceOk(g, t, to, key, MkDevice(n, os), c, r)) with IsTrue(both(wordEq(key, n), both(allPairs<Word>(differ, os), both(allWith<Word>((o : Word) => ranksBelow(g, r, find(g, t, o)), os), sumIs(c, arrives(to, n), outsSum(g, t, to, os))))))
```

The same message for the name test, the distinct outputs and the arrival term. Without the line test (`whenTrue(true, …)` in `certify`):

```
type error: cannot unify IsTrue(true) (that is, Truth, within the printer's evaluation budget) with IsTrue(linesOk(g, t))
```

`found` without its comparison of outputs fails in `wiresOf`, an output without an entry counted as one fails in `missCount`, and a forged answer (`binInt(…) + 1`):

```
type error: cannot unify HowMany<List<Word>>(Paths(g, to, from), binInt(onward(g, to, find(g, t, from), from))) with HowMany<List<Word>>(Paths(g, to, from), binInt(onward(g, to, find(g, t, from), from))+1)
```

Bugs in the plain code are refusals: a rank that is never incremented is refused on the example and the input. The two that our inputs can't see are in section 3.

**A random sweep** ([`reference/sweep.py`](reference/sweep.py)) draws 300 small racks over eight names, with cycles, missing lines, `out` with a line, doubled outputs and repeated or
conflicting lines, and sorts the results: 170 agree with the reference, 86 are refused where the reference fails too (a cycle that `you` reaches, a doubled output), 44 are refused
where the reference answers (a cycle `you` doesn't reach, two different lines of one device: the kinds the certificate is known to refuse), and **0** are wrong.

**Larger inputs** ([`reference/gen.py`](reference/gen.py); repeating the real input only repeats its lines, which the design accepts, and the graph doesn't grow):

| rack | lines | answer | `part1.js` | `part1.opt.js` |
|---|---|---|---|---|
| our input | 613 | 552 | 72 ms | 59 ms |
| chain of 20,000 | 20,001 | 1 | 0.36 s | 0.35 s |
| 2,000 diamonds | 6,001 | 2²⁰⁰⁰ (603 digits) | 0.48 s | 0.46 s |
| random DAG, 20,000 devices, 60,000 wires | 20,001 | 11,944,569 | 0.90 s | 0.87 s |

The chain is as deep as the rack: nothing recurses along a path, at run time or in the reference (its memoized recursion overflowed Python's stack, and now uses a stack of its own).
What does recurse is the walk along *one line*: `gen.py star N` (`you` with N outputs) takes 0.17 s at 2,000 and 0.5 s at 5,000 (`allPairs` is quadratic), and at 6,000 to 8,000 outputs
both bundles stop with `RangeError: Maximum call stack size exceeded`, in `outsSum` or in the printer `outsText`. Neither is a tail call. A loop for the printer would need the
associativity of `strcat`, which the release doesn't prove; we leave it, since the puzzle's lines have at most 24 outputs. The input repeated 3 and 10 times (repeated lines,
which the line test accepts) gives 552 in 0.08 s and 0.12 s.

## 8. What runs

The emitted JavaScript keeps the tests and nothing of the proof: `MkInfo = (line, count, rank)`, `MkAnswer = (n)`, and `certify` calls `tableOk`, `linesOk` and `binInt`. `claims`,
`countAt`, `unionHowMany` and every `HowMany` are gone. One thing to know: `both(a, b)` computes both operands, so `deviceOk` runs every test of an entry even after the name test
fails. On an honest table all of them pass, so it costs nothing.

## 9. Running it

```
fable check 2025/day11/part1.fab                          # about 12 s
fable run 2025/day11/part1.fab 2025/day11/example         # 5
scripts/run.sh 2025 11 1                                  # both bundles on the input, with timings
scripts/build-js.py 2025/day11                            # every case, three ways, into results.md
python3 2025/day11/reference/part1.py 2025/day11/input    # the reference
python3 2025/day11/reference/sweep.py 300 1               # the random sweep
```

What to try: give the small table equal ranks (`smallTab(B0(one), BZ, one, BZ)`, the pin `smallFlat`) and see it refused; or replace `let c = arrives(to, deviceName(d));` in `table`
by `let c = BZ;` and run `cases/out-with-line`: `refused: an entry of the table doesn't fit its outputs`, while the example and the input still print 5 and 552.

## What is *not* proven

- **The specification**: that `Wire` and `Path` are the puzzle's connections and paths, and that "different paths" means different lists of devices. The five paths of the example are
  pinned as derivations; that they are *all* the example's paths is what the theorem gives on the example (5).
- **The printer** `render`, pinned on the example's lines: reading is certified by printing back, so a mistake made in both `guess` and `render` would go through. That two different
  words print differently (each letter is one character of its own) is argued, not proven: the release has no laws of `strcat` to prove it with.
- **Completeness.** The certificate is sound, not complete: nothing proves that the program's honest table passes. It refuses some inputs the specification answers: a cycle that no
  path from `you` touches (`cases/cycle-aside`), two different lines for one device (`cases/two-lines`), and an output listed twice. That a cycle *anywhere* among the lines is refused
  is argued, not proven (ranks would have to fall all the way round): it only says where refusals come from, and no answer depends on it.
- The untrusted parts can only cause refusals: `guess`, `wordCode` (routing), `tabFromItems`, and the algorithm itself.
- The compiler, and the release's checker.
