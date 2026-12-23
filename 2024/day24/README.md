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
