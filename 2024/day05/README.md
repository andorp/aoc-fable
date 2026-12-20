# 2024 Day 5: Print Queue. Every pair of pages, against a table of rules whose misses are proven

**Puzzle.** A list of ordering rules `X|Y` ("if both X and Y are printed, X comes first"), an empty line, then updates, lists of
page numbers. Which updates are already in the right order? Add up their middle page numbers. In the example it is **143**.

Our input has 1,176 rules over 49 pages and 200 updates of 5 to 23 pages. The Python reference ([`reference/part1.py`](reference/part1.py))
takes the sentence literally, rule by rule: an update obeys X|Y unless it prints a Y somewhere before an X. It prints **4774**.

**Plan.**

1. Write the rule as the puzzle states it, about the rules, not about an order: every rule obeyed, every pair of pages.
2. Make "the middle page" part of the type of an update, so that an update of even length can't be written.
3. Put the rules into a search table and look up, for every pair a before b, the rule b|a that the pair would break.
4. Prove both answers of a lookup. A hit is easy: the table holds rules of the input. A **miss** needs more: a test, run once, that the
   table finds every rule of the input, and a theorem that a lookup sees a query only through its values.
5. Decide each update both ways (a count needs the "no"s right too), and sum in a loop with the proof that the sum is the specification's.

Today's ideas:

- **A miss that proves something.** On [Day 10 part 2](../../2026/day10/README.md) a search table was trusted only for its hits, and on
  [2025 Day 5](../../2025/day05/README.md) the misses of an interval tree were sound because its type kept it sorted. Here a table with no order
  in its type gets sound misses from a test run once (every rule is found) and a lemma that holds for every table: two queries that the key test
  can't tell apart, with one code, are both found or both missed ([`lib/tab.fab`](../../lib/tab.fab)'s `tabMissApart`).
- **Two "every"s exchanged.** The specification asks rule by rule ("every rule, at every pair"), the program pair by pair ("every pair, with every
  rule"). One theorem, proven once for any test, says that these are the same statement ([`lib/pairs.fab`](../../lib/pairs.fab) P11,
  `pairsAllOut`, `pairsAllIn`).

Hitchhiker sections: §9 (`prop`, `Id`), §23 (erasure), §25 (recursion and the stack). Checked with the released fable 0.48.0.

## 1. The specification

```fable
data Rule { MkRule(first : Num, then : Num) }
data Update { MkUpdate(front : List<Num>, mid : Num, back : List<Num>, erased evenly : Id<Nat>[lengthNat(front), lengthNat(back)]) }
function pages(u : Update) -> List<Num> = appendList(u.front, Cons(u.mid, u.back))
```

A page is a `Num` ([`lib/decimal.fab`](../../lib/decimal.fab), from [2025 Day 9](../../2025/day09/README.md)): its digits as written, its value
in binary, and the proof that the two agree. An update is cut at its middle page: the pages before it, the page, the pages after it, and an
erased equation that there are as many before as after. "The middle page number" is then a field, `u.mid`, and an update of even length has
no value of this type. The reading has to produce the cut, and section 2 shows how it gets the equation without any arithmetic.

```fable
function samePage(x : Num, y : Num) -> Bool = natEq(numValue(x), numValue(y))
function says(r : Rule, x : Num, y : Num) -> Bool = samePage(r.first, x) ? samePage(r.then, y) : false
function obeys(r : Rule, ps : List<Num>) -> Bool = allPairs<Num>((a : Num, b : Num) => not(says(r, b, a)), ps)
function rightOrder(rules : List<Rule>, ps : List<Num>) -> Bool = allWith<Rule>((r : Rule) => obeys(r, ps), rules)
function answer(m : Manual) -> Nat = sumWhere<Update>(inOrder(m.rules), middle, m.updates)
```

`obeys` is the sentence "page number X must be printed at some point before page number Y", read with the puzzle's own example of a breach
("it would print 75 before 97, which violates the rule 97|75"): no two pages, a printed before b, are the rule's Y and X. `allPairs`
([`lib/pairs.fab`](../../lib/pairs.fab)) runs over every pair i < j of the list, not only neighbours. Pages compare by value (`numValue`, a
`Nat`), so a page written `01` is page 1.

"The ordering rules involving those missing page numbers are ignored" needs no code: if X or Y is not in the update, no pair is the rule's Y and
X, and `obeys` holds. A pin checks it (section 6).

The puzzle leaves two things open, and the specification reads them as written. A page printed twice: X|Y is broken if any Y is printed before
any X. A rule X|X: broken only by an update that prints X twice. Neither occurs in the input, and `cases/repeats` has both.

**Neighbours are not enough, on this input.** The usual solution checks each page against the next one. That is right if the rules restricted to
the update's pages form an order, and it is what the puzzle's example suggests. But in our input every page has exactly 24 pages after it, out of 48:
the rules form a *tournament* that is regular, so they go round in circles: 4,900 triples of pages a, b, c with a|b, b|c and c|a. Within each update,
though, there is a rule for every pair of its pages and no such cycle (none of the 200 updates holds one of the 4,900), so there the rules are a
total order, and the neighbour test agrees with ours: it gives 4774 too. It isn't the sentence, though:
with the single rule 3|1, the update 1, 2, 3 breaks it while no page and the next do (`cases/not-neighbours`). The specification asks about every
pair, and so does the program.

## 2. Reading: printed back, cut at the middle

The reading follows [2025 Day 5](../../2025/day05/README.md): a printer for the whole document is the grammar, a `guess` checks nothing, and
`readDoc` ([`lib/reading.fab`](../../lib/reading.fab)) keeps the guess only if it prints back as the input's lines.

```fable
function showRule(r : Rule) -> String = strcat(numText(r.first), strcat("|", numText(r.then)))
function showUpdate(u : Update) -> String = joinWith(",", map(numText, pages(u)))
function write(m : Manual) -> List<String> = appendList(map(showRule, m.rules), updatesPart(map(showUpdate, m.updates)))
```

A rule line that isn't two numbers around a `|`, a page that isn't digits, a missing or a second empty line: each prints back differently, and
the input is refused. The cut at the middle is part of the guess:

```fable
function middleOf(xs : List<Num>) -> Update = cutAt(takeNat(half(lengthNat(xs)), xs), dropNat(half(lengthNat(xs)), xs))
function evenly(front : List<Num>, m : Num, back : List<Num>, d : Decided(natEq(lengthNat(front), lengthNat(back)))) -> Update = switch d {
  Passes(yes) => MkUpdate(front, m, back, natSound(lengthNat(front), lengthNat(back), idIsTrue(natEq(lengthNat(front), lengthNat(back)), yes)));
  Fails(no) => noUpdate;
}
```

Cut after half the length, and *test* that the two sides are equally long: `decideBool` gives the test's answer with its evidence
([2024 Day 2](../day02/README.md)), and `natSound` turns `IsTrue(natEq(…))` into the `Id` that `MkUpdate` wants. Nothing about `half` is proven,
and nothing needs to be: a wrong cut fails the test. When the test fails (an even length), the guess puts a stand-in, `noUpdate`, which prints as
`00`. A line of an even number of pages has a comma, and `00` has none, so the input is refused by printing back. That refusal is pinned (`refusesTwo`).

## 3. The algorithm: one lookup per pair

**The literal way, and its numbers.** The specification run as it stands is rules × pairs: our input has 22,409 pairs of pages in its updates
and 1,176 rules, 26 million `says` tests (0.71 s in Python, with `all` stopping at the first breach). The reference goes rule by rule with one walk
over the update per rule (has a Y been seen, then an X?), O(U · R · n): 3.4 million page visits, 0.06 s. Both are fine at puzzle size and both
grow with the product of the rules and the updates: an input with 50,000 rules and 2,000 updates of up to 41 pages takes the reference 5.7 s.

**The technique: a set of rules, one lookup per pair.** Put the rules in a hash set, and for every pair a before b ask whether b|a is a rule:
O(R + Σ n²) with hashing, independent of R per pair. The pairs are needed anyway: the rules don't form an order (section 1), so sorting the
update and comparing isn't an option.

A `HashSet` can't be read in a type, so the program uses a search table that can: `Tab<K, V>` ([`lib/tab.fab`](../../lib/tab.fab), from
[Day 10 part 2](../../2026/day10/README.md)), a balanced binary tree routed by an `Int` code that is trusted for nothing, ending in a key test
that the caller supplies:

```fable
function ruleCode(m : Int, r : Rule) -> Int = pageCode(r.first) * m + pageCode(r.then)
function sameRule(k : Rule, q : Rule) -> Bool = binEq(k.first.bin, q.first.bin) ? binEq(k.then.bin, q.then.bin) : false
function lookup(erased rules : List<Rule>, t : Tab<Rule, Listed<Rule>(rules)>, m : Int, q : Rule) -> Option<Listed<Rule>(rules)> =
  tabFind<Rule, Listed<Rule>(rules)>(sameRule, t, ruleCode(m, q), q)
```

The code is x · m + y for a rule x|y, with m one more than every page (`codeBound`), so different rules have different codes. The value stored for
a rule is the rule itself as a member of the input's list, `Listed<Rule>(rules)` ([`lib/elem.fab`](../../lib/elem.fab), from
[Day 7](../../2026/day07/README.md)): the rule and its proof of membership. The plain code builds the table from `listedAll` and
`tabFromItems`, and is trusted for nothing.

A lookup costs O(log R) comparisons of `Int` codes, about 11 for our rules: 22,409 pairs make about 250,000 comparisons, and the whole program
takes 0.08 s on the input, 0.19 s on its updates ten times over, and 1.3 s on the 50,000 rules and 2,000 updates (against the reference's 5.7 s).
One update of 2,001 pages, with the 2,000 rules i|i+1, has 2 million pairs: 0.8 s. The literal specification would make 4 · 10⁹ tests there.

The reference is faster on that one (0.09 s) and on our input (0.06 s against 0.08 s): one walk per
rule is linear in the update's length, and pairs are quadratic. It wins when the updates are long and the rules few, and loses when the rules are
many. The pairs are what the proof needs: a walk that remembers "a Y was seen" for every rule at once would be a set per position, and its
invariant a statement about every earlier page, which is the pairs again.

## 4. The proof: what a lookup says, both ways

For each pair the program asks one question: is `fine(rules, a, b)`, "a printed before b breaks no rule", true or false?

```fable
function fine(rules : List<Rule>, a : Num, b : Num) -> Bool = allWith<Rule>((r : Rule) => not(says(r, b, a)), rules)
```

It answers with `Decided(fine(rules, a, b))`: `Passes` with an erased proof that it is `true`, or `Fails` with one that it is `false`. That is
the lesson of [2024 Day 2](../day02/README.md): a sum over the updates in order needs the "no"s to be right too. A test that is only sound would
drop updates unseen, and the sum would be too small.

```fable
  Some(w) => Fails(fine(rules, a, b), hitBreaks(rules, t, m, sound, a, b, w, e));
  None => Passes(fine(rules, a, b), missFine(rules, t, m, complete, a, b, e));
```

`pairBy` splits on what `lookup(…, MkRule(b, a))` returned, passed as a variable with an erased equation and `Refl` at the call
([Day 8](../../2026/day08/README.md)'s idiom for an `Option`). Each arm needs one theorem.

**A hit.** `tabFound` (lib/tab.fab) says that a found value belongs to an entry whose key passed `sameRule` against the query, and that every test
`tabAll` ran over the table holds of the entry. The program ran one, `keyOk`: each entry's key is its rule. So the rule `w.i` that came back is a
member of the input's rules (`w.given`), and `sameRule` against b|a says it *is* b|a, compared in binary and carried to the values by
`binSound`. `allWithElem` (lib/pairs.fab) then reads `fine` at that member: `false` (`hitBreaks`, `breaksBy`, `saysOf`).

**A miss.** This is the day's new piece. A miss of a search tree with no order in its type says nothing by itself: the rule might be in the
other subtree. So the program runs a second test once, after building the table: every rule of the input is found (`found`, `complete`). Now
suppose a rule r of the input says b|a. Then r and the query b|a have the same values, so

- they have the same code: `ruleCode` reads the pages through `binInt`, which is the value (`binIntOk`), so equal values give one `Int`
  (`sameCode`);
- the key test can't tell them apart: `sameRule(k, r)` and `sameRule(k, b|a)` are the same `Bool` for every key k, since `binEq` is *equal* to
  comparing values (`binEqIs`, from [2025 Day 9 part 2](../../2025/day09/README.md)) (`sameKeys`).

And a lookup sees its query only through the code and the key test. Two queries that agree on both are both found or both missed, for every table:

```fable
erased function tabMissApart<K, V>(same : (K, K) -> Bool, t : Tab<K, V>, c : Int, q : K, p : K, s : (k : K) -> Id<Bool>[same(k, q), same(k, p)],
    found : IsTrue(isSome<V>(tabFind<K, V>(same, t, c, q))), miss : Id<Option<V>>[tabFind<K, V>(same, t, c, p), None<V>]) -> IsTrue(false) =
```

r was found (the completeness test) and b|a was missed: a contradiction. So no rule says b|a, and `allWithOf` (new in lib/pairs.fab: "every"
from the test at each member) gives `fine = true` (`missFine`, `notSays`). The proof splits `says(r, b, a)` as a `Bool` variable `s` with an
equation, the release's way to case on a computed `Bool` ([Day 7 part 2](../../2026/day07/README.md)).

The induction behind it, `tabFoundSame`, walks down the tree with both queries: at each node they take the same branch (one code), and at the
leaf of the search the key test gives one answer for both. We first stated it as an equation, `Id<Option<V>>[tabFind(…, q), tabFind(…, p)]`, and
the release's checker refused it:

```
budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to compare; raise --force-depth or reduce the index
```

It is the problem of [2024 Day 3 part 2](../day03/README.md) (one recursive function, a different argument passed along, the same unknown
structure), here on a tree: even `switch e { Refl => Refl; }` with `e : Id<Int>[q, p]` is refused for a lookup that ignores its query. As an
implication, "if q is found, so is p", with the goal lambda of [Day 7](../../2026/day07/README.md), it checks.

**What a hint can do wrong.** The table is plain code. If `codeBound` were too small, two rules could share a code and one of them would be
missed by the completeness test: a refusal. We tried it (`ruleCode` as x + y): `refused: the table of rules doesn't hold every rule`. A table that
lost a rule, or held a wrong one, fails one of the two tests the same way. No table makes the program print a wrong number.

## 5. An update decided, and the sum

The program has a decision per pair, `fine(rules, a, b)`, "every rule, at this pair". The specification wants `rightOrder`, "every rule, at every
pair". `decideAllPairs` (new in lib/pairs.fab) turns decisions per pair into a decision of `allPairs(fine(rules), pages(u))`: two nested loops
that stop at the first pair that fails, each step carrying an erased equation between the answer for the whole list and the answer for the rest.
What is left is to swap the two "every"s:

```fable
erased function pairsAllOut<R, A>(g : (R, A, A) -> Bool, rs : List<R>, xs : List<A>)
    -> (h : IsTrue(allPairs<A>((a : A, b : A) => allWith<R>((r : R) => g(r, a, b), rs), xs)))
    -> IsTrue(allWith<R>((r : R) => allPairs<A>((a : A, b : A) => g(r, a, b), xs), rs)) = switch xs {
```

and `pairsAllIn` the other way. They are proven for any test g, by induction on the list of pairs, from `allSwap` (two `allWith`s exchanged) and
`allBoth` ("every x passes p and q" is "every x passes p, and every x passes q"), which are in turn `allWithOf` and `allWithElem`, "every" built
and taken apart. Two implications, not an equation: the two sides are calls of different recursive functions on the same lists, and an `Id`
between such calls is refused by the release's checker ([2024 Day 2](../day02/README.md)). `decidedIff` ([2024 Day 2 part 2](../day02/README.md))
carries the decision along the two implications:

```fable
function decideUpdate(erased rules : List<Rule>, t : Tab<Rule, Listed<Rule>(rules)>, m : Int, erased sound : IsTrue(tabAll<Rule, Listed<Rule>(rules)>(keyOk(rules), t)),
    erased complete : IsTrue(allWith<Rule>(found(rules, t, m), rules)), u : Update) -> Decided(inOrder(rules)(u)) =
```

**The sum.** `sumWhere(f, g, xs)` is the specification's sum: g of the elements that pass f, in `Nat`. `sumDecided` (new in lib/pairs.fab)
computes it in a loop with an `Int` accumulator, from a decision of f per element and a term `w(x)` with a proof that it is `natToInt(g(x))`:

```fable
data Summed<A>(f : (A) -> Bool, g : (A) -> Nat, xs : List<A>) { MkSummed(total : Int, erased ok : Id<Int>[total, natToInt(sumWhere<A>(f, g, xs))]) }
```

Its invariant is "what is summed so far, plus the specification's sum of what is left, is the specification's sum of the whole list". A `Passes`
adds the term (`sumPass`, with `plusInt`: `natToInt` of a sum is the sum), a `Fails` adds nothing (`sumFail`). Here w reads the middle page in
binary (`midInt`), and `midIntIs` proves it equal to the value the specification adds. The answer carries the proof:

```fable
data Answer(text : List<String>) { MkAnswer(m : Doc<Manual>(write, text), total : Int, erased ok : Id<Int>[total, natToInt(answer(m.doc))]) }
```

and `printed` proves that the text printed is `showInt` of the specification's number, for every answer ([2025 Day 1 part 2](../../2025/day01/README.md)).
There is no run-time check of the answer: the only refusals are the reading's (printing back) and the table's (its two tests).

In the optimized bundle the decisions are bare tags. `pairOk` is a lookup and a `switch` that returns `Passes` or `Fails`, and
`decidePairsFrom`, `decideAllFrom` and `sumWalk` are `while (true)` loops. Every proof is gone, so a deep update doesn't grow the stack.

## 6. Pins

The proofs say that the program computes `answer`. The pins say that `answer` is the puzzle's:

```fable
const exampleVerdicts : Id<List<Bool>>[map(inOrder(exampleRules), Cons(u1, Cons(u2, Cons(u3, Cons(u4, Cons(u5, Cons(u6, Nil))))))),
  Cons(true, Cons(true, Cons(true, Cons(false, Cons(false, Cons(false, Nil))))))] = Refl;
const smallAnswer : Id<Nat>[answer(smallManual), S(S(S(S(S(S(S(S(S(Z)))))))))] = Refl;
```

`exampleVerdicts` is the puzzle's six verdicts on its 21 rules. `smallAnswer` adds the middles of the updates in order, and only those, on
one-digit pages (5 + 4: the update 2, 6, 1 breaks 1|2). The rest pin the printer, the cut (`cutsFive`, `cutsMiddle`, and `refusesTwo`: two pages
don't print back), which side of `|` comes first (`firstIsBefore`), a rule about a missing page (`missingIgnored`), a breach between pages that
aren't neighbours (`notOnlyNeighbours`), and pages compared by value (`byValue`: the rule 1|2 binds the page written `01`).

**How a pin is written changes what it costs.** We first wrote the verdicts as one `IsTrue(both(…)) = trivial`, and the six took the checker 71 s.
As an `Id<Bool>[…, true] = Refl` one verdict took 4.4 s where the same verdict as `IsTrue(…) = trivial` took 21 s. A control outside the day, all
pairs of 28 numbers compared with a structural `natEq`: 3.6 s as `IsTrue`, 0.7 s as `Id`. So the pins here are equations, and all six verdicts
cost 13 s. It depends on the shape: on [2025 Day 6](../../2025/day06/README.md) an equation between two *lists of strings* was the slow form and a
`Bool` test the fast one, so time both. The puzzle's 143 as a pin over the six updates would cost another 13 s (and `natToInt(143)` alone is over the checker's force budget
of 103 nested calls), so the sum is pinned on one-digit pages, and `fable run` prints 143 on the example (`results.md`).

## 7. Try breaking it

Each variant was checked in the scratchpad. When a pin and a proof both fail, the checker reports only the pin
([Day 8](../../2026/day08/README.md)), so the variants marked "(pins deleted)" were checked again without section 6.

| variant | caught by | error |
|---|---|---|
| a hit answers `Passes` | `pairBy` | ``cannot unify Id<Bool>[fine(rules, a, b), false] with Id<Bool>[fine(rules, a, b), true]`` |
| look up a\|b instead of b\|a | `pairOk` | ``cannot unify Id<Option<Listed<Rule>(rules)>>[lookup(rules, t, m, MkRule(b, a)), lookup(rules, t, m, MkRule(b, a))] with Id<…>[lookup(rules, t, m, MkRule(b, a)), lookup(rules, t, m, MkRule(a, b))]`` |
| skip the completeness test (`trivial`) | `tableOf` | ``cannot unify Truth with IsTrue(allWith<Rule>(found(rules, t, m), rules))`` |
| skip the key test (`trivial`) | `tableOf` | ``cannot unify Truth with IsTrue(tabAll<Rule, Listed<Rule>(rules)>(keyOk(rules), t))`` |
| decide only the first two pages (`takeNat(S(S(Z)), pages(u))`) | `decideUpdate` | ``cannot unify Decided(allPairs<Num>(…, takeNat<Num>(S(S(Z)), pages(u)))) with Decided(allPairs<Num>(…, pages(u)))`` |
| add the middle page + 1 | `midIntIs` | ``cannot unify Id<Int>[binInt(u.mid.bin), natToInt(numValue(u.mid))] with Id<Int>[midInt(u), natToInt(middle(u))]`` |
| `ruleCode` as x + y (codes collide) | the table's test, at run time | `refused: the table of rules doesn't hold every rule`, on the input (the example passes: no two of its rules collide) |
| `obeys` with `says(r, a, b)` (pins deleted) | `decideUpdate` | ``cannot unify IsTrue(allWith<Rule>((r : Rule) => allPairs<Num>((a : Num, b : Num) => not(says(r, b, a)), pages(u)), rules)) with IsTrue(rightOrder(rules, pages(u)))`` |
| the specification checks neighbours only (pins deleted) | `decideUpdate` | the same message |
| `says` with its sides swapped (pins deleted) | `saysOf` | ``cannot unify IsTrue(samePage(r.first, b) ? samePage(r.then, a) : false) with IsTrue(says(r, b, a))`` |
| the same three, with the pins | `exampleVerdicts`, `smallAnswer` | ``cannot unify Id<List<Bool>>[map<Update, Bool>(inOrder(exampleRules), …), …] (that is, Id<List<Bool>>[Cons<Bool>(false, …`` |
| the reading swaps X and Y, and the printer too | `printsRule` | ``cannot unify Truth with IsTrue(eq(showRule(rule(n47, n53)), "47|53")) (that is, Absurd, …)``; with the pins deleted it checks and prints 0 for the example and 0 for the input |

The first six are mistakes in the program, and the proofs that rely on what was changed refuse them. The collision is the hint's kind of mistake:
the table's test fails at run time, and nothing is printed. `says` belongs to the specification only: the program never calls it, it looks up `MkRule(b, a)` and compares with `sameRule`, which read the
rule's fields in a fixed order. So swapping its sides is a specification that no longer matches the program, and `saysOf` refuses it. The
neighbours-only specification is caught by the proof (the program checks every pair) and by `smallAnswer` (2, 6, 1 breaks 1|2 with a page between). The swapped reading is the
one only a pin can see: reading and printing swapped together still print back.

## 8. Running it

```
fable run 2024/day05/part1.fab 2024/day05/example     # 143
fable run 2024/day05/part1.fab 2024/day05/input       # 4774
scripts/run.sh 2024 5 1                               # both bundles, timed
python3 2024/day05/reference/sweep.py                 # 300 random manuals against the reference
```

`fable check` takes about 23 s: 9 s without the pins (most of it the imported `lib/` modules), 13 s for `exampleVerdicts`, and the small pins
about 1 s. `fable run` pays the same before it starts.

Both bundles take 0.08 s on the input, 0.10 s on its updates three times over, 0.19 s ten times over
([`reference/gen.py`](reference/gen.py) `repeat`), 1.3 s on 50,000 random rules over 900 pages with 2,000 updates (`random`), and 0.8 s on one update
of 2,001 pages (`long`).

The cases in [`cases/`](cases/) are a cycle of three rules (1|2, 2|3, 3|1: an update can still be in the right order, if it leaves a page of the
cycle out), a breach between pages that aren't neighbours, an even-length update (refused), repeated pages and a rule X|X, no rules, no updates (0),
a page written with a leading zero, pages of twelve digits, a line that isn't a rule, two empty lines (refused), and an empty file (0: no rules, no updates, and
`write` prints a manual without updates with no empty line). [`results.md`](results.md) has
each under `fable run` and both bundles: they agree. The sweep ([`reference/sweep.py`](reference/sweep.py)) draws 300 manuals of 3 to 14 pages, from no
rules to every rule in both directions, half of the updates sorted by how many rules put a page first so that both verdicts occur: 600 runs, no
difference and no refusal.

## What is *not* proven

- **The specification**: `says`, `obeys`, `rightOrder`, `middle`, `answer`, and the reading of the two things the puzzle leaves open (a repeated
  page, a rule X|X). They are short and pinned on the example; section 7 shows a reading mistake only the pins catch.
- **That the table passes.** The certificate is sound, not complete: if `buildTab` or `codeBound` were wrong, the program would refuse a valid
  input. The sweep and the cases saw no refusal.
- **That the printer is unambiguous**, so that the items are *the* reading of the text ([Day 11](../../2026/day11/README.md)): two manuals that
  print alike would both be accepted. With digits, `|`, `,` and one empty line, we see no way for that to happen, but it isn't proven.
- **Getting to the lines**: reading the file and `exactLines`.
- **The compiler** and node.
