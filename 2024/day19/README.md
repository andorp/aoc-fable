# 2024 Day 19: Linen Layout. Every design decided with its evidence, and nothing left to test

**Puzzle.** Towels have patterns of coloured stripes, and there are as many towels of each pattern as we like. A design is a longer row of stripes. How many of the designs can be laid out exactly, with towels one
after the other? In the example, **6** of 8.

Our input has 447 patterns of 1 to 8 stripes, and 400 designs of 40 to 60. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **267**.

**Plan.**

1. Say what "possible" means with no search in it: some row of towels has these stripes.
2. A design is possible if some towel stands at its front and what remains is possible. Prove that, in both directions.
3. Decide the designs from the right, with a table that has an answer for every remainder. Find the towels at the front with a trie.
4. Count the designs. Each answer in the table comes with its evidence, so there is nothing to test afterwards.

Today's ideas:

- **A count needs both answers right.** A "no" that is wrong makes the count wrong as much as a wrong "yes". So each design ends with a proof or a refutation (`Settled`).
- **A table that knows what it is about.** The entry for a remainder has a type that names that remainder. No index into the design exists, so none can be off by one.
- **A fast structure with a small meaning.** The trie is a tangle of flags and pointers, and three theorems reduce it to the list of words it was built from.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §19 (indexed families), §23 (erasure). Written for the released fable 0.48.1.

## 1. The input

```fable
data Stripe { White | Blue | Black | Red | Green }
function letter(s : Stripe) -> String = switch s { White => "w"; Blue => "u"; Black => "b"; Red => "r"; Green => "g"; }
const Pattern : Type = NonEmpty<Stripe>;
data Onsen { MkOnsen(towels : List<Pattern>, designs : List<Pattern>) }
```

`NonEmpty<A>` ([`lib/trie.fab`](../../lib/trie.fab)) is a first element and a list of others, so a towel without stripes can't be written. The puzzle doesn't say that there are none, and such a towel would add nothing.
Designs have the same type.

The file is read by printing it back ([2026 Day 11](../../2026/day11/README.md), [2025 Day 5](../../2025/day05/README.md)): `written` prints an `Onsen` as the puzzle does, `guess` reads one without checking anything, and `readDoc` keeps the guess only if it prints
as the file. An unknown letter is guessed as a white stripe, and prints as `w`: refused. The same happens to an empty pattern (`r, , g`), to `r,g` without the space, and to a blank line between designs.

## 2. The specification

```fable
function laid(row : List<Pattern>) -> List<Stripe> = switch row { Nil => Nil; Cons(t, more) => appendList(lettersOf<Stripe>(t), laid(more)); }
prop Possible(towels : List<Pattern>, design : List<Stripe>) {
  MkPossible(row : List<Pattern>, ours : (t : Pattern, e : Elem<Pattern>[t, row]) -> Elem<Pattern>[t, towels], match : Id<List<Stripe>>[laid(row), design])
}
```

This is the puzzle's text, clause by clause. There is a row of towels. Each of them has one of our patterns (`ours`), and nothing says that a pattern is used once, which is "as many towels with that pattern as you need".
Their stripes *are* the design (`match`): an equation, not "begins with", so nothing may stick out at the end. A pattern is a list, so no towel is ever flipped.

`Possible` can't be run: the rows of towels never end. It is only what the proofs are about.

"How many designs?" is a relation too, new in [`lib/settled.fab`](../../lib/settled.fab):

```fable
data Tallies<A>(P : (A) -> Prop)[xs : List<A>, n : Int] {
    NoneLeft -> Tallies<A>(P)[Nil<A>, 0]
  | OneMore<x : A, xs : List<A>, n : Int>(yes : P(x), rest : Tallies<A>(P)[xs, n]) -> Tallies<A>(P)[Cons<A>(x, xs), n + 1]
  | NotThis<x : A, xs : List<A>, n : Int>(no : (h : P(x)) -> Absurd, rest : Tallies<A>(P)[xs, n]) -> Tallies<A>(P)[Cons<A>(x, xs), n]
}
```

One line per case: x has the property and counts, or it provably doesn't. `NotThis` is where a refutation is asked for. Without it, a program could leave out what it failed to find. `oneTallies` proves that a list has only
one such number, so the answer is a number and not a bound:

```fable
data Answer(o : Onsen) { MkAnswer(n : Int, erased ok : Tallies<Pattern>(CanShow(o.towels))[o.designs, n]) }
```

Why not [2025 Day 4](../../2025/day04/README.md)'s `HowMany`? It counts different *things*. A design that is on the list twice is one thing, and the puzzle asks about designs on the list ([`cases/repeated-design`](cases/repeated-design) gives 2).

## 3. The algorithm

**Backtracking.** Try every towel at the front, and go on with the rest. When nothing fits, go back and try the next towel. The danger is that the same remainder is asked about again and again, once for each way to get there. With the towels `r, rr, rrr, rrrr`
and a design of n red stripes and a green one that no towel has, that is 22,175 calls for n = 15 and 590,081 for n = 20, about twice as many for each further stripe.
[`cases/many-dead-ends`](cases/many-dead-ends) has n = 60.

Our input doesn't show it. 131 of its 133 impossible designs have no towel at all that fits their front, and backtracking needs 7,194 calls for all 400 designs. A program without a table would be right and fast here, and we can't tell from
the answer. (Always taking the longest towel that fits doesn't work, even here: 229 instead of 267.)

**Dynamic programming.** Whether a remainder is possible depends only on the remainder, and a design of n stripes has n + 1 of them, the empty one included. Go from the right, and when we ask about a remainder, all shorter ones are known. No recursion, and no
question is asked twice.

**The trie.** At each place we need the towels that fit there. Comparing with each of the 447 costs 447 · 19,901 ≈ 8.9 million tests on our input. That would do, but a trie does it with less: a tree in which words with the same beginning share a path.
Walk down it along the design, and at each node where a word ends, ask the table about what is left. The walk stops at the first stripe that no word has there. Our 447 towels, 2,010 stripes, make 801 nodes, and a count in Python of the
nodes that our walk visits gives 78,662 for the whole input, about 4 per stripe.

For a design of n stripes that is O(n · L · 5) at most in a trie where a letter leads down one path, with L the longest towel and 5 the colours. The number of towels is gone from it, except for reading them: 10,000 towels of 9 stripes with 400 designs take 0.10 s in all.

## 4. The table

```fable
data Suffixes<A>(V : (List<A>) -> Type)[xs : List<A>] {
    SEnd(v : V(Nil<A>)) -> Suffixes<A>(V)[Nil<A>]
  | SAt<xs : List<A>>(x : A, v : V(Cons<A>(x, xs)), rest : Suffixes<A>(V)[xs]) -> Suffixes<A>(V)[Cons<A>(x, xs)]
}
```

New in [`lib/suffixes.fab`](../../lib/suffixes.fab). In an array, `ok[i]` means "the design from i on is possible" because we say so. Here the type says it: an entry in front of `xs` is a `V(Cons(x, xs))`. In our table V is "`Possible`, settled":

```fable
data Settled(P : Prop) { Proved(erased yes : P) | Refuted(erased no : (h : P) -> Absurd) }
```

`Settled` is `lib/prop.fab`'s `Decided` for a proposition that has no `Bool` to compare with. Both fields are erased, so in the JavaScript an entry is one of two constants.

`suffixesOf` builds the table in a loop over the reversed design, one entry at a time. `step` gets the table of everything to the right:

```fable
  Cons(x, more) => suffixesOnto<A>(V, step, more, Cons<A>(x, done), SAt<A, V, done>(x, step(x, done, t), t));
```

The result is a table of `reverse(reverse(design))`. That this is the design is a lemma (`reverseReverse`), used once, in the evidence only.

The table holds the stripes as well. A walk along the design and the table is a walk along one structure, and the two can't get out of step.

## 5. The trie

```fable
data Trie<A> { TNil | TNode(letter : A, ends : Bool, down : Trie<A>, next : Trie<A>) }
```

A node has a letter, a flag for "a word ends here", the nodes below it (`down`), and the next letter that may stand in its place (`next`). What can be read in it is a relation with one rule per field:

```fable
prop Word<A>[t : Trie<A>, x : A, xs : List<A>] {
    WEnd<x : A, ends : Bool, down : Trie<A>, next : Trie<A>>(e : IsTrue(ends)) -> Word<A>[TNode<A>(x, ends, down, next), x, Nil<A>]
  | WDown<x : A, ends : Bool, down : Trie<A>, next : Trie<A>, y : A, ys : List<A>>(w : Word<A>[down, y, ys]) -> Word<A>[TNode<A>(x, ends, down, next), x, Cons<A>(y, ys)]
  | WNext<z : A, ends : Bool, down : Trie<A>, next : Trie<A>, x : A, xs : List<A>>(w : Word<A>[next, x, xs]) -> Word<A>[TNode<A>(z, ends, down, next), x, xs]
}
```

Three facts about `insert` are enough, each an induction on the trie: the new word can be read afterwards (`insertHas`), what could be read before still can (`insertKeeps`), and anything else can't (`insertOnly`). For a whole list they become

```fable
erased function trieHas<A>(same : (x : A, y : A) -> Compared<A>(x, y), ws : List<NonEmpty<A>>, x : A, xs : List<A>, m : Elem<NonEmpty<A>>[MkNonEmpty<A>(x, xs), ws]) -> Word<A>[trieOf<A>(same, ws), x, xs] =
erased function trieOnly<A>(same : (x : A, y : A) -> Compared<A>(x, y), ws : List<NonEmpty<A>>, x : A, xs : List<A>, w : Word<A>[trieOf<A>(same, ws), x, xs]) -> Elem<NonEmpty<A>>[MkNonEmpty<A>(x, xs), ws] =
```

and from there on nobody looks inside the trie. `same` compares two letters and returns the evidence, `Equal` with an `Id` or `Apart` with a refutation. For stripes it is a table of 25 cases that the checker goes through.

**An invariant that we don't need.** In our tries, two siblings never have the same letter. So when the letter fits and leads nowhere, there is no point in looking at `next`. Leaving that call out is right for every trie that `trieOf` makes, and the checker refuses it:
`coverage error: switch is not exhaustive: missing case FEnd`. The type `Trie` doesn't say that siblings differ. We could have proven that it holds and carried it along. Looking at `next` costs a few node visits (they are in
the 78,662) and no proof. [Part 2](#11-what-part-1-didnt-need) does need it.

## 6. A towel at the front

`Front<A>(Q)[t, x, xs]` says that some word of `t` stands at the front of `x, xs`, and that `Q` holds of what remains. It has the same three rules as `Word`, except that `FEnd` also asks for `Q(xs)`. `front` decides it with the table, along the
trie and the design together. Each of its answers is one of the rules, or a refutation of all three:

```fable
erased function notEqual<A>(Q : (List<A>) -> Prop, y : A, ends : Bool, down : Trie<A>, next : Trie<A>, x : A, xs : List<A>, f : Front<A>(Q)[TNode<A>(y, ends, down, next), x, xs],
    n1 : (h : EndsWith<A>(Q, ends, xs)) -> Absurd, n2 : (h : GoesOn<A>(Q)[down, xs]) -> Absurd, n3 : (h : Front<A>(Q)[next, x, xs]) -> Absurd) -> Absurd = switch f {
```

`n1`, `n2` and `n3` are applied in the arms of a `switch` on `f`, a proof of a `prop`. The release before this one refused that ([2025 Day 3](../../2025/day03/README.md) had to go around it), and 0.48.1 accepts it.

The day itself needs two lemmas about `Possible`:

- `fromFront`: a towel at the front and a possible rest make a possible design. Put the towel in front of the row that lays the rest.
- `toFront`: if the design is possible, the first towel of its row stands at the front, and the other towels lay the rest. The row can't be empty, since the design isn't.

`stepLeft` carries the decision of `front` over to the design with them, and that is one entry of the table:

```fable
function settledBy<P : Prop, Q : Prop>(s : Settled(P), erased to : (h : P) -> Q, erased from : (h : Q) -> P) -> Settled(Q) = switch s {
```

`toFront` is the half that is easy to forget. The program finds towels without it. It is what turns "no towel fits" into "impossible".

## 7. No certificate

Most days run a test at the end, and refuse if it fails. Here `solve` is a total function from an `Onsen` to an `Answer`:

```fable
function solve(o : Onsen) -> Answer(o) = switch o { MkOnsen(towels, designs) => solveWith(towels, designs, trieOf<Stripe>(same, towels), Refl); }
```

It can't fail, and it can't be wrong about the specification. The only refusals are about reading the file. That was possible because every loop of the algorithm is structural: the trie is a tree, the design is a list, and no search order or priority queue is involved.

`printed` says it about the text on the screen: whatever number the specification allows, that is what is shown.

In the JavaScript nothing is left of the proofs. `suffixesOnto` and `countOnto` are `while (true)` loops, and `front` returns `Proved` or `Refuted`, two constants.

**Times.** Both bundles take 0.06 s on the input, 0.13 s with its designs ten times, 0.18 s for 4,000 designs of 60 random stripes with 400 towels, 0.10 s for 10,000 towels, and 0.06 s for a design of 20,000 stripes. The weak spot is a long *towel*: `spine` recurses once per stripe. A call under a constructor becomes a loop only in the constructor's last field, and `down` isn't the last.
A towel of 5,000 stripes is fine, and one of 10,000 overflows node's stack.

`fable check` takes 9 s, of which the examples are 3 s.

## 8. Examples at compile time

- `exampleWritten`: the puzzle's text, printed from what was read.
- `exampleRows`: the six rows of towels that the puzzle gives ("a `br` towel, then a `wr` towel, and then finally an `r` towel") are laid as the designs it names. This pins the specification, `laid`.
- `exampleVerdicts`: which of the eight designs are possible.
- `exampleCount`: the 6, through the whole program.

A proven program is only as right as its specification, so they are aimed there. Flip the towels on the way in *and* on the way out, and the whole development still checks without the examples. It prints 5 for the example and 396 for our input, each with
its proof. The first example to notice is `exampleWritten`.

## Running it

```
fable run 2024/day19/part1.fab 2024/day19/example    # 6
fable run 2024/day19/part1.fab 2024/day19/input
scripts/run.sh 2024 19 1
python3 2024/day19/reference/part1.py 2024/day19/example
python3 2024/day19/reference/sweep.py                # random inputs, against the Python reference
python3 2024/day19/reference/gen.py long 20000       # large inputs
```

[`results.md`](results.md) has every case under `fable run` and both bundles. They agree. In a sweep of 1,000 random inputs (`sweep.py 1000 5`: 4,722 designs, 2,535 of them possible) no run differed, and none was refused. The sweep also holds the reference against the
definition: every row of towels up to seven stripes is laid out.

## Try breaking it

- **Commit to the first letter that fits** (no `next` after it): refused, see section 5.
- **Ignore the rest** (`Proved` in `endsHere` for any towel that fits): `cannot unify Truth with Q(xs)`.
- **Ask the table about the wrong place** (`table` for `rest` in `goesOn`): `cannot unify Suffixes<A>(SettledAt<A>(Q))[xs] with Suffixes<A>(SettledAt<A>(Q))[ys]`.
- **Forget to reverse the design**: `cannot unify Suffixes<Stripe>(SettledAt<Stripe>(Rest(towels)))[reverse<Stripe>(design)] with Suffixes<Stripe>(SettledAt<Stripe>(Rest(towels)))[reverse<Stripe>(reverse<Stripe>(design))]`.
- **Lose the flag of a shorter word** when a longer one is inserted (`false` for `ends` in `insert`): `cannot unify IsTrue(ends) with IsTrue(false)`, in `insertKeeps`, once the lemma that restates the node has the same mistake.
- **Take red for green** in `same`: `cannot unify Id<Stripe>[Red, Red] with Id<Stripe>[Red, Green]`.
- **Count a refuted design**: `cannot unify Tallies<A>(P)[Cons<A>(x, seen), n] with Tallies<A>(P)[Cons<A>(x, seen), n+1]`.
- **Build the trie from another list** (even the same towels in reverse): `cannot unify Id<Trie<Stripe>>[trieOf<Stripe>(same, towels), trieOf<Stripe>(same, towels)] with Id<Trie<Stripe>>[trieOf<Stripe>(same, towels), trieOf<Stripe>(same, reverse<Pattern>(towels))]`. Harmless,
  but nothing proves that it is.

**A mistake nobody can see.** Exchange `w` and `u` in `letter` and in `stripeOf`: everything checks, the examples included, and all answers are right. The names of the colours are ours. Any one-to-one naming gives the same answers.

## What is *not* proven

- **The specification**: `laid`, `Possible`, `Tallies`, and that an `Onsen` is written as `written` says. The examples pin them.
- **The refusals.** A file that `written` can't print is refused. That includes patterns or designs with no stripes and a file with no designs, which the puzzle doesn't rule out.
- **Speed.** Nothing proves that the trie has one path per beginning, or how many steps the program takes.
- **The stack.** A total function can still overflow node's stack, on a towel of 10,000 stripes.
- **The compiler**, and `fable:fs` reading the file.

# Part 2

**Puzzle.** In how many different ways can each design be laid out? Add them up. In the example: 2 + 1 + 4 + 6 + 1 + 2 = **16**.

The reference ([`reference/part2.py`](reference/part2.py)) gives **796449099271652** for our input. One design alone has 128,226,546,164,424 ways, so listing them is out of the question.

**Plan.**

1. Name one way: the row of towels that part 1's `Possible` kept to itself.
2. Count rows, not designs. `HowMany` says that a number counts the things with a property, none twice and none missing.
3. Keep part 1's table, walk and trie. An entry is now a number with a proof that it counts.
4. Find out what part 1 never proved about the trie, because finding didn't need it.

Today's ideas:

- **Finding is not counting.** A structure that holds the right words can still hold one of them twice. Part 1 can't notice, and part 2 would be wrong.
- **A recurrence as three theorems**: one thing, a one-to-one image, a disjoint union ([2025 Day 7](../../2025/day07/README.md)).

## 9. One way

```fable
prop Arranged(towels : List<Pattern>, design : List<Stripe>, row : List<Pattern>) {
  MkArranged(ours : (t : Pattern, e : Elem<Pattern>[t, row]) -> Elem<Pattern>[t, towels], match : Id<List<Stripe>>[laid(row), design])
}
```

The fields are part 1's. The row has moved from a field to a parameter, so now there is something to count. (`possibleOf` proves that a design with a way is possible in part 1's sense. The program doesn't use it.) The answer adds up a count for each design on the list:

```fable
data Total(o : Onsen) { MkTotal(n : Int, erased ok : Counts<List<Pattern>, Pattern>(WaysOf(o.towels))[o.designs, n]) }
```

`Counts` ([`lib/pairs.fab`](../../lib/pairs.fab)) has a `HowMany` for each key, and `oneCounts` says that only one number fits. "Different" means different as lists of patterns. If the first line lists `r` twice, a row with `r` in it is still one row. A design that is
listed twice is counted twice ([`cases/listed-twice`](cases/listed-twice)).

An impossible design has 0 ways, with the same proof as any other number: `every` in `HowMany` says that each way is in the empty list.

## 10. The recurrence

The ways for a design `x, xs` are the choices of a first towel and a way for the rest:

```fable
data Took<A, B> { MkTook(ws : List<A>, b : B) }
```

`ws` are the letters of the towel after its first one, and `b` is how it goes on, here a row of towels. `rowOf(x)` makes a row out of the two. It is one-to-one (`rowInj`), what it makes is a way (`fromChoice`), and every way is made so (`toChoice`). With `mapHowMany` that means:
as many ways as choices.

[`lib/triecount.fab`](../../lib/triecount.fab), new today, counts the choices at a node of the trie with our letter. Either the towel ends here, and there are as many choices as ways for the rest, or it goes on below. The two exclude each other, so
`addHowMany` gives n + m:

```fable
        MkHowManyOf(m, b) => MkHowManyOf<Took<A, B>, At<A, B>(Q, TNode<A>(y, ends, down, next), x, xs)>(n + m, nodeHowMany<A, B>(Q, x, y, ends, down, next, xs, e, neat, n, m, a, b));
```

At the end of the design there is one way to lay nothing, the empty row (`onlyEmpty`). Any towel has a stripe, so a longer row can't lay nothing. That is what `NonEmpty` is good for: an empty towel would make infinitely many ways.

## 11. What part 1 didn't need

`addHowMany` wants everything that `Front` allows to be in one of the two halves. There is a third rule, `ANext`: a word further along that also starts with our letter. In our tries that never happens, and now we have to prove it:

```fable
  | NeatNode<y : A, ends : Bool, down : Trie<A>, next : Trie<A>>(alone : (vs : List<A>, w : Word<A>[next, y, vs]) -> Absurd, below : Neat<A>[down], beside : Neat<A>[next])
```

"No word that starts with y can be read further along", at every node. `insertNeat` keeps it: a word goes past a node only if its first letter is another one. The proof is short because `insertOnly` from part 1 already says which words are in the
trie afterwards.

Was it needed? We changed `insert` so that a word always gets a new branch, also when its first letter is already there. All theorems of `lib/trie.fab` still hold after small changes to their proofs, since that trie has exactly the same words. Part 1 checks with it and
prints 267. Then `neatAt`, the step of `insertNeat` at one node, fails:

```
type error: cannot unify Word<A>[insert<A>(same, next, x, Nil<A>), y, vs] with Word<A>[next, y, vs]
```

"The same set of words" is a complete description for part 1 and not for part 2.

One proof had to be stated more generally than it was used. The lemma that splits the choices is only applied where `x` is `y`, and written for one letter it is refused: `matching for constructor AEnd needs axiom K: the self-equation y = y at type A cannot be deleted`.
With two letters and an equation between them it checks.

## 12. The program

`stepWays`, `waysFor` and `solve` have the shape of part 1's `stepLeft`, `decide` and `solve`, with `HowManyOf` ([`lib/counted.fab`](../../lib/counted.fab), a number with an erased `HowMany`) for `Settled`. Nothing is tested at run time here either.

The walk never looks past a letter that fitted, but it can't stop at the first towel that works either, since every towel that fits adds to the count. The same model in Python visits 213,937 nodes for our input, against part 1's 78,662: about 11 per stripe.

`Int` is exact. Our answer is below 2⁵³, about 9 · 10¹⁵, by a factor of 11, and the input with its designs ten times is not far from it. [`cases/beyond-doubles`](cases/beyond-doubles) goes past it, where a program that counts in doubles may round.

**Times.** Both bundles take 0.07 s on the input, 0.27 s with its designs ten times, 0.35 s for 4,000 random designs with 400 towels, and 0.2 s for a design of 20,000 stripes, whose count has 5,293 digits.
A design of 40,000 stripes has a count of 10,586 digits, and the program ends with node's `Maximum call stack size exceeded`. That is `showInt`, which recurses once per digit ([2026 Day 11](../../2026/day11/README.md)).

`fable check` takes 18 s, of which part 1, checked again as an import, is 9 s.

## 13. Examples at compile time

`exampleWays` has the puzzle's number for each design: 2, 1, 4, 6, 0, 1, 2, 0. `exampleTotal` is the 16. `oncePerPattern` pins what "different" means: with `r, r` as towels, the design `rr` has one way, and listing it twice makes 2.

## Running part 2

```
fable run 2024/day19/part2.fab 2024/day19/example    # 16
fable run 2024/day19/part2.fab 2024/day19/input
scripts/run.sh 2024 19 2
python3 2024/day19/reference/part2.py 2024/day19/example
python3 2024/day19/reference/sweep2.py               # random inputs, against the Python reference
```

In a sweep of 1,000 inputs (`sweep2.py 1000 5`), 472 of them with a pattern listed twice, no run differed and none was refused. The sweep holds the reference against the definition too: it lists every row of towels up to seven stripes, and counts them.

## Try breaking part 2

- **Multiply instead of add** (`n * m` in `countFront`): `cannot unify HowMany<…>(…, n+m) with HowMany<…>(…, n*m)`.
- **Count towels instead of ways** (1 for a towel that fits, whatever the rest): `cannot unify HowMany<Took<A, B>>(EndAt<A, B>(Q, true, xs), n) with HowMany<Took<A, B>>(EndAt<A, B>(Q, true, xs), 1)`.
- **Look past the letter too**, as part 1's `front` does, and add what is there: `cannot unify HowMany<…>(…, n+m) with HowMany<…>(…, n+m+countFront<A, B>(same, Q, next, _, x, xs, table).n)`. It would add 0 every time, and the checker doesn't work that out.
- **0 ways to lay nothing**: `cannot unify HowMany<List<Pattern>>(Ways(towels)(Nil<Stripe>), 1) with HowMany<List<Pattern>>(Ways(towels)(Nil<Stripe>), 0)`.
- **Claim that the trie is neat without the theorem** (`NeatNil`): `cannot unify Neat<Stripe>[TNil<Stripe>] with Neat<Stripe>[trie]`.

## What is *not* proven in part 2

- **The specification**: `Arranged`, `WaysOf` and `Total`, on top of part 1's `laid`. That equal patterns make equal ways is our reading, and `oncePerPattern` pins it.
- **The refusals, the stack and the compiler**, as in part 1. A count of about 10,000 digits can't be printed.
