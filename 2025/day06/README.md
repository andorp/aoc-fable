# 2025 Day 6: Trash Compactor. A one-pass program proven equal to a specification that reads by rows, then by columns from the right

**Puzzle.** A worksheet holds math problems side by side. Each problem is a block of columns: numbers stacked one per row, and a `+` or `*` in the bottom row. Blocks are separated by a column of
spaces only. Add or multiply each problem's numbers, and add up the answers. In the example the grand total is **4277556**.

Our input has 4 number rows and 1 sign row, each 3,768 characters wide: 1,000 problems of 2 to 4 columns, numbers of up to 4 digits. The Python reference
([`reference/part1.py`](reference/part1.py)) cuts the columns at the blank ones and reads each block row by row. It gives **6605396225322**.

**Plan.**

1. Read the sheet into columns of a finite type of cells (space, digit, sign), and prove that it prints back as the input.
2. Write the puzzle's rule as it is stated: cut the columns at the blank ones, read each problem row by row, add up.
3. Write the program a competitive programmer would write: one pass over the columns, left to right, with the reading of every row of the current problem.
4. Prove that the two agree on **every** sheet. Then there is nothing to test at run time, and nothing to refuse except a malformed sheet.

Today's ideas:

- **Two orders of the same walk.** The specification reads a problem row by row, the program walks the sheet column by column. A general law turns one into the other: folding the columns, one step in every row
  per column, is folding each row by itself (`foldAcross`, [`lib/vec.fab`](../../lib/vec.fab)).
- **Cutting a list into pieces, in one pass.** "Problems are separated by a full column of only spaces" is `pieces`, a split at separators. The program never builds the pieces: it closes each one when it meets
  the next separator. A general theorem says that this is the fold over the pieces (`runPiecesIs`, [`lib/pieces.fab`](../../lib/pieces.fab)). It needs no law of the fold: only where a piece ends has to be proven.
- **A theorem in place of a certificate.** Both sides are linear, so the specification could run as a check. It needn't: `fastIs` proves the program equal to it for every sheet. The answer carries that
  equation, and the read-out is proven too (`printedIs`).

Hitchhiker sections: §5 (refinement by `switch`), §6 (indexed families, `Vec`), §9 (`Id`), §23 (erasure), §25 (loops). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The worksheet

A cell of a number row is a space or a digit, and a cell of the sign row is a space or a sign. A digit among the signs, or a `+` among the numbers, can't be written:

```fable
data Op { Plus | Times }
data Slot { Gap | Dig(d : Digit) }
data Mark { Blank | Sign(op : Op) }
data Column(h : Nat) { MkColumn(slots : Vec<Slot>[h], mark : Mark) }
data Sheet { MkSheet(k : Nat, cols : List<Column(S(k))>) }
```

The sheet is a list of **columns**, since the puzzle's structure is in the columns: they separate the problems, and a problem's numbers are "arranged vertically". Every column has `S(k)` places above
its sign: a ragged sheet can't be written, and there is at least one number row, so every problem has at least one number. `Digit` is [`lib/decimal.fab`](../../lib/decimal.fab)'s.

The input is read as in [2025 Day 5](../day05/README.md): an untrusted `guess` reads the lines, and `readDoc` ([`lib/reading.fab`](../../lib/reading.fab)) keeps its result only if it prints back as them.
The printer is the grammar. Row r of the text is the r-th place of every column, so the printer reads the columns across, as rows:

```fable
function write(sheet : Sheet) -> List<String> = switch sheet {
  MkSheet(k, cols) => appendList(toList(vmapRows(rowsAcrossFast(S(k), slotsOf<S(k)>(cols)))),
                                 Cons(joinWith("", map(markText, marksOf<S(k)>(cols))), Nil));
}
```

`rowsAcross` is the transposition, and it is new in `lib/vec.fab`:

```fable
function rowsAcross<A>(h : Nat, cols : List<Vec<A>[h]>) -> Vec<List<A>>[h] = switch cols {
  Nil => replicate<List<A>>(h, Nil);
  Cons(c, more) => zipWith<A, List<A>, List<A>, h>((x : A, row : List<A>) => Cons(x, row), c, rowsAcross<A>(h, more));
}
```

The index does the bookkeeping: a list of columns of height `h` gives a `Vec` of `h` rows, and `zipWith` takes two vectors of the same index, so it has no case where a column is shorter than the rows
it is put in front of. `rowsAcross` recurses once per column and isn't a tail call: at ten times our input (37,690 columns) that is deep for node's stack. The printer uses
`rowsAcrossFast`, which puts the columns in front from the last one, in a loop, and `rowsAcrossFastIs` proves it equal to `rowsAcross` with `reverseReverse` ([`lib/list.fab`](../../lib/list.fab)). So the printer
and the specification share one meaning of "the rows".

Things the reading refuses, and why, with a case for each in [`cases/`](cases): lines of different lengths (`ragged`, `blank-line`), a digit in the sign row, a sign in a number row, a tab (`tab`), only a
sign row (`only-signs`: no number row), an empty file. A `\r` at the ends of the lines and a missing newline at the end are fine (`exactLines`).

## 2. The rule, as the puzzle states it

"Problems are separated by a full column of only spaces":

```fable
function blankColumn<h : Nat>(c : Column(h)) -> Bool = onlyGaps(toList(c.slots)) ? isBlank(c.mark) : false
function problems(k : Nat, cols : List<Column(S(k))>) -> List<List<Column(S(k))>> =
  nonEmpty<Column(S(k))>(pieces<Column(S(k))>((c : Column(S(k))) => blankColumn<S(k)>(c), cols))
```

`pieces(sep, xs)` is the list cut at the elements that pass `sep`, empty pieces included; `nonEmpty` drops those. Two blank columns side by side, or blank columns at the edges, are only more separators. Both are
structural right folds, in [`lib/pieces.fab`](../../lib/pieces.fab):

```fable
function pieces<A>(sep : (A) -> Bool, xs : List<A>) -> List<List<A>> = switch xs {
  Nil => Cons(Nil, Nil);
  Cons(x, rest) => sep(x) ? Cons(Nil, pieces<A>(sep, rest)) : addFront<A>(x, pieces<A>(sep, rest));
}
```

A problem's numbers are its rows, "the left/right alignment … can be ignored": spaces, at least one digit, spaces. Anything else in a row of a problem is no number, and we refuse it rather than guess: an
empty cell (`cases/empty-cell`), or two numbers in one row (`12 3` over `4 56` with no blank column between them, `cases/words-not-columns`):

```fable
function readNumber(ss : List<Slot>) -> Option<Int> = switch ss {
  Nil => None;
  Cons(s, more) => switch s { Gap => readNumber(more); Dig(d) => digitsThen(digitInt(d), more); };
}
function digitsThen(v : Int, ss : List<Slot>) -> Option<Int> = switch ss {
  Nil => Some(v);
  Cons(s, more) => switch s { Gap => onlyGaps(more) ? Some(v) : None; Dig(d) => digitsThen(10 * v + digitInt(d), more); };
}
```

The sign row of a problem must hold exactly one sign (`opOf`, with `noSigns`), anywhere under the problem (`cases/sign-not-left`). A problem's answer combines its rows, read across its columns, with the sign:

```fable
function answer(k : Nat, p : List<Column(S(k))>) -> Option<Int> =
  evaluate<k>(opOf(marksOf<S(k)>(p)), readNumbers<S(k)>(rowsAcross<Slot>(S(k), slotsOf<S(k)>(p))))
```

`evaluate` takes a `Vec<Option<Int>>[S(h)]`: at least one number, so it starts from the first one, and no 0 or 1 has to stand for an empty sum or product. The grand total adds the answers from the left
(`addUp`); a problem without an answer leaves the sheet without one.

Everything is in `Int`, the numbers and the arithmetic. The specification never compares two numbers in a proof, so the release's missing `Int` laws don't matter: the theorem below does the same steps on
both sides.

**Why columns, and not words.** A first idea is to split every line into words and take the k-th word of each line as problem k. On our input it gives the same answer: all 1,000 blocks are well formed. But it is
another rule. On `12 3` / `4 56` / `+  *` it reads two problems, 12 + 4 and 3 · 56, while there is no blank column in the sheet: one block, whose rows hold two numbers each. The reference reads by columns too,
so the oracle isn't the shortcut.

## 3. The algorithm: one pass over the columns

The input is small: 5 × 3,768 characters. Every reasonable plan is linear, and the budget isn't at risk. What matters is which linear plan. Reading the sheet column by column with an index per row
(`nth(r, line)` for each column) is O(H · W²): 5 · 3,768² ≈ 71 million steps on lists, and a hundred times that at ten times the width. The program walks all rows **in step** instead: the columns are built
once by peeling the first character off every line (`columnsFrom`, in the guess), and then one pass goes over them, left to right, with a state per problem:

```fable
data Reading { Before | In(v : Int) | After(v : Int) | Broken }
function readStep(r : Reading, s : Slot) -> Reading = switch r {
  Before => switch s { Gap => Before; Dig(d) => In(digitInt(d)); };
  In(v) => switch s { Gap => After(v); Dig(d) => In(10 * v + digitInt(d)); };
  After(v) => switch s { Gap => After(v); Dig(d) => Broken; };
  Broken => Broken;
}
```

Each row of the current problem is a small automaton: spaces before the number, its digits (with Horner's rule), spaces after it, or a second number. The signs are another (`Seen`: none, one, a clash).
A column moves every row on by one place, and the sign:

```fable
data Open(h : Nat) { MkOpen(rows : Vec<Reading>[h], seen : Seen) }
function colStep<h : Nat>(o : Open(h), c : Column(h)) -> Open(h) = switch o {
  MkOpen(rs, sn) => switch c { MkColumn(ss, m) => MkOpen(stepAll<Slot, Reading, h>(readStep, rs, ss), see(sn, m)); };
}
```

The pass is generic, in [`lib/pieces.fab`](../../lib/pieces.fab): `s` is the fold of the current piece so far, `open` whether it has an element. A separator closes it, any other element is one more step.
Every recursive call is a tail call, so it is a `while` loop in both bundles:

```fable
function runPieces<A, S, T>(sep : (A) -> Bool, step : (S, A) -> S, start : S, close : (T, S) -> T,
                            t : T, s : S, open : Bool, xs : List<A>) -> T = switch xs {
  Nil => open ? close(t, s) : t;
  Cons(x, rest) => sep(x)
    ? runPieces<A, S, T>(sep, step, start, close, open ? close(t, s) : t, start, false, rest)
    : runPieces<A, S, T>(sep, step, start, close, t, step(s, x), true, rest);
}
```

`fast(sheet)` calls it with `blankColumn`, `colStep`, all rows `Before` and no sign, and a `close` that finishes the problem and adds its answer. O(H · W): 80 ms in node on our input, start-up included.

## 4. The theorem

```fable
erased function fastIs(sheet : Sheet) -> Id<Option<Int>>[fast(sheet), grandTotal(sheet)] = switch sheet {
```

For every sheet, refusals included. It is put together from three facts, each by induction.

**The cutting** (`runPiecesIs`, general). For every total t, every piece p already begun and every rest xs, the pass, holding p's fold, is the fold over the non-empty pieces of p followed by xs:

```fable
erased function runPiecesIs<A, S, T>(sep : (A) -> Bool, step : (S, A) -> S, start : S, close : (T, S) -> T,
                                     t : T, p : List<A>, xs : List<A>)
    -> Id<T>[runPieces<A, S, T>(sep, step, start, close, t, foldl<A, S>(step, start, p), isCons<A>(p), xs),
             closeAll<A, S, T>(step, start, close, t, nonEmpty<A>(firstWith<A>(p, pieces<A>(sep, xs))))] = switch xs {
```

The statement has to talk about the piece already begun: the pass is in the middle of a problem most of the time, and the induction must go on from there. `firstWith(p, ps)` puts p in front of the first piece.
In the step, both recursive calls are made first, and a helper splits on the separator test (`runCase`): at a separator the piece is closed and the next one starts empty, otherwise x joins p. That
"x joins p" is p ++ [x], and two list laws, new in [`lib/list.fab`](../../lib/list.fab), make it one more step of the fold:

```fable
erased function foldlAppend<A, B>(f : (B, A) -> B, z : B, xs : List<A>, ys : List<A>)
    -> Id<B>[foldl<A, B>(f, z, appendList<A>(xs, ys)), foldl<A, B>(f, foldl<A, B>(f, z, xs), ys)] = switch xs {
  Nil => Refl;
  Cons(h, t) => foldlAppend<A, B>(f, f(z, h), t, ys);
}
```

and `appendAssoc`. No law of `step` or `close` is needed, since both sides do the same steps in the same order. The theorem holds for any element type, any separator, any fold.

**The rows** (`foldAcross`, general). One step in every row per column, over all columns, is each row folded by itself:

```fable
erased function foldAcross<A, S, h : Nat>(step : (S, A) -> S, init : Vec<S>[h], cols : List<Vec<A>[h]>)
    -> Id<Vec<S>[h]>[foldl<Vec<A>[h], Vec<S>[h]>((acc : Vec<S>[h], col : Vec<A>[h]) => stepAll<A, S, h>(step, acc, col), init, cols),
                     foldRows<A, S, h>(step, init, rowsAcross<A>(h, cols))] = switch cols {
```

The step case is a lemma about three vectors of one length (`foldCons`): a column put in front of the rows is one step first, in every row. A `switch` on the first vector refines the index, and the other two
then have only their `VCons` arm. This is where the program's order (columns) meets the specification's (rows).

**One row** (`beforeIs`, `inIs`, `afterIs`, `brokenIs`). The automaton from each state ends where the matching part of `readNumber` does. Four small inductions that call each other, one per state, and the
same for the signs (`noSignIs`, `oneIs`, `clashIs`):

```fable
erased function inIs(v : Int, ss : List<Slot>) -> Id<Option<Int>>[readEnd(foldl(readStep, In(v), ss)), digitsThen(v, ss)] = switch ss {
  Nil => Refl;
  Cons(s, more) => switch s { Gap => afterIs(v, more); Dig(d) => inIs(10 * v + digitInt(d), more); };
}
```

`problemIs` joins them for one problem (the state of a problem folded is the rows folded and the signs folded, `splitFold`; then `foldAcross`; then the rows one by one, `endsAre`), `closeAllIs` for the list of
problems, and `fastIs` is `runPiecesFrom` followed by `closeAllIs`. The whole file checks in 6.4 s, 5.6 s of them without the pins.

The answer carries the equation, and the text printed is proven to be the specification's:

```fable
data Total(sheet : Sheet) { MkTotal(n : Option<Int>, erased ok : Id<Option<Int>>[n, grandTotal(sheet)]) }
function total(sheet : Sheet) -> Total(sheet) = MkTotal(fast(sheet), fastIs(sheet))
function printed(sheet : Sheet) -> String = report(total(sheet).n)
erased function printedIs(sheet : Sheet) -> Id<String>[printed(sheet), report(grandTotal(sheet))] =
  cong((t : Option<Int>) => report(t), total(sheet).ok)
```

In the JavaScript, `MkTotal` keeps only `n` (`const MkTotal = (n) => ({ tag: "MkTotal", n })`), and no lemma is left.

**What the specification shares with the program**, and so what the theorem can't check: `Slot`, `Mark`, `blankColumn`, `evaluate` and `apply`. The puzzle's arithmetic and what a separator is are written once.
The pins below check them.

## 5. Pinning the specification

The example sheet is written out column by column (`col3`), and the checker runs the specification on it:

```fable
const examplePrints : IsTrue(sameLines(write(exampleSheet), exampleLines)) = trivial;
const exampleAnswers : Id<List<Option<Int>>>[answers(S(S(Z)), problems(S(S(Z)), exampleSheet.cols)),
                                             Cons(Some(33210), Cons(Some(490), Cons(Some(4243455), Cons(Some(401), Nil))))] = Refl;
const exampleTotal : Id<Option<Int>>[grandTotal(exampleSheet), Some(4277556)] = Refl;
```

The first says the sheet is the one `readDoc` keeps for the example's lines, the second is the puzzle's own table of the four problems. Then refusals and acceptances on small sheets: `12 3` over `4 56`
(two numbers per row, refused), no sign, two signs, a row with no number and one with two, a padded number, and a sheet with wider gaps, blank edges and a sign that isn't under the first column (`gapsAccepted`, 21).

**Two ways to write a pin, at very different prices.** `examplePrints` first read `const examplePrints : Id<List<String>>[write(exampleSheet), exampleLines] = Refl;`. That pin alone took the checker 16 s and
4.2 GB. The same comparison as a `Bool` test, the one `readDoc` runs (`sameLines`), takes 0.4 s. A small reproducer (a transposition of 18 three-high columns, joined into three strings) runs node out of memory with
`Refl` on `Id<List<String>>`, and checks in 0.15 s with the `Bool` test. Evaluating a test forces each cell once, in order. Deciding the equation of the two lists seems to evaluate the unevaluated
transposition again and again. Write such pins as tests with `trivial`.

The first pins on the example went through `guess`, and its first version made them unaffordable. We timed one pin through `guess` alone, on sheets of growing width: +0.3 s at 3 columns,
+1.8 s at 11, +18 s at 15, +233 s at 19. `columnsFrom` read the lines twice per column, `map(firstChar, rows)` for the column and `map(tailOf, rows)` for the rest, and `rows` was itself the unevaluated
`map(tailOf, …)` of the column before: without sharing, each column doubles the work. Taking the lines apart once per column fixed it (`cut`, one walk that gives the first characters and the rests):
+0.5 s at 15 columns, +0.8 s at 19. In node it costs a little (0.08 s instead of 0.07 s on our input, from one more record per column). The example pins still use the sheet written out column by column:
they pin the specification, and `examplePrints` ties that sheet to the text. The small pins (`wordsAreNotColumns`, `gapsAccepted`) go through `guess`.

## 6. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Caught by | Message |
|---|---|---|
| a second number in a row joins the first (`After(v)` and a digit gives `In(…)`) | `afterIs` | `cannot unify Id<Option<Int>>[readEnd(foldl<Slot, Reading>(readStep, Broken, more)), None<Int>] with Id<Option<Int>>[readEnd(foldl<Slot, Reading>(readStep, After(v), Cons<Slot>(Dig(d), more))), None<Int>]` |
| spaces inside a number are skipped (`In(v)` and a space stays `In(v)`) | `inIs` | `cannot unify Id<Option<Int>>[readEnd(foldl<Slot, Reading>(readStep, After(v), more)), onlyGaps(more) ? Some<Int>(v) : None<Int>] with Id<Option<Int>>[readEnd(foldl<Slot, Reading>(readStep, In(v), Cons<Slot>(Gap, more))), digitsThen(v, Cons<Slot>(Gap, more))]` |
| a second sign is ignored (`One(o)` stays `One(o)`) | `oneIs` | `cannot unify Id<Option<Op>>[seenOp(foldl<Mark, Seen>(see, Clash, more)), None<Op>] with Id<Option<Op>>[seenOp(foldl<Mark, Seen>(see, One(op), Cons<Mark>(Sign(o), more))), None<Op>]` |
| the total starts at 1 | `fastIs` | `cannot unify Id<Option<Int>>[runPieces<Column(S(k)), Open(S(k)), Option<Int>>((c : Column(S(k))) => blankColumn<S(k)>(c), …, Some<Int>(0), opened(k), false, cols), addUp(Some<Int>(0), answers(k, problems(k, cols)))] with Id<Option<Int>>[fast(MkSheet(k, cols)), grandTotal(MkSheet(k, cols))]` |
| the columns walked right to left (`reverse(cols)`) | `fastIs` | the same message, word for word |
| the pass forgets the last problem (`Nil => t` in `runPieces`) | `runPiecesIs` | `cannot unify Id<T>[isCons<A>(p) ? close(t, foldl<A, S>(step, start, p)) : t, closeAll<A, S, T>(…)] with Id<T>[runPieces<A, S, T>(…), …]` |
| one more printed | `printedIs` | `cannot unify Id<String>[report(fast(sheet)), report(grandTotal(sheet))] with Id<String>[printed(sheet), report(grandTotal(sheet))]` |
| `+` and `*` swapped in `apply` | `exampleAnswers` | `cannot unify Id<List<Option<Int>>>[answers(S(S(Z)), problems(…)), …]` |
| a blank column ignores the sign row | `gapsAccepted` | `cannot unify Id<Option<Int>>[grandTotal(guess(…)), …]` |

The two `fastIs` messages show what the proof is about (the pass from `Some(0)` over `cols`) against the goal, with `fast` left unfolded: they say that the program
is no longer the one proven, not what changed. The last two change what the program and the specification share, so the theorem still holds and only a pin sees them. `apply` swapped would print a wrong total for the input; the second variant gives the right one,
since no sign of our input stands over a blank column above it. Before `printedIs`, "one more printed" compiled and printed 4277557.

## 7. Running it

```
fable run 2025/day06/part1.fab 2025/day06/example      # 4277556
fable run 2025/day06/part1.fab 2025/day06/input        # 6605396225322
scripts/run.sh 2025 6                                  # both JavaScript builds, timed
python3 2025/day06/reference/part1.py 2025/day06/input
python3 2025/day06/reference/sweep.py 300             # random sheets, half of them with a defect
```

Times in node, start-up included, the best of five runs:

| Input | plain | optimized | Python reference |
|---|---|---|---|
| ours, 5 × 3,768 | 0.08 s | 0.08 s | 0.03 s |
| three times as wide | 0.15 s | 0.15 s | |
| ten times as wide (37,690 columns) | 0.41 s | 0.43 s | |

The larger inputs are ours joined side by side (`paste -d' '`), so that they are still one sheet: stacking copies would put sign rows among the numbers. At ten times the width every walk over the columns
has to be a loop, and is: `runPieces`, `columnsFrom`, `rowsAcrossFast`, `slotsOf`.

[`results.md`](results.md) has every case three ways, and the bundles agree with `fable run`; each answer is also the reference's. The sweep ([`reference/sweep.py`](reference/sweep.py)) compared 300 and then 500 random sheets with seeds 1 and 2, about half with a defect
(a second sign, no sign, an empty cell, two numbers in a cell, a digit among the signs, a sign among the digits, a ragged line, a stray character): no difference. Since part 2 it also lays out half of the sheets
by columns, one number per column; section 12 has both parts' numbers.

## What is *not* proven

- **The specification**: `blankColumn`, `pieces`, `readNumber`, `opOf`, `evaluate`, `apply`, `addUp` and `write` say what the puzzle says. They are short, and pinned on its example and on small sheets. The
  refusals (an empty cell, two numbers, a problem without exactly one sign) are our reading of sheets the puzzle doesn't show; so is reading `007` as 7.
- **That `write` is unambiguous**: no two sheets print as the same lines. Each character comes from one place and each place prints as one character, but the proof needs facts about `joinWith` and `strcat`
  on unknown strings, which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines`.
- **The compiler** and node.

Nothing else: there is no run-time test besides printing back, and so no hint, no refusal from a bug in the program, and no paper argument between the pass and the rule.

# Part 2: cephalopod math, right to left in columns

**Puzzle.** The same worksheet, read the way cephalopods write: each *column* of a problem is one number, most significant digit at the top, and the numbers are read from the rightmost column to the
leftmost. The example's rightmost problem is now 4 + 431 + 623 = 1058, and the grand total **3263827**. The reference ([`reference/part2.py`](reference/part2.py)) gives **11052310600986** for our input.

The sheet of part 1 is a list of columns, each a `Vec<Slot>[S(k)]` with its mark. That was the shape the program needed; for part 2 it is also the shape of the *specification*. A number is part 1's `readNumber`
applied to a column instead of a row, and there is no transposition left. What is new is the order.

**Plan.**

1. Keep part 1's sheet, its reading (printed back), the cutting at blank columns, and the sign rule.
2. The specification: each column's number, the list `reverse`d, combined by the sign.
3. The program: part 1's pass, but the state of a problem is a stack: each column pushes its number. A stack filled from the left reads from the right, so nothing is reversed at run time.
4. The theorem, for every sheet, from part 1's lemmas and two new list laws.

Today's ideas:

- **A pass from the left that reads from the right.** Pushing every element onto a stack is reversing it (`foldlPush`, [`lib/list.fab`](../../lib/list.fab)), so at the end of a problem the stack *is* the
  numbers in the puzzle's order.
- **Equal functions map alike** (`mapCong`): a list read by the program's automaton is the list read by the specification's `readNumber`, from a lemma about one column.
- **An order no answer can see.** `+` and `*` are commutative and associative, so reading left to right gives the same totals. The proof holds the program to the specification, but only an example holds
  the specification to "right to left".

## 8. The specification

```fable
function columnNumber<h : Nat>(c : Column(h)) -> Option<Int> = switch c { MkColumn(ss, m) => readNumber(toList(ss)); }
```

A column of a problem is spaces, digits, spaces from top to bottom: exactly part 1's rule for a row. A column with only the sign under it has no number (`signOnlyRefused`, `cases/sign-only-column`), nor has
one with a space between two digits (`gapInColumnRefused`, `cases/gap-in-column`). Part 1's `empty-cell` case, refused there, now has an answer (38): its rows have gaps, its columns don't.

```fable
function numbers(k : Nat, p : List<Column(S(k))>) -> List<Option<Int>> =
  reverse(map<Column(S(k)), Option<Int>>((c : Column(S(k))) => columnNumber<S(k)>(c), p))
```

"Cephalopod math is written right-to-left in columns" is `reverse`. The numbers are then combined in that order, the first one as the start (no 0 or 1 standing for an empty sum or product):

```fable
function evaluateList(o : Option<Op>, ns : List<Option<Int>>) -> Option<Int> = switch o {
  None => None;
  Some(op) => switch ns { Nil => None; Cons(n, more) => switch n { None => None; Some(v) => combineList(op, v, more); }; };
}
function answer2(k : Nat, p : List<Column(S(k))>) -> Option<Int> = evaluateList(opOf(marksOf<S(k)>(p)), numbers(k, p))
```

Part 1's `evaluate` took a `Vec<Option<Int>>[S(h)]`, one number per row, so an empty problem couldn't be written. Here the numbers come from the columns of a piece, and `nonEmpty` (part 1) keeps only pieces
with a column, but the list's type doesn't say so. If an empty list ever came, it would be no answer, not a wrong one. `answers2` and `grandTotal2` are part 1's, with `answer2`.

## 9. The algorithm: a stack per problem

The competitive programmer's version is part 1's pass with a smaller state. Walk the columns left to right; for each column, read its number top to bottom and push it; at a blank column, combine the stack with
the sign and add the result to the total. O(rows × columns) time, and memory for one problem's numbers.

```fable
data Stack { MkStack(nums : List<Option<Int>>, seen : Seen) }
function pushStep<h : Nat>(o : Stack, c : Column(h)) -> Stack = switch o {
  MkStack(ns, sn) => MkStack(Cons(readColumn<h>(c), ns), see(sn, c.mark));
}
function finish2(o : Stack) -> Option<Int> = switch o { MkStack(ns, sn) => evaluateList(seenOp(sn), ns); }
```

`readColumn` runs part 1's row automaton (`readStep`) down the column, and `see` is part 1's sign automaton. `finish2` combines the stack as it is: its top is the rightmost column.

Why not combine as we go, which would need no stack? Because the sign may stand under any column of its problem, so the operator may not be known until the last column. And combining left to right would
compute (623 + 431) + 4 where the specification says (4 + 431) + 623: equal, but only by commutativity and associativity. For `+` the checker's normalizer knows them (`Id<Int>[a + b, b + a] = Refl`
checks); for `*` it doesn't, and the release has no lemma for it:

```
erased function t(a : Int, b : Int, c : Int) -> Id<Int>[a * b, b * a] = Refl
type error: cannot unify Id<Int>[a*b, a*b] with Id<Int>[a*b, b*a]
```

(Associativity, `(a * b) * c` against `a * (b * c)`, is refused too, with both sides printed as `a*b*c`: the printer drops the parentheses of `a*(b*c)`, and only the clause "these print alike, but they part
at `a*b` against `a`" tells them apart.) The stack keeps the puzzle's order, so the proof needs neither law.

The pass is part 1's `runPieces` with `pushStep`, `finish2` and the same `blankColumn`. It is faster than part 1: one push per column instead of one step in every row. Our input takes 0.05 s in node.

## 10. The theorem

Three steps lead from the stack to the specification. One column first: the automaton reads what `readNumber` reads, which is part 1's `beforeIs`:

```fable
erased function columnIs<h : Nat>(c : Column(h)) -> Id<Option<Int>>[readColumn<h>(c), columnNumber<h>(c)] = switch c {
  MkColumn(ss, m) => beforeIs(toList(ss));
}
```

Then the stack. Folding `pushStep` over a problem is pushing every column's number and folding the signs on their own (`splitPush`, an induction like part 1's `splitFold`). Pushing is reversing, for
every stack to start from:

```fable
erased function foldlPush<A, B>(f : (A) -> B, acc : List<B>, xs : List<A>)
    -> Id<List<B>>[foldl<A, List<B>>((s : List<B>, x : A) => Cons(f(x), s), acc, xs), reverseOnto<B>(map<A, B>(f, xs), acc)] = switch xs {
  Nil => Refl;
  Cons(x, more) => foldlPush<A, B>(f, Cons(f(x), acc), more);
}
```

The statement for every `acc` is what makes the induction go through: after one element the stack is `Cons(f(x), acc)`, and the hypothesis is used at that stack. `reverse(ys)` is `reverseOnto(ys, Nil)` by
definition, so at `acc = Nil` this is `reverse(map(f, xs))`. Last, the numbers the stack holds are the automaton's, and `numbers` uses `columnNumber`. `mapCong` turns the lemma for one column into one for the list:

```fable
erased function mapCong<A, B>(f : (A) -> B, g : (A) -> B, e : (x : A) -> Id<B>[f(x), g(x)], xs : List<A>)
    -> Id<List<B>>[map<A, B>(f, xs), map<A, B>(g, xs)] = switch xs {
  Nil => Refl;
  Cons(x, more) => trans(cong((z : B) => Cons(z, map<A, B>(f, more)), e(x)),
                         cong((zs : List<B>) => Cons(g(x), zs), mapCong<A, B>(f, g, e, more)));
}
```

The hypothesis `e` is a function into `Id`, applied inside an argument of `cong`. Earlier days found places where the checker refuses to apply such a parameter (in a field of a `prop`'s constructor, in an
`erased` argument); an argument of a lemma is fine. The day passes the lemma itself, `(c : Column(S(k))) => columnIs<S(k)>(c)`:

```fable
erased function stackIs(k : Nat, p : List<Column(S(k))>)
    -> Id<List<Option<Int>>>[foldl<Column(S(k)), List<Option<Int>>>((s : List<Option<Int>>, c : Column(S(k))) => Cons(readColumn<S(k)>(c), s), Nil, p),
                             numbers(k, p)] =
  trans(foldlPush<Column(S(k)), Option<Int>>((c : Column(S(k))) => readColumn<S(k)>(c), Nil, p),
        cong((ns : List<Option<Int>>) => reverseOnto<Option<Int>>(ns, Nil),
             mapCong<Column(S(k)), Option<Int>>((c : Column(S(k))) => readColumn<S(k)>(c), (c : Column(S(k))) => columnNumber<S(k)>(c),
                                                (c : Column(S(k))) => columnIs<S(k)>(c), p)))
```

The rest is part 1's: `problemIs2` (a problem's pass finishes with `answer2`), `closeAllIs2` (the problems in order), and the theorem, with the same `runPiecesFrom` for the cutting:

```fable
erased function fastIs2(sheet : Sheet) -> Id<Option<Int>>[fast2(sheet), grandTotal2(sheet)] = switch sheet {
```

The answer carries the equation (`Total2`), and `printedIs2` proves the read-out, as in part 1. The file checks in 6.7 s, 6.4 s of them without the pins; it checked at the first try.

`answers2`, `grandTotal2` and `closeAllIs2` repeat part 1's `answers`, `grandTotal` and `closeAllIs` with `answer2` in place of `answer`: ten lines each. Making the problem's reading a parameter of part 1's
would have meant restating part 1's specification as a fold over a `map`; the part that is really shared, cutting at blank columns in one pass, already is a parameterized library piece (`runPiecesFrom`).

**What the specification shares with the program**: part 1's cells and `blankColumn`, `see`/`seenOp` against `opOf` (proven equal by part 1's `noSignIs`), and `evaluateList` with `combineList` and `apply`,
which both sides call. A bug in those is invisible to the theorem; the pins below see it.

## 11. Pins, and an order that only a pin sees

```fable
const exampleAnswers2 : Id<List<Option<Int>>>[answers2(S(S(Z)), problems(S(S(Z)), exampleSheet.cols)),
                                              Cons(Some(8544), Cons(Some(625), Cons(Some(3253600), Cons(Some(1058), Nil))))] = Refl;
const exampleTotal2 : Id<Option<Int>>[grandTotal2(exampleSheet), Some(3263827)] = Refl;
```

`exampleSheet` is part 1's, pinned there to print as the example's lines. These two pins check the puzzle's four answers and its total. Neither can check the order: 4 + 431 + 623 and 623 + 431 + 4 are both 1058.
So the numbers of the rightmost problem are pinned as a list, in the order the puzzle writes them (`exampleNumbers`: 4, 431, 623).

How much does that pin hold? We wrote a variant that reads left to right *consistently*: `numbers` without `reverse`, `finish2` reversing the stack, and the proof adjusted (`stackIs` with `reverseReverse`
from `lib/list.fab`). With `exampleNumbers` it is refused:

```
cannot unify Id<List<Option<Int>>>[numbers(S(S(Z)), …), numbers(S(S(Z)), …)] (that is, Id<List<Option<Int>>>[Cons<Option<Int>>(Some<Int>(623), Cons<Option<Int>>(Some<Int>(431), Cons<Option<Int>>(Some<Int>(4), …
```

Without it, everything checks and the input still gives 11052310600986. A theorem says the program is the specification; only a pin says the specification is the puzzle's. Here that was one line.

**Try breaking it.** Each variant was checked with `fable check`:

| Change | Caught by | Message |
|---|---|---|
| `finish2` reads the stack the other way (`reverse(ns)`); it still prints 11052310600986 | `finishBoth2` | `cannot unify Id<Option<Int>>[evaluateList(seenOp(sn), ns), evaluateList(op, nums)] with Id<Option<Int>>[finish2(MkStack(ns, sn)), evaluateList(op, nums)]` |
| a column isn't pushed | `splitPush` | `cannot unify Id<Stack>[fable:list.foldl<Column(h), Stack>(…, MkStack(Cons<Option<Int>>(readColumn<h>(c), ns), see(sn, c.mark)), more), …] with Id<Stack>[fable:list.foldl<Column(h), Stack>(…, MkStack(ns, sn), Cons<Column(h)>(c, more)), …]` |
| the signs aren't seen | `splitPush` | the same message: the proof's step is what it says, not what the variant does |
| `readColumn` reads bottom to top | `columnIs` | `cannot unify Id<Option<Int>>[readEnd(foldl<Slot, Reading>(readStep, Before, toList<Slot, h>(ss))), readNumber(toList<Slot, h>(ss))] with Id<Option<Int>>[readColumn<h>(MkColumn(h, ss, m)), columnNumber<h>(MkColumn(h, ss, m))]` |
| `numbers` without `reverse` | `stackIs` (with the pins removed) | `cannot unify Id<List<Option<Int>>>[foldl<…>(…, Nil<Option<Int>>, p), reverseOnto<Option<Int>>(map<…>(…, p), Nil<Option<Int>>)] with Id<List<Option<Int>>>[foldl<…>(…, Nil<Option<Int>>, p), numbers(k, p)]` |
| both read bottom to top (`columnNumber` and `readColumn`) | `exampleNumbers` | `… (that is, Id<List<Option<Int>>>[Cons<Option<Int>>(Some<Int>(4), Cons<Option<Int>>(Some<Int>(134), Cons<Option<Int>>(Some<Int>(326), …` |
| one more printed | `printedIs2` | `cannot unify Id<String>[report2(fast2(sheet)), report2(grandTotal2(sheet))] with Id<String>[printed2(sheet), report2(grandTotal2(sheet))]` |
| `combineList` skips a number (shared by both sides) | `exampleAnswers2` | `cannot unify Id<List<Option<Int>>>[answers2(S(S(Z)), problems(S(S(Z)), …)), …]` |
| `evaluateList` starts from 0 instead of the first number (shared) | `exampleAnswers2` | the same message: every product is 0 |

With the pins in place, "`numbers` without `reverse`" is reported only at `exampleNumbers`, 50 lines below the lemma that no longer holds. A failing compile-time example hides earlier errors, as on 2026 Days 8 and 9;
here the hidden one is a plain lemma. When an example fails and the specification looks right, delete the examples and check again.

## 12. Running it

```
fable run 2025/day06/part2.fab 2025/day06/example      # 3263827
fable run 2025/day06/part2.fab 2025/day06/input        # 11052310600986
scripts/run.sh 2025 6 2                                # both JavaScript builds, timed
python3 2025/day06/reference/part2.py 2025/day06/input
python3 2025/day06/reference/sweep.py 300             # random sheets, both parts
```

Times in node, start-up included, the best of five runs:

| Input | plain | optimized | Python reference |
|---|---|---|---|
| ours, 5 × 3,768 | 0.06 s | 0.05 s | 0.02 s |
| three times as wide | 0.10 s | 0.10 s | |
| ten times as wide (37,690 columns) | 0.34 s | 0.33 s | |

New cases: `sign-only-column` and `gap-in-column` (refused), and `thirty-rows` (30 rows of digits, so every column is a 30-digit number; `Int` is exact). Every case runs through both parts in
[`results.md`](results.md), and each part's answers are its reference's. The sweep now lays out half of its sheets by columns, one number per column padded above and below, and gives every sheet to both
parts: with seeds 1 and 2, 800 sheets, part 1 refused 488 and part 2 436, with no difference from either reference. Among the sheets without a defect, part 2 refused 96 of the 174 laid out by
rows (a short number in a row leaves a gap in a column) and none of the 226 laid out by columns; part 1 refused 141 of the 226 laid out by columns and 9 of the 174 by rows (a row of short numbers,
all padded the same way, can leave a blank column inside a problem). Before the column layout, part 2's sweep would have tested refusals far more than answers.

## What is *not* proven, for part 2

- **The specification**: `columnNumber`, `numbers`, `evaluateList`, with part 1's `readNumber`, `opOf`, `apply`, `blankColumn` and `write`. The order is pinned by `exampleNumbers` only (section 11).
- **Part 1's list**: the reading, getting to the lines, the compiler and node.

Nothing else. In particular, "+ and * don't mind the order" is not used, so it needn't be proven.
