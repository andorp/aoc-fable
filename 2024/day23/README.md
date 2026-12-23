# 2024 Day 23: LAN Party. Counting sets without counting one twice, and the largest one

**Puzzle.** A list of connections between computers, one per line, like `kh-tc`. Find the sets of three computers in which each is connected to the other two, and count those with at least one name that starts with `t`. The example has 12 sets, **7** of them with a `t`.

Our input has 3,380 lines and 520 computers, each in exactly 13 lines. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **1314**.

**Plan.**

1. Say what is counted. "How many sets" needs one way to write each set down, and a proof that it is one way.
2. Put the connections into a table that has an entry for every two names, so that a look-up can't miss.
3. Count by the first computer, then the second, then the third, and prove each of the three sums.

Today's ideas:

- **A set as a list in one order.** The type counts lists; two theorems say that this counts sets.
- **All names there can be.** There are 676 names of two letters. Counting over that fixed list needs no proof that a list made from the input is complete and has no repeats.
- **Keep a concrete table out of the types.** The proofs know a table only by the law of writing to it. With the real one in the types, the file didn't check in two minutes.

Nothing is tested at run time but the reading: the program is total, and proven for every network. Hitchhiker sections: §5 (refinement by `switch`), §9 (`Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. Names

The names, `Connected`, `Party`, the table and the reading are in [`network.fab`](network.fab), which part 2 imports too (section 14 says why it is a file of its own). What is counted, and the counting, are in [`part1.fab`](part1.fab).

```fable
data Computer { MkComputer(first : Letter, second : Letter) }
data Link { MkLink(x : Computer, y : Computer) }
const Network : Type = List<Link>;
```

`Letter` is 2025 Day 11's enumeration `La` … `Lz` ([`lib/letters.fab`](../../lib/letters.fab)). A name of three letters, or with a capital, can't be written. A line that isn't such a link is refused, because reading works by [printing back](../../2026/day11/README.md): the guess may be wrong, and `lineOf` decides.

The alphabetical order compares the first letters, and the second ones if the first are the same:

```fable
function before(a : Computer, b : Computer) -> Bool = switch a { MkComputer(l, m) => switch b { MkComputer(p, q) => letterLt(l, p) ? true : (letterEq(l, p) ? letterLt(m, q) : false); }; }
```

## 2. The specification

"Connections aren't directional": two computers are connected if some line says so, either way round.

```fable
prop Connected(net : Network, a : Computer, b : Computer) { AsListed(e : Elem<Link>[MkLink(a, b), net]) | TurnedRound(e : Elem<Link>[MkLink(b, a), net]) }
```

This speaks of the input's lines, not of any table. A set of three is a `Trio` in alphabetical order, the way the puzzle prints its own list (`aq,cg,yn`):

```fable
data Trio { MkTrio(a : Computer, b : Computer, c : Computer) }
prop Party(net : Network, t : Trio) {
  MkParty(ab : IsTrue(before(t.a, t.b)), bc : IsTrue(before(t.b, t.c)),
    first : Connected(net, t.a, t.b), second : Connected(net, t.a, t.c), third : Connected(net, t.b, t.c))
}
function startsWithT(c : Computer) -> Bool = letterEq(c.first, Lt)
function someT(t : Trio) -> Bool = startsWithT(t.a) ? true : (startsWithT(t.b) ? true : startsWithT(t.c))
```

The answer is a number with an erased proof that exactly so many trios are parties and pass the test (`HowMany` is [2025 Day 4](../../2025/day04/README.md)'s):

```fable
data Count(net : Network, want : (Trio) -> Bool) { MkCount(n : Int, erased ok : HowMany<Trio>(Kept<Trio>(Parties(net), want), n)) }
```

The test is a parameter. It is asked once per trio, so a set with three `t`s counts once, without a special case.

## 3. One set, one trio

Is counting trios the same as counting sets? That could go wrong in two ways, and each is excluded by a theorem.

**No set twice.** Two parties with the same members are the same list:

```fable
erased function oneSpelling(net : Network, t : Trio, u : Trio, p : Party(net, t), q : Party(net, u),
```

It is an instance of a general fact in the new [`lib/ascending.fab`](../../lib/ascending.fab): two lists in strictly ascending order with the same members are equal, for any irreflexive and transitive order. The first elements are equal, since otherwise each would be before the other.

**No set left out.** Any three computers with different names, all connected, are the members of some party (`spelled`). The proof goes through the six orders that three things can have. It needs that one of two different names is before the other (`whichFirst`).

The program doesn't use these theorems. They are about the *specification*: if `Party` asked for `before(a, b)` and `before(a, c)` only, each set would count twice, and `partyUp` would fail.

## 4. The naive way, and the algorithm

Every three of 520 computers are 23 million candidates. In Python the brute force takes 3.2 s, against 0.02 s for the reference. The number of candidates grows with n³, and almost all of them fail at the first pair.

A sparse graph is better searched along its connections. Take a computer a, each b after a that is connected to it, and each c after b that is connected to b. Then only one question is left, whether a and c are connected. With 13 neighbours each that is at most 520 · 13 · 12 / 2 ≈ 40,000 questions. "After" does double duty: it is the order of the specification, and it makes each triangle turn up once instead of six times.

```fable
function linkedAfter(link : (Computer, Computer) -> Bool, b : Computer) -> (Computer) -> Bool = (c : Computer) => before(b, c) ? link(b, c) : false
function after(link : (Computer, Computer) -> Bool, b : Computer) -> List<Computer> = filter<Computer>(linkedAfter(link, b), computers)
function closes(want : (Trio) -> Bool, link : (Computer, Computer) -> Bool, a : Computer, b : Computer) -> (Computer) -> Bool = (c : Computer) => link(a, c) ? want(MkTrio(a, b, c)) : false
```

The lists `after(link, b)` are made once for every b and kept in a table: 676 · 676 = 457,000 comparisons of names, and a look-up for half of them, whatever the input. That is the price for never asking which computers exist.

## 5. A table that can't miss

`ByLetter<V>` (new in [`lib/byletter.fab`](../../lib/byletter.fab)) is a record with 26 fields. A name takes two steps, and there is always a value: no `Option`, no hash, no order to trust.

```fable
function nameAt<V>(t : ByLetter<ByLetter<V>>, c : Computer) -> V = switch c { MkComputer(l, m) => letterAt<V>(letterAt<ByLetter<V>>(t, l), m); }
```

Its one law is that after a write there is v at c and what was there before everywhere else. The library proves it for one level by computation, 26 × 26 cases, and `namePutAt` for two. The network is then a row per name with a cell per name, and each line is written both ways round:

```fable
function addAll<T>(add : (T, Computer, Computer) -> T, links : Network, t : T) -> T = switch links { Nil => t; Cons(l, more) => switch l { MkLink(a, b) => addAll<T>(add, more, add(add(t, a, b), b, a)); }; }
```

A count needs the table to be right when it says yes *and* when it says no:

```fable
prop Exact(net : Network, link : (Computer, Computer) -> Bool) {
  MkExact(yes : (x : Computer, y : Computer, h : IsTrue(link(x, y))) -> Connected(net, x, y), all : (x : Computer, y : Computer, h : Connected(net, x, y)) -> IsTrue(link(x, y)))
}
```

`yes` is an induction over the lines: a yes was there before, or this line put it there. `all` needs that a yes, once written, stays.

### Why the table is a parameter

The first version stated these lemmas about the real table, and `fable check` didn't finish in 120 s. Cutting the file off after each lemma led to those that named the table. A look-up in it is four nested `switch`es of 26 arms. In a small file of its own, a lemma that only *mentions* a look-up in `walk(xs, t)`, a table that the checker can't compute, takes 2 s longer to check, and each further mention adds one to two. A look-up in a variable `t` costs nothing, and with three steps instead of four there is hardly anything to measure either. Our guess is that the checker writes the look-up out, 26⁴ = 457,000 arms.

So the proofs take the table's operations as parameters, `rowAt`, `rowPut`, `cellAt`, `cellPut`, and the law as a hypothesis. For the checker an unknown function has nothing to unfold. Only `count` names the real ones:

```fable
  countTable<Wires, Wired>(nameAt<Wired>, namePut<Wired>, nameAt<Bool>, namePut<Bool>, namePutAt<Wired>, namePutAt<Bool>, net, want, noWires, noneWired)
```

The proof about the final sum had the same problem with the list of all 676 names (`budget error: definitions force too deeply (force budget 103)`), and the same cure: it is proven for any list that has every computer once, and used for `computers`.

## 6. Three sums

All names in order come from the new [`lib/product.fab`](../../lib/product.fab), every letter with every letter:

```fable
const computers : List<Computer> = product<Letter, Letter, Computer>((l : Letter, m : Letter) => MkComputer(l, m), letters, letters);
```

`productIn` says that nothing is missing, `productOnce` that nothing is there twice. A test of every two of the 676 would be 228,000 comparisons in the checker; from the two lists of letters it is an induction.

Then the count goes up in three steps:

- **a and b chosen** (`withTwoIs`): the parties are the image of the c that pass `closes`, one to one (`mapHowMany`).
- **a chosen** (`withOneIs`): a union over the b after a. No trio is in two of them, since a trio names its b (`unionHowMany`).
- **all** (`countAllIs`): the same over a.

```fable
function countAll(want : (Trio) -> Bool, link : (Computer, Computer) -> Bool, afters : (Computer) -> List<Computer>, ks : List<Computer>) -> Int = sumOfAcc<Computer>(withOne(want, link, afters), ks, 0)
```

The text on the screen is covered as well. `shown` makes it, and accepts a count for `someT` only; `printed` says that it is `showInt(n)` for *any* n that counts these sets, because a `HowMany` allows one number only:

```fable
function shown(erased net : Network, c : Count(net, someT)) -> String = showInt(c.n)
erased function printed(net : Network, c : Count(net, someT), n : Int, h : HowMany<Trio>(Kept<Trio>(Parties(net), someT), n)) -> Id<String>[shown(net, c), showInt(n)] =
```

## 7. Pins

The theorems tie the program to the specification, and nothing ties the specification to the puzzle but reading it. Some of it is checked against the puzzle's text at compile time:

- the puzzle's twelve sets, printed by `trioText` as the puzzle prints them, are all in our order (`twelveUp`);
- `someT` keeps exactly the puzzle's seven of them (`sevenText`);
- `at`, `bt`, `ct` have no name that starts with `t` (`notInside`). **The example can't show this**: read "contains a `t`" instead, and it still gives 7, and the input gives 2456;
- `tc`, `td`, `wh` are a party by three lines of the example, two of them turned round (`tcTdWh`), and without the line `tc-td` they are none (`noThird`).

The count of 7 itself is not a pin: the checker would have to fill the real table. It is in [`results.md`](results.md).

## 8. How fast

| input | sets | plain | `--opt` |
|---|---|---|---|
| ours | 1,314 | 0.13 s | 0.12 s |
| ours × 10 (the same network) | 1,314 | 0.22 s | 0.21 s |
| 676 computers, one pair in five connected (45,652 lines) | 47,140 | 0.39 s | 0.38 s |
| all 676 computers connected to each other (228,150 lines) | 5,697,900 | 4.9 s | 5.3 s |

The last one is the largest network there can be with such names, and its count is C(676, 3) − C(650, 3). Repeating the input doesn't make this problem larger, so the dense networks are the stress test ([`reference/gen.py`](reference/gen.py)).

`fable check` takes 25 s, 18 of them for `network.fab` and what it imports.

## 9. Try breaking it

| change | what happens |
|---|---|
| write each line one way round only | `yesHasLine`, which spells the loop's step out. With the step changed there too, `firstLine`, which needs the second direction: ``cannot unify IsTrue(reads(add(add(t, x, y), y, x), y, x)) with IsTrue(reads(add(t, x, y), y, x))`` |
| write `false` into the cell | `putOnly`: ``cannot unify IsTrue(has<T, R>(rowAt, cellAt, put<T, R>(…), x, y)) with …`` |
| forget `before(b, c)` in `linkedAfter` | `afterIs`: ``cannot unify IsTrue(linkedAfter(link, b)(c)) with IsTrue(both(before(b, c), link(b, c)))`` |
| don't ask whether a and c are connected | `thirdOf`: ``cannot unify IsTrue(both(link(a, c), want(MkTrio(a, b, c)))) with IsTrue(closes(want, link, a, b)(c))`` |
| forget to ask `want` | the same message at the same place |
| keep all computers in the table instead of `after(link, b)` | `countLinked`, at the `Refl` that hands the table on |
| return the count `+ 1` | `countOver`: ``cannot unify HowMany<Trio>(…, countAll(want, link, afters, ks)) with HowMany<Trio>(…, countAll(want, link, afters, ks)+1)`` |
| `Party` with `before(t.a, t.c)` in place of `before(t.b, t.c)` | `secondUp`: ``cannot unify IsTrue(before(t.a, t.c)) with IsTrue(before(t.b, t.c))`` |
| print `c.n + 1` | `printed`: ``cannot unify Id<String>[showInt(c.n), showInt(n)] with Id<String>[shown(net, c), showInt(n)]`` |
| count with a test that is always true | `report`: ``cannot unify Count(r.items, (t : Trio) => true) with Count(r.items, someT)`` |
| "contains a `t`" in `startsWithT` | refused by the pin `notInside`; without the pins it checks and prints 2456 |

Some of these messages come from the lemma that spells the test out, before the step that needs it.

# Part 2: the largest party

**Puzzle.** The LAN party is the largest set of computers that are *all* connected to each other. Its password is their names in alphabetical order, joined with commas: `co,de,ka,ta` in the example. The reference ([`reference/part2.py`](reference/part2.py)) gives **`bg,bu,ce,ga,hw,jw,nf,nt,ox,tj,uu,vk,wp`** for our input, 13 computers.

**Plan.** Finding a largest *clique* is NP-hard. A search answers "here is a set of 13", and the claim that needs a proof is the other one: *no* set of 14 exists, and no other set of 13. There is no short witness for that. So nothing is tested at run time today. The search itself is proven to miss nothing, once, for every graph.

Today's ideas:

- **An invariant about every list there is**, also those that the search never looks at: each is too short to matter, or part of the best one.
- **"The" largest needs a second answer.** The type of the result has a constructor for a tie.
- **Checking has a budget too**: what a file imports can stop it from checking.

## 10. The largest set, as a type

```fable
prop OnMap(net : Network, x : Computer) { MkOnMap(y : Computer, h : Connected(net, x, y)) }
prop LanParty(net : Network, cs : List<Computer>) {
  MkLanParty(up : Ascending<Computer>(before)[cs], there : (x : Computer, m : Elem<Computer>[x, cs]) -> OnMap(net, x),
    all : (x : Computer, y : Computer, mx : Elem<Computer>[x, cs], my : Elem<Computer>[y, cs], other : Id<Bool>[sameName(x, y), false]) -> Connected(net, x, y))
}
```

`all` is the puzzle's sentence: any two different members are connected, with part 1's `Connected`. `up` gives each set one spelling, as in section 3. `threeAreParty` proves that every `Party` of part 1 is a `LanParty`, so the two parts agree on what "connected to each other" means.

```fable
data Biggest(net : Network, cs : List<Computer>) {
  MkBiggest(party : LanParty(net, cs), most : (ds : List<Computer>, h : LanParty(net, ds)) -> IsTrue(natLeq(lengthNat(ds), lengthNat(cs))),
    only : (ds : List<Computer>, h : LanParty(net, ds), l : IsTrue(natLeq(lengthNat(cs), lengthNat(ds)))) -> Id<List<Computer>>[ds, cs])
}
```

`most` and `only` speak of all lists of computers. The puzzle promises `only`; the program can't know it, so its result, `Outcome(net)`, is `ThisOne(cs, …)` with a `Biggest`, or `Several(cs, ds, …)`: two different parties that no other exceeds. A square of four computers prints `no single largest party: ta,tb and ta,td`, two of its four pairs.

## 11. Branch and bound

The naive way tries every subset: 2^520 of them. The search in the new [`lib/clique.fab`](../../lib/clique.fab) goes through the candidates and takes each one or leaves it out:

```fable
function search<A>(same : (A, A) -> Bool, link : (A, A) -> Bool, fuel : Nat, r : List<A>, d : Nat, cands : List<A>, b : Best<A>) -> Best<A> = switch cands {
  Nil => offer<A>(same, reverse<A>(r), d, b);
  Cons(c, rest) => switch fuel {
    Z => b;
    S(f) => fewer<A>(Cons(c, rest), natSub(limitOf<A>(b), d)) ? b
      : search<A>(same, link, f, r, d, rest, search<A>(same, link, f, Cons(c, r), S(d), filter<A>((y : A) => link(c, y), rest), b));
  };
}
```

- **Branch.** `r` is what is taken, d of them. The inner call takes `c`, and keeps only the candidates linked to it. So everything left is linked to everything taken, and no pair is ever tested twice on a branch. The outer call leaves `c` out, with the best list that the inner one found.
- **Bound.** If what is taken and *all* that is left can't reach the limit, the branch is given up. The limit is the size of the best list. Once two lists of that size are known, it is one more: a third one would change nothing.

`fewer` looks at as many candidates as it must, so the bound costs no more than the limit. The search takes 1,469 steps on our input, because taking a computer leaves at most 13 candidates.

## 12. Nothing is missed

What does one know about a list that the search skipped? This, at every moment and for every list `ys`:

```fable
function Beaten<A>(ys : List<A>) -> (Best<A>) -> Prop = (b : Best<A>) => Or(IsTrue(natLeq(S(lengthNat(ys)), limitOf<A>(b))), Sub<A>[ys, b.ys])
```

It is under the limit, or it is part of the best list. Two lemmas carry the whole proof:

- `searchKeeps`: what is beaten stays beaten. The limit never goes down, and when a longer list replaces the best one, the old one is under the new limit.
- `searchCovers`: after a search, every clique among its candidates, put behind what was taken, is beaten. By induction: a clique contains `c`, and then the rest of it passed the filter (inner call, and `searchKeeps` through the outer one), or it doesn't (outer call). A branch that was given up is the first half of `Beaten`.

At the end every clique is beaten. If no second list is known, the limit is the best size, so a list as long as the best isn't under it: it is part of the best and as long, which makes it the same list. That is `only`.

**Why "part of" and not "equal to"?** `Beaten` is a proposition, and from a proof of one the checker lets us make only other propositions, not an `Id` (Handbook §9). `Sub` is a proposition. `sameMembers` from section 3 turns it into the equation outside, where the lists are ascending.

**Fuel.** Taking `c` shortens the candidates through a `filter`, which the termination checker can't see. `fuel` counts down instead, from the number of candidates. In a program that is only tested, `Z => b` is a trap: too little fuel would return a smaller set and say nothing. Here `searchCovers` asks for `natLeq(lengthNat(cands), fuel)`, and that arm is a contradiction.

`searchReal` is the other direction: the best list is a clique among the candidates, and so is the second one, which is different and as long.

## 13. From cliques to parties

The library knows nothing of names. For it, a clique is a list where each element is linked to all that follow. This is `Ascending` once more, with `link` as the relation: that type never asked for an order.

```fable
function Clique<A>(link : (A, A) -> Bool, ys : List<A>) -> Prop = Ascending<A>(link)[ys]
```

The candidates are the computers on the map, from section 5's list of all 676 names. The day proves that parties and cliques are the same lists:

- `partyChosen`: a party is some of the candidates *in their order*. An ascending list whose members are all in another ascending list is a `Sub` of it (`ascendingSub`, in the new [`lib/inorder.fab`](../../lib/inorder.fab)). That needs the 676 names to be in alphabetical order. `productUp` proves it for a product of any two ascending lists, instead of testing 228,150 pairs.
- `chosenParty`: a clique links x to y only if y comes later. `eitherWay` finds which of the two comes first, and `turned` turns the connection round if needed.

The text is covered by two theorems about `shown`, the function that `report` prints with:

```fable
erased function printed(l : Link, more : Network, o : Outcome(Cons(l, more)), cs : List<Computer>, b : Biggest(Cons(l, more), cs)) -> Id<String>[shown(Cons(l, more), o), password(cs)] = foundRight(Cons(l, more), o, cs, b)
erased function printedTie(l : Link, more : Network, o : Outcome(Cons(l, more)), none : (cs : List<Computer>, b : Biggest(Cons(l, more), cs)) -> Absurd) -> Tie(Cons(l, more), shown(Cons(l, more), o)) = foundTie(Cons(l, more), o, (cs, b) => none(cs, b))
```

If *any* list is the one largest party, its password is what is printed, whatever the search returned. If there is none, the text names two different parties that no other exceeds (`Tie`). Both ask for a map with a line. Our first `printed` had the first half only, and in the arm for a tie it is a contradiction, so a program that printed just one of the two sets checked. It also said nothing true about an empty map, whose message was made outside of `shown`. A theorem covers the cases it names, and the function it names.

## 14. Too much imported to check

With all proofs written, part 2 stopped at

```
budget error: the compiler ran out of JavaScript stack; the program is not judged ill-typed (module too wide, or a term too deeply nested)
```

There is no location, because no line is wrong. The checker's stack use grows with everything that is loaded, imports included (2024 Day 12 part 2 found out why). Part 2 needs none of part 1's proofs about counting, but it imported `part1.fab`, and with it all of them. And part 1 itself stopped checking when we put part 2's lemmas into modules that it loads.

Splitting a file doesn't help; loading less does:

- what both parts share is now [`network.fab`](network.fab);
- `lettersOnce` and `productOnce`, the two lemmas that needed the large counting modules, moved to [`lib/once.fab`](../../lib/once.fab), which only part 1 imports;
- part 2's lemmas about ascending lists are in a module of their own, `lib/inorder.fab`.

To see how close a file is, run the compiler with another limit: `node --stack-size=900 $(readlink -f $(which fable)) check 2024/day23/part2.fab` (node's own is about 984).

## 15. Pins, and how fast

Checked at compile time: the example's password, spelled from the four names (`fourText`), and the search on the six lines that the puzzle lists (`sixText`). Without the line `ka-de` two sets of three are left, and the search reports both (`fiveText`).

| input | plain | `--opt` |
|---|---|---|
| ours | 0.08 s | 0.08 s |
| ours × 10 (the same network) | 0.17 s | 0.19 s |
| 676 computers, one pair in five connected | 0.50 s | 0.52 s |
| all 676 computers connected | 0.64 s | 0.67 s |
| 200 computers, half of the pairs | 0.53 s | 0.58 s |
| 120 computers, four pairs in five | 31 s | 33 s |
| 200 computers, seven pairs in ten | not finished in 60 s | not finished in 60 s |

The last two are what NP-hard means: many sets of nearly the largest size, and a bound that counts candidates can't tell that they don't fit together. A better bound (colouring the candidates) would move the limit and leave the invariant as it is. We didn't need it: the puzzle's network has 13 connections per computer.

`fable check` takes 26 s, 18 of them for `network.fab` and what it imports.

## 16. Try breaking it

| change | what happens |
|---|---|
| set the limit to one more from the start, so that ties are missed | `limitUp`: ``cannot unify IsTrue(natLeq(size, S(size))) with IsTrue(natLeq(limitOf<A>(MkBest<A>(bs, size, None<List<A>>)), S(size)))`` |
| give a branch up one candidate too early, in the lemmas' statements as well | `searchCovers`, where the branch is given up: ``cannot unify IsTrue(fewer<A>(Cons<A>(c, rest), S(natSub(limitOf<A>(b), d)))) with IsTrue(fewer<A>(Cons<A>(c, rest), natSub(limitOf<A>(b), d)))`` |
| never leave a candidate out | `searchFits`, the first lemma that follows the search's two calls |
| forget `reverse` in `offer`'s argument | the same lemma: ``cannot unify Fits<A>(offer<A>(same, reverse<A>(r), d, b)) with Fits<A>(search<A>(same, link, fuel, r, d, Nil<A>, b))`` |
| take all 676 names as candidates | `chosenParty`, which must show that each is on the map: ``cannot unify Elem<Computer>[x, onMap(link, all)] with Elem<Computer>[x, filter<Computer>(busy(link, all), all)]`` |
| search another network than the one read | `report`: ``cannot unify Outcome(Nil<Link>) with Outcome(r.items)`` |
| join with `", "` | refused by the pin `fourText`; `printed` holds for any separator |
| print only the first set of a tie | `foundTie`, at the `Refl` about the text; before that theorem was there, it checked |

## 17. Running it

```
fable run 2024/day23/part1.fab 2024/day23/example    # 7
scripts/run.sh 2024 23 1                             # both bundles on the input, with times
scripts/build-js.py 2024/day23                       # rebuild js/ and results.md
python3 2024/day23/reference/part1.py 2024/day23/input
python3 2024/day23/reference/sweep.py 300            # random networks against the brute force

fable run 2024/day23/part2.fab 2024/day23/example    # co,de,ka,ta
scripts/run.sh 2024 23 2
python3 2024/day23/reference/part2.py 2024/day23/input
python3 2024/day23/reference/sweep2.py 300
```

The cases in [`cases/`](cases) include a connection listed three times and turned round, a computer connected to itself, a square with no triangle, three names that all start with `t`, and seven texts that are refused. For part 2 there are also two triangles that share a side (a tie), a set of four behind a smaller one, and a computer connected only to itself (a party of one). The sweep compared 300 random networks with the brute force, with no difference and no refusal.

`sweep2.py` tries every subset of up to 12 computers and plants a large set in two files of three, since random networks mostly end in a tie: in 300 networks, 205 single answers and 95 ties, with no difference.

## What is *not* proven

- **The specification**: that `Party`, `someT` and `Biggest` say what the puzzle means. Section 3 proves that trios count sets, sections 7 and 15 check them against the example.
- **That a name is two lower-case letters.** The puzzle doesn't say it; all its names are. Other names are refused.
- **Reading the file and splitting it into lines.** That each line is read right is tested by printing it back, with `lineOf` as the grammar.
- **The text for an empty map**, `no computers on the map`, which is a message of ours.
- **How long the search takes.** It always ends, but the largest clique is NP-hard, and nothing bounds the time by less than an exponential.
- **The compiler**, and node.
