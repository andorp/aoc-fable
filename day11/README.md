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

On the FableScript side: a generic library module, [`lib/reading.fab`](../lib/reading.fab), and
strings that compute in types. Hitchhiker sections: §5 (`data`, `switch`), §7 (conversion by
evaluation), §9 (`Prop`), §23 (erasure), §25 (tail calls). Checked with the released fable 0.48.0.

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

When an example fails, look further: for the "missing instructions" variant `fable check day11/part1.fab`
reports only `noneMissing`, and the broken lemma in the imported module shows up when that module is
checked by itself.

## 6. Running it

```
fable run day11/part1.fab day11/example       # 3545
fable run day11/part1.fab day11/input         # 136497791
fable run day11/part1.fab day11/input 11      # another item number
fable run day11/part1.fab -- day11/input -7   # a negative one needs --
scripts/run.sh 11                             # both JavaScript builds, timed
python3 day11/reference/sweep.py              # random software against the reference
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
