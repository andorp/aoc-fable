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
   `takeN(S(m), dropN(m, s))`, "in the reverse order" is `reverse`, "to the end" is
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

- **Reasoning about positions in a list.** The specification is list code (`nth`, `takeN`,
  `dropN`, `reverse`, `appendList`), and the proofs are one small induction per list operation:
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
bug with a family that has an implicit type, a value parameter and an index (section 8).

The code is in [`part1.fab`](part1.fab). Hitchhiker sections: §5 (refinement, `impossible`),
§6 and §19 (indexed families), §7 (conversion by evaluation), §9 (`IsTrue`), §23 (erasure), §24
(totality), §25 (loops). Like Day 7, the code is checked with the released fable 0.48.0, so we
write our own `andL`/`andR`, use `both` instead of `&&` in tested `Bool`s, and pass data
parameters to constructors explicitly (`MkSpot(seed, p, c, …)`).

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
Our specification then copies the letters there are (`takeN` stops at the end of the list),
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
overflows):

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

`takeN(n, xs)` and `dropN(n, xs)` recurse on `n` first, then on the list, the same way. Then the
puzzle's sentence, word for word:

```fable
function extend<A>(s : List<A>, m : Nat) -> List<A> = appendList(s, reverse(takeN(S(m), dropN(m, s))))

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
`takeN(S(m), dropN(m, s))` would be proven as faithfully as the right version, and this line is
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
data Word(seed : List<String>)[p : Nat, q : Nat] {
    Empty<p : Nat>() -> Word(seed)[p, p]
  | More<p : Nat, q : Nat>(spot : Spot<String>(seed, p), rest : Word(seed)[S(p), q]) -> Word(seed)[p, q]
}
```

A `Word(seed)[s0, natAdd(n, s0)]` is the n letters from position s0.

## 4. Lists: one lemma per operation

The certificate's argument (section 7) goes through `extend` one operation at a time, so each
operation gets a lemma about `nth`, by induction:

| lemma | statement |
|---|---|
| `nthAppL` | a letter of `xs` is still there in `appendList(xs, ys)` |
| `nthAppR` | `nth(appendList(xs, ys), |xs| + k) = nth(ys, k)` |
| `nthRevOnto` | reversed, a list of j + k + 1 letters has at k the letter that was at j |
| `nthTake` | `nth(takeN(j + k + 1, xs), j) = nth(xs, j)` |
| `nthDrop` | `nth(dropN(m, s), j) = nth(s, m + j)` |
| `filled` | a list of j + k + 1 letters that settles on c at j has `Some(c)` there |

and four about lengths (`lenAppend`, `lenRevOnto`, `lenTake`, `lenDrop`). The interesting one is
reversal. `fable:list`'s `reverse(xs)` is `reverseOnto(xs, Nil)`, an accumulator loop, so the
lemma is about `reverseOnto` with any accumulator:

```fable
erased function nthRevOnto<A>(xs : List<A>, acc : List<A>, j : Nat, k : Nat, e : Id<Nat>[lengthNat(xs), S(natAdd(j, k))]) -> Id<Option<A>>[nth(reverseOnto(xs, acc), k), nth(xs, j)] = switch xs {
  Nil => impossible "a list of j + k + 1 letters is not empty";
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
`S(natAdd(j, k))` letters for the same reason. Only two arithmetic facts are needed in the whole
file, `plusZero` (a + 0 = a) and `plusSucc` (a + (b + 1) = (a + b) + 1), both one-line
inductions.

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
  S(q) => nthAppL(grow(seed, natAdd(q, a)), reverse(takeN(S(natAdd(q, a)), dropN(natAdd(q, a), grow(seed, natAdd(q, a))))), i, x, stays(seed, a, q, i, x, h));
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
`e : Id<Bool>[fits(…), s]`, splits with `if (s)`, and recovers `IsTrue(fits(…))` with `trueOf`.
In the `false` branch the hypothesis is `Id[None, Some(c)]`, closed with `switch h { }`.

**The key lemma**, `link`, is where the argument lives. Its comment, and every step of it, is a
lemma call:

```
nth(s ++ reverse(zs), p) = nth(s ++ reverse(zs), |s| + k)   p = l + k = |s| + k  (`atOf`, `lg`)
                         = nth(reverse(zs), k)              `nthAppR`
                         = nth(zs, j)                       |zs| = j + k + 1     (`nthRevOnto`, `blockFull`)
                         = Some(c)                          `filled`, since nth(zs, j) is
                                                            nth(s, m + j) (`nthTake`, `nthDrop`),
                                                            which settles on c (`st`)
```

with s = `grow(seed, m)`, zs = `takeN(S(m), dropN(m, s))` and l = `lenAfter(…)` (`lg` is
`lenGrow`). The last step is the subtle one. The rest of the chain proves that position m + j
has c in the string after `level(rest)` steps, which may be *more* steps than m. We need it in
the string after exactly m steps, which is where the block was copied from. Section 6 bridges
that: `pinnedOf` says every string that reaches m + j has c there, and `filled` says the string
after m steps does reach it, because the block was full.

`atOf` and `fullOf` read the two halves of `fitsAt` as equations (`andL`/`andR`, then
`natSound`, the induction that `natEq` is sound). They are stated for any `l`, which keeps
`link`'s terms short: the length enters once, through `lg`.

**What a hop costs.** `lenAfter(l0, m)` is O(m²) `Nat` steps (each `addCut` peels m), and
`natEq(p, natAdd(l, k))` is O(p). A chain has O(log log p) hops, so a letter costs O(p): the
check is unary. On our input that is 16 letters × ~1,700 `S` cells. The algorithm's advantage
(no string) is real in the plain code, but the certificate still pays for the size of the
position, just not for the string. Section 9 has the numbers.

The certified letter, if the chain passes:

```fable
function settle<A>(seed : List<A>, p : Nat, hops : List<Hop>, o : Option<A>, erased e : Id<Option<A>>[follow(seed, p, hops), o]) -> Option<Spot<A>(seed, p)> = switch o {
  None => None;
  Some(c) => Some(MkSpot(seed, p, c, level(hops), followSound(seed, p, hops, c)(e), pinnedOf(seed, p, c, level(hops), followSound(seed, p, hops, c)(e))));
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
function spell(seed : List<String>, s0 : Nat, r : Nat, e : Nat, acc : Word(seed)[natAdd(r, s0), e], chains : List<List<Hop>>) -> Option<Word(seed)[s0, e]> = switch r {
  Z => Some(acc);
  S(q) => switch chains {
    Nil => None;
    Cons(hs, more) => switch spotAt(seed, natAdd(q, s0), hs) {
      None => None;
      Some(sp) => spell(seed, s0, q, e, More(seed, sp, acc), more);
    };
  };
}
```

When r reaches `Z`, `natAdd(Z, s0)` is `s0`: the word starts where it should. `answerIn` starts
the loop with `Empty(seed) : Word(seed)[natAdd(n, s0), natAdd(n, s0)]` and gets a
`Word(seed)[s0, natAdd(n, s0)]`, n letters from s0. (Counting r *down* is what makes this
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
parameter among the fields. `Word` holds `String` letters only, so it is monomorphic.
`Spot<A>` has no index and stays generic.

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
fable run day08/part1.fab day08/example     # dceacbed
fable run day08/part1.fab day08/input       # qvbdtwnjwqjdtwqv
scripts/run.sh 8 1                          # both JavaScript builds, with timings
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
certificate's `Nat` arithmetic, linear in the position. A start of 10¹² would need positions in
binary (Day 7's `Bits`), and list lemmas that don't count in unary.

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
| 5 | `nthTake` claims the first j + k letters keep position j | checker | `cannot unify Id<Option<A>>[nth<A>(takeN<A>(natAdd(j, k), Nil<A>), j), …] with Id<Option<A>>[…, nth<A>(Nil<A>, j)]` |
| 6 | `hopSound` hands `trivial` to `link` instead of the test | checker | `cannot unify Truth with IsTrue(fits(lengthNat<A>(seed), p, j, k))` |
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
  the puzzle doesn't say what happens. Our `takeN` copies what there is. The certificate never
  uses a short block (it tests fullness), so this only shapes what `Pinned` says about such
  seeds, and the program refuses them past the second letter.
- **Completeness.** That the program *answers* for every seed of two letters or more rests on
  the arithmetic of section 1 (every block is full) and on the sweep of section 2, not on a
  proof. The plain code could still miss a position. That would be a refusal, never a wrong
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
