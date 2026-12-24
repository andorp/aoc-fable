# 2024 Day 24: Crossed Wires

Commands run from the repository root. In this folder "Day N" means 2024.

A device has wires that carry 0 or 1. Some start with a value, and gates (AND, OR, XOR) write to the others. "Gates wait until both inputs are received before producing output." Part 1 asks for the number that the wires
`z00`, `z01`, `z02`, … spell in binary, `z00` the lowest bit. Our input has 90 starting wires, 222 gates and 46 z wires.

The simulation is a few lines in any language. What is worth learning here:

- how "gates wait" becomes a *least relation*, so that loops and dead wires need no special case;
- a search whose results carry their own proof, so that only one kind of mistake is left: something is missing;
- one test for that kind, which also proves that the answer is the only one;
- what the puzzle means by "all wires starting with z", and how a program could quietly read fewer.

The wires, gates and the table are in [`circuit.fab`](circuit.fab), the number is in [`part1.fab`](part1.fab).

## 1. Reading: names with digits

A wire is three characters, each a letter or a digit:

```fable
data Wire { MkWire(first : Alnum, second : Alnum, third : Alnum) }
```

`Alnum` is new in [`lib/alnum.fab`](../../lib/alnum.fab): `OfLetter(Letter)` or `OfDigit(Digit)`. A wire that isn't three such characters can't be written, and "starts with z" is a test of a field.
`wireSound` says that a yes of `wireEq` means equal; it is put together from the lemmas that `lib/letters.fab` and `lib/decimal.fab` already had.

Wires could also be `String`s: since 0.48.1, `fable:stringprops` has `strEqSound`, which turns a yes of `eq` into an equation. It is less code. It rests on a fact about the host's strings that the compiler supplies, it loads `fable:intprops`
(the checker's stack is limited, see [Day 12](../day12/README.md)), and any text would be a wire.

The file is read by printing back ([2025 Day 5](../../2025/day05/README.md)'s `readDoc`). `deviceOf` guesses by position and checks nothing. `deviceText` prints the guess, and if that isn't the file, the file is refused. `x00: 2` is guessed as 0 and prints as `x00: 0`; `NOR` is guessed as `XOR`. A file with no gates at all is refused as well, since the empty line at its end isn't kept (`cases/no-gates`).

## 2. The specification: what a wire carries

```fable
prop Carries(d : Device)[w : Wire, v : Bool] {
    AtStart<w : Wire, v : Bool>(line : Elem<Start>[MkStart(w, v), d.starts]) -> Carries(d)[w, v]
  | FromGate<a : Wire, b : Wire, c : Wire, u : Bool, v : Bool>(k : Kind, line : Elem<Gate>[MkGate(a, k, b, c), d.gates], left : Carries(d)[a, u], right : Carries(d)[b, v]) -> Carries(d)[c, output(k, u, v)]
}
```

Two rules, one per sentence of the puzzle. `Elem[…]` says that the line is in the file. There is no time and no order in it: a gate "waits" because the second rule needs a proof for both inputs.

Why not say "every gate's output equals the operation on its inputs"? Because that is an equation, and equations have too many solutions. For `aaa AND aaa -> aaa`, both 0 and 1 satisfy it. As a relation the wire carries nothing, since a derivation would have to contain a smaller derivation of the same
thing. The file proves it: `waitsForever`.

So the puzzle's "there are no loops" is not needed. A loop that no z wire reads is harmless (`cases/loop-aside`).

## 3. A search that can't make anything up

```fable
data Signal(d : Device) { MkSignal(w : Wire, v : Bool, erased ok : Carries(d)[w, v]) }
```

A `Signal` is a value on a wire with its derivation. `begin` makes one from a line of the first section, and `fire` from a gate and two signals, after it has tested that they are on the gate's inputs. There is no third way. The proof is erased: in the JavaScript a signal is `{ w, v }`.

`settle` does the rest in plain code, and it is a topological sort (Kahn's algorithm). A queue holds the signals. Each one is handed to the gates that read its wire, and a gate that gets its second input fires.

**Why not go over all gates until nothing changes?** That is what [`reference/part1.py`](reference/part1.py) does, and for 222 gates it is fine. The cost is rounds × gates: a chain of n gates written in the wrong order takes n rounds, so 20,000 gates in a row would be 4 · 10⁸ steps. With the queue every wire is taken once and
every gate fires once, O(starts + gates). Pitfall: a gate may read the same wire twice (`x00 XOR x00 -> z00`), and then it must be told twice. `readers` lists it twice for that.

Change what `fire` puts on the output, and it isn't a signal any more:

```
type error: cannot unify Carries(d)[c, output(k, u, v)] with Carries(d)[c, output(k, u, u)]
```

## 4. Nothing is missing: one test

What can still go wrong is that a signal is missing. So the table of signals ([2026 Day 10](../../2026/day10/README.md)'s `Tab`) is tested once against every line:

```fable
function closed(d : Device, t : Tab<Wire, Signal(d)>) -> Bool = both(allWith<Start>(startOk(d, t), d.starts), allWith<Gate>(gateOk(d, t), d.gates))
```

`startOk`: the table has the wire with this value. `gateOk`: if the table has both inputs, it has the output, with the right value. The test costs three look-ups per gate. From it `carriedIn` proves, by induction on the derivation, that *everything* that is carried is in the table. One line of consequences:

```fable
function OneValue(d : Device) -> Type = (w : Wire, u : Bool, v : Bool, hu : Carries(d)[w, u], hv : Carries(d)[w, v]) -> Id<Bool>[u, v]
```

The table gives one value per wire, so a wire carries one value at most. The puzzle promises "each wire is connected to at most one gate output"; we need less. Two gates that write *different* values to a wire are refused, and two that agree are harmless (`cases/two-that-agree`).

If the test leaves out the gates, `carriedIn` has nothing to say about them:

```
type error: cannot unify IsTrue(true) (that is, Truth, within the printer's evaluation budget) with IsTrue(allWith<Gate>(gateOk(d, t), d.gates))
```

(`closed` was weakened here, and also the two places in the proof that spell it out. If only `closed` is changed, the error is the same kind at the first of those places.)

## 5. "All wires starting with z"

This sentence is the easiest one to get wrong without noticing. A loop "z00, z01, … until one has no value" gives a number, whatever comes after. If `z03` waits forever, or if the wires are z00, z02, that number is wrong. So the specification reads the names in their order and says what the end means:

```fable
data Combined(d : Device)[names : List<Wire>, bits : List<Bool>] {
    AllRead<names : List<Wire>>(none : (w : Wire, m : Elem<Wire>[w, names], on : OnDevice(d)[w]) -> Absurd) -> Combined(d)[names, Nil]
  | ThenBit<w : Wire, names : List<Wire>, v : Bool, bits : List<Bool>>(here : Carries(d)[w, v], rest : Combined(d)[names, bits]) -> Combined(d)[Cons(w, names), Cons(v, bits)]
}
```

One may stop only if none of the remaining names is on the device, on any line, as an input or as an output. `names` is `zNames`, z00 to z99 (`product` from Day 23). `Numbered` is the other half: a wire of the device that starts with z is one of these names, so `zab` can't be passed over.

A device breaks one of these: refused, with a message. Is refusing right? The puzzle says nothing about such devices, and a guess would be printed as if it were proven.

The proof that `AllRead` asks for is what makes the answer unique. Without it, stopping early would be allowed, and `oneNumber` is refused at the case "one reading has ended, the other goes on":

```
  ThenBit<w, rest, v, more>(here, later) => switch none(w, Here, carriesOn(d, w, v, here)) { };
type error: a proposition eliminates only into a proposition; the exception is an empty one (ex-falso)
```

`none(…)` was a contradiction, and now it is a proof of nothing. (The helper `endsToo` spells the field's type out, and was changed with it.) The program's own certificate doesn't notice: with the uniqueness proof deleted as well, the file checks.

## 6. The answer

```fable
data Answer(d : Device, names : List<Wire>) { MkAnswer(n : Int, erased ok : Shows(d, names, n), erased only : (m : Int, s : Shows(d, names, m)) -> Id<Int>[m, n]) }
```

The number, that it is shown, and that no other is. `printed` carries this to the text on the screen: whatever number m the wires show, the text is `showInt(m)`.

`numberOf` adds the bits as an `Int`, a BigInt. 46 bits still fit in a double, but `cases/beyond-doubles` has 70.

## 7. What the proofs can't see

A mistake in the specification that the program shares is proven right. We tried three, first with the pins at the end of the file deleted:

| mistake | small example (4) | example (2024) | input |
|---|---|---|---|
| XOR gives 1 for two ones | 6 | 8191 | 70230029107199 |
| `numberOf` without doubling | 1 | 7 | 23 |
| z00, z10, z20, … as the order | refused | refused | refused |

The first two print a certified wrong number. With the pins none of the three checks. `andTruths`, `orTruths` and `xorTruths` are the three tables. `smallShows` derives the puzzle's first example rule by rule, and `smallPrinted` concludes that any answer for it prints 4. `firstNames` and `lastName` hold the order of the names, and
`strayShowsNothing` says that a device with a wire `zab` shows no number.

`smallRead` pins the reading of the ten lines, with `Refl`. That works because `alnumOf` finds a character by comparing it with all 36 (`eq` and `substr` compute in types; `stringCodeAt`, which `letterOf` uses, doesn't).

## 8. A bug that only a large input showed

The table and the queue find a wire by a number, its name read in base 36. Our first `alnumCode` gave the letters 10, 11, … by `10 + letterNum(l)`. But `letterNum` counts from 1, so `z` was 36, and `aaz` and `ab0` had the same number. The first of the two hid the other.

Both examples and the input were right, because none of them has such a pair. Our random generator wouldn't have shown it either: all its names ended in a digit. A generated chain of 2,220 gates did: it was refused. The number is trusted for nothing, and the test of the table noticed that a signal was missing, so there was no wrong
answer at any time. But it was a refusal of a good device, with a message that blamed the device ("a wire gets two different values").

Three things changed. `lib/alnum.fab` has a pin that the 36 codes are 0 to 35 (`codesApart`), and the old numbering doesn't check. `cases/similar-names` and the sweep now have such names: with the old codes, the case is refused and 9 of 400 random devices differ from the reference. And the message says what is known: `a wire gets two different values, or the search missed one`.

*A certificate turns wrong answers into refusals. It doesn't tell you that a refusal is your own fault.*

## What is *not* proven

- **The specification**: `Carries`, `output`, `OnDevice`, `Combined`, `Numbered`, `numberOf`, `zNames`, and the printer `deviceText`, which is what we take the file format to be. The pins compare them with the puzzle's text.
- **That a good device is answered.** Nothing proves that `settle` finds every signal, or that the look-up finds every entry. A mistake there is a refusal (section 8).
- **That the refusal messages name the true cause.** They are plain text.
- **Termination of `settle`**, a `while` loop in plain code.
- `showInt`, `readText`, the compiler and node.

## Run it

```
fable run 2024/day24/part1.fab 2024/day24/example                 # 2024
fable run 2024/day24/part1.fab 2024/day24/cases/small-example     # 4
scripts/run.sh 2024 24 1                                          # both bundles on your input
python3 2024/day24/reference/sweep.py                             # 400 random devices against the reference
python3 2024/day24/reference/gen.py chain 20000 > /tmp/chain && node 2024/day24/js/part1.opt.js /tmp/chain    # 1
```

The input takes about 0.1 s in node, most of it node starting. A chain of 20,000 gates and a device with 20,000 gates on the same two wires take 1.0 to 1.4 s (on a busy machine). `fable check` takes about 20 s, half of it for `lib/alnum.fab` and what it imports. [`results.md`](results.md) has every case under `fable run` and both bundles.

Things to try:

- In `settle`, start `missing` at 1, so that a gate fires on its first input. It checks, since `settle` is trusted for nothing. What does it print, and why not a wrong number?
- Let `says` answer `true` for `None`. Which lemma is refused?

# Part 2: four swapped pairs

The device was meant to add. "The system you're simulating is trying to add two binary numbers": the x wires spell one number, the y wires another, and the z wires should spell the sum, "for any combination of bits". But there are "exactly
four pairs of gates whose output wires have been swapped". Which eight wires? The answer is their names, sorted, joined with commas.

What is new here:

- a claim about 2^90 inputs, so nothing can be established by running the device;
- a hint that names the inside of an adder, one row per bit, and a theorem that says what a passing row adds;
- a promise of the puzzle ("exactly four") that the program relies on and doesn't prove, and how to test it instead.

## 9. What carried over from part 1, and what didn't

Part 1's specification did: `Carries` says what a wire carries, `Shows(d, zNames, n)` that the z wires read n. Its certificate didn't. The table of signals belongs to one assignment of bits, and there are 2^90. So the bits become a function, and the device
is part 1's with its start values replaced:

```fable
function revalued(v : (Wire) -> Bool) -> (Start) -> Start = (s : Start) => MkStart(s.w, v(s.w))
function valued(v : (Wire) -> Bool, d : Device) -> Device = MkDevice(map(revalued(v), d.starts), d.gates)
function sumOn(v : (Wire) -> Bool, n : Nat) -> Int = numberOn(v, takeNat(n, xNames)) + numberOn(v, takeNat(n, yNames))
function Adds(d : Device, n : Nat) -> Type = (v : (Wire) -> Bool) -> Shows(valued(v, d), zNames, sumOn(v, n))
function OnlySum(d : Device, n : Nat) -> Type = (v : (Wire) -> Bool, m : Int, s : Shows(valued(v, d), zNames, m)) -> Id<Int>[m, sumOn(v, n)]
```

`Adds` is "for any combination of bits", a Π type: whatever v is, the z wires read the sum. `OnlySum` adds that they read nothing else. Nobody runs either of them.

A swap renames outputs. Undoing it is the same exchange once more:

```fable
function rewired(pairs : List<Pair>, d : Device) -> Device = MkDevice(d.starts, map(regate(pairs), d.gates))
```

`fourPairs` asks for four pairs, whose eight wires are all different ("a gate can only be in at most one such pair") and are all outputs of gates. `inputsAre(d, n)` asks that x00 to x(n − 1) and y00 to y(n − 1) start with a value and that no other wire of the
device starts with x or y. Without it, "the number on the x wires" could silently be a part of it.

## 10. One bit of an adder

The usual way to add in hardware is the *ripple-carry adder*, long addition with a carry. For bit i, five gates:

```
x XOR y -> half      half XOR carry -> z
x AND y -> made      half AND carry -> passed      made OR passed -> next carry
```

Bit 0 has no carry in and needs two gates; the last carry is the top z wire. With 45 bits that is 5 · 45 − 3 = 222 gates, which is what our input has.

The hint names the wires inside each bit, and the test looks up the gate that writes each of them:

```fable
data Stage { MkStage(half : Wire, made : Wire, passed : Wire, next : Wire) }
```

A gate is found by its output, in a search tree (`lib/tab.fab`, as in part 1), and `x AND y` may be written `y AND x`. The tree isn't trusted: each entry carries the proof that it is a gate of the device (`Listed<Gate>(gs)`), and a wrong tree only makes
look-ups miss.

`rowAdds` turns a row that passes into derivations: if x, y and the carry wire carry p, q and u, then z carries `xor(xor(p, q), u)` and the next carry wire the new carry. The arithmetic of one column has nothing to do with wires, so it is in [`lib/fulladder.fab`](../../lib/fulladder.fab): a proof by eight cases, with the numbers above it unknown:

```fable
erased function addBit(p : Bool, q : Bool, u : Bool, x : Int, y : Int, n : Int) -> (e : Id<Int>[n, x + y + bitInt(carryBit(p, q, u))])
    -> Id<Int>[(sumBit(p, q, u) ? 1 : 0) + 2 * n, ((p ? 1 : 0) + 2 * x) + ((q ? 1 : 0) + 2 * y) + bitInt(u)] {
```

If n is the sum of the higher bits with the new carry, then the sum bit in front of n is the whole sum. Each case is a `cong`; the checker does the linear arithmetic. `rowsAdd` is the induction over the bits. The number of rows is small, the number of inputs doesn't appear.

## 11. One value per wire, without values

Part 1 got "no wire has two values" from its table. Here the values are unknown, so the reason has to be in the wiring:

```fable
function sourcesOk(ss : List<Start>, gs : List<Gate>, t : Tab<Wire, Listed<Gate>(gs)>) -> Bool =
  both(allWith<Start>((s : Start) => noGate(gs, source(gs, t, s.w)), ss), allWith<Gate>((g : Gate) => isGate(gs, source(gs, t, g.out), g), gs))
```

The tree has one gate per wire. If every gate of the device *is* the one the tree has for its output, no two different gates write to one wire. And no wire that starts with a value has a gate. `sameBit` is then an induction on the first derivation: a second one for the same
wire ends in the same gate, whose inputs agree by induction. Loops need no attention, since a derivation is finite. With part 1's `oneNumber` this gives `OnlySum`.

## 12. Finding the swaps

The naive way tries every set of four pairs: about 222^8 / 384, some 10^16, and each needs a test. Two ideas make it small.

**Go bit by bit.** Walk up with the gate that writes the carry. As long as a bit's gates meet, nothing is wrong so far.

**Let the bit say what must change.** Where the wires don't meet, some XOR gate must still be the one that makes z_i. Choose it, say with inputs u and v. Then `half` has to write to u, the carry gate to v and the XOR gate to z_i. Each of these is right already or needs one definite
exchange, since only one gate writes to that wire. The same for the OR gate. So a broken bit costs at most two attempts per gate, and more than four exchanges end an attempt.

Our first version tried to exchange each of the bit's gates with every other gate and kept what made the bit right. It found our answer. But a bit that needs two exchanges can't become right after one, and such devices were refused: of 89 random adders of 5 to 20 bits that the search above answers, the first version refused 45. The choice of a gate makes both exchanges together.

The first version of the new search also reset all outputs after each attempt: 4.7 s for a 99-bit adder. Undoing only the attempt's own exchanges takes 0.27 s.

Nothing in the search is trusted. `certify` tests its plan and builds the proofs:

```fable
data Repair(d : Device) {
  MkRepair(pairs : List<Pair>, n : Nat, names : List<Wire>, erased swaps : IsTrue(fourPairs(d.gates, pairs)), erased inputs : IsTrue(inputsAre(rewired(pairs, d), n)),
    erased adds : Adds(rewired(pairs, d), n), erased only : OnlySum(rewired(pairs, d), n), erased sorted : IsTrue(namesAre(pairs, names)))
}
```

In the JavaScript it is `MkRepair = (pairs, n, names) => …`. The test looks up five gates per bit, so its cost is linear in the device (times the depth of the tree), apart from two walks over the names (each wire of the device against up to 100 names).

## 13. "The" four pairs

`Repair` says that these four swaps make the device add. It doesn't say that no other four would, and that is a real gap. In an adder, `made` and `passed` go into the same OR gate. Exchange those two, and nothing changes. So if three swaps repair a 45-bit device, about forty
harmless ones can be the fourth, and "the four pairs" isn't one set.

The puzzle promises that there is one. What we do about it:

- the search goes through *all* its choices, and refuses if it meets two different sets of names, or if fewer than four swaps are enough (`cases/adder-two-answers`, `cases/adder-three-swaps`);
- [`reference/allpairs.py`](reference/allpairs.py) tries all 51,975 sets of four disjoint pairs of a 3-bit adder on all 64 inputs. Of 100 random devices (seeds 100 to 199) we answered 74, each with the only set of names there is. We refused the other 26. 16 of those had one answer too, so we refuse more than we must;
- [`reference/part2.py`](reference/part2.py) finds our answer in another way: it simulates 256 pairs of numbers at once, takes the lowest wrong z wire and tries exchanges, with no idea of what an adder looks like inside. It has the weakness of our first version: every single exchange must make a wire right. It finds nothing for `cases/adder-3`, for example. So `sweep2.py` compares with what the generator exchanged, and uses `part2.py` only to test that the answer adds.

A proof would have to refute every other set, for which we know no short certificate.

## 14. What the experiments showed

Each test that a proof uses, weakened in a copy (with its restatement in the proof), is a type error at the step that needs it:

| weakened | the error is in |
|---|---|
| the row's OR gate isn't tested | `rowAdds`: `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(wired(gs, t, OrGate, m, pd, nx))` |
| a gate is compared by its kind only | `foundGate`: `… with IsTrue(gateEq(i, g))` |
| no look for a z name after the last | `lastCarry`: `… with IsTrue(everyWire(MkDevice(ss, gs), notAmong(more)))` |
| gates aren't compared with the tree | `gateHere` |
| starts may have a gate | `startSays` |
| the sum in the specification reads x twice | `addsOf` |
| the screen shows the names pair by pair | `printed` |

Mistakes that the specification and the program share pass the proofs. Sorting backwards in both prints `z00,t1q,rj5,…` for `cases/adder-5`, and dropping "at most one such pair" changes neither that answer nor our input's. The pins refuse both. The text's own example (`cases/example2`) is a device that computes a
bitwise AND, with two swaps. The program refuses it, since it is no adder, but the specification's words fit it, so it is pinned: `rewired` gives `x00>z00 x01>z01 …`, and the names are `z00,z01,z02,z05`. The order of digits and letters (`aa9` before `aaa`) doesn't matter on our input, where only z names have digits. It is pinned too.

## What is *not* proven in part 2

- **That no other four pairs would do** (section 13), and that a refusal is deserved.
- **The specification**: `rewired`, `fourPairs`, `inputsAre`, `sumOn`, `namesAre`, with part 1's.
- **That every adder is accepted.** The test knows the ripple-carry adder with the five gates above. A device that adds in another way is refused.
- **Termination of the search**, plain code with loops.
- At most 99 bits, since names have two digits: x00 to x98, and z99 for the last carry.

## Run part 2

```
fable run 2024/day24/part2.fab 2024/day24/cases/adder-3           # cku,kkz,pbs,pxp,qvg,v7d,z01,z03
scripts/run.sh 2024 24 2                                          # both bundles on your input
python3 2024/day24/reference/sweep2.py                            # random adders of 3 to 45 bits, four swaps each
python3 2024/day24/reference/allpairs.py 100 100                          # 3-bit adders, every set of four pairs
python3 2024/day24/reference/gen.py adder 20 7 > /tmp/adder       # 20 bits, seed 7
```

The input takes 0.11 s in node, `fable check` about 20 s.

Things to try:

- Let `wired` accept only `a` before `b`. Which lemma is refused, and does it have to be? Repair it, and run it on your input.
- Take the refusal for two sets of names out of `mend`. It checks. What does that say about `Repair`?
- Prove for `cases/adder-3` that a swap is needed: one assignment of bits, and part 1's `oneNumber`.
