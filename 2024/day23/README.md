# 2024 Day 23: LAN Party. Counting sets without counting one twice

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

`fable check` takes 24 s, 14 of them for the imported library.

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

## 10. Running it

```
fable run 2024/day23/part1.fab 2024/day23/example    # 7
scripts/run.sh 2024 23 1                             # both bundles on the input, with times
scripts/build-js.py 2024/day23                       # rebuild js/ and results.md
python3 2024/day23/reference/part1.py 2024/day23/input
python3 2024/day23/reference/sweep.py 300            # random networks against the brute force
```

The cases in [`cases/`](cases) include a connection listed three times and turned round, a computer connected to itself, a square with no triangle, three names that all start with `t`, and seven texts that are refused. The sweep compared 300 random networks with the brute force, with no difference and no refusal.

## What is *not* proven

- **The specification**: that `Party` and `someT` say what the puzzle means. Section 3 proves that trios count sets, section 7 checks both against the example.
- **That a name is two lower-case letters.** The puzzle doesn't say it; all its names are. Other names are refused.
- **Reading the file and splitting it into lines.** That each line is read right is tested by printing it back, with `lineOf` as the grammar.
- **The compiler**, and node.
