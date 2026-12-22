# 2024 Day 17: Chronospatial Computer. A machine as eight rules, a program proven to follow them, and an input found backwards

**Puzzle.** A computer with 3-bit instructions and three registers A, B and C runs a short program. What does it print, joined by commas? The example gives **4,6,3,5,6,3,5,2,1,0**.

Our input has a 26-bit A and a program of eight instructions that loops nine times. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **1,3,5,1,7,2,5,1,6**.

Any interpreter is fast enough. What can go wrong is one of the eight instructions: a register mixed up, a jump two places off. A wrong instruction still prints numbers. So the work goes into saying what each
instruction *does*, and proving that the program does that.

**Plan.**

1. Write the manual as a relation, a rule per instruction, over natural numbers. Nothing runs it.
2. Prove that the rules leave no choice: one program and one start give one output.
3. Write the instructions on binary numbers, each with a proof that it follows its rule.
4. Loop, with the steps so far carried along in the types.

Today's ideas:

- **An operational semantics**: a machine as a relation between states, with an event for what a step says ([`lib/emit.fab`](../../lib/emit.fab)).
- **Division, remainder and exclusive or as specifications**: a type that says what the result *is*, with a theorem that only one number fits ([`lib/bitwise.fab`](../../lib/bitwise.fab)).
- **A theorem in place of a run** that is too long for the checker.

Hitchhiker sections: §5 (refinement by `switch`), §6 (indexed families), §9 (`Id`), §23 (erasure). Written for the released fable 0.48.1.

(Part 2 is [below](#part-2).)

## 1. The manual

Opcodes, operands and outputs are "3-bit numbers (0 through 7)", so an 8 can't be written:

```fable
data Three { T0 | T1 | T2 | T3 | T4 | T5 | T6 | T7 }
data State { MkState(ip : Nat, a : Nat, b : Nat, c : Nat) }
```

A combo operand has a value, except for 7, which "is reserved":

```fable
function combo(x : Three, a : Nat, b : Nat, c : Nat) -> Option<Nat> = switch x {
  T0 | T1 | T2 | T3 => Some(literal(x));
  T4 => Some(a);
  T5 => Some(b);
  T6 => Some(c);
  T7 => None;
}
```

What an instruction does is an indexed family. `Does[op, x, s, MkEvent(said, t)]` reads: opcode `op` with operand `x` takes state `s` to `t` and outputs `said`. Three of its nine rules:

```fable
data Does[op : Three, x : Three, s : State, e : Event<State, Three>] {
    Adv<x : Three, ip : Nat, a : Nat, b : Nat, c : Nat, v : Nat, q : Nat>(val : Id<Option<Nat>>[combo(x, a, b, c), Some(v)], div : Quot(a, pow2(v), q))
      -> Does[T0, x, MkState(ip, a, b, c), MkEvent(None, MkState(S(S(ip)), q, b, c))]
  | Stay<x : Three, ip : Nat, b : Nat, c : Nat>() -> Does[T3, x, MkState(ip, Z, b, c), MkEvent(None, MkState(S(S(ip)), Z, b, c))]
  | Jump<x : Three, ip : Nat, a : Nat, b : Nat, c : Nat>() -> Does[T3, x, MkState(ip, S(a), b, c), MkEvent(None, MkState(literal(x), S(a), b, c))]
```

`adv` is "the numerator is the value in the A register, the denominator is 2 to the power of the combo operand", almost word for word. `jnz` has two rules, told apart by the shape of A in the index: `Z` or `S(a)`.
An instruction that needs operand 7 has no rule, because no `v` makes `None` equal to `Some(v)`. `bxc` has no `val` field: it "reads an operand but ignores it", so 7 is fine there
([`cases/literal-seven`](cases/literal-seven)).

A step also reads the two numbers at the instruction pointer:

```fable
data Step(prog : List<Three>, s : State, e : Event<State, Three>) {
  Exec(op : Three, x : Three, opAt : Id<Option<Three>>[nth<Three>(prog, ipOf(s)), Some(op)], xAt : Id<Option<Three>>[nth<Three>(prog, S(ipOf(s))), Some(x)],
    does : Does[op, x, s, e])
}
```

## 2. Division and exclusive or, as sentences

`Quot`, `Rem` and `IsXor` in `lib/bitwise.fab` say what the result is, not how to get it:

```fable
data Quot(n : Nat, d : Nat, q : Nat) { MkQuot(rest : Nat, sum : Id<Nat>[n, natAdd(natMul(d, q), rest)], less : Id<Bool>[natLeq(S(rest), d), true]) }
function bitAt(i : Nat, n : Nat) -> Bool = switch i { Z => odd(n); S(j) => bitAt(j, half(n)); }
function IsXor(a : Nat, b : Nat, x : Nat) -> Type = (i : Nat) -> Id<Bool>[bitAt(i, x), xor(bitAt(i, a), bitAt(i, b))]
```

A specification like this could be too weak. If it allowed two results, a program could return either. So each comes with a theorem that one number fits: `oneQuot` and `oneRem` from the uniqueness of division
([Day 7](../day07/README.md)), and `oneXor` because numbers with the same bits are equal (`sameBits`).

## 3. The run, and why it has one output

`lib/emit.fab` turns a step relation into runs: `Emits(step, done)[s, os, e]` says that from `s` the process outputs `os` and stops in `e`.

```fable
function Prints(prog : List<Three>, s : State, os : List<Three>, e : State) -> Type = Emits<State, Three>(stepOf(prog), halted(prog))[s, os, e]
data Answer(prog : List<Three>, start : State) { MkAnswer(outs : List<Three>, erased last : State, erased run : Prints(prog, start, outs, last)) }
```

The theorem `oneOutput` says that two answers for one start have the same `outs`. It needs that each instruction does one thing (`oneDoes`), and that a halted computer has no step (`noStep`).

This tests the wording of the rules. Suppose `Stay` allowed any A, so that `jnz` *may* fall through. Every step of our program would still follow a rule: with `oneOutput` and the examples deleted, that file checks. Only the uniqueness
proof objects: `coverage error: switch is not exhaustive: missing case Jump`.

## 4. The instructions in binary

A register can hold a number of any size, so the program keeps them as `lib/bin.fab`'s `Bin`, lowest bit first, whose meaning is `toNat`. Two new operations:

```fable
function shr(k : Bin, a : Bin) -> Bin = isZero(a) ? BZ : isZero(k) ? a : (switch k {
  BZ => a;
  B0(h) => shr(h, shr(h, a));
  B1(h) => highBits(shr(h, shr(h, a)));
})
```

**The trap in a shift** is the shift count. It is a register, so it may be 52 million, or 10²⁰, and `2 ** v` then doesn't fit in memory. A loop that halves v times doesn't end either. `shr` goes through the *bits* of the count: 2h places are h places, twice.
Both tests in front matter:

- *Nothing left of a*: stop. The number of halvings is then at most about the length of a ([`cases/huge-shift`](cases/huge-shift)).
- *Nothing left of k*: stop. Our first version didn't have this test. It was proven correct, passed the example and the input, and hung in the random sweep. `bxor` leaves zeros above the top bit (`5 xor 5` is `B0(B0(B0(BZ)))`), and each
  such zero in the count doubled the number of calls: 60 zeros, 2⁶⁰ calls ([`cases/shift-by-xor`](cases/shift-by-xor)). *A proof that a result is right says nothing about when it arrives.*

`shrSound` proves that `shr(k, a)` is the `Quot` of a by `pow2(toNat(k))`. That power is never computed. `bxorSound` proves `bxor` by the bits, and `lowThreeSound` that the lowest three bits are the remainder modulo 8, the puzzle's
"(thereby keeping only its lowest 3 bits)".

Zeros above the top bit are also why `jnz` asks `isZero(a)` and doesn't match on `BZ`.

One instruction then returns the new registers with the proof of the step:

```fable
  Some(w) => Moved(None, S(S(ip)), shr(w, a), b, c, Exec(T0, x, opAt, xAt, Adv(ev, shrSound(w, a))));
```

There is no run-time check anywhere. As on [Day 15](../day15/README.md), checking a simulation would mean running it again.

## 5. The loop

```fable
function run(fuel : Nat, prog : List<Three>, erased start : State, ip : Nat, a : Bin, b : Bin, c : Bin, back : List<Three>,
    erased sofar : Spoken<State, Three>(stepOf(prog), start)[back, at(ip, a, b, c)]) -> Outcome(prog, start) = switch fuel {
```

`back` is the output, newest first. `sofar` is the proof that the steps so far printed it, and it is erased. When the computer halts, `spokenEmits` turns it into a run whose output is `reverse(back)`, with no cast. The body is one expression
and `run` calls itself last, so the JavaScript is a `while (true)`:

```js
case "Moved": { let o = $v1.o; … $p0 = k; $p1 = prog; $p2 = jp; $p3 = a2; $p4 = b2; $p5 = c2; $p6 = say(o, back); continue; }
```

`3,0` with a nonzero A runs for ever. `fuel` stops the program at a million instructions, with `refused: still running`.

**Cost.** An instruction costs O(length of the registers), plus the walk to the instruction pointer in the list. Both bundles take about 0.12 s on our input. Of that, 0.09 s and 75 MB go into building `fuel`, a million in unary: with a thousand it
takes 0.02 s, as long as node with nothing to do. A million instructions take 0.2 to 0.4 s, and an A of
2,000 digits (some 6,600 rounds for the example's program) 0.4 s. Reading a numeral of about 3,000 digits overflows node's stack ([Day 1](../day01/README.md)).

## 6. Compile-time examples

The puzzle's small examples are derivations, written with the rules and no program in between:

```fable
erased function setsB() -> Prints(p26, MkState(Z, Z, Z, intToNat(9)), Nil, MkState(S(S(Z)), Z, S(Z), intToNat(9))) =
  Speak(Exec(T2, T6, Refl, Refl, Bst(Refl, MkRem(S(Z), Refl, Refl))), Quit(trivial))
```

The long examples are a problem. On top of the 7 s for the rest of the file, four rounds of the loop `0,1,5,4,3,0` took the checker 3 s, five 14 s, and six more than 50 s. The example needs ten. (We didn't isolate the
cause. Our guess is that a register is handed on unevaluated, and evaluated again by everything that reads it.)

So we prove what that program prints, *for every A*: A/2, A/4, A/8, … modulo 8, until nothing is left.

```fable
erased function halvingsPrinted(a : Bin) -> Prints(p015430, at(Z, a, BZ, BZ), halvings(a), MkState(six, Z, Z, Z)) = switch a {
erased function halvingsOnly(a : Num, x : Answer(p015430, startOf(a, zero, zero))) -> Id<List<Three>>[x.outs, halvings(a.bin)] =
```

It is an induction on the bits of A, one round per bit. With `oneOutput`, `halvingsOnly` says that *any* answer for this program is that list. Evaluating `halvings` at 729 and 2024 costs almost nothing:

```fable
const example729 : Id<String>[joined(halvings(numOfDigits(D7, Cons(D2, Cons(D9, Nil))).bin)), "4,6,3,5,6,3,5,2,1,0"] = Refl;
```

## Running it

```
fable run 2024/day17/part1.fab 2024/day17/example     # 4,6,3,5,6,3,5,2,1,0
fable run 2024/day17/part1.fab 2024/day17/input
scripts/run.sh 2024 17 1
python3 2024/day17/reference/sweep.py                 # 300 random programs, about 25 seconds
```

`sweep.py 300 2` ran 300 programs through both bundles: 187 printed something, 34 halted silently, 40 ended on an opcode without an operand, 33 used operand 7, 6 never ended. No run differed from the reference. All cases are in [`results.md`](results.md).

## Try breaking it

Break the program alone, and it no longer checks:

- **`bdv` divides B**: `cannot unify Quot(toNat(a), pow2(toNat(w)), toNat(shr(w, a))) with Quot(toNat(a), pow2(toNat(w)), toNat(shr(w, b)))`.
- **`jnz` matches on `BZ`** instead of `isZero(a)`:
  `cannot unify Id<Bool>[isZero(a), isZero(a)] with Id<Bool>[isZero(a), switch a { BZ => true; B0(h) => false; B1(h) => false; }]`.
- **Operands 5 and 6 swapped in `comboBin`**: refused at `comboIs`.
- **Forget the `reverse`**: `cannot unify Emits<…>[start, reverseOnto<Three>(back, Nil<Three>), …] with Prints(prog, start, back, …)`.
- **Halt when the operand is missing**: `cannot unify Truth with IsTrue(isNone<Three>(nth<Three>(prog, ip)))`.

Break the rules and the program *together*, and only the compile-time examples notice. We tried ten such mistakes. With section 6 of the file deleted, all of them check:

| mistake in both | what refuses it |
|---|---|
| operands 5 and 6 swapped | `combos`, `dividesA` |
| operand 3 is register A | `combos` |
| `adv` reads its operand as a literal | `advByB` |
| `bdv` divides B, or `cdv` writes to B | `dividesA` |
| `bxc` uses A instead of C | `xorsC` |
| a jump also adds 2 | `jumpsOdd` |
| B and C swapped in the display | `display` |
| a digit printed wrong, or `, ` between the outputs | `threeOuts`, `example729` |

`combos`, `xorsC`, `advByB` and the three registers in `display` are there because a first version of the examples let those four mistakes through.

## What is *not* proven

- **The specification**: section 1 of [`part1.fab`](part1.fab), and `pow2`, `Quot`, `Rem`, `IsXor`, `Emits` in the library. Uniqueness and the examples are evidence for them.
- **What to do with operand 7 or a missing operand.** The puzzle doesn't say. We have no rule for them, so there is no answer. That the program refuses *only* then is not proven, and the message is only text.
- **That a refused program runs for ever.** After a million instructions we stop looking. A program that halts later is refused too.
- **Negative registers.** The registers "can hold any integer", but an input with `-5` is refused as unreadable. No instruction makes a negative number from others.
- **The running time**, as section 4 shows.
- **The grammar**, `write`: the input is read by printing it back ([2026 Day 11](../../2026/day11/README.md)). It accepts any number of newlines at the end, Windows line ends, and leading zeros in a register
  ([`cases/no-newline`](cases/no-newline), [`cases/windows-lines`](cases/windows-lines), [`cases/leading-zero`](cases/leading-zero)).
- **The lines that connect the parts**, `report` and `shown`: that the registers read are the ones the run starts with is held by [`cases/bdv-cdv`](cases/bdv-cdv) and the other cases, not by a type.
- **The compiler**, and `joinWith`.

# Part 2

**Puzzle.** The program should print *itself*. B and C stay as they are, and A may be anything: what is the lowest positive A that works? The example `0,3,5,4,3,0` needs **117440**.

The Python reference ([`reference/part2.py`](reference/part2.py)) gives **236555997372013** for our input. That is a 48-bit number, so trying every A from 1 up is out of the question: over 10¹⁴ runs.

**What carries over.** The specification, whole. Part 1's `Prints` says what a program prints from any start, and part 1's `run` proves it for a given A. What is new is a claim about *all other* values of A: none below the answer works.

Today's new ideas:

- **A search that misses nothing**: a list proven to contain every value that can still work, narrowed one output at a time.
- **A run in which some registers are unknown**, and what it may conclude.
- **The least of a list of candidates**, each tried with evidence both ways ([`lib/leastof.fab`](../../lib/leastof.fab)).

## 7. The question as a type

```fable
prop Copies(prog : List<Three>, b : Nat, c : Nat)[n : Nat] {
  MkCopies<n : Nat>(positive : Id<Bool>[natLeq(S(Z), n), true], last : State, prints : Prints(prog, MkState(Z, n, b, c), prog, last)) -> Copies(prog, b, c)[n]
}
```

`Copies(prog, b, c)[n]`: n is positive, and with n in register A the rules let the computer print `prog` and halt. The output *is* the program: `prog` stands in both places.

"The lowest" is `Least` from [`lib/largest.fab`](../../lib/largest.fab): n has the property, and every number that has it is at least n. The puzzle promises that a value exists. We don't assume it, so there are three outcomes:

```fable
data LeastOf(P : (Nat) -> Prop) { LeastIs(a : Bin, erased ok : Least(P, toNat(a))) | NoneHas(erased none : (n : Nat, h : P(n)) -> Absurd) | Undecided(why : String) }
```

## 8. Reading the input

Written out, our program is one loop: compute something from A in B and C, divide A by 8 once, print one number, and go back to the start unless A is 0. The example is the same loop with nothing to compute. Two things follow:

- The A of a round is the next round's A with one octal digit added at the low end: 8p + d.
- The last round leaves 0. So the *last* number printed depends on one digit only, the highest.

So build A from the top, and go through the program from its last number to its first. Keep every A whose run prints the numbers so far, and try the eight digits below each. On our input the list has at most 40 entries, and the whole search tries
1,568 values.

**Keep all of them, not the best one.** Taking only the lowest digit that fits gets stuck on our input after seven numbers. The lowest A at one level needn't have a child at the next.

This works for a program of that shape, not for any program. So the shape is a test, and any other program is refused:

```fable
function shaped(body : List<Instr>, cut : Flag, said : Flag) -> Bool = switch body {
```

`body` is the list of instructions before the final `3,0`. `shaped` accepts it if there is one `0,3`, one `out`, and no other jump.

## 9. A round with unknown registers

There is one more condition, easy to overlook. When we work backwards, we know a round's A, but not the B and C that the round before left. The search is right only if the printed number doesn't depend on them. Our program sets B and C before it
reads them, and nobody promised that.

So the round is run with registers that may be unknown:

```fable
function glimpse(body : List<Instr>, a : Bin, b : Option<Bin>, c : Option<Bin>) -> Option<Three> = switch body {
```

`None` is "not known", and it spreads: unknown xor anything is unknown. `glimpse(body, a, None, None)` is the number that the round prints, if A alone decides it. The test of a candidate then says yes if the glimpse is the wanted number, *or if there is none*:

```fable
function suits(g : Option<Three>, o : Three) -> Bool = switch g { None => true; Some(t) => sameThree(t, o); }
```

A candidate we can't judge stays, so the list still misses nothing. (Answering `false` there is a type error: `cannot unify Truth with IsTrue(suits(None<Three>, w))`.) But whether the glimpse knows the number depends on the instructions, not on A: if it
doesn't know one, it knows none, every candidate stays, and the list grows eightfold per number. Our first version did that and gave up at 5,000 entries. Now the program asks once, for A = 0, and refuses with the reason:
`refused: what a round prints depends on the B or C before it` ([`cases/copy-reads-c`](cases/copy-reads-c)).

What connects this to part 1's rules is an agreement between a possibly unknown binary number and the true one:

```fable
function Knows(r : Option<Bin>, n : Nat) -> Type = (v : Bin, e : Id<Option<Bin>>[r, Some(v)]) -> Id<Nat>[toNat(v), n]
```

"If it is known, it is right." Each operation keeps it, by part 1's uniqueness theorems: the rule says that the new B is *some* r with `IsXor(b, c, r)`, `bxor` gives such a number, and `oneXor` says that there is only one.

## 10. What every round does

The theorem that carries the part is `follow`. It takes *any* run that starts in the middle of a round, with `body` still to do, and says how it goes on:

```fable
data Rest(prog : List<Three>, g : Option<Three>, cut : Flag, said : Flag, n : Nat, os : List<Three>) {
  MkRest(q : Nat, later : List<Three>, div : Cut[cut, n, q], heard : Heard(g)[said, os, later], next : Next(prog, q, later))
}
```

A ends the round as q, the quotient by 8 (`div`). One number is printed, and it is the glimpse if there is one (`heard`). Then the program stops with q = 0, or a new round starts with a positive q and prints the rest (`next`).

Note the direction. Part 1 shows that our interpreter's steps are allowed by the rules. Here we take a run apart that somebody else hands us, instruction by instruction, and know nothing about it but the rules. It is an induction on `body`, with one lemma per
opcode. The program's list stays fixed, and `here` says where we are in it: `dropNat(ip, prog)` is `flat(body)`, what is left of the program. In each lemma the `switch` on the step leaves one rule, since the opcode is an index of `Does`.

`cut` and `said` are the state of `shaped`: has this round divided yet, has it printed yet? They are indices of `Cut` and `Heard`, so a second `out` or a missing division leaves a case that can't be filled.

## 11. The list that misses nothing

```fable
function Holds(prog : List<Three>, ws : List<Three>, xs : List<Bin>) -> Prop = (q : Nat, h : Next(prog, q, ws)) -> ValueIn(q, xs)
data Level(prog : List<Three>, ws : List<Three>) { MkLevel(xs : List<Bin>, erased holds : Holds(prog, ws, xs)) }
```

`Holds(prog, ws, xs)`: every A with which the program can go on to print exactly `ws` is in `xs`. With nothing left to print, that list is `[0]`. One number more, and it is `grow`: the children of all entries, those that suit. `growHolds` proves the step
from `follow`: n's quotient by 8 is in the old list, n is one of its eight children, and that child suits.

```fable
function level(prog : List<Three>, body : List<Instr>, erased whole : Id<List<Three>>[prog, flat(body)], erased ok : IsTrue(shaped(body, Yet, Yet)), ws : List<Three>) -> Option<Level(prog, ws)> = switch ws {
```

`whole` and `ok` are the two run-time tests of the program, both linear in its length. The proofs need them, and skipping one is a type error (below).

Nothing about the bounds of A had to be said. That a larger A prints more numbers is part of `Next`: a run that has printed everything and has a positive A would print once more.

## 12. The lowest of them

The last list holds every A that copies the program, and perhaps some that don't, since a glimpse may not know. So each one is run for real, on part 1's computer with the B and C displayed:

- the output is the program: `Works`, with the run as proof;
- it is another list: `Fails`. The rules allow *one* output (`oneOutput`, part 1's theorem), so no run of this A prints the program;
- the computer refused: `Unsure`, and the whole answer is `Undecided`.

`leastOf` walks the list with the best so far. Its invariant is "every number that works is at least the best, or still to come". At the end nothing is still to come.

**Cost.** For a program of m numbers and lists of at most w entries, 8 · w · m glimpses and w real runs. On our input both bundles take about 0.04 s, less than part 1, which builds a million in unary for its fuel. Here the fuel is m² + 1. A
[program of 40 numbers](cases/copy-long) takes 0.04 s, and one of 160, whose answer has 145 digits, 0.14 s. A real run is cubic in the length (m rounds, m/2 instructions, each a walk to its place in the list): the example's
loop with idle instructions in front takes 0.5 s at 300 numbers, 3.5 s at 600 and 14 s at 1,000. The proofs leave nothing in the JavaScript: `level` returns the bare list.

## 13. Compile-time examples

`lowest` on the example is out of the checker's reach (more than 100 s), and so were the two ways we tried to run the six rounds on 117440 in a type. As in part 1, a theorem replaces the run. This program prints the octal digits of A from the second lowest on, then a 0:

```fable
erased function allLaps(d : Three, ds : List<Three>) -> (h : IsTrue(topDigit(Cons(d, ds)))) -> Prints(copyProg, MkState(Z, octal(Cons(d, ds)), Z, Z), thenZero(ds), atEnd6) = switch ds {
```

117440 is 345300 in octal. Its digits from the second lowest on are 0, 3, 5, 4, 3, and with a 0 after them that is the program:

```fable
const isExample : Id<Int>[octalInt(Cons(T0, digits117440)), 117440] = Refl;
erased function exampleCopies() -> Copies(copyProg, Z, Z)[octal(Cons(T0, digits117440))] = MkCopies(octalPos(T0, digits117440)(trivial), atEnd6, allLaps(T0, digits117440)(trivial))
```

That nothing lower works is proven by the program each time it runs ([`cases/copy`](cases/copy)), not at compile time.

## Running part 2

```
fable run 2024/day17/part2.fab 2024/day17/cases/copy     # 117440
fable run 2024/day17/part2.fab 2024/day17/input
python3 2024/day17/reference/sweep2.py                   # 300 random loops against a search through every A
```

The sweep's oracle doesn't use the idea of the program: for programs of 6 and 8 numbers it tries every A below 8⁶ or 8⁸. `sweep2.py 500 2` compared 435 programs with both bundles. A value existed for 42 of them, and none of the 870 runs was wrong. 190 were
refused, all for programs in which a round reads an old B or C and prints a number that depends on it.

## Try breaking part 2

Each of these is a type error:

- **Leave digit 7 out**: `cannot unify Nil<Three> with Cons<Three>(T7, ?t)`, in the proof that every digit is tried.
- **Keep only the first digit that fits**: `cannot unify ValueIn(n, keepAll(…)) with ValueIn(n, keepAll(body, o, Cons<Three>(d, more), p, acc))`.
- **Let `shaped` accept `0,2`**, or two outputs: `coverage error: empty switch`, at the case that the test no longer rules out.
- **Skip the test of the shape** (`if (true)`): `cannot unify Id<Bool>[shaped(body, Yet, Yet), t] with Id<Bool>[shaped(body, Yet, Yet), true]`.
- **Trust the last list** and call every entry a copy: `cannot unify Prints(prog, at(Z, x, b, c), answer.outs, answer.last) with Prints(prog, …, prog, answer.last)`.

And one that is not: **swap B and C in `report`**. It checks, and prints the same on the example, the input and every case. If the glimpse knows every number, then B and C play no part in the answer.

## What is *not* proven in part 2

- **The specification**, `Copies` and `Least`, with part 1's rules below it.
- **`report` and `shown`**: that the B and C of the display are used, as above. How the number is printed is pinned (`exampleShown`).
- **Programs of another shape are refused**, though the question makes sense for them: a loop that divides by 4 ([`cases/copy-by-four`](cases/copy-by-four)) or in two steps ([`cases/copy-divides-twice`](cases/copy-divides-twice)), or one that
  doesn't jump back to 0 ([`cases/copy-jumps-to-two`](cases/copy-jumps-to-two)).
- **A round whose output depends on an old B or C** is refused (section 9). An old B that is read and doesn't matter is fine ([`cases/copy-old-b`](cases/copy-old-b)).
- **That a refusal is needed.** Nothing says that the program always answers when it could. It also gives up when a list passes 5,000 entries, which no input we tried does, and when a run uses up its fuel.
- **Long programs.** `flat` isn't a loop: a program of 40,000 numbers overflows node's stack, one of 10,000 doesn't.
