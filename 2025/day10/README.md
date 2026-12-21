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

Hitchhiker sections: §6 and §19 (indexed families, `Fin`, `Vec`), §9 (`prop`), §23 (erasure). Written for the released fable 0.48.0, checked with 0.48.1.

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
        Some(MkSolved(lengthNat<Fin[m.b]>(plan), fewestOf(m, t, plan, reached, ok, le))), None), None), None)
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

# Part 2

**Puzzle.** The same machines, now with their joltage requirements. Each machine has one counter per requirement, all starting at 0, and a button
raises every counter it lists by one. What is the fewest number of presses that brings every counter to its requirement exactly? In the example the
three machines need 10, 12 and 11: **33**.

This is an integer program: minimize x₁ + … + x_b over natural numbers with A x = b, where A is the 0/1 matrix of the buttons. Pressing twice no
longer cancels, so part 1's "sets of buttons" don't apply, and the counters run up to 266 on our input, too many for part 1's search over every state.
The Python reference ([`reference/part2.py`](reference/part2.py)) brings A x = b to reduced echelon form over the rationals and enumerates the free
variables (at most three on our input), each up to the smallest requirement its button raises: **16513**, in 16.9 s.

**Plan.**

1. The specification is part 1's with counters: a plan is any list of presses, `raise` adds a button's column, the plan must meet the requirements one
   by one, and the answer for a machine is the `Least` length of such a plan. Part 1's `Total` sums them, with the new rule `Fewest2`.
2. The program solves a recursion in which part 1's light diagram comes back: the parities of the requirements. Every count vector is its parities
   plus twice its half, so the presses split into a set of buttons pressed once (fixed in parity by the requirements) and a machine half as large.
3. The certificate is the recursion's table: a value at every state it visited, `Some(v)` or "no plan", each tested against its children. A theorem
   turns that local test into "no plan is shorter", by induction on the number of presses. The same table, with "no plan" at the requirements, proves
   that a machine can't be configured: the program's refusal "no presses configure its counters" comes with that proof.

Today's ideas:

- **The order doesn't matter, proven.** The specification presses buttons one at a time in a given order; the algorithm sees only how often each button
  is pressed. `chargeIs` proves that a plan adds the matrix times its counts, from linearity laws of a new module of vectors of naturals,
  [`lib/natvec.fab`](../../lib/natvec.fab).
- **Halving as a measure.** The recursion's argument halves, which is not structural. The theorem recurses on the number of presses instead, a `Nat`
  that halving brings below the fuel (`halfFuel`, `lib/natprops.fab` N19).
- **A test over a bucket must cover the bucket.** Each state is tested only against the sets of buttons with its parities, which a grouping provides;
  the grouping is proven to put every set in its bucket ([`lib/cube.fab`](../../lib/cube.fab)'s `cubeGroupIn`), so the test can't skip the one the
  proof needs.

## 9. The specification

One press, "each listed counter is increased by 1", and the requirements, one per counter:

```fable
function raise<n : Nat>(cs : Vec<Nat>[n], button : Vec<Bool>[n]) -> Vec<Nat>[n] = switch cs {
  VNil => VNil;
  VCons<k>(c, rest) => switch button { VCons(on, more) => VCons(on ? S(c) : c, raise<k>(rest, more)); };
}
```

```fable
function fits(c : Nat, j : Int) -> Bool = j >= 0 ? natEq(c, intToNat(j)) : false
function meets<n : Nat>(cs : Vec<Nat>[n], js : List<Int>) -> Bool = switch cs {
  VNil => switch js { Nil => true; Cons(j, more) => false; };
  VCons<k>(c, rest) => switch js { Nil => false; Cons(j, more) => fits(c, j) ? meets<k>(rest, more) : false; };
}
```

The counters are a `Vec<Nat>[n]`, n from part 1's diagram: a counter can't be negative, and "one counter per joltage requirement" is a test in
`meets`, not an assumption. A machine with three requirements for four lights is a specification no plan meets, and the program refuses it with its
number (`cases/few-joltages`). `fits` refuses a negative requirement without asking `intToNat` what it makes of one. The rest is part 1's with
`charge` (a fold of `raise`) for `run`:

```fable
function configures2(m : Machine, plan : List<Fin[m.b]>) -> Bool = meets<m.n>(charge<m.n, m.b>(m.buttons, vzero(m.n), plan), m.jolts)
prop Configured2(m : Machine)[k : Nat] {
  Pushes2(plan : List<Fin[m.b]>, ok : IsTrue(configures2(m, plan))) -> Configured2(m)[lengthNat<Fin[m.b]>(plan)]
}
function Presses2(m : Machine) -> (Nat) -> Prop = (k : Nat) => Configured2(m)[k]
function Fewest2(m : Machine, k : Nat) -> Type = Least(Presses2(m), k)
```

Part 1 wrote `Total` generic in its per-machine rule for this moment: the answer is `data Answer2(ms) { MkAnswer2(total : Nat, erased ok :
Total(Fewest2)[ms, total]) }`, and `oneTotal`, imported from part 1, gives `oneAnswer2` with `oneFewest2`.

## 10. The order doesn't matter: a theorem

The algorithm below never sees a plan, only how often each button is pressed. Linking the two is the step a paper argument would wave through ("addition
is commutative"), so it is a theorem. [`lib/natvec.fab`](../../lib/natvec.fab) has vectors of naturals with `vadd`, `vsub`, `vhalf`, `vodd` (the
parities), `vtotal`, and a 0/1 matrix acting on a vector of counts:

```fable
function combo<b : Nat>(n : Nat, cols : Vec<Vec<Bool>[n]>[b], xs : Vec<Nat>[b]) -> Vec<Nat>[n] = switch cols {
  VNil => vzero(n);
  VCons<k>(c, cs) => switch xs { VCons(x, rest) => vadd<n>(scale<n>(x, c), combo<k>(n, cs, rest)); };
}
```

with its laws: `comboAdd` (of a sum), `comboZero`, and `comboBump` (one more press of button j adds column j). Each is an induction over the vectors that
reduces, component by component, to a `Nat` law of `lib/natprops.fab`, with `vcons2` putting two equal heads and two equal tails together. Then the
day's theorem, for every start, by induction on the plan:

```fable
erased function chargeIs<b : Nat>(n : Nat, buttons : Vec<Vec<Bool>[n]>[b], cs : Vec<Nat>[n], plan : List<Fin[b]>)
    -> Id<Vec<Nat>[n]>[charge<n, b>(buttons, cs, plan), vadd<n>(combo<b>(n, buttons, counts(b, plan)), cs)] = switch plan {
```

and `lengthIs`: a plan's length is the sum of its counts. Stated for every start `cs`, the induction hypothesis applies after the first press, which
moved the start; from zero only, it wouldn't.

## 11. The algorithm: halving by parity

**Naive.** A search over the states of the counters, as in part 1, has up to 267¹⁰ states. Dynamic programming over the requirements is the same.
The reference's elimination works because our matrices are almost square (at most three free variables), with an enumeration that grows as the product
of the free variables' bounds: a random sweep with three free variables and presses up to 40 per button ran for more than ten minutes before we
stopped it, so the sweep keeps to two.

**The idea.** Split any count vector x into its parities s (0 or 1 per button) and its half h: x = s + 2h (`lowHalfV`). Then A x = A s + 2 A h, so

- A s has the requirements' parities: s is a set of buttons that, pressed once each, matches the requirements modulo 2. Those sets are exactly
  part 1's solutions, with the parities of the requirements as the light diagram;
- h meets the requirements b' = (b − A s) / 2, a machine half as large, and x has |s| + 2|h| presses.

So the fewest presses f satisfy f(0) = 0 and f(b) = min over the sets s with A s ≡ b (mod 2) and A s ≤ b of |s| + 2 f((b − A s) / 2), with "no
plan" when no set qualifies or no child has a plan. The depth is about log₂ 266 ≈ 9, and on our input the memoized recursion meets 6,976 states
(at most 877 in one machine), 3,667 of them with no plan.

**Grouped by parity.** Testing all 2^b sets at every state would be 29.4 million checks. Grouping the sets by the parities they give, once per
machine (Σ 2^b = 116,140 sets), each state looks only at its bucket: 37,529 checks in all.

**In FableScript.** The search is plain code. `prepare` computes every set's sum from the set without its lowest button, one addition each, and puts
it in an `Array` of buckets indexed by the parities as a number. `value` is the memoized recursion, a `HashMap<Int, Int>` from a state's code to its
value (−1 for "no plan"), and records the set it chose. A state is a `List<Int>`, coded as Σ cᵢ · 512ⁱ. The plan is read back from the choices:
the counts are the chosen set plus twice the counts below (`countsFrom`), and button j appears xⱼ times.

## 12. The certificate: the recursion's table

**The table** is a `Tab<Vec<Nat>[n], Option<Nat>>` ([`lib/tab.fab`](../../lib/tab.fab), from Day 10 part 2): a search tree routed by the
untrusted code Σ cᵢ · 512ⁱ and decided by `vecEqN`, proven sound. A wrong code, or a counter of 512 and more that makes two codes collide, makes a
lookup miss: a refusal, not a wrong answer. Entries are `Some(v)`, "v presses reach this state", or `None`, "no plan does". The `None`s are needed:
a set that fits a state may lead to a child with no plan, and the test must know that the child doesn't bound anything.

**The test** of an entry (key, o): the zero state has value 0; any other state passes the test of every set in the bucket of its parities.

```fable
function entryBy(m : Machine, bk : Buckets(m), t : Tab<Vec<Nat>[m.n], Option<Nat>>, z : Bool, key : Vec<Nat>[m.n], o : Option<Nat>) -> Bool =
  z ? zeroOk(o) : allWith<SetOf(m)>((p : SetOf(m)) => pickOk(m, t, key, o, p), cubeAt<List<SetOf(m)>, m.n>(bk, vodd<m.n>(key)))
```

For one set with once-sum a, the child is c = (key − a) / 2. If it really is the child (a + 2c = key, which fails when a doesn't fit under key), then c
must be in the table, and its value must bound the state's:

```fable
function pickAt(m : Machine, t : Tab<Vec<Nat>[m.n], Option<Nat>>, key : Vec<Nat>[m.n], o : Option<Nat>, k : Nat, a : Vec<Nat>[m.n], c : Vec<Nat>[m.n]) -> Bool =
  vecEqN<m.n>(vadd<m.n>(a, vadd<m.n>(c, c)), key) ? childOk(o, k, lookFor(m, t, c)) : true
```

```fable
function bounds(o : Option<Nat>, t : Nat) -> Bool = switch o { None => false; Some(v) => natLeq(v, t); }
function okBy(o : Option<Nat>, k : Nat, oc : Option<Nat>) -> Bool = switch oc { None => true; Some(w) => bounds(o, natAdd(k, natAdd(w, w))); }
```

A child with no plan asks nothing; a child with value w asks that the state's value is a number at most k + 2w, k the size of the set. The test never
asks for the *minimum*, only for a bound by every child. That is all the lower bound needs; the plan's length closes the gap.

**The buckets.** The test ranges over a bucket, so the proof needs every set to be in the bucket of its parities: a set left out is a child never
tested, and its plan would escape the bound. The buckets come from two `lib/` pieces, each with its lemma:

```fable
function bucketsOf(m : Machine) -> Buckets(m) =
  cubeGroup<SetOf(m)>(m.n, (p : SetOf(m)) => vodd<m.n>(sumOf<m.b>(m.n, m.buttons, p)), subsets<m.b>(m.n, m.buttons))
```

`subsets` ([`lib/natvec.fab`](../../lib/natvec.fab)) lists every 0/1 combination of the columns with its sum, each a `Subset` carrying the proof that its
sum is `combo` of the set; `subsetsAll` proves that every set is listed. It builds each sum with one addition from a shorter set's:

```fable
function subsetsFrom<k : Nat>(n : Nat, c : Vec<Bool>[n], cs : Vec<Vec<Bool>[n]>[k], ps : List<Subset(n, k, cs)>) -> List<Subset(n, S(k), VCons(c, cs))> =
  appendList(map((p : Subset(n, k, cs)) => subOff<k>(n, c, cs, p), ps), map((p : Subset(n, k, cs)) => subOn<k>(n, c, cs, p), ps))
```

Our first version grouped `corners(b)` by `vodd(combo(…))`, the matrix times every set: b · n additions per set, 310 ms of the program's 770. The
incremental sums took it to 520 ms. `cubeGroup` ([`lib/cube.fab`](../../lib/cube.fab)) is one pass that conses each element onto the list at its key
in a `Cube` (`cubeUpdate`), and `cubeGroupIn` proves that every element of the input is in the list at its key. The test runs over the buckets built
once (`certifyWith(…, bk, erased eb : Id<Buckets(m)>[bucketsOf(m), bk])`, called with `Refl`), and the proof reads them as `bucketsOf(m)`.

**The theorem.** What the test gives, with a fuel f on the presses:

```fable
function Claim(m : Machine, t : Tab<Vec<Nat>[m.n], Option<Nat>>, f : Nat) -> Prop =
  (key : Vec<Nat>[m.n], o : Option<Nat>, x : Vec<Nat>[m.b], ok : IsTrue(entryOk(m, bucketsOf(m), t)(key, o)),
   e : Id<Vec<Nat>[m.n]>[combo<m.b>(m.n, m.buttons, x), key], le : IsTrue(natLeq(vtotal<m.b>(x), f))) -> IsTrue(bounds(o, vtotal<m.b>(x)))
```

An entry that passes, and counts x that reach its state with at most f presses: then the entry is a number, at most x's presses. By induction on f:

```fable
erased function lowerAt(m : Machine, t : Tab<Vec<Nat>[m.n], Option<Nat>>, hall : IsTrue(tableOk(m, bucketsOf(m), t)), f : Nat) -> Claim(m, t, f) = switch f {
  Z => (key, o, x, ok, e, le) => lowerZ(m, t, key, o, x, isZeroV<m.n>(key), Refl, ok, e, le);
  S(g) => (key, o, x, ok, e, le) => lowerS(m, t, hall, g, lowerAt(m, t, hall, g), key, o, x, isZeroV<m.n>(key), Refl, ok, e, le);
}
```

- At fuel 0, x has no presses, so it is zero (`totalNone`), its state is zero (`comboZero`), and the entry is the zero state's: 0 bounds everything.
  The split on `isZeroV(key)` goes through a variable `z` with `Id<Bool>[isZeroV(key), z]`, the release's way of splitting on a computed `Bool`.
- At fuel S(g), a state that isn't zero: x = s + 2h (`lowHalfV`), so key = A s + 2 A h (`comboAdd` twice) and key has the parities of A s
  (`oddV`). The entry of s in `subsets` (`subsetsAll`) is in the bucket of those parities (`cubeGroupIn`), so the test ran at s (`allWithElem`). Its
  child is A h (`childV`: (a + 2y − a) / 2 = y), the guard holds (`vecEqNRefl`), and the lookup found an entry whose key is A h (`tabFound`, then
  `vecEqNSound`). h has at most g presses (`halfFuel`: s + 2t ≤ S(f) gives t ≤ f), so the induction hypothesis bounds the child's value w by h's
  presses, and k + 2w ≤ |s| + 2|h| = |x| (`plusMono`, `totalAdd`).

The hypothesis is passed to the step as a parameter `ih : Claim(m, t, g)`, applied in an argument of a lemma, which the release accepts (Day 12, 2025
Day 4 part 2). The step itself (`stepWith`) is a block of `const`s, one equation each, which reads like the argument above.

At the root, a plan p that meets the requirements reaches `goalOf(n, jolts)` (`metIs`), its counts reach it by A x (`chargeIs`), the theorem at fuel
|x| bounds the root's value by |x|, and |x| is p's length (`lengthIs`). With the plan's own length at most that value (a run-time test, `rootOk`),
`fewest2Of` builds `Fewest2(m, len)`, and `certifyWith` runs the three tests:

```fable
  whenTrue(configures2(m, plan), (reached) =>
    whenTrue(tableOk(m, bk, t), (ok) =>
      whenTrue(rootOk(lookFor(m, t, goalOf(m.n, m.jolts)), lengthNat<Fin[m.b]>(plan)), (hr) =>
```

Each refusal names its test, so a search bug tells which part went wrong (section 14).

**"No plan", proven.** A table that passes the test with `None` at the requirements' state leaves no plan: the theorem would give
`IsTrue(bounds(None, …))`, and `bounds(None, …)` is `false`. So when the search finds no plan, the program builds the table all the same and runs two
tests, `tableOk` and `rootNone`:

```fable
function rootNone(found : Option<Option<Nat>>) -> Bool = switch found { None => false; Some(o) => switch o { None => true; Some(v) => false; }; }
function Unmeetable(m : Machine) -> Prop = (k : Nat, c : Configured2(m)[k]) -> IsTrue(false)
```

`noneAt` is the theorem, sharing `planValue` (a plan's counts reach the requirements' state, so the entry there bounds them) with the root bound. The
outcome of the whole run carries it: either an answer, or a machine of the input with its proof, or a refusal by a test.

```fable
data Outcome2(ms : List<Machine>) {
  Certified2(answer : Answer2(ms))
  | Unmet2(why : String, erased m : Machine, erased member : Elem<Machine>[m, ms], erased none : Unmeetable(m))
  | Refused2(why : String)
}
```

`solveBack2` puts the machines in front of `done` one at a time, so the `Elem` of a machine in `Cons(m, done)` is carried to
`reverseOnto(rest, Cons(m, done))` by `elemRevOnto`, new in [`lib/elem.fab`](../../lib/elem.fab). Our first version printed "no presses configure its
counters" whenever the search's value was −1, and a search that left the empty set out of its buckets said so of `cases/half-reachable`, which needs
10 presses; with the proof, the same search is refused: "an entry of the table fails its test".

**The cost of the certificate** is the search's: one entry per state met (6,976), one child lookup per set that fits (37,529), each O(n) on unary
counters of at most 266, plus 116,140 sets grouped once. In node the certificate takes about 250 ms of the 520 ms the program runs, the search about
150 ms (`node --cpu-prof`).

## 13. Pinning the specification

- `raisePin`: "if the current joltage levels were {0,1,2,3}, pushing the button would change them to be {0,2,2,4}".
- `tenPin`: "pressing (3) once, (1,3) three times, (2,3) three times, (0,2) once, and (0,1) twice" meets the first machine's requirements;
  `ninePin`: one press of (0,1) less doesn't.
- `overPin`, `shortPin`, `negativePin`: one too many on a counter, one requirement too few, a negative requirement: none is met.
- `countsPin`, `comboPin`: the ten presses count as (1, 3, 0, 3, 1, 2), and the matrix times those counts is {3,5,4,7}.
- The certificate itself on `[..] (0) (0,1) {3,1}`, small enough to write the table out: (3,1) → 3, (1,0) → 1, (0,0) → 0. `smallPin`: it passes the
  three tests, and `smallFewest` applies the theorem, `Fewest2(small, 3)`. `tooHighPin`: 4 at (3,1) fails the test (4 > 1 + 2 · 1). `tooLowPin`: 2 at
  (3,1) passes the test, a true lower bound, and the plan of three is then longer than the bound. `noneWrongPin`: "no plan" at (3,1) fails the test,
  since its child (1,0) has one.
- `oddPairNone`: `[..] (0,1) {1,2}` has no plan, by `noneAt` on a table of one entry. No set of buttons has the parities (1,0), so its bucket is empty
  and the test asks nothing.

`fable check` takes about 22 s, 7 of them part 1's (importing a part checks it again, pins included).

## 14. Try breaking it

Copies of `part2.fab` with one change. The first ten weaken a test or the read-out, and the checker refuses them; the last four are search bugs, and
the certificate refuses their output.

| variant | caught by | message |
|---|---|---|
| skip `tableOk` (`whenTrue(true, …)`) | checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(tableOk(m, bk, t))` |
| a child counted once, `natAdd(k, w)` in `okBy` | checker (`valueCase`) | `cannot unify IsTrue(okBy(o, k, oc)) with IsTrue(bounds(o, natAdd(k, natAdd(w, w))))` |
| no zero at the zero state (`z ? true : …`) | checker (`lowerZ`) | `cannot unify IsTrue(entryBy(m, bucketsOf(m), t, z, key, o)) with IsTrue(zeroOk(o))` |
| skip the guard (`false ? childOk(…) : true`) | checker (`stepWith`) | `cannot unify IsTrue(pickAt(…)) with IsTrue(vecEqN<m.n>(…) ? childOk(…) : true)` |
| "no plan" bounds anything (`None => true` in `bounds`) | checker (`valueCase`) | `coverage error: switch is not exhaustive: missing case trivial` |
| a missing child passes (`None => true` in `childOk`) | checker (`childCase`) | `coverage error: switch is not exhaustive: missing case trivial` |
| the wrong bucket (`vodd(vhalf(key))`) | checker (`lowerS`) | `cannot unify IsTrue(entryBy(m, bucketsOf(m), t, z, key, o)) with IsTrue(allWith<SetOf(m)>(…, cubeAt<…>(bucketsOf(m), vodd<m.n>(key))))` |
| skip the root bound (`Some(v) => true`) | checker (`atLeast2`) | `cannot unify IsTrue(rootOk(fo, len)) with IsTrue(natLeq(len, v))` |
| "no plan" at any root (`Some(v) => true` in `rootNone`) | checker (`noneAt`) | `coverage error: switch is not exhaustive: missing case trivial` |
| print `natToIntAcc(a.total, 1)` | checker (`printed2Is`) | `cannot unify Id<String>[showInt(natToIntAcc(a.total, 0)), showInt(0+natToInt(a.total))] with …` |
| search: `size + w` for `size + 2w` | certificate | `refused: machine 3: the requirements' state is not in the table with a value at least the plan's length` |
| search: keep the first set that works, not the best | certificate | `refused: machine 3: an entry of the table fails its test` |
| search: the zero state has value 1 | certificate | `refused: machine 3: an entry of the table fails its test` |
| search: no empty set in the buckets | certificate | `refused: machine 3: an entry of the table fails its test` (and on `cases/half-reachable`, where the search finds no plan at all) |

The first search bug is instructive. A table built with w where it should be 2w passes the test: min(k + w) ≤ k + 2w, so it is a true lower bound,
only a weak one. The root test catches it, since the plan read from the choices has more presses than the bound.

## 15. What runs

`MkSubset(s, a)` keeps the set and its sum, `MkSolved2(len)` the number; the theorem, the buckets' equation and every lemma are gone. `subsets` and
`cubeGroup` run once per machine, and the test is `tabAll(entryOk(…), t)`, a walk over the table.

| input | `js/part2.js` | `js/part2.opt.js` |
|---|---|---|
| the input (166 machines) | 580 ms | 510 ms |
| ×3 | 1.35 s | 1.20 s |
| ×10 | 3.6 s | 3.6 s |

The sets of buttons are the limit: 2^b of them per machine are built and grouped, so a machine with 20 buttons would need a million. Our input has at
most 13. A random sweep ([`reference/sweep2.py`](reference/sweep2.py)) ran 300 rounds of one to five machines (1 to 10 counters, up to n + 2 buttons, so
that the reference's enumeration finishes) through both bundles: no wrong answer and no refusal of a machine the reference solves; the 109 rounds with a
machine that can't be configured were refused with its number, each refusal with its proof.

## 16. Running part 2

```
fable check 2025/day10/part2.fab
fable run 2025/day10/part2.fab 2025/day10/example        # 33
fable run 2025/day10/part2.fab 2025/day10/input
scripts/run.sh 2025 10 2                                 # both bundles on the input, timed
python3 2025/day10/reference/part2.py 2025/day10/input   # the reference (17 s)
python3 2025/day10/reference/sweep2.py 300               # random machines against the reference
```

The cases for part 2 add requirements that are all zero, over 512 (`big-joltage`: the codes no longer fit one counter's range, and nothing collides),
one too few, a negative one, and an odd pair that parity rules out (`[..] (0,1) {1,2}`, proven to have no plan). Part 1's cases run too:
`cases/ring-odd`, which part 1 refuses, needs 5 presses here, and `cases/no-buttons-on` 0.

To try: in `prepare`, let the search's bucket loop stop at 1 instead of 0, so that the empty set is in no bucket. Every state whose best set is the
empty one gets a worse value or none, and the certificate's buckets, which are its own, find the set the search missed: an entry fails its test.

## What is *not* proven (part 2)

- **The specification itself**: that `raise`, a plan of presses from zero, and `meets` (one requirement per counter, none negative, each met exactly) are the
  puzzle's rules. They are pinned on the puzzle's sentences (section 13), and the reference reaches the same numbers by another method (elimination
  over the rationals).
- **Parsing**, as in part 1: the joltages are read and printed back by part 1's `render`.
- **That the certificate accepts every honest answer.** The table test is proven sound, not complete. A counter of 512 or more can make two codes of
  one machine collide, and then a lookup misses: a refusal (`cases/big-joltage` has none). The sweep found no refusal of a machine the reference solves
  in 300 rounds.
- The search, which is plain code: a bug in it is a refusal, never a wrong number and never a wrong "no plan".
- The compiler and the checker.
