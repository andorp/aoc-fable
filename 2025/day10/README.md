# 2025 Day 10: Factory. The fewest presses, bounded by a height at every state of the lights

**Puzzle.** Each line of the input is a machine: a diagram of indicator lights (`[.##.]`), buttons that each toggle some of the lights
(`(1,3)` toggles the second and the fourth), and joltages that part 1 ignores. The lights start all off. Pressing buttons, as often as you like,
what is the fewest number of presses that makes the lights match the diagram? The answer is the sum over all machines. In the example the three
machines need 2, 3 and 2 presses: **7**.

Our input has 166 machines with 4 to 10 lights and 2 to 13 buttons. The Python reference ([`reference/part1.py`](reference/part1.py)) uses the
classic observation that pressing a button twice changes nothing and that the order doesn't matter, so it tries every *set* of buttons, at most
2¹³ = 8,192 per machine: **444**.

**Plan.**

1. The specification: a plan is any list of presses, a button pushed k times appears k times, and the answer for a machine is the `Least` number of
   presses of a plan that configures it ([`lib/largest.fab`](../../lib/largest.fab)). The total is a relation, `Total`, summing one number per machine.
2. The program runs a breadth-first search over the 2ⁿ states of the lights, from the diagram: the distance of "all off" is the answer, and walking
   down the distances gives a plan.
3. The certificate: the plan configures the machine (a test), and no plan is shorter. "No plan is shorter" is a claim about infinitely many plans.
   The search's distances, a *height* at every state, are the hint: zero at the diagram, and no press lowers a height by more than one. A theorem
   says that then every plan that configures the machine has at least as many presses as the height of "all off".

Today's ideas:

- **A total table over a finite domain, by its type.** The heights live in `Cube<Nat>[n]`, a complete binary tree of depth n read by the lights
  themselves, a `Vec<Bool>[n]` ([`lib/cube.fab`](../../lib/cube.fab)). Every state has exactly one height, so a lookup can't miss and there is no
  routing to trust (compare [Day 10 part 2](../../2026/day10/README.md)'s `Tab`, whose lookups may miss).
- **A potential instead of a paper argument.** The reference relies on "twice is nothing, order doesn't matter". The certificate never does: it bounds
  plans with repeats and in any order directly, by [Day 10](../../2026/day10/README.md)'s potential argument, one induction over the plan.

Hitchhiker sections: §6 and §19 (indexed families, `Fin`, `Vec`), §9 (`prop`), §23 (erasure). Checked with the released fable 0.48.0.

## 1. The machines

```fable
data Machine { MkMachine(n : Nat, b : Nat, goal : Vec<Bool>[n], buttons : Vec<Vec<Bool>[n]>[b], jolts : List<Int>) }
```

The diagram fixes the number of lights n, and every other piece of the machine is sized by it. A button is not stored as the list of numbers it is
written with but as the set of lights it toggles, a `Vec<Bool>[n]` with `true` at each light it lists. So a button can't name a light the machine
doesn't have (`(3)` on a machine of three lights can't be written down), and can't name a light twice. The b buttons form a `Vec` too, so a press
names a button by a `Fin[b]`, and pressing a button that doesn't exist can't be written either. The data parameters `n` and `b` are explicit fields
that later fields name (the Day 3 pattern), and `m.goal : Vec<Bool>[m.n]` projects as usual.

Reading is certified by printing back ([`lib/reading.fab`](../../lib/reading.fab), Day 11). The printer is the grammar:

```fable
function render(m : Machine) -> String = switch m {
  MkMachine(n, b, goal, buttons, jolts) =>
    joinWith(" ", Cons(strcat("[", strcat(diagram<n>(goal), "]")),
      appendList(toList(vmap((button : Vec<Bool>[n]) => schematic<n>(button), buttons)),
        Cons(strcat("{", strcat(joinWith(",", map(showInt, jolts)), "}")), Nil))));
}
```

`schematic` prints the lights a button toggles in increasing order. Every button of our input is written that way (checked with a script), so the
choice costs nothing, and a line like `(1,0)` or `(1,1)` is refused rather than read. The guess builds each button with `maskOf(n, ids, 0)`, `true`
where the list names the position. An index out of range is silently dropped there, and then the line doesn't print back: a refusal, with no bounds
check of its own. The joltages are read as numbers and printed back too, since part 2 will surely need them.

Two FableScript details. `fable:vec` and `fable:list` both export `map`; the printer imports the vector one as `map as vmap`. And
`render(exampleOne)` is pinned at compile time against the first line of the example: `strcat`, `showInt`, `joinWith` and `eq` compute in types.

## 2. The specification

One press, word for word: "each listed indicator light either turns on (if it was off) or turns off (if it was on)":

```fable
function toggle<n : Nat>(s : Vec<Bool>[n], button : Vec<Bool>[n]) -> Vec<Bool>[n] =
  zipWith<Bool, Bool, Bool, n>((x : Bool, listedHere : Bool) => listedHere ? !x : x, s, button)
```

`zipWith` over two `Vec<Bool>[n]` needs no length check: both have n elements by type. A plan is the presses one after another, each naming a button:

```fable
function run<n : Nat, b : Nat>(buttons : Vec<Vec<Bool>[n]>[b], s : Vec<Bool>[n], plan : List<Fin[b]>) -> Vec<Bool>[n] = switch plan {
  Nil => s;
  Cons(j, rest) => run<n, b>(buttons, toggle<n>(s, index<Vec<Bool>[n], b>(j, buttons)), rest);
}
```

`fable:vec`'s `index(j, buttons)` takes a `Fin[b]`, so it can't be out of range, and there is no `Option` to handle. A plan configures the machine if
the lights it leaves, from all off, match the diagram (`lightsEq`, light by light). The fewest presses are then a `Least`:

```fable
prop Configured(m : Machine)[k : Nat] {
  Pushes(plan : List<Fin[m.b]>, ok : IsTrue(configures(m, plan))) -> Configured(m)[lengthNat<Fin[m.b]>(plan)]
}
function Presses(m : Machine) -> (Nat) -> Prop = (k : Nat) => Configured(m)[k]
function Fewest(m : Machine, k : Nat) -> Type = Least(Presses(m), k)
```

`Least(P, n)` is new in [`lib/largest.fab`](../../lib/largest.fab), the mirror of 2025 Day 9's `Largest`: n has the property, and every number that has
it is at least n. `oneLeast` proves that it allows one number only.

```fable
data Least(P : (Nat) -> Prop, n : Nat) { MkLeast(can : P(n), least : (m : Nat, h : P(m)) -> IsTrue(natLeq(n, m))) }
```

Notice what the specification does *not* say: nothing about pressing a button at most once, or about the order of the presses. A plan may press
`(0,2)` five times and `(0,1)` twice in any order. "Fewest" ranges over all of those, infinitely many, which is the honest reading of "you have to push
each button an integer number of times".

The answer sums one number per machine. A relation states it, generic in the per-machine relation `R` so that part 2 can reuse it:

```fable
data Total(R : (Machine, Nat) -> Type)[ms : List<Machine>, t : Nat] {
  TNil -> Total(R)[Nil, Z]
  | TCons<m : Machine, more : List<Machine>, k : Nat, s : Nat>(here : R(m, k), rest : Total(R)[more, s]) -> Total(R)[Cons(m, more), natAdd(k, s)]
}
```

`oneTotal` proves that a `Total` allows one sum when `R` allows one number per machine (`oneFewest` is `oneLeast` for `Fewest`). It splits both
derivations at once: after `switch x` refines `ms` to `Cons(m, more)`, `switch y` has only the `TCons` arm, and its `m2` and `more2` are solved to
`m` and `more`, with no helper and no equation about the index.
`Total` is a `data`, not a `prop`, because that proof ends in an `Id`.

## 3. The algorithm: breadth-first search over the states

**Naive.** Plans are unbounded, so "try all plans" doesn't even terminate. The reference's observation (each button 0 or 1 times) makes it finite:
2^b sets per machine, 116,140 sets on our input, 0.17 s in Python. But that argument is exactly what we don't want to trust on paper, and it
doesn't hand us a certificate.

**The idea.** The lights have 2ⁿ ≤ 1,024 states. A press moves from a state to another, and pressing the same button again moves back, so this is
an undirected graph with 2ⁿ vertices and b edges at each. The fewest presses from "all off" to the diagram is a shortest path: a breadth-first
search from the diagram labels every state with its distance. That is O(2ⁿ · b) per machine: the graphs have 517,776 (state, button) pairs on our
input, and the search sees those of the states it reaches.

In general, the fewest presses is the minimum weight of a solution of a linear system over GF(2) (the reference's view), which is NP-hard (it is
syndrome decoding). So we don't expect a certificate much cheaper than the state space, and with n ≤ 10 the state space is small. Its distances are the
certificate (section 4).

**In FableScript.** The search is plain code in `solveMachine`: a state is a number, the first light the leading binary digit (`code`), and the
distances and the queue are `Array`s (`arrayFill(size, -1)!`). FableScript has no bitwise operators (`a ^ b` is ``lex error: illegal character `^` is
not a token of the language``), so a press is an XOR written digit by digit:

```fable
function xorCode(a : Int, b : Int, bits : Int) -> Int {
  let x = a; let y = b; let out = 0; let place = 1;
  for (let i = 0; i < bits; i = i + 1) {
    if (x % 2 !== y % 2) { out = out + place; }
    x = x / 2; y = y / 2; place = place * 2;
  }
  return out;
}
```

After the search, the plan walks from "all off" to a neighbour one closer, until the distance is 0. The heights handed to the certificate are the
distances listed in corner order, with 0 for a state the search never reached. Such states can't be reached from the diagram, so no press leads from
them to a reached one either: they form classes of their own, closed under presses, and the same height everywhere in a class passes the test (0, or
any other number). A machine whose "all off" isn't reached can't be configured at all: it is refused with its number.

## 4. The certificate

**The table.** [`lib/cube.fab`](../../lib/cube.fab) is a value at every corner of the n-dimensional cube:

```fable
data Cube<V>[n : Nat] {
  Corner(v : V) -> Cube<V>[Z]
  | Split<k : Nat>(off : Cube<V>[k], on : Cube<V>[k]) -> Cube<V>[S(k)]
}
function cubeAt<V, n : Nat>(t : Cube<V>[n], s : Vec<Bool>[n]) -> V = switch t {
  Corner(v) => v;
  Split<k>(a, b) => switch s { VCons(x, r) => x ? cubeAt<V, k>(b, r) : cubeAt<V, k>(a, r); };
}
```

After the `Split` arm refines n to `S(k)`, `s : Vec<Bool>[S(k)]` has only the `VCons` arm: the lookup is total, with no `Option`, and the depth in the
type makes a table of the wrong size unwritable. The module also has `cubeAll(test, t)`, one walk testing every corner with its coordinates and its
value, and `cubeAllAt`, the test at any corner, for proofs; `cubeTake` reads a table from a list in corner order (the program's distances), and
`cubeOf` tabulates a function, with `cubeOfAt`.

**The test**, at every state s with height h:

```fable
function cornerOk<n : Nat, b : Nat>(goal : Vec<Bool>[n], buttons : Vec<Vec<Bool>[n]>[b], t : Cube<Nat>[n], s : Vec<Bool>[n], h : Nat) -> Bool =
  both(implies(lightsEq<n>(s, goal), natIsZero(h)),
       vecAll<Vec<Bool>[n], b>((button : Vec<Bool>[n]) => natLeq(h, S(cubeAt<Nat, n>(t, toggle<n>(s, button)))), buttons))
```

The first half asks for a zero only where the state *is* the diagram, as an implication tested at every state. That spares a soundness lemma for
`lightsEq`: the proof below meets the plan's last state, about which it knows `IsTrue(lightsEq(…, goal))`, and the test at that state turns this into
a zero height with `mp`. `vecAll` is new in [`lib/vec.fab`](../../lib/vec.fab): `fable:vec`'s `all` is written with `&&`, which the release doesn't
reduce when an operand is unknown, so we wrote it with the ternary and proved `vecAllAt` (the element at any `Fin` index passes).

**The theorem.** Every plan from s: the height of s is at most the presses plus the height where the plan ends. By induction on the plan, exactly as
Day 10 2026 did for robots: one press adds one to the length and lowers the height by at most one.

```fable
erased function bound<n : Nat, b : Nat>(goal : Vec<Bool>[n], buttons : Vec<Vec<Bool>[n]>[b], t : Cube<Nat>[n], ok : IsTrue(heightsOk<n, b>(goal, buttons, t)),
    s : Vec<Bool>[n], plan : List<Fin[b]>)
    -> Id<Bool>[natLeq(cubeAt<Nat, n>(t, s), natAdd(lengthNat<Fin[b]>(plan), cubeAt<Nat, n>(t, run<n, b>(buttons, s, plan)))), true] = switch plan {
  Nil => natLeqRefl(cubeAt<Nat, n>(t, s));
  Cons(j, rest) =>
    natLeqTrans(cubeAt<Nat, n>(t, s), S(cubeAt<Nat, n>(t, toggle<n>(s, index<Vec<Bool>[n], b>(j, buttons)))),
      S(natAdd(lengthNat<Fin[b]>(rest), cubeAt<Nat, n>(t, run<n, b>(buttons, toggle<n>(s, index<Vec<Bool>[n], b>(j, buttons)), rest)))),
      isTrueId(natLeq(cubeAt<Nat, n>(t, s), S(cubeAt<Nat, n>(t, toggle<n>(s, index<Vec<Bool>[n], b>(j, buttons))))), stepDown<n, b>(goal, buttons, t, ok, s, j)),
      bound<n, b>(goal, buttons, t, ok, toggle<n>(s, index<Vec<Bool>[n], b>(j, buttons)), rest));
}
```

The shape of the statement does the arithmetic. With the length on the left of `natAdd`, one more press is `S(natAdd(…))` by computation, and
`natLeq(S(a), S(c))` is `natLeq(a, c)` by computation, so the recursive call fits the last argument of `natLeqTrans` as it is. `stepDown` reads the
test at s for button j: `cubeAllAt` gives `cornerOk` at s, `andR` its second half, and `vecAllAt` the j-th button. `zeroAt` reads the first half.

`atLeast` puts them together for a plan p that configures the machine: the height of "all off" is at most `natAdd(len p, height of where p ends)`,
the end has height 0 (`zeroAt`), and `natAdd(len p, Z)` is `len p` (`plusZero`). Then `fewestOf` is the theorem the program uses:

```fable
erased function fewestOf(m : Machine, t : Cube<Nat>[m.n], plan : List<Fin[m.b]>, reached : IsTrue(configures(m, plan)),
    ok : IsTrue(heightsOk<m.n, m.b>(m.goal, m.buttons, t)), le : IsTrue(natLeq(lengthNat<Fin[m.b]>(plan), cubeAt<Nat, m.n>(t, allOff(m.n)))))
    -> Fewest(m, lengthNat<Fin[m.b]>(plan)) =
```

Three run-time tests feed it: the plan configures the machine, the table passes, and the plan is no longer than the height of "all off". The last is
not redundant: a table of zeros passes `heightsOk` (every step is `0 ≤ 1`, every height is zero), it just bounds nothing, and then the plan of two is
longer than the bound (a pin, `zerosPin`).

```fable
function certify(m : Machine, plan : List<Fin[m.b]>, t : Cube<Nat>[m.n]) -> Option<Solved(m)> =
  whenTrue(configures(m, plan), (reached) =>
    whenTrue(heightsOk<m.n, m.b>(m.goal, m.buttons, t), (ok) =>
      whenTrue(natLeq(lengthNat<Fin[m.b]>(plan), cubeAt<Nat, m.n>(t, allOff(m.n))), (le) =>
        Some(MkSolved(m, lengthNat<Fin[m.b]>(plan), fewestOf(m, t, plan, reached, ok, le))), None), None), None)
```

The answer is `data Answer(ms) { MkAnswer(total : Nat, erased ok : Total(Fewest)[ms, total]) }`, built machine by machine. Two answers for the same
machines have the same total (`oneAnswer`, from `oneTotal` and `oneFewest`), and the printed number is proven to be the total's (`printedIs`, 2025 Day 1
part 2's proven read-out).

**The cost of the certificate.** The test visits every state and every button: 517,776 pairs, each a `toggle`, a `cubeAt` and a `natLeq` of O(n).
That is the size of the search's graph, no more: a local test of an optimum, not a second search. In node it takes about 84 ms of the 263 ms the
program runs, the search about 105 ms (profiled with `node --cpu-prof`). The digit-by-digit XOR is a large part of the search: with `xorCode`'s body
replaced by JavaScript's `a ^ b` in the optimized bundle, the input takes 0.16 s instead of 0.31 s, the input ×10 1.13 s instead of 2.09 s.

## 5. Pinning the specification

A proof shows that the program meets the specification as written. The pins (section 4 of the file) check that it is written as the puzzle says, on
the puzzle's own sentences, at compile time:

- `renderPin`: the first machine of the example prints as its line.
- `pressPin`: "If the indicator lights were `[#.....]`, pushing the button would change them to be `[...##.]`" for `(0,3,4)`.
- `planPin`: "pressing the last two buttons ((0,2) and (0,1)) once each" configures the first machine.
- `heightsPin`: the search's heights for that machine pass, and are 2 at "all off"; `exampleFewest` applies the theorem to them: `Fewest(exampleOne, 2)`.
- `tooHighPin`, `allUpPin`, `zerosPin`: a table with "all off" one too high, a table one higher everywhere (the diagram not at zero), and a table of zeros,
  which passes `heightsOk` but bounds nothing.
- `readPin`: the table written out equals the one `cubeTake` reads from the list of distances.

**A table behind a helper function is slow to pin.** The heights were first pinned through two helpers, `heights(nats(list))` with
`heights(xs) = cubeTake(four, Z, xs).cube` and `nats(xs) = map(intToNat, xs)`: `heightsPin` alone took 22 s of `fable check`. Controls, one change
each, timed against the file without the pin: `heights` around a list of literal `Nat`s costs about 17 s; the same `cubeTake(four, Z, map(intToNat, …)).cube`
written inline in the pin 1–3 s, about as much as the table written out as `Split`s and `Corner`s (`nats` alone kept it under 4 s). So it is the helper `heights`, and
not the list or its form; we didn't find out why. The file keeps the written-out table, which reads like the puzzle's, and `readPin` checks once that
`cubeTake` reads the same table from the list. The whole file checks in about 7 s.

## 6. Try breaking it

Each variant is a copy of `part1.fab` with one change (in the scratchpad). The first seven attack the proof or the specification, and the checker refuses
them; the last two are bugs in the plain search, and the certificate refuses their output (on the example: the machines are done from the last,
so the refusal names machine 3).

| variant | caught by | message |
|---|---|---|
| drop the zero test from `cornerOk` | checker (`zeroAt`) | `cannot unify IsTrue(cornerTest<n, b>(goal, buttons, t)(s, cubeAt<Nat, n>(t, s))) with IsTrue(both(implies(lightsEq<n>(s, goal), natIsZero(…)), vecAll<…>(…)))` |
| allow a step of two, `S(S(cubeAt(…)))` | checker (`zeroAt`) | the same message: the test no longer has the shape the lemmas read |
| skip the test `le` (pass `trivial`) | checker | `cannot unify Truth with IsTrue(natLeq(lengthNat<Fin[m.b]>(plan), cubeAt<Nat, m.n>(t, allOff(m.n))))` |
| skip `heightsOk` (pass `trivial`) | checker | `cannot unify Truth with IsTrue(heightsOk<m.n, m.b>(m.goal, m.buttons, t))` |
| report one press more, `S(lengthNat(plan))` | checker | `cannot unify Fewest(m, lengthNat<Fin[m.b]>(plan)) with Fewest(m, S(lengthNat<Fin[m.b]>(plan)))` |
| `toggle` turns on instead of toggling | checker (`pressPin`) | `cannot unify Truth with IsTrue(lightsEq<S(S(four))>(toggle<S(S(four))>(…), …)) (that is, Absurd, …)` |
| print `natToIntAcc(a.total, 1)` | checker (`printedIs`) | `cannot unify Id<String>[showInt(natToIntAcc(a.total, 0)), showInt(0+natToInt(a.total))] with Id<String>[printed(ms, a), showInt(natToInt(a.total))]` |
| search from "all off" instead of the diagram | certificate | `refused: machine 3: the certificate refused the presses or the heights` |
| drop the plan's last press | certificate | `refused: machine 3: the certificate refused the presses or the heights` |

With the pins in the file, the first two variants are reported at a pin instead: the weaker test now passes the table `allUpPin` (or `tooHighPin`)
says it refuses, ``cannot unify Truth with IsTrue(not(heightsOk<four, sixButtons>(…))) (that is, Absurd, …)``. The pin hides the proof's error, as on Days 8 and 9: delete the pins and check
again to see where the proof broke. Either way nothing that skips or weakens a test compiles.

## 7. What runs

In the JavaScript the proofs are gone: `MkSolved(lengthNat(plan))` and `MkAnswer(Z)` keep only the numbers, and `certify` is the three tests:

```
function part1$m$certify(m, plan, t) {
  return whenTrue(configures(m, plan), (reached) => whenTrue(heightsOk(m.goal, m.buttons, t), (ok) => whenTrue(natLeq(lengthNat(plan), cubeAt(t, fable$nvec$m$replicate(m.n, false))), (le) => Some(MkSolved(lengthNat(plan))), None), None), None);
}
```

All machines are done by `solveBack`, a tail call over the machines from the last: `Total` puts a machine in front, so going from the back each step
adds one in front of those already certified, and the type `Outcome(reverseOnto(back, done))` is the next step's by computation. The result is an
answer for `reverse(reverse(ms))`; `answerOk` (with `lib/list.fab`'s `reverseReverse`) proves it is one for `ms`, at no run-time cost. Our first
version recursed once per machine and overflowed node's stack at 20,000 machines; the loop does 100,000 one-light machines in about 1 s. With several
machines that can't be configured, the refusal names the last of them.

| input | `js/part1.js` | `js/part1.opt.js` |
|---|---|---|
| the input (166 machines) | 356 ms | 315 ms |
| ×3 | 977 ms | 738 ms |
| ×10 | 3.1 s | 2.0 s |

`fable check` takes about 7 s, and `fable run` as long again before it starts. A random sweep ([`reference/sweep.py`](reference/sweep.py)) ran 300 rounds of
one to five random machines through both bundles: no wrong answer and no refusal of a machine the reference solves; the 55 rounds with a machine that
can't be configured were refused with its number.

## 8. Running it

```
fable check 2025/day10/part1.fab
fable run 2025/day10/part1.fab 2025/day10/example        # 7
fable run 2025/day10/part1.fab 2025/day10/input
scripts/build-js.py 2025/day10                           # both bundles, every case, results.md
scripts/run.sh 2025 10 1                                 # both bundles on the input, timed
python3 2025/day10/reference/part1.py 2025/day10/input   # the reference
python3 2025/day10/reference/sweep.py 300                # random machines against the reference
```

The cases in [`cases/`](cases/) and what each gives are in [`results.md`](results.md): an empty input (0), a diagram all off (0), a machine
without buttons, repeated buttons, half the states unreachable, a ring of ten lights, machines that can't be configured (refused with their number),
and lines that don't print back (a light out of range, a light listed twice, lights out of order, a joltage that isn't a number).

To try: change a height in `exampleHeights` and see which pin fails. Or give the states the search never reaches a height of 99 in `solveMachine`
(`d < 0 ? 0 : d` becomes `d < 0 ? 99 : d`): `cases/half-reachable` is still certified, 1, since no press leads into or out of those states, and the
test only compares heights along presses.

## What is *not* proven

- **The specification itself**: that a plan of presses, `toggle`, "all off" at the start and `lightsEq` are the puzzle's rules. They are pinned on the
  puzzle's sentences (section 5), and the reference reaches the same numbers by another reading (sets of buttons and parity).
- **Parsing**, beyond printing back: that `render` is the puzzle's grammar (pinned on the first example line), and that no two machines print alike.
- **That the certificate accepts every honest answer.** It is proven sound, not complete: nothing proves that the search's distances pass. The sweep found no
  refusal in 300 rounds.
- The search itself, which is plain code: a bug in it is a refusal, never a wrong number.
- The compiler and the checker.
