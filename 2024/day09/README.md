# 2024 Day 9: Disk Fragmenter. The puzzle's process as a relation with one end, and two pointers proven to run it

**Puzzle.** A disk map is a line of digits that alternate between the length of a file and the length of a gap: `12345` is a file of one
block, two free blocks, a file of three, four free, a file of five. Files are numbered in order from 0, so the disk is `0..111....22222`. The
amphipod moves file blocks one at a time, the last file block to the leftmost free block, until no free block comes before a file block. The
answer is the checksum of the result: the sum of position × file ID over the file blocks. In the example the answer is **1928**.

Our input is one line of 19,999 digits: 10,000 files and 9,999 gaps, 95,177 blocks, 50,046 of them file blocks. Compacting it takes 23,724
moves. The Python reference ([`reference/part1.py`](reference/part1.py)) answers **6385338159127**, with two pointers and with the literal process
(`--literal`, every move searched anew).

**Plan.**

1. State the puzzle's process as it is written: one move is a relation between two disks, `Move(d, e)`, and the process from d is a chain
   of moves to a disk with no gap (`Ends`, a new generic module [`lib/run.fab`](../../lib/run.fab)).
2. Prove that the process has *one* end: a move is forced, and no move leaves a compact disk. Then a number that is the checksum of some
   end is the checksum of every end, and so the puzzle's answer.
3. Compute the end with the usual two pointers, and prove, round by round, that the loop *is* the process: its invariant names the moves
   made so far.

Today's ideas:

- **A process as a relation, and "the result" as a theorem.** "Move blocks until no gaps remain" describes a run; to speak of *the* result, the
  run's end must be unique. That is not a property of the program but of the specification, and the proof (`onlyEnd`) is what makes the
  `Move` relation say "the *leftmost* free block": a relation that allowed any free block would still contain every move our program makes,
  and this proof is where it is refused.
- **No certificate at all.** The program has no run-time test and no refusal but the reading's. A loop invariant with the moves so far in an
  erased field (`SoFar`) is carried by every round, and the end of the loop hands over a proven end of the process.
- **Cutting a list in one place.** "Only file blocks before it" makes the cut at the leftmost free block unique; "only free space after it"
  makes the cut at the last file block unique (`firstCut`, `lastCut`, new in [`lib/cut.fab`](../../lib/cut.fab)).

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §19 (indexed families), §23 (erasure). Checked with the released fable 0.48.1.

## 1. The disk map and its blocks

The map is a list of digits (`Digit` from [`lib/decimal.fab`](../../lib/decimal.fab)), and a block holds a file's ID or nothing:

```fable
const DiskMap : Type = List<Digit>;
const Block : Type = Option<Int>;
const Disk : Type = List<Block>;
```

`layout` expands the digits, a file's run and then a gap's. The `file` flag says which kind of length the next digit is, and the ID goes up
after every file, also after a file of length zero:

```fable
function layout(id : Int, file : Bool, ds : DiskMap) -> Disk = switch ds {
  Nil => Nil;
  Cons(d, rest) => file ? appendList<Block>(replicate(digitNat(d), Some<Int>(id)), layout(id + 1, false, rest))
                        : appendList<Block>(replicate(digitNat(d), None<Int>), layout(id, true, rest));
}
function disk(ds : DiskMap) -> Disk = layout(0, true, ds)
```

(Why `appendList<Block>` and `Some<Int>`, when the types are known? Section 6 has the reason: an implicit left to inference in a hypothesis
stays unsolved.)

Neither our input nor the example has a file of length zero (there are 1,009 gaps of length zero), so "a zero-length file still takes an ID"
is a reading that only a pin and a case hold (sections 9 and 11).

## 2. The specification: one move, and where it ends

The puzzle's sentence is "move file blocks one at a time from the end of the disk to the leftmost free space block". Written as a relation, a
move cuts the disk in five: a front a, the free block, a middle m, the file block x, a back z. "Leftmost" is that a holds only file blocks;
"from the end" is that z holds only free space. After the move x stands where the free block stood, and free space where x stood:

```fable
function unmoved(a : Disk, m : Disk, x : Int, z : Disk) -> Disk = appendList<Block>(a, Cons<Block>(None<Int>, appendList<Block>(m, Cons<Block>(Some<Int>(x), z))))
function moved(a : Disk, m : Disk, x : Int, z : Disk) -> Disk = appendList<Block>(a, Cons<Block>(Some<Int>(x), appendList<Block>(m, Cons<Block>(None<Int>, z))))
```

```fable
data Move(d : Disk, e : Disk) {
  MkMove(a : Disk, m : Disk, x : Int, z : Disk,
         files : IsTrue(allWith<Block>(isFile, a)), free : IsTrue(allWith<Block>(isFree, z)),
         from : Id<Disk>[d, unmoved(a, m, x, z)],
         to : Id<Disk>[e, moved(a, m, x, z)])
}
```

A value of `Move(d, e)` is a *witness*: the cut, and the proofs that it is the right cut. Nothing here searches for anything. "Until there
are no gaps remaining between file blocks" is a test of a disk: after the first free block, only free space.

```fable
function compact(d : Disk) -> Bool = switch d {
  Nil => true;
  Cons(b, rest) => switch b { None => allWith<Block>(isFree, rest); Some(x) => compact(rest); };
}
```

The process is a chain of steps that stops at a disk passing a test. That shape is general, so it is a family in
[`lib/run.fab`](../../lib/run.fab), over any step relation (a `Type`, so that a step can carry data such as the cut) and any `Bool` test:

```fable
data Ends<A>(step : (A, A) -> Type, done : (A) -> Bool)[a : A, e : A] {
    Stop<a : A>(fin : IsTrue(done(a))) -> Ends<A>(step, done)[a, a]
  | Go<a : A, b : A, e : A>(first : step(a, b), rest : Ends<A>(step, done)[b, e]) -> Ends<A>(step, done)[a, e]
}
```

`Ends<Disk>(Move, compact)[d, e]` reads "the process from d ends at e". (2024 Day 6's `Path` in [`lib/reach.fab`](../../lib/reach.fab) is
the same idea for steps that are propositions; a `Move` holds data the proofs take apart, so it is a `data`, and `Ends` takes steps in `Type`.)
The checksum is the sentence: position times ID, free space skipped, the leftmost block at position 0:

```fable
function worth(p : Int, b : Block) -> Int = switch b { None => 0; Some(x) => p * x; }
function checksumFrom(p : Int, d : Disk) -> Int = switch d { Nil => 0; Cons(b, rest) => worth(p, b) + checksumFrom(p + 1, rest); }
function checksum(d : Disk) -> Int = checksumFrom(0, d)
```

The answer is a number with an end of the process and the proof that the number is the end's checksum. All three are erased: in the
JavaScript it is `MkCompacted(n)`.

```fable
data Compacted(d : Disk) {
  MkCompacted(n : Int, erased e : Disk, erased ends : Ends<Disk>(Move, compact)[d, e], erased ok : Id<Int>[n, checksum(e)])
}
```

## 3. One end

`Compacted(d)` says that the number is the checksum of *an* end. The puzzle asks for *the* resulting checksum, which assumes that the
process can end in one place only. Here that is a theorem, in two halves that [`lib/run.fab`](../../lib/run.fab) states for any process:

```fable
function Forced<A>(step : (A, A) -> Type) -> Type = (a : A, b : A, c : A, s : step(a, b), t : step(a, c)) -> Id<A>[b, c]
function Stuck<A>(step : (A, A) -> Type, done : (A) -> Bool) -> Prop = (a : A, b : A, h : IsTrue(done(a)), s : step(a, b)) -> Absurd
```

`endsOne` then proves that two runs from one start end at the same place: by induction on the first run, where both stop (a run that stops
can't also step, by `Stuck`), or both step to the same place (by `Forced`) and the induction goes on from there.

**A move is forced.** Two moves from one disk give two cuts of it. The front of each holds only file blocks and is followed by a free block,
so the fronts are equal: [`lib/cut.fab`](../../lib/cut.fab)'s `firstCut`, which says that a list cut as a ++ [c] ++ r and as b ++ [d] ++ s,
with every element of a and b passing a test that c and d fail, has a = b. (If a were shorter, b's element at a's cut would be c, which fails
the test that all of b passes.) Cancelling the front (`appendCancel`) and the free block (`consTail`), the same argument from the other end,
`lastCut` over "only free space after it", makes the middles equal, and then the file blocks and the backs. So the two moves give the same disk:

```fable
erased function moveOne(d : Disk, e1 : Disk, e2 : Disk, s : Move(d, e1), t : Move(d, e2)) -> Id<Disk>[e1, e2] = switch s {
  MkMove(a1, m1, x1, z1, f1, r1, from1, to1) => switch t {
    MkMove(a2, m2, x2, z2, f2, r2, from2, to2) =>
      trans(to1, trans(sameMove(a1, m1, x1, z1, a2, m2, x2, z2, f1, f2, r1, r2, trans(sym(from1), from2)), sym(to2)));
  };
}
```

`sameMove` is a chain of four small lemmas (`sameFront`, `sameBack`, `sameMiddle`, `sameLast`), each rewriting one equation it has learnt
with `switch e { Refl => … }`. The rewrite needs a variable on one side, so each fact is passed to the next lemma, whose parameter it becomes.

**No move leaves a compact disk.** A disk with a free block before a file block isn't compact, by induction on the front (`notCompact`), so a
compact disk has no move:

```fable
erased function compactStuck(d : Disk, e : Disk, h : IsTrue(compact(d)), s : Move(d, e)) -> Absurd = switch s {
  MkMove(a, m, x, z, f, r, from, to) => notCompact(a, m, x, z, f)(transport<Disk>((w : Disk) => IsTrue(compact(w)), from)(h));
}
```

(`transport`, not `transportT`: the motive `IsTrue(compact(w))` is a `Prop`, and the release has no cumulativity between `Prop` and `Type`.)
And so the answer is the checksum of *every* end:

```fable
erased function onlyEnd(d : Disk, c : Compacted(d), e : Disk, en : Ends<Disk>(Move, compact)[d, e]) -> Id<Int>[c.n, checksum(e)] = switch c {
  MkCompacted(n, e0, ends, ok) => trans(ok, cong((w : Disk) => checksum(w), endsOne<Disk>(Move, compact, moveOne, compactStuck, d, e0, e, ends, en)));
}
```

This theorem is also what holds the specification to the puzzle's wording. With `files` weakened in `Move` (any free block), or `free`
(any file block), every move the program makes is still a move. We checked it for "any free block": with the uniqueness proof taken out,
one line of `theMove` changed (it proves the stronger "only file blocks", where the weaker field wants a proof that every block passes
`(b) => true`), and nothing else, the file checks and prints 1928 on the example. With the uniqueness proof in, `moveOne` is refused
(section 10).

## 4. The algorithm: two pointers

The literal process searches the disk for both ends of every move: up to B steps per move for B blocks, and 23,724 moves over 95,177
blocks is about 2 · 10⁹ steps. The reference's `--literal` takes 0.33 s on the first 2,000 digits (9,475 blocks) and 1.23 s on the first
4,000: quadratic, and 30 s on the whole input (measured).

The standard fix: the leftmost free block only ever moves right, and the last file block only ever moves left. So keep a pointer at each, and
walk them towards each other, O(B) in all:

- a file block on the left: it stays, add position × ID, move the left pointer on;
- free space on the right: it stays, move the right pointer back;
- free space on the left and a file block on the right: that is the puzzle's move. Add position × the right block's ID, move both.

The pointers meet when the middle between them is empty. In FableScript both pointers are lists, so the loop is pure: `l` is the disk from
the left, `r` the disk reversed, and `k` counts the untouched blocks between them. A "pointer moves" is "take the tail".

```fable
function run(erased d : Disk, i : Int, k : Nat, l : Disk, r : Disk, acc : Int, erased inv : Inv(d, i, k, l, r, acc)) -> Compacted(d) = switch k {
  Z => MkCompacted(acc, finalOf(d, i, l, r, acc, inv), endsOf(d, i, l, r, acc, inv), okOf(d, i, l, r, acc, inv));
  S(k1) => switch l {
    Nil => MkCompacted(0, Nil<Block>, never(noLeft(d, i, k1, r, acc, inv)), never(noLeft(d, i, k1, r, acc, inv)));
    Cons(lb, l1) => switch r {
      Nil => MkCompacted(0, Nil<Block>, never(noRight(d, i, k1, l, acc, inv)), never(noRight(d, i, k1, l, acc, inv)));
      Cons(rb, r1) => switch lb {
        Some(x) => run(d, i + 1, k1, l1, r, acc + i * x, invLeft(d, i, k1, x, l1, r, acc, inv));
        None => switch rb {
          None => run(d, i, k1, l, r1, acc, invRight(d, i, k1, l, r1, acc, inv));
          Some(y) => switch k1 {
            Z => MkCompacted(0, Nil<Block>, never(noSingle(d, i, l1, y, r1, acc, inv)), never(noSingle(d, i, l1, y, r1, acc, inv)));
            S(k2) => run(d, i + 1, k2, l1, r1, acc + i * y, invMove(d, i, k2, l1, y, r1, acc, inv));
          };
        };
      };
    };
  };
}
```

The JavaScript is a `while (true)` over `(i, k, l, r, acc)`: `d` and `inv` are gone, and so is every lemma. The three arms that return
`MkCompacted(0n)` can't run. Their cases contradict the invariant (`l` is empty but the middle isn't; a middle of one block seen as free from
the left and as a file from the right), but the contradiction is erased, and an erased proof can't end an arm that runs (2025 Day 3 part 2's
gotcha). So the arm returns any number, and its erased fields are proven from the contradiction by `never`, ex falso:

```fable
erased function never<T>(no : Absurd) -> T = switch no { }
```

`run` recurses on `k`, so it is structural: the checker knows it ends, and so the process is proven to end. A `while` loop would not be.

## 5. The invariant

Picture the disk that the moves so far have made. Its first i blocks are done: only file blocks, each left in place or moved there. Then
come the k blocks between the pointers, which no move has touched, and then free space, the gaps the right pointer has passed and the places
the moved blocks left. `l` starts with the middle, `r` with the middle reversed, and `acc` is the checksum of the done blocks. As erased fields:

```fable
data Inv(d : Disk, i : Int, k : Nat, l : Disk, r : Disk, acc : Int) {
  MkInv(aRev : Disk, m : Disk, z : Disk, restL : Disk, restR : Disk,
        files : IsTrue(allWith<Block>(isFile, aRev)), free : IsTrue(allWith<Block>(isFree, z)),
        done : SoFar<Disk>(Move, d)[reverseOnto<Block>(aRev, appendList<Block>(m, z))],
        el : Id<Disk>[l, appendList<Block>(m, restL)], er : Id<Disk>[r, reverseOnto<Block>(m, restR)], ek : Id<Nat>[lengthNat<Block>(m), k],
        ei : Id<Int>[i, natToInt(lengthNat<Block>(aRev))], eacc : Id<Int>[acc, checksumFrom(0, reverse<Block>(aRev))])
}
```

The done blocks are kept newest first (`aRev`), so that one more is a `Cons`, and the disk is `reverseOnto(aRev, m ++ z)`: putting a done
block in front is one step of `reverseOnto` by computation. `restL` and `restR` are what `l` and `r` hold past the middle (stale blocks that
the other pointer has dealt with; the loop never reads them). `SoFar` is the other half of [`lib/run.fab`](../../lib/run.fab), the moves made
so far, from d, growing at the end:

```fable
data SoFar<A>(step : (A, A) -> Type, from : A)[b : A] {
    Begun -> SoFar<A>(step, from)[from]
  | Took<b : A, c : A>(before : SoFar<A>(step, from)[b], last : step(b, c)) -> SoFar<A>(step, from)[c]
}
```

and `soFarEnds` joins moves so far with an end from where they reached into an end from d.

## 6. The rounds

Each round is a lemma from the invariant before to the invariant after, written as `invLeft`, `invRight` and `invMove` with a helper or two
each (the rewriting needs variables, as in section 3).

**Round 1, a file block on the left.** Splitting the middle (`switch m`) and rewriting with `el` shows that x is the middle's first block. It
joins the done blocks; the disk is the same, so `done` carries over unchanged, and `oneMore` shows that the checksum grew by i · x, from the
general fact that done blocks in front add their own checksum (`csRevOnto`). The middle's length drops by one: `predEq`.

**Round 2, free space on the right.** The middle's last block is free: [`lib/cut.fab`](../../lib/cut.fab)'s `snocOf` splits a list of length
k + 1 into a front and its last element, and `revOntoApp` shows that `r` starts with that element. It joins `z`, by `appendAssoc`; again the
disk is the same.

**Round 3, free space on the left, a file block y on the right.** Now both ends of the middle are known: free, then t, then y. The done
blocks are all file blocks, and `z` is free space, so this is exactly the puzzle's move, with the done blocks as the front:

```fable
erased function theMove(aRev : Disk, front : Disk, y : Int, z : Disk, files : IsTrue(allWith<Block>(isFile, aRev)), free : IsTrue(allWith<Block>(isFree, z)))
```

`Took(done, theMove(…))` records it. y joins the done blocks (checksum + i · y), and the free block joins `z`. Nothing about pointers or
positions appears in the proof: "the leftmost free block" is "everything before it is done, and done blocks are files".

**The start**: nothing done, the whole disk is the middle, `Begun`. **The end**: the middle is empty, so the disk is the done blocks and then
free space. That disk is compact (`compactRevOnto`, `freeCompact`) and its checksum is `acc`, since free space adds nothing (`freeZero`). That
gives the three erased fields of the answer.

**What the checker needed.** Two things cost time here, and one is worth knowing before writing such lemmas:

- **Write every implicit in a hypothesis that a `switch … Refl` refines.** With `el : Id<Disk>[Cons(Some(x), l1), appendList(m, restL)]`,
  `switch el { Refl => … }` was refused: ``cannot refine index `appendList<?A<x, l1, …>>(t, restL)` against `l1` of constructor Refl — no
  without-K unification rule decides this equation. Match at a generic index instead …``. The `?A` is `appendList`'s element type, which the
  `Id<Disk>` fixes, but it is still a metavariable when the `switch` runs. With `appendList<Block>` the same error came back for `Some(y)`
  (`Some<?A<…>>(y)`). With every implicit written, constructors included, it checks. Hence the `<Block>` and `<Int>` throughout.
- In the half-annotated state, `cong((n : Nat) => predN(n), ek)` as an argument of `MkInv` made the compiler itself overflow:
  ``budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too deeply
  nested)``. The same proof behind a lemma (`predEq`, from [`lib/natprops.fab`](../../lib/natprops.fab)) checked. With the annotations, the
  inline `cong` checks too.

## 7. The program

`run` needs `r`, the disk reversed. `layoutRev` builds it straight from the map, in one loop, and `layoutRevIs` proves it is
`reverseOnto(disk(ds), acc)`:

```fable
erased function layoutRevIs(id : Int, file : Bool, ds : DiskMap, acc : Disk) -> Id<Disk>[layoutRev(id, file, ds, acc), reverseOnto<Block>(layout(id, file, ds), acc)] = switch ds {
```

The induction needs one lemma, `revOntoApp` (`reverseOnto(xs ++ ys, acc)` is `reverseOnto(ys, reverseOnto(xs, acc))`). An equation between two
different recursive functions is often a budget error in the release (2024 Day 2), but this one checks: the two sides differ at the top
once unfolded (a call against `reverseOnto`, 2024 Day 3's observation). We first wrote `layoutRev` because we expected the forward `layout`
to overflow node's stack. It doesn't: the compiler turns `appendList(xs, layout(…))` into a loop. Building the disk forward and reversing it
costs 0.78 s and 376 MB on the input × 10, `layoutRev` 0.62 s and 300 MB. `l` is `reverseOnto(r, Nil)`, and the invariant at the start
follows from `reverseReverse`.

## 8. Reading

The map is read by printing back ([`lib/reading.fab`](../../lib/reading.fab), 2026 Day 11), one character per digit: the text is the line's
characters, and each digit must print as the character at its place. The guess reads a non-digit as 0, which prints as `0`, so a letter, a
sign or a space is a refusal with no code of its own:

```fable
function showDigit(d : Digit) -> String = showInt(digitInt(d))
function guessDigit(c : String) -> Digit = switch digitOf(c) { None => D0; Some(d) => d; }
```

Printing the whole line back as one string (`digitsText`) would recurse once per digit and overflow node's stack at about 10,000 digits
(2025 Day 3); the input has 20,000. Per character, `printsAs` is a loop. The answer ties the number to the line:

```fable
data Answer(line : String) {
  MkAnswer(read : Read<Digit>(showDigit, charsOf(line)), done : Compacted(disk(read.items)))
}
```

`lineOf` asks for exactly one line ("it is a single, very long line"): an empty file and two lines are refused.

## 9. Pins

The proofs show that the program computes the specification as written. The pins show that the specification is the puzzle's. They use two
helpers that the program doesn't: `drawing`, a disk drawn as in the puzzle, and `blocksOf`, the other way (one-digit IDs only). The moves
and traces are parameterless `erased function`s, not `const`s: as `const`s, built by constructors, `--opt` kept them, and the bundle built
all seventeen moves at startup (2025 Day 2's gotcha).

- the disks of `12345`, of the example and of `90909` drawn as in the puzzle (`smallDisk`, `exampleDisk`, `ninesDisk`);
- `12021` is `0....2` (`emptyFile`): the file of length zero takes ID 1;
- **both traces, move by move**: each line of the puzzle's two traces is a `Move` from the line above, with the cut written out, and the
  chain ends at the last line (`smallTrace`, `exampleTrace`). For the first move of 12345:

```fable
erased function move1() -> Move(blocksOf("0..111....22222"), blocksOf("02.111....2222.")) =
  MkMove(blocksOf("0"), blocksOf(".111....2222"), 2, blocksOf(""), trivial, trivial, Refl, Refl)
```

- the example's last line is compact and its checksum is 1928 (`exampleEnd`, `exampleSum`), and 12345's is 60;
- with `onlyEnd`, every answer the program (or any program) could give for these maps: `exampleAnswer` takes any
  `Compacted(disk(mapText("2333133121414131402")))` and proves its number is 1928;

```fable
erased function exampleAnswer(c : Compacted(disk(mapText("2333133121414131402")))) -> Id<Int>[c.n, 1928] =
```

- the reading refuses `12a45`, `-1` and `1 2`.

The twelve moves of the example were generated by a script from the literal process and checked against the puzzle's text line by line.
All pins together cost about 3 s of `fable check`. A pin that runs the program on the example (`compactMap(…).n` is 1928) cost 10 s more and
says nothing `exampleAnswer` doesn't, so it isn't in the file.

## 10. Try breaking it

Each variant is the real file with one change (in a scratch folder with a link to `lib/`):

| change | what happens |
|---|---|
| `Move` allows any free block (`files` over `(b) => true`) | `cannot unify IsTrue(allWith<Block>((b : Block) => true, a1)) with IsTrue(allWith<Block>(isFile, a1))`, at `moveOne`: one end can't be proven |
| `Move` allows any file block (`free` over `(b) => true`) | the same at `moveOne`, for `z1` |
| round 1 adds `(i + 1) * x` | `cannot unify Inv(d, i+1, k1, l1, Cons<Block>(rb, r1), acc+i*x) with Inv(d, i+1, k1, l1, Cons<Block>(rb, r1), acc+(i+1)*x)` |
| round 3 doesn't advance i | `cannot unify Inv(d, i+1, k2, l1, r1, acc+i*y) with Inv(d, i, k2, l1, r1, acc+i*y)` |
| round 2 drops the left block instead of the right | `cannot unify Inv(d, i, k1, Cons<Block>(lb, l1), r1, acc) with Inv(d, i, k1, l1, r1, acc)` |
| `compact` always true | `cannot unify IsTrue(compact(unmoved(Nil<Block>, m, x, z))) with IsTrue(allWith<Block>(isFree, …))`, at `notCompact` |
| the checksum counts from position 1 | the pin `smallSum`: ``(that is, Id<Int>[73, 60], …)``; without the pins, `okOf` is ``budget error: definitions force too deeply (force budget 103)`` |
| a file of length zero takes no ID (`layout` and `layoutRev` alike) | only the pin `emptyFile`: ``(that is, Id<String>["0....1", "0....2"], …)``; without the pins it checks |

The first two are the point of section 3: a specification that allows other moves still contains the program's, and the uniqueness proof
is where it fails (`fable check` stops at the first error; the control in section 3 shows that the rest needs one line). The checksum variant fails without the pins too, but as a budget error, not a mismatch: `checksumFrom(1, …)` against `checksumFrom(0, …)`
is the release's trouble with one recursive function at two first arguments (2024 Day 3 part 2). The last is a mistake made jointly in the
specification and the program, which no proof can see, and which neither our input nor the example exercises (they have no file of length
zero): the pin and `cases/zero-length-file` catch it.

## 11. Running it

```
fable run 2024/day09/part1.fab 2024/day09/example   # 1928
fable run 2024/day09/part1.fab 2024/day09/input     # 6385338159127
scripts/run.sh 2024 9 1                              # both bundles, with timings
python3 2024/day09/reference/part1.py 2024/day09/input [--literal]
python3 2024/day09/reference/sweep.py                # 300 random maps against both bundles
```

`fable check` takes about 15 s: 8 s are the imports ([`lib/pairs.fab`](../../lib/pairs.fab) alone, through `lib/cut.fab`), 3 s the pins.
Both bundles take 0.1 s on the input. The line repeated:

| input | blocks | answer | `js/part1.js` | `js/part1.opt.js` |
|---|---|---|---|---|
| ours | 95,177 | 6385338159127 | 0.09 s | 0.09 s, 82 MB |
| the line × 3 | 285,531 | 160811127785518 | 0.22 s | 0.22 s, 158 MB |
| the line × 10 | 951,770 | 5661333302331002 | 0.60 s | 0.60 s, 300 MB |

The run is linear; the memory is the two lists of blocks, one cell each. A `Block` is an `Option<Int>` per block, where an array of run
lengths would be smaller; at this size it doesn't matter.

The cases in [`cases/`](cases/) are a file of length zero (`12021`), an even number of digits (the map ends with a gap), one digit, a map with
no gap (`90909`), a map of zeros (an empty disk, checksum 0), gaps only at the end, Windows line ends, no final newline, an empty file, two
lines, a letter and a leading space (refused). [`results.md`](results.md) has them under `fable run` and both bundles, all alike. The sweep
draws 300 maps of up to 40 digits, from mixes that make zeros, long files and long gaps common, and compares both bundles with the literal
process: 600 runs, no refusal, no difference.

## What is *not* proven

- **The specification**: `layout`, `Move`, `compact` and `checksum` say what the puzzle says. They are short, and pinned on the puzzle's
  pictures and both of its traces, move by move. That a file of length zero takes an ID is our reading, held by a pin and a case only.
- **The reading**: getting to the line (`exactLines`, the file), and that no other digits print as the same line (`showDigit` gives ten
  different one-character strings, which nothing proves).
- **The compiler** and node.

Termination, the uniqueness of the result and the agreement of the two pointers with the process are proven.

# Part 2

**Puzzle.** Now whole files move, each once, in decreasing ID order: a file goes to the leftmost span of free blocks to its left that is
long enough for it, and stays if there is none. The checksum is the same. In the example the answer is **2858**:

```
00...111...2...333.44.5555.6666.777.888899
0099.111...2...333.44.5555.6666.777.8888..
0099.1117772...333.44.5555.6666.....8888..
0099.111777244.333....5555.6666.....8888..
00992111777.44.333....5555.6666.....8888..
```

On our input 10,000 files are attempted and 4,911 of them move. The reference ([`reference/part2.py`](reference/part2.py)) answers
**6415163624282**, with ten heaps of gaps by length and with the literal process (`--literal`, 162 s on the input).

**Plan.** The same three steps as part 1, with a new kind of step and a new algorithm:

1. One *attempt* is a relation `Attempt(p, q)` between two states, a disk with the ID of the file to attempt next, and the process is lib/run.fab's
   `Ends` over it, from the map's disk and its highest ID to the first state with an ID below 0.
2. The attempts have one end (`onlyEnd`), so a number that is the checksum of some end is the answer.
3. The program keeps the cells of the disk, a gap and a file each, in a search tree that knows the largest gap below each node, finds the
   leftmost gap that fits in O(log n), and is proven attempt by attempt to be the process.

Today's ideas:

- **A specification with two kinds of step, and its words held by uniqueness.** "Leftmost", "to the left of the file" and "whole files" are
  fields of `Moves` and `Stays`, and the theorem that one attempt goes on from each state is what refuses a weaker reading of any of them.
- **A search tree indexed by the list it holds** (`MaxTree<A>(size)[xs]`, new in [`lib/maxtree.fab`](../../lib/maxtree.fab)): a search, a pop and
  a build say in their types what they do to the list, so the proofs about the disk never look inside the tree.
- **A size capped at the largest query.** Files have at most nine blocks, so the tree needs to know a gap's size only up to nine; that
  keeps its unary comparisons short whatever the gaps are. The cap is sound because of an invariant, "every file has at most nine
  blocks", that the program carries along.

Hitchhiker sections as in part 1, and §19 for the implicit data parameters of `MTwo<ys, zs>`. Checked with the released fable 0.48.1.

## P1. The specification: one attempt

The state is a disk and the file to attempt, `At(d, j)`; the process starts at the map's disk and its last ID (`start`), and stops below 0
(`finished`). An attempt at file j of s blocks either moves it or leaves it:

```fable
data Attempt(p : St, q : St) {
    Moves(j : Int, s : Nat, a : Disk, b : Disk, c : Disk, live : IsTrue(0 <= j),
          onlyA : IsTrue(absent(j, a)), onlyB : IsTrue(absent(j, b)), onlyC : IsTrue(absent(j, c)),
          first : IsTrue(noSpan(s, a, appendList<Block>(space(s), appendList<Block>(b, appendList<Block>(file(j, s), c))))),
          from : Id<St>[p, At(before(a, s, b, j, c), j)],
          to : Id<St>[q, At(after(a, s, b, j, c), j - 1)])
  | Stays(j : Int, s : Nat, x : Disk, y : Disk, live : IsTrue(0 <= j),
          onlyX : IsTrue(absent(j, x)), onlyY : IsTrue(absent(j, y)),
          none : IsTrue(noSpan(s, x, appendList<Block>(file(j, s), y))),
          from : Id<St>[p, At(appendList<Block>(x, appendList<Block>(file(j, s), y)), j)],
          to : Id<St>[q, At(appendList<Block>(x, appendList<Block>(file(j, s), y)), j - 1)])
}
```

`before(a, s, b, j, c)` is `a ++ [s free] ++ b ++ [s blocks of j] ++ c` and `after` swaps the two pieces. Each sentence of the puzzle is a field:

- "whole files": the file is *all* the blocks with ID j, as `absent(j, …)` on every other piece (part 1 needed nothing like it, a block
  being a block);
- "the leftmost span ... that could fit the file": no span of s free blocks starts in a (`noSpan`; the blocks after a are passed along, since
  a span may start in a and end after it);
- "to the left of a file": the span comes before the file in the cut, so `before` can't be written for a span to its right;
- "the file does not move": `Stays`, with no span of s free blocks starting anywhere before the file.

A file of length zero has no blocks, so it `Stays` with x empty: there `noSpan(0, …)` holds only for nothing in front, since every place has
zero free blocks in a row. Its free blocks on both sides are then one span, which the pins `emptyMoves` and `emptyTrace` show on `12021`.

```fable
function noSpan(s : Nat, xs : Disk, after : Disk) -> Bool = switch xs {
  Nil => true;
  Cons(b, rest) => freeRun(s, Cons<Block>(b, appendList<Block>(rest, after))) ? false : noSpan(s, rest, after);
}
```

## P2. One end

As in part 1, lib/run.fab's `endsOne` needs two facts: one attempt goes on from each state (`oneAttempt`), and none from a finished one
(`attemptStuck`). The first is the work. Two attempts from the same state are at the same j, so it remains to show that their pieces agree:

- **the size**: a cut with j's blocks only in the middle has as many blocks there as j has in all (`countIs`, by a `count` of j's blocks);
- **the span**: two cuts at a span of s free blocks with no span before either are one cut (`firstSpan`, by induction on both fronts);
- **a move against a stay**: the file is the same (`firstCut`), and the move's span lies before it, which the stay's `none` denies;
  unless the size is zero, and then the move changes nothing (`moveStay`, `oneMoveStay`).

Without the uniqueness, `Attempt` would still contain every step our program takes, and a weaker field would go unnoticed: section P7 weakens
`first`, `none` and `onlyB` to `IsTrue(true)` in turn, and each time `oneAttempt` is where the file stops checking. The control: with
`first` weakened, `trivial` passed at the two places that build a `Moves`, and the uniqueness and the pins deleted, the rest checks and the
program prints 2858.

## P3. The algorithm: the leftmost gap that fits

The literal process scans the blocks left of each file for a span: 10,000 files over up to 95,177 blocks each, some 10⁹ steps (the
reference's `--literal` takes 162 s in Python). The standard improvements:

- **Work with spans, not blocks.** A gap only ever shrinks from its left end, and the space a file leaves is right of every file still to
  attempt, so it is never used again: the gaps left of the file are the map's gaps, each with some files moved into its left end.
- **Find the leftmost gap of at least s free blocks in O(log n).** The reference keeps a heap of gaps per remaining length (lengths of nine or
  more together, since no file is longer) and takes the smallest start among the heaps s..9. We use a segment tree over the gaps in their
  order, each node with the largest gap below it: the search goes down the leftmost subtree whose largest gap fits. The tree suits a proof
  better: its leaves are the gaps in their order, so a hit is a cut of that list, which is what `Moves` asks for.

Both are O(n log n) for n digits. The checksum is part 1's, computed in one pass at the end.

## P4. The disk as cells

Left of the file the process attempts next, the disk is a list of **cells**, each a gap and then a file that hasn't been attempted; a gap holds
the files moved into it (packed at its left, latest first) and then `rem` free blocks:

```fable
data Placed { MkPlaced(id : Int, lenM1 : Nat) }
data Gap { MkGap(moved : List<Placed>, rem : Nat) }
data Cell { MkCell(gap : Gap, id : Int, lenM1 : Nat) }
```

A file in a cell has at least one block (`lenM1` is its size less one), so two gaps never touch: a file of no blocks makes no cell, and its free
blocks join the next gap. After the last cell come the trailing gap and the part of the disk no attempt will touch again, `done`:

```fable
function diskAt(cs : List<Cell>, tr : Gap, done : Disk) -> Disk = cellsOnto(cs, gapOnto(tr, done))
```

Each piece writes its blocks in front of the rest (`placedOnto`, `movedOnto`, `gapOnto`, `cellOnto`, `cellsOnto`), so the disk is one nest of
calls and an equation about it is a `cong` and one of the `…Split` lemmas. The cut that `Moves` needs at a hit is two functions of the
pieces, `aOf(pre, m)` and `bOf(r, i, lc, post, g)`, and `beforeIs`/`afterIs` prove that the disk before and after the hit is `before` and
`after` of them.

The map's cells come from `cellsOf`, and `layoutCells` proves that they and the trailing gap are part 1's `layout` of the map. A first version
added each free digit as `natAdd(pend, digitNat(d))`; `natAdd` recurses on its left argument, so a long run of zero-length files, whose free
blocks keep adding up, cost O(pend) per digit: 5.4 s for a gap of 90,000 blocks. Adding on the other side, `natAdd(digitNat(d), pend)`, costs
nine steps at most, and one `plusComm` in `layoutStep` makes up the difference. Our input has no file of length zero, so its gaps are digits.

## P5. A search tree indexed by its list

[`lib/maxtree.fab`](../../lib/maxtree.fab) holds a list in a balanced tree whose type is the list:

```fable
data MaxTree<A>(size : (A) -> Nat)[xs : List<A>] {
    MTip -> MaxTree<A>(size)[Nil<A>]
  | MOne(x : A) -> MaxTree<A>(size)[Cons<A>(x, Nil<A>)]
  | MTwo<ys : List<A>, zs : List<A>>(l : MaxTree<A>(size)[ys], r : MaxTree<A>(size)[zs], top : Nat,
        erased bound : IsTrue(allWith<A>((x : A) => natLeq(size(x), top), appendList<A>(ys, zs)))) -> MaxTree<A>(size)[appendList<A>(ys, zs)]
}
```

A node joins two lists with `++`, and carries a `top` with the proof that no element below it has a larger size. The list is an index, not a
function of the tree (`leaves(t)`), so a node's type needs no recursive function of its own children; the operations then say what they do:

- `leftmost(size, xs, t, s, f)` gives `LHit` with a cut `xs = pre ++ [x] ++ post`, s ≤ size(x), every element of `pre` smaller than s, and a tree
  of `pre ++ [f(x)] ++ post`; or `LMiss` with "every element is smaller than s". A node whose `top` is below s is passed over with its `bound`.
- `unsnoc(size, xs, t)`: `xs = rs ++ [x]` and a tree of `rs`, or `xs = Nil`;
- `maxTreeOf(size, xs)`: a tree of xs, by pairing neighbours level by level, about log₂ n deep.

The day's tree is `MaxTree<Cell>(cellSize)`, and the replacement at a hit moves the file into the cell's gap:

```fable
function placeIn(p : Placed, s : Nat, c : Cell) -> Cell = switch c {
  MkCell(g, i, lc) => switch g { MkGap(m, rem) => MkCell(MkGap(Cons<Placed>(p, m), natSub(rem, s)), i, lc); };
}
```

`MaxTree` has a type parameter, a value parameter (a function) and an index, the combination that broke the checker's evaluation of a `switch`
in Day 8 (0.48.0). With 0.48.1 a compile-time `Refl` through `maxTreeOf`, `leftmost` and `mtTop` on a three-element list checks.

**The size, capped.** The first version used a cell's free blocks, `remOf(c)`, as its size. Each attempt rebuilds a path of the tree, and each
node on it compares the tops of its two children with `maxN`, which costs the smaller of them in unary steps. Two gaps of 90,000 blocks side by
side (20,000 files of length zero) made every attempt pay 90,000 steps: 26 s for 10,000 files. But a file has at most nine blocks, so all a
search needs to know of a gap is its size up to nine, which is also why the reference puts the lengths of nine or more in one heap:

```fable
function nine() -> Nat = S(S(S(S(S(S(S(S(S(Z)))))))))
function cellSize(c : Cell) -> Nat = minN(remOf(c), nine())
```

A miss of the tree then says `S(minN(rem, 9)) ≤ s` for every cell, and that is "no room" only when s ≤ 9: `capLt` (`lib/natprops.fab` N24)
needs it. So `Inv` carries `lens`, "every cell's file has at most nine blocks" (`cellSmall`), proven at the start digit by digit (`lensInit`) and
kept by every attempt (a cell whose gap changes keeps its file, `lensCut`). With the cap the same input takes 0.19 s.

## P6. One attempt, proven

`Inv(cs, tr, done, j)` is what the attempts need of the state: the cells' IDs rise and end at most at j (`rising`), so file j, if it has blocks,
is the last cell, and no other cell is j; every file in a gap, the trailing gap and `done` has an ID above j, since it moved or was attempted
(`cellUp`, `gapUp`, `above`), so j has no blocks there; and `lens`. An attempt pops the last cell and splits four ways, each a lemma that builds
the `Attempt` from the program's cut and one that gives `Inv` at j − 1:

| case | the program | the specification |
|---|---|---|
| the last cell isn't file j (or there is none) | nothing changes | `Stays` with s = 0 (`skipStep`, `riseOther`: the cell's ID is below j) |
| the tree finds a cell with room | j goes into that gap after the files already there, its blocks become free in `done` | `Moves` with a = the cells before the hit (`hitStepX`) |
| no cell has room, but j's own gap has | j slides into its own gap | `Moves` with a = all cells, b = the free rest (`lastStep`) |
| no room anywhere | the file becomes part of `done` | `Stays` (`stayStep`) |

The loop is part 1's: the state `Loop(p0)` carries the attempts so far (`SoFar`) and `Inv` in erased fields, `run` tests `j < 0`, and at the
end hands over `Rearranged(p0)`. The hit gives the library's cut with an unknown `x`; `hitStepX` takes `x` apart into its gap and file, and
`remSplit` turns s ≤ rem into rem = s + (rem − s), the shape `hitStep` was written for:

```fable
    MkGap(m, rem) => hitStep(cs, rs, g, j, l, tr, done, e, inv, live, now, pre, post, m, natSub(rem, S(l)), i, lc,
```

**The checksum as a loop.** The first program printed `Maximum call stack size exceeded` on the input: part 1's `checksumFrom` is the
specification, `worth(p, b) + checksumFrom(p + 1, rest)`, one frame per block, and part 1's program never ran it (its pointers add up as they
go). `checksumAcc` adds into an accumulator, a loop, and `checksumAccIs` proves `checksumAcc(p, d, acc)` = `acc + checksumFrom(p, d)` by
induction, with no lemma: the "call against a sum" shape that the release checks (2024 Day 3).

## P7. Pins, and try breaking it

The pins (section 8 of the file) are the puzzle's picture as ten attempts, four `Moves` and six `Stays`, each with its cut written out, chained
into an `Ends` from `start(mapText("2333133121414131402"))` that stops after file 0 (`exampleTrace`). Its end's checksum is 2858, and with
`onlyEnd` every answer for the example is 2858 (`exampleAnswer`). The same for `12021`, where file 2 crosses the zero-length file 1 into a span
of four (`emptyTrace`, `emptyAnswer`):

```fable
erased function try4() -> Attempt(At(blocksOf("0099.1117772...333.44.5555.6666.....8888.."), 4), At(blocksOf("0099.111777244.333....5555.6666.....8888.."), 3)) =
  Moves(4, S(S(Z)), blocksOf("0099.1117772"), blocksOf(".333."), blocksOf(".5555.6666.....8888.."), trivial, trivial, trivial, trivial, trivial, Refl, Refl)
```

Each variant below is the real file with one change, in a scratch folder (the lib variants with a copy of `lib/`); the specification variants
without the pins:

| change | what happens |
|---|---|
| `Moves` without "leftmost" (`first : IsTrue(true)`) | at `oneAttempt`: ``cannot unify IsTrue(true) (that is, Truth, within the printer's evaluation budget) with IsTrue(noSpan(s1, a1, appendList<Block>(space(s1), appendList<Block>(b1, appendList<Block>(file(j1, s1), c1)))))`` |
| `Stays` without "no span" (`none : IsTrue(true)`) | the same at `oneAttempt`, for `IsTrue(noSpan(s2, x, appendList<Block>(file(j2, s2), y)))` |
| `Moves` without "whole files" in b (`onlyB : IsTrue(true)`) | the same at `oneAttempt`, for `IsTrue(absent(j1, b1))` |
| the specification's `after` writes file j at both places (its blocks not freed) | at `afterIs`: ``cannot unify Id<Disk>[cellsOnto(…), appendList<Block>(aOf(pre, m), appendList<Block>(file(j, S(l)), appendList<Block>(bOf(r, i, lc, post, g), appendList<Block>(space(S(l)), c))))] with Id<Disk>[cellsOnto(…), after(aOf(pre, m), S(l), bOf(r, i, lc, post, g), j, c)]`` |
| `done` gets the file's blocks after a move, not free space | in `found`: ``cannot unify Attempt(At(diskAt(cs, tr, done), j), At(diskAt(now, g, appendList<Block>(space(S(l)), gapOnto(tr, done))), j-1)) with Attempt(At(diskAt(cs, tr, done), j), At(diskAt(now, g, appendList<Block>(file(j, S(l)), gapOnto(tr, done))), j-1))`` |
| a file that fits its own gap stays (`stayStep(…, trivial)`) | in `found`: `cannot unify Truth with IsTrue(natLeq(S(rem), S(l)))` |
| `placeIn` leaves `rem − (s − 1)` free | at `hitStepX`: ``cannot unify Id<List<Cell>>[now, appendList<Cell>(pre, Cons<Cell>(placeIn(MkPlaced(j, l), S(l), x), post))] with Id<List<Cell>>[now, appendList<Cell>(pre, Cons<Cell>(MkCell(MkGap(Cons<Placed>(MkPlaced(j, l), m), natSub(rem, S(l))), i, lc), post))]`` |
| the cap at eight | at `lensStep`, for the digit 9: ``cannot unify IsTrue(allWith<Cell>((c : Cell) => cellSmall(c), cellsOf(id+1, false, rest, Z))) with IsTrue(allWith<Cell>((c : Cell) => cellSmall(c), cellsOf(id, true, Cons<Digit>(D9, rest), pend)))`` |
| `leftmost` passes over a node unless s < top (`natLeq(S(s), top)`) | in lib/maxtree.fab, in `leftmost`: `cannot unify Id<Bool>[natLeq(S(s), top), false] with Id<Bool>[natLeq(s, top), false]` |
| `mtTwo` keeps the left child's top | in lib/maxtree.fab, at `mtTwo`: ``cannot unify IsTrue(allWith<A>((x : A) => natLeq(size(x), maxN(mtTop<A>(size, ys, l), mtTop<A>(size, zs, r))), appendList<A>(ys, zs))) with IsTrue(allWith<A>((x : A) => natLeq(size(x), mtTop<A>(size, ys, l)), appendList<A>(ys, zs)))`` |

The first three are the point of P2: a specification that allows more still contains the program's every step, and the uniqueness proof is
where it fails. The cap variant shows what `lens` is for: with a cap below the longest file, a miss would no longer mean "no room".

## P8. Running it

```
fable run 2024/day09/part2.fab 2024/day09/example   # 2858
fable run 2024/day09/part2.fab 2024/day09/input     # 6415163624282
scripts/run.sh 2024 9 2                              # both bundles, with timings
python3 2024/day09/reference/part2.py 2024/day09/input [--literal]
python3 2024/day09/reference/sweep.py 300 --part2    # 300 random maps against both bundles
```

`fable check` takes about 41 s: 17 s are part 1, which it imports and checks again with its pins, 9 s part 2's pins, and the rest its
proofs and program (about 15 s). Both bundles take 0.15 s on the input. The line repeated, and two maps made to stress the gaps:

| input | digits | answer | `js/part2.js` | `js/part2.opt.js` |
|---|---|---|---|---|
| ours | 19,999 | 6415163624282 | 0.14 s | 0.13 s, 103 MB |
| the line × 3 | 59,997 | 161164716235843 | 0.46 s | 0.47 s, 339 MB |
| the line × 10 | 199,990 | 5671378048843567 | 1.35 s | 1.30 s, 592 MB |
| 50,000 files of length zero, then 25,000 files of one block | 150,001 | 18230104175000 | | 0.54 s, 279 MB |
| twice that many zero-length files, in two gaps | 250,003 | 33857291762501 | | 0.62 s, 326 MB |

The repeated line grows a little faster than linearly: a profile of the × 10 run has about 30% of the time in the garbage collector, the
rest in the search and the pops, O(n log n). The Python reference takes 0.23 s on the line × 10. The last two rows are where the first version
took 26 s (at a fifth of the size, two gaps of 90,000 blocks): each zero-length file adds its nine free blocks to one gap of 450,000.

The cases in [`cases/`](cases/) add part 2's own: a file that only a slide into its own gap would fit (`112`, `partial-slide`: it stays), a
file that moves into its own gap (`132`), an exact fit (`1221`), a gap joined across a file of length zero and filled by two files
(`1202111`), and a file whose only fitting span is to its right (`21232`, `fits-right-only`: it stays). `partial-slide` and
`fits-right-only` also give part 1 and part 2 different answers. [`results.md`](results.md) has every case under `fable run` and both bundles of both parts, all alike. The sweep
(`--part2`) compares both bundles with the literal process on 300 random maps (138 with no move, 151 with a file of length zero, 135 with a file
other than 0 that stays while another moves): 600 runs, no refusal, no difference; the heaps of `part2.py` agree with the literal process on
all of them.

## What is *not* proven (part 2)

- **The specification**: `Attempt`, `start` and `finished` say what the puzzle says, and part 1's `layout` and `checksum`. They are pinned on the
  puzzle's picture, attempt by attempt, and its checksum.
- **Termination**: `run` recurses on the state with no measure, so a program that never ends is not excluded by the types (it would print
  nothing). Each attempt lowers j by one, which a `Nat` counter could make structural; we didn't.
- **The `Int` laws of `fable:intprops`** that the order of IDs uses (`leLtSucc`, `ltPred`, `eqSound`, …), axioms of the release.
- **The reading**, as in part 1, the compiler and node.

The uniqueness of the result, the agreement of the program with the process attempt by attempt, and the search tree's cuts are proven, with no
run-time test.
