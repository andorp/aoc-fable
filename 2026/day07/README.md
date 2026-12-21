# Day 7: Lava Flows. Following instructions, as a derivation

**Puzzle.** A document lists 2-D locations, each named by capital letters, in three kinds of
sentence: `X is at 123,456`, `Y is -2,+8 from X` and `Z is between X and Y` (exactly halfway).
Following the instructions "as necessary", where is the SHOVEL? In the example, the SHOVEL is
halfway between F and C. C is a step from D, D is halfway between E and B, and B is a step from
A. That puts the SHOVEL at **10185,13797**.

Our input has 824 lines and 936 names, 633 of them described by some line. A short Python
script repeats passes until nothing changes. It places 234 names, the SHOVEL at
**10475,11012**, and every placement it makes agrees with every instruction it can evaluate.
It also shows what the puzzle means by "a lot of extra unrelated instructions":

- 184 names are described two or three times (`KBQD is -234,-110 from SKP` *and*
  `KBQD is between TTCBF and WGDH`);
- 303 names are used but never described;
- all of that is off the SHOVEL's path: the 155 names the SHOVEL can depend on have one
  instruction each.

**Plan.**

1. Read "following the instructions" as a set of **inference rules**. The specification is
   an inductive family `Located(ins)[n, p]`, "the instructions `ins` place n at p", with one
   constructor per kind of sentence. A value of it is a **derivation**: the tree of
   instructions followed.
2. The question says "*the* coordinates", so certify two things. **Existence**: a derivation of
   the SHOVEL at p. **Uniqueness**: every derivation of the SHOVEL ends at p. Uniqueness
   ranges over all derivations, so we prove it by **induction over derivations** from a cheap
   test: a model of the relevant names that the instructions can't push anywhere else.
3. Find the locations with plain code: a worklist over the instructions, O(n), not trusted.
4. Do the specification's arithmetic on numbers whose equality a proof can use. In release
   0.48.0 that rules out `Int`, so the coordinates are binary numbers. Their add, subtract and
   halve are proven exact against `Int`.

Today's ideas:

- **A specification that is an inductive relation, not a `Bool` function.** Days 1–6 wrote the
  rule as a function to `Bool` and certified `IsTrue(spec(…))`. Here the rule is the *rules*:
  each constructor of `Located` is one sentence of the puzzle, and a certificate is a proof
  tree built from them. Membership in the document is a proof too (`Elem`), with no equality
  test.
- **Rule induction against a closed model.** "Every derivation agrees" is proven by a recursive
  `erased function` with one case per rule (`agrees`). The run-time test only has to show that
  the model is *closed* under the rules.
- **Numbers the checker can compare.** Binary naturals with a structural equality proven sound,
  and add, subtract and halve proven exact by the checker's linear arithmetic.

The code is in [`part1.fab`](part1.fab). Hitchhiker sections: §5 (refinement), §6 (indexed
families), §9 (`prop`, `IsTrue`, irrelevance), §19 (implicit indices), §23 (erasure), §24
(totality), §25 (loops), §28 (`fable:hashmap`, `fable:array`).

**Built on the release.** Day 7 is checked with the released fable 0.48.0, as Days 1–3 are,
not with the development checkout that Days 4–6 used. Two things those days relied on are not
in the release, and today's code works without them:

- `fable:intprops` (`eqSound` for `Int`) and the `IsTrue` kit (`andL`, `andR`, …) in
  `fable:prop`. The kit is in the repository's library, `lib/prop.fab` (section 4), and we
  compare numbers as `Bits` (section 3).
- Constructors taking their data parameters implicitly. In the release 0.48.0 they are explicit:
  `MkAnswer(ins, p, …)`, `Drop(ins, s)`, `ByAt(ins, given)`. (0.48.1 made them implicit, and the code below is
  written so now: `Drop(s)`, `ByAt(given)`.)

Two limits of the release shape the proofs. `&&` doesn't reduce in types while an operand is
unknown, so we use `both` (section 4). A `switch` doesn't refine a hypothesis that reads the
scrutinee through a projection, or one that mentions the indices of a `prop` proof. There we
pass the hypothesis as an argument of the goal, a "goal lambda" (sections 4 and 6).

## 1. Reading the puzzle as a specification

The three sentence forms are the puzzle's rules:

- *"X is at 123,456"*: X is at 123,456;
- *"Y is -2,+8 from X"*: if X is at q, Y is at q + (-2, +8);
- *"Z is between X and Y"*: if X is at a and Y is at b, Z is *"exactly halfway"*, at (a + b) / 2.

*"You can find the SHOVEL by following the instructions as necessary"*: a location is known
when a chain of these steps, starting from `at` sentences, reaches it. That is exactly the
definition of an inductively defined relation, and of its derivations.

What the puzzle leaves unsaid:

- **"The" coordinates.** A name can be described twice. If two descriptions disagree, the
  SHOVEL could have two locations. The puzzle assumes it doesn't. We certify it (section 5).
- **"Exactly halfway"** between 1,0 and 2,0 is not a whole point. An odd sum derives nothing.
- **Unrelated instructions** may mention names nobody describes, or contradict each other.
  Neither should stop us from finding the SHOVEL. So the uniqueness test looks only at names
  the SHOVEL can depend on (`cases/conflict-off-path`).
- **Negative coordinates.** All of ours are between 8986 and 14795. The specification uses
  natural numbers (section 2). A relevant location below zero makes the program refuse, and
  "What is *not* proven" says what that gives up.

## 2. Sizing it up: a worklist, not repeated passes

The obvious algorithm: sweep over all instructions, place every name whose sources are placed,
and repeat until a sweep changes nothing. On our input that is 8 sweeps of 824 lines. It is
fine here, but it is O(n · depth). A chain of 20,000 `from` steps listed backwards needs 20,000
sweeps of 20,000 lines, 4 · 10⁸ steps.

The standard technique is **propagation with a worklist**, the same idea as Kahn's topological
sort. Give each instruction a counter of sources not yet placed. When a name is placed, wake
the instructions waiting on it and decrement their counters. An instruction whose counter
reaches 0 goes on the worklist and fires once. Each instruction fires at most once, and each
name wakes its waiters once: O(n) with a `HashMap` for names and `Array`s for everything else.

```fable
  while (true) {
    switch (arrayPop(ready)!) {
      None => break;
      Some(k) => {
        if (fire(p, arrayGetOr(raws, k, RAt("", 0, 0))!, k)!) {
          const t = arrayGetOr(target, k, 0)!;
          for (w of arrayGetOr(waiting, t, Nil)!) {
            const left = arrayGetOr(pending, w, 0)! - 1;
            arraySet(pending, w, left)!;
            if (left === 0) { arrayPush(ready, w)!; }
          }
        }
      }
    }
  }
```

Pitfalls:

- **"Between X and X".** It has one source, not two. Counting it twice would leave the
  instruction waiting forever (`pending` is `a === b ? 1 : 2`; `cases/between-itself`).
- **The first placement wins.** A name described twice is placed by whichever instruction fires
  first. The plain code doesn't compare the two: the certificate does (section 5).
- **Odd sums.** "Exactly halfway" with an odd sum doesn't fire, so a name whose only route is
  odd stays unplaced.

The plain code records two things for section 6: the `reason` (which instruction placed each
name) and the `order` of placing (each name after its sources). It uses `Int` arithmetic,
independently of the specification's binary numbers.

## 3. Numbers the checker can compare

Uniqueness will need this step: "the model says the source is at q′, the derivation says q, the
test said q′ equals q, so the step from q′ lands where the step from q lands". For `Int` the test
is `q′ === q`, and release 0.48.0 has no lemma that turns `IsTrue(a === b)` into `Id<Int>[a, b]`.
To the checker `===` on unknown `Int`s is a primitive it can't open. Peano `Nat` has a sound
equality by induction, but coordinates around 15,000 deep in `S(S(…))` are slow, and they overflow
the stack (`natToInt` does at 10,000, Day 4).

So the specification computes on **binary naturals**, least significant bit first. They now
live in the repository's library, [`lib/bits.fab`](../../lib/bits.fab), so that later days can
import them; the code below is the same:

```fable
data Bits { BE | B0(rest : Bits) | B1(rest : Bits) }

// Helper: what a `Bits` means. The specification's only link to the
// integers of the puzzle text, and the read-out of the answer.
function toInt(b : Bits) -> Int = switch b { BE => 0; B0(r) => 2 * toInt(r); B1(r) => 2 * toInt(r) + 1; }
```

Equality is structural, and its soundness is an induction. A `switch` on a `Bits` variable
refines the hypothesis `h` too, so a mismatched arm closes with `switch h { }`:

```fable
erased function bitsSound(a : Bits, b : Bits, h : IsTrue(bitsEq(a, b))) -> Id<Bits>[a, b] = switch a {
  BE => switch b { BE => Refl; B0(s) => switch h { }; B1(s) => switch h { }; };
  B0(r) => switch b { BE => switch h { }; B0(s) => cong((z : Bits) => B0(z), bitsSound(r, s, h)); B1(s) => switch h { }; };
  B1(r) => switch b { BE => switch h { }; B0(s) => switch h { }; B1(s) => cong((z : Bits) => B1(z), bitsSound(r, s, h)); };
}
```

The arithmetic is school arithmetic, one bit at a time: `add` with a carry, `sub` with a borrow
(`None` below zero), and `half` (`None` when odd). It is part of the specification, so it has
to be *right*, not just total. Every operation is proven exact against `toInt`:

```fable
erased function addExact(a : Bits, b : Bits, c : Bool) -> Id<Int>[toInt(add(a, b, c)), toInt(a) + toInt(b) + bit(c)] = switch a {
  BE => c ? succExact(b) : Refl;
  B0(x) => switch b {
    BE => c ? succExact(a) : Refl;
    B0(y) => c ? cong((z : Int) => 2 * z + 1, addExact(x, y, false))
               : trans(dblExact(add(x, y, false)), cong((z : Int) => 2 * z, addExact(x, y, false)));
```

Look at the `B0`/`B0` case with a carry. The goal unfolds to
`Id<Int>[2 * toInt(add(x, y, false)) + 1, 2 * toInt(x) + 2 * toInt(y) + 1]`, and `cong` of the
induction hypothesis gives `Id<Int>[2 * toInt(add(x, y, false)) + 1, 2 * (toInt(x) + toInt(y) + 0) + 1]`.
These are the same type because **the checker normalises linear `Int` arithmetic** (§6): open
terms under `+`, `-` and `*` by a literal convert by a linear normal form. So no ring lemmas are
needed, only `cong` and `trans`. The ternary `c ? … : …` on the variable `c` refines the goal in
each branch (`bit(c)` becomes 1 or 0).

A result that may be `None` has a promise written as a type-level `switch`:

```fable
// Helper: what a subtraction promises: the result r has r + k = x.
function SubOk(x : Int, k : Int, o : Option<Bits>) -> Type = switch o { None => Done; Some(r) => Id<Int>[toInt(r) + k, x]; }
```

`subExact(x, m, b) : SubOk(toInt(x), toInt(m) + bit(b), sub(x, m, b))` is proven the same way.
Two small lemmas, `liftOdd` and `liftDbl`, push a promise through one more bit; they take the
`Option` as a variable so that they can split on it. The two operations the puzzle names then
get their meaning in its own terms:

```fable
erased function moveMeans(x : Bits, d : Offset) -> Means(toInt(x) + value(d), move(x, d)) = switch d {
  Up(k) => addExact(x, k, false);
  Down(k) => subMeans(toInt(x), toInt(k), sub(x, k, false), subExact(x, k, false));
}
```

and `halfMeans(a, b) : HalfOk(toInt(a) + toInt(b), half(add(a, b, false)))`, which says twice
the result is the sum.

The lemmas pin the arithmetic. They can't pin how `shift` and `halfway` *use* it: a swapped axis
(`add(a.x, b.y, false)`) is still exact arithmetic. So the puzzle's own worked steps are
checked at compile time:

```fable
const workedSteps : IsTrue(both(holds(shift(pt(10606, 13707), Up(bitsOfFuel(17, fuel64)), Down(bitsOfFuel(161, fuel64))), pt(10623, 13546)),
                         both(holds(halfway(pt(10379, 13888), pt(10623, 13546)), pt(10501, 13717)),
                              holds(shift(pt(10501, 13717), Down(bitsOfFuel(91, fuel64)), Up(bitsOfFuel(60, fuel64))), pt(10410, 13777))))) = trivial;
```

`bitsOfFuel(v, fuel)` turns an `Int` into `Bits` with a `Nat` of fuel, so it is structural and
total, and the checker runs it on ground numbers (`%` and `/` on literals evaluate). The parser
uses the same function, and accepts its result only if `toInt` reads it back as the number
(`bitsOf`).

## 4. Names and points

A name is its letters, each letter its place in the alphabet in binary:

```fable
data Name { NEnd | NCons(letter : Bits, rest : Name) }
```

Names need a sound equality too: section 6 joins two steps of a derivation by testing that a
source's derivation is of the name the instruction mentions. `String` has no sound `eq` in the
release, and `nameEq` on this structure gets one by induction (`nameSound`). The parser builds
a `Name` with `nameOf` and accepts it only if the text is capital letters and `nameText`
spells it back as the text, so two different names never share a `Name`. The constant `shovel`
is `nameOf("SHOVEL")`, exactly what `parseName` gives a line about the SHOVEL.

A point is two `Bits`, and `posEq` is `both(bitsEq(a.x, b.x), bitsEq(a.y, b.y))`. Its soundness
proof hit a release limit: after `switch a { MkPos(ax, ay) => … }` the hypothesis
`h : IsTrue(posEq(a, b))` is **not** refined, because `posEq` reads `a` through the projection
`a.x`. (A `switch` on `Bits` refined `bitsSound`'s `h`, because `bitsEq` matches.) The goal *is*
refined, so the fix is to make the hypothesis part of the goal, a "goal lambda":

```fable
erased function posSoundBy(a : Pos, b : Pos) -> (h : IsTrue(posEq(a, b))) -> Id<Pos>[a, b] = switch a {
  MkPos(ax, ay) => switch b {
    MkPos(bx, by) => (h) => posSame(ax, bx, ay, by, bitsSound(ax, bx, andL(bitsEq(ax, bx), bitsEq(ay, by), h)),
                                    bitsSound(ay, by, andR(bitsEq(ax, bx), bitsEq(ay, by), h)));
  };
}
```

The release has no `andL`/`andR` in `fable:prop`. The development library has them, and the
repository's library [`lib/prop.fab`](../../lib/prop.fab) copies them, with `both` in place of `&&`:

```fable
erased function andL(x : Bool, y : Bool, p : IsTrue(both(x, y))) -> IsTrue(x) {
  if (x) { return trivial; } else { return switch p { }; }
}
```

`both(a, b)` is `a ? b : false`, not `a && b`. In the release, `IsTrue(false && b)` doesn't
reduce to `Absurd` while `b` is unknown, so `switch h { }` is refused (`coverage error: empty
switch: …`). `both(false, b)` reduces. Using `both` everywhere a proof splits a conjunction
avoids the problem. With `both`, `if (x)` refines a hypothesis `p : IsTrue(both(x, y))` as
well, so `andL` can take the hypothesis as an argument, as the development library's does. Our
first draft used `&&`, and it failed. We blamed `if` for that, until a two-line test showed that
`&&` was the cause, and wrote `andL`/`andR` in the curried goal-lambda form
(`andL(a, b)(h)`) to get around it. That was not needed: the argument form, called as
`andL(a, b, h)`, composes with the goal-lambda lemmas just as well.

## 5. The specification: derivations

First, "an instruction **of the document**". A Bool `elem(i, ins)` would need a sound equality
on instructions, which contain names, so we use a membership *proof*. It says *where* the
instruction is, with no equality test:

```fable
prop Elem<A>[x : A, xs : List<A>] {
    Here<x : A, t : List<A>>() -> Elem<A>[x, Cons(x, t)]
  | There<x : A, y : A, t : List<A>>(later : Elem<A>[x, t]) -> Elem<A>[x, Cons(y, t)]
}
```

It is generic, in [`lib/elem.fab`](../../lib/elem.fab) (it was first written for `Instr` only). The
type parameter is inferred at every use: `Elem[At(n, p), ins]` below is `Elem<Instr>[…]`.

Then the rules. Each constructor is one kind of sentence, and it names its instruction by an
`Elem` proof:

```fable
prop Located(ins : List<Instr>)[n : Name, p : Pos] {
    ByAt<n : Name, p : Pos>(given : Elem[At(n, p), ins]) -> Located(ins)[n, p]
  | ByFrom<n : Name, dx : Offset, dy : Offset, m : Name, q : Pos, p : Pos>(
      given : Elem[From(n, dx, dy, m), ins], start : Located(ins)[m, q],
      moved : IsTrue(holds(shift(q, dx, dy), p))) -> Located(ins)[n, p]
  | ByBetween<n : Name, a : Name, b : Name, qa : Pos, qb : Pos, p : Pos>(
      given : Elem[Between(n, a, b), ins], left : Located(ins)[a, qa], right : Located(ins)[b, qb],
      mid : IsTrue(holds(halfway(qa, qb), p))) -> Located(ins)[n, p]
}
```

Read `ByFrom` as an inference rule: *if `Y is dx,dy from X` is in the document, and X is
located at q, and the step from q lands on p, then Y is located at p*. The example's derivation
of the SHOVEL is a tree of seven rules: `ByBetween` (from F and C) over `ByAt` (F) and `ByFrom`
(C, from D), and so on down to A and E.

`Located` is declared with `prop`, so a derivation is a **proposition**. It is irrelevant (any
two proofs are equal) and erased: the program checks every step at run time but never stores
the tree. Being a `prop` also means it can only be eliminated into another proposition. That is
enough for us: every theorem below has an `IsTrue` or `Id` conclusion, reached by `switch`ing
on the derivation.

The question:

```fable
function Unique(ins : List<Instr>, p : Pos) -> Type = (q : Pos, d : Located(ins)[shovel, q]) -> Id<Pos>[q, p]
```

"Every derivation of the SHOVEL, whatever its route, ends at p." It is a Π type into `Id`, so it
lives in `Type` (`Id` is a `data`, not a `prop`).

## 6. Uniqueness: rule induction against a closed model

We can't run `Unique`: it ranges over all derivations. As on Day 5, we test a *local* property
and prove that it implies the global one. The local property is about a **model**: two
functions,

- `rel : (Name) -> Bool`, the relevant names (the SHOVEL and everything it can depend on);
- `m : (Name) -> Option<Pos>`, a point for each (or none).

The test, `closedAt`, applies to every instruction whose name is relevant: its sources are
relevant, and whenever the model places the sources, it places the name where the instruction
says:

```fable
function settles(m : (Name) -> Option<Pos>, i : Instr) -> Bool = switch i {
  At(n, p) => holds(m(n), p);
  From(n, dx, dy, k) => settlesFrom(m(n), m(k), dx, dy);
  Between(n, a, b) => settlesBetween(m(n), m(a), m(b));
}

// Helper: the test for one instruction.
function closedAt(rel : (Name) -> Bool, m : (Name) -> Option<Pos>, i : Instr) -> Bool =
  implies(rel(target(i)), both(sourcesIn(rel, i), settles(m, i)))
```

`allClosed(rel, m, ins)` runs it over the whole document. The theorem is an induction over the
derivation, one case per rule:

```fable
erased function agrees(rel : (Name) -> Bool, m : (Name) -> Option<Pos>, ins : List<Instr>, c : IsTrue(allClosed(rel, m, ins)),
    n : Name, p : Pos, d : Located(ins)[n, p]) -> (r : IsTrue(rel(n))) -> IsTrue(holds(m(n), p)) = switch d {
  ByAt<n1, p1>(given) => (r) =>
    andR(true, holds(m(n1), p1), stepOf(rel, m, At(n1, p1), ins, given, c, r));
  ByFrom<n1, dx, dy, k, q, p1>(given, start, moved) => (r) =>
    fromStep(m(n1), m(k), q, dx, dy, p1)(
      agrees(rel, m, ins, c, k, q, start)(andL(rel(k), settlesFrom(m(n1), m(k), dx, dy), stepOf(rel, m, From(n1, dx, dy, k), ins, given, c, r))))(
      andR(rel(k), settlesFrom(m(n1), m(k), dx, dy), stepOf(rel, m, From(n1, dx, dy, k), ins, given, c, r)))(moved);
```

In words: *if the model passes the test, then for every derivation of a relevant name n at p,
the model has n at p.* The cases:

- `ByAt`: the instruction is in the document (`given`), so the test holds for it (`stepOf`,
  from `closedOf`, an induction over the `Elem` proof), and the test for an `at` sentence *is*
  `holds(m(n), p)`.
- `ByFrom`: the test says the source `k` is relevant (`andL`). So the induction hypothesis
  applies to the sub-derivation `start`: the model has `k` at `q`. The test's other half says
  the model has n where the step from the model's point for k lands. `fromStep` rewrites the
  model's point to `q` (by `posSound`) and compares with `moved`.
- `ByBetween`: the same, with two sub-derivations.

The recursion is on `start`, `left` and `right`, fields of the matched derivation, so it is
structural and the totality checker accepts it (§24). Uniqueness follows in three lines.
Derive the SHOVEL twice and both derivations agree with the model, and so with each other
(`sameAs`, `uniqueOf`).

Two things make this cheap:

- **`rel` and `m` are any functions.** The proof never asks the lookup to be right. A model
  with a bug fails the test, and we refuse. So the model can be a plain search tree from the
  run-time code (`Tree`, `entry`), with no soundness lemma.
- **Only the relevant names are tested.** An instruction for an irrelevant name passes the test
  trivially (`implies(false, …)`). The test then also has to show that the relevant set is
  closed under "is a source of" (`sourcesIn`), or the induction couldn't reach a source.
  `cases/conflict-off-path` adds `Q is at 1,1` and `Q is at 2,2` and still gets the answer.
  `cases/conflict-on-path` adds `SHOVEL is at 1,1` and gets a refusal.

**The release forced a style here.** A `switch` on a proof of an indexed `prop` (the derivation
`d`, the membership `e`) refines the goal, but not the hypotheses that mention its indices. In a
first sketch (with a model `m` only) `closedOf` took `c` as a parameter, and `switch e { Here … }`
didn't rewrite `c : IsTrue(allClosed(m, ins))` to the `Cons` case:

```
cannot unify IsTrue(allClosed(m, ins)) with IsTrue(both(closedAt(m, i), allClosed(m, ?t1(…))))
```

So `agrees`, `closedOf`, `fromStep`, `settleStep` and `sameAs` all take their hypotheses as
arguments of the goal, `-> (r : …) -> …`, and return lambdas from each arm. Rewriting along an
equation is the same trick, once and for all (in [`lib/id.fab`](../../lib/id.fab); it has a twin,
`transportT`, for families into `Type`, since the release doesn't let a `Prop` family stand
for a `Type` one):

```fable
erased function transport<A, x : A, y : A>(P : (A) -> Prop, e : Id<A>[x, y]) -> (h : P(x)) -> P(y) = switch e { Refl => (h) => h; }
```

## 7. The certified answer

```fable
data Answer(ins : List<Instr>) {
  MkAnswer(p : Pos, erased found : Located(ins)[shovel, p], erased unique : Unique(ins, p))
}
```

A point, a derivation of the SHOVEL at it, and the uniqueness proof. The answer is indexed by
the instructions themselves (`ins`), not by anything our code computed from them, so it can't
certify a point for a different document. Both proofs are erased, and so is the data parameter
`ins`. The emitted constructor is `const MkAnswer = (p) => ({ tag: "MkAnswer", p });`.

The printed answer is read off with `toInt`, the meaning of `Bits` that every exactness lemma
is stated against:

```fable
function coordinates(erased ins : List<Instr>, a : Answer(ins)) -> String =
  strcat(showInt(toInt(a.p.x)), strcat(",", showInt(toInt(a.p.y))))
```

## 8. Building the certificate at run time

**Every instruction with its `Elem` proof**, in one loop (`lib/elem.fab`). `Suffix(xs)[t]` says that t is xs
with some head elements dropped. The walk carries an erased `Suffix` proof, and `widen` turns
"x is the head of the suffix" into "x is in xs":

```fable
function listedAll<A>(erased xs : List<A>, t : List<A>, erased s : Suffix<A>(xs)[t], acc : List<Listed<A>(xs)>) -> List<Listed<A>(xs)> = switch t {
  Nil => acc;
  Cons(i, rest) => listedAll(xs, rest, Drop(s), Cons(MkListed(i, widen(xs, i, t, s)(Here)), acc));
}
```

The proofs are erased, so in JavaScript this is a loop that wraps each instruction
(`Cons(MkListed(i), acc)`). The result goes into an `Array<Listed(ins)>`, indexed like the plain
code's instructions.

**Derivations in placing order.** The plain code's `reason` says which instruction placed each
name. A derivation of the SHOVEL follows those reasons back to `at` sentences. The first version
did that recursively, and a chain of 3,000 `from` steps overflowed node's stack. The plain
code's `order` lists every name after its sources, so `deriveAll` walks it once, and every step
finds its sources' derivations already in the memo array: a loop, with each name derived once.

**The joint between two steps.** The memo is indexed by the plain code's name ids. When an
instruction `Y is … from X` takes the derivation stored for its source, that derivation must
be of X, the name the instruction mentions. This is one run-time test, made into a proof by
`nameSound`, after which the derivation is moved along the equation:

```fable
function expect(erased ins : List<Instr>, want : Name, s : Derived(ins)) -> Option<Found(ins, want)> =
  whenTrue(nameEq(s.n, want), (ok) => Some(MkFound(s.p, relocate(ins, s.n, want, s.p, nameSound(s.n, want, ok))(s.d))), None)
```

This is why names had to be structural (section 4): without a sound `nameEq`, the derivation of
"some name the plain code called 17" couldn't become a derivation of X.

**Each rule checks its own condition.** `viaFrom` computes `shift(start.p, dx, dy)`. This is
the specification's arithmetic, on the derivation's own points, not on the plain code's
numbers. It checks `holds(…)` with `whenTrue` and builds `ByFrom(given, start.d, ok)`.

**The model and the test.** `modelOf` collects the relevant names (a search backwards from the
SHOVEL over "is a source of"), converts each plain point to `Bits` (refusing a negative one),
sorts them by a structural order on names (`nameCmp`) and builds a balanced `Tree` by halves.
`certify` runs `allClosed` and `relevantIn(t, shovel)`, and then assembles the answer:

```fable
function certify(ins : List<Instr>, t : Tree, d : Derived(ins)) -> Option<Answer(ins)> =
  whenTrue(allClosed((n : Name) => relevantIn(t, n), (n : Name) => pointIn(t, n), ins), (closed) =>
    whenTrue(relevantIn(t, shovel), (rs) => switch expect(ins, shovel, d) {
      None => None;
      Some(f) => Some(MkAnswer(f.p, f.d,
        uniqueOf(ins, (n : Name) => relevantIn(t, n), (n : Name) => pointIn(t, n), closed, rs, f.p, f.d)));
    }, None), None)
```

**What it costs.** With n instructions, N names and R relevant names:

| step | cost | on the input |
|---|---|---|
| parse, both readings | O(n · line length) | 824 lines |
| worklist (plain) | O(n) | 234 names placed |
| `listedAll` | O(n) | |
| `deriveAll` | O(N · (log C + name length)), C the coordinates | 234 derivations; the SHOVEL depends on 155 names, 15 steps deep |
| `modelOf` | O(n + R log R) | R = 155 |
| `allClosed` | O(n · (log R · name length + log C)) | 824 instructions |

Each check is cheaper than solving would be. The derivation verifies a *witness*: a route the
plain code found, one step at a time. The uniqueness test checks *local* conditions, one per
instruction, instead of searching for a second route. Both bundles take about 0.1 s on the
input (mostly node's start-up), 0.11–0.12 s on the input repeated ×3, 0.24–0.29 s ×10, and about 1 s on a
chain of 20,000 `from` steps. `fable run` takes about 3 s, nearly all of it the checker.

## Running it

```
fable run 2026/day07/part1.fab 2026/day07/example     # 10185,13797
fable run 2026/day07/part1.fab 2026/day07/input       # 10475,11012
scripts/run.sh 2026 7 1                               # both JavaScript builds, with timings
```

The edge cases are in `cases/`: conflicts on and off the path, a consistent duplicate, an odd
midpoint, a cycle, an undefined source, no SHOVEL, negative coordinates, "between X and X",
a relevant source that nothing places (the SHOVEL is still found by its `at`), CRLF line ends, a
leading zero, an unsigned offset, a doubled sign (`+-1`), a name with a non-letter and a number
past 2⁶⁴.
[`results.md`](results.md) shows each one under `fable run` and both builds: they all agree.

## Try breaking it

Variants in the scratchpad, each a small change to `part1.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | pass `trivial` for the closure test in `certify` | checker | `cannot unify Truth with IsTrue(allClosed((n : Name) => relevantIn(t, n), (n : Name) => pointIn(t, n), ins))` |
| 2 | `closedAt` drops `sourcesIn` (the relevant set needn't be closed) | checker | in `stepOf`: `cannot unify IsTrue(closedAt(rel, m, i)) with IsTrue(implies(rel(target(i)), both(sourcesIn(rel, i), settles(m, i))))` |
| 3 | `expect`: `whenTrue(true, …)`, skip the name check | checker | `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(nameEq(s.n, want))` |
| 4 | `uniqueOf` answers `Refl` | checker | `cannot unify Id<Pos>[q, q] with Id<Pos>[q, p]` |
| 5 | `listedAll` claims `Here` for every instruction | checker | `cannot unify Elem[i, Cons<Instr>(i, ?t)] with Elem[i, ins]` |
| 6 | `halfway` adds `a.x` to `b.y` (a swapped axis) | checker, by the worked steps | `cannot unify Truth with IsTrue(both(holds(shift(pt(10606, 13707), …` (`that is, Absurd`) |
| 7 | `half(B1(r))` truncates: `Some(r)` | checker | in `halfExact`: `cannot unify Done with HalfOk(…)`; claiming `Refl` there gives `cannot unify Id<Int>[2*toInt(r), 2*toInt(r)] with HalfOk(toInt(B1(r)), half(B1(r)))` |
| 8 | the worklist subtracts the `from` offset | certificate | `refused: no derivation of the SHOVEL` (example and input) |
| 9 | the worklist records the wrong `reason` (k + 1) | certificate | example: `refused: no certificate …` (the closure test passes; the SHOVEL's stored derivation is of another name, and `expect`'s name check fails); input: `refused: no derivation of the SHOVEL` |
| 10 | the worklist truncates odd midpoints instead of skipping them | nothing needed | the right answers, and `odd-midpoint` is still refused |

Variants 1–7 attack the proof or the specification's arithmetic: each is a **type error**.
Variant 2 is worth a second look. Without `sourcesIn` the test is still a reasonable-looking
test, but the induction in `agrees` can no longer reach a source's sub-derivation, and the
lemma that states the old test refuses to compile. Variants 8 and 9 are bugs in the untrusted
plain code: the program refuses. Variant 9 on the example shows the joint test of section 8 at
work. The model is right, so the closure test passes, but the derivation filed under the
SHOVEL's id is of another name, and `nameEq` refuses to relabel it. Variant 10 is a harmless "bug". The plain code's points are
only hints, and the derivation recomputes every step with the specification's `halfway`, which
refuses an odd sum.

## What is *not* proven

- **The specification is trusted**: that `Located`'s three rules are the puzzle's three
  sentences, that `Unique` is what "the coordinates" means, and that `shift` and `halfway` apply
  `move` and `half` to the right axes (pinned by the puzzle's worked steps at compile time). The
  arithmetic itself is *proven*: `moveMeans` and `halfMeans` give the integer meaning of every
  step.
- **Natural coordinates only.** The puzzle's coordinates are integers, and ours are naturals: a
  step below zero derives nothing. Where some location could only be reached through a negative
  point, our `Located` has fewer derivations than the puzzle has. The program refuses whenever a
  *relevant* location sits below zero in the plain code's model (`cases/negative-on-the-way`).
  We don't prove that this covers every such input: a relevant name could be placed at a
  natural point by one route and at a negative one by another. A signed binary type would close
  this. It needs signed addition, whose sign cases need order facts on `Bits` we haven't
  proven, so we left it out. All coordinates in our input are between 8986 and 14795.
- **Parsing**: that `rawOf` reads the three sentence forms as the puzzle means them, and the
  library functions it relies on (`stringSplit`, `parseIntStr`, `showInt`, `stringCodeAt`,
  `stringFromCode`). The parser checks what it can: every number reads back as its text
  (`parseUnsigned`, `lib/int.fab`) and as its `Bits` (`bitsOf`, `lib/bits.fab`), and every name is capital letters and spells back as
  its text (`parseName`).
  From that last check, "different names get different `Name`s" follows because `nameText` is a
  function: two texts that spell back from one `Name` are equal. The step is about `String`
  equality, which the release can't reason about, so it stays a sentence.
- **The compiler and node.**

The plain algorithm (the worklist, the reasons, the order, the model's points, the relevant set,
the search tree) is not trusted: a bug in it gives a refusal (variants 8 and 9).

# Part 2: the X, pinned by linear algebra

**Puzzle.** The barrel is buried "under a giant X". Check the instructions again: what are the
coordinates of the X? The puzzle gives no example this time.

In our input X appears in a single line, `PHP is between X and FQKVDM`. No line *describes* X
(none starts with `X is`), and part 1's worklist never places it, nor PHP or FQKVDM. X is fixed only because the
instructions, read as equations, leave it no room. A Python script solves them by Gaussian
elimination over the rationals: X is at **14327,13754**. A second computation in the same
script agrees: it finds weights for the instructions that add up to "X = constant" (section
10), and the weighted constants give the same point.

**Our own example** (`cases/x-example`, since the puzzle has none):

```
A is at 10,4
B is between A and C
C is +6,+2 from B
X is between C and A
D is -5,+3 from E
```

B and C form a cycle: B needs C, and C needs B. Part 1 places A and stops. As equations,
2B = A + C and C = B + (6,2) give C = A + (12,4) = (22,8), and then X = (C + A)/2 = **16,6**.
D and E are free to move together. Nobody asks where they are.

**What changes, and what breaks.** The specification. Part 1's `Located` is a derivation, a
route from known points, and here there is no route. So the specification becomes
*model-theoretic*. A **world** puts every name at a point, and it **fits** an instruction when
the instruction holds in it. "The coordinates of the X" are v when every fitting world puts X
at v. Part 1's parser, `posEq`, `shift` and `halfway` are reused through
`import { … } from "./part1.fab"`, and the `Bits` arithmetic with its exactness lemmas and
`Elem` through the library (`lib/bits.fab`, `lib/elem.fab`).

**Plan.**

1. `Forced(ins, x, v)`: every world that fits the instructions puts x at v. This "for all"
   ranges over functions, so no test can enumerate it: it has to be proven.
2. The certificate is a **linear combination**: integer weights for some of the instructions
   such that, added up name by name, every name cancels except X. The plain code finds the
   weights by Gauss-Jordan elimination. The program re-adds the weighted instructions and
   checks the cancellation. Checking the weights takes one pass, while finding them takes an
   elimination.
3. A proof that the test implies `Forced`, by induction over the combination. One step, the
   division by the common denominator, can't be proven in the release. It becomes a
   hypothesis in the answer's type.
4. **Existence.** A world in natural numbers that fits the instructions the weights use,
   found by the plain code and checked with `fits`. Without it, the claim could be empty.

Today's ideas:

- **A specification over all models**, proven from a certificate of linear dependence: weights
  y with Aᵀy = e_X, the textbook certificate that a linear system determines one unknown.
- **Proof by linear combination.** The checker normalizes linear `Int` sums. Four small
  lemmas (`toZero`, `plus`, `minus`, `fromZero`) turn that into a proof method: add the known
  equations up, and the checker confirms that the sum is the goal.
- **An abstract operation with laws.** Multiplication is a parameter `mul` with two laws,
  which keeps every type linear and stays clear of a checker problem.
- **Two worlds instead of a constant.** The constant of the combined equation is never
  computed. A second fitting world cancels it.
- **An unprovable step stated in the type** (`Cancel`), so the trusted base is in the answer's
  type, not in a comment.

The code is in [`part2.fab`](part2.fab). Hitchhiker sections: §7 (Π types), §9 (`Id`, `cong`,
`IsTrue`), §23 (erasure), §24 (totality), §28 (`fable:hashmap`, `fable:array`).

## 9. The specification: worlds that fit

```fable
function fits(w : (Name) -> Pos, i : Instr) -> Bool = switch i {
  At(n, p) => posEq(w(n), p);
  From(n, dx, dy, m) => holds(shift(w(m), dx, dy), w(n));
  Between(n, a, b) => holds(halfway(w(a), w(b)), w(n));
}

function allFit(w : (Name) -> Pos, ins : List<Instr>) -> Bool = switch ins { Nil => true; Cons(i, rest) => both(fits(w, i), allFit(w, rest)); }

function Forced(ins : List<Instr>, x : Name, v : Pos) -> Type =
  (ax : Axis, w : (Name) -> Pos, ok : IsTrue(allFit(w, ins))) -> Id<Int>[at(ax, w, x), toInt(coord(ax, v))]
```

A world is a plain function from names to points. `fits` is part 1's three rules read as
conditions instead of steps: the computed point must *be* `w(n)` (`holds`, `posEq`). `Forced`
quantifies over every axis and every world. Its result is an `Id`, so it lives in `Type`, not
`Prop` (Day 6's gotcha). It is stated per axis, as an equation of integers, because that is the
form the proof produces. `at(ax, w, n)` is `toInt` of one coordinate:

```fable
data Axis { Across | Upward }

function coord(ax : Axis, p : Pos) -> Bits = switch ax { Across => p.x; Upward => p.y; }

function at(ax : Axis, w : (Name) -> Pos, n : Name) -> Int = toInt(coord(ax, w(n)))
```

## 10. Sizing it up: an elimination, and a certificate that is cheaper to check

824 instructions, 936 names. Each instruction is one linear equation per axis (the same
coefficients on both axes) with at most three names. All 824 equations are independent (rank
824). 936 − 824 = 112 degrees of freedom remain, so most names *can* move. X can't. Whether a
name is pinned is a property of the whole system: X is pinned through 619 of the instructions.

- **Following instructions** (part 1) places 234 names, and X is not among them. Even
  solving each instruction for whichever one name is missing, backwards too ("A is between
  B and C" gives C = 2A − B), places only 311 names, and still not X. X needs several
  equations solved together, as in a cycle (our example's B and C).
- **Dense Gaussian elimination**, 824 × 936 over rationals, is about 824² · 936 ≈ 6 · 10⁸
  fraction operations on BigInts: seconds to minutes in node.
- **Sparse elimination.** Each row has at most three entries, and eliminating keeps them
  short. A Python version takes 0.1 s. That is the plain code (section 15).

**The certificate.** X = v follows from the equations A·z = r exactly when the row "1·X" is a
combination of the rows: weights y with Aᵀy = e_X. Then X = y·r. The weights are rationals.
Times their common denominator L, they are integers. On the input, L = 32, 619 weights are
non-zero, the largest is 256 in absolute value, and 310 are negative. **Checking** them means
adding up 619 weighted rows name by name and looking at what is left: L·X and nothing else.
That is linear in the size of the combination. **Finding** them is an elimination. As in part 1,
the program checks a witness instead of searching for one.

## 11. Instructions as equations, with multiplication as a parameter

Per axis, an instruction is "terms + constant = 0":

| instruction | equation |
|---|---|
| `n is at p` | n − p = 0 |
| `n is dx,dy from m` | n − m − d = 0 |
| `n is between a and b` | 2n − a − b = 0 |

```fable
data Term { MkTerm(n : Name, plus : Nat, minus : Nat) }

function termsOf(i : Instr) -> List<Term> = switch i {
  At(n, p) => Cons(MkTerm(n, S(Z), Z), Nil);
  From(n, dx, dy, m) => Cons(MkTerm(n, S(Z), Z), Cons(MkTerm(m, Z, S(Z)), Nil));
  Between(n, a, b) => Cons(MkTerm(n, S(S(Z)), Z), Cons(MkTerm(a, Z, S(Z)), Cons(MkTerm(b, Z, S(Z)), Nil)));
}
```

A coefficient is a pair of naturals, plus and minus: the integer plus − minus. Why not an
`Int`? Because of what the release's checker can do with `Int`. It normalizes **linear**
expressions: `cong((z : Int) => 2 * z + 1, ih)` meets `(2 * a + 1) + (2 * b + 1) + 1` with no
lemma (part 1's `addExact`). But a product of two unknowns is an opaque atom. `k * (a + b)`
is not `k * a + k * b` for an unknown `k`, and the release has no lemma that says so (no
`fable:intprops`). The combination multiplies unknown coefficients by unknown coordinates all
the time.

So multiplication by a natural is a **parameter** with two laws, and every lemma is stated for
any `mul` that satisfies them:

```fable
function termVal(mul : (Nat, Int) -> Int, ax : Axis, w : (Name) -> Pos, t : Term) -> Int = switch t {
  MkTerm(n, a, b) => mul(a, at(ax, w, n)) - mul(b, at(ax, w, n));
}

function Step(mul : (Nat, Int) -> Int) -> Type = (j : Nat, v : Int) -> Id<Int>[mul(S(j), v), v + mul(j, v)]
function Zero(mul : (Nat, Int) -> Int) -> Type = (v : Int) -> Id<Int>[mul(Z, v), 0]

function times(k : Nat, v : Int) -> Int = switch k { Z => 0; S(j) => v + times(j, v); }
erased function timesStep(j : Nat, v : Int) -> Id<Int>[times(S(j), v), v + times(j, v)] = Refl
erased function timesZero(v : Int) -> Id<Int>[times(Z, v), 0] = Refl
```

`mul(k, x)` is a neutral application of a variable. The normalizer treats it as an atom, and
everything stays linear in those atoms. The real multiplication `times` satisfies both laws by
computation. Distributivity and associativity with `natAdd`/`natMul` (`mAdd`, `mMul`, `mSub`,
`mSum`, `mZero`) follow from the laws by induction on the natural.

There is a second reason not to use `times` directly. A type with two `times` calls stuck on
the same unknown natural, like `times(j, u) + times(j, v)` or `Id<Int>[times(S(k), a), times(S(k),
b)]`, sends the checker into a loop: `budget error: definitions force too deeply (force budget
103)`. It happens even for `c : Cancel(times)` returned as itself. A larger `--force-depth`
only ends in a stack overflow. With `mul` abstract, the atoms don't unfold, and the problem
can't arise.

## 12. Proof by linear combination

Most of the proofs in `part2.fab` use one idiom:

```fable
erased function toZero<a : Int, b : Int>(e : Id<Int>[a, b]) -> Id<Int>[a - b, 0] = cong((z : Int) => z - b, e)
erased function fromZero(a : Int, b : Int, e : Id<Int>[a - b, 0]) -> Id<Int>[a, b] = cong((z : Int) => z + b, e)

erased function plus<a : Int, b : Int, c : Int, d : Int>(e1 : Id<Int>[a, b], e2 : Id<Int>[c, d]) -> Id<Int>[a + c, b + d] =
  switch e1 { Refl => switch e2 { Refl => Refl; }; }
erased function minus<a : Int, b : Int, c : Int, d : Int>(e1 : Id<Int>[a, b], e2 : Id<Int>[c, d]) -> Id<Int>[a - c, b - d] =
  switch e1 { Refl => switch e2 { Refl => Refl; }; }
```

These four, the laws of `mul` below (`mAdd`, `mMul`, `mSub`, `mSum`, `mZero`), `Step`, `Zero`,
`times` and `Cancel` are in the repository's library, [`lib/linear.fab`](../../lib/linear.fab), for
later days to import.

To prove G₁ = G₂, write each known equation as "difference = 0", add and subtract them, and
pass the sum to `fromZero(G₁, G₂, …)`. The checker normalizes both sides and compares. The
combination has to be right, but no ring lemma is called and no rewriting is done. For example,
the induction step of (a + b)·x = a·x + b·x:

```fable
erased function mAdd(mul : (Nat, Int) -> Int, st : Step(mul), zr : Zero(mul), a : Nat, b : Nat, x : Int)
    -> Id<Int>[mul(natAdd(a, b), x), mul(a, x) + mul(b, x)] = switch a {
  Z => fromZero(mul(b, x), mul(Z, x) + mul(b, x), toZero(sym(zr(x))));
  S(j) => fromZero(mul(S(natAdd(j, b)), x), mul(S(j), x) + mul(b, x),
    minus(plus(toZero(st(natAdd(j, b), x)), toZero(mAdd(mul, st, zr, j, b, x))), toZero(st(j, x))));
}
```

When the combination is wrong, the error shows both sides as sums of atoms, so the mismatch can
be read off. A first draft of `one` (the coefficient 1 read as an integer) added the `Zero` law
twice too many:

```
type error: cannot unify Id<Int>[mul(S(Z), x)-(x+mul(Z, x))+mul(Z, x)-0+mul(Z, x)-0, 0]
                    with Id<Int>[mul(S(Z), x)-mul(Z, x)-x, 0]
```

The left side has two extra `+mul(Z, x)`. Dropping both `zr` terms fixes it, and so does
flipping a `plus` to `minus` when a sign is the problem.

**From `fits` to the equation.** `fitGap` proves that a fitting world satisfies its
instruction's equation, on each axis. It is where `termsOf` and `konst` meet the
specification, so a wrong coefficient or a wrong sign there is a type error (variants 5 and 6
below):

```fable
erased function fitGap(mul : (Nat, Int) -> Int, st : Step(mul), zr : Zero(mul), ax : Axis, w : (Name) -> Pos, i : Instr)
    -> (h : IsTrue(fits(w, i))) -> Id<Int>[evalTerms(mul, ax, w, termsOf(i)) + konst(ax, i), 0] = switch i {
```

`shift` and `halfway` unfold to a `switch` on two optional coordinates. The lemmas `lands` and
`halves` state the step once, for a helper `pairUp(ox, oy)` with the coordinates as
variables, and split on them with the hypothesis in the goal (part 1's goal lambda):

```fable
erased function landsX(ox : Option<Bits>, oy : Option<Bits>, p : Pos, v : Int)
    -> (h : IsTrue(holds(pairUp(ox, oy), p))) -> (mv : Means(v, ox)) -> Id<Int>[toInt(p.x), v] = switch ox {
  None => (h) => (mv) => switch h { };
  Some(x) => switch oy {
    None => (h) => (mv) => switch h { };
    Some(y) => (h) => (mv) => trans(sym(cong((q : Pos) => toInt(q.x), posSound(MkPos(x, y), p, h))), mv);
  };
}
```

`Means` and `HalfOk` are part 1's statements of what `move` and `half` compute. `fitGap`
passes `move(w(m).x, dx)` and `move(w(m).y, dy)` for `ox`, `oy`, and the checker accepts
`holds(shift(w(m), dx, dy), w(n))` as `holds(pairUp(…), w(n))` by unfolding.

## 13. Adding up the certificate

An entry is an instruction of the document, with its `Elem` proof (part 1's `listedAll`), and
its weight p − q:

```fable
data Entry(ins : List<Instr>) { MkEntry(i : Instr, erased given : Elem[i, ins], p : Nat, q : Nat) }
```

`combine` adds p − q times each instruction's terms into an association list with one term
per name. `insertAt` merges by `nameEq`, and `reduce` cancels the common part of plus and
minus, so a name that cancels reads `MkTerm(n, k, k)`:

```fable
function insertAt(n : Name, a : Nat, b : Nat, acc : List<Term>) -> List<Term> = switch acc {
  Nil => Cons(MkTerm(n, a, b), Nil);
  Cons(h, rest) => switch h {
    MkTerm(m, c, d) => nameEq(m, n) ? keep(reduce(m, natAdd(c, a), natAdd(d, b)), rest) : Cons(h, insertAt(n, a, b, rest));
  };
}
```

`keep` drops a term that cancelled to 0 − 0 (its lemma `keepOk` is `Refl` in each case: the
two `mul(Z, x)` atoms cancel in the normal form). So the list holds only the names still in
play. On a chain of `from`s that is two names, and without `keep` it grew to the whole chain.

The run-time test reads the combined list:

```fable
function onlyAt(x : Name, c : Nat, ts : List<Term>) -> Bool = switch ts {
  Nil => natEq(c, Z);
  Cons(t, rest) => switch t {
    MkTerm(n, a, b) => natEq(a, b) ? onlyAt(x, c, rest) : both(nameEq(n, x), both(natEq(b, Z), both(natEq(a, c), onlyAt(x, Z, rest))));
  };
}
```

Every term cancels (`keep` has dropped most of them already), except exactly one: x's, with
coefficient c − 0. After x is found, the
rest is read with c = 0, so a second, uncancelled term for x fails the test.

Each function comes with a lemma saying what it computes **in any world**:

| function | lemma |
|---|---|
| `insertAt(n, a, b, acc)` | `insertOk`: worth a·n − b·n plus what acc was worth |
| `scaleTerm(p, q, t)` | `scaleOk`: worth p·t − q·t |
| `addAll(p, q, ts, acc)` | `addAllOk`: acc plus p·ts − q·ts |
| `combine(ins, es, acc)` | `combineOk`: in a world that fits the entries, the result plus the weighted constants is worth acc |
| `onlyAt(x, c, ts)` | `onlyOk`: ts is worth c·x |

**Splitting on a computed `Bool`.** `insertOk` must split on `nameEq(m, n)`, an expression,
and `if` refines only variables. The helper `insertBy` takes the test as a variable `s` with
the equation `e : Id<Bool>[nameEq(m, n), s]`, and `insertOk` calls it with `nameEq(m, n)` and
`Refl`. Inside, `if (s)` refines the goal's `s ? … : …`. On the true side, `idIsTrue(…, e)` (`lib/prop.fab`)
gives `IsTrue(nameEq(m, n))`, `nameSound` turns it into m = n, and `cong` moves n's coefficient
onto m:

```fable
erased function insertBy(mul : (Nat, Int) -> Int, st : Step(mul), zr : Zero(mul), ax : Axis, w : (Name) -> Pos,
    n : Name, a : Nat, b : Nat, m : Name, c : Nat, d : Nat, rest : List<Term>, s : Bool, e : Id<Bool>[nameEq(m, n), s],
    ih : Id<Int>[evalTerms(mul, ax, w, insertAt(n, a, b, rest)), mul(a, at(ax, w, n)) - mul(b, at(ax, w, n)) + evalTerms(mul, ax, w, rest)])
    -> Id<Int>[evalTerms(mul, ax, w, s ? keep(reduce(m, natAdd(c, a), natAdd(d, b)), rest) : Cons(MkTerm(m, c, d), insertAt(n, a, b, rest))),
               mul(a, at(ax, w, n)) - mul(b, at(ax, w, n)) + evalTerms(mul, ax, w, Cons(MkTerm(m, c, d), rest))] {
```

`onlyOk` uses the same device for `natEq(a, b)` (`onlyBy`).

## 14. Two worlds, and the one step the release can't prove

Sections 12 and 13 give, for any world w that fits the entries, c·X(w) + C = 0, where C is the
weighted sum of the instructions' constants (`oneWorld`). We never compute C. The plain code's
world w0 fits the entries too, so c·X(w0) + C = 0, and subtracting gives:

```fable
erased function twoWorlds(mul : (Nat, Int) -> Int, st : Step(mul), zr : Zero(mul), ax : Axis, w : (Name) -> Pos, w0 : (Name) -> Pos,
    ins : List<Instr>, es : List<Entry(ins)>, x : Name, c : Nat)
    -> (fit : IsTrue(fitsAll(ins, w, es))) -> (fit0 : IsTrue(fitsAll(ins, w0, es))) -> (only : IsTrue(onlyAt(x, c, combine(ins, es, Nil))))
    -> Id<Int>[mul(c, at(ax, w, x)), mul(c, at(ax, w0, x))] =
  (fit) => (fit0) => (only) => fromZero(mul(c, at(ax, w, x)), mul(c, at(ax, w0, x)),
    minus(toZero(oneWorld(mul, st, zr, ax, w, ins, es, x, c)(fit)(only)), toZero(oneWorld(mul, st, zr, ax, w0, ins, es, x, c)(fit0)(only))))
```

So w0 does two jobs. It shows that the instructions used have a solution, so the claim isn't
empty. And it stands in for the constant, which would otherwise need the weighted sum of 619
constants computed in the type.

What's left is to divide by c. That needs integer cancellation, (k + 1)·d = 0 only for d = 0,
and the release can't prove it: it has no order or cancellation axioms for `Int`, and the
normalizer can't do it. So it is a hypothesis, stated against zero so that `times` appears once
in it (section 11):

```fable
function Scaled(mul : (Nat, Int) -> Int, ins : List<Instr>, used : List<Entry(ins)>, x : Name, c : Nat, v : Pos) -> Type =
  (ax : Axis, w : (Name) -> Pos, ok : IsTrue(fitsAll(ins, w, used))) -> Id<Int>[mul(c, at(ax, w, x) - toInt(coord(ax, v))), 0]

function Cancel(mul : (Nat, Int) -> Int) -> Type = (k : Nat, d : Int, e : Id<Int>[mul(S(k), d), 0]) -> Id<Int>[d, 0]

data Answer(ins : List<Instr>, x : Name) {
  MkAnswer(v : Pos, erased k : Nat, erased used : List<Entry(ins)>, erased w0 : (Name) -> Pos,
           erased fit0 : IsTrue(fitsAll(ins, w0, used)), erased at0 : Id<Pos>[w0(x), v],
           erased scaled : Scaled(times, ins, used, x, S(k), v),
           erased pinned : (c : Cancel(times)) -> ForcedBy(ins, used, x, v),
           erased forced : (c : Cancel(times)) -> Forced(ins, x, v))
}
```

Read the fields as the claims:

- `scaled`, **with no hypothesis**: in every world that fits the instructions used,
  (k + 1)·(X − v) = 0, with `times` as the multiplication.
- `pinned` and `forced`, **given cancellation**: every such world puts X at v, and so does
  every world that fits the whole document. `everywhere` gets the second from the first: each
  entry's `Elem` proof says its instruction is in the document, and `fitsOfElem` takes it out
  of `allFit`.
- `w0`, `fit0` and `at0`: a world in natural numbers that fits the instructions used and puts X
  at v.

The trusted step is in the type, where `fable check` keeps it honest. Remove it from the
construction (variant 8) and the field no longer type-checks:
`cannot unify Scaled(times, ins, used, x, S(k), v) with ForcedBy(ins, used, x, v)`.

A note on the field types. Why store `forced` at all, when `everywhere` turns `pinned` into
it? Because handing an applied field on, `everywhere(ins, a.used, x, a.v, a.pinned(c))`, is
refused: ``totality error: `pinned` is applied inside a value handed at … but is not a named
definition (a parameter, a projected local, …)``. In an erased position the checker won't
apply a function it can't look up when the result is a Π type into a proposition: it can't
see that the function terminates. The eta-expanded `(ax, w, ok) => a.pinned(c)(ax, w, ok)`
is accepted. Storing the consequence as its own field is simpler for a reader of the type.
Both fields are stated at `times`, not for every `mul`, which keeps them clear of the checker
loop of section 11 and reads better.

**Existence only for the instructions used.** Why not a world that fits the whole document?
Because the whole document has none in natural numbers: the system forces
KGP − MPKPWJ = 179.5 on x. Half-integer points are fine for the puzzle and irrelevant to X,
but our `Pos` holds naturals. So `fit0` covers the 619 instructions the weights use, and the
plain code checks that the whole document is consistent over the rationals (a refusal
otherwise, not a certificate).

**The read-out, pinned.** `coordinates` turns the answer into text, and nothing proves it
right. Our example's whole certified answer is built at compile time, with every proof
computed by the checker, and the read-out is checked on it:

```fable
const exAnswer : Answer(exIns, exX) = certified(exIns, exEntries, exX, S(Z), exWorld, pt(16, 6), trivial, Refl, trivial);

const exReadOut : IsTrue(eq(coordinates(exIns, exX, exAnswer), "16,6")) = trivial;
```

A read-out with x and y swapped, a wrong weight in `exEntries` or a wrong point in `exWorld`
each fails to compile (variants 11 to 13).

## 15. The plain algorithm: sparse Gauss-Jordan elimination

Not trusted. The rationals are BigInt fractions in lowest terms (`data Rat`, `gcd` from
`fable:int`), so nothing overflows. A row is a `HashMap<Int, Rat>`, with names (or
instructions) as keys from 0, and the right-hand sides at keys −1 and −2, so one routine
eliminates both systems:

- **The weights.** The transposed system: one row per name, one column per instruction, the
  right-hand side 1 in X's row. After elimination each pivot row holds a pivot weight, the
  free weights set to 0. If a row reduces to "0 = 1", X is not pinned
  (`X is not pinned down: …`).
- **The world.** The rows the weights use, eliminated again. Pivots with coefficient ±1 are
  preferred, which keeps most values whole. The free names start at 12000 (every coordinate
  stays positive on the input). Then a **parity repair**: while some pivot's value is a
  fraction, one free name in its row moves by one. On the input there are 112 free names, and
  one repair is needed (a pivot row with ½ on a free name).
- **Consistency.** All rows, with their right-hand sides: a row that reduces to "0 = r" with
  r ≠ 0 means the instructions contradict each other. This is a refusal, not part of the
  certificate.

**Full reduction, with an index.** Gauss-Jordan clears each new pivot from every earlier pivot
row. The first version found those rows by scanning all of them. That is quadratic in the
rank: 0.2 s on the input, but 5.2 s on ten renamed copies of it (9,360 names). `uses` maps a
name to the pivot rows that mention it, and keeps a row listed after its entry cancels (it
is skipped then). With the index, the renamed ×10 takes about 0.6 s.

**Choosing the pivot: fill-in.** A chain of 3,000 `from` steps still took 15 s. The pivot was
the smallest key, so in `Q0 − Q1 = d` it was Q0. Every earlier pivot row that mentioned Q0
then got Q1 instead, and the next row moved them all on to Q2. Each row touched all earlier
ones: O(n²) updates. This is *fill-in*, the classic problem of sparse elimination. The
standard cure is a Markowitz-style rule: pick the name that the fewest pivot rows mention
(`fills`, a count per name kept next to `uses`), since each of those rows must be updated. On
the chain that is always the new name, mentioned by no row. The first version of the rule
counted by walking the `uses` list, which on a chain grows by one per row. That was quadratic
again (1.5 s per elimination at 20,000 steps) until the count got its own map. Now: 0.25 s for
3,000 steps, 1.2–1.4 s for 20,000 (part 1: about 1 s).

**A pitfall: zeros must go.** `X is between X and X` is 2X − X − X = 0, which says nothing.
The first `equations` stored its right-hand side 0 as an entry, so the row reduced to
"0 = 0 (stored)" and was counted as a contradiction. `store` drops a coefficient that becomes
zero, and every write goes through it (`cases/x-free`).

**What it costs.** With n instructions, N names, E entries (instructions used), and T ≤ 3
terms per instruction:

| step | cost | on the input |
|---|---|---|
| parse, `systemOf` | O(n) | 824 rows, 936 names |
| three eliminations (plain) | sparse; rows stay short | with parsing, about 0.1 s |
| `listedAll` | O(n) | |
| `combine` | O(E · T · names in play) | 619 entries; `keep` drops cancelled names |
| `onlyAt` | O(names in the list) | |
| `fitsAll` | O(E · (log N · name length + log C)) | 619 instructions |

The certificate's merge pass is linear in the names still in play, so it is quadratic only
when many names stay uncancelled at once. Here the whole certificate (`listedAll`, `combine`,
`onlyAt`, `fitsAll`) costs about 0.09 s, measured by stopping a variant right after the
eliminations. `fitsAll` is written `fits(w, i) ? fitsAll(…) : false`, not with `both`, so that
it compiles to a loop (`both(a, b)` unfolds to the same ternary, so the proofs don't change).
One more limit: weights are unary naturals. L = 32 is cheap, but a chain of k nested
`between`s gives L = 2^k, which would be out of reach at k ≈ 30. Binary naturals with proven
`mul` laws would lift that.

Both bundles take 0.16–0.2 s on the input, about 0.25 s on the input repeated ×3, about 0.45 s
×10, about 0.55 s on ten renamed copies (a 9,360-name system, X still in the first copy), and
1.2–1.4 s on a chain of 20,000 `from` steps, where every step is in the certificate.
`fable run` takes about 7 s, nearly all of it the checker, which evaluates `exAnswer` among
other things.

## Running part 2

```
fable run 2026/day07/part2.fab 2026/day07/cases/x-example        # 16,6 (our own example)
fable run 2026/day07/part2.fab 2026/day07/input                  # 14327,13754
fable run 2026/day07/part2.fab -- 2026/day07/example SHOVEL      # 10185,13797: part 1's answer, by elimination
scripts/run.sh 2026 7 2                                          # both JavaScript builds, with timings
```

A second argument names another target. With SHOVEL, part 2 finds part 1's answers on the
example and on the input (10475,11012) by an entirely different route: elimination and a
linear certificate instead of a worklist and a derivation. `example.args` makes the build
script run the example that way.

The cases for part 2 (part 1's cases mostly give `refused: no instruction mentions X`):

| case | what | result |
|---|---|---|
| `x-example` | the example above: a cycle, scale 2 | `16,6` |
| `x-scale-three` | two `between`s around X: 3X = A + 2C, scale 3 | `3,2` |
| `x-free` | X only relative to Y, and two lines that say nothing (`X is between X and X`) | `X is not pinned down: …` |
| `x-half` | X halfway between 1,0 and 2,0 | `refused: no world in natural numbers found …` |
| `x-negative` | X at −2,5 | `refused: no world in natural numbers found …` |
| `x-conflict` | two different places for X | `refused: the instructions contradict each other` |
| `target-not-a-name` | target `x1` | `refused: the target is not a name` |

`x-half` and `x-negative` are refusals by design: X *is* pinned, at 1.5,0 and at −2,5, but our
worlds are natural, so no natural world fits and the answer would be empty.

## Try breaking part 2

Variants in the scratchpad, each a small change to `part2.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `onlyAt` accepts at the end without checking that x was found: `Nil => true` | checker | `cannot unify IsTrue(onlyAt(x, c, Nil<Term>)) with IsTrue(natEq(c, Z))` |
| 2 | `onlyAt` doesn't check the name: `both(true, …)` for `nameEq(n, x)` | checker | in `onlyBy`: `cannot unify IsTrue(both(true, both(natEq(b, Z), …))) with IsTrue(both(nameEq(n, x), …))` |
| 3 | `onlyAt` doesn't check x's coefficient | checker | in `onlyBy`, likewise |
| 4 | `fitsAll` skips the instruction's own `fits` | checker | in `combineOk`: `cannot unify IsTrue(fitsAll(ins, w, Cons<Entry(ins)>(MkEntry(ins, i, given, p, q), rest))) with IsTrue(both(fits(w, i), fitsAll(ins, w, rest)))` |
| 5 | `termsOf`: `between` with coefficient 1 for n | checker | in `fitGap`: `cannot unify Id<Int>[mul(S(S(Z)), at(ax, w, n))-…` |
| 6 | `konst`: the `from` constant with the wrong sign | checker | in `fitGap`, likewise |
| 7 | `reduce` drops one side's S when cancelling | checker | in `reduceOk`: `cannot unify Id<Int>[termVal(mul, ax, w, reduce(n, i, j)), …] with …` |
| 8 | `forced` built from `Scaled`, skipping `Cancel` | checker | `cannot unify Scaled(times, ins, used, x, S(k), v) with ForcedBy(ins, used, x, v)` |
| 9 | `insertAt` merges without adding the new coefficient | checker | in `insertOk` |
| 10 | the scale passed as L instead of L − 1 (c = L + 1) | certificate | `refused: no certificate (…)` on the example and the input |
| 11 | `coordinates` prints y,x | checker, by the example | `cannot unify Truth with IsTrue(eq(coordinates(exIns, exX, exAnswer), "16,6"))` |
| 12 | a wrong weight in `exEntries` | checker | `cannot unify Truth with IsTrue(onlyAt(exX, S(S(Z)), combine(exIns, exEntries, Nil<Term>)))` |
| 13 | a wrong point in `exWorld` | checker | `cannot unify Truth with IsTrue(fitsAll(exIns, exWorld, exEntries))` |
| 14 | the weights with the wrong sign | certificate | `refused: no certificate (…)` |
| 15 | the world with x and y swapped | certificate | `refused: no certificate (…)` |
| 16 | entries for the first and last instructions dropped | certificate | `refused: no certificate (…)` |
| 17 | no parity repair | nothing needed / certificate | the example still gives `16,6`; the input is refused (`no world in natural numbers …`) |

Variants 1–9 attack the test or the proof: each is a **type error**. Variants 10 and 14–16
are bugs in the untrusted plain code, and the program refuses. Variant 17 is half harmless:
the example's world is whole without repair, and on the input the fractional world is caught
before it reaches the certificate. The free names' starting value is harmless too (20000
instead of 12000 gives the same answer). Any fitting world will do, since `twoWorlds` makes X
the same in all of them.

## What is *not* proven in part 2

Everything listed for part 1 still holds (parsing, the compiler, node, and part 1's own
specification functions `shift`, `halfway`, `posEq`). In addition:

- **Integer cancellation**, (k + 1)·d = 0 ⇒ d = 0, the hypothesis `Cancel(times)` in the
  answer's type. It is a fact about the integers, but the release 0.48.0 has no order or
  cancellation axioms for `Int`, and its normalizer handles only linear arithmetic. Without
  it, what is proven is `scaled`: every fitting world has L·(X − v) = 0 with L = 32.
- **The specification is trusted**: that `fits` is what the three sentences say (it is part 1's
  arithmetic, read as conditions) and that `Forced` is what "the coordinates of the X" means.
  The equations (`termsOf`, `konst`) are *not* trusted: `fitGap` proves them against `fits`.
- **Natural worlds.** A world puts every name at natural coordinates (part 1's `Pos`), so
  `Forced` says nothing about worlds with negative or half-integer points. The same weights
  pin X there too, but our types can't state it. It matters: the whole document has no natural
  world (KGP − MPKPWJ = 179.5), so `forced`, which is about worlds fitting *all* instructions,
  is about an empty set of natural worlds on our input. The content is in `pinned` and
  `w0`: the instructions the weights use have a natural world, and in every such world X is at
  v. That the whole document is consistent over the rationals is checked by plain code (a
  refusal if not), not certified.
- **The read-out**: `coordinates` is checked on the example (`exReadOut`), not proven.
- **`times` is the multiplication.** The lemmas hold for any `mul` with the two laws, and
  `times` satisfies them by `Refl`. That `times(k, v)` is k·v is its definition.
