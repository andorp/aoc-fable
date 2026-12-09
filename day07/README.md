# Day 7: Lava Flows. Following instructions, as a derivation

**Puzzle.** A document lists 2-D locations, each named by capital letters, in three kinds of
sentence: `X is at 123,456`, `Y is -2,+8 from X` and `Z is between X and Y` (exactly halfway).
Following the instructions "as necessary", where is the SHOVEL? In the example, the SHOVEL is
halfway between F and C. C is a step from D, D is halfway between E and B, and B is a step from
A. That puts the SHOVEL at **10185,13797**.

Our input has 824 lines and 633 names. A short Python script repeats passes until nothing
changes. It places 234 names, the SHOVEL at **10475,11012**, and every placement it makes agrees
with every instruction it can evaluate. It also shows what the puzzle means by "a lot of extra
unrelated instructions":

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
  `fable:prop`. We write our own `andL`/`andR`/`mp`, and compare numbers as `Bits` (section 3).
- Constructors taking their data parameters implicitly. In the release they are explicit:
  `MkAnswer(ins, p, …)`, `Drop(ins, s)`, `ByAt(ins, given)`.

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

So the specification computes on **binary naturals**, least significant bit first:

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
    MkPos(bx, by) => (h) => posSame(ax, bx, ay, by, bitsSound(ax, bx, andL(bitsEq(ax, bx), bitsEq(ay, by))(h)),
                                    bitsSound(ay, by, andR(bitsEq(ax, bx), bitsEq(ay, by))(h)));
  };
}
```

The release has no `andL`/`andR` in `fable:prop`, so we write them. We state them in the same
curried, goal-lambda form, so that they compose with the lemmas that need it:

```fable
erased function andL(a : Bool, b : Bool) -> (h : IsTrue(both(a, b))) -> IsTrue(a) {
  if (a) { return (h) => trivial; } else { return (h) => switch h { }; }
}
```

`both(a, b)` is `a ? b : false`, not `a && b`. In the release, `IsTrue(false && b)` doesn't
reduce to `Absurd` while `b` is unknown, so `switch h { }` is refused (`coverage error: empty
switch: …`). `both(false, b)` reduces. Using `both` everywhere a proof splits a conjunction
avoids the problem. With `both`, `if (a)` refines a hypothesis `h : IsTrue(both(a, b))` as
well, so the uncurried `andL(a, b, h)` with `return switch h { }` also checks. Our first draft
used `&&`, and it failed. We blamed `if` for that, until a two-line test showed that `&&` was
the cause.

## 5. The specification: derivations

First, "an instruction **of the document**". A Bool `elem(i, ins)` would need a sound equality
on instructions, which contain names, so we use a membership *proof*. It says *where* the
instruction is, with no equality test:

```fable
prop Elem[x : Instr, xs : List<Instr>] {
    Here<x : Instr, t : List<Instr>>() -> Elem[x, Cons(x, t)]
  | There<x : Instr, y : Instr, t : List<Instr>>(later : Elem[x, t]) -> Elem[x, Cons(y, t)]
}
```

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
    andR(true, holds(m(n1), p1))(stepOf(rel, m, At(n1, p1), ins, given, c, r));
  ByFrom<n1, dx, dy, k, q, p1>(given, start, moved) => (r) =>
    fromStep(m(n1), m(k), q, dx, dy, p1)(
      agrees(rel, m, ins, c, k, q, start)(andL(rel(k), settlesFrom(m(n1), m(k), dx, dy))(stepOf(rel, m, From(n1, dx, dy, k), ins, given, c, r))))(
      andR(rel(k), settlesFrom(m(n1), m(k), dx, dy))(stepOf(rel, m, From(n1, dx, dy, k), ins, given, c, r)))(moved);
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
equation is the same trick, once and for all:

```fable
erased function transport<x : Pos, y : Pos>(P : (Pos) -> Prop, e : Id<Pos>[x, y]) -> (h : P(x)) -> P(y) = switch e { Refl => (h) => h; }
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

**Every instruction with its `Elem` proof**, in one loop. `Suffix(xs)[t]` says that t is xs
with some head elements dropped. The walk carries an erased `Suffix` proof, and `widen` turns
"x is the head of the suffix" into "x is in xs":

```fable
function listedAll(erased ins : List<Instr>, t : List<Instr>, erased s : Suffix(ins)[t], acc : List<Listed(ins)>) -> List<Listed(ins)> = switch t {
  Nil => acc;
  Cons(i, rest) => listedAll(ins, rest, Drop(ins, s), Cons(MkListed(ins, i, widen(ins, i, t, s)(Here)), acc));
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
  whenTrue(nameEq(s.n, want), (ok) => Some(MkFound(ins, want, s.p, relocate(ins, s.n, want, s.p, nameSound(s.n, want, ok))(s.d))), None)
```

This is why names had to be structural (section 4): without a sound `nameEq`, the derivation of
"some name the plain code called 17" couldn't become a derivation of X.

**Each rule checks its own condition.** `viaFrom` computes `shift(start.p, dx, dy)`. This is
the specification's arithmetic, on the derivation's own points, not on the plain code's
numbers. It checks `holds(…)` with `whenTrue` and builds `ByFrom(ins, given, start.d, ok)`.

**The model and the test.** `modelOf` collects the relevant names (a search backwards from the
SHOVEL over "is a source of"), converts each plain point to `Bits` (refusing a negative one),
sorts them by a structural order on names (`nameCmp`) and builds a balanced `Tree` by halves.
`certify` runs `allClosed` and `relevantIn(t, shovel)`, and then assembles the answer:

```fable
function certify(ins : List<Instr>, t : Tree, d : Derived(ins)) -> Option<Answer(ins)> =
  whenTrue(allClosed((n : Name) => relevantIn(t, n), (n : Name) => pointIn(t, n), ins), (closed) =>
    whenTrue(relevantIn(t, shovel), (rs) => switch expect(ins, shovel, d) {
      None => None;
      Some(f) => Some(MkAnswer(ins, f.p, f.d,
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
fable run day07/part1.fab day07/example     # 10185,13797
fable run day07/part1.fab day07/input       # 10475,11012
scripts/run.sh 7 1                          # both JavaScript builds, with timings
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
  (`digits`) and as its `Bits` (`bitsOf`), and every name is capital letters and spells back as
  its text (`parseName`).
  From that last check, "different names get different `Name`s" follows because `nameText` is a
  function: two texts that spell back from one `Name` are equal. The step is about `String`
  equality, which the release can't reason about, so it stays a sentence.
- **The compiler and node.**

The plain algorithm (the worklist, the reasons, the order, the model's points, the relevant set,
the search tree) is not trusted: a bug in it gives a refusal (variants 8 and 9).
