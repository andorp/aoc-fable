# Day 8: Word Pass. A string that copies itself, read without building it

**Puzzle.** A seed string grows in steps. Step N takes the N letters that start at the Nth
letter, and appends them in reverse order. The password is a window of the grown string: a
start (the 60th letter) and a length (8). For the seed `abcde`, step 1 appends `a`, step 2
appends `cb`, step 3 `edc`, and after 11 steps the string has 71 letters, with `dceacbed` at
letters 60 to 67.

Our input is a seed of 8 letters, start 1683 and length 16. A few lines of Python grow the
string for 58 steps, to 1,719 letters, and read **qvbdtwnjwqjdtwqv**.

**Plan.**

1. Write the step as literally as possible, on lists: "the N letters from the Nth" is
   `takeNat(S(m), dropNat(m, s))`, "in the reverse order" is `reverse`, "to the end" is
   `appendList`. That is the specification, `grow(seed, n)`. The program never runs it on the
   input.
2. Never build the string. Every letter of a block was *copied* from an earlier position, so a
   position can be traced back, block by block, until it lands in the seed. Finding the block is
   a closed form (triangular numbers and an integer square root). This is the standard technique
   for "the k-th character of a self-similar string".
3. Certify each letter with its trace: a chain of **hops**, each checked by a little `Nat`
   arithmetic, and a theorem (`followSound`) that a chain that passes reads the letter of the
   specification.
4. Say what "the" letter means: some string of the process reaches the position, and **every**
   string of the process that reaches it has the same letter there. That is a "for all" over
   step counts, proven from the fact that a step only appends.

Today's ideas:

- **Reasoning about positions in a list.** The specification is list code (`nth`, `takeNat`,
  `dropNat`, `reverse`, `appendList`), and the proofs are one small induction per list operation:
  "after the old letters come the new ones", "reversed, position k is position j". Positions are
  `Nat`, so each fact is structural.
- **A certificate that is a chain of back-pointers.** The plain code says where each letter
  came from, the check verifies each step of the chain locally, and a proof shows that local
  checks add up to the specification. The checker never builds the string either.
- **A value pinned for all time.** `Pinned(seed, p, c)` is a Π type over every step count into
  `Type`: "whenever the string reaches p, the letter there is c". It is proven once, from
  prefix stability.

On the FableScript side: a function that reads its argument twice in a recursion makes the
*checker's* evaluation exponential (section 5), and an indexed word built in a loop gets its
index arithmetic for free if the loop counts the right way (section 8). We also hit a checker
bug with a family that has an implicit type, a value parameter and an index (section 8), fixed in
the release 0.48.1.

The code is in [`part1.fab`](part1.fab). Hitchhiker sections: §5 (refinement, `impossible`),
§6 and §19 (indexed families), §7 (conversion by evaluation), §9 (`IsTrue`), §23 (erasure), §24
(totality), §25 (loops). Like Day 7, the code is checked with the released fable 0.48.0, so we
take `andL`/`andR` from the repository's library (`lib/prop.fab`), use `both` instead of `&&` in
tested `Bool`s, and pass data parameters to constructors explicitly (`MkSpot(seed, p, c, …)`; since 0.48.1 they are implicit).
The general-purpose pieces written for this day (`nth`, the list lemmas of section 4, the `Nat`
facts) now live in that library, [`lib/`](../../lib/README.md); the code shown here is the same.

## 1. Reading the puzzle as a specification

- *"On each step N (starting with N=1), find the N letters that start from the Nth letter in
  the string, and copy those letters in the reverse order to the end of the string."* With
  positions counted from 0, step N = m + 1 copies the letters at m, m + 1, …, 2m: `m` letters
  are skipped, `m + 1` taken.
- *"On step 1, there is no previous step, and so its input is the seed."* The string after n
  steps is the seed extended n times.
- *"Once the string is long enough to contain the password, it can be read from the string."*
  This hides an assumption: it doesn't matter *when* we stop extending. True, because a step
  only appends, and it is what makes "the password" well defined. We prove it (section 6).
- *"Password starting at 60th letter, 8 letters long."* Letter 60 is position 59.

What the puzzle leaves open: step N needs 2N − 1 letters to exist. With a seed of l₀ ≥ 2
letters they always do: after m steps there are l₀ + m(m+1)/2 letters, and
l₀ + m(m+1)/2 − (2m + 1) ≥ (m − 1)(m − 2)/2 ≥ 0. A one-letter seed falls short at step 2.
Our specification then copies the letters there are (`takeNat` stops at the end of the list),
which grows a one-letter seed by one letter per step. The program refuses there instead
(`cases/one-letter-seed`), because the certificate tests that each block it uses is full.

## 2. Sizing it up: trace back, don't build

The obvious algorithm builds the string. After m steps it has l₀ + m(m+1)/2 letters, so
reaching position P takes about √(2P) steps and P letters of memory. On our input that is 58
steps and 1,719 letters, nothing. Even start × 1000 builds 1.7 million letters in 12 ms of
Python. So the naive build fits our input, and we say so plainly. It stops fitting when the
start is 10¹² (a terabyte of letters), which is the usual second act of such puzzles.

The technique that doesn't build anything is **tracing a position back to its source**. The
block appended by step m + 1 starts at position ℓₘ = l₀ + m(m+1)/2, so a position P ≥ l₀ lies
in the block with

```
m(m+1)/2  ≤  P − l₀  <  (m+1)(m+2)/2,    m = ⌊(√(8(P − l₀) + 1) − 1) / 2⌋
```

and is letter k = P − ℓₘ of it. That block is the letters m … 2m, reversed, so letter k of it is
the letter at m + (m − k). Write j = m − k: the hop goes from P to m + j. Positions shrink from P
to at most 2m ≈ 2√(2P) per hop: 1682 → 93 → 17 → 3 on our input. A chain has O(log log P) hops:
at most 4 on our input, at most 6 at P = 10¹².

```fable
function chainOf(l0 : Int, p : Int, acc : List<Hop>) -> List<Hop> {
  if (p < l0) { return reverse(acc); }
  const m = (isqrt(8 * (p - l0) + 1) - 1) / 2;
  const k = p - l0 - m * (m + 1) / 2;
  const next = m + (m - k);
  if (next >= p) { return reverse(Cons(hop(m - k, k), acc)); }
  return chainOf(l0, next, Cons(hop(m - k, k), acc));
}
```

`isqrt` is Newton's method from above on `Int` (a BigInt, so `8 * (p - l0) + 1` never
overflows). It is in the repository's library, [`lib/int.fab`](../../lib/int.fab):

```fable
function isqrt(n : Int) -> Int = n < 2 ? n : newton(n, n, (n + 1) / 2)

function newton(n : Int, x : Int, y : Int) -> Int = y >= x ? x : newton(n, y, (y + n / y) / 2)
```

Pitfalls:

- **The square root's edges.** At P − l₀ = m(m+1)/2 exactly, the position is the *first* letter
  of block m + 1 (k = 0), and one less is the *last* letter of the block before it. An `isqrt`
  that is off by one there puts the position in the wrong block.
  We swept every position from 0 to 2,999 for four seeds (2, 3, 5 and 8 letters) against the
  Python build: no refusal, no difference.
- **Full blocks.** The closed form ℓₘ = l₀ + m(m+1)/2 assumes every block is full. With a
  one-letter seed it isn't, and the formula sends position 2 to itself: our first version
  looped for ever there. The plain code is untrusted, but it must stop, so a hop that doesn't
  move down ends the chain, and the certificate refuses it.
- **1-based.** The 60th letter is position 59. Section 8 pins this.

Complexity: O(len · log log P) operations on `Int` for all the chains. Nothing in it is trusted:
`chainOf` only proposes hops.

## 3. The specification

`fable:list` has `nth`, `take` and `drop`, but they count with `Int`. A proof can't split on
an `Int` (`i <= 0` doesn't reduce for an unknown `i`), so the specification has its own
versions over `Nat`:

```fable
function nth<A>(xs : List<A>, i : Nat) -> Option<A> = switch xs {
  Nil => None;
  Cons(x, t) => switch i { Z => Some(x); S(q) => nth(t, q); };
}
```

`takeNat(n, xs)` and `dropNat(n, xs)` recurse on `n` first, then on the list, the same way (all three
are in [`lib/list.fab`](../../lib/list.fab); `takeNat`/`dropNat` are the development library's).
Then the puzzle's sentence, word for word:

```fable
function extend<A>(s : List<A>, m : Nat) -> List<A> = appendList(s, reverse(takeNat(S(m), dropNat(m, s))))

function grow<A>(seed : List<A>, n : Nat) -> List<A> = switch n { Z => seed; S(m) => extend(grow(seed, m), m); }
```

`reverse` and `appendList` are `fable:list`'s, used as they are. Both are structural, so they
can appear in types (unlike `sort`, Day 1). The checker can run all of this, so we pin it
against the puzzle's diagram, all 71 letters (`joinWith` evaluates in types, `stringSplit`
doesn't):

```fable
const exampleGrown : Id<String>[joinWith("", grow(exampleSeed, intToNat(11))),
  "abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc"] = Refl;
```

A proof only shows that the code meets the specification *as written*. An off-by-one in
`takeNat(S(m), dropNat(m, s))` would be proven as faithfully as the right version, and this line is
what catches it. Without `reverse`, it is `cannot unify … (that is, Id<String>["abcdeabccdede…",
…]) with …`.

**"The" letter.** A string of the process may not reach position p yet, so "the letter at p in
the string after n steps" is an `Option`. What a string says about p:

```fable
function Settles<A>(o : Option<A>, c : A) -> Type = switch o { None => Done; Some(x) => Id<A>[x, c]; }

function Pinned<A>(seed : List<A>, p : Nat, c : A) -> Type = (n : Nat) -> Settles(nth(grow(seed, n), p), c)
```

`Pinned` is a Π type over every step count: a string too short says nothing (`Done`, the unit
type), and a string long enough has c at p. It lives in `Type`, not `Prop`, because its result
is an `Id` (`CLAUDE.md`, Day 6 part 2). On its own it would be vacuous (if no string ever
reached p, every `Settles` would be `Done`), so the certified letter also carries a string
that does reach p:

```fable
data Spot<A>(seed : List<A>, p : Nat) {
  MkSpot(c : A, erased n : Nat, erased found : Id<Option<A>>[nth(grow(seed, n), p), Some(c)], erased pinned : Pinned(seed, p, c))
}
```

The password is a run of such letters at consecutive positions. The positions are the indices,
so a gap, a repeat or a letter out of order can't be written:

```fable
data Word<A>(seed : List<A>)[p : Nat, q : Nat] {
    Empty<p : Nat>() -> Word<A>(seed)[p, p]
  | More<p : Nat, q : Nat>(spot : Spot<A>(seed, p), rest : Word<A>(seed)[S(p), q]) -> Word<A>(seed)[p, q]
}
```

A `Word<A>(seed)[s0, natAdd(n, s0)]` is the n letters from position s0. Like `Spot<A>`, it is generic in the
letters; only the read-out, which joins them into a `String`, is about this puzzle's input.

## 4. Lists: one lemma per operation

The certificate's argument (section 7) goes through `extend` one operation at a time, so each
operation gets a lemma about `nth`, by induction:

| lemma | statement |
|---|---|
| `nthAppL` | a letter of `xs` is still there in `appendList(xs, ys)` |
| `nthAppR` | `nth(appendList(xs, ys), |xs| + k) = nth(ys, k)` |
| `nthRevOnto` | reversed, a list of j + k + 1 letters has at k the letter that was at j |
| `nthTake` | `nth(takeNat(j + k + 1, xs), j) = nth(xs, j)` |
| `nthDrop` | `nth(dropNat(m, s), j) = nth(s, m + j)` |
| `filled` | a list of j + k + 1 letters that settles on c at j has `Some(c)` there |

and four about lengths (`lenAppend`, `lenRevOnto`, `lenTake`, `lenDrop`). All are general list
facts, kept in [`lib/list.fab`](../../lib/list.fab) (`filled` with `Settles`, from
[`lib/option.fab`](../../lib/option.fab)). The interesting one is
reversal. `fable:list`'s `reverse(xs)` is `reverseOnto(xs, Nil)`, an accumulator loop, so the
lemma is about `reverseOnto` with any accumulator:

```fable
erased function nthRevOnto<A>(xs : List<A>, acc : List<A>, j : Nat, k : Nat, e : Id<Nat>[lengthNat(xs), S(natAdd(j, k))]) -> Id<Option<A>>[nth(reverseOnto(xs, acc), k), nth(xs, j)] = switch xs {
  Nil => impossible "a list of j + k + 1 elements is not empty";
  Cons(x, t) => switch j {
    Z => trans(cong((z : Nat) => nth(reverseOnto(t, Cons(x, acc)), z), sym(trans(plusZero(lengthNat(t)), predEq(lengthNat(t), k, e)))),
               revOntoAt(t, Cons(x, acc), Z));
    S(q) => nthRevOnto(t, Cons(x, acc), q, k, predEq(lengthNat(t), S(natAdd(q, k)), e));
  };
}
```

**Choosing the shape of the statement.** `fable:nat`'s `natAdd` recurses on its *left*
argument, so `natAdd(S(q), k)` is `S(natAdd(q, k))` by computation, and `natAdd(q, S(k))` is
not. The length is stated as `S(natAdd(j, k))`, j first, because the induction peels j: in
the `S(q)` arm the hypothesis `e` becomes `S(S(natAdd(q, k)))` with no lemma, and `predEq`
(`S` is injective, `cong` with `predN`) gives the recursive call its hypothesis. `nthTake` takes
`S(natAdd(j, k))` letters for the same reason. Only two arithmetic facts are needed for all of
part 1, `plusZero` (a + 0 = a) and `plusSucc` (a + (b + 1) = (a + b) + 1), both one-line
inductions (in [`lib/natprops.fab`](../../lib/natprops.fab)).

**`impossible`, not an empty `switch`.** In the `Nil` arm, `e` becomes `Id<Nat>[Z, S(…)]`, which
no `Refl` can inhabit. Writing `switch e { }` there is refused:

```
coverage error: arm Nil can never match: its refinement gives `e` the type
`Id<Nat>[lengthNat<?604<A, Nil<A>, acc, j, k>>(Nil<A>), S(natAdd(j, k))]`, which no constructor
inhabits — mark the arm `impossible`
```

The checker has noticed that the whole arm is dead, and it wants it marked, not given a body
(HANDBOOK §5). An `IsTrue(false)` hypothesis is different. `natSound`'s mismatched arms close
with `switch h { }`, as on Day 7: refining a hypothesis to `Absurd` doesn't make the arm itself
dead.

## 5. Lengths, and an evaluator that doesn't share

A hop's check needs the length of the string after m steps. It must be the length of the
*specification's* string, or the certificate would check the hops against a table of our own
(the trap Day 1's first certificate fell into). The closed form l₀ + m(m+1)/2 assumes full
blocks, so we use one that always holds: the block copied by step m + 1 has
min(m + 1, l − m) letters (`natSub` truncates at 0).

```fable
function stepLen(l : Nat, m : Nat) -> Nat = addCut(l, m, S(m))

function addCut(l : Nat, m : Nat, c : Nat) -> Nat = switch m {
  Z => addMin(l, c);
  S(q) => switch l { Z => Z; S(p) => S(addCut(p, q, c)); };
}

function addMin(l : Nat, c : Nat) -> Nat = switch l {
  Z => Z;
  S(p) => switch c { Z => S(p); S(d) => S(S(addMin(p, d))); };
}
```

```fable
function lenAfter(l0 : Nat, m : Nat) -> Nat = switch m { Z => l0; S(q) => stepLen(lenAfter(l0, q), q); }
```

and `lenGrow` proves `lengthNat(grow(seed, m)) = lenAfter(lengthNat(seed), m)`, from the four
length lemmas. `lenAfter` needs only the seed's *length*, so the check never touches a string.

**Why `addCut` and not the formula?** The first version was the formula itself:

```
function stepLen(l : Nat, m : Nat) -> Nat = natAdd(minN(S(m), natSub(l, m)), l)
```

It is correct, and the JavaScript is fast. But `fable check` took **17 seconds**, about 14 of
them for the compile-time example (section 8), and the time grew with the largest step m in its
chains much faster than the work does. The checker's evaluator behaves as if it passes
arguments unevaluated and doesn't share them: `stepLen` reads `l` twice, so
`lenAfter(l0, S(q))` would evaluate `lenAfter(l0, q)` twice, which evaluates
`lenAfter(l0, q - 1)` four times, and so on. We inferred that mechanism from timings, not from
the checker's source. A five-line test shows the scale
(`f(S(m)) = S(twice(f(m)))` with `twice(x) = minN(x, x)`, checked against `f(n) = n`): 0.5 s at
n = 6, 0.8 s at 8, 3.1 s and 1.4 GB at 10, and at 12 node runs out of its 4 GB heap. With
`twice(x) = x`, n = 100 checks in 0.5 s.

The fix is to read `l` once. `addCut(l, m, c)` computes l + min(c, l − m) in one pass, peeling
`l` and `m` together, and `addMin(l, c)` computes l + min(c, l). Each reads each argument once,
so `lenAfter` is linear in the checker as well. Two lemmas prove them equal to the formula
(`addMinIs`, `addCutIs`, inductions with `plusSucc`), so the readable formula is still what
`lenStep` is about. The whole check went from 17 s to 6–7 s, of which the example is now
about 3 s.

The lesson for FableScript: **a function that a type evaluates recursively should read each
argument once**. This only matters for code the checker runs: the JavaScript evaluates
arguments once.

## 6. A step only appends: the letter is pinned

The proofs of "for every step count" all come from one fact: a letter, once there, stays.

```fable
erased function stays<A>(seed : List<A>, a : Nat, d : Nat, i : Nat, x : A, h : Id<Option<A>>[nth(grow(seed, a), i), Some(x)]) -> Id<Option<A>>[nth(grow(seed, natAdd(d, a)), i), Some(x)] = switch d {
  Z => h;
  S(q) => nthAppL(grow(seed, natAdd(q, a)), reverse(takeNat(S(natAdd(q, a)), dropNat(natAdd(q, a), grow(seed, natAdd(q, a))))), i, x, stays(seed, a, q, i, x, h));
}
```

The extra steps are `d`, added on the left: `natAdd(S(q), a)` is `S(natAdd(q, a))`, so
`grow(seed, natAdd(S(q), a))` unfolds to one more `extend`, and `nthAppL` does the rest. Then
of any two step counts one is the other plus some d (`order`, by induction on both, with an
`Order(a, b)` that holds the d and the equation), and two strings that both reach i agree there
(`agree`). `pinnedOf` turns one string that has c at p into `Pinned(seed, p, c)`:

```fable
erased function pinnedOf<A>(seed : List<A>, p : Nat, c : A, a : Nat, found : Id<Option<A>>[nth(grow(seed, a), p), Some(c)]) -> Pinned(seed, p, c) =
  (n : Nat) => settleAt(seed, p, c, a, found, n, nth(grow(seed, n), p), Refl)
```

`settleAt` needs to know whether `nth(grow(seed, n), p)` is `None` or `Some`. A `switch` on
that expression wouldn't refine anything, so it is passed as a variable `o` together with an
equation `e : Id[nth(grow(seed, n), p), o]`, and the `switch o` refines `e` (Day 7's trick for
computed `Bool`s, here for an `Option`).

## 7. The certificate: hops back into the seed

A hop is two numbers:

```fable
data Hop { MkHop(j : Nat, k : Nat) }
```

with m = j + k. It claims "position p is letter k of the block of step m + 1, so its letter is
the one at m + j". The check of one hop needs the length l before the step, and tests two
things: p = l + k, and the block is full (min(m + 1, l − m) = m + 1):

```fable
function fitsAt(p : Nat, m : Nat, k : Nat, l : Nat) -> Bool = both(natEq(p, natAdd(l, k)), natEq(minN(S(m), natSub(l, m)), S(m)))

function fits(l0 : Nat, p : Nat, j : Nat, k : Nat) -> Bool = fitsAt(p, natAdd(j, k), k, lenAfter(l0, natAdd(j, k)))
```

Taking j and k, rather than m and k, makes j ≤ m true by construction. `follow` walks the
chain and reads the seed at the end:

```fable
function follow<A>(seed : List<A>, p : Nat, hops : List<Hop>) -> Option<A> = switch hops {
  Nil => nth(seed, p);
  Cons(h, rest) => switch h {
    MkHop(j, k) => fits(lengthNat(seed), p, j, k) ? follow(seed, natAdd(natAdd(j, k), j), rest) : None;
  };
}
```

**The theorem.** Whatever `follow` reads is the letter of the specification, in the string
after `level(hops)` steps (0 for an empty chain, m + 1 for a first hop at step m + 1):

```fable
erased function followSound<A>(seed : List<A>, p : Nat, hops : List<Hop>, c : A) -> (h : Id<Option<A>>[follow(seed, p, hops), Some(c)]) -> Id<Option<A>>[nth(grow(seed, level(hops)), p), Some(c)] = switch hops {
  Nil => (h) => h;
  Cons(hop, rest) => switch hop {
    MkHop(j, k) => hopSound(seed, p, j, k, rest, c, fits(lengthNat(seed), p, j, k), Refl);
  };
}
```

The hypothesis is in the goal (a "goal lambda", Day 7), so the `switch hops` refines it. The
test `fits(…)` is a computed `Bool`, so `hopSound` takes it as a variable `s` with
`e : Id<Bool>[fits(…), s]`, splits with `if (s)`, and recovers `IsTrue(fits(…))` with `idIsTrue` (`lib/prop.fab`).
In the `false` branch the hypothesis is `Id[None, Some(c)]`, closed with `switch h { }`.

**The key lemma**, `link`, is where the argument lives. Its comment, and every step of it, is a
lemma call:

```
nth(s ++ reverse(zs), p) = nth(s ++ reverse(zs), |s| + k)   p = l + k = |s| + k  (`at`, `lg`)
                         = nth(reverse(zs), k)              `nthAppR`
                         = nth(zs, j)                       |zs| = j + k + 1     (`nthRevOnto`, `blockFull`, `full`)
                         = Some(c)                          `filled`, since nth(zs, j) is
                                                            nth(s, m + j) (`nthTake`, `nthDrop`),
                                                            which settles on c (`st`)
```

with s = `grow(seed, m)`, zs = `takeNat(S(m), dropNat(m, s))` and l = `lenAfter(…)` (`lg` is
`lenGrow`). The last step is the subtle one. The rest of the chain proves that position m + j
has c in the string after `level(rest)` steps, which may be *more* steps than m. We need it in
the string after exactly m steps, which is where the block was copied from. Section 6 bridges
that: `pinnedOf` says every string that reaches m + j has c there, and `filled` says the string
after m steps does reach it, because the block was full.

`link` takes the two halves of the test as equations, `at` (p = l + k) and `full` (the block
has m + 1 letters), not as the `Bool`. `hopSound` gets them from the passed `fitsAt` with
`atOf` and `fullOf` (`andL`/`andR`, then `natSound`, the induction that `natEq` is sound).
Taking equations keeps `link` independent of how they were checked: part 2 gets the same two
equations from binary arithmetic. `linkAt` is stated for any `l`, which keeps the terms short:
the length enters once, through `lg`.

**What a hop costs.** `lenAfter(l0, m)` is O(m²) `Nat` steps (each `addCut` peels m), and
`natEq(p, natAdd(l, k))` is O(p). A chain has O(log log p) hops, so a letter costs O(p): the
check is unary. On our input that is 16 letters × ~1,700 `S` cells. The algorithm's advantage
(no string) is real in the plain code, but the certificate still pays for the size of the
position, just not for the string. Section 9 has the numbers.

The certified letter, if the chain passes:

```fable
function settle<A>(seed : List<A>, p : Nat, hops : List<Hop>, o : Option<A>, erased e : Id<Option<A>>[follow(seed, p, hops), o]) -> Option<Spot<A>(seed, p)> = switch o {
  None => None;
  Some(c) => Some(MkSpot(c, level(hops), followSound(seed, p, hops, c)(e), pinnedOf(seed, p, c, level(hops), followSound(seed, p, hops, c)(e))));
}
```

The equation `e` is `erased`: it is only used in the erased fields, and in the JavaScript
`settle` is `Some(MkSpot($s.value))` and `MkSpot` is `(c) => ({ tag: "MkSpot", c })`. All the
lemmas are gone from both bundles (`grep` finds no `followSound`, `pinnedOf`, `lenGrow` or
`agree`).

## 8. The certified word, built in a loop

The word is built from the back, so that each new letter goes in front (`More`), in a tail
call. The index arithmetic needs care: with r letters still to go, the word so far starts at
`natAdd(r, s0)`. When r is `S(q)`, that is `S(natAdd(q, s0))` by computation, so the next
letter's position is `natAdd(q, s0)` and `More` lines up, with no lemma and no cast:

```fable
function spell<A>(seed : List<A>, s0 : Nat, r : Nat, e : Nat, acc : Word<A>(seed)[natAdd(r, s0), e], chains : List<List<Hop>>) -> Option<Word<A>(seed)[s0, e]> = switch r {
  Z => Some(acc);
  S(q) => switch chains {
    Nil => None;
    Cons(hs, more) => switch spotAt(seed, natAdd(q, s0), hs) {
      None => None;
      Some(sp) => spell(seed, s0, q, e, More(sp, acc), more);
    };
  };
}
```

When r reaches `Z`, `natAdd(Z, s0)` is `s0`: the word starts where it should. `answerIn` starts
the loop with `Empty : Word<String>(seed)[natAdd(n, s0), natAdd(n, s0)]` and gets a
`Word<String>(seed)[s0, natAdd(n, s0)]`, n letters from s0. (Counting r *down* is what makes this
work. Counting up, the index would be `natAdd(s0, i)`, and each step would need `plusSucc`.
Day 4 needed a reverse-twice cast for the same shape.)

**A checker bug.** `Word` was first generic, `data Word<A>(seed : List<A>)[p : Nat, q : Nat]`,
like `Spot`. It checks, and it runs. But as soon as the checker has to evaluate a `switch` on
one of its values (the read-out in the compile-time example below), it fails with

```
type error: switch: constructor arm does not line up with the value — more field values than the arm has binders
```

with no file, line or column, even under `--json` (`"site":{}`). A ten-line family shows it:
an implicit type `<A>`, a value parameter `(tag : A)` and an index together. Drop the `<A>`
(`(tag : Int)`) or the index, and it checks. The release's evaluator seems to count the value
parameter among the fields. With 0.48.0, `Word` was therefore monomorphic (`Word(seed : List<String>)`),
and part 2's `Letters` too, while `Spot<A>`, which has no index, stayed generic.

**Fixed in 0.48.1.** The ten-line family checks and evaluates with the release 0.48.1, whose constructors also
take their data parameters implicitly (the bug's guess: the evaluator had counted the explicit value parameter
among the fields). `Word` and `Letters` are generic again, as they were first written; the compile-time
examples below evaluate a `switch` on a `Word<String>` and on a `Letters<String>`, which is exactly where 0.48.0
failed.

**Pinning the read-out.** `wordText` reads the letters in order, and nothing checks it. So the
example is certified *at compile time*, with the chains the plain code finds for it, through
the same `answerFor` that `main` calls:

```fable
const exampleAnswered : Id<String>[answerFor(MkParams(exampleSeed, 60, 8), exampleChains), "dceacbed"] = Refl;
```

The checker runs `follow` on 21 hops, builds the word and reads it. Reading it backwards is
caught (`… (that is, Id<String>["debcaecd", "debcaecd"], …) with … "dceacbed"`), and so is
forgetting the `- 1` of "60th letter" (the word starts one letter late, and the chains, which
are for positions 59 to 66, don't fit: `"refused: a position of the password has no certified
letter"` in the error).

## 9. Running it

```
fable run 2026/day08/part1.fab 2026/day08/example     # dceacbed
fable run 2026/day08/part1.fab 2026/day08/input       # qvbdtwnjwqjdtwqv
scripts/run.sh 2026 8 1                               # both JavaScript builds, with timings
```

Both bundles take about 40 ms on the input. Scaling the start shows the unary certificate
(16 letters each, plain and `--opt` alike):

| start | time | |
|---|---|---|
| 1,683 (input) | 0.04 s | |
| 16,830 | 0.06 s | |
| 168,300 (`cases/far-start`) | 0.3 s | |
| 1,683,000 | 2.2 s | linear in the start: `intToNat`, `natEq` and `lenAfter` on Peano numbers |

and a 1,000-letter password from position 1 (`cases/long-password`) takes 60 ms, 3,000 letters
0.5 s. The plain algorithm is a few `Int` operations per letter at any start. The cost is the
certificate's `Nat` arithmetic, linear in the position. Part 2 moves the start by 10¹⁴, and
needs positions in binary.

`fable check` takes 6–7 s: about 3 s for the declarations and proofs, 1 s for the 71-letter
diagram and 3 s for the certified example.

The edge cases are in `cases/`: a one-letter seed (step 1 works, `aa`; later positions are
refused), a two-letter seed (the tightest full blocks), a start inside the seed and across its
end, length 0 (an empty password), CRLF line ends, start 0, `-1`, `6x0`, an empty seed, a seed
with a digit, a missing line, an empty file, start × 100 and a long password.
[`results.md`](results.md) shows each one under `fable run` and both builds: they all agree.

## Try breaking it

Variants in the scratchpad, each a small change to `part1.fab`:

| # | change | caught by | result |
|---|---|---|---|
| 1 | `fitsAt` drops the full-block test (`both(natEq(p, natAdd(l, k)), true)`) | checker | in `fullOf`: `cannot unify IsTrue(fitsAt(p, m, k, l)) with IsTrue(both(natEq(p, natAdd(l, k)), natEq(minN(S(m), natSub(l, m)), S(m))))` |
| 2 | `fitsAt` drops the position test | checker | the same message: once `fitsAt` is no longer the `both` of the two tests, neither `atOf` nor `fullOf` reads back |
| 3 | `follow` goes to m + k instead of m + j (j and k swapped) | checker | in `followSound`: `cannot unify (Id<Option<A>>[fits(…) ? follow<A>(seed, natAdd(natAdd(j, k), j), rest) : None<A>, …]) -> … with (Id<Option<A>>[follow<A>(seed, p, Cons<Hop>(MkHop(j, k), rest)), Some<A>(c)]) -> …` |
| 4 | `stepLen` copies m letters, not m + 1 (`addCut(l, m, m)`) | checker | in `lenStep`: `cannot unify Id<Nat>[…, addCut(lengthNat<A>(s), m, S(m))] with Id<Nat>[lengthNat<A>(extend<A>(s, m)), stepLen(lengthNat<A>(s), m)]` |
| 5 | `nthTake` (in `lib/list.fab`) claims the first j + k letters keep position j | checker | `cannot unify Id<Option<A>>[nth<A>(takeNat<A>(natAdd(j, k), Nil<A>), j), …] with Id<Option<A>>[…, nth<A>(Nil<A>, j)]` |
| 6 | `hopSound` hands `trivial` to `atOf` instead of the test | checker | `cannot unify Truth with IsTrue(fitsAt(p, natAdd(j, k), k, lenAfter(lengthNat<A>(seed), natAdd(j, k))))` |
| 7 | `settle` claims `found` by `Refl` | checker | `cannot unify Id<Option<A>>[nth<A>(grow<A>(seed, level(hops)), p), nth<A>(…)] with Id<Option<A>>[nth<A>(grow<A>(seed, level(hops)), p), Some<A>(c)]` |
| 8 | the spec forgets `reverse` | checker, by the diagram | `cannot unify … (that is, Id<String>["abcdeabccdedeabeabcc…", …]) with Id<String>[…, "abcdeacbedccaedebcaec…"]` |
| 9 | `wordText` reads backwards | checker, by the example | `… (that is, Id<String>["debcaecd", "debcaecd"] …) with … "dceacbed"` |
| 10 | `answerFor` forgets the `- 1` of "60th letter" | checker, by the example | `… (that is, Id<String>["refused: a position of the password has no certified letter", …` |
| 11 | `chainOf` uses m(m − 1)/2 for the block start | certificate | `refused: a position of the password has no certified letter` |

Variants 1–7 attack the proof: each is a **type error**. Variants 1 and 2 are the two tests
the argument relies on. As written they fail in `fullOf`, whose text spells out the old
`both(…)`. A consistent version of variant 1 (`fitsAt` is the position test alone, `atOf`
adapted to it, and `fullOf` claimed by `Refl`) still fails, at the claim:
`cannot unify Id<Nat>[minN(S(m), natSub(l, m)), minN(S(m), natSub(l, m))] with Id<Nat>[minN(S(m), natSub(l, m)), S(m)]`.
Without the full-block test, nothing gives `link` the block's length. Variant 3 is
the most natural bug in this puzzle (which end of the reversed block is which), and it can't be
written. Variants 8–10 are the parts no proof covers (the specification, the read-out, the
1-based start), and the compile-time example catches each. Variant 11 is a bug in the
untrusted plain code: the program refuses.

## What is *not* proven

- **The specification is trusted**: that `extend` is the puzzle's step (pinned by the 71-letter
  diagram), and that `Spot` (`found` and `Pinned`) is what "the letter of the password" means.
  Everything between the specification and the printed letters is proven: the hops, the
  lengths (`lenGrow`), and that every string of the process agrees (`agree`).
- **A short block.** When the string is too short for step N (only with a one-letter seed),
  the puzzle doesn't say what happens. Our `takeNat` copies what there is. The certificate never
  uses a short block (it tests fullness), so this only shapes what `Pinned` says about such
  seeds, and the program refuses them past the second letter.
- **Completeness.** That the program *answers* for every seed of two letters or more rests on
  the arithmetic of section 1 (every block is full, proven in part 2 as `fullAt`) and on the
  sweep of section 2, not on a proof that the plain code finds every chain. The plain code could still miss a position. That would be a refusal, never a wrong
  letter.
- **Parsing**: that `paramsOf` reads the three lines as the puzzle means them, and the library
  functions it relies on (`stringSplit`, `trim`, `parseIntStr`, `showInt`, `stringCodeAt`).
  Numbers must print back as their text and be non-negative (`parseIntStr` reads `-1` and
  `6x0`), and the seed must be letters.
- **The read-out** `wordText` and the conversions `intToNat(start - 1)`, `intToNat(len)`:
  unproven, pinned on the example.
- **The compiler and the libraries**: `fable:list`'s `appendList`, `reverse`, `lengthNat`,
  `joinWith` and `fable:nat`'s `natAdd`, `natSub`, `intToNat`, which the specification and the
  proofs use as they are, and the JavaScript the compiler emits (`results.md` compares it with
  `fable run`).

# Part 2: the same password, 10¹⁴ letters further on

**Puzzle.** Add 100000000000000 to the start. For the example, the password now starts at the
100000000000060th letter and reads `edebcaac`; ours starts at the 100000000001683rd.

Building the string is out of the question: after m steps it has about m²/2 letters, so
reaching 10¹⁴ takes about 14 million steps and a 100-terabyte string. Part 1's plain trace
back doesn't care. It is `Int` arithmetic, and `Int` is a BigInt. A Python version of it
(checked against the string-building one on every position up to 3,000 for four seeds) reads
**vbwtwnjvbdtqwnjv**. The first letter takes six hops, from position 10¹⁴ + 1682 to
26,532,776, 13,770, 263, 42, 8 and 0, in the seed.

**What breaks.** Part 1's *certificate* counts in unary. A position is a chain of `S`, and the
check walks it. Part 1's own table (section 9) is linear: 2.2 s at a start of 1.7 million.
Extrapolated to 10¹⁴, that is about four years per password. Everything the program computes at run time
must become binary. Its meaning must stay the `Nat` of the specification, because the
specification (`grow`, `nth`, `Spot`, `Pinned`) doesn't change at all.

**Plan.**

1. Binary numbers, `Bin`, with `inc`, `add` and `mul`, each proven against `natAdd` and
   `natMul` through `toNat : Bin -> Nat` (section 10). `toNat` appears only in types and erased
   proofs, so nothing ever computes a `Nat` of 10¹⁴.
2. A hop check without `lenAfter`. Part 1's length is a step-by-step recursion. For a seed of
   two letters or more it has a closed form, l0 + m(m + 1)/2, and every block is full. Both
   are proven once (section 11). A hop then costs one multiplication and two additions
   (section 12), and part 1's `link` does the rest.
3. The start from the input's text: the start and the offset are decimal numerals, and their
   meaning is a specification too (section 13).
4. A word type whose positions are binary, built in a loop. The first two attempts hit node's
   stack and then the checker's evaluator (section 14).

Today's new ideas:

- **Binary naturals proven against unary ones.** Compute in `Bin`, reason in `Nat`. The proofs
  are inductions on the bits, and need only six small `Nat` facts, with no commutativity.
- **Two descriptions of one function.** Part 1's `lenAfter` is the definition, step by step.
  `lenClosed` proves the closed form for every m, so the certificate can use it.
- **A witness instead of a division**: the hop carries t = m(m + 1)/2, and the check is
  2t = m(m + 1). Doubling is injective, so that pins t, with no halving to prove.
- **The meaning of a numeral as a specification**: `numeral`, Horner's rule in `Nat`. It ties
  the certified position to the input's digits, not to our conversion code.

Hitchhiker sections: §6 (indexed families, `Letters`), §16 (derived `Finite` for `Digit`), §23
(erasure: `toNat` and the proofs vanish), §24 (totality, and the fuel of section 15), §25
(loops).

The code is in [`part2.fab`](part2.fab). It imports part 1's specification and lemmas
(`grow`, `nth`, `Spot`, `pinnedOf`, `link`, `addCutIs`, `lenAfter`, …) and part 1's parser.

## 10. Binary numbers, proven against `Nat`

Least significant bit first, so that the recursion peels the low bit:

```fable
data Bin { BZ | B0(h : Bin) | B1(h : Bin) }

function toNat(b : Bin) -> Nat = switch b { BZ => Z; B0(h) => dbl(toNat(h)); B1(h) => S(dbl(toNat(h))); }

function inc(b : Bin) -> Bin = switch b { BZ => B1(BZ); B0(h) => B1(h); B1(h) => B0(inc(h)); }
```

`add` goes bit by bit, with the carry as an `inc`. `mul` is shift-and-add over the bits of its
first argument:

```fable
function mul(a : Bin, b : Bin) -> Bin = switch a {
  BZ => BZ;
  B0(x) => B0(mul(x, b));
  B1(x) => add(b, B0(mul(x, b)));
}
```

A hop multiplies m by m + 1, about 25 bits each here: a few hundred bit steps.

Each operation gets a soundness lemma, by induction on the bits. The interesting case of
addition is two odd numbers, (2x + 1) + (2y + 1) = 2(x + y + 1):

```fable
    B1(y) => trans(cong((z : Nat) => dbl(z), incSound(add(x, y))),
              trans(cong((z : Nat) => S(S(dbl(z))), addSound(x, y)),
               trans(cong((z : Nat) => S(S(z)), dblAdd(toNat(x), toNat(y))),
                     cong((z : Nat) => S(z), sym(plusSucc(dbl(toNat(x)), dbl(toNat(y))))))));
```

`incSound`, then the induction hypothesis, then 2(x + y) = 2x + 2y (`dblAdd`), then moving an
`S` out of the right argument (`plusSucc`). Read right to left, each `cong` is a rewrite under
a context. The whole kit is six facts about `Nat`, each an induction on the argument `natAdd`
or `natMul` recurses on: `plusSwap` (b + (a + x) = a + (b + x)), `plusAssoc`, `dblAdd`,
`dblPlus` (2a + x = a + (a + x)), `mulSucc` (a(b + 1) = a + ab) and `mulDbl` ((2a)b = 2(ab)).
The general ones (`plusSwap`, `plusAssoc`, `mulSucc`, and `subAdd`, `plusCancel` below) are in
[`lib/natprops.fab`](../../lib/natprops.fab), and so are the ones about `dbl` (section N6). `Bin`
and its soundness lemmas are in [`lib/bin.fab`](../../lib/bin.fab), for later days to import.
Commutativity is never needed. `mulSound` is then two lines:

```fable
erased function mulSound(a : Bin, b : Bin) -> Id<Nat>[toNat(mul(a, b)), natMul(toNat(a), toNat(b))] = switch a {
  BZ => Refl;
  B0(x) => trans(cong((z : Nat) => dbl(z), mulSound(x, b)), sym(mulDbl(toNat(x), toNat(b))));
  B1(x) => trans(addSound(b, B0(mul(x, b))),
            cong((z : Nat) => natAdd(toNat(b), z), trans(cong((z : Nat) => dbl(z), mulSound(x, b)), sym(mulDbl(toNat(x), toNat(b))))));
}
```

**Equality, and the zeros.** A number has more than one spelling: `mul(B0(BZ), b)` leaves
`B0(BZ)`, which is 0. Structural equality would be sound but would refuse correct
certificates, so `binEq` lets a zero match any run of `B0`s (`isZero`). Its soundness lemma is
the only fact the certificate needs about it:

```fable
erased function binSound(a : Bin, b : Bin, h : IsTrue(binEq(a, b))) -> Id<Nat>[toNat(a), toNat(b)] = switch a {
```

Only soundness: if `binEq` missed an equality, the program would refuse, not lie.

**`toNat` never runs.** It is a function like any other, and it is called in the source in a
few run-time positions: `MkSpot(seed, toNat(p), c, …)` passes it as `Spot`'s data parameter.
But data parameters and erased fields are dropped from the JavaScript (`MkSpot` is
`(c) => …`), so the bundles call `toNat` only in one place, `nth(seed, toNat(p))` at the end
of a chain, where p is a seed position. That call sits behind a guard,
`binToInt(p) < length(seed)`, which needs no proof: a broken chain ending at 10¹⁴ is refused
instead of building a 10¹⁴-cell `Nat`.

## 11. The length in closed form

A hop needs the length of the string after m steps. Part 1's `lenAfter` follows the
specification step by step: each step adds min(m + 1, l − m) letters. That is O(m²) `Nat`
work, and m is 1.4·10⁷ here. With full blocks the length is l0 + tri(m), with
tri(m) = 1 + 2 + … + m, and **every block is full for a seed of two letters or more**: step
m + 1 needs l ≥ 2m + 1, and l0 + tri(m) − (2m + 1) = (m − 1)(m − 2)/2 + (l0 − 2) ≥ 0.

That last inequality is the paper argument to translate. Inequalities with `natSub` and `minN`
are awkward, so the statement is an *addition*, which makes them compute away. From step 1
on, the length is (n + 1) + (n + 2) + a slack:

```fable
function slack(r : Nat, n : Nat) -> Nat = switch n { Z => r; S(q) => natAdd(q, slack(r, q)); }

erased function lenShape(r : Nat, n : Nat) -> Id<Nat>[lenAfter(S(S(r)), S(n)), natAdd(S(n), natAdd(S(S(n)), slack(r, n)))] = switch n {
```

(the seed has r + 2 letters). In that form, step n + 2's block is visibly there: drop n + 1
letters (`subAdd`: (a + b) − a = b) and n + 2 are left, with `slack` to spare
(`minAdd`: min(a, a + d) = a):

```fable
erased function fullFrom(n : Nat, d : Nat, l : Nat, e : Id<Nat>[l, natAdd(S(n), natAdd(S(S(n)), d))]) -> Id<Nat>[minN(S(S(n)), natSub(l, S(n))), S(S(n))] =
  trans(cong((z : Nat) => minN(S(S(n)), natSub(z, S(n))), e),
    trans(cong((z : Nat) => minN(S(S(n)), z), subAdd(S(n), natAdd(S(S(n)), d))), minAdd(S(S(n)), d)))
```

Starting at step 1 matters. From step 0 the slack would go r + 1, r, r, r + 1, …: its first
step *subtracts* one. From step 1 it only ever adds n, and `lenShape`'s inductive step is
`addCutIs` (part 1's single-pass length), `fullFrom` and one rearrangement (`plusTwo`). Then
`fullAt` (every block is full) and the closed form follow:

```fable
erased function lenClosed(r : Nat, m : Nat) -> Id<Nat>[lenAfter(S(S(r)), m), natAdd(tri(m), S(S(r)))] = switch m {
  Z => Refl;
  S(q) => trans(addCutIs(lenAfter(S(S(r)), q), q, S(q)),
           trans(cong((z : Nat) => natAdd(z, lenAfter(S(S(r)), q)), fullAt(r, q)),
            trans(cong((z : Nat) => natAdd(S(q), z), lenClosed(r, q)), sym(plusAssoc(S(q), tri(q), S(S(r)))))));
}
```

`fullSeed` and `closedSeed` restate both for a `seed` that passed `twoPlus(seed)` (a `switch`
on the seed refines the hypothesis to `IsTrue(false)` for zero or one letter). The puzzle's
own diagram is a seed of five letters; a one-letter seed has short blocks from step 2 on, and
part 2 refuses it (part 1 certifies its second letter, `cases/one-letter-seed-step-1`).

**tri(m) without dividing by two.** The plain code knows t = m(m + 1)/2. Rather than prove a
binary halving, the hop carries t, and the check is 2t = m(m + 1):

```fable
erased function triDbl(m : Nat) -> Id<Nat>[dbl(tri(m)), natMul(m, S(m))] = switch m {
```

`dblInj` (doubling is injective) then turns a passed check into t = tri(m). This is the
certificate pattern of every day so far, at the smallest scale: verifying a witness is easier
than computing it.

## 12. A binary hop

A hop is part 1's (j, k) in binary, with the witness t:

```fable
data BHop { MkBHop(j : Bin, k : Bin, t : Bin) }

function bfits<A>(seed : List<A>, p : Bin, j : Bin, k : Bin, t : Bin) -> Bool =
  both(twoPlus(seed), both(binEq(B0(t), mul(add(j, k), inc(add(j, k)))), binEq(p, add(add(t, lenBin(seed)), k))))
```

Three tests: the seed has two letters, `B0(t)` (that is 2t) is m(m + 1), and p = t + l0 + k.
`lenBin` counts the seed in binary, proven by `lenBinSound`. `bfollow` and `bfollowSound` have
part 1's shape. The new part is `bstep`, which turns a passed `bfits` into part 1's `link`. In
section 7 `link` takes two equations, `at` and `full`; here they come from

```fable
erased function posOf<A>(seed : List<A>, p : Bin, j : Bin, k : Bin, t : Bin, two : IsTrue(twoPlus(seed)),
    ht : IsTrue(binEq(B0(t), mul(add(j, k), inc(add(j, k))))), hp : IsTrue(binEq(p, add(add(t, lenBin(seed)), k))))
    -> Id<Nat>[toNat(p), natAdd(lenAfter(lengthNat(seed), natAdd(toNat(j), toNat(k))), toNat(k))] =
```

(the position: `binSound`, `addSound` twice, `triOf`, `lenBinSound`, `closedSeed`) and from
`fullSeed` (the full block). `link` itself, with its list lemmas and the pinning argument, is
part 1's, unchanged. Only the arithmetic that feeds it is new. That is why section 7's `link`
was refactored to take the equations rather than part 1's `Bool`: the same lemma now serves
two different checks.

## 13. The start: a numeral is a specification too

The answer must be about the position the puzzle names, start + 10¹⁴ − 1. The program has the
start as an `Int`. Converting an `Int` to `Bin` by halving is easy, but the release can't
prove anything about `n / 2` (no `Int` lemmas), so a type such as
`Spot(seed, toNat(fromInt(start - 1 + 100000000000000)))` would certify the letters of
whatever position `fromInt` returns. A bug there would print a wrong password with a valid
certificate.

So the start and the offset are read as what they are, decimal numerals, and their meaning is
a specification, Horner's rule in `Nat`:

```fable
function numFrom(acc : Nat, ds : List<Digit>) -> Nat = switch ds {
  Nil => acc;
  Cons(d, rest) => numFrom(natAdd(natMul(acc, intToNat(10)), digitNat(d)), rest);
}
```

(`Digit`, `numeral` and the binary reading below are in [`lib/decimal.fab`](../../lib/decimal.fab).)
`binFrom` is the same fold in binary (`add(mul(acc, tenBin), digitBin(d))`), and
`binFromSound` proves it equal, from `addSound`, `mulSound` and `digitSound`. `digitSound` is a
proof by computation over the ten digits: a typo in the binary table (`D7 => B0(B1(B1(BZ)))`)
is a type error that prints both sides:
`cannot unify Id<Nat>[toNat(digitBin(D7)), toNat(digitBin(D7))] (that is, Id<Nat>[S(S(S(S(S(S(Z)))))), S(S(S(S(S(S(Z))))))], …) with Id<Nat>[toNat(digitBin(D7)), digitNat(D7)] (that is, Id<Nat>[S(S(S(S(S(S(Z)))))), S(S(S(S(S(S(S(Z)))))))], …)`.
The digits are parsed with `has Finite(Digit).all()`: the digit whose value prints as the
character.

The answer then states the start as an equation over the numerals, p + 1 = start + offset:

```fable
data Password<A>(seed : List<A>, start : List<Digit>, offset : List<Digit>, n : Nat) {
  MkPassword(p : Bin, e : Bin, erased first : Id<Nat>[S(toNat(p)), natAdd(numeral(start), numeral(offset))],
             erased count : Id<Nat>[toNat(e), natAdd(n, toNat(p))], word : Letters<A>(seed)[p, e])
}
```

The offset is a parameter (the program's second argument, default `100000000000000`), so
`fable run 2026/day08/part2.fab -- 2026/day08/input 0` is part 1 through part 2's code:
`qvbdtwnjwqjdtwqv`. On positions 0–2999 for seeds of 2, 3, 5 and 8 letters, part 1 and part 2
with offset 0 print the same 3,000 letters.

## 14. The word, and an evaluator that evaluates erased proofs

The word type took three tries, and each failure taught something.

**Try 1: front to back.** `Letters(seed)[p, r]`, r letters from p, with the rest at `inc(p)`.
No cast is needed (each `Then` puts its rest at `inc(p)`), but the builder recursed once per
letter: a 6,000-letter password overflowed node's stack (`RangeError: Maximum call stack size
exceeded`). Part 1's loop handled any length.

**Try 2: part 1's `Word`, back to front.** Keep part 1's `Word(seed)[natAdd(r, s0), e]` with
erased `Nat` indices, carry the binary position b of `natAdd(r, s0)` in the loop, with an
erased equation `eb : Id<Nat>[toNat(b), natAdd(r, s0)]`. Each step checks the next chain's
position against b and derives the next `eb` from the last one. It checked and ran fast,
but `fable check` went from 10 s to 22 s. The compile-time example's share doubled with each
letter: 0.8 s for 1 or 2 letters, 1.3 s for 6, 6.6 s for 8.

The cause is the evaluator again (section 5), with a twist: **it evaluates erased arguments
too**, even into a function that ignores them. In the loop, the new position proof went both to
the spot (`MkSpot`'s erased fields) and to the next step, which builds its own proof from it.
So each step evaluates the previous proof twice, and that one evaluates its predecessor twice:
2ⁿ. A ten-line loop shows it. Passing `trans(e, Refl)` to an ignoring `use` *and* to the
recursive call takes 1.3 s at 16 steps, 4.1 s at 18 and 16.5 s at 20. With `use(Refl, …)` it
is 0.6 s at 16 steps.

**Try 3: a proof per link.** The fix is to have no chain of proofs. Each link of the word
carries its own, local, proof that the next position is one more:

```fable
data Letters<A>(seed : List<A>)[p : Bin, e : Bin] {
    Ends<e : Bin>() -> Letters<A>(seed)[e, e]
  | Then<p : Bin, b : Bin, e : Bin>(spot : Spot<A>(seed, toNat(p)), erased next : Id<Nat>[S(toNat(p)), toNat(b)], rest : Letters<A>(seed)[b, e]) -> Letters<A>(seed)[p, e]
}
```

The loop takes each chain's binary position from the plain code (a hint, `MkChain(at, hops)`),
checks `inc(at) = b` (`before`, a value holding the erased proof), and puts the letter in front.
Nothing passes from one step's proof to the next:

```fable
function spellB<A>(seed : List<A>, b : Bin, erased e : Bin, acc : Letters<A>(seed)[b, e], chains : List<Chain>) -> Option<From<A>(seed, e)> = switch chains {
  Nil => Some(MkFrom(b, acc));
  Cons(ch, more) => switch before(ch.at, b) {
    None => None;
    Some(bf) => switch spotB(seed, ch.at, ch.hops) {
      None => None;
      Some(sp) => spellB(seed, ch.at, e, Then(sp, bf.e, acc), more);
    };
  };
}
```

The loop ends wherever the chains end. That is an unknown p, hence `From`, a word with its
start as a field. Two binary tests on the finished word give the answer's two equations,
each a fresh proof: p + 1 = start + offset (`firstOf`), and e = p + n (`countOf`, via
`natBinOnto`, which adds n one `inc` at a time). That the word then has n letters is a
lemma, not a reading of the type: `span` shows that a word from p to e has e − p letters (each
link adds one), and `wordSize` cancels p (`plusCancel`):

```fable
erased function wordSize<A>(seed : List<A>, sd : List<Digit>, od : List<Digit>, n : Nat, a : Password<A>(seed, sd, od, n)) -> Id<Nat>[size(seed, a.word), n] =
  plusCancel(size(seed, a.word), n, toNat(a.p), trans(sym(span(seed, a.word)), a.count))
```

This is a loop again (`spellB` is a `while (true)` in both bundles), and the check is back to
8–9 s.

**What the compile-time examples can afford.** The examples run `answerIn`, the function
`main` calls after parsing, on the puzzle's seed: offset 0 (`dceacbed`) and offset 1000
(`eccaedeb`, three or four hops per letter, checked against the Python reference). The
puzzle's own part 2 example, offset 10¹⁴, runs only at run time (`2026/day08/example`): Horner's
rule reads its accumulator more than once per digit, and without sharing the checker's cost
grows about ×3 per digit: checking with a 9-digit offset took 16 s, with 11 digits 141 s. The
JavaScript reads 15 digits in microseconds.

## 15. The plain code, with fuel

Part 1's plain code (Newton's `isqrt`, the trace back) is general recursion, fine at run time.
But a type can only name total functions:

```
totality error: `part2.answerFor` may not terminate, so it cannot appear in a type: it reaches `newton`, whose recursion has no argument that gets structurally smaller. …
```

Part 1's example avoided that by writing the hops as literals. Part 2's examples run the plain
code itself, so every loop gets a `Nat` of fuel, 256 rounds, far more than any of them needs
(`isqrtF(n, fuel)` and `newtonF`, also in `lib/int.fab`):

```fable
function newtonF(n : Int, x : Int, y : Int, f : Nat) -> Int = switch f {
  Z => x;
  S(g) => y >= x ? x : newtonF(n, y, (y + n / y) / 2, g);
}
```

Fuel is harmless in untrusted code: running out gives a wrong hint, and the certificate
refuses it. The same holds for `binOfFuel` (`lib/bin.fab`), the `Int`-to-`Bin` conversion of the hints, which
halves at most 256 times. An offset of 10⁷⁶ (253 bits) still works (`cases/offset-10-76`),
and 10⁷⁸ is refused (`cases/offset-10-78`). Section 13's start check is what makes that a
refusal and not a wrong answer.

## Running part 2

```
fable run 2026/day08/part2.fab 2026/day08/example          # edebcaac
fable run 2026/day08/part2.fab 2026/day08/input            # vbwtwnjvbdtqwnjv
fable run 2026/day08/part2.fab -- 2026/day08/input 0       # qvbdtwnjwqjdtwqv, part 1's answer
scripts/run.sh 2026 8 2                                    # both JavaScript builds, with timings
```

Both bundles take about 40 ms on the input. The size of the position no longer matters, only
the length of the password does:

| run | time |
|---|---|
| input (16 letters at 10¹⁴) | 0.04 s |
| offset 10⁷⁶ | 0.04 s |
| 1,000 letters at 10¹⁴ | 0.11 s |
| 10,000 letters | 0.57 s |
| 100,000 letters | 5.6 s |

About six hops per letter, each one multiplication and two additions on numbers of up to 50 bits. A sweep of 150
random runs (seeds of 2–12 letters, starts up to 10¹⁵, offsets up to 10³⁰, lengths up to 20,
both bundles) matches the Python reference everywhere. `fable check` takes 8–9 s, 6 s of
it for part 1, which part 2 imports.

The new cases are `.args` files for the offset: offset 0 on the input (part 1's answer),
offset 1000 on the example (the compile-time one), 10⁷⁶, 10⁷⁸ (refused: past the fuel), and
`1e14` (refused: not a number). Part 1 ignores the argument. Every older case also runs through
part 2 at offset 10¹⁴, and [`results.md`](results.md) shows all three builds agree.

## Try breaking part 2

| # | change | caught by | result |
|---|---|---|---|
| 1 | `bfits` drops the 2t = m(m + 1) test | checker | in `bstep`: `cannot unify IsTrue(bfits<A>(seed, p, j, k, t)) with IsTrue(both(twoPlus<A>(seed), both(binEq(B0(t), …` |
| 2 | `bfits` drops the position test | checker | the same message |
| 3 | `bfits` drops the two-letter test | checker | the same message |
| 4 | variant 1, consistent: `bstep` hands `posOf` `trivial` for the test | checker | `cannot unify Truth with IsTrue(binEq(B0(t), mul(add(j, k), inc(add(j, k)))))` |
| 5 | the test is t = m(m + 1), forgetting to double | checker | in `bstep`, as 1 |
| 6 | `bfits` reads the seed's length as `bin(length(seed))` | checker | in `bstep`, as 1: only `lenBin` has a proof |
| 7 | `bfollow` goes to m + k (j and k swapped) | checker | in `bfollowSound`: `cannot unify (Id<Option<A>>[bfits<A>(seed, p, j, k, t) ? bfollow<A>(seed, add(add(j, k), j), rest) : None<A>, …` |
| 8 | `tenBin` is 9 | checker | in `binFromSound`: `cannot unify Id<Nat>[toNat(binFrom(add(mul(acc, tenBin), digitBin(d)), rest)), …` |
| 9 | `digitBin` has D7 as 6 | checker | in `digitSound`, the message of section 13 |
| 10 | the answer drops the start test (`both(true, …)` in `wordTest`) | checker | in `finish`: `cannot unify IsTrue(wordTest(sd, od, n, p, e)) with IsTrue(both(binEq(inc(p), …` |
| 11 | the answer drops the length test | checker | the same message |
| 12 | `Password` says p = start + offset (1-based) | checker | in `finish`: `cannot unify Id<Nat>[S(toNat(p)), natAdd(numeral(sd), numeral(od))] with Id<Nat>[toNat(p), …]` |
| 13 | `spellB` calls `before(b, ch.at)`, the wrong way round | checker | `cannot unify Id<Nat>[S(toNat(b)), toNat(ch.at)] with Id<Nat>[S(toNat(ch.at)), toNat(b)]`, but see below |
| 14 | the plain code's k is one too big | the example | `"refused: a position of the password has no certified letter"` at compile time |

Variants 1–13 are type errors. As in part 1, dropping a test (1–3, 5, 10, 11) fails first
where the proof spells out the full test; variant 4 is the consistent version, and fails at
the missing fact. Variant 14 is untrusted code: the compile-time example refuses, and so does
the input at run time (`refused: …`, with the examples removed).

**A hidden error.** Variant 13's type error is real, but `fable check` doesn't print it:
it prints only the compile-time example's failure (the word is refused). Delete the examples
and the error at `spellB` appears. A 24-line file shows it: a type error in a constructor
argument whose implicits (`Then<p, b, e>`) are inferred is not reported when a later example
fails. A failing example usually means a bug in the code it runs, so check this before
debugging the code: comment the examples out and check again. (The program is never accepted:
when the example passes, the type error is reported.)

## What is *not* proven in part 2

Part 1's list applies (the specification, parsing, the compiler and the libraries), with these
changes:

- **The meaning of a numeral**, `numeral` (Horner's rule in `Nat`, most significant digit
  first) and the digit table `digitInt`, are specification. The start's digits come from part
  1's parser (`showInt` of a start that printed back as the input's text), and the offset's from
  the command line: parsing.
- **The read-out** `lettersText` is unproven. It is pinned by the two compile-time examples and
  by the run-time `2026/day08/example`.
- **Seeds of one letter** are refused: the closed form needs two letters (`twoPlus`). Part 1
  certifies a one-letter seed's second letter; part 2 doesn't.
- **Completeness**, as in part 1: the program answers whenever the plain code's hints are
  right, which the sweep tests but nothing proves. A wrong hint is a refusal.
- Nothing about binary arithmetic is trusted: `inc`, `add`, `mul`, `binEq`, `lenBin`,
  `natBinOnto` and the closed form of the length are all proven against `Nat`.
