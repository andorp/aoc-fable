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
§16 (derived instances), §23 (erasure). Checked with the released fable 0.48.0.

It builds on [2025 Day 6](../../2025/day06/README.md), where a one-pass program was also proven equal to a specification that reads
the input another way (pieces against a pass), and on `Digit` and `charsOf` from earlier days
([`lib/decimal.fab`](../../lib/decimal.fab), [`lib/reading.fab`](../../lib/reading.fab)).

## 1. The characters

A proof splits on constructors. It can't split on a `String`: `eq(c, "m")` doesn't compute when `c` is unknown, and a case split over
every string doesn't exist. So each character is classified once, into a small type that the rest of the program matches on:

```fable
data Mark { M | U | L | Open | Comma | Close } has <Eq>
data Tok { Sym(m : Mark) | Dig(d : Digit) | Junk }
```

```fable
function tok(c : String) -> Tok =
  eq(c, "m") ? Sym(M) : eq(c, "u") ? Sym(U) : eq(c, "l") ? Sym(L) :
  eq(c, "(") ? Sym(Open) : eq(c, ",") ? Sym(Comma) : eq(c, ")") ? Sym(Close) : digitTok(digitOf(c))
```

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
  X1(a) => switch t { Sym(m) => switch m { M | U | L | Open | Comma | Close => Refl; }; Dig(d) => Refl; Junk => Refl; };
```

Twelve states, eight kinds of token: in each case `next`, `gain`, `pending` and `at` compute, `rest` stays unknown, and both sides reduce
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
function answer(text : String) -> Answer(text) = MkAnswer(text, run(tokensOf(text)), runIs(tokensOf(text)))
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

`fable check` takes about 6 s, of which 4.6 s are the imported `lib/` modules (`decimal.fab` brings `bin.fab` and `natprops.fab` along, for
`Digit` and `digitOf`). The day's proofs cost about 0.2 s, the pins about 0.8 s. `fable run` pays the same before it starts.

Both bundles take about 55 ms on the input, 90 ms on it three times over and 0.22 s on it ten times over (192,120 characters). The pass,
`charsOf` and `map` are loops in the emitted JavaScript (`while (true)`, the lists built front first), so nothing grows the stack: the
case `long` is 240,000 characters. The erased lemmas are gone from both bundles, and `MkAnswer` keeps only `n`. The functions that only
types use (`pending`, `ScanLaw`, `suffixSum`) are gone from the optimized bundle; the plain one keeps them, uncalled, as it keeps every
function of the file and of the modules it imports. In the optimized bundle the pass is:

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
into a real one, 76 with a factor of four or more digits; 0 differences.

## What is *not* proven

- **The specification**: `tok` (with `digitOf`), `tokensOf`, `instrAt` with its helpers, `value`, `worth`, `at`, `total` and
  `suffixSum` say what the puzzle says. They are short, and pinned on its sentences; section 7 shows two mistakes that only the pins
  catch.
- **Getting to the characters**: reading the file, and `charsOf` (one `substr` per position, up to `strlen`). JavaScript's string length
  counts UTF-16 code units, so a character outside the Basic Multilingual Plane would be two junk tokens; that changes nothing, since junk
  is junk.
- **The compiler** and node.

The pass itself has no unproven part: there is no run-time check and no refusal.
