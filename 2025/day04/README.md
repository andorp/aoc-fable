# 2025 Day 4: Printing Department. How many, proven with a list that is never built

**Puzzle.** Rolls of paper (`@`) lie on a grid. A forklift can access a roll if there are fewer than four rolls in the eight positions around it. How many rolls
can be accessed? In the example it is **13**.

Our input is a grid of 137 × 137 with 12,086 rolls. The Python reference ([`reference/part1.py`](reference/part1.py)) puts the rolls in a set, looks up the eight
positions around each, and gives **1533**.

**Plan.**

1. Write the rule about *positions*: what is at p, and what is at the eight positions around p.
2. Write down what "how many" means, for any property of anything.
3. Count in one walk over the rows, without looking up any position.
4. Prove that the walk's number is that "how many", for every grid and every test of the neighbours.

Today's ideas:

- **"How many" as a specification**: a list of exactly the things that have the property, none of them twice. The number is its length, and there is only one such number.
- **A program and its proof can work on different things.** The program carries a number. The proof carries the list of positions, and that list is never built.
- **The right list makes an index disappear**: rows that are missing, and a column that is counted from where the walk stands.

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §23 (erasure), §25 (recursion and the stack). Checked with the released fable 0.48.0.

## 1. The diagram

```fable
data Spot { Floor | Roll }
function mark(x : Spot) -> String = switch x { Floor => "."; Roll => "@"; }
function render(row : List<Spot>) -> String = joinWith("", map(mark, row))
data Diagram(text : List<String>) { MkDiagram(read : Read<List<Spot>>(render, text), erased grid : IsTrue(level(read.items))) }
```

The rows are read back as on [2026 Day 11](../../2026/day11/README.md) ([`lib/reading.fab`](../../lib/reading.fab)): `guess` turns every character into a spot and checks nothing, and
the rows are kept only if they print as the very lines of the input. An `x` is read as `Floor`, prints as `.`, and is refused. `grid` says that all rows are as long as the first.

**A trap for grids.** The earlier days split the text with `textLines`, which drops blank lines and the spaces around a line. On a grid that changes the puzzle: without a blank line in the
middle, the rows around it become neighbours, and without a leading space a row moves to the left. Printing back doesn't notice, since it compares with the lines *after* the split. So the library has a
stricter one now:

```fable
function exactLines(txt : String) -> List<String> = reverse(dropEmpty(reverse(map(noReturn, stringSplit(txt, "\n")))))
```

It drops only the `\r` at the end of a line and the empty lines at the end of the text. `cases/blank-line-inside` and `cases/leading-space` are refused.

## 2. The rule

The positions come from [`lib/grid.fab`](../../lib/grid.fab), where `nbP(p, d)` is the position next to p in direction d, or `None` above the top row and left of the left column. The eight around p are
in a new module, [`lib/around.fab`](../../lib/around.fab). A diagonal is two steps:

```fable
function andThen(o : Option<Pos>, d : Dir) -> Option<Pos> = switch o { None => None; Some(p) => nbP(p, d); }
function eight(p : Pos) -> List<Option<Pos>> =
  Cons(andThen(nbP(p, Up), Left), Cons(nbP(p, Up), Cons(andThen(nbP(p, Up), Right),
  Cons(nbP(p, Left), Cons(nbP(p, Right),
  Cons(andThen(nbP(p, Down), Left), Cons(nbP(p, Down), Cons(andThen(nbP(p, Down), Right), Nil))))))))
```

`around(g, p)` looks up what is there, and `passes(t, g, p)` says that there is an element at p which passes a test t of itself and its eight neighbours. The puzzle's part is the test:

```fable
function rolls(around : List<Option<Spot>>) -> Nat = switch around { Nil => Z; Cons(o, rest) => succIf(isRoll(o), rolls(rest)); }
function reachable(x : Spot, around : List<Option<Spot>>) -> Bool = switch x { Floor => false; Roll => natLt(rolls(around), four); }
function accessible(rows : List<List<Spot>>, p : Pos) -> Bool = passes<Spot>(reachable, rows, p)
```

The puzzle doesn't say what is next to a roll at the edge. Its second diagram does: the corner at the bottom left is marked `x`. A position off the grid is `None`, and `isRoll(None)` is `false`.

## 3. How many

```fable
data HowMany<A>(P : (A) -> Prop, n : Int) {
  MkHowMany(xs : List<A>, once : Distinct<A>[xs],
    only : (x : A, e : Elem<A>[x, xs]) -> P(x),
    every : (x : A, h : P(x)) -> Elem<A>[x, xs],
    size : Id<Int>[natToInt(lengthNat(xs)), n])
}
```

This is general, so it is in [`lib/howmany.fab`](../../lib/howmany.fab). Exactly n things have the property P if there is a list of n elements in which nothing is there twice (`once`), everything has the property (`only`), and
everything with the property is there (`every`). `Elem` and `Distinct` are from [`lib/elem.fab`](../../lib/elem.fab). Each field is needed: without `once` a roll could be counted twice, without `every` 0 would be right for every grid.

We could have written the specification as a loop over rows and columns. But then the reader would have to check that the loop visits everything, and only once, and that is a typical place for a mistake. `HowMany` doesn't mention rows or columns.

**Does it allow one number only?** Like `Largest` on [Day 3](../day03/README.md), that is a theorem:

```fable
erased function oneHowMany<A>(P : (A) -> Prop, n : Int, m : Int, a : HowMany<A>(P, n), b : HowMany<A>(P, m)) -> Id<Int>[n, m] =
```

Take two such lists. Everything in the first has the property, so it is in the second. Nothing is in the first twice, so the first isn't longer. The same holds the other way round, and the lengths are equal. "So it isn't longer" is the
pigeonhole principle, and it needs a proof:

```fable
erased function fits<A>(xs : List<A>, ys : List<A>, once : Distinct<A>[xs], all : (x : A, e : Elem<A>[x, xs]) -> Elem<A>[x, ys]) -> IsTrue(natLeq(lengthNat(xs), lengthNat(ys))) = switch xs {
  Nil => trivial;
  Cons(x, t) => fitsOne(x, t, ys, once, all, without(x, ys, all(x, Here)));
}
```

The first element x is somewhere in ys. `without` takes it out: what is left is one shorter and still has everything other than x. The rest of xs fits into that, because x isn't in it again. No equality test on A is needed, only the proofs.

The answer carries such a `HowMany`, erased:

```fable
function Accessible(rows : List<List<Spot>>) -> (Pos) -> Prop = (p : Pos) => IsTrue(accessible(rows, p))
data Answer(text : List<String>) { MkAnswer(d : Diagram(text), n : Int, erased ok : HowMany<Pos>(Accessible(rowsOf(text, d)), n)) }
```

## 4. The algorithm: three rows at a time

**The obvious way** runs the specification at every position. A row is a list, so looking up (r, c) takes r + c steps, and there are nine look-ups for each position. On our input that is fast enough, 0.15 s. With three times as many rows it takes 0.74 s: the
grid is three times as large, and the rows are further away.

With an `Array` each look-up is one step. But arrays live in `-{IO}->` code, which a type can't name, so then the answer would need a test at run time.

**The walk** needs no look-ups. To decide about a position one needs its row, the row above and the row below, and of those only three columns. So go along the three rows together, and keep what was in the column before:

```
 above:   a | u  u' …          a, b, d: the column before
 row:     b | x  m' …          x: the element to decide about
 below:   d | v  v' …
```

```fable
function lineCount<A>(t : (A, List<Option<A>>) -> Bool, a : Option<A>, b : Option<A>, d : Option<A>, us : List<A>, ms : List<A>, ds : List<A>, acc : Int) -> Int = switch ms {
  Nil => acc;
  Cons(x, rest) => switch us {
    Nil => switch ds {
      Nil => lineCount(t, None, Some(x), None, Nil, rest, Nil, addIf(t(x, ring<A>(a, None, None, b, nth<A>(rest, Z), d, None, None)), acc));
      Cons(v, dt) => lineCount(t, None, Some(x), Some(v), Nil, rest, dt, addIf(t(x, ring<A>(a, None, None, b, nth<A>(rest, Z), d, Some(v), nth<A>(dt, Z))), acc));
    };
    Cons(u, ut) => switch ds {
      Nil => lineCount(t, Some(u), Some(x), None, ut, rest, Nil, addIf(t(x, ring<A>(a, Some(u), nth<A>(ut, Z), b, nth<A>(rest, Z), d, None, None)), acc));
      Cons(v, dt) => lineCount(t, Some(u), Some(x), Some(v), ut, rest, dt, addIf(t(x, ring<A>(a, Some(u), nth<A>(ut, Z), b, nth<A>(rest, Z), d, Some(v), nth<A>(dt, Z))), acc));
    };
  };
}
function gridCount<A>(t : (A, List<Option<A>>) -> Bool, up : List<A>, rows : List<List<A>>, acc : Int) -> Int = switch rows {
  Nil => acc;
  Cons(m, rest) => switch rest {
    Nil => lineCount<A>(t, None, None, None, up, m, Nil, acc);
    Cons(n, more) => gridCount(t, m, rest, lineCount<A>(t, None, None, None, up, m, n, acc));
  };
}
```

- Each position costs the same small number of steps, so it is O(size) for the whole grid.
- The row above the first and the row below the last are `Nil`, and a place that isn't there is `None`.
- Both are loops: one expression, with the recursive call in tail position (§25). A row may be long and a grid may be high.
- The four arms say the same thing four times. In one line it would be "take `nth(us, Z)` and go on with `tailOf(us)`", and our first version was written so. It ran as fast, but not in the checker (section 6).
  That the arms do agree with the one line is a lemma, `lineNext`, with `Refl` in each of the four cases.
- The test t is a parameter. The walk knows nothing about rolls, and it would count the cells that live on in the Game of Life as well.

## 5. The proof

```fable
erased function countIs<A>(t : (A, List<Option<A>>) -> Bool, g : List<List<A>>) -> HowMany<Pos>((p : Pos) => IsTrue(passes<A>(t, g, p)), countPasses<A>(t, g)) =
```

For every test and every grid, the walk's number is the number of positions that pass. It needs a list of positions, and the walk has none. So the proof has a second function, which goes over the same rows and lists the positions:

```fable
function scanLine<A>(f : (Pos) -> Bool, r : Nat, c : Nat, ms : List<A>, tail : List<Pos>) -> List<Pos> = switch ms {
  Nil => tail;
  Cons(x, rest) => keepIf<Pos>(f(MkPos(r, c)), MkPos(r, c), scanLine(f, r, S(c), rest, tail));
}
```

It is mentioned only in proofs, so it never runs, and the optimized JavaScript doesn't have it. The theorem has three parts.

**The walk sees the right nine places.** `gridPass(t, Nil, g, r, c)` is what the walk decides at row r and column c:

```fable
erased function windowIs<A>(t : (A, List<Option<A>>) -> Bool, g : List<List<A>>, r : Nat, c : Nat) -> Id<Bool>[gridPass<A>(t, Nil, g, r, c), passes<A>(t, g, MkPos(r, c))] = switch r {
  Z => switch c { Z => Refl; S(k) => Refl; };
  S(q) => switch c { Z => Refl; S(k) => Refl; };
}
```

Four cases: at the top or not, at the left edge or not. In each the checker computes both sides, and they are the same nine look-ups. This is where a forgotten diagonal would show.

**The walk adds up the length of the scan's list.** `lineIs` and `gridIs` are inductions over the rows. Their hypothesis is that the window and the test agree at every column j, *counted from where the walk stands*:

```fable
    same : (j : Nat) -> Id<Bool>[winPass<A>(t, a, b, d, us, ms, ds, j), f(MkPos(r, shift(j, c)))])
```

One step further, the window at j is the old one at j + 1 (`winStep`, by computation), and `shift(j, S(c))` is `shift(S(j), c)` by computation too ([2026 Day 9](../../2026/day09/README.md)). So the next hypothesis is `(j) => trans(winStep(…, j), same(S(j)))`,
and the walk needs no equation about which part of the row is left.

**The list is the one that `HowMany` asks for.** `gridOnly`: the scan keeps a position only if it passes. `gridEvery`: a position that passes has an element, so the scan comes by. `gridOnce`: whatever the scan finds later is in a later row or further right, so it isn't the same position.

In the day's file the theorem is used once, and nothing is left to test:

```fable
function answerOf(erased text : List<String>, d : Diagram(text)) -> Answer(text) =
  MkAnswer(text, d, countPasses<Spot>(reachable, rowsOf(text, d)), countIs<Spot>(reachable, rowsOf(text, d)))
```

In the optimized JavaScript it is `return MkAnswer(d, countPasses(reachable, d.read.items));`.

## 6. Pinning the specification

The proofs say that the program meets the specification. The pins say that the specification is the puzzle's. The puzzle gives a second diagram, with an `x` on each roll that can be accessed, and the checker draws it from `accessible`, row by row:

```fable
const marks0 : Id<String>[marks(0, r0), "..xx.xx@x."] = Refl;
const marks9 : Id<String>[marks(9, r9), "x.x.@@@.x."] = Refl;
```

The eight positions are drawn as well, around the middle of a 3 × 3 grid and around its corner, and "fewer than four" is pinned on both sides of the bound:

```fable
const around11 : Id<String>[draw(eight(MkPos(S(Z), S(Z)))), "xxx x.x xxx"] = Refl;
const around00 : Id<String>[draw(eight(MkPos(Z, Z))), ".x. xx. ..."] = Refl;
const threeAround : IsTrue(reachable(Roll, someRolls(intToNat(3)))) = trivial;
const fourAround : IsTrue(not(reachable(Roll, someRolls(intToNat(4))))) = trivial;
```

The walk is run on the example too, and on nine rolls the whole way from the lines to the text:

```fable
const thirteen : Id<Int>[countPasses<Spot>(reachable, exampleRows), 13] = Refl;
const corners : Id<String>[shown(nineLines, answerOf(nineLines, nineRolls)), "4"] = Refl;
```

**A walk that was fast in node and slow in the checker.** We first pinned the whole way from the example's lines to the text `13`, and `fable check` took 146 s. All ten rows of the diagram together cost next to nothing, although `accessible` is the slow way
to compute and the walk is the fast one. To find the cause we wrote the walk once more without any proofs, and changed one thing at a time on grids full of rolls:

| Walk | 10 × 10 | 12 × 12 | 14 × 14 |
|---|---|---|---|
| goes on with `tailOf(us)`, `tailOf(ds)` | 3.5 s | 13.5 s | not run |
| takes `us` and `ds` apart with a `switch` first | 1.4 s | 1.4 s | 1.6 s |

With ten rows, the first walk's time almost doubles with every further column. The call hands `tailOf(us)` on as it is, the next one `tailOf(tailOf(us))`, and so on. A `switch` hands on the tail itself. (A profile of the checker shows over 80% of the time in one internal question about a value, whether anything in it is still unknown, and for that it goes through the whole nested expression each time. So the time grows in the same way with a test that ignores the neighbours.) In the real program this brought the
146 s down to 57 s. The row below was handed on in the same way, as `orNil(nth(rest, Z))`, and a `switch` there brought it to 15 s. Without that pin it is 7 s, and since `fable run` pays for each pin every time, we left it out and kept the two above.

## 7. Try breaking it

Each variant was checked with `fable check`. None compiled.

| Change | Result |
|---|---|
| "at most four" | `marks0`: `Id<String>["..xx.xxxx.", "..xx.xx@x."]` |
| off the grid counts as a roll | `marks0`: `Id<String>["..@@.@@@@.", "..xx.xx@x."]` |
| an empty spot can be accessed | `marks0`: `Id<String>["xxxxxxx@xx", "..xx.xx@x."]` |
| `eight` without a diagonal | `cannot unify … with Id<Bool>[gridPass<A>(t, Nil<A>, g, Z, Z), passes<A>(t, g, MkPos(Z, Z))]`, in `windowIs` |
| the walk without a diagonal, or with the roll itself among its neighbours (in one arm) | `cannot unify Id<Int>[lineCount<A>(…)…`, in `lineNext` |
| the row below stays one column behind | the same, in `lineNext` |
| the row above is never replaced | `cannot unify Id<Int>[gridCount<A>(…)…`, in `gridNext` |
| the rows above and below change places | the same, in `gridNext` |
| the last row is skipped | the same, in `gridNext` |
| the walk starts at 1 | `cannot unify Id<Int>[0+natToInt(…), gridCount<A>(t, Nil<A>, g, 0)] with Id<Int>[natToInt(…), countPasses<A>(t, g)]` |
| one more in the answer | `cannot unify HowMany<Pos>(…, countPasses<Spot>(…)) with HowMany<Pos>(…, countPasses<Spot>(…)+1)` |
| print one more | `cannot unify Id<String>[showInt(answer.n), showInt(n)] with Id<String>[shown(text, answer), showInt(n)]`, in `printed` (shown once the pin `corners` is deleted: it fails as well, and hides this one) |
| accept rows of any length | `cannot unify Truth with IsTrue(level(read.items))` |
| `HowMany` without `once`, `only` or `every` | `` `HowMany` has no field every ``, in `sameLength` |

Changing the places of the rows above and below would be harmless for this puzzle, since only the number of rolls counts. It is refused because the theorem is about every test, and a test may ask what is above.

With "at most four" the answer for our input would be 3,865, because 2,332 rolls have exactly four around them.

## 8. Running it

```
fable run 2025/day04/part1.fab 2025/day04/example      # 13
fable run 2025/day04/part1.fab 2025/day04/input        # 1533
scripts/run.sh 2025 4                                  # both JavaScript builds, timed
python3 2025/day04/reference/part1.py 2025/day04/example --trace   # the diagram with the x marks
python3 2025/day04/reference/sweep.py                  # 300 random diagrams
```

Times with the plain build in node, start-up included, the best of three runs:

| Grid | walk | Python, a set of positions |
|---|---|---|
| ours, 137 × 137 | 0.04 s | 0.03 s |
| 1,370 rows of 137 | 0.13 s | 0.25 s |
| 137 rows of 1,370 | 0.15 s | 0.27 s |
| 1,370 × 1,370 | 0.81 s | 3.2 s |
| one row of 93,845 | 0.09 s | 0.12 s |
| one column of 93,845 | 0.16 s | 0.14 s |

The optimized build takes about the same. The larger grids are our input repeated. The answer isn't multiplied by the same factor, since rolls at a seam get new neighbours: ten times the rows give 14,529.

[`results.md`](results.md) has every case three ways: all agree. The sweep compared 300 diagrams with the reference, 15,104 rolls, of them 1,525 with exactly three rolls around them and 1,560 with exactly four, with no wrong answer and no refusal.

## What is *not* proven

- **The specification**: `eight` with `nb`, `isRoll`, `rolls`, `reachable`, `HowMany` with `Elem` and `Distinct`, and `render` say what the puzzle says. They are short, and pinned on its diagrams.
- **That the printer is unambiguous**: no two rows print as the same line. That needs facts about `strcat` on unknown strings, which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines`.
- **The compiler** and node.
