# 2024 Day 3: Mull It Over. A one-pass scanner, proven to find the instruction at every position

**Puzzle.** The input is corrupted memory: text in which instructions `mul(X,Y)` are hidden, X and Y each a number of one to three
digits. Anything else is junk, including near-misses such as `mul(4*`, `mul(6,9!`, `?(12,34)` or `mul ( 2 , 4 )`. Add up the
products of the real instructions. In the example,
`xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))` holds four of them: 2·4 + 5·5 + 11·8 + 8·5 = **161**.

Our input is 19,212 characters on six lines, with 754 occurrences of `mul(` and 714 real instructions. The Python reference
([`reference/part1.py`](reference/part1.py)) does it twice, with the regular expression `mul\(([0-9]{1,3}),([0-9]{1,3})\)` and with
the literal rule at every position, and gives **161289189** both ways.

**Plan.**

1. Classify each character once: one of the marks `m`, `u`, `l`, `(`, `,`, `)`, a digit, or junk.
2. The specification is the sentence: at each position, is there an instruction starting there? Sum the products over every position.
   It says nothing about the order of a scan, or about matches overlapping.
3. The program reads the memory once, left to right, with a small state machine that remembers how much of an instruction it has seen,
   the way a regular-expression engine or a hand-written lexer does.
4. Prove, for every text, that the pass computes the specification's sum. No run-time check, no refusal.

Today's ideas:

- **"At every position" as the specification.** `suffixSum(f, xs)` sums f over every suffix of a list, so f sees the text from its
  position on and can read as far as it likes. "Find all the matches" becomes "is there one here?", asked everywhere: no notion of a
  scan, of the leftmost match, or of overlaps.
- **A potential for a one-pass scanner** ([`lib/scan.fab`](../../lib/scan.fab), new). The pass's state is a promise: the instruction
  begun so far is still worth something, depending on what follows. If one step's gain plus the next state's promise is the current
  promise plus what the current position is worth, then the whole pass is the sum over every position. The induction is done once in
  the library; the day proves only the local law, by computation, one case per state and character.
- **"One to three digits" as a type**: `Factor` has three constructors, so a number of no digits or of four can't be written down.

On the FableScript side: why a proof wants a `data` of tokens rather than strings, `eq` on a derived enumeration inside the
specification, and proofs by computation over a state machine. Hitchhiker sections: §5 (refinement by `switch`), §7 (Π types), §9 (`Id`),
§16 (derived instances), §23 (erasure). Written for the released fable 0.48.0, checked with 0.48.1.

It builds on [2025 Day 6](../../2025/day06/README.md), where a one-pass program was also proven equal to a specification that reads
the input another way (pieces against a pass), and on `Digit` and `charsOf` from earlier days
([`lib/decimal.fab`](../../lib/decimal.fab), [`lib/reading.fab`](../../lib/reading.fab)).

## 1. The characters

A proof splits on constructors. It can't split on a `String`: `eq(c, "m")` doesn't compute when `c` is unknown, and a case split over
every string doesn't exist. So each character is classified once, into a small type that the rest of the program matches on:

```fable
data Mark { M | U | L | Open | Comma | Close | D | O | N | Quote | T } has <Eq>
data Tok { Sym(m : Mark) | Dig(d : Digit) | Junk }
```

```fable
function tok(c : String) -> Tok =
  eq(c, "m") ? Sym(M) : eq(c, "u") ? Sym(U) : eq(c, "l") ? Sym(L) :
  eq(c, "(") ? Sym(Open) : eq(c, ",") ? Sym(Comma) : eq(c, ")") ? Sym(Close) :
  eq(c, "d") ? Sym(D) : eq(c, "o") ? Sym(O) : eq(c, "n") ? Sym(N) : eq(c, "'") ? Sym(Quote) : eq(c, "t") ? Sym(T) :
  digitTok(digitOf(c))
```

(`D`, `O`, `N`, `Quote` and `T` are for part 2's `do()` and `don't()`. Part 1 reads them as marks that no instruction uses: to it they
are junk under another name, and its proofs below cover them as they cover `U`.)

`digitOf` is the library's ([`lib/decimal.fab`](../../lib/decimal.fab)): it compares the character with each digit's printed value,
so `"٣"` (an Arabic-Indic three, which Python's `\d` would accept) is junk. The memory is the whole text, newlines included, one token per
character:

```fable
function tokensOf(text : String) -> List<Tok> = map(tok, charsOf(text))
```

`charsOf` ([`lib/reading.fab`](../../lib/reading.fab), from 2025 Day 6) uses `substr`, which computes in types, where `stringSplit(s,
"")` doesn't. That matters for the pins (section 6). A newline is junk like any other character, so an instruction can't span two lines,
and there is no need to cut the text into lines.

`Mark` derives `Eq` (§16): `eq(m, w)` on two marks computes when both are constructors, and that is all the proofs need. `Tok` can't
derive it here, since `Digit` has no `Eq` instance; the one comparison the program makes is against a mark:

```fable
function isMark(t : Tok, w : Mark) -> Bool = switch t { Sym(m) => eq(m, w); Dig(d) => false; Junk => false; }
```

## 2. The specification

"X and Y are each 1-3 digit numbers." Written as a type, that is a choice of three:

```fable
data Factor { One(a : Digit) | Two(a : Digit, b : Digit) | Three(a : Digit, b : Digit, c : Digit) }
```

A number of no digits (`mul(,3)`) or of four (`mul(1234,5)`) is not a `Factor`, so no instruction can hold one. Its value is in `Int`,
and so are the products and the sum: nothing here is ever compared in a proof, so the release's missing `Int` laws don't matter.

An instruction is two factors, and what it is worth is their product (`worth` gives 0 for no instruction):

```fable
data Instr { Mul(x : Factor, y : Factor) }
function worth(o : Option<Instr>) -> Int = switch o { None => 0; Some(i) => switch i { Mul(x, y) => value(x) * value(y); }; }
```

The instruction that starts at the front of a list of tokens, if one does, is read in the order of the text: the four marks of `mul(`,
then a factor followed by `,`, then a factor followed by `)`:

```fable
const mulOpen : List<Mark> = Cons(M, Cons(U, Cons(L, Cons(Open, Nil))));
function instrAt(ts : List<Tok>) -> Option<Instr> = opening(mulOpen, ts)
```

```fable
function opening(ws : List<Mark>, ts : List<Tok>) -> Option<Instr> = switch ws {
  Nil => firstFactor(ts);
  Cons(w, more) => switch ts { Nil => None; Cons(t, rest) => isMark(t, w) ? opening(more, rest) : None; };
}
```

A factor is one digit, then up to two more, then the mark that must follow it. The three functions say exactly that: after one or two
digits, another digit or the separator; after three, only the separator:

```fable
function oneDigit(sep : Mark, a : Digit, ts : List<Tok>) -> Option<Then> = switch ts {
  Nil => None;
  Cons(t, rest) => switch t { Dig(b) => twoDigits(sep, a, b, rest); Sym(m) => eq(m, sep) ? Some(MkThen(One(a), rest)) : None; Junk => None; };
}
```

```fable
function threeDigits(sep : Mark, a : Digit, b : Digit, c : Digit, ts : List<Tok>) -> Option<Then> = switch ts {
  Nil => None;
  Cons(t, rest) => switch t { Dig(d) => None; Sym(m) => eq(m, sep) ? Some(MkThen(Three(a, b, c), rest)) : None; Junk => None; };
}
```

A space, a `*`, a `!`, a `]` are junk, so `mul ( 2 , 4 )`, `mul(4*` and `mul(32,64]` are no instructions; a fourth digit makes
`mul(1234,5)` none, rather than `mul(234,5)`, because the reading starts right after `mul(`. `mul(007,2)` is one: leading zeros are digits.

The answer is the sum over every position (`suffixSum`, [`lib/scan.fab`](../../lib/scan.fab)):

```fable
function at(ts : List<Tok>) -> Int = worth(instrAt(ts))
function total(text : String) -> Int = suffixSum<Tok>(at, tokensOf(text))
```

```fable
function suffixSum<A>(f : (List<A>) -> Int, xs : List<A>) -> Int = switch xs {
  Nil => 0;
  Cons(x, rest) => f(Cons(x, rest)) + suffixSum<A>(f, rest);
}
```

This is the puzzle's sentence with nothing added. A regular expression's `findall` reports the leftmost match, then searches again after
it, so the reference's first method relies on matches never overlapping. Here that question doesn't arise. (They can't overlap anyway:
an instruction contains only one `m`.)

## 3. The algorithm: one pass, and where it can go wrong

**Sizing it.** The specification itself would be fast enough: at each position it reads one character, unless the text there starts with
`mul(`, and then at most twelve. On our input that is at most about 27,500 character reads (twelve at each of the 754 `mul(`s, one elsewhere) for 19,212 positions. Every approach here is linear; there is
no complexity budget to worry about.

**One pass.** The way a regular-expression engine (a DFA) or a hand-written lexer does it: read each character once, keep a state that
says how much of an instruction has been seen, and add a product when a `)` closes one. The states:

```fable
data Seen {
  Start | SawM | SawMu | SawMul
  | X0 | X1(a : Digit) | X2(a : Digit, b : Digit) | X3(a : Digit, b : Digit, c : Digit)
  | Y0(x : Factor) | Y1(x : Factor, a : Digit) | Y2(x : Factor, a : Digit, b : Digit) | Y3(x : Factor, a : Digit, b : Digit, c : Digit)
}
```

`X2(a, b)` is "`mul(` and two digits of X"; `Y1(x, a)` is "`mul(`, X, `,` and one digit of Y". The digits seen so far are in the state,
as digits, so a state can't hold a fourth one. The step:

```fable
function next(s : Seen, t : Tok) -> Seen = switch s {
  Start => restart(t);
  SawM => isMark(t, U) ? SawMu : restart(t);
  SawMu => isMark(t, L) ? SawMul : restart(t);
  SawMul => isMark(t, Open) ? X0 : restart(t);
  X0 => switch t { Dig(a) => X1(a); Sym(m) => restart(t); Junk => Start; };
  X1(a) => switch t { Dig(b) => X2(a, b); Sym(m) => isMark(t, Comma) ? Y0(One(a)) : restart(t); Junk => Start; };
```

and so on for the other states, with a product added when a `)` arrives in a `Y` state:

```fable
function gain(s : Seen, t : Tok) -> Int = isMark(t, Close) ? closing(s) : 0
```

**The pitfall: where to start again.** When a character doesn't fit, the instruction begun is dead. A natural mistake is to start
looking again *after* that character. But the character that broke one instruction can begin the next: in `mul(12mul(3,4)` the `m`
that breaks the first `mul(` is the start of the second. So the pass starts again *at* that character:

```fable
function restart(t : Tok) -> Seen = isMark(t, M) ? SawM : Start
```

Is that enough? Could an instruction start *inside* the part already read, before the failing character? In general, yes: a pattern
that has a proper prefix which is also a suffix (like `abab`) needs the Knuth–Morris–Pratt failure function to fall back to a shorter
partial match. Here no: an instruction begins with `m`, and nothing the pass reads after an `m` while in a state is an `m`. That is a
paper argument, and section 4 turns it into a proof.

**Our input never tests it.** A pass that starts again *after* the failing character also gives 161289189 on our input: none of its 40
broken `mul(`s is followed directly by an `m`. Only the proof, and the made-up cases `mulmul`, `open-then-mul`, `digits-then-mul`,
`comma-then-mul` and `second-then-mul` in [`cases/`](cases/), would notice.

**In FableScript** the pass is `lib/scan.fab`'s `scan`, a tail call that the compiler turns into a `while (true)` loop (section 8), with
the step functions as arguments:

```fable
function scan<A, S>(next : (S, A) -> S, gain : (S, A) -> Int, s : S, xs : List<A>, acc : Int) -> Int = switch xs {
  Nil => acc;
  Cons(x, rest) => scan<A, S>(next, gain, next(s, x), rest, acc + gain(s, x));
}
```

```fable
function run(ts : List<Tok>) -> Int = scan<Tok, Seen>(next, gain, Start, ts, 0)
```

## 4. The proof: a potential

The pass and the specification walk the text differently: the specification starts a fresh reading at every position, the pass keeps one
reading going. To connect them, give each state a **potential**: what the instruction begun in that state is still worth, given the rest
of the text. It is the specification's own reader, resumed where the state has got to:

```fable
function pending(s : Seen, ts : List<Tok>) -> Int = switch s {
  Start => 0;
  SawM => worth(opening(Cons(U, Cons(L, Cons(Open, Nil))), ts));
  SawMu => worth(opening(Cons(L, Cons(Open, Nil)), ts));
  SawMul => worth(opening(Cons(Open, Nil), ts));
  X0 => worth(firstFactor(ts));
  X1(a) => worth(afterFirst(oneDigit(Comma, a, ts)));
```

and likewise for the other states. The library states what a potential must satisfy, for one step, as a type:

```fable
function ScanLaw<A, S>(next : (S, A) -> S, gain : (S, A) -> Int, f : (List<A>) -> Int, pending : (S, List<A>) -> Int) -> Type =
  (s : S, x : A, rest : List<A>) -> Id<Int>[gain(s, x) + pending(next(s, x), rest), pending(s, Cons(x, rest)) + f(Cons(x, rest))]
```

In words: what reading x adds, plus what is pending afterwards, is what was pending before it, plus what an instruction starting at x is
worth. Then the theorem, by induction on the list, once and for every scanner:

```fable
erased function scanIs<A, S>(next : (S, A) -> S, gain : (S, A) -> Int, f : (List<A>) -> Int, pending : (S, List<A>) -> Int,
                            law : ScanLaw<A, S>(next, gain, f, pending), ends : ScanEnds<A, S>(pending), s : S, xs : List<A>, acc : Int)
    -> Id<Int>[scan<A, S>(next, gain, s, xs, acc), acc + pending(s, xs) + suffixSum<A>(f, xs)] = switch xs {
  Nil => cong((z : Int) => acc + z, sym(ends(s)));
  Cons(x, rest) => trans(scanIs<A, S>(next, gain, f, pending, law, ends, next(s, x), rest, acc + gain(s, x)),
                         cong((z : Int) => acc + z + suffixSum<A>(f, rest), law(s, x, rest)));
}
```

`ScanEnds` says that nothing begun is worth anything when the text is over. The step case needs no arithmetic lemma: the release normalizes
linear sums, so `acc + gain + pending + sum` and `acc + (gain + pending) + sum` are the same term to it, and the products in `gain` are
opaque atoms that appear identically on both sides. This is the potential method of amortized analysis, with an equation where the
analysis of running time has an inequality.

**The day's lemma is local.** One state, one token, and any rest of the text:

```fable
erased function step(s : Seen, t : Tok, rest : List<Tok>)
    -> Id<Int>[gain(s, t) + pending(next(s, t), rest), pending(s, Cons(t, rest)) + at(Cons(t, rest))] = switch s {
```

Its proof is a case split, every leaf `Refl`:

```fable
  X1(a) => switch t { Sym(m) => switch m { M | U | L | Open | Comma | Close | D | O | N | Quote | T => Refl; }; Dig(d) => Refl; Junk => Refl; };
```

Twelve states, thirteen kinds of token (eight before part 2 added its five marks): in each case `next`, `gain`, `pending` and `at` compute, `rest` stays unknown, and both sides reduce
to the same term. The case "`X1(a)` reads an `m`" is the paper argument of section 3, checked: the pass goes to `SawM` and adds nothing;
the instruction begun is dead (`oneDigit` sees a mark that isn't `,`), and an instruction starting at the `m` is worth exactly what
`SawM` has pending. And where the argument says "nothing read after an `m` is an `m`", the proof needs nothing at all: `at` of a token
that isn't an `m` is 0 by computation.

The theorem for the day is the library's, applied:

```fable
erased function runIs(ts : List<Tok>) -> Id<Int>[run(ts), suffixSum<Tok>(at, ts)] =
  scanTotal<Tok, Seen>(next, gain, at, pending, (s, t, rest) => step(s, t, rest), (s) => ends(s), Start, (ys) => Refl, ts)
```

(`(ys) => Refl` is "nothing is pending at `Start`". The lemmas are passed eta-expanded, as lambdas.)

## 5. The answer, printed

```fable
data Answer(text : String) { MkAnswer(n : Int, erased ok : Id<Int>[n, total(text)]) }
function answer(text : String) -> Answer(text) = MkAnswer(run(tokensOf(text)), runIs(tokensOf(text)))
```

There is no test and no `Option`: every text has an answer, and its proof is the theorem. What is printed is the specification's sum, for
every text ([2025 Day 1 part 2](../../2025/day01/README.md)'s way of proving the read-out instead of pinning it):

```fable
erased function printed(text : String) -> Id<String>[showInt(answer(text).n), showInt(total(text))] =
  cong((z : Int) => showInt(z), answer(text).ok)
```

## 6. Pins

The proof says that the program computes what `total` says. What `total` says is held by pins on the puzzle's sentences, evaluated by the
checker on the text itself (through `tok` and `charsOf`):

```fable
const pin4446 : Id<Int>[total("mul(44,46)"), 2024] = Refl;
const read4446 : Id<Option<Instr>>[instrAt(tokensOf("mul(44,46)")), Some(Mul(Two(D4, D4), Two(D4, D6)))] = Refl;
const nothing : Id<Int>[total("mul(4* mul(6,9! ?(12,34) mul ( 2 , 4 )"), 0] = Refl;
const junkInside : Id<Int>[total("mul(2 ,4)mul(2,4 )mul(2*,4)mul(2,4!)mul(12 3,4)"), 0] = Refl;
const fourDigits : Id<Int>[total("mul(1234,5)mul(1,2345)"), 0] = Refl;
const restarts : Id<Int>[total("mul(1,mul(2,3)mmul(4,5)"), 26] = Refl;
const example161 : Id<Int>[total("xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))"), 161] = Refl;
```

`read4446` pins the reading itself, not only its product (44·46 is also 46·44, and 2024 is also 22·92). `fourDigits` pins "1-3":
a reader that kept the last three digits would give 234·5 + 1·345. `junkInside` closes the puzzle's `mul(4*` and `mul(6,9!` with a `)`
further on: junk after a digit breaks an instruction, whatever follows. `restarts` holds the specification to "every position", where a
specification written as a scan could have made the same mistake as the program. The whole example (71 characters, 71 positions) checks in
about a quarter of a second.

## 7. Try breaking it

Each variant was checked in the scratchpad with `fable check`.

| variant | caught by | error |
|---|---|---|
| `restart(t) = Start` (an `m` that breaks an instruction is forgotten) | `byToken`, the case `M` | ``cannot unify Id<Int>[0, 0] with Id<Int>[0, 0+at(Cons<Tok>(Sym(M), rest))]`` |
| only `SawM` forgets it (`isMark(t, U) ? SawMu : Start`, which loses `mmul(4,5)`) | `step`, the case `SawM`, `M` | the same |
| `X3` keeps the last three digits on a fourth (`mul(1234,5)` read as `mul(234,5)`) | `step`, the case `X3`, `Dig(d)` | ``cannot unify Id<Int>[0+pending(next(X3(a, b, c), Dig(d)), rest), …] with Id<Int>[0+pending(next(X3(a, b, c), Dig(d)), rest), 0]`` |
| `runIs` proven by `Refl` | `runIs` | ``cannot unify Id<Int>[run(ts), run(ts)] with Id<Int>[run(ts), suffixSum<Tok>(at, ts)]`` |
| `closing(Y0(x))` is `value(x) * 0` (a `)` right after the comma "closes" `mul(2,)`) | nothing: it checks, and is harmless | |

The first two are the pitfall of section 3, and both are type errors at the exact state and character where the pass goes wrong. The
second gives the right answer on our input: only the proof and the cases see it. The last variant is no bug at all: the checker
normalizes `value(x) * 0` to 0, the state after it is `Start` either way, and the answers are the same for every text.

What the proof can't catch is a specification and a program wrong in the same way. Two such variants, each changed in the reader
(`oneDigit`, `twoDigits`, `threeDigits`) and in the pass (`next`) together, check with the pins deleted:

| joint variant | caught by | error |
|---|---|---|
| a fourth digit pushes the first out (`mul(1234,5)` is `mul(234,5)`) | the pin `fourDigits` only | ``cannot unify Id<Int>[…] (that is, Id<Int>[1515, 1515], …) with Id<Int>[total("mul(1234,5)mul(1,2345)"), 0] (that is, Id<Int>[1515, 0], …)`` |
| junk after a digit is skipped (`mul(12 3,4)` is `mul(123,4)`) | the pin `junkInside` only | ``… (that is, Id<Int>[524, 0], within the printer's evaluation budget)`` |

The second one passed every pin we had first: the puzzle's `mul(4*` and `mul(6,9!` never reach a `)`, so a reader that skips junk
after a digit gives 0 on them anyway. `junkInside` was added for it. In both cases the error is the value the pin found, printed next to
the one it expected.

## 8. Running it

```
fable run 2024/day03/part1.fab 2024/day03/example     # 161
fable run 2024/day03/part1.fab 2024/day03/input       # 161289189
scripts/run.sh 2024 3 1                               # both bundles, timed
python3 2024/day03/reference/sweep.py                 # 300 random inputs against the reference
```

`fable check` takes about 6.6 s, of which 5.3 s go to the imported `lib/` modules (`decimal.fab` brings `bin.fab` and `natprops.fab` along,
for `Digit` and `digitOf`) and sections 1–3. The day's proofs cost well under half a second, the pins about a second. Part 2's five marks
changed none of this: the file before and after them, timed back to back, checks in the same time. `fable run` pays the same before it
starts.

Both bundles take about 60 ms on the input, 90–100 ms on it three times over and 0.21 s on it ten times over (192,120 characters). The pass,
`charsOf` and `map` are loops in the emitted JavaScript (`while (true)`, the lists built front first), so nothing grows the stack: the
case `long` is 240,000 characters. The erased lemmas are gone from both bundles, and `MkAnswer` keeps only `n`. The functions that only
types use (`pending`, `ScanLaw`, `suffixSum`) were gone from the optimized bundle until part 2 exported them: `--opt` keeps an exported
function, called or not, so `pending`, `suffixSum` and the specification are back in it, uncalled (455 lines became 703). The plain bundle
keeps them anyway, as it keeps every function of the file and of the modules it imports. In the optimized bundle the pass is:

```
function scan($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    ...
      default: { let x = $v.head; let rest = $v.tail; $p0 = next; $p1 = gain; $p2 = next(s, x); $p3 = rest; $p4 = acc + gain(s, x); continue; }
```

The cases in [`cases/`](cases/) cover a broken instruction followed at once by the next one (after `mul`, `mul(`, digits, a comma, digits
of Y), four- and five-digit factors, leading zeros (`mul(007,3)` is 21), `mul(,3)`, `mul(2,)`, signs, capitals, spaces anywhere, three
arguments, extra parentheses, Arabic-Indic digits, an instruction cut by a newline and one cut by the end of the text, the largest
product, CRLF, no newline at the end, an empty input and a long one. [`results.md`](results.md) has every case under `fable run` and
both bundles: they agree. The sweep ([`reference/sweep.py`](reference/sweep.py)) draws memory from pieces of instructions, runs of one to
five digits and a little junk, so that near-misses are common: 300 inputs, 1,443 instructions, 173 inputs where a broken instruction runs
into a real one, 76 with a factor of four or more digits; 0 differences. (Part 2 added toggles to its pieces, so its counts are now
part 2's, in section 14.)

## What is *not* proven

- **The specification**: `tok` (with `digitOf`), `tokensOf`, `instrAt` with its helpers, `value`, `worth`, `at`, `total` and
  `suffixSum` say what the puzzle says. They are short, and pinned on its sentences; section 7 shows two mistakes that only the pins
  catch.
- **Getting to the characters**: reading the file, and `charsOf` (one `substr` per position, up to `strlen`). JavaScript's string length
  counts UTF-16 code units, so a character outside the Basic Multilingual Plane would be two junk tokens; that changes nothing, since junk
  is junk.
- **The compiler** and node.

The pass itself has no unproven part: there is no run-time check and no refusal.

# Part 2

The memory also holds `do()` and `don't()`: each enables or disables the `mul` instructions after it, the most recent one applies, and at
the start they are enabled. The answer is the sum over the enabled instructions only: 48 for the new example, **83595109** for our input
(373 of the 714 instructions, after 41 `do()` and 38 `don't()`).

The plan is part 1's, with one more ingredient. The specification is still a sum over every position, but each position now has a
*mode* that the positions before it set: a fold from the left inside a sum. The program is still one pass, now with three things
moved by each character: part 1's machine for instructions, a second machine for toggles, and the mode. The proof is again a potential,
and the library theorem grows a second one: the mode the specification will have, seen from where the pass is.

## 9. The specification: a mode that earlier positions set

Part 1's characters get five more marks (section 1): `d`, `o`, `n`, `'` and `t`. A toggle at a position is read like an instruction, by
an anchored reader that answers what it sets, if anything:

```fable
function toggleAt(ts : List<Tok>) -> Option<Bool> = switch ts {
  Nil => None;
  Cons(t, rest) => isMark(t, D) ? afterD(rest) : None;
}
```

`afterD`, `afterDo`, `dontFrom` and `closeWith` read the rest, mark by mark; only `do()` gives `Some(true)` and only `don't()`
`Some(false)`. "Only the most recent applies" is a sum whose positions hand a mode on, in [`lib/scan.fab`](../../lib/scan.fab)'s new
section S3:

```fable
function modeSum<A, C>(set : (List<A>) -> Option<C>, f : (C, List<A>) -> Int, c : C, xs : List<A>) -> Int = switch xs {
  Nil => 0;
  Cons(x, rest) => f(c, Cons(x, rest)) + modeRest<A, C>(set, f, c, set(Cons(x, rest)), rest);
}
function modeRest<A, C>(set : (List<A>) -> Option<C>, f : (C, List<A>) -> Int, c : C, o : Option<C>, rest : List<A>) -> Int = switch o {
  None => modeSum<A, C>(set, f, c, rest);
  Some(d) => modeSum<A, C>(set, f, d, rest);
}
```

Each position sees the mode c that the earlier ones left, and hands on what it sets, if it sets anything, else c. Read from the left, the
last toggle before a position is the one whose value arrives there: "the most recent applies" needs no search backwards. The day's
specification is that sum, with part 1's instruction counted where the mode is on:

```fable
function enabled(c : Bool, ts : List<Tok>) -> Int = c ? at(ts) : 0
function total2(text : String) -> Int = modeSum<Tok, Bool>(toggleAt, enabled, true, tokensOf(text))
```

Two choices that the puzzle leaves open turn out not to matter, and one does:

- **A toggle applies after its own position.** `modeSum` gives f the old mode and hands the new one on. The other order would read the
  same: a toggle starts with `d` and an instruction with `m`, so no position has both, and `eitherOrder` proves it, a case split on the
  first token:

  ```fable
  erased function eitherOrder(c : Bool, t : Tok, rest : List<Tok>)
      -> Id<Int>[enabled(withDefault<Bool>(c, toggleAt(Cons(t, rest))), Cons(t, rest)), enabled(c, Cons(t, rest))] = switch t {
  ```

  (`withDefault` is `fable:option`'s: the value in a `Some`, else the default.)
- **A toggle's mode holds from its first character**, while the pass learns it only at its `)`. Nothing between them can be an
  instruction, so this doesn't matter either; section 11 proves it (`instrMode`).
- **The mode runs across lines.** The memory is one program with six lines. With the mode reset at every line our input's answer would be
  85698778, not 83595109. The tokens see a newline as junk, so the specification can't even express a reset, but a joint mistake could
  (a newline token in both), so a pin holds it (section 12).

`modeSum` takes the mode as `Option<C>`, so a position can only *replace* the mode, not update it (no counter of nested toggles, say).
That is what the puzzle needs, and it keeps the pins fast, for a reason in section 11.

## 10. The algorithm: three machines in one pass

The reference ([`reference/part2.py`](reference/part2.py)) walks one regular expression for all three instructions with a flag. That is
O(n) and needs the fact that no two matches overlap (each has one `m` or one `d`, and only at its start). Our pass is O(n) as well, one
state per character, and needs no such fact: it runs part 1's machine unchanged, and next to it a machine for toggles:

```fable
data Toggling { Idle | SawD | SawDo | DoOpen | SawDon | SawDonQ | SawDont | DontOpen }
function restartT(t : Tok) -> Toggling = isMark(t, D) ? SawD : Idle
```

```fable
  SawDo => isMark(t, Open) ? DoOpen : isMark(t, N) ? SawDon : restartT(t);
```

The pitfall of part 1 comes back here: a `d` that breaks a toggle begins the next one (`ddo()`, `don'do()`), so the machine restarts *at*
the breaking character (`restartT`). The mode changes when a toggle's `)` is read:

```fable
function setMode(g : Toggling, t : Tok, on : Bool) -> Bool = isMark(t, Close) ? closed(g, on) : on
data Pass { MkPass(on : Bool, mul : Seen, tog : Toggling) }
function next2(s : Pass, t : Tok) -> Pass = switch s { MkPass(on, ms, g) => MkPass(setMode(g, t, on), next(ms, t), nextT(g, t)); }
function gain2(s : Pass, t : Tok) -> Int = switch s { MkPass(on, ms, g) => on ? gain(ms, t) : 0; }
function run2(ts : List<Tok>) -> Int = scan<Tok, Pass>(next2, gain2, MkPass(true, Start, Idle), ts, 0)
```

The library's `scan` runs it: part 1's loop, with a bigger state. The two machines run side by side and never look at each other; the only
coupling is that an instruction's gain counts when the mode is on. The cost is a `MkPass` per character, and it doesn't show: part 2 takes
the time part 1 takes (section 14).

## 11. The proof: two potentials

Part 1's theorem needed one potential, what the instruction begun is still worth. The mode needs a second: the mode the *specification*
has at the current position, seen from the pass's state. The two can differ. After `don'` the pass's mode is still on, but the
specification already counts from the `d` with the mode off, if the toggle finishes. So the potential is the specification's toggle
reader, resumed where the toggle machine has got to:

```fable
function togPending(g : Toggling, ts : List<Tok>) -> Option<Bool> = switch g {
  Idle => None;
  SawD => afterD(ts);
  SawDo => afterDo(ts);
```

```fable
function mode2(s : Pass, ts : List<Tok>) -> Bool = switch s { MkPass(on, ms, g) => withDefault<Bool>(on, togPending(g, ts)); }
function pending2(s : Pass, ts : List<Tok>) -> Int = switch s { MkPass(on, ms, g) => on ? pending(ms, ts) : 0; }
```

The library's theorem asks for two local laws: the accounting of part 1, with f at the specification's mode, and that one step moves
that mode as the specification does:

```fable
function ModeLaw<A, S, C>(next : (S, A) -> S, gain : (S, A) -> Int, f : (C, List<A>) -> Int, mode : (S, List<A>) -> C,
                          pending : (S, List<A>) -> Int) -> Type =
  (s : S, x : A, rest : List<A>) -> Id<Int>[gain(s, x) + pending(next(s, x), rest),
                                            pending(s, Cons(x, rest)) + f(mode(s, Cons(x, rest)), Cons(x, rest))]
```

```fable
function ModeMoves<A, S, C>(next : (S, A) -> S, set : (List<A>) -> Option<C>, mode : (S, List<A>) -> C) -> Type =
  (s : S, x : A, rest : List<A>) -> Id<C>[mode(next(s, x), rest), withDefault<C>(mode(s, Cons(x, rest)), set(Cons(x, rest)))]
```

`modeIs` proves by induction that the pass is the accumulator plus both potentials plus the sum, and `modeTotal` starts it from a state
with nothing begun. The second law is a case split again (`togStep`, eight toggle states × thirteen tokens, every leaf `Refl`). The first
is part 1's `step`, weighted by the mode, plus the two facts that the lag of section 9 asks for:

```fable
erased function step2(s : Pass, t : Tok, rest : List<Tok>)
    -> Id<Int>[gain2(s, t) + pending2(next2(s, t), rest), pending2(s, Cons(t, rest)) + enabled(mode2(s, Cons(t, rest)), Cons(t, rest))] = switch s {
  MkPass(on, ms, g) =>
    trans(cong((z : Int) => (on ? gain(ms, t) : 0) + z, modeKeeps(on, ms, g, t, rest)),
    trans(onStep(on, ms, t, rest),
          cong((z : Int) => (on ? pending(ms, Cons(t, rest)) : 0) + z, sym(instrMode(on, g, t, rest)))));
}
```

- `instrMode`: a toggle begun doesn't change whether the instruction at t counts. If t is an `m`, it breaks every toggle begun
  (`togPending(g, …)` is `None`, so the specification's mode is the pass's); if it isn't, `at` is 0 whatever the mode.
- `modeKeeps`: the potential after the character weights what part 1's machine has pending by the *new* mode, and part 1's `step`
  (`onStep`) by the old one. They differ only at a toggle's `)`, and after a `)` part 1's machine has nothing pending (`closeIdle`, twelve
  cases).

Neither fact is a sentence in a comment: forget the `m` case and `instrMode` doesn't check; drop `closeIdle` and `modeKeeps` doesn't
(section 13). The theorem for the day is the library's, applied:

```fable
erased function run2Is(ts : List<Tok>) -> Id<Int>[run2(ts), modeSum<Tok, Bool>(toggleAt, enabled, true, ts)] =
  modeTotal<Tok, Pass, Bool>(next2, gain2, toggleAt, enabled, mode2, pending2, (s, t, rest) => step2(s, t, rest), (s, t, rest) => moves2(s, t, rest),
                             (s) => ends2(s), MkPass(true, Start, Idle), true, (ys) => Refl, (ys) => Refl, ts)
```

Two things about the checker shaped the library's statement.

**No `cong` on the mode inside a `modeSum`.** The first `modeIs` rewrote the mode argument with `cong((c : C) => … modeSum(upd, f, c,
rest), moves(…))`, and was refused: ``budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index
is too large to compare; raise --force-depth or reduce the index``. Shrunk, the problem has nothing to do with modes. For any recursive `g`
whose recursive call sits under `+` or a constructor, `Id<Int>[a, b]` can't be turned into `Id<Int>[g(a, rest), g(b, rest)]` for an
unknown `rest`, not even by `switch e { Refl => Refl; }`, and not even when `g` ignores a. It works when the list differs instead
(`g(a, xs)`, `g(a, ys)`), when `g` is a tail call, or when `g` isn't recursive. So `modeIs` takes the mode as a variable c with an
equation `e : Id<C>[mode(s, xs), c]`, and uses e only where c meets f, which isn't recursive.

**Hand on a value, not a term.** The first `modeSum` updated the mode with a function, `ms(upd, f, upd(c, Cons(x, rest)), rest)`. It is
correct, but the checker doesn't share the unevaluated `upd(…)` it hands on, and every later position reads it again. A pin of 10 junk
characters cost 0.3 s of `fable check`, 16 cost 2 s, 20 cost 27 s, whatever the characters were; the pin of the puzzle's example (73 positions)
didn't finish in a minute. `modeRest` takes the mode apart with a `switch` first, so what goes on is c or the value set: 20 positions cost 0.1 s,
and all of section 12's pins together well under a second.

## 12. Pins

The new specification is `toggleAt` and its helpers, `enabled`, `total2` and `modeSum`. The checker runs them on the puzzle's sentences:

```fable
const doIs : Id<Option<Bool>>[toggleAt(tokensOf("do()")), Some(true)] = Refl;
const dontIs : Id<Option<Bool>>[toggleAt(tokensOf("don't()")), Some(false)] = Refl;
const notToggles3 : Id<Option<Bool>>[toggleAt(tokensOf("dont()")), None] = Refl;
const recent : Id<Int>[total2("mul(2,3)don't()mul(4,5)do()don't()mul(6,7)don't()do()mul(8,9)"), 78] = Refl;
const brokenToggle : Id<Int>[total2("don't(mul(2,3)ddon't()mul(4,5)"), 6] = Refl;
const acrossLines : Id<Int>[total2("don't()\nmul(2,3)\ndo()\nmul(4,5)"), 20] = Refl;
```

`recent` is "the most recent applies" for two toggles in a row, in both orders: 6 + 72 = 78, the first instruction enabled from the
start and the last one after `don't()do()`. (Starting disabled would give 72.) The file also pins `do ()`, `don't(` and the
whole example (48).

## 13. Try breaking it

Each variant was checked in the scratchpad, with the pins and with them deleted. The program alone, wrong:

| variant | caught by |
|---|---|
| `restartT(t) = Idle` (a `d` that breaks a toggle is forgotten) | `togStep`, the case `Idle`, `Sym(D)` |
| `closed(DoOpen, on) = on` (`do()` does nothing) | `togStep`, the case `DoOpen`, `Sym(Close)` |
| `setMode(g, t, on) = closed(g, on)` (any character closes a toggle) | `togStep`, the case `DoOpen`, `Sym(M)` |
| `DoOpen => DoOpen` in `nextT` (a toggle never ends) | `togStep`, the case `DoOpen`, `Sym(M)` |
| `gain2` ignores the mode | `step2` |
| `mode2` without the toggle begun (the potential is the pass's mode) | `step2` |
| `modeKeeps` without `closeIdle` | `modeKeeps`, the case `Close` |
| `instrMode` without its `m` case (`zeroBoth` there too) | `instrMode`: ``cannot unify Id<Int>[at(Cons<Tok>(Sym(M), rest)), at(Cons<Tok>(Sym(M), rest))] with Id<Int>[at(Cons<Tok>(Sym(m), rest)), 0]`` |

The `togStep` errors name the toggle state and the token. For `do()` doing nothing, the first line is
``cannot unify Id<Bool>[withDefault<Bool>(setMode(DoOpen, Sym(Close), on), …), …] with Id<Bool>[…, withDefault<Bool>(withDefault<Bool>(on,
togPending(DoOpen, Cons<Tok>(Sym(Close), rest))), toggleAt(Cons<Tok>(Sym(Close), rest)))]``: the pass keeps `on`, the specification
has `true` there.

One variant is refused and is no bug: `gain2` at the mode *after* the character (`setMode(g, t, on) ? gain(ms, t) : 0`). It prints 48
and 83595109, and we expect it to be right for every text: a `)` that closes an instruction can't also close a toggle, since the character
before it is a digit in one case and a `(` in the other. But `step2` is stated for every pair of states, part 1's `Y1` next to `DoOpen`
included, and those never occur together. Proving the variant would take an invariant tying the two machines together; we didn't, since
the program doesn't use it. As in [2024 Day 2 part
2](../day02/README.md), work out which kind a refusal is before writing it up.

What the proof can't see is a specification and a program wrong together. Three such variants check with the pins deleted, and each is
caught by a pin:

| joint variant | prints | caught by |
|---|---|---|
| `do()` and `don't()` swapped | 121, 80299108 | `doIs`, `dontIs`, `example48` |
| disabled at the start | 40, 80990081 | `recent`, `example48` |
| `dont()` without the quote | 161, 161289189 | `dontIs`, `notToggles3`, `example48` |

The third prints part 1's answers: only `don't()` disables, and the variant reads none.

## 14. Running it

```
fable run 2024/day03/part2.fab 2024/day03/cases/example2   # 48
fable run 2024/day03/part2.fab 2024/day03/input            # 83595109
scripts/run.sh 2024 3 2                                    # both bundles, timed
python3 2024/day03/reference/sweep.py                      # both parts, 300 random inputs
```

The example of part 2 is not part 1's, so it lives in `cases/example2`, and `results.md` runs both parts on both examples.

`fable check` takes about 7.8 s, of which about 6.5 s are `part1.fab` checked again (its pins included) with the `lib/` modules. Part 2's
own proofs and pins cost about 1.3 s. Both bundles take 60–70 ms on the input, about 100 ms on it three times over and 0.21–0.22 s on
it ten times over: the same as part 1. The pass is `scan`'s `while (true)`, calling `next2` and `gain2`, and
`togPending`, `mode2`, `pending2` and `modeSum` are gone from the optimized bundle; the plain one keeps them, uncalled.

Our input exercises less than the rules: it has no broken toggle at all (no `do(`, `don't(` or `dont` without its end, and no toggle cut
by the next `d`). Only the proof, the pins and the cases see `restartT`. The cases add near-miss toggles, a text ending in the middle of a
toggle, a `don't()` at the very end, toggles across lines, toggles broken into the next one, and 10,000 alternating `do()` and `don't()`.
The sweep now draws toggles and their near-misses too, and runs both parts against both references: 300 inputs (seed 1), 107 where the
toggles change the answer, 89 with a toggle before an instruction on a later line, 154 with a broken toggle running into the next one; 0
differences, and the same with seed 2.

## What is *not* proven (part 2)

- **The specification**: `toggleAt` with its helpers, `enabled`, `total2`, and `modeSum` with `modeRest`, on top of part 1's. They are
  pinned on the puzzle's sentences; section 13 shows three mistakes only the pins catch.
- **Getting to the characters**, as in part 1.
- **The compiler** and node.

The pass has no unproven part, as in part 1: the lag between a toggle's first character and its `)` is a lemma (`instrMode`,
`modeKeeps`), and so is the order of a toggle and an instruction at one position (`eitherOrder`).
