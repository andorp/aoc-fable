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

# Part 2

**Puzzle.** The same rack. Now count the paths from `svr` (the server rack) to `out` that visit both `dac` and `fft`, in any order. The example
([`cases/example-part2`](cases/example-part2), its own thirteen lines) has eight paths from `svr` to `out`, and **2** of them visit both.

On our input there are 39,211,051,791,783,301 paths from `svr` to `out`, so following them one at a time is out of the question. The Python reference
([`reference/part2.py`](reference/part2.py)) uses the standard trick for "visits a and b" in a graph without cycles: a path meets them in one order, so the count is
paths(svr → a) · paths(a → b) · paths(b → out), plus the same with a and b swapped. Each factor is part 1's memoized count. On our input fft comes first
(7,450 · 11,216,994 · 3,681), and dac → fft has no path: **307608674109300**.

**Plan.**

1. The specification: a path of part 1 (`Path`) that has `dac` among its devices and `fft` too. Two memberships, so "in any order" needs no words.
2. No new certificate. Part 1's certified program counts paths in **four racks**: the input, the input without dac's line, without fft's line, and without both.
3. A theorem says what a rack without some lines counts: the paths of the whole rack that avoid those devices.
4. **Inclusion-exclusion**, proven over `HowMany`, turns the four counts into the answer.

Today's ideas:

- **A transformed input as a specification transformer.** Filtering lines out of the input is plain code, and part 1's certificate checks it as it checks any rack. The theorem
  `keptPaths` says what that rack's paths are in terms of the original one, so a part 1 answer on it is an answer about the original.
- **Subtracting counts** (`splitHowMany`, [`lib/howmany.fab`](../../lib/howmany.fab) M5): of n things with P, m pass a test, so n − m fail it. 2025 Day 7 part 2 could only add.
- **Carry the equation of a computed input**: each rack is filtered once and passed on with `Refl : Id<…>[keep(…), gx]`, as 2025 Day 8 did with values read out of a structure.

## 10. The specification

```fable
prop Through(g : List<Device>, from : Word, to : Word, x : Word, y : Word)[ds : List<Word>] {
  MkThrough<ds : List<Word>>(path : Path(g, to)[from, ds], viaX : Elem<Word>[x, ds], viaY : Elem<Word>[y, ds]) -> Through(g, from, to, x, y)[ds]
}
```

A list of devices is one of the answer's paths if it is a path from `from` to `to` (part 1's `Path`, imported), and both x and y are elements of it (`Elem`,
[`lib/elem.fab`](../../lib/elem.fab)). The answer is part 1's `HowMany` again, over `Throughs(g, from, to, x, y)`:

```fable
data Answer2(g : List<Device>, from : Word, to : Word, x : Word, y : Word) {
  MkAnswer2(n : Int, erased ok : HowMany<List<Word>>(Throughs(g, from, to, x, y), n))
}
```

Everything is stated for any `from`, `to`, x and y. `main` instantiates them with `svr`, `out`, `dac` and `fft`.

## 11. The algorithm: four racks and inclusion-exclusion

**Naive.** Enumerate the paths from `svr` and keep those with both devices: 3.9 · 10¹⁶ paths.

**The textbook ways.** Both run on a graph without cycles in O(devices + connections):

- **The product.** paths(svr → a) · paths(a → b) · paths(b → out), plus the other order. It is fast, but its proof needs a product of counts (a bijection between triples of
  paths and their concatenations) and a proof that a path meets a only once, so that the split is unique. The reference uses it: an oracle that shares nothing with our program.
- **The state.** Add to each device the set of {a, b} still to visit and count f(d, S) by part 1's recurrence. It certifies with part 1's table and four counts per entry, but
  part 1's lemmas would have to be stated again with a set in every claim (we didn't write it). Ours reuses them as they are.

**Ours: inclusion-exclusion.** With P the paths from `svr` to `out`, the paths that visit both are

    P − (P avoiding dac) − (P avoiding fft) + (P avoiding both).

"The paths avoiding x" are the paths of the rack *without x's line*: a path can't leave x if x has no outputs, and it doesn't end there, since x isn't `out`. So each of
the four numbers is part 1's answer on a filtered rack, and part 1's certificate checks it unchanged. On the example: 8 − 4 − (4 − 2) = 2. On our input:

    39,211,051,791,783,301 − 36,160,048,812,675,355 − (35,257,709,320,920,251 − 32,514,315,015,921,605) = 307,608,674,109,300

The cost is four times part 1's: four filters (O(lines)), four runs of Kahn's algorithm, four certificates. On our input that is 0.1 s for both bundles.

**Pitfalls.** The product needs a graph without cycles to be right, and the "state" approach needs the set to shrink at the device itself, not at its outputs: a bug that
updates it from the outputs' names is invisible whenever `svr` is neither of the two. Inclusion-exclusion has neither problem, and its one precondition (x and y are not `to`) is
in the types.

## 12. A rack without some lines

The filtered rack is a `filter` over the input, and "avoids" is a test of a list of devices that only proofs read:

```fable
function isName(x : Word) -> (Word) -> Bool = (w : Word) => wordEq(w, x)
function kept(bad : (Word) -> Bool) -> (Device) -> Bool = (d : Device) => not(bad(deviceName(d)))
function keep(bad : (Word) -> Bool, g : List<Device>) -> List<Device> = filter<Device>(kept(bad), g)
function clear(bad : (Word) -> Bool, ds : List<Word>) -> Bool = switch ds {
```

**The rack theorem.** If `to` isn't bad, the paths of `keep(bad, g)` are exactly the paths of g that pass no bad device. Both directions are an induction on the path:

```fable
erased function fromKept(g : List<Device>, bad : (Word) -> Bool, to : Word, d : Word, ds : List<Word>, h : Path(keep(bad, g), to)[d, ds])
    -> (nb : IsTrue(not(bad(to)))) -> And(Path(g, to)[d, ds], IsTrue(clear(bad, ds))) = switch h {
```

- **One way.** Each hop of a path of the smaller rack leaves from a line the filter kept. That line is a line of g (`filterIn`), and its device passed the test (`filterPasses`).
  The end is `to`, which isn't bad (`nb`).
- **The other way.** `toKept` puts each line back into the filter (`elemFilter`), since the hop's device isn't bad.

Membership in `filter` had no lemmas, so they are new in [`lib/elem.fab`](../../lib/elem.fab). `filter(p, Cons(y, t))` is `p(y) ? Cons(y, filter(p, t)) : filter(p, t)`, and
`p(y)` is a parameter applied to a variable, so each lemma splits it in a helper over a `Bool` variable b, stated with `b ? Cons(y, r) : r`. The caller passes `p(y)`, and the
two types meet by unfolding:

```fable
erased function keptHere<A>(y : A, r : List<A>, b : Bool, h : IsTrue(b)) -> Elem<A>[y, b ? Cons(y, r) : r] {
```

`keptPaths` packs the theorem as a count, with `sameHowMany`: as many paths in the smaller rack as paths of the rack that pass the test `avoids(bad)`. "Doesn't avoid x"
is then "x is an element", both ways (`visitsOf` with `wordSound`, `visitsTo` with `wordRefl`).

**Release notes from writing it.**

- `There(ih(m))`, with `ih` a function parameter, is refused in an ordinary `if` branch too: `` `ih` is applied in an `erased` argument but is not a named definition ``.
  The refusal is about the field of a `prop`'s constructor (CLAUDE.md, Day 12), not about where the `switch` is. `elemStep<A>(x, y, t, ih(m))`, the constructor as a lemma, checks.
- `MkAnd` (the new `And` in [`lib/prop.fab`](../../lib/prop.fab)) refuses `a.only(x, …)` the same way, hence `andOf`.
- `distinctFilter`, switching on the `Distinct` proof, was refused for applying `p` in the arm. It switches on the list instead, and takes the proof apart with `freshOf`/`restOf`.

## 13. Subtracting counts

`HowMany` could add (`addHowMany`, 2025 Day 7 part 2). Inclusion-exclusion subtracts:

```fable
function Kept<A>(P : (A) -> Prop, t : (A) -> Bool) -> (A) -> Prop = (x : A) => And(P(x), IsTrue(t(x)))
erased function splitHowMany<A>(P : (A) -> Prop, t : (A) -> Bool, n : Int, m : Int, a : HowMany<A>(P, n), b : HowMany<A>(Kept<A>(P, t), m))
    -> HowMany<A>(Kept<A>(P, (x : A) => not(t(x))), n - m) =
```

**The proof.**

1. Filter the witness list of P by `not(t)`: that counts the things that fail t (`keptHowMany`), some number k.
2. Add the m that pass: every thing with P passes or fails (`decideBy`), and none both (`notBoth`). So m + k things have P (`addHowMany`).
3. n things have P too, so m + k = n (`oneHowMany`).
4. The release's linear `Int` arithmetic does the rest: `cong((z : Int) => z - m, …)` turns `Id<Int>[m + k, n]` into `Id<Int>[k, n - m]` by conversion alone.

The answer's proof (`bothCount`) is three such steps:

    visits x                   = P − (P, avoids x)                        n0 − n1
    avoids y, visits x         = (P, avoids y) − (P, avoids y, avoids x)  n2 − n3
    visits x, visits y         = (visits x) − (visits x, avoids y)        (n0 − n1) − (n2 − n3)

Each step is a `splitHowMany`, with `keptPaths` for the racks' counts. `keptSwap` reorders the two tests, and `keptSame` reads the fourth rack (a filter of a filter) as two tests.
`sameHowMany` with `visitsOf`/`visitsTo` then turns "fails both avoidance tests" into `Through`.

## 14. The program: one rack at a time

```fable
effect function racks(g : List<Device>, gy : List<Device>, erased ey : Id<List<Device>>[keep(isName(fft), g), gy]) -{IO}-> String =
  onRacks(g, keep(isName(dac), g), gy, keep(isName(dac), gy), Refl, ey, Refl)!
```

Each rack is filtered once and passed on as a parameter, with the erased equation `Refl` saying what it is. The rack without both is a filter of the rack without fft, so that
filter runs once too. `onRacks` then builds part 1's table for one rack, certifies it, and goes on to the next. The pure `combine` turns the four certified answers into the
`Answer2`:

```fable
  MkAnswer2(g, from, to, x, y, a0.n - a1.n - (a2.n - a3.n),
```

**A first version kept all four tables alive.** It passed `table(g, out)!, table(gx, out)!, …` as four arguments to one function, so the four tables with all their counts were
alive until the last certificate had run. On a random rack of 20,000 devices whose counts have 2,333 bits, both bundles took about 50 s (49 s plain, 53 s optimized), at
3.85 GB, at node's default heap limit. The control: with `node --max-old-space-size=8192` the same plain bundle takes 15.6 s at 3.1 GB, so the
extra 34 s were the collector working near the limit. One rack at a time, it is 14.9 s and 21.3 s, at 2.3 and 2.8 GB, with the default heap (why `--opt` is the slower
one here we haven't found out). Part 1 alone on the same rack takes 4.3 s at 0.9 GB: the cost is O(devices × bits)
for the `Bin` counts (2025 Day 7 part 2 measured the same), four times over.

The emitted `combine` is `MkAnswer2(a0.n - a1.n - (a2.n - a3.n))`. `bothCount`, `keptPaths`, `splitHowMany` and the equations are gone, and `filter` is a loop.

## 15. Pins, and try breaking it

The pins: the example's thirteen lines printed back (`exampleRead2`, which also spells `svr`, `dac` and `fft`), the path "svr,aaa,fft,ccc,eee,dac,fff,ggg,out" as a `Through`
derivation with fft third and dac sixth, and "svr,aaa,fft,ccc,ddd,hub,fff,ggg,out" refuted. That path doesn't visit dac:

```fable
erased function viaFftHubNot(h : Visiting(viaFftHub)) -> Absurd = switch h {
```

`visitsTo` turns the claimed membership of dac into `IsTrue(not(clear(isName(dac), viaFftHub)))`, which the checker computes to `IsTrue(false)`. Pinning fft instead is
``coverage error: switch is not exhaustive: missing case trivial``: fft *is* on that path.

Each of these is a type error:

- the sign of the last term (`a0.n - a1.n - a2.n - a3.n`) or a forged `+ 1`:
  ```
  type error: cannot unify HowMany<List<Word>>(Throughs(g, from, to, x, y), a0.n-a1.n-(a2.n-a3.n)) with HowMany<List<Word>>(Throughs(g, from, to, x, y), a0.n-a1.n-a2.n-a3.n)
  ```
- the wrong device filtered out in `racks`:
  ```
  type error: cannot unify Id<List<Device>>[keep(isName(dac), g), keep(isName(dac), g)] with Id<List<Device>>[keep(isName(dac), g), keep(isName(fft), g)]
  ```
- two racks' tables swapped: `cannot unify Tab<Word, Info(gy)> with Tab<Word, Info(gx)>`;
- two certified answers swapped in `onRacks` (`a0, a2, a1, a3`): `cannot unify Answer(gy, svr, out) with Answer(gx, svr, out)`;
- asking for paths through `out` itself, where the rack theorem doesn't hold:
  `cannot unify Truth with IsTrue(not(wordEq(out, out))) (that is, Absurd, …)`;
- a specification with x twice (`viaY : Elem<Word>[x, ds]`): `cannot unify Elem<Word>[y, ds] with Elem<Word>[x, ds]`, in `throughBy`;
- a wrong line in the pinned path, and a double space in the pinned example.

**Cases.**

- Both orders: [`cases/dac-first`](cases/dac-first) (the example and our input have fft first). Its racks count 4, 2, 2 and 1, so the answer is 1.
- A needed device without a line: `fft-without-line`, 0.
- A needed device as the last hop: `dac-last-hop`, 1.
- No `svr`: `no-svr`, 0.
- Only one of the two on every path: `only-dac`, 0.
- Cycles: `cycle-via-dac` and `out-to-fft`, refused.
- A generated rack: `random2-300` (`gen.py random2 300 900 1`).

Every case runs through both parts in [`results.md`](results.md). Part 1's cases have no `svr` and part 2's have no `you`, so each part prints 0 on most of the other's cases.

**A random sweep** ([`reference/sweep2.py`](reference/sweep2.py)): 300 small racks over svr, out, dac, fft and four more names, drawn as in part 1. Two in five are
"planted", a DAG in which each name leads to the next, so that the answer is rarely 0. Seed 1 gives:

- 168 agree with the reference, 68 of them nonzero: 33 with dac first and 35 with fft first;
- 107 are refused where the reference fails too;
- 25 are refused where the reference answers (the kinds part 1 predicts);
- **0** are wrong.

**Larger inputs.**

| rack | lines | answer | `part2.js` | `part2.opt.js` |
|---|---|---|---|---|
| our input | 613 | 307608674109300 | 90 ms | 90 ms |
| our input ×3, ×10 | 1,839, 6,130 | the same | 0.12 s, 0.19 s | 0.11 s, 0.18 s |
| `gen.py random2 20000 25000 2` | 20,001 | 0 | 0.98 s | 0.96 s |
| `gen.py random2 20000 60000 1` | 20,001 | 2,328 bits | 14.9 s | 21.3 s |

The last row is the `Bin` cost above, four times over. The stack limit of part 1 holds here too: a line of about 6,000 outputs overflows node's stack.

## 16. Running it

```
fable check 2025/day11/part2.fab                                   # about 12 s, most of it part 1's pins
fable run 2025/day11/part2.fab 2025/day11/cases/example-part2      # 2
scripts/run.sh 2025 11 2                                           # both bundles on the input
python3 2025/day11/reference/part2.py 2025/day11/input             # the reference
python3 2025/day11/reference/sweep2.py 300 1                       # the random sweep
```

What to try: in `combine`, write `a0.n - a1.n - a2.n + a3.n`, the same number. The checker normalizes linear `Int` sums, so it accepts it. Then write `a0.n - a1.n - a2.n - a3.n`
and read the error. Or pin `viaFftHubNot` on fft instead of dac.

## What is *not* proven (part 2)

- **The specification**: that `Through`, a path of part 1 with both devices among its elements, is "a path that visits both". One of the example's two paths is pinned as a
  derivation and one of its other paths as a refutation. That the example has exactly two is what the theorem gives on it.
- **Part 1's trusted base**, all of it: the printer, and that `Path` is the puzzle's path.
- **Completeness**, as in part 1. The four racks are refused where the input is, and a rack without some lines has no cycle the input doesn't have. That the filtered racks pass
  whenever the input does is argued, not proven: it only says where refusals come from.
- The untrusted parts can only cause refusals: Kahn's algorithm, run four times. The filters are plain code too, but the equations `Refl` tie each one to `keep`, and the rack
  theorem is about `keep`.
- The compiler, and the release's checker.
