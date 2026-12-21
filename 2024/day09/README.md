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
