# Day 11: Sprawling Warehouse. A parser that needn't be right

**Puzzle.** A computer has one register, `acc`. Its software is a list of instructions,
`acc = acc + X` or `acc = X - acc`, each with at most one condition, `if acc < Y` or
`if acc > Y`. Start with the item number, 2026, run the list once from top to bottom, and report
`acc`. The example ends at **3545**.

Our input has 166 instructions, with numbers up to 15 digits. The Python reference
([`reference/part1.py`](reference/part1.py)) doesn't interpret anything: both halves of a line are
valid Python, so after a strict syntax check Python runs the puzzle's own text. It gives
**136497791**.

**Plan.**

1. Write the machine as data and a step function. That is the specification, and it is also the
   program: one pass over the list is as fast as it gets.
2. Put the proof where the risk is, in *reading* the input. The parser isn't trusted: what it read
   must **print back** as the input, line by line, or the program refuses.
3. Pin the trusted part, the meaning and the spelling of an instruction, to the puzzle's own
   worked sentences at compile time.

Today's ideas:

- **When the specification is fast enough, run it.** The earlier days certify a clever algorithm
  against a slow or unrunnable rule. Here there is no second algorithm, so a certificate about the
  number would only compare `run` with itself.
- **Certified parsing by printing back.** A printer is a few obvious lines, a parser isn't. If
  the printer is the grammar, the parser becomes a hint like any other.

On the FableScript side: a generic library module, [`lib/reading.fab`](../../lib/reading.fab), and
strings that compute in types. Hitchhiker sections: §5 (`data`, `switch`), §7 (conversion by
evaluation), §9 (`Prop`), §23 (erasure), §25 (tail calls). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The machine

| The puzzle says | The code |
|---|---|
| "a single register called the accumulator" | the state is one `Int` |
| "`acc = acc + X`", "`acc = X - acc`" | `data Op { Add(x : Int) \| SubFrom(x : Int) }` |
| "a single conditional expression", "one of two forms" | `data Cond { Always \| Less(y : Int) \| Greater(y : Int) }` |
| "only run if the accumulator's value is less than Y" | `holds`, `step` |
| "execute each instruction from top to bottom" | `run` |

```fable
data Instr { MkInstr(op : Op, cond : Cond) }
function apply(op : Op, acc : Int) -> Int = switch op { Add(x) => acc + x; SubFrom(x) => x - acc; }
function holds(c : Cond, acc : Int) -> Bool = switch c { Always => true; Less(y) => acc < y; Greater(y) => acc > y; }
function step(i : Instr, acc : Int) -> Int = holds(i.cond, acc) ? apply(i.op, acc) : acc
function run(prog : List<Instr>, acc : Int) -> Int = switch prog { Nil => acc; Cons(i, rest) => run(rest, step(i, acc)); }
```

The types rule out what the puzzle rules out: no third kind of instruction, no second condition,
no `<=`. `Int` is the right number type here, not `Nat`: the accumulator goes negative on the
example already (1538 − 2026 = −488). `Int` is a BigInt, so nothing overflows.

**The algorithm** is the simulation, O(n) for n instructions. `run`'s body is a single expression
with the recursive call in tail position, so it compiles to a `while` loop (§25).

## 2. Reading the input, without trusting the parser

Most days so far list parsing under "What is *not* proven". A parser that swaps two fields gives a
wrong program and then, faithfully, a wrong answer. Day 1 had the cure for a single number:
`parseIntStr` reads a non-digit as 0, so `parseId` accepts a number only if it prints back as the
text. Today the whole input is read that way.

**The printer is the grammar.** It says how an instruction is written:

```fable
function renderOp(op : Op) -> String = switch op {
  Add(x) => strcat("acc = acc + ", showInt(x));
  SubFrom(x) => strcat("acc = ", strcat(showInt(x), " - acc"));
}
function renderCond(c : Cond) -> String = switch c {
  Always => "";
  Less(y) => strcat(" if acc < ", showInt(y));
  Greater(y) => strcat(" if acc > ", showInt(y));
}
function render(i : Instr) -> String = strcat(renderOp(i.op), renderCond(i.cond))
```

**The parser is a guess.** It looks at the words at fixed places and answers for any text at all.
It returns an `Instr`, not an `Option<Instr>`, and checks nothing:

```fable
function guessFrom(ws : List<String>) -> Instr = MkInstr(
  eq(word(ws, 3), "+") ? Add(parseIntStr(word(ws, 4))) : SubFrom(parseIntStr(word(ws, 2))),
  eq(word(ws, 7), "<") ? Less(parseIntStr(word(ws, 8))) : (eq(word(ws, 7), ">") ? Greater(parseIntStr(word(ws, 8))) : Always))
```

**The test and the value that carries it** are generic, in `lib/reading.fab`:

```fable
function printsAs<A>(render : (A) -> String, xs : List<A>, text : List<String>) -> Bool = switch xs {
  Nil => switch text { Nil => true; Cons(l, rest) => false; };
  Cons(x, more) => switch text {
    Nil => false;
    Cons(l, rest) => eq(render(x), l) ? printsAs(render, more, rest) : false;
  };
}
data Read<A>(render : (A) -> String, text : List<String>) {
  MkRead(items : List<A>, erased ok : IsTrue(printsAs<A>(render, items, text)))
}
```

A value of type `Read<Instr>(render, lines)` is a list of instructions together with a proof that
it prints as `lines`. The type names both the printer and the text, so a reading of other lines, or
under another printer, has another type. `keepRead` builds it with `whenTrue`, the only place the
proof comes from, and `readBack` runs the guess on every line first:

```fable
function software(lines : List<String>) -> Option<Read<Instr>(render, lines)> = readBack<Instr>(render, guess, lines)
```

What this buys:

- **No error handling in the parser.** `5x7` is read as 507 and prints as `507`. `007`, `-0`, `+5`,
  a double space, a trailing word, a second condition, `<=`: each is read as *something* that
  prints differently, and the line is refused. `cases/` has a file for each.
- **It costs one pass** over the text. `showInt` is quadratic in the digits of a number, which is
  nothing at 15 digits: 3,462 digits take 25 ms and 6,924 take 100 ms. It also recurses once per
  digit, so a number of about 8,000 digits overflows node's stack. That is a crash, not a refusal, and
  still not a wrong answer.
- **The list is right as a whole**, not only line by line: a missing or an extra line fails too.

The module also proves what the test means at each position, so that a later proof can use a reading:

```fable
erased function printsAt<A>(render : (A) -> String, xs : List<A>, text : List<String>, k : Nat)
    -> (h : IsTrue(printsAs<A>(render, xs, text))) -> IsTrue(samePrint<A>(render, nth<A>(xs, k), nth<String>(text, k))) = switch xs {
```

In words: for every k, the k-th item prints as the k-th line, or both lists have ended. It is an
induction over both lists, with `andL` for the first line and `andR` for the rest. Today's answer
doesn't use it. It is there as a check on the test itself: a `printsAs` that skips a line no
longer proves it (section 5).

## 3. The answer

```fable
function location(erased lines : List<String>, r : Read<Instr>(render, lines), item : Int) -> Int = run(r.items, item)
```

`location` takes a reading, so the only instructions it can run are the input's. `lines` only
states the type, so it is `erased`, and so is the proof. The optimized JavaScript is

```js
const MkRead = (items) => ({ tag: "MkRead", items });
function location(r, item) {
  return run(r.items, item);
}
```

The result is a plain `Int`. A proof-carrying answer would hold an `Id<Int>[run(…), n]`, built by
`Refl`: it would restate the definition. What checks this one line is the next section.

## 4. Pinning the trusted part

Two things are left to trust: what an instruction *does* (`step`) and how it is *written*
(`render`). The puzzle has a worked sentence for nearly every rule, and the checker can run them:

```fable
const eleven : Id<Int>[step(MkInstr(Add(0 - 3), Always), 11), 8] = Refl;
const eight : Id<Int>[step(MkInstr(SubFrom(93), Always), 8), 85] = Refl;
const ninety : Id<Int>[step(MkInstr(Add(10), Less(100)), 90), 100] = Refl;
const hundred : Id<Int>[step(MkInstr(Add(10), Less(100)), 100), 100] = Refl;
```

`hundred` matters most. It is the puzzle's "if the same instruction were run a second time, it
would do nothing": 100 is not less than 100. **The input can't tell `<` from `<=`**: no comparison on its
run is between equal numbers (`reference/part1.py --trace` marks them), and none on the example's
either. With `<=` and no pins, both answers come out right:

```
3545
136497791
```

A right answer says little about a rule the input never exercises. For `>` the puzzle has no
worked sentence, so we pin both sides of the bound ourselves (`atBound`, `aboveBound`).

For the spelling, the example is written twice: the puzzle's text as `exampleLines`, and by hand the
twelve instructions it stands for, which cover all six shapes of a line. `exampleRead` is a whole
`Read<Instr>(render, exampleLines)`, and its proof is `trivial`: the checker prints the twelve
instructions and compares. This works because `strcat`, `showInt` and `eq` on strings compute in
types. (`stringSplit` doesn't in this release, so `guess` can't be pinned this way. It needn't be.)

```fable
const exampleAnswer : Id<Int>[location(exampleLines, exampleRead, pi), 3545] = Refl;
const otherAnswer : Id<Int>[location(exampleLines, exampleRead, 11), 2427] = Refl;
```

## 5. Try breaking it

Each variant was checked and, if it compiled, run. The last column says what caught it.

| Change | Result | Caught by |
|---|---|---|
| `acc <= y` for `acc < y` | `cannot unify … (that is, Id<Int>[110, 110], …) with … (that is, Id<Int>[110, 100], …)` at `hundred` | the checker (a pin; nothing else would) |
| `acc >= y` for `acc > y` | the same at `atBound` | the checker (a pin; nothing else would) |
| `acc - x` for `x - acc` | `… Id<Int>[-85, 85] …` at `eight` | the checker (a pin) |
| `software` skips the test and hands in `trivial` | `cannot unify Truth with IsTrue(printsAs<Instr>(render, map<String, Instr>(guess, lines), lines))` | the checker |
| `location(Nil, r, n)`: a reading of other lines | `cannot unify Read<Instr>(render, Cons<String>(l, rest)) with Read<Instr>(render, Nil<String>)` | the checker |
| `printsAs` doesn't compare the line | `cannot unify IsTrue(printsAs<A>(…)) with IsTrue(both(eq(render(x), l), …))` in `printsAt` | the checker (the lemma) |
| `printsAs` accepts missing instructions | ``coverage error: switch is not exhaustive: missing case trivial`` in `printsAt`; also `noneMissing` | the checker |
| `guess` swaps `<` and `>`, mixes up the operands, or drops a condition | `refused: a line is not an instruction` | the certificate |
| `guess` **and** `render` swap `<` and `>` | `cannot unify Truth with IsTrue(printsAs<Instr>(render, …, exampleLines)) (that is, Absurd, …)` | the checker (a pin) |
| `run` from bottom to top | `… Id<Int>[2201, 3545] …` at `exampleAnswer` | the checker (a pin) |
| `location` adds 1 | `… Id<Int>[3546, 3545] …` at `exampleAnswer` | the checker (a pin) |
| `location` ignores the item number and uses 2026 | `… Id<Int>[3545, 3545] …` at `otherAnswer` | the checker (a pin) |

The last one was a gap. The first version pinned only item 2026, and `run(r.items, pi)` compiled
and answered correctly. `otherAnswer` closes it: **a pin must vary every argument**, or it can't see
that one is ignored.

When an example fails, look further: for the "missing instructions" variant `fable check 2026/day11/part1.fab`
reports only `noneMissing`, and the broken lemma in the imported module shows up when that module is
checked by itself.

## 6. Running it

```
fable run 2026/day11/part1.fab 2026/day11/example       # 3545
fable run 2026/day11/part1.fab 2026/day11/input         # 136497791
fable run 2026/day11/part1.fab 2026/day11/input 11      # another item number
fable run 2026/day11/part1.fab -- 2026/day11/input -7   # a negative one needs --
scripts/run.sh 2026 11                                  # both JavaScript builds, timed
python3 2026/day11/reference/sweep.py                   # random software against the reference
```

Both bundles take under 40 ms on the input, most of it node starting. The input repeated 1,000 times
(166,000 instructions) takes 0.7 s, and no recursion grows the stack. [`results.md`](results.md) has
every case three ways: all agree. The sweep's thresholds sit at or next to the accumulator's value,
so its 300 programs make 1,526 comparisons of equal numbers, the ones the input never makes.

## What is *not* proven

- **The specification**: `step`, `run` and `render` mean what the puzzle says. They are short, and
  pinned on every worked sentence and the whole example.
- **That the printer is unambiguous**: no two different programs print as the same text. If two
  did, the proof would accept either. `render` starts each shape differently and prints numbers in
  decimal, but a proof would need facts about `strcat` and `showInt` on unknown strings and numbers,
  and the release has none (they are primitives to the checker, or recurse by division).
- **Getting to the lines**: reading the file, splitting it at newlines, trimming each line and
  dropping blank ones (`textLines`), and the program's arguments. The proof is about the lines that
  come out.
- **The compiler** and node.

---

# Part 2: every location ID

**Puzzle.** The software was misread. It takes a *location ID* and returns the *item number* stored
there. Location IDs are integers, and they can be negative. How many of them produce item number
2026? The example has exactly **40**. Our input has **196886279602930**.

So part 1's machine stays, and the question turns around: count the solutions x of
`run(prog, x) = 2026`, over all the integers.

**Plan.**

1. The specification is a census: a list that has every location ID producing 2026, only those,
   and none twice. The answer is its length.
2. Write that list down as a total function, by undoing the software from the last instruction to
   the first. Prove it is a census. Never run it: it has 2 · 10¹⁴ elements.
3. Compute its length another way, forwards, with a step function of about a hundred jumps. Prove
   by induction on the software that this number is the length.

Today's ideas, for part 2:

- **A specification that can't be run at all.** Earlier days ran the specification as a run-time
  check. This one exists only in types, and a theorem ties the fast program to it. Nothing about
  the number is checked at run time.
- **Counting by pushing a whole function forward** instead of following points or intervals.
- **Laws as a hypothesis, tested.** The release can't prove that `x < y` survives adding 1 to both
  sides. The answer's type names the laws it needs, and the same functions that state them are
  evaluated on a grid of numbers at compile time.

The code is in [`part2.fab`](part2.fab). New in the library: [`lib/steps.fab`](../../lib/steps.fab)
(step functions with exact operations), [`lib/intorder.fab`](../../lib/intorder.fab) (the laws), and
`Distinct` and `Counted` in [`lib/elem.fab`](../../lib/elem.fab).

## 7. The specification: a census

```fable
prop Produces(prog : List<Instr>)[x : Int, v : Int] { Made<x : Int>() -> Produces(prog)[x, run(prog, x)] }
```

Location x produces whatever part 1's `run` makes of it. `Made` is the only constructor, so a proof
of `Produces(prog)[x, v]` exists exactly when v is that result.

```fable
data Census(prog : List<Instr>, v : Int) {
  MkCensus(ids : List<Int>,
           every : (x : Int, p : Produces(prog)[x, v]) -> Elem<Int>[x, ids],
           only : (x : Int, e : Elem<Int>[x, ids]) -> Produces(prog)[x, v],
           once : Distinct<Int>[ids])
}
```

"The Elves can't afford to miss any pieces": that is `every`, a Π type over all the integers. No
test could establish it. `only` is the other direction, and `once` makes the length a count.
`Distinct` (a list whose every element comes with a refutation that it is in the rest) and
`Counted` (below) are inductive relations, in `lib/elem.fab` next to Day 7's `Elem`.

```fable
data Answer(prog : List<Instr>, v : Int) {
  MkAnswer(n : Int, erased census : Census(prog, v), erased many : (o : IntOrder) -> Counted<Int>[census.ids, n])
}
```

The type says where the laws of the order are needed: only for the number (`many`), not for the
census. Both proofs are erased. In the JavaScript the answer is `MkAnswer = (n) => ({ tag: "MkAnswer", n })`.

## 8. Every location ID, as a list

Take one instruction and a value y after it. Where can y have come from?

- From `undo(op, y)`, if the condition holds there: the instruction ran.
- From y itself, if the condition fails at y: the instruction was skipped.

```fable
function undo(op : Op, y : Int) -> Int = switch op { Add(x) => y - x; SubFrom(x) => x - y; }
function ranFrom(op : Op, c : Cond, y : Int, rest : List<Int>) -> List<Int> = holds(c, undo(op, y)) ? Cons(undo(op, y), rest) : rest
function stayedAt(c : Cond, y : Int, rest : List<Int>) -> List<Int> = holds(c, y) ? rest : Cons(y, rest)
```

`origins` does this for every value of a list, and `starts` goes through the software:

```fable
function starts(prog : List<Instr>, v : Int) -> List<Int> = switch prog {
  Nil => Cons(v, Nil);
  Cons(i, rest) => origins(i.op, i.cond, starts(rest, v));
}
```

Why none is listed twice: two different values have no origin in common, because an origin steps to
*one* value. And the two origins of one value differ, because the condition holds at one and fails
at the other. That argument is `originsOnce`. The other two are `everyStart` and `onlyStarts`:

```fable
erased function everyStart(prog : List<Instr>, x : Int) -> Elem<Int>[x, starts(prog, run(prog, x))] = switch prog {
  Nil => Here;
  Cons(i, rest) => originsHave(i.op, i.cond, x, step(i, x), starts(rest, run(rest, step(i, x))), everyStart(rest, step(i, x)))(Refl);
}
```

**No law about `<` is needed here.** The proofs never ask what the condition means. They compare
`holds(c, x)` with itself, and split on the result. The only arithmetic is that undoing is exact,
and linear arithmetic converts by itself:

```fable
erased function undoApply(op : Op, x : Int) -> Id<Int>[undo(op, apply(op, x)), x] = switch op { Add(k) => Refl; SubFrom(k) => Refl; }
```

**Pitfall: an induction hypothesis passed as a function.** A helper that took the hypothesis as a
parameter `ih` and used it inside a proof term was refused:

```
totality error: `ih` is applied in an `erased` argument but is not a named definition (it is a parameter or a projected local), so the checker cannot prove it total
```

The helpers (`ranOnly`, `stayedOnly`) therefore call the theorem by its name, `originsOnly`, on the
shorter list. The three are mutually recursive, and the checker sees that the list gets smaller.

## 9. Sizing it up: points, intervals, a step function

| Method | Work on the input | |
|---|---|---|
| Run each candidate x | the location IDs spread from −4.9 · 10¹³ to 1.7 · 10¹⁴ | hopeless |
| Undo, one value at a time | 5 million values after 74 of 166 instructions | hopeless |
| Undo intervals of values, unmerged | 2.6 million after 70 instructions | too many |
| Undo intervals, merging neighbours | at most 73,792 intervals, 493,516 steps in all; 0.3 s in Python | fine, but 30 s on the input three times over |
| Push the counts forwards | at most **123** jumps, 11,938 steps in all | a few milliseconds in Python |

The undone set is a comb of tens of thousands of small runs, and any method that keeps the *set*
pays for that. But the puzzle asks only *how many*.

**The key idea.** Go forwards and ask, for every value v: how many location IDs have reached v by
now? Before the first instruction the answer is 1 everywhere. `acc = acc + 48 if acc < 460` takes
the counts below 460, moves them 48 to the right, and adds them to the counts from 460 on, which
stay. Nothing is lost and nothing is told apart that needn't be: the thousands of teeth of the comb
that arrive at one value are just a number there. At the end, read off the count at 2026.

It is the *difference array* of competitive programming: store a piecewise constant function as the
places where it changes, and by how much. Here it is sparse and has no ends.

```fable
data Jump { MkJump(at : Int, by : Int) }
data Steps { MkSteps(base : Int, jumps : List<Jump>) }
function past(left : Bool, by : Int) -> Int = left ? 0 : by
function rise(js : List<Jump>, v : Int) -> Int = switch js { Nil => 0; Cons(j, rest) => past(v < j.at, j.by) + rise(rest, v); }
function valueAt(f : Steps, v : Int) -> Int = f.base + rise(f.jumps, v)
```

One instruction:

```fable
function push(op : Op, c : Cond, f : Steps) -> Steps = switch c {
  Always => moved(op, f);
  Less(y) => add(moved(op, before(y, f)), since(y, f));
  Greater(y) => add(moved(op, since(y + 1, f)), before(y + 1, f));
}
```

`before(y, f)` is f below y and 0 from there on; `since(y, f)` is the rest. `acc + X` slides the
moved part. `X - acc` mirrors it, and that is where an off-by-one hides: a jump *at* c (the first
value that has changed) becomes a jump at `k - c + 1`, not `k - c`, and its sign flips.

**The cost.** Each operation is one pass, so O(n · j) for n instructions and j jumps. A cut sends
each jump to one side only and adds one jump on each side, so j is at most 2n: the list can't blow
up, whatever the software. `add` is the merge of merge sort, and joins jumps at the same place as it
goes:

```fable
function addJumps(xs : List<Jump>, ys : List<Jump>) -> List<Jump> = switch xs {
```

Joining keeps our list at 123 jumps instead of 182. The order of the jumps matters only for
finding them side by side: no lemma mentions it, so an unsorted list would be longer, never wrong.

The bound can be reached. Four thousand lines `acc = acc + 1 if acc < 1000`, `… < 2000`, `… < 3000`
and so on leave 8,000 jumps that never cancel, and the sweep is quadratic. Our first version passed
the input repeated 100 times, where the list stays at 171 jumps, and crashed on this one:
`RangeError: Maximum call stack size exceeded`. The culprit was the read-out. `rise` adds after its
recursive call, so it is not a loop. `readAt` is, and needs no law of `<` to be the same value:

```fable
function riseOnto(js : List<Jump>, v : Int, acc : Int) -> Int = switch js { Nil => acc; Cons(j, rest) => riseOnto(rest, v, acc + past(v < j.at, j.by)); }
function readAt(f : Steps, v : Int) -> Int = riseOnto(f.jumps, v, f.base)
erased function readAtOk(f : Steps, v : Int) -> Id<Int>[readAt(f, v), valueAt(f, v)] = riseOntoOk(f.jumps, v, f.base)
```

So the lemmas speak of `valueAt`, and the program runs `readAt`. **A repeated input is not a stress
test** when the size that matters is something the algorithm builds. The sweep now includes this one.

The whole algorithm is then one more loop:

```fable
function sweep(prog : List<Instr>, f : Steps) -> Steps = switch prog { Nil => f; Cons(i, rest) => sweep(rest, push(i.op, i.cond, f)); }
```

## 10. The laws of `<`, assumed and tested

Each operation of `lib/steps.fab` comes with a lemma for *every* integer v, e.g.

```fable
erased function slideOk(o : IntOrder, w : Int, f : Steps, v : Int) -> Id<Int>[valueAt(slideBy(w, f), v), valueAt(f, v - w)] =
```

Moving the jumps of f by w means comparing `v < c + w` where f compared `v - w < c`. To the release's
checker these are two unrelated unknowns. It evaluates `<` on numbers, and it normalizes the linear
terms on each side, but it knows no law: not even that `x < x` is false. Nor can such a law be
proven, or declared.

Day 7 part 2 met the same wall, and the answer is the same: a hypothesis in the answer's type. The
danger of a hypothesis is that it may be false, and then the theorem says nothing. So the laws
are `Bool` functions first:

```fable
function slideLaw(x : Int, y : Int, w : Int) -> Bool = eqB(x + w < y + w, x < y)
function chainLaw(x : Int, y : Int, z : Int) -> Bool = implies(both(x < y, y < z), x < z)
function tieLaw(x : Int, y : Int) -> Bool = implies(both(not(x < y), not(y < x)), x === y)
function gapLaw(x : Int, y : Int) -> Bool = eqB(x < y, not(y < x + 1))
function turnLaw(x : Int, y : Int) -> Bool = eqB(x > y, y < x)
```

`IntOrder` assumes exactly these functions, for all numbers, and the compiler evaluates the same
functions for every x, y, z from −3 to 3:

```fable
const gridChecks : IsTrue(lawsOnGrid(around, around, around, around)) = trivial;
```

Writing a law twice, once to assume it and once to test it, would have left room for the two to
differ. One more field says that `===` means equality; its conclusion is an `Id`, so no `Bool`
function can test it.

`gapLaw` is the one that makes `Int` the integers: nothing lies between y and y + 1. It is why
`acc > y` can be cut at y + 1, and why the mirror adds 1.

## 11. The number is the length

`total(f, ys)` adds f up over a list. Two facts give the theorem. First, what `push` leaves at v is
what arrives there, from `undo(op, v)` if it ran, and from v if it stayed (`pushOk`). That is the
same case split as `ranFrom` and `stayedAt`, so adding up over the origins of a list is
adding the pushed function up over the list (`totalOrigins`). By induction on the software:

```fable
erased function sweepOk(o : IntOrder, prog : List<Instr>, f : Steps, v : Int) -> Id<Int>[total(f, starts(prog, v)), valueAt(sweep(prog, f), v)] = switch prog {
  Nil => Refl;
  Cons(i, rest) => trans(totalOrigins(o, i.op, i.cond, f, starts(rest, v)), sweepOk(o, rest, push(i.op, i.cond, f), v));
}
```

It has to hold for every f, not only for the constant 1, because the sweep changes f as it goes.
The list is built from the last instruction and the sweep runs from the first, and still both
recursions peel the software from the front, so no reversal is involved.

Second, the constant 1 added up over a list counts it:

```fable
erased function ones(ys : List<Int>) -> Counted<Int>[ys, total(constant(1), ys)] = switch ys { Nil => CNil; Cons(y, rest) => CCons(ones(rest)); }
```

**Pitfall: an equation between two recursive functions.** The first version said
`Id<Int>[size(ys), total(constant(1), ys)]`, with `size` the obvious length. It never checked:

```
budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to compare; raise --force-depth or reduce the index
```

Nothing there is large. In our experiments it happens whenever the checker has to compare a call of
one recursive function with a call of another on the same unknown list. Two copies of one function
under different names are enough, so it seems to unfold both instead of answering "not equal". `Counted`, a relation with
one rule per constructor of the list, has only one function in its type, and is a plainer
specification anyway:

```fable
prop Counted<A>[xs : List<A>, n : Int] {
    CNil -> Counted<A>[Nil, 0]
  | CCons<x : A, t : List<A>, m : Int>(rest : Counted<A>[t, m]) -> Counted<A>[Cons(x, t), 1 + m]
}
```

## 12. Pinned at compile time

The theorem says the number is right for the specification. The examples check the specification
itself:

```fable
const exampleFirst : Id<Int>[run(exampleRead.items, 412), pi] = Refl;
const exampleNot : IsTrue(not(run(exampleRead.items, 413) === pi)) = trivial;
const shortStarts : Id<List<Int>>[starts(shortRead.items, 0 - 2), Cons(0 - 2, Cons(3, Cons(0 - 5, Cons(0, Nil))))] = Refl;
const shortFour : Id<Int>[located(shortLines, shortRead, 0 - 2).n, 4] = Refl;
const shortShown : Id<String>[shown(shortLines, shortRead, 0 - 2), "4"] = Refl;
```

The last one pins the printed text. Without it, `showInt(….n + 1)` compiled, since nothing in a type
mentions what is printed. `shown` is a function of its own for that reason.

We wanted the puzzle's 40 IDs as a pin, `starts` on the whole example. The checker didn't finish in
80 seconds, and neither did the sweep in 60. The likely reason is Day 8's: the checker doesn't share
arguments, and each instruction reads the value up to three times, up to 3¹² readings after twelve.
The short
software has three instructions, and its answers come from brute force outside FableScript. The 40
are checked at run time ([`results.md`](results.md)), and the reference's `--list` prints exactly the
puzzle's list.

## 13. Running part 2

```
fable run 2026/day11/part2.fab 2026/day11/example       # 40
fable run 2026/day11/part2.fab 2026/day11/input         # 196886279602930
fable run 2026/day11/part2.fab 2026/day11/input 11      # another item number
scripts/run.sh 2026 11 2                                # both JavaScript builds, timed
python3 2026/day11/reference/part2.py 2026/day11/input  # the other way: backwards, with intervals
python3 2026/day11/reference/sweep2.py                  # random software against the reference
```

| Input | plain | `--opt` | answer |
|---|---|---|---|
| the input | 35 ms | 33 ms | 196886279602930 |
| × 3 | 42 ms | 40 ms | 536820215685771 |
| × 10 | 64 ms | 60 ms | 1700102336991019 |
| × 100 (16,600 instructions, at most 171 jumps) | 290 ms | 280 ms | 17185183105506829 |
| 1,000 cuts that never cancel (2,000 jumps) | 123 ms | 117 ms | 1 |
| 4,000 of them (8,000 jumps) | 1.1 s | 1.0 s | 1 |
| 8,000 of them (16,000 jumps) | 3.9 s | 3.8 s | 1 |

The best of three runs each. The last three rows are the worst case, O(n²): twice the cuts, almost four times the time.
Most of the first row is node starting. The reference's forward method gives the same numbers, and
its backward method, which shares nothing with `part2.fab`, agrees on the input and on × 3 (32 s there).
The sweep compares 300 random programs with the backward method, 200 of them also with brute force, ID
by ID, and the 4,000 cuts for three item numbers: none is wrong. `addJumps`, `cutBefore`, `keepSince`, `slideJumps`, `mirrorOnto`,
`riseOnto` and `sweep` are all `while` loops in the JavaScript, and no proof is left in the optimized bundle. The plain
bundle still contains `starts`, which is ordinary code and never called.

## 14. Try breaking part 2

| Change | Result | Caught by |
|---|---|---|
| `Less(y)` cut at y + 1, or `Greater(y)` cut at y | `cannot unify Id<Int>[valueAt(add(moved(op, before(y, f)), since(y, f)), v), …] with Id<Int>[valueAt(push(op, Less(y), f), v), …]` | the checker (`pushOk`) |
| the two sides swapped, or the part that stays forgotten | the same | the checker (`pushOk`) |
| the mirror's jump at `k - j.at` | `cannot unify Id<Int>[valueAt(mirrorOnto(k, rest, sum+j.by, Cons<Jump>(MkJump(k-j.at+1, -j.by), acc)), v), …] with …` | the checker (`mirrorGo`) |
| jumps slid the wrong way, a base forgotten, jumps dropped when they don't cancel | `cannot unify Id<Int>[…] with Id<Int>[…]` | the checker (`lib/steps.fab`) |
| the sweep skips an instruction | `cannot unify Id<Int>[total(f, origins(i.op, i.cond, starts(rest, v))), …] with …` | the checker (`sweepOk`) |
| the count plus 1, started from 0, or read at v + 1 | `cannot unify Counted<Int>[starts(prog, v), …] with Counted<Int>[starts(prog, v), …+1]` | the checker (`count`) |
| `count(r.items, pi)`: the item number ignored | `cannot unify Answer(r.items, pi) with Answer(r.items, v)` | the checker |
| `undo`'s result listed without testing the condition | `cannot unify Id<Int>[total(f, …), …] with …` | the checker (`totalOrigins`) |
| `Made` proves `Produces(prog)[x, x]` | `cannot unify Produces(Cons<Instr>(i, rest))[x, x] with Produces(Cons<Instr>(i, rest))[x, run(rest, step(i, x))]` | the checker |
| `gapLaw` without the `+ 1` | `cannot unify Truth with IsTrue(lawsOnGrid(around, around, around, around)) (that is, Absurd, …)` | the checker (the grid) |
| the printed number plus 1, or of another item | `cannot unify Id<String>[…] with Id<String>[shown(…), "4"]` | the checker (a pin) |
| another default item in `main` | 22 for the example | only the run-time example |

Compare the first row with part 1. There, `<=` for `<` was visible only to a pin. Here the algorithm
and the specification are two programs, and an off-by-one in the algorithm can't agree with the
proof. An off-by-one in `holds` itself would be in both, and part 1's pins still guard that.

## What is *not* proven in part 2

- **The laws of `<`, `>` and `===` on `Int`** (`IntOrder`): adding to both sides, transitivity,
  trichotomy, no integer between y and y + 1, `>` as a reversed `<`, and that `===` means equality.
  They are true of the integers, and the first five are tested on a grid, but the release can
  neither prove nor declare them. Only the count depends on them. That the list is a census (every
  ID, only those, none twice) is proven outright.
- **The specification**: `run` and the reading of the input, as in part 1, and that `Census` says
  what "every location ID" means. That includes the relations it is built from, `Produces` in
  `part2.fab` and `Elem`, `Distinct` and `Counted` in `lib/elem.fab`: a wrong rule there would prove
  a different claim.
- **`main` and `report`**: choosing the file, the item number (2026 when none is given) and the
  refusal. The text of the number is pinned on one example, not proven.
- **The compiler** and node.
