# 2025 Day 8: Playground. Circuits as an equivalence closure, and labels proven to be exactly them

**Puzzle.** Junction boxes hang at points in space. Connect the 1000 pairs of boxes that are closest together; boxes joined by a chain of connections form a circuit. What is the
product of the sizes of the three largest circuits? In the example, twenty boxes and ten connections leave circuits of 5, 4, 2, 2 and seven of 1: the answer is **40**.

Our input is 1,000 boxes with coordinates from 5 to 99,989, all different, and no two pairs at the same distance. That makes 499,500 pairs. The Python reference
([`reference/part1.py`](reference/part1.py)) sorts them, connects the first 1000 with union-find, and multiplies: **135169** (687 of the 1000 connections merge two circuits,
313 circuits are left, the largest have 79, 59 and 29 boxes).

**Plan.**

1. A circuit is the *equivalence closure* of "connected": an inductive relation `Linked` with four rules (the same box, a connection, either way round, one chain after another).
   It is the specification and never runs.
2. "The 1000 closest pairs" is a threshold t with exactly 1000 pairs closer than t, as a `HowMany` ([2025 Day 4](../day04/README.md)). A size is a `HowMany` too.
3. The program finds the pairs with a bounded heap, the circuits with union-find, and a spanning tree of each circuit with breadth-first search. It hands over a hint per box: a
   label for its circuit, its depth in the tree, its parent.
4. Three tests read the hints, and two theorems about `Linked` turn them into "the boxes with a label are exactly one circuit". Counting lemmas turn a count of labels and a
   count of pairs into `HowMany`s.

Today's ideas:

- **An equivalence closure as the specification**, `Linked<A>(edge)[a, b]` ([`lib/linked.fab`](../../lib/linked.fab)), and the two halves of "exactly", as on
  [Day 7](../day07/README.md): what every edge keeps, every chain keeps (*nothing missing*); marks that each have a parent of lower rank are all linked to the root (*nothing made up*).
  The second is where union-find's answer gets its certificate: union-find doesn't keep the paths, so the program builds a spanning tree for the hint.
- **Counting positions and pairs of positions** ([`lib/pairs.fab`](../../lib/pairs.fab)): `tally` and `countPairs` are proven to be `HowMany`s by construction, from Day 7 part 2's
  singleton, one-to-one image and disjoint union.
- **A threshold instead of a sort.** "The K closest" is a set no one has to sort: the pairs below t, with a proof that there are exactly K. That they *are* the closest is a theorem
  over the order of `Int`, which needs one law as a hypothesis (`closest`).

Hitchhiker sections: §9 (`prop`), §6 (indexed families), §23 (erasure), §24 (totality). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The boxes

```fable
data Point { MkPoint(x : Int, y : Int, z : Int) }
function render(p : Point) -> String = switch p { MkPoint(x, y, z) => strcat(showInt(x), strcat(",", strcat(showInt(y), strcat(",", showInt(z))))); }
```

Reading is certified by printing back ([2026 Day 11](../../2026/day11/README.md)): `guess` splits a line at the commas and reads three numbers with `parseIntStr`, and
`readBack` keeps the result only if `render` gives the line again. `04,5,6`, `4, 5,6`, `1,2` and `1,2,3,4` are refused with no code of their own (`cases/`). A box is a *position* in
the list, a `Nat`, so two boxes at the same place are still two boxes (`cases/same-place`).

## 2. The specification

**Distance.** The square of the straight-line distance orders pairs the same way and stays an integer:

```fable
function dist(p : Point, q : Point) -> Int = switch p {
  MkPoint(a, b, c) => switch q { MkPoint(d, e, f) => (a - d) * (a - d) + (b - e) * (b - e) + (c - f) * (c - f); };
}
function nearer(t : Int) -> (Point, Point) -> Bool = (p : Point, q : Point) => dist(p, q) < t
```

**The connected pairs.** A pair is two positions i < j that both hold a box ([`lib/pairs.fab`](../../lib/pairs.fab)'s `pairAt`). Given a threshold t, a pair is *wired* if its
boxes are closer than t:

```fable
function Wired(pts : List<Point>, t : Int) -> (Pair<Nat, Nat>) -> Prop = pairsOf<Point>(nearer(t), pts)
function wire(pts : List<Point>, t : Int) -> (Nat, Nat) -> Prop = (a : Nat, b : Nat) => Wired(pts, t)(MkPair(a, b))
```

The answer will say that exactly K pairs are wired. Why is that "the K closest"? Every wired pair is closer than t, every other pair is at t or farther, so every wired pair is
closer than every pair left out. That argument uses transitivity of `<` on `Int`, which the release can't prove, so `closest` takes it as lib/intorder.fab's `IntOrder` hypothesis
([2026 Day 11 part 2](../../2026/day11/README.md)) and proves the rest:

```fable
erased function closest(o : IntOrder, pts : List<Point>, t : Int, i : Nat, j : Nat, p1 : Point, p2 : Point, i2 : Nat, j2 : Nat, q1 : Point, q2 : Point,
    …
    w : Wired(pts, t)(MkPair(i, j)), lt : IsTrue(natLt(i2, j2)), out : (h : Wired(pts, t)(MkPair(i2, j2))) -> Absurd) -> IsTrue(dist(p1, p2) < dist(q1, q2)) =
```

The puzzle's "the K closest" is only one set when the K-th and (K+1)-th closest pairs are not equally far apart. If they tie, no threshold has exactly K pairs below it, and
the program refuses (`cases/tie-at-k`, and the input repeated, where every box has two copies at distance 0).

The puzzle's fourth connection joins two boxes that are already in one circuit: "nothing happens!". It still counts toward the ten. Counting *pairs* (not merges) says that, and
a pin checks it on the example (section 7).

**Circuits.** "When two junction boxes are connected …, electricity can pass between those two junction boxes", and boxes in a chain "become part of the same circuit". That is
the equivalence closure of the wired pairs:

```fable
prop Linked<A>(edge : (A, A) -> Prop)[a : A, b : A] {
    Same<a : A>() -> Linked<A>(edge)[a, a]
  | Edge<a : A, b : A>(e : edge(a, b)) -> Linked<A>(edge)[a, b]
  | Back<a : A, b : A>(l : Linked<A>(edge)[a, b]) -> Linked<A>(edge)[b, a]
  | Then<a : A, b : A, c : A>(l : Linked<A>(edge)[a, b], m : Linked<A>(edge)[b, c]) -> Linked<A>(edge)[a, c]
}
```

```fable
function Circuit(pts : List<Point>, t : Int, j : Nat) -> (Nat) -> Prop = (v : Nat) => Linked<Nat>(wire(pts, t))[j, v]
```

`Linked` is generic: any type, any relation. Its derivations are never built at run time; they exist only in proofs, as on Day 7.

## 3. The answer

```fable
data Answer(pts : List<Point>, k : Nat) {
  MkAnswer(t : Int, a : Nat, b : Nat, c : Nat, sa : Int, sb : Int, sc : Int,
    erased wired : HowMany<Pair<Nat, Nat>>(Wired(pts, t), natToInt(k)),
    erased boxes : IsTrue(both(boxAt(pts, a), both(boxAt(pts, b), boxAt(pts, c)))),
    erased sizeA : HowMany<Nat>(Circuit(pts, t, a), sa),
    erased apartAB : (l : Linked<Nat>(wire(pts, t))[a, b]) -> Absurd,
    erased order : IsTrue(both(sb <= sa, sc <= sb)),
    erased others : (j : Nat, isb : IsTrue(boxAt(pts, j)), na : (l : Linked<Nat>(wire(pts, t))[a, j]) -> Absurd, nb : (l : Linked<Nat>(wire(pts, t))[b, j]) -> Absurd,
      nc : (l : Linked<Nat>(wire(pts, t))[c, j]) -> Absurd, m : Int, size : HowMany<Nat>(Circuit(pts, t, j), m)) -> IsTrue(m <= sc))
}
```

(`sizeB`, `sizeC`, `apartAC` and `apartBC` are the same with b and c.) Read it as the puzzle's sentence: a threshold that wires exactly K pairs; three boxes in three different
circuits; their sizes in order; and **every other circuit is no larger than the third**. `others` speaks of *every* box j outside the three circuits and *every* m that is the size of
j's circuit, so it says nothing about how the program found the sizes. Ties are allowed, as in the example ("5, 4, and one of the circuits of size 2").

K is in the type: an `Answer(pts, 10)` can't be passed off as one for 1000. It is the program's second argument (default 1000), read with lib/int.fab's `parseUnsigned`: `10x` is
refused, where `parseIntStr` would have read 10.

```fable
function product3(a : Int, b : Int, c : Int) -> Int = a * b * c
const fortyFromSizes : Id<Int>[product3(5, 4, 2), 40] = Refl;
```

The product is checked by nothing but this pin: with 5, 4 and 2, `a + b * c` gives 13, `a * a * c` 50, `a * b + c` 22.

## 4. The algorithm

**The K closest pairs.** There are n(n − 1)/2 = 499,500 pairs. The obvious way, the reference's, is to sort them all: O(P log P) for P pairs. In FableScript, building the
499,500 candidates in an `Array` and sorting them with `arraySortBy` takes 2.29 s in node. We need only the K smallest, so keep a **bounded max-heap** of K candidates: each pair is
compared with the largest kept, and replaces it if smaller. O(P log K), and most pairs are rejected by one comparison with the top. 0.12 s:

```fable
const heap = heapNewBy((u : Cand, v : Cand) => candD(v) - candD(u))!;
```

`heapNewBy` keeps the smallest on top by its comparator, so the comparator is reversed. The threshold is one more than the largest distance kept.

**The circuits** come from **union-find** with path halving (`find`), one union per kept pair: almost O(K). The answer needs only their sizes, but the certificate needs more.
Union-find says that a box and its root are in one circuit without keeping the pairs that join them. So the program also keeps the kept pairs as neighbour lists, and runs a
**breadth-first search** from every root: each box gets a parent, one wired pair closer to the root, and a depth. O(n + K).

**The three largest**: one pass over the roots, keeping the top three. A bug there (say `<` for `>` in the third place) gives 40 on the example, where the third and fourth tie,
and is refused on the input.

Without the certificate, the program takes 0.18 s on our input in node, start-up and reading included; the certificate brings it to about 0.3 s (section 5).

## 5. The certificate

The hints go onto the boxes with `labelRow` ([`lib/grid.fab`](../../lib/grid.fab)): box i gets hint i, and a box without a hint is refused.

```fable
data Hint { MkHint(label : Bin, rank : Nat, parent : Option<Nat>) }
```

The label is the position of the circuit's root, in binary (`Bin`, [2026 Day 8 part 2](../../2026/day08/README.md)): comparing labels is O(bits), where comparing `Nat`s would be
O(value), and the tests compare labels half a million times. The rank is the depth in the tree.

**Test 0, the K pairs:** `natEq(countPairsAcc<Point>(nearer(t), pts, Z), k)`, a loop over all pairs.

**Test 1, nothing missing:** the two boxes of a wired pair have the same label.

```fable
function sameIfNear(t : Int) -> (JBox, JBox) -> Bool = (u : JBox, v : JBox) => implies(nearer(t)(pointOf(u), pointOf(v)), sameLabel(u, v))
```

run on every pair by `allPairs` ([`lib/pairs.fab`](../../lib/pairs.fab)), two loops.

**Test 2, nothing made up:** each box is its label's root (the label is its own position), or its parent has the same label, a lower rank, and is wired to it.

```fable
function joined(t : Int, pts : List<Point>, p : Nat, i : Nat) -> Bool =
  pairAt<Point>(nearer(t), pts, MkPair(p, i)) ? true : pairAt<Point>(nearer(t), pts, MkPair(i, p))
```

```fable
Some(h) => switch h { MkHint(lp, rp, pp) => binEq(lp, l) ? (natLt(rp, r) ? joined(t, pts, p, i) : false) : false; };
```

```fable
Some(h) => switch h { MkHint(l, r, par) => switch par { None => binEq(l, natBin(i)); Some(p) => parentOk(t, pts, i, l, r, p, nth<JBox>(boxes, p)); }; };
```

The root test compares the label with the position *in binary*, `natBin(i)` (new in [`lib/bin.fab`](../../lib/bin.fab), a loop of `inc`s, proven with `natBinSound`). Our first
version wrote `natEq(toNat(l), i)`: correct, but `toNat` of a wrong 64-bit label is a `Nat` with 2⁶⁴ constructors, so a bad hint would hang instead of being refused.

**Test 3, the three largest:** the three labels differ, the sizes are in order, and a box whose label is none of the three has a class no larger than the third.

```fable
function sizeOf(boxes : List<JBox>, l : Bin) -> Int = natToIntAcc(tallyAcc<JBox>(labelIs(l), boxes, Z), 0)
```

The cost: tests 0 and 1 are O(n²) pair visits, like the program's own search, but without the heap; test 2 is O(n) per box for `nth`, O(n²) in all; test 3 counts a class per box
outside the three, O(n²). The certificate is not cheaper than solving, but it is not more expensive either: on our input 0.13 s against the program's 0.18 s (measured by
replacing `certify` with a constant). An O(n + K) certificate would need the K wired pairs as a hint, and then "no other pair is closer than t" is again O(n²): a pair that is
*not* there has to be looked at to know that.

## 6. The proofs

### Counting positions and pairs

`sizeOf` counts labels with `tally` (as a loop, `tallyAcc`), and test 0 counts pairs with `countPairs` (as a loop, `countPairsAcc`). Both are proven to be `HowMany`s, for any test
and any list, in [`lib/pairs.fab`](../../lib/pairs.fab):

```fable
erased function tallyIs<A>(f : (A) -> Bool, xs : List<A>) -> HowMany<Nat>(passing<A>(f, xs), natToInt(tally<A>(f, xs))) = switch xs {
erased function countPairsIs<A>(f : (A, A) -> Bool, xs : List<A>) -> HowMany<Pair<Nat, Nat>>(pairsOf<A>(f, xs), natToInt(countPairs<A>(f, xs))) = switch xs {
```

Both by induction on the list, with the three ways of counting from [2025 Day 7 part 2](../day07/README.md):

- the positions of `Cons(x, rest)` that pass are position 0 if x passes (`firstHowMany`: `singleHowMany` or `noneHowMany`), and k + 1 for each position k of `rest` that passes
  (`mapHowMany` with `(k : Nat) => S(k)`, one-to-one by `predEq`); the two sets are disjoint (`apartFirst`), so `addHowMany` adds them;
- the pairs of `Cons(x, rest)` are (0, k + 1) for each position k of `rest` that passes `f(x, ·)` (`headOf`, `tallyIs` again) and (i + 1, j + 1) for each pair of `rest`
  (`onward`). Two one-to-one images, disjoint because one starts at 0 and the other doesn't.

`countPairs` is plain recursion, not a loop: the induction peels the list from the front, and the loop counts from the front too, so `countPairsAccIs` (the loop with any
accumulator is `countPairs` plus the accumulator) closes the gap with `plusSwap` and `plusAssoc`.

### Nothing missing

```fable
erased function keepTo<A>(edge : (A, A) -> Prop, M : (A) -> Prop,
    fwd : (a : A, b : A, e : edge(a, b), m : M(a)) -> M(b), bwd : (a : A, b : A, e : edge(a, b), m : M(b)) -> M(a),
    a : A, b : A, l : Linked<A>(edge)[a, b]) -> (m : M(a)) -> M(b) = switch l {
```

If every edge keeps a property M in both directions, every chain keeps it. The induction needs `keepFrom` (the other direction) at the same time, since `Back` turns one into the
other: the two are mutually recursive. For the day, M is "has label l" (`Marked`), and test 1 gives `fwd` and `bwd` (`overAt`, `backAt`): the boxes of a wired pair have one label,
and labels are compared with `binEq`, which is an equivalence. Day 8 part 2 of 2026 had proven `binEq` *sound* (`binSound`: equal by `binEq` means equal values); transitivity also
needs *complete* (equal values means `binEq`), which `binComplete` adds to [`lib/bin.fab`](../../lib/bin.fab) with `binEqSym` and `binEqTrans`. So the circuit of a box with label l
has only boxes with label l (`staysMarked`).

### Nothing made up

Test 1 alone allows one label on two circuits: labels that are equal across a gap are closed under every wired pair. The parents rule that out, if their ranks go down:

```fable
prop Parent<A>(edge : (A, A) -> Prop, M : (A) -> Prop, rank : (A) -> Nat, x : A) {
  MkParent(p : A, m : M(p), l : Linked<A>(edge)[x, p], less : IsTrue(natLt(rank(p), rank(x))))
}
```

```fable
erased function linkedRoot<A>(edge : (A, A) -> Prop, M : (A) -> Prop, rank : (A) -> Nat, r : A,
    why : (x : A, m : M(x)) -> Or(Linked<A>(edge)[x, r], Parent<A>(edge, M, rank, x)),
    x : A, m : M(x)) -> Linked<A>(edge)[x, r] =
```

If every marked x is linked to a root r, or has a marked parent of lower rank linked to it, every marked x is linked to r. An induction on a bound of the rank (`rootBelow`), like
Day 7's `reachAll`. Without the rank it is false: two boxes of a far-away circuit that claim the root's label and name each other as parent pass test 1 and test 2 without ranks,
and the labels would merge two circuits. The pin `smallMerged` (section 7) is that case.

`whyAt` proves the hypothesis from test 2, splitting on the hint at x: a root (`rootLink`: the label is the position, and `binEq` with the root's label makes it the same `Nat`, so
`Same` after a transport), or a parent (`parentAt`, with `joinedBy` choosing `Edge` or `Back(Edge)` by which way round the pair is wired). Then `linkedIn` puts two marked boxes in one
circuit through the root, and `sameHowMany` turns the count of a label into the size of a circuit:

```fable
erased function circuitSize(pts : List<Point>, hs : List<Hint>, boxes : List<JBox>, eb : Id<List<JBox>>[boxesOf(pts, hs), boxes], t : Int, l : Bin,
    test1 : IsTrue(allPairs<JBox>(sameIfNear(t), boxes)), test2 : IsTrue(allIx<JBox>(forestOk(t, pts, boxes), Z, boxes)), a : Nat, ma : Marked(boxes, l)(a))
    -> HowMany<Nat>(Circuit(pts, t, a), sizeOf(boxes, l)) =
```

### The three, and every other circuit

Three different labels give three different circuits (`apartOf`: a chain from a to b would carry a's label to b, and a box has one label). For `others`: a box j outside the three
circuits can't have one of the three labels (else `joinedMarks` links it to a, b or c), so test 3 bounds the count of its label, `circuitSize` says that count is the size of j's
circuit, and `oneHowMany` says any other size m of that circuit is the same number (`otherAt`).

### Writing the proofs in the release

- **Lemmas over the element, not the position.** Most lemmas take `o : Option<JBox>` and split it, and the caller passes `nth<JBox>(boxes, x)`. A lemma's hypotheses then all
  mention `o`, and need no equation. Where the result also mentions `nth(boxes, x)` in another form (`rankAt(boxes)(x)` in `Parent`), `whyAt` and `parentAt` take
  `e : Id<Option<JBox>>[nth<JBox>(boxes, x), o]` as well, with `Refl` at the call ([2026 Day 8 part 2](../../2026/day08/README.md)'s trick), and transport along it.
- **A test's position**: lib/grid.fab's `allIxAt` gives the test at a position only for an element you already have (`Id<Option<A>>[nth<A>(xs, k), Some(x)]`); the new
  `allIxSome` gives it as `atSome(g, k, nth<A>(xs, k))`, so the lemma above can split the element itself.
- **Compute a value once and carry its equation.** `labelRow(pts, hs)` is used by three tests; written three times, it is built three times at run time. `certify` builds it
  once and passes it on with `erased eb : Id<List<JBox>>[boxesOf(pts, hs), boxes]`; only `itemAt` uses the equation. The same for the three labels and the three sizes
  (`threeOf`, `sizedOf`): each is read once and travels with an erased `Refl`.
- **Generic code with `whenTrue`.** `whenTrue<A>` works for any `A`, so a refusal can say which test failed: `Checked(pts, k)` is `Certified(answer)` or `Refused(why)`.
- **Names.** `box` is a reserved builtin name (``type error: `box` is a reserved builtin name and cannot be redefined``), and so is `Box`, less visibly: `const Box : Type = …;`
  is refused with the same message only while nothing uses it. With a use, the only error is ``scope error: ambiguous name `Box` — qualify it; candidates: Box, part1.Box (…)``,
  which reads as if a second `Box` were in scope. The type is `JBox`.
- The release's known traps (a function hypothesis applied in a `prop` constructor's argument, a
  `switch` on a proof refining only the goal) were avoided by writing the inductions in lib/linked.fab with the hypotheses applied under lambdas, as in lib/reach.fab.

## 7. Pinning the specification

```fable
const firstLine : Id<String>[render(MkPoint(162, 817, 812)), "162,817,812"] = Refl;
const firstPair : Id<Int>[dist(MkPoint(162, 817, 812), MkPoint(425, 690, 689)), 100427] = Refl;
const exampleTen : Id<Nat>[countPairs<Point>(nearer(124565), examplePts), intToNat(10)] = Refl;
```

The first pair of the example is 263² + 127² + 123² apart. The tenth closest pair is 124564 apart and the eleventh 135411, so a threshold just above the tenth wires ten pairs,
and `nothingHappens` pins that boxes 7 and 19 ("431,825,988 and 425,690,689 … nothing happens!") are one of them, while the eleventh pair is not.

**The tests on a small instance**, six boxes on a line, three pairs wired below t = 10, circuits {0, 1, 2}, {3, 4} and {5}:

```fable
const smallPasses : IsTrue(both(smallTests(smallHints), both(differ(natBin(Z), natBin(intToNat(3)), natBin(intToNat(5))),
const smallMerged : IsTrue(not(smallTests(hintsOf(MkHint(natBin(Z), S(Z), Some(intToNat(4))), MkHint(natBin(Z), S(Z), Some(intToNat(3))))))) = trivial;
```

The program's hints pass all four tests (box 2 hangs from box 1, rank 2). `smallMerged` is the made-up merge from section 6: boxes 3 and 4 claim box 0's label and name each other as
parent. Test 1 passes; test 2 refuses, because neither parent has a lower rank. `smallSplit` (box 4 keeps its own label) is refused by test 1, and `smallNotLargest` (a third label
no box has, leaving out the circuit of 2) by test 3. The pins of the tests cost 0.6 s of `fable check` (12.5 s in all). A pin of `certify` itself, the whole answer for the small
instance, cost 6.5 s more, and we left it out: the checker evaluates the erased proofs inside it.

## 8. Try breaking it

Each variant was checked with `fable check`; none compiled.

| Change | Caught by | Message |
|---|---|---|
| test 1 skipped (`whenTrue(true, (test1) => …)`) | the checker (`certifyWith`) | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allPairs<JBox>(sameIfNear(t), boxes))` |
| test 3 skipped | the checker (`sizedOf`) | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allWith<JBox>(smallOther(boxes, la, lb, lc, sc), boxes))` |
| a parent needs no lower rank | the pin `smallMerged`; without the pin, the proof (`parentAt`) | `cannot unify Truth with IsTrue(not(smallTests(hintsOf(…)))) (that is, Absurd, …)`; then `cannot unify IsTrue(parentOk(t, pts, x, lx, r, p, Some<JBox>(…))) with IsTrue(both(binEq(lp, lx), both(natLt(rp, r), joined(t, pts, p, x))))` |
| a root needs no test (`None => true`) | the proof (`whyAt`) | `cannot unify IsTrue(atSome<JBox>(forestOk(t, pts, boxes), x, Some<JBox>(…MkHint(lx, r, None<Nat>)…))) with IsTrue(binEq(lx, natBin(x)))` |
| a parent wired only one way round | the proof (`parentAt`) | `cannot unify IsTrue(joined(t, pts, p, x)) with IsTrue(pairAt<Point>(nearer(t), pts, MkPair<Nat, Nat>(p, x)) ? true : pairAt<Point>(nearer(t), pts, MkPair<Nat, Nat>(x, p)))` |
| test 0 with `natLeq` for `natEq` | the checker (`certifyWith`, at `wiredCount`) | `cannot unify IsTrue(natLeq(countPairsAcc<Point>(nearer(t), pts, Z), k)) with IsTrue(natEq(countPairsAcc<Point>(nearer(t), pts, Z), k))` |
| the order of the sizes half tested (`sb <= sa` only) | the checker (`sizedOf`) | `cannot unify IsTrue(sb<=sa) with IsTrue(both(sb<=sa, sc<=sb))` |
| `differ` forgets b against c | the checker (`sizedOf`) | `cannot unify IsTrue(differ(la, lb, lc)) with IsTrue(binEq(la, lb) ? false : binEq(la, lc) ? false : binEq(lb, lc) ? false : true)` |
| `outside` forgets c | the proof (`otherAt`) | `cannot unify IsTrue(binEq(lj, la) ? false : binEq(lj, lb) ? false : binEq(lj, lc) ? false : true) with IsTrue(outside(la, lb, lc, lj))` |
| `sizeOf` counts from 1 | the proof (`sizeIs`) | `cannot unify Id<Int>[0+natToInt(tally<JBox>(labelIs(l), boxes)), natToIntAcc(tallyAcc<JBox>(labelIs(l), boxes, Z), 0)] with Id<Int>[natToInt(tally<JBox>(labelIs(l), boxes)), sizeOf(boxes, l)]` |
| distance in two dimensions | the pin `firstPair` | `… (that is, Id<Int>[85298, 100427], …)` |
| `a * b + c` for the product | the pin `fortyFromSizes` | `… (that is, Id<Int>[22, 40], …)` |
| `<=` for `<` in `nearer` | the theorem `closest` | `cannot unify IsTrue(pairOpt<Point>(nearer(t), Some<Point>(p1), Some<Point>(p2))) with IsTrue(dist(p1, p2)<t)` |

The last one changes the specification, and the tests and the certificate with it; only `closest` notices, because it is about `<`. With `<=` the threshold would be the largest
distance kept, not one more, and the answer the same: "closer than t" and "at most t" both say "the K closest".

A bug in the program is no type error, and becomes a refusal:

| Bug in `solve` | example, K = 10 | input |
|---|---|---|
| threshold without the `+ 1` | refused: not exactly K pairs are closer than the threshold | the same |
| union of the box instead of its root | refused: a wired pair has two labels | the same |
| a box's parent is its root, not its BFS parent | refused: a box has a label without a reason | the same |
| the third largest compared with `<` | 40 (the third and fourth tie) | refused: the three circuits are not the largest |
| the heap keeps the farthest pairs | refused: not exactly K pairs … | refused: fewer than three circuits |

## 9. Running it

```
fable run 2025/day08/part1.fab -- 2025/day08/example 10   # 40
fable run 2025/day08/part1.fab 2025/day08/input            # 135169
scripts/run.sh 2025 8                                       # both JavaScript builds, timed
python3 2025/day08/reference/sweep.py                       # 300 random instances
```

In node, start-up included:

| Boxes | answer | plain | `--opt` |
|---|---|---|---|
| ours, 1,000 | 135169 | 0.27 s | 0.27 s |
| ours × 3 (every box three times) | refused: a tie | 0.62 s | 0.66 s |
| ours × 10 | refused: a tie | 4.2 s | 4.1 s |
| 2,000 random | 2200 | 0.87 s | 0.93 s |
| 3,000 random | 891 | 1.2 s | 1.7 s |
| 5,000 random | 336 | 3.3 s | 4.2 s |

The random ones are distinct points in [0, 10⁵]³ (seed 8), checked against the reference. Every step is quadratic, as expected for all pairs: twice the boxes, four times the
time. The repeated input refuses, as it should: each box has a copy at distance 0, and the 1000th and 1001st closest pairs are both at 0. The reference takes 1.0 s on our input.
`fable run` takes 10.5 s on the example, almost all of it the check.

[`results.md`](results.md) has 22 cases three ways (six of them added with part 2): all agree, and every answer is the reference's. The sweep draws 3 to 40 boxes, half in a small cube (coordinates 0 to 4, where
equal distances and boxes in one place are common) and half spread out, and K among 0, 1, random, all pairs and one more. With 300 instances (seed 8): no difference; 96
answers, and refusals of every kind (60 ties, 47 with fewer than K pairs, 97 with fewer than three circuits), each a reason that holds for the reference too.

## What is *not* proven

- **The specification**: `dist`, `Wired`, `Linked`, `Circuit`, `Answer` (with `boxAt`) say what the puzzle says. They are short, and pinned on the example and a small instance.
- **That the wired pairs are the closest**: `closest` proves it from `IntOrder`, the order laws of `Int` as a hypothesis. They are tested on a grid at compile time
  (lib/intorder.fab), not proven.
- **`product3`** is pinned, not proven. Nor is it proven that every `Answer` gives the same product: two answers could name different circuits of equal size, and the sizes are then
  the same, but no lemma says so.
- **That the certificate accepts the program's honest output.** It is sound, not complete; the sweep and the cases show it accepts on every instance the reference answers.
- **That the printer is unambiguous**: no two points print as the same line.
- **Getting to the lines**: reading the file, and `textLines`; reading K with `parseUnsigned`.
- **The compiler** and node.

# Part 2

**Puzzle.** Keep connecting the closest pairs until every box is in one circuit. Multiply the X coordinates of the two boxes of the last connection. In the example it joins
216,146,977 and 117,168,530: **25272**.

The reference ([`reference/part2.py`](reference/part2.py)) is Kruskal's algorithm as the puzzle tells it: all pairs sorted, union-find, stop when one circuit is left. On our input
the last connection is the 7,224th closest pair, boxes 287 and 819, 259,248,961 apart (the neighbouring distances are 259,207,909 and 259,262,809): **302133440**. It
cross-checks itself with Prim's algorithm, which must name the same pair.

**What changes.** Part 1 asked about a fixed threshold, "the 1000 closest", and certified the circuits there. Part 2 asks for a threshold: the one at which the circuits
become one. Part 1's tests and theorems don't care which threshold they are run at, so part 2 runs them twice, once on each side of the answer. The new pieces are the
specification of "the last", a theorem that it has one answer, and the algorithm.

Today's ideas:

- **"The first time something holds" as two facts about a monotone property**: it holds at the answer and not just below it (`after`, `before`), plus `alone` for the order the
  puzzle doesn't give. A theorem shows that these fix the answer (`oneLast`), and each field is needed for that.
- **A minimum spanning tree's longest edge from a tree and a cut.** The tree proves "connected with the pairs up to d", the cut proves "not connected below d". Each is
  checked by one of part 1's tests, at a different threshold.
- **Prim's algorithm on a dense graph**: O(n²) with no sort and no heap.

## 10. The specification

```fable
function OneCircuit(pts : List<Point>, t : Int) -> Prop =
  (x : Nat, y : Nat, bx : IsTrue(boxAt(pts, x)), bz : IsTrue(boxAt(pts, y))) -> Linked<Nat>(wire(pts, t))[x, y]
```

"All in the same circuit", with the pairs closer than t connected (part 1's `wire`): every two boxes are linked. A Π type into a `prop`, so a proof of it is a function that
nobody runs.

"Continue connecting the closest unconnected pairs": when the pair at distance d is connected, the pairs closer than d already are. So "the first connection which causes all of
the junction boxes to form a single circuit" is a pair (i, j) at distance d with every box in one circuit at threshold d + 1 and not at threshold d:

```fable
data Last(pts : List<Point>) {
  MkLast(i : Nat, j : Nat, p : Point, q : Point,
    erased ei : Id<Option<Point>>[nth<Point>(pts, i), Some(p)],
    erased ej : Id<Option<Point>>[nth<Point>(pts, j), Some(q)],
    erased lt : IsTrue(natLt(i, j)),
    erased after : OneCircuit(pts, dist(p, q) + 1),
    erased before : (all : OneCircuit(pts, dist(p, q))) -> Absurd,
    erased alone : (i2 : Nat, j2 : Nat, w : pairsOf<Point>(sameDist(dist(p, q)), pts)(MkPair(i2, j2))) -> IsTrue(both(natEq(i2, i), natEq(j2, j))))
}
```

`alone` says that no other pair is at distance d. The puzzle doesn't say which of two equally distant pairs is connected first; if both cross between the last two circuits,
"the last connection" could be either. Our input has no such tie; `cases/tie-at-last` (three boxes 1 apart on a line) does, and is refused.

The answer is read from the two boxes the type holds, not from numbers the program hands over:

```fable
function xProduct(p : Point, q : Point) -> Int = xOf(p) * xOf(q)
const exampleProduct : Id<Int>[xProduct(MkPoint(216, 146, 977), MkPoint(117, 168, 530)), 25272] = Refl;
```

(the Y coordinates would give 24528).

### The specification has one answer

Is `Last` the puzzle's rule? A specification that more than one pair satisfies would let a certificate prove a wrong answer. So we prove that it doesn't:

```fable
erased function oneLast(o : IntOrder, pts : List<Point>, a : Last(pts), b : Last(pts)) -> Id<Int>[answerOf(pts, b), answerOf(pts, a)] = switch a {
```

Let the two pairs be d and d2 apart. If d < d2, every pair closer than d + 1 is closer than d2 (`upTo2`, from lib/intorder.fab's `gap` and `leqLess`). Then a's `after` carries over
to threshold d2 (`oneUp`), which b's `before` rules out. The case d2 < d is the same the other way round. Otherwise d = d2 (`tie`), b's pair is at distance d, and a's `alone`
makes it a's pair. Equal positions give equal boxes (`someInj`) and so equal products.

Carrying `after` to a higher threshold needs two new lemmas in `lib/`. A pair that passes one test passes a weaker one (`pairAtMono`, [`lib/pairs.fab`](../../lib/pairs.fab)), and
a chain of one relation's edges is a chain of another's if every edge is (`linkedMap`, [`lib/linked.fab`](../../lib/linked.fab)):

```fable
erased function linkedMap<A>(edge : (A, A) -> Prop, edge2 : (A, A) -> Prop, f : (a : A, b : A, e : edge(a, b)) -> edge2(a, b),
    a : A, b : A, l : Linked<A>(edge)[a, b]) -> Linked<A>(edge2)[a, b] =
```

It is `keepTo` with "linked to a by edge2" as the property: no new induction. Part 1's `closest` needed the order of `Int` as a hypothesis (`IntOrder`) for the same reason: the
release has no laws of `<`.

Each field is needed. With `before` deleted, the proof no longer has the case d < d2, and the specification is wrong: 161 of the example's 190 pairs are farther than the last
connection at a distance no other pair has, and each would satisfy `after` and `alone`. The farthest, boxes 10 and 11, would give 216 · 819 = 176904. With `alone` deleted, both
pairs of `cases/tie-at-last` would satisfy the rest. Without `after`, the closest pair (boxes 0 and 19) would.

## 11. The algorithm: Prim on a dense graph

The last connection Kruskal makes is the longest edge of the minimum spanning tree, if no two distances are equal: Kruskal only connects pairs whose boxes are in different
circuits, and those pairs form a minimum spanning tree. Kruskal needs the pairs sorted, O(P log P) for P = n(n − 1)/2 pairs (2.29 s in FableScript for our 499,500 pairs, part 1's
measurement). **Prim's algorithm** grows the tree from one box instead, adding the box nearest to the tree each time. It keeps, for each box outside the tree, its distance to
the tree and the box of the tree at that distance (`best`, `via`). Adding a box updates those with one distance per box left: O(n²), with no sort and no heap. On a complete
graph that is optimal, since the input itself has n² distances. The loop scans only the boxes still outside (`left`, with the chosen one swapped out), so it computes n²/2
distances, as many as part 1's heap pass.

The tree's longest edge is the answer pair. Without it the tree falls into two sides: the boxes below the edge's lower end, and the rest. A box joins the tree after its parent,
so one pass in joining order marks them (`side`).

## 12. The certificate

The program hands over the pair and two lists of hints in part 1's `Hint` form, and the certificate runs part 1's tests:

- **after, at d + 1**: the tree, with one label on every box, each box's rank the step at which it joined, and its parent the box it was added from. Part 1's TEST 2 (`forestOk`)
  at threshold d + 1, and every box has the root's label (`allWith(labelIs(l), …)`). Part 1's `joinedMarks` then links any two boxes (`oneTree`).
- **before, at d**: the two sides as two labels. Part 1's TEST 1 (`sameIfNear`) at threshold d: no pair closer than d crosses the cut. The labels of i and j differ. Part 1's
  `apartOf`: i and j are not linked below d, so not every box is (`cutApart`).
- **alone**: every pair at distance d is (i, j).

The third test needs the positions of the pairs it walks, which `allPairs` doesn't give. So it walks the boxes numbered by position (`numberFrom`, new in
[`lib/list.fab`](../../lib/list.fab), with `numberAt`: the element at i is numbered i):

```fable
function onlyAt(d : Int, i : Nat, j : Nat) -> (Pair<Nat, Point>, Pair<Nat, Point>) -> Bool = (u : Pair<Nat, Point>, v : Pair<Nat, Point>) => switch u {
  MkPair(a, p) => switch v { MkPair(b, q) => dist(p, q) === d ? both(natEq(a, i), natEq(b, j)) : true; };
}
```

The positions are compared only for a pair at distance d, so the unary `natEq` costs nothing. A count would have been simpler to test: exactly one pair at distance d,
`HowMany(…, 1)`. But a `HowMany` keeps its count as an `Int` (`natToInt(lengthNat(xs))`), and getting "its list has one element, so this pair is that one" out of
`natToInt(lengthNat(xs)) = 1` needs `natToInt` to be injective. We found no proof of that without the order of `Int` (that `natToInt` is never negative), which the
release doesn't have.

The certificate needs no new lemma about circuits: `oneTree` and `cutApart` are a few lines each, calling part 1's `joinedMarks` and `apartOf`, which part 1 exports.
Two tests are O(n²) pair walks, like the algorithm, and part 1's tree test is O(n²) through `nth`. The certificate costs about as much as Prim.

## 13. Pins

```fable
const exampleBoxes : IsTrue(both(pairAt<Point>(sameDist(210094), examplePts, MkPair(intToNat(10), intToNat(12))),
const smallPasses : IsTrue(smallTests(22201, intToNat(4), intToNat(5), treeHints(intToNat(5), intToNat(4)), cutHints(intToNat(6)))) = trivial;
```

The example's last pair, boxes 10 and 12, is 210094 apart and alone at that distance. On part 1's six boxes on a line (x = 0, 2, 5, 50, 51, 200) the program's hints pass.
Three wrong answers are refused: the second-longest edge (`smallSecond`: the tree at 2026 lacks the edge from 51 to 200), a farther pair across the cut (`smallFar`: (4, 5) is
closer and crosses it), and a tree that hangs box 5 from box 0 (`smallShortcut`: 40000 is not below 22202). The pins cost 1.3 s of `fable check`. Checking part 2 takes 12.8 s,
11.4 of them for part 1, which it imports, pins included.

## 14. Try breaking it

| Change | Caught by | Message |
|---|---|---|
| the tree tested at d, not d + 1 | the checker (`certifyAt`) | `cannot unify IsTrue(allIx<JBox>(forestOk(dist(p, q), pts, bt), Z, bt)) with IsTrue(allIx<JBox>(forestOk(dist(p, q)+1, pts, bt), Z, bt))` |
| the cut tested at d + 1, not d | the checker | `cannot unify IsTrue(allPairs<JBox>(sameIfNear(dist(p, q)+1), bc)) with IsTrue(allPairs<JBox>(sameIfNear(dist(p, q)), bc))` |
| the alone test skipped | the checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allPairs<Pair<Nat, Point>>(onlyAt(dist(p, q), i, j), numberFrom<Point>(Z, pts)))` |
| the labels of i and j not compared | the checker (`labelsOf`) | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(not(binEq(li, lj)))` |
| the tree's one label not tested | the checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(allWith<JBox>(labelIs(l), bt))` |
| `onlyAt` compares only the first position | the proof (`onlyOf`) | `cannot unify IsTrue(pairOk<Pair<Nat, Point>>(onlyAt(d, i, j), …)) with IsTrue(implies(dist(a, b)===d, both(natEq(i2, i), natEq(j2, j))))` |
| i < j not tested | the checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(natLt(i, j))` |
| Y coordinates | the pin `exampleProduct` | `… (that is, Id<Int>[24528, 25272], …)` |
| `before` or `alone` deleted from `Last` | the theorem `oneLast` | `scope error: unbound variable: before` (the variant left the use in place; without `before` the case d < d2 has nothing to contradict, without `alone` the tie has nothing to name the pair: section 10 has the counterexamples) |

Bugs in the program, each a refusal:

| Bug in `solve` | example | input |
|---|---|---|
| the tree's shortest edge for its longest | refused: a box is not joined to the tree by pairs up to the last one | the same |
| the cut below the edge's upper end | refused: a pair closer than the last one crosses the cut | the same |
| every rank 0 | refused: a box is not joined to the tree by pairs up to the last one | the same |
| `via` not updated when a box gets closer | refused: a box is not joined to the tree by pairs up to the last one | the same |
| the pair not put in order | 25272 (it is in order there) | refused: the pair is not in order |

## 15. Running it

```
fable run 2025/day08/part2.fab -- 2025/day08/example   # 25272
fable run 2025/day08/part2.fab 2025/day08/input        # 302133440
scripts/run.sh 2025 8 2                                 # both JavaScript builds, timed
python3 2025/day08/reference/sweep2.py                  # 300 random instances
```

In node, start-up included, on a machine with a load of 7 to 11. The small rows held within 10% over runs; the last row varied from run to run as much as between the
bundles, so the two builds are equally fast there too:

| Boxes | answer | plain | `--opt` |
|---|---|---|---|
| ours, 1,000 | 302133440 | 0.30 s | 0.28 s |
| a line of 1,500 (`cases/long-line`), one path 1,500 deep | 12488079808001 | 0.42 s | 0.47 s |
| 2,000 random | 9231376908 | 0.71 s | 0.78 s |
| 5,000 random | 11549545 | 4.2 s | 4.4 s |
| ours × 10 (every box ten times) | refused: a tie | 17–30 s | 24–27 s |

The reference takes 2.5 s on our input. Every step is quadratic. A profile of 5,000 boxes has Prim at about half the time (`solve` and its array reads) and the certificate's pair
walks at a third. The long line checks that the tree's ranks, unary numbers up to 1,499, cost nothing noticeable.

[`results.md`](results.md) has 22 cases, all agreeing three ways with the reference's answers. Part 1's cases run through part 2 too, which ignores K. The sweep
([`reference/sweep2.py`](reference/sweep2.py)) draws three layouts, so that both answers and refusals are common. With 300 instances (seed 8) there are no differences: 151 of 151
wide instances (2 to 40 boxes in [0, 10⁵]³) have an answer; in a small cube (2 to 12 boxes in [0, 4]³) 18 answers and 58 ties; with 0 to 3 boxes, 30 answers, 33 with fewer than
two boxes and 10 ties. The two programs refuse exactly the same instances.

## What is *not* proven (part 2)

- **The specification**: `OneCircuit` and `Last` say what the puzzle says. `oneLast` proves that they allow one answer, which is the main check that they are right. It uses the
  `IntOrder` hypothesis: the order laws of `Int`, tested on a grid, not proven.
- **`xProduct`** is pinned, not proven.
- **That the certificate accepts the program's honest output** (sound, not complete): the cases and the sweep show it accepts on every instance the reference answers.
- Part 1's trusted base: reading the file, `textLines`, an unambiguous printer, the compiler and node.
