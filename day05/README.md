# Day 5: Rhythmic Factory. A complete enumeration, certified by a closure test

**Puzzle.** A microwave's screen shows 0. Its buttons append digits (`[3]`), multiply (`[*9]`),
divide and round down (`[/2]`), replace a digit everywhere (`[1->9]`), switch to the octal digits
(`[oct]`), or delete the last digit (`[bksp]`). Find every number reachable in **at most three
presses**, and add them up, each distinct number once. The example `[9] [*9] [/2] [1->9] [oct]
[bksp]` reaches 22 numbers, which sum to 4268. A few lines of Python (all sequences, a set) give
**23055** for our input: 87 numbers.

**Plan.**

1. Write each button down as a function on the displayed value, as literally as the puzzle puts
   it: digits are appended, replaced and deleted on the decimal *text* of the value.
2. State the answer as a list of numbers with three properties: each one is **reachable** (it
   carries the presses that reach it), **every** reachable number is listed, and **none** is
   listed twice. Then the list is the set, and its sum is the answer.
3. "Every reachable number is listed" talks about every sequence of presses: a Π type. We don't
   run it. We run a **local** test instead: the list is closed under one more press, with a
   budget of presses left. Then we **prove** in FableScript that the test implies the Π type.
4. Find the list fast with a breadth-first search, by levels, with a hash set.

Today's ideas:

- **Soundness, completeness, uniqueness.** Day 4 certified a minimum (a witness and "nothing
  shorter"). Today it is a *set*: a witness per element for "only reachable numbers", a Π type
  for "all reachable numbers", and a `Bool` for "no repeats".
- **Completeness by closure, proven by induction.** "Closed under a step" is checked per
  element, n presses each, instead of per sequence (n³ of them). The proof that it covers every
  sequence is an induction on the presses, with a budget. It is the same argument that makes a
  BFS correct, here written down once and checked.
- **Totality by representation.** The textbook octal conversion divides by 8, and the checker
  can't see that it stops. Octal digits as an 8-constructor type, and Horner's rule over the
  decimal digits, give a conversion that is structural. A short proof shows that it keeps the value.

The code is in [`part1.fab`](part1.fab). Hitchhiker sections: §5 (refinement by `switch`), §6
(indexed families, projections), §7 (Π types), §9 (`Prop`, `IsTrue`), §23 (erasure), §24
(totality, `decreasing`), §28 (`fable:hashset`, `fable:intprops`).

## 1. Reading the puzzle as a specification

The question is "the sum of every number reachable in at most three button presses". Taken
literally, it asks for the sum over a **set** R: the numbers `run(presses)` for each sequence of
at most three presses, starting from 0. To certify a sum over a set, we need the set itself, as a
list L with:

- **sound**: every element of L is in R. A witness per element: its presses, which we run;
- **complete**: every element of R is in L. "For every sequence of ≤ 3 presses …", a Π type;
- **distinct**: no element twice in L ("counting each distinct number only once").

Then the sum of L *is* the sum over R, by definition. No argument is needed beyond that.

What the puzzle leaves open, and what we do about it:

- A token that is none of the six buttons, a number with a sign or a leading zero (`[07]`), an
  empty side (`[1->]`), and `[/0]` are refused by the parser (`cases/`).
- `[A->0]` can make a leading zero ("10" becomes "00"). We read the screen as a number, so that
  is 0 (`cases/replace-makes-zero`). Our input replaces with 9 only.
- An empty input is a microwave without buttons: only 0 is reachable, and the answer is 0.

## 2. The buttons, literally

The specification of a press works on the text of the value, the way the puzzle describes it:

```fable
// Challenge: "[A]: When pressed, appends A to the displayed value. (If the
// displayed value was 0, it is replaced with A instead.)"
function appendSpec(v : Int, a : Int) -> Int =
  v === 0 ? a : parseIntStr(strcat(showInt(v), showInt(a)))

// Challenge: "[A->B]: When pressed, replaces all instances of A in the
// displayed value with B." Cut the text at every A, glue it back with B.
function replaceSpec(v : Int, a : Int, b : Int) -> Int =
  parseIntStr(joinWith(showInt(b), stringSplit(showInt(v), showInt(a))))
```

```fable
function press(b : Button, v : Int) -> Int = switch b {
  Append(a) => appendSpec(v, a);
  Times(a) => v * a;
  Divide(a) => ediv(v, a);
  Replace(a, c) => replaceSpec(v, a, c);
  Oct => octSpec(v);
  Bksp => bkspSpec(v);
}
```

`ediv` (`fable:int`) is Euclidean division: for a positive divisor it rounds *down*, whatever
the sign. `Int`'s own `/` truncates toward zero, which is only the same for non-negative values.

`press` will stand inside a type (`IsTrue(… press(…) …)`), so it must be **total** (§24), and so
must everything it calls. Before writing the solution we put each library helper into a type
and ran `fable check`: `showInt`, `parseIntStr`, `strcat`, `substr`, `strlen`, `joinWith`,
`stringSplit` and `ediv` are all accepted. That makes it possible to check the puzzle's own
examples **at compile time**:

```fable
const examplesCompile : IsTrue(press(Append(3), 0) === 3 && press(Append(3), 3) === 33
  && press(Times(11), 0) === 0 && press(Times(11), 123) === 1353
  && press(Divide(7), 118) === 16 && press(Divide(7), 16) === 2
  && press(Bksp, 26) === 2 && press(Bksp, 2) === 0 && press(Bksp, 0) === 0) = trivial;
```

`trivial` proves `IsTrue(true)` only, so this line typechecks only if the checker evaluates every
comparison to `true`. Get `bksp` wrong (keep the *last* digits: `substr(s, 1, strlen(s))`) and
the build stops:

```
type error: cannot unify Truth with IsTrue(false) (that is, Absurd, within the printer's evaluation budget)
```

`[A->B]` and `[oct]` are missing from that list for a reason. `stringSplit` is total, but the
checker doesn't *evaluate* it, even on literals:
`Id<List<String>>[stringSplit("a,b", ","), Cons("a", Cons("b", Nil))]` is refused with
`cannot unify Id<…>[stringSplit("a,b", ","), stringSplit("a,b", ",")] with …`. Those two are
checked at run time, by the example.

## 3. Octal digits, by construction and by proof

The textbook octal conversion:

```
oct(v) = v < 8 ? v : 10 * oct(v / 8) + v % 8
```

FableScript's `decreasing` accepts `n - 1` under a guard, but not `v / 8` (§24). Written with
`decreasing (v)` and the guard `if (v <= 0) { return 0; }`, it is refused:

```
totality error: the `decreasing` measure does not strictly decrease on every recursive call of `oct` — the checker sees no structural (case-tree) descent, and no guard-refined arithmetic descent, in the measured argument(s). …
```

The checker can't see that dividing by 8 terminates. Without that, `oct` can't be named in a type, and `press` is. Two
easy ways out are both weak. A fuel counter ("8 is plenty") is a paper argument, and if the fuel
ran out the specification would silently be wrong. Counting down by one is O(v).

Instead, change the representation. Read the decimal digits left to right with **Horner's rule**,
`acc := acc · 10 + d`, and keep `acc` as a list of octal digits. Every step recurses on a shorter
list, so totality is structural. An octal digit is a type with eight constructors:

```fable
data Oct8 { O0 | O1 | O2 | O3 | O4 | O5 | O6 | O7 }
```

so a digit above 7 can't be written down. Times ten is 8·acc (a shift: `Cons(O0, acc)`) plus
2·acc (an addition), and addition is the school algorithm with a `Bool` carry:

```fable
function addOct(xs : List<Oct8>, ys : List<Oct8>, c : Bool) -> List<Oct8> = switch xs {
  Nil => switch ys {
    Nil => c ? Cons(O1, Nil) : Nil;
    Cons(y, yr) => Cons(sumDigit(O0, y, c), addOct(xs, yr, sumCarry(O0, y, c)));
  };
  Cons(x, xr) => switch ys {
    Nil => Cons(sumDigit(x, O0, c), addOct(xr, ys, sumCarry(x, O0, c)));
    Cons(y, yr) => Cons(sumDigit(x, y, c), addOct(xr, yr, sumCarry(x, y, c)));
  };
}
```

A FableScript detail: the first version wrote `addOct(Nil, yr, …)` where `xs` is already `Nil`.
The totality checker refused it (`` `addOct` may not terminate … no argument gets structurally
smaller ``): a fresh `Nil` is not known to be the same size as `xs`. Passing `xs` itself lets it
see one argument shrink while the other stays.

Is this really octal? That is a claim about our own code, so it gets a proof. One column first,
for all 8 × 8 × 2 inputs, **by computation**: or-patterns split both digits, and the checker
evaluates each of the 128 goals (Day 2's technique):

```fable
erased function digitExact(a : Oct8, b : Oct8, c : Bool) -> IsTrue(val8(sumDigit(a, b, c)) + 8 * bit(sumCarry(a, b, c)) === val8(a) + val8(b) + bit(c)) {
  if (c) {
    return switch a { O0 | O1 | O2 | O3 | O4 | O5 | O6 | O7 => switch b { O0 | O1 | O2 | O3 | O4 | O5 | O6 | O7 => trivial; }; };
  } else {
    return switch a { O0 | O1 | O2 | O3 | O4 | O5 | O6 | O7 => switch b { O0 | O1 | O2 | O3 | O4 | O5 | O6 | O7 => trivial; }; };
  }
}
```

Then a whole addition, by induction (`addExact`: `octVal(addOct(xs, ys, c)) = octVal(xs) +
octVal(ys) + bit(c)`). The step glues the column's equation to the rest's with `cong` and `trans`
(`fable:id`). `eqSound` from `fable:intprops` turns `IsTrue(a === b)` into `Id<Int>[a, b]`. The
remaining arithmetic, `val8(s) + 8·(X + Y + c') = (val8(x) + 8X) + (val8(y) + 8Y) + c`, is linear,
and the checker normalises linear `Int` terms by itself (§6). The theorem at the end:

```fable
erased function hornerExact(ds : List<Dec10>, acc : List<Oct8>) -> Id<Int>[octVal(hornerOct(ds, acc)), hornerDec(ds, octVal(acc))] =
  switch ds {
    Nil => Refl;
    Cons(d, rest) => trans(hornerExact(rest, addOct(times10(acc), ofDec(d), false)),
      cong((t : Int) => hornerDec(rest, t), digitStepExact(acc, d)));
  }
```

In words: the octal digits are worth exactly what the decimal digits are worth. Together with
"digits 0–7 only" (by construction), that is what "the octal representation" means. `octSpec`
prints the digits most significant first and reads them back as the new value.

## 4. The specification: sound, complete, distinct

A microwave is its buttons, in a vector whose length is a field (Day 3's `Forest` shape). A press
is a `Fin[n]`, a number below n, so "a button that isn't on the microwave" can't be written, and
`index` is total:

```fable
data Microwave { MkMicrowave(n : Nat, buttons : Vec<Button>[n]) }
```

```fable
function run(erased n : Nat, bs : Vec<Button>[n], v : Int, presses : List<Fin[n]>) -> Int = switch presses {
  Nil => v;
  Cons(i, rest) => run(n, bs, press(index(i, bs), v), rest);
}
```

An entry of the list is a number, the presses that reach it, and a **hint** for section 5: how
many presses it has `left`. The specification never reads `left`, so a wrong hint can only make a
check fail:

```fable
data Entry(n : Nat) { MkEntry(v : Int, path : List<Fin[n]>, left : Nat) }
```

Sound and distinct are `Bool`s we run: O(k) path replays and O(k²) comparisons for k entries.
Complete ranges over every sequence, so it is a Π type into `Prop` (Day 4's `NoShorter` shape):

```fable
function Complete(m : Microwave, set : List<Entry(m.n)>) -> Prop =
  (presses : List<Fin[m.n]>, few : IsTrue(natLeq(lengthNat(presses), Three))) -> IsTrue(listed(m.n, run(m.n, m.buttons, 0, presses), set))
```

**Why `n` is an explicit, `erased` parameter everywhere.** The natural signature is
`listed<n : Nat>(x, set : List<Entry<n>>)`. With it, the proofs in section 6 hit a checker
problem in fable 0.48.0. A hypothesis is written `IsTrue(listed(x, set))`, with the `<n>` left to
inference. After `switch set` refines it to the `Cons` case, converting it to its one-step
unfolding never finishes:

```
budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to compare; raise --force-depth or reduce the index
```

Raising `--force-depth` to 400 doesn't help. What matters is the elided implicit in the
hypothesis's type. `fable:list`'s own `any` hits it too (`h : IsTrue(any(p, xs))`, even at
`List<Int>`). Writing the supply in the hypothesis (`IsTrue(listed<n>(x, set))`,
`IsTrue(any<Int>(p, xs))`) avoids it, and so does an explicit parameter. An implicit *index*
that the `switch` refines is fine: `allLead<k : Nat>` over a `Vec<Button>[k]` is proven the
same way without trouble. We made `n` explicit and `erased` (§23): every signature then says
what it is about, and the JavaScript has `function listed($p0, $p1)`, with two parameters and
no `n`.

## 5. The cheap test: closed under one more press, with a budget

Checking `Complete` literally means running every sequence: 1 + 9 + 81 + 729 = 820 for our 9
buttons, and 737,191 for the input repeated ten times (90 buttons). Instead, think of a sequence
as a walk: 0, then one press, then another. If

- **start**: 0 is listed with 3 presses left, and
- **closed**: every listed number with r + 1 presses left has *each* successor listed with at
  least r left,

then every walk of at most 3 presses stays on the list. That is a local test: n presses per
entry, 162 presses on our input against 820 sequences, and 1,620 against 737,191 at ten times.

```fable
function atLeast(erased n : Nat, x : Int, r : Nat, set : List<Entry(n)>) -> Bool = switch set {
  Nil => false;
  Cons(e, rest) => (e.v === x && natLeq(r, e.left)) || atLeast(n, x, r, rest);
}
```

```fable
function closedFrom(erased n : Nat, bs : Vec<Button>[n], set : List<Entry(n)>, w : Int, left : Nat) -> Bool = switch left {
  Z => true;
  S(r) => allLead(n, bs, w, r, set);
}
```

Why the budget? "Closed under every button" without one is false: the numbers reached with the
third press have successors that need a fourth. The budget is what lets the list stop at depth 3.
Each membership test scans the list, so the test costs O(k · n · k): 14,000 comparisons on the
input, 2.9 million on a stress input with 33 distinct buttons (916 numbers), 70 ms in node. A
bigger part 2 would want Day 3's balanced search tree here.

## 6. The proof: the test implies completeness

The theorem's type first:

```fable
erased function complete(m : Microwave, set : List<Entry(m.n)>, start : IsTrue(atLeast(m.n, 0, Three, set)),
    closed : IsTrue(closedAll(m.n, m.buttons, set, set))) -> Complete(m, set) =
  (presses : List<Fin[m.n]>, few : IsTrue(natLeq(lengthNat(presses), Three))) =>
    found(m.n, run(m.n, m.buttons, 0, presses), set, reach(m.n, m.buttons, set, closed, 0, Three, presses, start, few))
```

The heart of it is an induction on the presses, generalised from "0 with 3 left" to "any listed
v with r left":

```fable
erased function reach(n : Nat, bs : Vec<Button>[n], set : List<Entry(n)>, closed : IsTrue(closedAll(n, bs, set, set)),
    v : Int, r : Nat, presses : List<Fin[n]>, has : IsTrue(atLeast(n, v, r, set)), few : IsTrue(natLeq(lengthNat(presses), r)))
    -> IsTrue(atLeast(n, run(n, bs, v, presses), Z, set)) =
  switch presses {
    Nil => weaken(n, v, r, Z, set, trivial, has);
    Cons(i, rest) => switch r {
      Z => switch few { };
      S(r0) => reach(n, bs, set, closed, press(index(i, bs), v), r0, rest, step(n, bs, set, set, v, r0, i, closed, has), few);
    };
  }
```

- **No presses**: v is listed with r left, so with at least 0 left (`weaken`).
- **A press with none left** is impossible: `few` is then `IsTrue(natLeq(S(…), Z))`, which
  computes to `IsTrue(false)`, and `switch few { }` closes it (§5).
- **A press with S(r0) left**: `step` finds the entry that lists v, takes its part of the closure
  test, and picks button i out of it (`leadAt` walks the vector and the `Fin` together). The
  successor is listed with r0 left, and the induction continues.

`step` needs one fact the checker can't see: an entry `w` that `w === v` is *about* v. That is
`eqSound` again, used in `stepEntry`:

```fable
erased function stepEntry(n : Nat, bs : Vec<Button>[n], set : List<Entry(n)>, w : Int, left : Nat, v : Int, r0 : Nat, i : Fin[n],
    closed : IsTrue(closedFrom(n, bs, set, w, left)), same : IsTrue(w === v), enough : IsTrue(natLeq(S(r0), left)))
    -> IsTrue(atLeast(n, press(index(i, bs), v), r0, set)) =
  switch left {
    Z => switch enough { };
    S(r1) => along(n, bs, i, r0, set, w, v, eqSound(w, v, isTrueId(w === v, same)),
      weaken(n, press(index(i, bs), w), r1, r0, set, enough, leadAt(n, bs, w, r1, set, i, closed)));
  }
```

Two FableScript points shaped it:

- **Split on variables, not projections.** The first `stepEntry` took the entry `e` and did
  `switch e.left`. The guide says a projection switch refines every type that names `e.left`, but
  in 0.48.0 it refines only the goal. The `Z` arm's `switch enough { }` was refused (`coverage
  error: empty switch`). Worse, in the `S` arm a hypothesis about the *sibling* `e.v` no longer
  converted with `e.v`:
  `` cannot unify IsTrue(e.v===v) with IsTrue(e.v===v) — these print alike, but they part at `e.v` ``.
  So the test is stated over the fields (`closedFrom(…, w, left)`), the caller projects
  (`e.v`, `e.left`), and the proof splits a plain variable `left`.
- **Rewrite between variables.** `switch same { Refl => … }` unifies the two sides only if they
  are variables, so `along` takes `a` and `b` as parameters and moves the fact from one to the
  other.

The `Bool` plumbing (`andL`, `andR`, `andI`, `orElim`, `byCases`, `isTrueId`) is now in
`fable:prop`; Day 4 wrote the same lemmas by hand. Only the `||` introductions (`orL`, `orR`) and
an `IsTrue` form of `natLeq` transitivity (`leTrans`) are ours.

## 7. The algorithm: breadth-first search

The naive approach runs every sequence: n⁰ + n¹ + n² + n³, 820 on our input, which would be
fine, and 737,191 on the input repeated ten times. Different sequences often reach the same
number (729 sequences of three presses reach only 69 new numbers), so the standard technique is
**BFS by levels with a visited set**. Expand each number once, at the level where it is first
seen. Each level costs (numbers on it) × n presses, O(k · n) in all for k distinct numbers: 162
presses on our input.

```fable
effect function explore(m : Microwave) -{IO}-> List<Entry(m.n)> {
  const pairs = zip(finAll(m.n), toList(m.buttons));
  const seen = hashSetNew()!;
  hashSetAdd(seen, 0)!;
  const start = MkEntry(m.n, 0, Nil, Three);
  let found : List<Entry(m.n)> = Cons(start, Nil);
  let level : List<Entry(m.n)> = Cons(start, Nil);
  let left = Three;
  while (true) {
    switch left {
      Z => break;
      S(r) => {
        let next : List<Entry(m.n)> = Nil;
        for (e of level) {
          for (p of pairs) {
            const w = quickPress(p.snd, e.v);
            if (hashSetAdd(seen, w)!) {
              const f = MkEntry(m.n, w, appendList(e.path, Cons(p.fst, Nil)), r);
              next = Cons(f, next);
              found = Cons(f, found);
            }
          }
        }
        level = next;
        left = r;
      }
    }
  }
  return found;
}
```

- **The budget is a `Nat`.** The loop counts levels with `switch left { Z => break; S(r) => … }`,
  so "one level too many" is not a number you can type. `finAll(m.n)` (`fable:fin`) lists every
  `Fin[n]`, zipped with the buttons, so each path is built from real indices.
- **First seen is the maximum budget.** BFS finds each number at its least depth, so `left` is the
  most it can be, which is exactly what the closure test needs. `hashSetAdd` answers whether the
  set changed (`fable:hashset`), the usual "insert and test" in one call.
- **Independence.** The search has its own `quickPress`: arithmetic and digit lists (`v / 10` for
  `bksp`, repeated division for `oct`, a digit-list scan for `[A->B]`), not the text operations
  of section 2. If the two ever disagree, a path doesn't replay or the closure test fails, and the
  answer is refused.

## 8. The certified answer

```fable
data Answer(m : Microwave) {
  MkAnswer(set : List<Entry(m.n)>,
           erased sound : IsTrue(witnessed(m.n, m.buttons, set)),
           erased complete : Complete(m, set),
           erased once : IsTrue(distinct(m.n, set)))
}
```

```fable
function certify(m : Microwave, set : List<Entry(m.n)>) -> Option<Answer(m)> =
  whenTrue(witnessed(m.n, m.buttons, set),
    (sound) => whenTrue(distinct(m.n, set),
      (once) => whenTrue(atLeast(m.n, 0, Three, set),
        (start) => whenTrue(closedAll(m.n, m.buttons, set, set),
          (closed) => Some(MkAnswer(m, set, sound, complete(m, set, start, closed), once)),
          None),
        None),
      None),
    None)
```

Four run-time checks: the witnesses, distinctness, the start and the closure. The fourth and
third become the proposition `Complete` through the theorem. The microwave is a value parameter
of `Answer`, so an answer for one microwave can't stand in for another. In the JavaScript all
of it is gone except the list, `const MkAnswer = (set) => ({ tag: "MkAnswer", set });`, and the
checks are loops (`function atLeast($p0, $p1, $p2) { while (true) { … } }`).

## Running it

```
fable run day05/part1.fab day05/example     # 4268
fable run day05/part1.fab day05/input       # 23055
scripts/run.sh 5 1                          # both JavaScript builds, with timings
```

Both bundles take 30–50 ms on the input, on the input repeated three and ten times, and
70 ms on the 33-button stress input. `fable run` takes about 7 s: most of it is the checker,
which evaluates the 128-case digit table and the proofs. The edge cases are in `cases/`, and
[`results.md`](results.md) shows each one under `fable run` and both builds: they all agree.

## Try breaking it

Variants in the scratchpad, each a one-line change to `part1.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `quickPress`: `Bksp => v / 100` | certificate (closure) | `no certified answer` |
| 2 | the search skips the first button | certificate (closure) | `no certified answer` |
| 3 | every entry gets `left = Three` | certificate (closure) | `no certified answer` |
| 4 | every entry the search finds gets `left = Z` | certificate (closure) | `no certified answer` |
| 5 | the search stops after two levels | certificate (closure) | `no certified answer` |
| 6 | the search forgets the visited set | certificate (`distinct`) | `no certified answer` |
| 7 | `octSpec` forgets to `reverse` the digits | certificate (witnesses, closure) | `no certified answer` |
| 8 | `bkspSpec` keeps the last digits instead | checker | `cannot unify Truth with IsTrue(false)` at `examplesCompile` |
| 9 | `complete(m, set, trivial, closed)`: skip the start check | checker | `cannot unify Truth with IsTrue(atLeast(m.n, 0, Three, set))` |
| 10 | `MkAnswer(m, set, sound, trivial, once)` | checker | `cannot unify Truth with Complete(m, set)` |
| 11 | `…, trivial)` for `once` | checker | `cannot unify Truth with IsTrue(distinct(m.n, set))` |
| 12 | closure ignores the budget: `S(r) => allLead(n, bs, w, Z, set)` | checker | in `stepEntry`: `cannot unify IsTrue(closedFrom(n, bs, set, w, left)) with IsTrue(allLead<n>(n, bs, w, r1, set))` |
| 13 | closure checks only the first button | checker | in `leadAt`: `cannot unify IsTrue(allLead<k>(n, bs, v, r, set)) with IsTrue(atLeast(n, press(b, v), r, set)&&allLead<m>(…))` |
| 14 | `atLeast` drops `natLeq(r, e.left)` | checker | in `weaken`: `cannot unify IsTrue(e.v===x&&natLeq(q, e.left)\|\|atLeast(n, x, q, rest)) with IsTrue(atLeast(n, x, q, Cons<Entry(n)>(e, rest)))` |

Variants 1–7 are bugs in the search or the specification. The certificate catches each one, and
the program refuses to answer. Which check fails was measured with a scratch `main` that prints
all four. Variant 1 is instructive: every witness replays fine. A wrong `bksp` turns a two-digit
number into 0, which is already listed, so the visited set drops the wrong value instead of
listing it. Only the closure test notices that the true successor is missing. Variants 9–14 attack the proof: they skip or weaken a test that
the theorem relies on. Each is a **type error**, so none can compile into a program that prints a
number. Variant 12 shows why the budget is in the test: without it, the closure test is a weaker
statement, and no proof of completeness goes through.

(As on Day 4, the messages show the hypothesis *before* refinement:
`IsTrue(closedFrom(n, bs, set, w, left))` is really `IsTrue(allLead(n, bs, w, Z, set))` in that
arm. `fable query goal` on a hole shows the refined form.)

## What is *not* proven

- **The specification is trusted**: that `press` is the six buttons, `run` is "press them in
  order from 0", and `Complete`, `witnessed` and `distinct` say "exactly the reachable numbers,
  once each". The puzzle's examples for `[A]`, `[*A]`, `[/A]` and `[bksp]` are checked at
  compile time.
- **The octal conversion, in part.** `hornerExact` proves that the digit-list conversion keeps the
  value. The steps around it are trusted: `showInt` and `dec10` give the decimal digits, and
  `show8`, `reverse`, `joinWith` and `parseIntStr` read the octal digits back as a number.
- **The display is never negative.** The digit buttons read `showInt(v)`, which would print a
  `-` for a negative v (`dec10` then reads it as 0). No button makes a non-negative value
  negative: arguments are non-negative by the parser, and multiplication and division keep the
  sign. But the digit buttons go through `showInt`/`parseIntStr`, builtins about which the
  checker knows nothing, so this is not proven.
- **`showInt`, `parseIntStr`, `stringSplit` and `joinWith`** are trusted to print and read
  decimal text, and to split and join it as JavaScript does. That `[A->B]` replaces
  left to right without overlaps is JavaScript's `split`/`join`, and our reading of the puzzle.
- **What happens after the proof is trusted**: `total` adds up `answer.set` (`sumEntries`). A
  `+ 1` there would compile.
- **The search is checked, not proven**: a bug gives a refusal (variants 1–7).
- **Parsing, the compiler and node** are trusted, beyond the refusals in `cases/`.
