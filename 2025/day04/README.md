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

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §23 (erasure), §25 (recursion and the stack). Written for the released fable 0.48.0, checked with 0.48.1.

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
function rolls(around : List<Option<Spot>>) -> Nat = tally<Option<Spot>>(isRoll, around)
function reachable(x : Spot, around : List<Option<Spot>>) -> Bool = switch x { Floor => false; Roll => natLt(rolls(around), four); }
function accessible(rows : List<List<Spot>>, p : Pos) -> Bool = passes<Spot>(reachable, rows, p)
```

`tally` ([`lib/list.fab`](../../lib/list.fab)) counts the elements that pass a test. The puzzle doesn't say what is next to a roll at the edge. Its second diagram does: the corner at the bottom left is marked `x`. A position off the grid is `None`, and `isRoll(None)` is `false`.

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
  MkAnswer(d, countPasses<Spot>(reachable, rowsOf(text, d)), countIs<Spot>(reachable, rowsOf(text, d)))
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

[`results.md`](results.md) has every case three ways: all agree. The sweep compared 300 diagrams with the reference, 17,898 rolls, of them 1,690 with exactly three rolls around them and 2,132 with exactly four, with no wrong answer and no refusal.

## What is *not* proven

- **The specification**: `eight` with `nb`, `isRoll`, `rolls`, `reachable`, `HowMany` with `Elem` and `Distinct`, and `render` say what the puzzle says. They are short, and pinned on its diagrams.
- **That the printer is unambiguous**: no two rows print as the same line. That needs facts about `strcat` on unknown strings, which the release doesn't have.
- **Getting to the lines**: reading the file, and `exactLines`.
- **The compiler** and node.

# Part 2: remove them all

**Puzzle.** A roll that can be accessed can also be removed. Then others may become accessible, and so on, until no roll can be accessed. How many are removed in total? In the
example it is **43**, and for our input **9206**.

The puzzle removes all accessible rolls at once, then looks again: 13, 12, 7, 5, 2, 1, 1, 1, 1. But it says that this is "one way you could remove as many rolls of paper as possible". What about the other ways? Could an unlucky
order get stuck earlier?

**Plan.**

1. Say what a *way* is: a list of rolls, each of them accessible when its turn comes.
2. Prove that the order doesn't matter: every way that goes on until it is stuck removes the same rolls.
3. Find the round in which each roll goes, with fast code that nobody has to trust.
4. Test these rounds in one walk over the grid, and prove that rounds which pass the test are a way, and end stuck.

Today's ideas:

- **The order doesn't matter, as a theorem about any rule** with two properties. The rolls are only one case.
- **A specification by its steps**: "keep going until nothing can go" without saying in which order.
- **A global claim from a local test**: each position looks at its eight neighbours once, and that settles what happens over 83 rounds.

## 9. The specification

```fable
prop Legal<A>(can : (List<A>, A) -> Prop)[gone : List<A>] {
    Untouched -> Legal<A>(can)[Nil]
  | Take<x : A, gone : List<A>>(ok : can(gone, x), rest : Legal<A>(can)[gone]) -> Legal<A>(can)[Cons(x, gone)]
}
function Stuck<A>(can : (List<A>, A) -> Prop, gone : List<A>) -> Prop = (x : A, h : can(gone, x)) -> Absurd
data Removed<A>(can : (List<A>, A) -> Prop, n : Int) {
  MkRemoved(gone : List<A>, legal : Legal<A>(can)[gone], stuck : Stuck<A>(can, gone), size : Id<Int>[natToInt(lengthNat(gone)), n])
}
```

This is in a new module, [`lib/removal.fab`](../../lib/removal.fab), and knows nothing about paper. `can(gone, x)` is the rule: can x be removed when the things in `gone` are gone? A derivation of `Legal` is a way to remove them one by one, and
`Stuck` is "Stop once no more rolls of paper are accessible".

The grid never changes. What changes is the list `gone`, and the day says what is at a position then:

```fable
function left(rows : List<List<Spot>>, gone : List<Pos>, p : Pos) -> Option<Spot> = posIn(p, gone) ? Some(Floor) : atPos<Spot>(rows, p)
function nearby(rows : List<List<Spot>>, gone : List<Pos>, p : Pos) -> List<Option<Spot>> = map<Option<Pos>, Option<Spot>>(leftBy(rows, gone), eight(p))
function removable(rows : List<List<Spot>>, gone : List<Pos>, p : Pos) -> Bool = passAt<Spot>(reachable, left(rows, gone, p), nearby(rows, gone, p))
```

`reachable` is part 1's rule, used once more. With nothing gone, `removable` is part 1's `accessible`, for every grid (`asPart1`, with `Refl` in each of four cases). As code this would be hopeless: 9,206 removals, each with a search
through the list for nine positions. It never runs, except on the example, in the checker.

## 10. The order doesn't matter

Two properties of the rule are enough:

```fable
function Once<A>(can : (List<A>, A) -> Prop) -> Prop = (gone : List<A>, x : A, h : can(gone, x), e : Elem<A>[x, gone]) -> Absurd
function Grows<A>(can : (List<A>, A) -> Prop) -> Prop =
  (gone : List<A>, more : List<A>, x : A, sub : (y : A, e : Elem<A>[y, gone]) -> Elem<A>[y, more], h : can(gone, x)) -> Or(Elem<A>[x, more], can(more, x))
```

`Once`: nothing goes twice. `Grows`: if more is gone, what could go can still go, unless it is gone itself. Then take any legal way, and one that is stuck. **Everything in the first is also in the second** (`allGone`):

- Go through the first way from its start. By induction all things removed before x are gone in the second way too.
- x could go when only those were gone. By `Grows` it is gone in the second way, or it could go now. But nothing can go now, because the second way is stuck.

So no way removes more than a stuck one (`mostRemoved`), and two stuck ways remove equally many, with the pigeonhole principle of part 1:

```fable
erased function oneRemoved<A>(can : (List<A>, A) -> Prop, once : Once<A>(can), grows : Grows<A>(can), n : Int, m : Int, a : Removed<A>(can, n), b : Removed<A>(can, m)) -> Id<Int>[n, m] =
```

For the rolls, `once` holds because a removed roll is an empty spot. `grows` is the sentence "fewer rolls around can't hurt". A neighbour that is still there when more is gone was there before, so a count of neighbours can only go down.
That is a lemma about counting with two tests, `tallyLeq`:

```fable
erased function tallyLeq<C, A, B>(f : (A) -> Bool, g : (B) -> Bool, u : (C) -> A, v : (C) -> B, os : List<C>, imp : (o : C) -> (h : IsTrue(f(u(o)))) -> IsTrue(g(v(o))))
    -> Id<Bool>[natLeq(tally<A>(f, map<C, A>(u, os)), tally<B>(g, map<C, B>(v, os))), true] = switch os {
```

It is used three times today: for `grows`, and for both halves of the test in section 12. That is why `rolls` became a `tally`: one counting function with the test as a parameter. With two different recursive functions the checker doesn't come back
from comparing them on an unknown list (2026 Day 11 part 2).

The same theorem would hold for tasks that wait for other tasks, or for a graph from which one removes the vertices with fewer than k neighbours.

## 11. The algorithm

**The puzzle's way** looks at the whole grid in every round. Our input needs 83 rounds, so that is at most 83 · 18,769 · 8 ≈ 12.5 million looks at a neighbour. In plain JavaScript it takes 0.07 s. *That is fast enough*, and for this input nobody needs more.

But the number of rounds depends on the grid. Two full rows of n rolls lose the two columns at their ends in each round, so they take n / 2 rounds, and each round looks at everything:

| Two full rows of | rounds | round by round, plain JavaScript | our program |
|---|---|---|---|
| 5,000 | 2,500 | 1.98 s | 0.10 s |
| 20,000 | 10,000 | 31.7 s | 0.21 s |

**The worklist** looks only where something has changed. Count the neighbours of every roll once. When a roll goes, each of its neighbours has one less. The neighbour whose count comes down from four to three goes in the next round:

```fable
  while (!isEmptyList(wave)) {
    round = inc(round);
    let next : List<Int> = Nil;
    for (p of wave) {
      for (s of steps) {
        const n = arrayGetOr(near, p + s, -1)!;
        if (n > 4) { arraySet(near, p + s, n - 1)!; }
        if (n === 4) { arraySet(near, p + s, -1)!; arraySet(fates, p + s, Goes(round))!; next = Cons(p + s, next); }
      }
    }
    wave = next;
  }
```

Each roll goes at most once and then looks at eight neighbours: O(size), for any number of rounds. It is the technique of a topological sort, and of peeling a graph. Two details:

- A roll that goes gets the count −1, so it can't go a second time. Exactly `=== 4` finds the moment when the count passes the bound, and it passes only once.
- The arrays have a border of one empty position on each side. Then p + s is never outside, and the last column isn't next to the first one of the next row.

This is effectful code with arrays, so no type can speak about it. We prove nothing about it. Its result is a hint: the round of each roll, and the number of rounds.

```fable
data Fate { Stays | Goes(round : Bin) }
```

## 12. The test

The hint is laid over the grid with `labelGrid` (2026 Day 10), which is proven to leave the grid as it is. Then one walk asks every position:

```fable
function fits(end : Bin, s : Spot, r : Option<Bin>, ns : List<Option<Cell>>) -> Bool = switch s {
  Floor => isNone(r);
  Roll => switch r {
    None => natLeq(four, tally<Option<Cell>>(stays, ns));
    Some(b) => both(binLt(b, end), natLt(tally<Option<Cell>>(waits(b), ns), four));
  };
}
```

- An empty spot has no round.
- A roll that stays has at least four neighbours that stay.
- A roll that goes in round b has fewer than four neighbours that are still there: rolls that stay, or go in round b or later.

The walk is `allPass`, part 1's walk with "do all pass" in place of "how many pass" ([`lib/around.fab`](../../lib/around.fab)), and `allPassAt` reads it back at every position. The rounds are binary numbers (`Bin`, 2026 Day 8). There can be thousands, and each is
compared with eight others: as a `Nat`, round 10,000 would be 10,000 constructors. `binLt` with its proof `binLtSound` is new in [`lib/bin.fab`](../../lib/bin.fab).

**The test asks for less than the worklist finds.** It doesn't ask that a roll goes as early as it can. A worklist that counts 0, 2, 4, … passes as well, and gives the same number. The theorem of section 10 says why.

## 13. A schedule that passes can be carried out

The test is local, and the claim is about everything that happens. Between them is an induction over the rounds, again for any rule:

```fable
data Rounds<A>(can : (List<A>, A) -> Prop, when : (A) -> Option<Nat>, k : Nat) {
  MkRounds(gone : List<A>, legal : Legal<A>(can)[gone],
    only : (x : A, e : Elem<A>[x, gone]) -> IsTrue(goneBy(when(x), k)),
    every : (x : A, h : IsTrue(goneBy(when(x), k))) -> Elem<A>[x, gone])
}
```

After k rounds there is a legal way, and what is gone is exactly what has a round below k. For the next round `rounds` needs to know one thing, `Ready`: with exactly the earlier rounds gone, each thing of round k can go. The day proves it from the test:
a neighbour that isn't gone has no round below b, so it is one of those that `waits(b)` counts.

The things of one round all go *at once*, but `Legal` takes them one by one. `legalAll` bridges that, with `Grows`: each could go at the start of the round, so it can still go after some of the others.

After the last round nothing can be removed (`stuckAt`). A roll that isn't gone has no round, so it has four neighbours without a round, and these aren't gone either. And the number:

```fable
function goes(x : Cell, ns : List<Option<Cell>>) -> Bool = switch x { MkLabelled(s, l) => isSome(fateOf(l)); }
```

The program counts these with part 1's `countPasses`. Part 1's theorem says that this is how many there are, and the list `gone` has the same elements. `carriedOut` puts it together, and the answer carries it, erased:

```fable
data Answer(text : List<String>) { MkAnswer(d : Diagram(text), n : Int, erased ok : Removed<Pos>(Removable(rowsOf(text, d)), n)) }
function answerOf(erased text : List<String>, d : Diagram(text), end : Bin, plan : Planned(rowsOf(text, d))) -> Option<Answer(text)> =
  whenTrue(allPass<Cell>(inTime(end), plan.g), (ok) => Some(MkAnswer(d, countPasses<Cell>(goes, plan.g), carriedOut(rowsOf(text, d), plan.g, plan.same, end, ok))), None)
```

In the plain JavaScript, `return whenTrue(allPass(inTime(end), plan.g), (ok) => Some(part2$m$MkAnswer(d, countPasses(goes, plan.g))), None);`. The list of removed rolls and the order in which they go are nowhere.

Two theorems say what the number is. Whichever way somebody removes rolls until the end, the text printed is the number of them (`printed`). And no way removes more (`noneMore`).

## 14. "Not a named definition"

The refusal that cost most time today was this one, for a proof that uses a hypothesis `same : (p : Pos) -> …`:

```
totality error: `same` is applied in an `erased` argument but is not a named definition (it is a parameter or a projected local), so the checker cannot prove it total
```

We have met it before, on 2026 Days 9 and 12 and on Day 3. Today we wrote nine small files with `ih : (n : Nat) -> IsTrue(natLeq(n, Z))`, to see where `ih(n)` may be written:

| Where | |
|---|---|
| an argument of a lemma, `use(n, ih(n))`; also in an arm of a `switch` on a `Nat` | accepted |
| an arm of a `switch` on a proof of a `prop`: as its result, or in an argument | refused |
| the same arm, under a lambda: `InL(e) => (u) => use(n, ih(n))` | accepted |
| an argument of a lemma that returns a function, returned as it is: `later(n, ih(n))` | refused |
| the same, with the last argument written out: `(b) => later(n, ih(n))(b)` | accepted |

So there are two ways out, and both only move the application under a lambda. For "or" we put the first one in the library. `orCase` takes the two arms as functions:

```fable
erased function orCase<A : Prop, B : Prop, C : Prop>(o : Or(A, B)) -> (f : (a : A) -> C) -> (g : (b : B) -> C) -> C = switch o { InL(a) => (f) => (g) => f(a); InR(b) => (f) => (g) => g(b); }
```

The third place is a constructor of a `prop` with a hypothesis in its fields. There one writes the constructor once more as a lemma (`freeOf` for `MkFree`).

## 15. Pinning the specification

The puzzle draws the grid after each step. For the second step the checker draws it from `removable`, with the thirteen rolls of the first step gone:

```fable
const next0 : Id<String>[next(0), ".......x.."] = Refl;
const next9 : Id<String>[next(9), "....@@@..."] = Refl;
```

And the rounds of the puzzle's nine steps go through the test and the count, so the two of them are known to accept the example's own answer:

```fable
const total : Id<Int>[countPasses<Cell>(goes, examplePlan.g), 43] = Refl;
```

`fable check` takes 30 s. Without pins it is 13 s, the drawing adds 7 s, and the schedule 10 s.

## 16. Try breaking it

A weaker test must break the proof, and each of these does:

| Change | Result |
|---|---|
| an empty spot may have a round | `coverage error: switch is not exhaustive: missing case trivial`, in `timedRoll` |
| rolls that stay aren't tested | `cannot unify IsTrue(fits(end, Roll, None<Bin>, ns)) with IsTrue(natLeq(four, …))`, in `enoughAt` |
| a roll that stays counts all rolls around it, also those that go | `cannot unify IsTrue(stays(cell)) with IsTrue(both(isRoll(…), isNone<Bin>(roundOf(cell))))`, in `staysBy` |
| a round may be after the end | `cannot unify IsTrue(fits(end, Roll, Some<Bin>(b), ns)) with IsTrue(both(binLt(b, end), …))`, in `timedRoll` |
| four neighbours may still be there | the same |
| rolls of the same round count as gone | `cannot unify IsTrue(binLt(s, b) ? false : true) with IsTrue(notBefore(Some<Bin>(s), b))`, in `notBeforeOf` |
| no test | `cannot unify Truth with IsTrue(allPass<Cell>(inTime(end), plan.g))` |
| one more in the answer | `cannot unify Removed<Pos>(…, countPasses<Cell>(goes, plan.g)) with Removed<Pos>(…, countPasses<Cell>(goes, plan.g)+1)` |
| print one more | `cannot unify Id<String>[showInt(answer.n), showInt(n)] with Id<String>[shown(text, answer), showInt(n)]`, in `printed` |
| `removable` doesn't look whether the roll itself is gone, or whether its neighbours are | `cannot unify …`, in `freeAt` and in `stillThere` |
| `Removed` without `stuck` | `` `Removed` has no field stuck ``, in `oneRemoved` |

A wrong worklist compiles, since nothing is claimed about it. These were run on the example, the input and two of the cases:

| Change | Result |
|---|---|
| go when the count comes down to four; stop after the first wave; don't count the rounds; don't store the new count; forget one of the eight neighbours; say that there is one round fewer | `refused: the schedule doesn't pass its test`, on all four |
| no border around the arrays | 43 on the example, refused on the other three |
| count the rounds 0, 2, 4, …; say that there is one round more | the right answer: it is a schedule too |

## 17. Running it

```
fable run 2025/day04/part2.fab 2025/day04/example      # 43
fable run 2025/day04/part2.fab 2025/day04/input        # 9206
scripts/run.sh 2025 4 2                                # both JavaScript builds, timed
python3 2025/day04/reference/part2.py 2025/day04/example --trace    # the puzzle's nine diagrams
python3 2025/day04/reference/part2.py 2025/day04/example --rounds   # the round of each roll
```

Times with the plain build in node, start-up included, the best of three runs (round by round: of two; the last two rows: one run):

| Grid | rounds | our program | round by round, plain JavaScript |
|---|---|---|---|
| ours, 137 × 137 | 83 | 0.11 s | 0.07 s |
| 1,370 rows of 137 | 83 | 0.52 s | 0.47 s |
| 1,370 × 1,370 | 83 | 3.9 s | 4.3 s |
| full, 400 × 400 | 1 | 0.38 s | 0.07 s |
| two full rows of 20,000 | 10,000 | 0.21 s | 31.7 s |
| one row of 93,845 | 1 | 0.35 s | not timed |
| one column of 93,845 | 1 | 0.40 s | not timed |

The optimized build takes about the same. A large full square is not a hard case: only its four corners go. In a profile of the run with 1,370 rows, the worklist is the largest item, 0.15 s.

The sweep compared the same 300 diagrams with the reference, with no wrong answer and no refusal. In 26 of them it takes ten rounds or more, and in 36 some rolls go and some stay. The reference also emptied 249 of them one roll at a time in a random order: always the same number.
[`results.md`](results.md) has every case three ways, and all agree.

## What is *not* proven, for part 2

- **The specification**: part 1's, and `left`, `removable`, `Legal`, `Stuck` and `Removed`. The second of the puzzle's steps is drawn from it.
- **That the worklist finds a schedule that passes.** If it didn't, the program would refuse, and print no number. The sweep and the cases have no such input.
- **The running time**: that the worklist is linear is an argument in this text. The times above are the evidence.
- **Getting to the lines**, the printer, **the compiler** and node, as in part 1.
