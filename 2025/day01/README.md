# 2025 Day 1: Secret Entrance. Only the last two digits count

**Puzzle.** A safe has a dial with the numbers 0 to 99 in a circle, and it points at 50. The
document is a list of rotations: `L68` is 68 clicks to the left, `R48` is 48 clicks to the right.
The password is the number of rotations that leave the dial pointing at 0. The example gives **3**.

Our input has 4,168 rotations with distances from 1 to 999, 583,422 clicks in all. The Python
reference ([`reference/part1.py`](reference/part1.py)) clicks through them one by one and gives
**1031**.

**Plan.**

1. Write the rule as the puzzle tells it: one click, then as many clicks as the distance says. That
   is the specification.
2. Turn by the last two digits of the distance instead: 999 clicks are 99 clicks, and those are 9
   ones and 9 tens.
3. Prove that the two stop at the same number, for every distance of any length. Nothing about the
   number is then checked at run time.

Today's ideas:

- **A type with exactly the right number of values.** A position is two decimal digits. There is no
  position 100, and "for every position" is a hundred cases that the checker computes.
- **Periodicity as a lemma.** "Only the remainder counts" is a law about doing a step n times. It is
  proven once for any step, in [`lib/iter.fab`](../../lib/iter.fab), without a division.

On the FableScript side: what a specification costs *in the checker*, and how to write one that it can
run. Hitchhiker sections: §5 (`data`, or-patterns), §6 (indexed families), §7 (conversion by
evaluation), §23 (erasure), §25 (tail calls). "2026 Day N" below is a day of the year this
repository started with. Checked with the released fable 0.48.0.

## 1. The dial

| The puzzle says | The code |
|---|---|
| "the numbers 0 through 99 in order" | `data Dial { MkDial(tens : Digit, ones : Digit) }` |
| "to the left [...] or to the right" | `data Side { L \| R }` |
| "left from 0 one click makes it point at 99" | `click`, `oneClick`, `clickIs` |
| "how many clicks the dial should be rotated" | `rotate` |
| "left pointing at 0 after any rotation" | `password` |

```fable
data Dial { MkDial(tens : Digit, ones : Digit) }
function value(p : Dial) -> Int = 10 * digitInt(p.tens) + digitInt(p.ones)
```

`Digit` is `D0 | … | D9` from [`lib/decimal.fab`](../../lib/decimal.fab). The obvious choice, an
`Int` from 0 to 99, has two drawbacks. It can be 100 or −1, so every function would have to
preserve a range. And the checker can't split on it, so nothing about it can be proven by looking at
all the cases. `Dial` has a hundred values, and each number has one spelling.

A click works like an odometer:

```fable
function click(side : Side, p : Dial) -> Dial = switch p { MkDial(t, o) => clickAt(side, t, o); }
function clickAt(side : Side, t : Digit, o : Digit) -> Dial = switch side {
  R => switch o {
    D9 => MkDial(nextDigit(t), D0);
    D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 => MkDial(t, nextDigit(o));
  };
```

That is our encoding, not the puzzle's sentence. The puzzle's sentence is about plain numbers, and
the two are proven to agree:

```fable
function oneClick(side : Side, n : Int) -> Int = switch side { R => n === 99 ? 0 : n + 1; L => n === 0 ? 99 : n - 1; }
erased function clickIs(side : Side, t : Digit, o : Digit) -> Id<Int>[value(click(side, MkDial(t, o))), oneClick(side, value(MkDial(t, o)))] = switch side {
  L | R => switch t {
    D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 => switch o {
      D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 => Refl;
    };
  };
}
```

Those are 200 cases. With or-patterns (§5) they are written once, and the checker evaluates both sides
in each. Such a theorem moves trust to the better place: to believe `click`, read `oneClick`.

## 2. The specification: click by click

```fable
data Rotation { MkRotation(side : Side, first : Digit, more : List<Digit>) }
function distance(r : Rotation) -> Nat = numeral(Cons(r.first, r.more))
function clicks(side : Side, n : Nat, p : Dial) -> Dial = iter<Dial>(n, (q : Dial) => click(side, q), p)
function rotate(r : Rotation, p : Dial) -> Dial = clicks(r.side, distance(r), p)
```

The distance stays as it is written, a list of digits. `first` is separate, so a rotation without a
distance can't be written. What the digits mean is `numeral`, Horner's rule in `Nat` (2026 Day 8):
after the digits that write a, the digit d makes it 10 a + d.

`iter(n, f, x)` is f applied n times to x. `password` looks at the dial after each rotation:

```fable
function zero(p : Dial) -> Int = value(p) === 0 ? 1 : 0
function password(rs : List<Rotation>, p : Dial) -> Int = switch rs {
  Nil => 0;
  Cons(r, rest) => zero(rotate(r, p)) + password(rest, rotate(r, p));
}
```

It doesn't look at the dial before the first rotation, nor on the way through one. `L68` from 50 passes 0
without stopping there, and doesn't count.

## 3. The fast rotation, and whether it is worth it

A full turn is 100 clicks, so only the distance modulo 100 matters. This is the standard technique
for "do it n times": find the period, keep the remainder. In most languages it is
`(at ± n) % 100`, with one trap: where `%` follows the sign of the left operand, as in C, JavaScript and
FableScript, a left turn gives a negative number (`lib/int.fab`'s `emod` is the repair).

On decimal digits there is nothing to divide. The remainder modulo 100 *is* the last two digits:

```fable
function tenClicks(side : Side, p : Dial) -> Dial = switch p {
  MkDial(t, o) => switch side { R => MkDial(nextDigit(t), o); L => MkDial(prevDigit(t), o); };
}
function turn(side : Side, t : Digit, o : Digit, p : Dial) -> Dial =
  iter<Dial>(digitNat(t), (q : Dial) => tenClicks(side, q), clicks(side, digitNat(o), p))
function spin(side : Side, t : Digit, o : Digit, ds : List<Digit>, p : Dial) -> Dial = switch ds {
  Nil => turn(side, t, o, p);
  Cons(d, rest) => spin(side, o, d, rest, p);
}
```

`spin` remembers the two digits it read last, `turn` uses them: o clicks, then t steps of ten clicks,
at most 18 steps. The cost is O(length of the text), whatever the distances are.

Is that needed here? **No.** We built the program that really clicks as well (`spun` as
`iterLoop` over `distance(r)`, and `spunIs` proven by `iterLoopIs`), and timed both, plain build in node, start-up included:

| Document | clicks | spinning | clicking |
|---|---|---|---|
| our input | 583,422 | 0.05 s | 0.06 s |
| the input × 10 | 5.8 million | 0.15 s | 0.34 s |
| the input × 100 | 58 million | 1.4 s | 3.1 s |
| one `R` with 2,000 digits | 10²⁰⁰⁰ | 0.03 s | never |

Simulating is the right first answer to this puzzle, and the reference does just that. What the
theorem buys is the last row: the puzzle sets no limit on a distance, and neither does the program.

## 4. The proof: spinning is clicking

The argument in words: clicking 10 h + t tens and then o ones, the h full turns don't count. Each part is
a lemma.

**By computation.** Ten clicks are one step of the tens (200 cases), and ten steps of the tens are back
at the start (20 cases):

```fable
erased function tenIs(side : Side, t : Digit, o : Digit)
    -> Id<Dial>[clicks(side, intToNat(10), MkDial(t, o)), tenClicks(side, MkDial(t, o))] = switch side {
erased function fullTurn(side : Side, t : Digit, o : Digit)
    -> Id<Dial>[iter<Dial>(intToNat(10), (q : Dial) => tenClicks(side, q), MkDial(t, o)), MkDial(t, o)] = switch side {
```

`fullTurn` never splits on the ones digit. The steps of the tens don't look at it, so each case holds for
all ten at once.

**By the laws of `iter`**, which hold for any step f on any type:

```fable
erased function iterAdd<A>(a : Nat, b : Nat, f : (A) -> A, x : A)
    -> Id<A>[iter<A>(natAdd(a, b), f, x), iter<A>(a, f, iter<A>(b, f, x))] = switch a {
erased function iterPeriod<A>(k : Nat, p : Nat, r : Nat, f : (A) -> A, back : (y : A) -> Id<A>[iter<A>(p, f, y), y], x : A)
    -> Id<A>[iter<A>(natAdd(natMul(k, p), r), f, x), iter<A>(r, f, x)] =
```

Read `iterPeriod` as: if p steps always lead back to where they started, then k p + r steps are r steps.
It is the arithmetic of cycle detection. There is no `%`, because the caller brings the number already
split into k p + r, and for a decimal number and a period of ten, Horner's rule has done so:

```fable
function write(a : Nat, d : Digit) -> Nat = natAdd(natMul(a, intToNat(10)), digitNat(d))
```

`writeClicks` uses it for the ones (10 a + d clicks are d clicks, then a tens), and `writeTens` for the
tens (10 h + t tens are t tens). The theorem puts them together:

```fable
erased function spinIs(side : Side, h : Nat, t : Digit, o : Digit, ds : List<Digit>, p : Dial)
    -> Id<Dial>[spin(side, t, o, ds, p), clicks(side, numFrom(write(write(h, t), o), ds), p)] = switch ds {
  Nil => sym(trans(writeClicks(side, write(h, t), o, p), writeTens(side, h, t, clicks(side, digitNat(o), p))));
  Cons(d, rest) => spinIs(side, write(h, t), o, d, rest, p);
}
```

`h` is the number written by all the digits that `spin` has forgotten. It exists only in the proof.
The `Cons` case is just the recursive call: reading one more digit moves t into h on both sides, and the
two sides are then equal by evaluation.

**The whole document.** `follow` is the program's loop, and `followIs` says that it counts what
`password` counts:

```fable
function follow(rs : List<Rotation>, s : Safe) -> Int = switch rs {
  Nil => s.zeros;
  Cons(r, rest) => follow(rest, look(spun(r, s.at), s.zeros));
}
erased function followIs(rs : List<Rotation>, p : Dial, n : Int) -> Id<Int>[follow(rs, MkSafe(p, n)), n + password(rs, p)] = switch rs {
  Nil => Refl;
  Cons(r, rest) => followStep(rest, n, spun(r, p), rotate(r, p), spunIs(r, p))(followIs(rest, spun(r, p), n + zero(spun(r, p))));
}
```

**Pitfall: two recursive functions in one equation.** Our first `followIs` rewrote `spun(r, p)` to
`rotate(r, p)` in place, with `cong`. The checker then has to compare calls of two different
recursive functions on unknown arguments. On a small copy of the problem it
gives up with a budget error, as it did on 2026 Day 11. On this one it printed nothing, and we stopped it
after 110 s. The cure is `followStep`, where the two
dials are variables `q` and `c` with an equation between them:

```fable
erased function followStep(rest : List<Rotation>, n : Int, q : Dial, c : Dial, same : Id<Dial>[q, c])
    -> (ih : Id<Int>[follow(rest, look(q, n)), n + zero(q) + password(rest, q)])
    -> Id<Int>[follow(rest, look(q, n)), n + (zero(c) + password(rest, c))] = switch same { Refl => (ih) => ih; }
```

## 5. Reading the document, and the answer

The reading is certified by printing back (`lib/reading.fab`, 2026 Day 11). The printer is the
grammar, and the parser `guess` may be wrong:

```fable
function render(r : Rotation) -> String = strcat(renderSide(r.side), digitsText(Cons(r.first, r.more)))
data Password(lines : List<String>) {
  MkPassword(doc : Read<Rotation>(render, lines), n : Int, erased ok : Id<Int>[n, password(doc.items, start)])
}
```

A `Password(lines)` is three things: rotations that print back as the lines of the document, a number,
and a proof that the number is the specification's for those rotations. The proof is an equation that
holds for every document, so no test runs:

```fable
function open(erased lines : List<String>, doc : Read<Rotation>(render, lines)) -> Password(lines) =
  MkPassword(lines, doc, follow(doc.items, MkSafe(start, 0)), followIs(doc.items, start, 0))
```

In the optimized JavaScript the proof and `lines` are gone, and `follow` is a `while` loop:

```js
const MkPassword = (doc, n) => ({ tag: "MkPassword", doc, n });
function open(doc) {
  return MkPassword(doc, follow(doc.items, MkSafe(start, 0n)));
}
```

Two decisions about what the puzzle leaves open. Leading zeros are accepted (`L050` is 50 clicks, and it
prints back as it is written), and a rotation by 0 is a rotation, so it counts if the dial is at 0. An
empty document is refused.

## 6. Pinning the specification, and what the checker can run

What is left to trust is that `password` says what the puzzle says. The puzzle has worked sentences for
it, so let the checker run them:

```fable
const eleven : Id<Int>[value(rotate(by1(R, D8), MkDial(D1, D1))), 19] = Refl;
const five : Id<Int>[value(rotate(by(L, D1, D0), MkDial(D0, D5))), 95] = Refl;
```

The whole example was harder than the theorem. Two lessons about the checker's evaluator:

**A loop with an accumulator doubles its cost with every step.** We first wrote `iter` the way one
writes a loop, `iter(m, f, f(x))`. The checker doesn't compute `f(x)` before the call, and it seems to
evaluate it again at every use. With the step on the outside it behaves. One digit, moved on n times:

| n | step handed on, `iter(m, f, f(x))` | step outside, `f(iter(m, f, x))` |
|---|---|---|
| 16 | 0.5 s | |
| 20 | 0.7 s | |
| 22 | 1.0 s | |
| 24 | 2.5 s | 0.5 s |
| 26 | 8.8 s | |
| 99 | | 0.6 s |

(`fable check` of a small file; about 0.5 s of each is start-up.)

So the library has both: `iter` to write in types, `iterLoop` to run, and `iterLoopIs`, which proves them
equal. Reading an argument twice is as bad. With a `click` that
reads `p.tens` and `p.ones` separately, the 200 cases of `tenIs`, ten clicks each, hadn't finished after four
minutes. Taking the dial apart once (`switch p { MkDial(t, o) => … }`) brings them to under four seconds.

**A long chain is too deep.** With that fixed, the example failed differently:

```
budget error: definitions force too deeply (force budget 103)
```

Its 462 clicks are one nested computation, each rotation starting from the unevaluated end of the one
before. But the puzzle doesn't state its example as one computation either. It gives a *table*, "The dial
is rotated L68 to point at 82", row by row. So we write that table down as a type:

```fable
data Table[rs : List<Rotation>, p : Dial, stops : List<Dial>] {
  End<p : Dial>() -> Table[Nil, p, Nil]
  | Then<r : Rotation, rest : List<Rotation>, p : Dial, q : Dial, qs : List<Dial>>(stop : Id<Dial>[rotate(r, p), q], more : Table[rest, q, qs]) -> Table[Cons(r, rest), p, Cons(q, qs)]
}
```

Each row starts from the number *written* in the row before, not from a computation, so the checker
clicks at most 99 times in one go. The puzzle's ten rows are ten `Refl`s:

```fable
erased function exampleTable() -> Table[exampleDoc.items, start, exampleStops] =
  Then(Refl, Then(Refl, Then(Refl, Then(Refl, Then(Refl, Then(Refl, Then(Refl, Then(Refl, Then(Refl, Then(Refl, End))))))))))
erased function exampleAnswer(rs : List<Rotation>, t : Table[rs, start, exampleStops]) -> Id<Int>[password(rs, start), 3] = tableIs(t)
```

`tableIs` is the lemma that the password is the number of zeros in the table. `exampleAnswer` speaks of
*any* rotations with this table. With the example's own list in that type, the checker tries the whole
chain again and gives up.

## 7. Try breaking it

Each variant was checked and, if it compiled, run.

| Change | Result | Caught by |
|---|---|---|
| `D9 => MkDial(t, D0)` in a right click (the carry forgotten) | `… Id<Int>[0, 0] … with … Id<Int>[0, 10] …` in `clickIs` | the checker |
| a left click from 0 goes to 98 | `… Id<Int>[98, 98] … with … Id<Int>[98, 99] …` in `clickIs` | the checker |
| `n === 100 ? 0 : n + 1` in the rule | `… Id<Int>[0, 0] … with … Id<Int>[0, 100] …` in `clickIs` | the checker |
| `tenClicks` goes right for both sides | `… MkDial(D9, D0) … with … MkDial(D1, D0) …` in `tenIs` | the checker |
| `turn` forgets the tens | `cannot unify Id<Dial>[iter<Dial>(digitNat(t), …) …]` in `spinIs` | the checker |
| `spin` keeps the *first* two digits | `cannot unify Id<Dial>[spin(side, o, d, rest, p), …] with Id<Dial>[spin(side, t, o, Cons<Digit>(d, rest), p), …]` | the checker |
| `follow` looks before the rotation, not after | `cannot unify Id<Int>[follow(rest, look(spun(r, p), n)), …]` in `followIs` | the checker |
| `password` counts the start too | `… Id<Int>[1, 1] … with … Id<Int>[1, 0] …` at `notAtStart` | the checker (a pin) |
| the dial starts at 51 | `… MkDial(D8, D3) … with … MkDial(D8, D2) …` in the first row of `exampleTable` | the checker (a pin) |
| `open` adds 1, or starts at 0 | `cannot unify Id<Int>[follow(doc.items, MkSafe(start, 0)), …] with …` | the checker |
| `solve` skips the test and hands in `trivial` | `cannot unify Truth with IsTrue(printsAs<Rotation>(render, map<String, Rotation>(guess, lines), lines))` | the checker |
| `guess` swaps L and R, or drops digits | `refused: a line is not a rotation` | the certificate |
| `guess` **and** `render` swap L and R | `cannot unify Truth with IsTrue(printsAs<Rotation>(render, …))` at `exampleDoc` | the checker (a pin) |
| `opened` prints `answer.n + 1` | `… Id<String>["3", "3"] … with … Id<String>["3", "2"] …` at `shortAnswer` | the checker (a pin) |

The last one was a gap: the proof is about `answer.n`, and nothing looked at the text made from it. The
first version printed 1032 without a complaint. `shortAnswer` runs everything from a document to the
printed text, on two rotations: the example is too deep for that.

`spin` with the first two digits is worth a thought. The example has no distance above 99, so it
can't tell, and neither can any test built on it. 752 of our 4,168 rotations are longer.

## 8. Running it

```
fable run 2025/day01/part1.fab 2025/day01/example      # 3
fable run 2025/day01/part1.fab 2025/day01/input        # 1031
scripts/run.sh 2025 1                                  # both JavaScript builds, timed
python3 2025/day01/reference/part1.py 2025/day01/example --trace   # the puzzle's table
python3 2025/day01/reference/sweep.py                  # 200 random documents, distances up to 40 digits
```

[`results.md`](results.md) has every case three ways: all agree. The sweep finds no difference.

## What is *not* proven

- **The specification**: `password`, `oneClick`, `start` and `render` say what the puzzle says. They are
  short, and pinned on every worked sentence and on the puzzle's table. The example's 3 is pinned in two
  halves, `exampleTable` and `exampleAnswer`. The checker can't evaluate the type of the two put together
  (section 6).
- **That the printer is unambiguous**: no two documents print as the same text. Here it is plain to see
  (one letter, then one character per digit), but a proof needs facts about `strcat` and `showInt` on unknown
  strings, and the release has none.
- **Getting to the lines**: reading the file, splitting it, trimming each line and dropping blank ones
  (`textLines`).
- **Enough stack**: printing a distance back recurses once per digit. 2,000 digits are fine, and 20,000
  overflow node's stack: a crash, not a wrong answer.
- **The compiler** and node.
