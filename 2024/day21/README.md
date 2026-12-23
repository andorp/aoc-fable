# 2024 Day 21: Keypad Conundrum. A robot behind a robot, and prices that pass from one to the next

**Puzzle.** A door has a numeric keypad. A robot arm presses its buttons, and you steer the arm with a directional keypad: four arrows and `A` for "press". But that keypad is pressed by a second robot, steered from a second directional keypad, pressed by a third
robot, steered by you. An arm that points at the gap of its keypad, even for an instant, panics. For each code, find the fewest buttons *you* have to press. Multiply it by the number in the code and add up. The example gives **126384**.

Our input has five codes of three digits. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **157230**, and [`reference/brute.py`](reference/brute.py), a search over whole machines that assumes nothing, agrees.

**Plan.**

1. Say what one arm types when it is steered, and put arms in a row. Nothing about shortest paths.
2. Give every pair of neighbouring buttons a price. Prove that prices for one keypad give prices for the next one.
3. Find the prices with a plain search, and test each table once.

Today's ideas:

- **A bound that passes through layers.** A potential ([2026 Day 10](../../2026/day10/README.md), [2024 Day 16](../day16/README.md)) bounds every path on one keypad. Here the steps of one keypad are paid in the prices of the one before, so the same lemma, used once per robot, bounds the whole machine.
- **A shortcut that the example certifies.** "Always sideways first" gives 126384 as well. On our input it is wrong.
- **The number of robots is a parameter**, of the specification, the proof and the program.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The keypads, as drawn

```fable
const arrowKeys : List<List<Option<Button<Dir>>>> =
  Cons(Cons(None,              Cons(Some(Arrow(Up)),   Cons(Some(Push),         Nil))),
  Cons(Cons(Some(Arrow(Left)), Cons(Some(Arrow(Down)), Cons(Some(Arrow(Right)), Nil))), Nil));
```

`Button<D>` is `Push` or `Arrow(d)`. `Push` is the key that the puzzle calls `A`. The gap is `None`, and so is everything off the keypad:

```fable
function step<K>(same : (K, K) -> Bool, drawing : List<List<Option<K>>>, k : K, d : Dir) -> Option<K> = keyAt<K>(drawing, d, where<Option<K>>((o : Option<K>) => isThe<K>(same, k, o), drawing))
```

Find the key in the drawing, go one place, and see what is there. We could have written the moves as a table, 11 keys times 4 arrows. A drawing can be compared with the puzzle's at a glance.

## 2. The specification

What does an arm press if it is steered with the buttons `bs`? ([`lib/relay.fab`](../../lib/relay.fab), new)

```fable
function typed<K, D>(go : (K, D) -> Option<K>, at : K, bs : List<Button<D>>) -> Option<List<K>> = switch bs {
  Nil => Some(Nil);
  Cons(b, more) => switch b { Push => before<K>(at, typed<K, D>(go, at, more)); Arrow(d) => typedFrom<K, D>(go, go(at, d), more); };
}
```

`typedFrom` is `None` when the move is: "the robot will panic unrecoverably". Robots in a row are a relation. What I press makes the first arm type a row, which steers the second, and so on:

```fable
prop Relay<D>(go : (Button<D>, D) -> Option<Button<D>>)[n : Nat, mine : List<Button<D>>, out : List<Button<D>>] {
    Mine<w : List<Button<D>>>() -> Relay<D>(go)[Z, w, w]
  | Relayed<n : Nat, mine : List<Button<D>>, row : List<Button<D>>, out : List<Button<D>>>(rest : Relay<D>(go)[n, mine, row], types : Id<Option<List<Button<D>>>>[typed<Button<D>, D>(go, Push, row), Some(out)])
      -> Relay<D>(go)[S(n), mine, out]
}
```

The rows in a derivation are the rows that the puzzle prints under each other for `029A`. Last comes the arm at the door, on other keys:

```fable
function Presses(robots : Nat, code : Num) -> (Nat) -> Prop = Enter<Key, Dir>(arrowStep, robots, doorStep, Act, word(code))
```

`Presses(robots, code)(m)` says that some m presses do it. The answer is a `Least` of it ([2025 Day 10](../../2025/day10/README.md)): m presses do it, and no smaller number does. The sum is a relation over the list of codes, `Totals`, and `oneTotal` proves that it allows one number.

There is no "shortest path" here, no "an arm returns to `A`", and no "all arrows of one kind together". Those are facts that solutions use. If we had used one in the specification, the proof would be about our idea of the puzzle.

## 3. Prices

**The naive way** is a breadth-first search over the whole machine: where each arm points and how much is typed. That is 5 · 5 · 11 · 5 = 1,375 states for two robots, and is fine; `brute.py` does it. Each further robot multiplies it by 5. Writing the sequences out is worse, since they get about 2.5 times longer per robot.

**The key idea.** An arm that has just pressed a button leaves every arm before it at `A`, since each of them had to press `A` for that. So the cost of a row is a sum over neighbours: a price for each "b after a".

- My own buttons cost 1 each.
- On the next keypad, "y after x" costs what the cheapest way from x to y costs in the prices before, `Push` included.

With 5 buttons that is a table of 25 prices per robot. The length of the sequences doesn't matter any more: 25 robots take 0.15 s, and 200 robots, where the answer has 84 digits, 1.5 s.

**The trap.** Which way is cheapest? From `A` to `v` on the arrows you can go `<v` or `v<`. Both have two arrows, but one is dearer a robot later. This is what the usual shortcuts print:

| rule | example | our input |
|---|---|---|
| always sideways first, unless the gap is there | 126384 | 159558 |
| always up or down first, unless the gap is there | 127900 | 160918 |
| the cheaper one, gap ignored | 123844 | 150302 |
| the cheaper one | 126384 | 157230 |

The first one passes the example. With one robot fewer all four rules agree on both files.

## 4. No sequence is cheaper

The price of a row, with the button `last` before it:

```fable
function weigh<B>(c : (B, B) -> Bin, last : B, w : List<B>) -> Nat = switch w { Nil => Z; Cons(b, more) => natAdd(toNat(c(last, b)), weigh<B>(c, b, more)); }
```

The search leaves a table h(x, b, y): what it takes to press y, with the arm on x after the button b. We need b because the price of the next button depends on it. Two conditions on the table are enough:

```fable
function PushPays<K, D>(c : (Button<D>, Button<D>) -> Bin, h : (K, Button<D>, K) -> Bin) -> Prop = (x : K, b : Button<D>) -> IsTrue(binLeq(h(x, b, x), c(b, Push)))
function StepPays<K, D>(go : (K, D) -> Option<K>, c : (Button<D>, Button<D>) -> Bin, h : (K, Button<D>, K) -> Bin) -> Prop =
  (x : K, d : D, j : K, b : Button<D>, y : K, e : Id<Option<K>>[go(x, d), Some(j)]) -> IsTrue(binLeq(h(x, b, y), add(c(b, Arrow(d)), h(j, Arrow(d), y))))
```

No button lowers "what it still takes" by more than its own price. Then any buttons that type a word cost at least the word's price in the new prices c'(x, y) = h(x, Push, y). This is `typedLow`, an induction on the buttons, and it covers detours, zigzags and arms that wander off at the end.

Now the layers. `typedLow` says that the new price of what an arm types is at most the old price of what steers it. For my own buttons the price *is* the length. So by induction on the robots (`throughLow`), the price of what the last arm types is at most the number of my presses.

```fable
data Prices<D>(go : (Button<D>, D) -> Option<Button<D>>, n : Nat) {
  MkPrices(c : (Button<D>, Button<D>) -> Bin,
    erased low : (mine : List<Button<D>>, out : List<Button<D>>, r : Relay<D>(go)[n, mine, out]) -> IsTrue(natLeq(weigh<Button<D>>(c, Push, out), lengthNat(mine))),
    erased real : (out : List<Button<D>>, m : Nat, e : Id<Nat>[weigh<Button<D>>(c, Push, out), m]) -> Carried<D>(go, n, out, m))
}
```

`low` alone would accept a table of zeros. `real` is the other half: some presses cost exactly that.

## 5. Some sequence costs that

For each two keys the search also hands over a route, a list of arrows. The test walks it (`led`: it ends on y, and it never leaves the keys) and adds up its price, which has to be h(x, Push, y). A word is typed by its routes, one after the other. Two lemmas put them together:

- `routeTypes`: a route and a `Push` type y, and the rest goes on from y.
- `routeCosts`: a route ends with `Push`, so what follows is priced as if from the start. This is the key idea of section 3, as a theorem.

`typedReal` is the induction on the word, and `throughReal` the one on the robots. The sequence itself exists in the proof only. For 25 robots it would have about 8 · 10¹⁰ buttons.

## 6. The test

```fable
function fitted<K, D>(pad : Pad<K, D>, c : (Button<D>, Button<D>) -> Bin, h : (K, Button<D>, K) -> Bin, way : (K, K) -> List<D>) -> Option<Fitted<K, D>(pad.go, c)> = switch pad {
```

`fitted` runs three tests over all keys, arrows and buttons: `pushOk`, `stepsOk` and `waysOk`. For the door that is at most 11 · 4 · 11 · 5 = 2,420 comparisons, for a directional keypad 500. It doesn't depend on the codes at all.

The tests run over lists of keys, and the theorems say "for every key". `Pad` therefore asks for a proof that each key is listed. For a finite type the checker can compute it:

```fable
erased function isListed(k : Key) -> IsTrue(listed<Key>(sameKey, k, allKeys)) = switch k {
  Act => trivial;
  Dig(d) => switch d { D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 => trivial; };
}
```

The search (`search`) is relaxation: start with "no way known", try every arrow at every entry, and repeat until a round changes nothing. The graph has 55 states per target at the door, so Dijkstra's heap would only be more code. Nothing about the search is trusted. We broke it in three ways (an entry never improved, a free `Push`, routes in the wrong order), and each time the program printed

```
refused: a table of prices failed its test
```

## 7. What the checker said

**One recursion on two sides again.** "With a price of 1 per button, the price is the length" looks like `Refl` in both cases:

```
budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to compare; raise --force-depth or reduce the index
```

`weigh` and `lengthNat` are two recursive functions of one unknown list, and the checker doesn't finish comparing them ([Day 2](../day02/README.md)). Two statements that together say the same do check, and are all we need. One is the bound. The other takes the number as a variable:

```fable
erased function oneLength<B>(last : B, w : List<B>, m : Nat) -> (e : Id<Nat>[weigh<B>(one<B>, last, w), m]) -> Id<Nat>[lengthNat(w), m] = switch w {
```

`routeTypes` first ended in `before(y, typed(go, y, rest))` and hit the same error, with one function at two keys x and y. It now takes the result as a variable too: *if* the rest types `out` from y, the route and the rest type `Cons(y, out)`.

**Broken on purpose.** With another test in the place of `pushOk`, of `stepsOk` or of `waysOk`, `lib/relay.fab` is refused where the proof uses it, for example

```
type error: cannot unify Id<Bool>[allWith<K>(pushOk<K, D>(c, h, buttons<D>(dirs)), keys), true] with Id<Bool>[allWith<K>(stepsOk<K, D>(go, c, h, buttons<D>(dirs), dirs, keys), keys), true]
```

Prices for no robot, passed on as prices for `robots`, are `cannot unify Prices<Dir>(arrowStep, Z) with Prices<Dir>(arrowStep, robots)`.

**Mistakes that the proofs can't see** are those in the specification. Without the compile-time examples, a door drawn upside down prints 151952 for our input, a gap that counts as a key 139138, and codes without their final `A` 126046. Each is proven, for the wrong puzzle. The examples refuse all three:
the puzzle's own rows for `029A` go through the specification, robot by robot, and end as a proof that 68 presses are enough:

```fable
erased function enough029() -> Presses(twoRobots, code029)(intToNat(68)) = MkEnters(mine029, door029, Relayed(Relayed(Mine, firstRobot), secondRobot), doorRobot, Refl)
```

One code is not enough for a drawing. The arm that types `029A` never touches 1, 4 or 7, and with only that example a door with 1 and 7 exchanged checked, and printed 164364. So the sequences that the puzzle shows for the other four codes
are examples too (`shown980`, `shown179`, `shown456`, `shown379`): pressed through both robots, they have to type the code.

`enough029` also holds `twoRobots`: with three, the derivation is one `Relayed` short.

## 8. What is *not* proven

- **The specification**: the two drawings, `typed`, `Relay`, `Totals`. The examples of section 4 of the file pin them.
- **That the search finds a table that passes.** If it didn't, the program would refuse. It never did in 360 random runs of [`reference/sweep.py`](reference/sweep.py) (0 to 40 robots, 160 of them after part 2 was added, half of those through its bundles).
- **That the search ends.** Its loop runs until nothing changes. Prices only go down, so it does, but the checker wasn't asked.
- **The reading, up to printing.** Every line is printed back and compared; that `written` prints a code the puzzle's way is trusted.
- **The second argument**, and the 200 robots it is capped at, which is about time.
- **Very long codes.** 2,000 digits are fine, 4,000 overflow node's stack: an error, not a wrong answer.
- The compiler and node.

The cost of each robot and the choice of routes are not on this list, and neither is the fact that arms are at `A` after each press.

## 9. Running it

```
fable run 2024/day21/part1.fab 2024/day21/example        # 126384
scripts/run.sh 2024 21 1                                 # both bundles on the input, about 0.1 s each
fable run 2024/day21/part1.fab 2024/day21/example 25     # 25 robots
python3 2024/day21/reference/sweep.py
```

In the JavaScript the proofs are gone: `fitted` is three tests, `sumBack` a `while (true)`. [`results.md`](results.md) has every case.

**To try.** Swap `v` and `^` in `arrowKeys` and see which example refuses. Let `search` try only the arrows `Up` and `Left`. Or give the arrows prices of their own, say 2 for `<`: which function changes, and which lemma no longer holds as it is stated?

# Part 2: 25 robots. The same proof, for sequences that nobody can write down

**Puzzle.** The same door and the same codes, but **25** robots at directional keypads in place of two. The puzzle gives no example answer. Our references give 154,115,708,116,294 for the example and **195969155897936** for our input.

**Plan.** Change the number. Then look at what the answer still means, and at what part 1's checks no longer cover.

## 10. What changed: one number

| piece | how it depends on the number of robots |
|---|---|
| the specification, `Presses(robots, code)`, `Totals(robots)` | a parameter; `Relay` has it as its index |
| the prices, `Prices<Dir>(arrowStep, robots)` | a parameter: prices for two robots have another type |
| the proof, `throughLow` and `throughReal` | by induction, for every number |
| the program | a loop with one table per robot |
| `main` | the literal |

So part 1's `main` became `runDay(robots)`, and part 2 is this:

```fable
const manyRobots : Nat = intToNat(25);
effect function main() -{IO}-> Unit = runDay(manyRobots)!
```

This worked because part 1 left the shortcuts out of its *specification*. "Two robots" could have been written as two calls of `typed`, which would have been just as right, and part 2 would have needed a new specification and an induction that wasn't there.

## 11. What the number means now

For `029A` you have to press 82,050,061,710 buttons. The type of the answer says what it said before: there is a list of that many buttons that types the code, and no shorter list does. For two robots we could show such a list, and the puzzle does. For 25 it exists
only inside a proof: `throughReal` puts it together one robot at a time, and the whole field is erased. It is the row of 2 · 10¹⁴ stones of [Day 11](../day11/README.md) again.

| robots | 2 | 25 | 200 |
|---|---|---|---|
| tables of 25 prices | 2 | 25 | 200 |
| presses for `029A` | 68 | 8.2 · 10¹⁰ | a number of 81 digits |
| both bundles, on the example | 0.07 s | 0.15 s | 1.5 s |

`Int` is exact, so nothing has to change for the large numbers. Our input's sum still fits a double. `cases/beyond-doubles`, the single code `999999A`, doesn't: its sum is 35543000203964253, and in doubles it ends in 2.

## 12. What the checks no longer cover

**Brute force is out.** [`reference/brute.py`](reference/brute.py) searches whole machines, and each robot multiplies the states by 5. Six robots take it about 2 s per code, 25 are out of reach. So [`reference/part2.py`](reference/part2.py) uses another technique than part 1's: it takes no
minimum at all. One fixed route per pair of keys (left first; otherwise up or down first; the other way round if the gap is there) and a count of neighbouring pairs in place of the sequence. The two agree with brute force for up to six robots, and with each other at 25.

That fixed route is a rule that many solutions use. It gives the right number everywhere we tried, and we have no proof of it. The certificate doesn't need one: it asks whether *this* table is right, not why the route is the cheapest.

**The wrong rules are further off now.** What part 1's shortcuts give with 25 robots:

| rule | example | our input |
|---|---|---|
| always sideways first, unless the gap is there | 175396398527088 | 226510239688356 |
| always up or down first, unless the gap is there | 285452132390496 | 366295517965080 |
| the cheaper one | 154115708116294 | 195969155897936 |

The first one gave part 1's example answer. Here it is 14% too high on the same file, and the puzzle prints no number to compare with.

## 13. Try breaking it

Part 2 adds one literal, and no type or example checks it. The trap is to count keypads instead of robots: there are 26 directional keypads, and yours is one of them. `intToNat(26)` checks, and prints 383382168568300 for the example, which is proven, for 26 robots. In part 1 the rows for `029A` held the 2.
A row for 25 robots would be 82 billion characters long.

The same holds for the way the number gets to the program: a `robotsOf` that ignores its new parameter and always falls back to two robots compiles, and part 2 then prints 126384. What catches both is the reference: the sweep gives part 2 no number
in some runs, and [`results.md`](results.md) has the example without one.

Everything else is part 1's, and so is what refuses it. `fable check 2024/day21/part2.fab` takes as long as part 1's, about 20 s: it checks part 1 again.

## 14. Running it

```
fable run 2024/day21/part2.fab 2024/day21/example        # 154115708116294
fable run 2024/day21/part2.fab 2024/day21/example 2      # 126384, part 1's answer
scripts/run.sh 2024 21 2                                 # both bundles on the input
python3 2024/day21/reference/part2.py 2024/day21/input 25 --rules
```

## What is *not* proven (part 2)

Part 1's list, and the literal 25. For any number of robots that is given, the same theorem holds.
