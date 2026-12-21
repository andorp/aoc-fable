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
repository started with. Written for the released fable 0.48.0, checked with 0.48.1.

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

(`write` is in `lib/decimal.fab`.) `writeTens` uses `iterPeriod` for the tens: 10 h + t tens are t tens.
`writeClicks` uses its general form, `iterRounds`, for the ones: 10 a + d clicks are d clicks, then a tens
(section 11 has more about it). The theorem puts them together:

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
  MkPassword(doc, follow(doc.items, MkSafe(start, 0)), followIs(doc.items, start, 0))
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

# Part 2: every click counts

**Puzzle.** The password is now the number of clicks that leave the dial pointing at 0, "regardless of
whether it happens during a rotation or at the end of one". The example gives **6**. For our input the
reference ([`reference/part2.py`](reference/part2.py)) clicks 583,422 times and gives **5831**.

Part 1 lived from one fact: a full turn ends where it started, so it can be dropped. That is still true of
the dial, and no longer of the answer. Each full turn passes 0 once, and the puzzle warns about it: `R1000`
from 50 points at 0 ten times "before returning back to 50". Two things follow.

- **An equation between dials is too weak.** `R50` and `R150` stop at the same number with
  different counts. The theorem has to be about the dial *and* the count.
- **The digits before the last two matter again**, not for where the dial stops, but for how many turns
  there were.

Today's ideas:

- **Let the count travel with the state.** `Safe`, the dial with the count so far, was the program's
  loop state in part 1. Now it is also the state of the specification, and the laws of `iter` apply to it as they are.
- **One number, two types.** The number of full turns is a `Nat` in the proof and an `Int` in the
  program, and a small lemma about writing a digit keeps them equal.

## 9. The specification: look after every click

| The puzzle says | The code |
|---|---|
| "any click causes the dial to point at 0" | `tick` |
| "during a rotation or at the end of one" | `turned` |
| "Following the same rotations" | `newPassword`, from part 1's `start` and reading |
| "R1000 would cause the dial to point at 0 ten times" | `onceAround` |

```fable
function tick(side : Side, s : Safe) -> Safe = switch s {
  MkSafe(p, n) => switch click(side, p) { MkDial(t, o) => look(MkDial(t, o), n); };
}
function ticks(side : Side, n : Nat, s : Safe) -> Safe = iter<Safe>(n, (u : Safe) => tick(side, u), s)
function turned(r : Rotation, s : Safe) -> Safe = ticks(r.side, distance(r), s)
function newPassword(rs : List<Rotation>, s : Safe) -> Int = switch rs { Nil => s.zeros; Cons(r, rest) => newPassword(rest, turned(r, s)); }
```

`click` and `look` are part 1's. All that changed is where the look is: inside the step that is repeated,
not after it. "At the end of a rotation" needs no code, because the end of a rotation is its last click.

One consequence is easy to miss. A rotation by 0 has no click, so it counts nothing, even with the
dial at 0. In part 1 it counted. `noClick` in section 12 pins it.

## 10. The fast rotation

The usual solution leaves the circle. Number the positions on an endless line, so that the dial points at 0
at every multiple of 100, and count the multiples that a rotation from a to b passes: those in (a, b] to the
right, and in [b, a) to the left. That is a difference of two floor divisions, and all the mistakes are at the ends:

- arriving at 0 counts, and leaving it doesn't, so the two directions round differently;
- the position on the line becomes negative, and there `/` must round down, not towards zero.

The reference does it that way for distances too long to click (`--turns`). On digits there is again nothing
to divide. A distance is k full turns, t tens and o ones. The ones are clicked, and ten clicks at once carry
their own count:

```fable
function tenPass(side : Side, n : Int) -> Bool = switch side { R => n >= 90; L => n >= 1 ? n <= 10 : false; }
function tenTicks(side : Side, s : Safe) -> Safe = switch s {
  MkSafe(p, n) => switch p { MkDial(t, o) => MkSafe(tenClicks(side, MkDial(t, o)), n + (tenPass(side, value(MkDial(t, o))) ? 1 : 0)); };
}
```

`tenPass` asks where the ten clicks start. To the right they meet 0 from 90 on, and to the left from 1 to 10.
From 0 itself, ten clicks to the left only leave it. That is the trap from
the list above, and it is now a claim about 200 cases that the checker goes through.

```fable
function around(k : Int, s : Safe) -> Safe = switch s { MkSafe(p, n) => MkSafe(p, n + k); }
function wind(side : Side, k : Int, t : Digit, o : Digit, ds : List<Digit>, s : Safe) -> Safe = switch ds {
  Nil => around(k, turnTicks(side, t, o, s));
  Cons(d, rest) => wind(side, 10 * k + digitInt(t), o, d, rest, s);
}
```

`wind` is part 1's `spin`, except that the digit it lets go of isn't forgotten. It goes into k, by Horner's
rule. At most 18 steps and one addition per rotation, and O(length of the text) to read the digits.

Is it needed? On this input, again no. We built the clicking program as well (`wound` as `iterLoop` over
`distance(r)`), and timed both, plain build in node, start-up included:

| Document | clicks | winding | clicking |
|---|---|---|---|
| our input | 583,422 | 0.05 s | 0.08 s |
| the input × 10 | 5.8 million | 0.16 s | 0.41 s |
| the input × 100 | 58 million | 1.6 s | 4.3 s |
| one `R` with 2,000 digits | about 10²⁰⁰⁰ | 0.04 s | never |

## 11. The proof: winding is ticking

**By computation**, over all dials and for any count n so far:

```fable
erased function tenTicksIs(side : Side, t : Digit, o : Digit, n : Int)
    -> Id<Safe>[ticks(side, intToNat(10), MkSafe(MkDial(t, o), n)), tenTicks(side, MkSafe(MkDial(t, o), n))] = switch side {
erased function aroundOnce(side : Side, t : Digit, o : Digit, n : Int)
    -> Id<Safe>[iter<Safe>(intToNat(10), (u : Safe) => tenTicks(side, u), MkSafe(MkDial(t, o), n)), onceAround(MkSafe(MkDial(t, o), n))] = switch side {
```

There are infinitely many n, and it is a variable here. The dial is split into its hundred cases, and the
count becomes a sum such as n + 0 + 0 + 1 + 0 + …, which the checker normalizes to n + 1. So a finite proof
by cases can carry an unknown number along, as long as the number is only added to.

**By the laws of `iter`.** Part 1 used `iterPeriod`: if p steps lead back, they don't count. Here 100
clicks don't lead back, they lead to the same dial with one more. The law we need is more general, so it
went into the library, and `iterPeriod` is now its special case where the big step changes nothing:

```fable
erased function iterRounds<A>(k : Nat, p : Nat, r : Nat, f : (A) -> A, g : (A) -> A, round : (y : A) -> Id<A>[iter<A>(p, f, y), g(y)], x : A)
    -> Id<A>[iter<A>(natAdd(natMul(k, p), r), f, x), iter<A>(k, g, iter<A>(r, f, x))] =
```

If p steps are always one big step g, then k p + r steps are r steps and then k big ones. We use it twice: ten ticks
are one `tenTicks` (`writeTicks`), and ten `tenTicks` are one `onceAround` (`writeTurns`).

**The number of turns.** The laws speak of `Nat`, and h times around is h steps of `onceAround`. The
program must not count to h, since the distance may have thousands of digits. It adds the `Int` k. `aroundIs` proves
that this is the same, and the equation between h and k is kept digit by digit (`lib/decimal.fab`):

```fable
erased function aroundIs(h : Nat, s : Safe) -> Id<Safe>[iter<Safe>(h, (u : Safe) => onceAround(u), s), around(natToInt(h), s)] = switch h {
erased function writeInt(a : Nat, d : Digit) -> Id<Int>[natToInt(write(a, d)), 10 * natToInt(a) + digitInt(d)] =
```

`write(a, d)` is the number a with the digit d written after it. The release can't prove that `natToInt` of
*any* product is the product, because it doesn't distribute a product of two unknown `Int`s. Ten is a
literal, and that is enough. `digitsIntIs` follows from the same step: the library's loop `digitsInt` was marked as unproven
since 2026 Day 8, and is now proven to be the numeral.

**The theorem:**

```fable
erased function windIs(side : Side, h : Nat, t : Digit, o : Digit, ds : List<Digit>, s : Safe)
    -> Id<Safe>[wind(side, natToInt(h), t, o, ds, s), ticks(side, numFrom(write(write(h, t), o), ds), s)] = switch ds {
  Nil => sym(trans(writeTicks(side, write(h, t), o, s), writeTurns(side, h, t, ticks(side, digitNat(o), s))));
  Cons(d, rest) => trans(cong((k : Int) => wind(side, k, o, d, rest, s), sym(writeInt(h, t))), windIs(side, write(h, t), o, d, rest, s));
}
```

Compare it with part 1's `spinIs`. There h appeared only in the proof and the `Cons` case was the bare
recursive call. Now the program computes the same number in another type, and `writeInt` makes the step.
`h` is still erased. In the JavaScript, `wind` is a `while` loop with `10n * k + digitInt(t)` in it, and no
`Nat` larger than 9 is ever built:

```js
      case "Nil": { return around(k, turnTicks(side, t, o, s)); }
      default: { let d = $v.head; let rest = $v.tail; $p0 = side; $p1 = 10n * k + digitInt(t); $p2 = o; $p3 = d; $p4 = rest; $p5 = s; continue; }
```

`followIs` takes the equation through the document, with the same `followStep` trick as in section 4.

## 12. The answer, and its pins

`NewPassword(lines)` is built like part 1's `Password(lines)`: the certified reading, a number, and the proof that it
is `newPassword` of those rotations. The last step, from the number to the text, was a gap in part 1, closed
with one short document. This time there is a theorem for every document:

```fable
erased function printed(lines : List<String>, answer : NewPassword(lines))
    -> Id<String>[opened(lines, answer), showInt(newPassword(answer.doc.items, atStart))] = cong((z : Int) => showInt(z), answer.ok)
```

It is also far cheaper. A pin like part 1's `shortAnswer` evaluates a whole answer, and added 17 s to the
check here (32 s against 15 s). The proof in the answer costs that: the same pin, with a variable in the proof's place,
added nothing measurable. Erased proofs are free in the JavaScript, not always in the checker. The theorem adds nothing
measurable either.

The single clicks are pinned on the specification:

```fable
const sixtyEight : Id<Safe>[turned(by(L, D6, D8), atStart), at(D8, D2, 1)] = Refl;
const leaves : Id<Safe>[turned(by1(L, D5), at(D0, D0, 7)), at(D9, D5, 7)] = Refl;
const arrives : Id<Safe>[turned(by1(R, D5), at(D9, D5, 7)), at(D0, D0, 8)] = Refl;
const noClick : Id<Safe>[turned(by1(R, D0), at(D0, D0, 7)), at(D0, D0, 7)] = Refl;
```

The puzzle's table can't be pinned that way. `L99` is 99 ticks, a tick is deeper than part 1's click, and the checker
stops with `definitions force too deeply (force budget 103)`. `R1000` is out of reach altogether. So a row
of the table says where *winding* ends, and the theorem says what that means for the specification:

```fable
  | Then<r : Rotation, rest : List<Rotation>, s : Safe, q : Safe, qs : List<Safe>>(stop : Id<Safe>[wound(r, s), q], more : Table[rest, q, qs]) -> Table[Cons(r, rest), s, Cons(q, qs)]
erased function tableIs<rs : List<Rotation>, s : Safe, stops : List<Safe>>(t : Table[rs, s, stops]) -> Id<Int>[newPassword(rs, s), last(s, stops)] = switch t {
erased function exampleAnswer(rs : List<Rotation>, t : Table[rs, atStart, exampleStops]) -> Id<Int>[newPassword(rs, atStart), 6] = tableIs(t)
erased function thousand() -> Table[Cons(r1000, Nil), atStart, Cons(MkSafe(start, 10), Nil)] = Then(Refl, End)
```

A proven fast program is more than an optimization, then. It also lets the checker evaluate examples
that the specification is too slow for.

**Take a value apart once, again.** `look(q, n)` reads the dial q twice, for the new state and for the test, and a
`tenTicks` written with plain `p` does the same. That is section 6's lesson, and it is easy to forget,
because the code looks harmless. `fable check` of the file without its pins:

| | `tenTicks` reads p twice | p taken apart once |
|---|---|---|
| `tick` reads the clicked dial twice | 31 s | 18 s |
| taken apart once | 28 s | 16 s |

With the pins it matters more: `sixtyEight` is 68 ticks in a row, and with a `tick` that reads twice the check
hadn't finished after 100 s. Our first explanation of these times was a different one, and only a control (the same
file with one thing changed) showed that it was wrong.

## 13. Try breaking it

| Change | Result | Caught by |
|---|---|---|
| `tenPass` to the right with `n >= 91` | `cannot unify Id<Safe>[ticks(R, intToNat(10), MkSafe(MkDial(D9, D0), n)), …] with …` in `tenTicksIs` | the checker |
| `tenPass` to the left with only `n <= 10` (leaving 0 counts) | the same for `L`, at `MkDial(D0, D0)` | the checker |
| `tenPass` to the left with `n <= 9` (arriving from 10 doesn't) | the same for `L`, at `MkDial(D1, D0)` | the checker |
| `onceAround` adds nothing | `… with Id<Safe>[onceAround(around(k, MkSafe(p, n))), around(1+k, MkSafe(p, n))]` | the checker |
| `wind` drops the full turns, as in part 1 | `cannot unify Id<Safe>[around(natToInt(h), …), …] with Id<Safe>[wind(side, natToInt(h), t, o, Nil<Digit>, s), …]` in `windIs` | the checker |
| `wind` puts the wrong digit into k, or forgets the 10 | `cannot unify Id<Safe>[wind(side, 10*natToInt(h)+digitInt(t), o, d, rest, s), …] with …` in `windIs` | the checker |
| `wound` starts with k = 1 | `cannot unify Id<Safe>[wind(side, natToInt(Z), D0, first, more, s), …] with …` in `woundIs` | the checker |
| `follow` skips the last rotation | `cannot unify Id<Int>[follow(rest, wound(r, s)), …] with …` in `followIs` | the checker |
| `tick` looks before the click, not after | `… MkSafe(MkDial(D9, D5), 8) … with … MkSafe(MkDial(D9, D5), 7) …` at `leaves` | the checker (a pin) |
| `turned` looks only at the end of the rotation (part 1's rule) | `… MkSafe(MkDial(D8, D2), 0) … with … MkSafe(MkDial(D8, D2), 1) …` at `sixtyEight` | the checker (a pin) |
| `turned` clicks once too often | `… MkSafe(MkDial(D8, D1), 1) … with … MkSafe(MkDial(D8, D2), 1) …` at `sixtyEight` | the checker (a pin) |
| the count starts at 1 | `… MkSafe(MkDial(D8, D2), 2) … with … MkSafe(MkDial(D8, D2), 1) …` at `sixtyEight` | the checker (a pin) |
| `open` adds 1 | `cannot unify Id<Int>[follow(doc.items, atStart), …] with Id<Int>[follow(doc.items, atStart)+1, …]` | the checker |
| `opened` prints `answer.n + 1` | `cannot unify Id<String>[showInt(answer.n), …] with Id<String>[opened(lines, answer), …]` in `printed` | the checker |

The table gives the first message of each. The example alone would miss some of them: it has no distance of 100 or
more, so a `wind` that drops the full turns still answers 6 there.

## 14. Running it

```
fable run 2025/day01/part2.fab 2025/day01/example      # 6
fable run 2025/day01/part2.fab 2025/day01/input        # 5831
scripts/run.sh 2025 1 2                                # both JavaScript builds, timed
python3 2025/day01/reference/part2.py 2025/day01/example --trace   # the puzzle's table
python3 2025/day01/reference/sweep.py                  # 200 random documents, both parts
```

[`results.md`](results.md) has every case three ways: all agree. The sweep compares all four bundles with the
references and finds no difference.

## What is *not* proven in part 2

Part 1's list holds here too: the printer's unambiguity, getting to the lines, the stack, and the compiler. For part 2:

- **The specification** is `tick`, `turned`, `newPassword` and `atStart`, on top of part 1's `click`, `look`
  and `start`. The puzzle's table and its `R1000` are pinned through the theorem, not by clicking
  (section 12).
- **That `main` prints `opened`'s text.** `printed` is about `opened`. `report` passes the text on, and no
  type says so.
