# 2024 Day 11: Plutonian Pebbles. A row that grows exponentially, counted per stone, with the memo table as the certificate

**Puzzle.** A row of stones, each engraved with a number. At every blink every stone changes at once, by the first rule that applies:
0 becomes 1; a number with an even number of digits splits into two stones, its left and right halves of digits (leading zeros dropped:
1000 becomes 10 and 0); any other number is multiplied by 2024. The order is kept. How many stones are there after 25 blinks? The example
`125 17` has 22 stones after 6 blinks and **55312** after 25.

Our input is one line of 8 numbers. The Python reference ([`reference/part1.py`](reference/part1.py)) builds the row blink by blink and
counts it: **183484**, about 200,000 stones.

**Plan.**

1. Write the rules as the puzzle says them, over the number's decimal text, and the row after n blinks as n steps of "every stone replaced
   by its stones". That is the specification: a list, too long to build in part 2, and never built by the program.
2. Prove, once and for every such rule, that each stone evolves on its own: blinking a row is blinking its parts side by side. So the count
   of a row is the sum of its stones' counts, and a number's count after k + 1 blinks is its stones' counts after k.
3. Compute those counts in plain code, per (number, blinks left), and keep the table: a level per number of blinks left.
4. Test every entry of the table against the level below, with the specification's own rule, and prove that a table that passes holds the
   specification's counts.

Today's ideas:

- **A specification in the puzzle's own terms: digits are text.** "An even number of digits", "the left half of the digits", "no leading
  zeros" are statements about the decimal numeral. `showInt`, `strlen`, `substr`, `parseIntStr` and `joinWith` all compute in types, so the rule is
  written with them, and the puzzle's whole six-blink trace is pinned at compile time *as the puzzle prints it*.
- **"Each stone evolves on its own" as a theorem** (`spreadNApp`, new in [`lib/spread.fab`](../../lib/spread.fab)): a step that replaces each
  element by a list commutes with `++`, and so do its iterates (`iterHom`, new in [`lib/iter.fab`](../../lib/iter.fab)). That one fact is what
  memoization by (number, blinks left) relies on, and here it is proven, not assumed.
- **A memo table as a certificate, by levels.** `Levels<A>[k]` holds one search table per number of blinks left, and the index `k` ties each
  table to its level: a count can only be looked up where it means k blinks. The test is the recurrence itself; the proof is an induction on
  the levels. A wrong count, a missing entry, a table out of order: a refusal, never a wrong number.

## 1. The rules, over the digits

The puzzle's rules are about digits, so the specification reads the digits: the decimal text of the number.

```fable
function halves(s : String, h : Int) -> List<Int> = Cons(parseIntStr(substr(s, 0, h)), Cons(parseIntStr(substr(s, h, h + h)), Nil))
function evenOrTimes(x : Int, s : String) -> List<Int> = strlen(s) % 2 === 0 ? halves(s, strlen(s) / 2) : Cons(x * 2024, Nil)
function rule(x : Int) -> List<Int> = x === 0 ? Cons(1, Nil) : evenOrTimes(x, showInt(x))
```

Three things make this a faithful reading. "The first applicable rule" is the order of the tests: `x === 0` first (0 has one digit, an odd
number, and 0 × 2024 is 0, so dropping the first rule would turn 0 into 0, not 1). "The left half of the digits" is `substr(s, 0, h)` with
h = |s| / 2 (`substr` takes an *end*, not a length: 2025 Day 6). And "the new numbers don't keep extra leading zeroes" is what `parseIntStr`
does anyway: `"00"` reads as 0, `"0072"` as 72.

None of this is the fast way to split a number, and the program doesn't use it (section 4). But it is the way a reader checks against the
puzzle, and it computes in types: `fable check` evaluates `rule(1000)` to `[10, 0]` and a whole blink of a five-stone row (section 6).

A blink and the row after n blinks:

```fable
function blink(row : List<Int>) -> List<Int> = spread<Int>(rule, row)
function after(n : Nat, row : List<Int>) -> List<Int> = spreadN<Int>(n, rule, row)
function stoneCount(n : Nat, row : List<Int>) -> Int = natToInt(lengthNat<Int>(after(n, row)))
```

`spread` and `spreadN` are new in [`lib/spread.fab`](../../lib/spread.fab), generic over the element type:

```fable
function spread<A>(f : (A) -> List<A>, xs : List<A>) -> List<A> = switch xs {
  Nil => Nil;
  Cons(x, rest) => appendList<A>(f(x), spread<A>(f, rest));
}
function spreadBy<A>(f : (A) -> List<A>) -> (List<A>) -> List<A> = (ys : List<A>) => spread<A>(f, ys)
function spreadN<A>(n : Nat, f : (A) -> List<A>, xs : List<A>) -> List<A> = iter<List<A>>(n, spreadBy<A>(f), xs)
```

"The stones each simultaneously change", and "their order is preserved": every stone of the row is replaced by its list, in place, in one
step. `iter` is 2025 Day 1's "a step done n times" ([`lib/iter.fab`](../../lib/iter.fab)). `stoneCount` is the specification of the answer: the
length of the row, as an `Int` (`natToInt` is only the meaning; nobody computes it).

**A detour that the checker didn't allow.** The natural spelling is `after(n, row) = iter(n, blink, row)`, with `blink` from above. The
library's theorems are about `iter(n, spreadBy(rule), row)`, and `blink` and `spreadBy(rule)` are the same function pointwise (`Refl` proves
`blink(ys) = spreadBy(rule)(ys)`). But an equation between the two iterations is a budget error in the release, also as an instance of
`iterSame`, the library's lemma made for exactly this. With `after` written so, `counted` (section 5) is refused:

```
part1.fab:157:3: budget error: conversion nested too deeply (kernel depth budget 103) — a value used as a type index is too large to
compare; raise --force-depth or reduce the index (while comparing a call of `spreadBy` with a call of `blink`, which kept unfolding until
the budget ran out: they were not shown to agree or to differ)
  sumsSound<Int, k>(sameInt, self, rule, m, levelsSound<Int, k>(sameInt, self, rule, intSound, m)(okT), row, n)(okR)
  ^^^^^^^^^
```

and a bridge `iterSame(k, spreadBy(rule), blink, (ys) => Refl, row)` fails the same way, though its argument `(ys) => Refl` checks.
It is the problem of 2024 Day 2 and 2025 Day 11 part 2 (`CLAUDE.md`): one function (`iter`) at two different recursive function arguments.
So the specification uses the library's step itself, and `blink` stays for the pins (section 6), where it is the same row by computation.

## 2. The input and the answer

The input is one line of numbers separated by single spaces. As on 2026 Day 11 ([`lib/reading.fab`](../../lib/reading.fab)), the printer
is the grammar, and a reading is kept only if it prints back as the line:

```fable
function render(row : List<Int>) -> String = joinWith(" ", map(showInt, row))
function guess(line : String) -> List<Int> = map(parseIntStr, stringSplit(line, " "))
data Stones(line : String) { MkStones(stones : List<Int>, erased ok : IsTrue(eq(render(stones), line))) }
```

`"007 1"` is read as 7 and 1, which print as `"7 1"`: refused. So are two spaces (an empty word, read as 0), a trailing space and `"5x"`.
A negative number prints back, and is refused by a message, not by a type (the specification is defined on every `Int`; a stone has none
below 0). The input must be one line: another line is refused too. (`Row` would be the natural name, but it is a reserved builtin, `CLAUDE.md`.)

The answer holds the stones it is about and the proof:

```fable
data Answer(line : String, blinks : Nat) {
  MkAnswer(row : Stones(line), n : Int, erased ok : Id<Int>[n, stoneCount(blinks, stonesOf(line, row))])
}
```

and the printed text is proven to be the specification's count, for every answer:

```fable
erased function printed(line : String, blinks : Nat, answer : Answer(line, blinks))
    -> Id<String>[shown(line, blinks, answer), showInt(stoneCount(blinks, stonesOf(line, answer.row)))] =
  cong((z : Int) => showInt(z), answer.ok)
```

## 3. Why not simulate

25 blinks of our 8 stones make 183,484 stones: the Python reference builds them in 0.17 s, and so would a list in FableScript. But the
row grows by a factor of about 1.5 per blink (it doubles every 1.7 blinks), so 75 blinks (the size of a part 2, by Advent of Code habit)
make 218,817,038,947,400 stones: 2 · 10¹⁴, beyond any memory.

**The key idea: the numbers repeat.** Each blink makes few new numbers: our input reaches only 1,680 distinct numbers in 25 blinks, and
3,954 in 75 (`0 → 1 → 2024 → 20, 24 → 2, 0, 2, 4 → …` closes on itself quickly). And a stone's future doesn't depend on its neighbours. So
count, for a number x and a number of blinks k, how many stones x becomes:

    count(x, 0)     = 1
    count(x, k + 1) = Σ over y in rule(x) of count(y, k)
    answer          = Σ over x in the row of count(x, 25)

This is memoization (a dynamic program over (number, blinks left)): O(distinct (x, k) pairs) work. Only the pairs that occur matter: the
numbers after t blinks have 25 − t blinks left, 3,623 pairs for our input (126,803 at 75 blinks).

## 4. The program: bottom up, by levels

The program computes the distinct numbers after t blinks, for t = 0 … k − 1, forwards (`layers`, a `HashSet` per layer), and then the counts
backwards, a level at a time: level l holds the numbers after k − l blinks, with l blinks left, and the count of x is the sum over its
stones y of y's count at level l − 1 (1 at level 0). Each level is a `HashMap` while it is computed, and becomes a search table
(`tabFromItems`, [`lib/tab.fab`](../../lib/tab.fab), 2026 Day 10 part 2) for the certificate:

```fable
    for (x of arrayToList(arrayGetOr(ls, k - l, none)!)!) {
      let c = 0;
      for (y of children(x)) { c = c + (l === 1 ? 1 : hashMapGetOr(prev, y, 0)!); }
      hashMapSet(cur, x, c)!;
      arrayPush(items, MkTabItem(x, x, c))!;
    }
```

`children` is the rule by arithmetic, not text: the width by powers of ten (a `while` loop), the halves by `/` and `%` with q = 10^(w/2):

```fable
function children(x : Int) -> List<Int> {
  if (x === 0) { return Cons(1, Nil); }
  const w = width(x);
  if (w % 2 === 0) {
    const q = pow(10, w / 2);
    return Cons(x / q, Cons(x % q, Nil));
  }
  return Cons(x * 2024, Nil);
}
```

That is the independent algorithm (`CLAUDE.md`, step 4): the program splits numbers one way, the certificate another. A mistake in either is
a disagreement, which the test catches. Nothing in this section is trusted.

Two `Int` pitfalls the arithmetic avoids: the counts are `Int`, a BigInt, so 2 · 10¹⁴ is exact; and `x % q` keeps leading zeros away by
itself (1000 % 100 is 0, the stone 0, as the puzzle says).

## 5. The certificate and its proof

The tables become a value of an indexed family ([`lib/spread.fab`](../../lib/spread.fab), SP2):

```fable
data Levels<A>[k : Nat] {
    Bottom -> Levels<A>[Z]
  | Level<k : Nat>(below : Levels<A>[k], tab : Tab<A, Int>) -> Levels<A>[S(k)]
}
```

`Levels<A>[k]` has a table for each of the levels 1 … k, each sitting on the levels below it. Level 0 has no table: every stone counts as one
stone. The index is what makes "the count for k blinks" a type: `levelLook` at a `Levels<A>[k]` answers from its top table, for k blinks
left, and the test of a level looks things up in `below`, whose top is the level just under it.

```fable
function levelLook<A, k : Nat>(same : (A, A) -> Bool, code : (A) -> Int, m : Levels<A>[k], x : A) -> Option<Int> = switch m {
  Bottom => Some(1);
  Level<j>(below, t) => tabFind<A, Int>(same, t, code(x), x);
}
```

The test of an entry (x, c) of a level is the recurrence, with the specification's `f` (the day passes `rule`): the counts of f(x), looked up
one level down, add up to c. A missing stone fails.

```fable
function sumsTo<A, k : Nat>(same : (A, A) -> Bool, code : (A) -> Int, m : Levels<A>[k], ys : List<A>, c : Int) -> Bool = switch ys {
  Nil => c === 0;
  Cons(y, rest) => switch levelLook<A, k>(same, code, m, y) {
    None => false;
    Some(a) => sumsTo<A, k>(same, code, m, rest, c - a);
  };
}
function entryOk<A, k : Nat>(same : (A, A) -> Bool, code : (A) -> Int, f : (A) -> List<A>, m : Levels<A>[k]) -> (A, Int) -> Bool =
  (x : A, c : Int) => sumsTo<A, k>(same, code, m, f(x), c)
function levelsOk<A, k : Nat>(same : (A, A) -> Bool, code : (A) -> Int, f : (A) -> List<A>, m : Levels<A>[k]) -> Bool = switch m {
  Bottom => true;
  Level<j>(below, t) => both(tabAll<A, Int>(entryOk<A, j>(same, code, f, below), t), levelsOk<A, j>(same, code, f, below));
}
```

The same `sumsTo` checks the answer: the counts of the input's stones at the top level add up to n.

**The proof.** Three facts about the specification, by induction, for any rule `f`:

```fable
erased function spreadApp<A>(f : (A) -> List<A>, xs : List<A>, ys : List<A>)
    -> Id<List<A>>[spread<A>(f, appendList<A>(xs, ys)), appendList<A>(spread<A>(f, xs), spread<A>(f, ys))] = switch xs {
  Nil => Refl;
  Cons(x, rest) => trans(cong((r : List<A>) => appendList<A>(f(x), r), spreadApp<A>(f, rest, ys)),
                         sym(appendAssoc<A>(f(x), spread<A>(f, rest), spread<A>(f, ys))));
}
erased function spreadNApp<A>(n : Nat, f : (A) -> List<A>, xs : List<A>, ys : List<A>)
    -> Id<List<A>>[spreadN<A>(n, f, appendList<A>(xs, ys)), appendList<A>(spreadN<A>(n, f, xs), spreadN<A>(n, f, ys))] =
  iterHom<List<A>>(n, spreadBy<A>(f), (a : List<A>, b : List<A>) => appendList<A>(a, b), (a : List<A>, b : List<A>) => spreadApp<A>(f, a, b), xs, ys)
```

One step commutes with `++` (`spreadApp`), so n steps do (`spreadNApp`), by a general law of iteration that is new in `lib/iter.fab`:

```fable
erased function iterHom<A>(n : Nat, f : (A) -> A, op : (A, A) -> A, hom : (a : A, b : A) -> Id<A>[f(op(a, b)), op(f(a), f(b))], x : A, y : A)
    -> Id<A>[iter<A>(n, f, op(x, y)), op(iter<A>(n, f, x), iter<A>(n, f, y))] = switch n {
  Z => Refl;
  S(m) => trans(cong(f, iterHom<A>(m, f, op, hom, x, y)), hom(iter<A>(m, f, x), iter<A>(m, f, y)));
}
```

From it, with `lenAppend` and `plusInt`, the count of a row is the sum of its stones' counts (`countCons`), an empty row counts 0
(`countNil`, from `iterFixed`: a point the step doesn't move stays put), and one stone after k + 1 blinks counts as its list after k
(`countOne`, from `iterFirst`: one step first is one step last). These are exactly the three lines of the recurrence in section 3, as
theorems. This is the sentence one would otherwise write in a comment, "the stones don't interact, so we can count each separately": here it
is `spreadNApp`.

Then the table. What a table at level k claims, as a type:

```fable
function Found<A, k : Nat>(same : (A, A) -> Bool, code : (A) -> Int, f : (A) -> List<A>, m : Levels<A>[k]) -> Type =
  (x : A, c : Int, e : Id<Option<Int>>[levelLook<A, k>(same, code, m, x), Some<Int>(c)]) -> Id<Int>[c, spreadCount<A>(k, f, Cons<A>(x, Nil<A>))]
```

and the theorem, by induction on the levels:

```fable
erased function levelsSound<A, k : Nat>(same : (A, A) -> Bool, code : (A) -> Int, f : (A) -> List<A>,
    sound : (a : A, b : A, h : IsTrue(same(a, b))) -> Id<A>[a, b], m : Levels<A>[k])
    -> (ok : IsTrue(levelsOk<A, k>(same, code, f, m))) -> Found<A, k>(same, code, f, m) = switch m {
```

At `Bottom` a lookup gives 1, and one stone after 0 blinks is one stone: `someInj`, and the rest computes. At `Level(below, t)`, a hit in t
is an entry that passed its test (`tabFound`, lib/tab.fab: a hit is sound, whatever the codes and the order of the tree), its key is the
number looked up (`sound`, here `eqSound` of `===`), and its test says that its count is the sum of f(key)'s counts below, which by the
induction hypothesis on `below` (passed down as a `Found` for `below`) are the specification's: `sumsSound`, an induction on the list f(key)
that adds `countCons` up. `countOne` finishes. The day's theorem is one line, instantiating the library's with `===`, `self` as the code and
`rule` as the step:

```fable
erased function counted<k : Nat>(m : Levels<Int>[k], row : List<Int>, n : Int, okT : IsTrue(tableOk<k>(m)), okR : IsTrue(rowOk<k>(m, row, n)))
    -> Id<Int>[n, stoneCount(k, row)] =
  sumsSound<Int, k>(sameInt, self, rule, m, levelsSound<Int, k>(sameInt, self, rule, intSound, m)(okT), row, n)(okR)
```

`spreadCount<Int>(k, rule, row)` is `stoneCount(k, row)` by computation, since the specification uses the library's step (section 1).

**One FableScript detail in `sumsTo`.** The proof has to split on the lookup's `Option`, and does so the usual way: a helper `sumsAt` with
the lookup as a variable `o` and an equation `e : Id<Option<Int>>[levelLook(…, y), o]`, the caller passing the expression and `Refl` (2026
Day 8). Our first `sumsTo` called that helper in its `Cons` arm, which made `sumsTo` and `sumsAt` mutually recursive, and mutual recursion is
not a loop: a row of 20,000 stones overflowed node's stack (in `tabFind`, where it happened to run out). Writing the `switch` inline in
`sumsTo` makes it a loop (the `--opt` bundle has a `while (true)`), and the proof still calls `sumsAt`: the checker converts `sumsTo`'s
unfolded arm and `sumsAt` at `o := levelLook(…, y)` without help.

**Cost.** The test runs `rule` once per entry (`showInt` and two `substr`s) and does one or two lookups of depth log n: 3,623 entries for our
input, 126,803 at 75 blinks. The program itself counts with `HashMap`s; the search tables exist only for the certificate. A profile at 75
blinks: about half the time is building them (the sort inside `tabFromItems`: `mergePass`, `mergePasses`, `arrayGetOr`), the test
(`showIntGo`, `parseIntStr`, `tabFind`) about 15%. So the certificate costs about twice the counting it checks: 0.5 s in all, which is fine.
A table the test could read without sorting (a `HashMap` is `-{IO}->`, so no type can name it) would save most of it.

## 6. Pins

The proofs say that the program computes `stoneCount` as written; the pins say that `rule`, `blink`, `after` and `render` are the puzzle's.
Since the string functions compute in types, the pins are the puzzle's own lines:

```fable
const fiveStones : List<Int> = Cons(0, Cons(1, Cons(10, Cons(99, Cons(999, Nil)))));
const oneBlink : Id<String>[render(blink(fiveStones)), "1 2024 1 0 9 9 2021976"] = Refl;
const noLeadingZeros : Id<List<Int>>[rule(1000), Cons(10, Cons(0, Nil))] = Refl;
const after6 : Id<String>[render(after(intToNat(6), exampleRow)), "2097446912 14168 4048 2 0 2 4 40 48 2024 40 48 80 96 2 8 6 7 6 0 3 2"] = Refl;
const sixBlinks : Id<Int>[stoneCount(intToNat(6), exampleRow), 22] = Refl;
```

and all six lines of the longer example (`after1` … `after6`). The first pin has all three rules, the first one first. Two more pin the
refusals of the reading (`leadingZeroRefused`, `twoSpacesRefused`); `stringSplit` doesn't compute in types (`CLAUDE.md`), so they give the
guess written out. The pins cost about 3 s of `fable check`'s 12 s; the library's proofs are about 8 s of it.

## 7. Try breaking it

Run with `sed` into a scratch copy (two folders deep next to a symlink to `lib/`, so that the imports resolve):

| variant | caught by | what happens |
|---|---|---|
| `children` without the 0 rule (0 → 0) | the certificate | `refused: a count in the table is not the sum of its stones' counts one blink later` |
| `children` splitting at 10^(w/2 + 1) | the certificate | the same refusal |
| the total started at 1 | the certificate | `refused: the counts of the row's stones don't add up to the total` |
| the table test skipped (`whenTrue(true, …)`) | the checker | ``cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(tableOk<k>(m))`` |
| the table tested with the program's own `children` instead of `rule` | the checker | ``totality error: `tableOk` may not terminate, so it cannot appear in a type: it reaches `width`, whose `while` loop … has no proven ranking function`` |
| `shown` printing `answer.n + 1` | the checker | ``cannot unify Id<String>[showInt(answer.n), …] with Id<String>[shown(line, blinks, answer), …]`` at `printed` |
| the specification without the 0 rule | a pin | ``cannot unify … (that is, Id<String>["0 2024 1 0 9 9 2021976", …]) with Id<String>[render(blink(fiveStones)), "1 2024 1 …"]`` |
| the specification multiplying by 2023 | a pin | the same pin, with `"1 2023 1 0 9 9 2020977"` |
| in `lib/spread.fab`: `sumsTo` of an empty list `true` | the checker | ``cannot unify IsTrue(sumsTo<A, k>(same, code, m, Nil<A>, c)) with IsTrue(c===0)`` in `sumsSound` |
| in `lib/spread.fab`: level 0 counting 2 | the checker | ``cannot unify Id<Option<Int>>[Some<Int>(1), Some<Int>(c)] with Id<Option<Int>>[levelLook<A, Z>(same, code, Bottom<A>, x), Some<Int>(c)]`` |
| in `lib/spread.fab`: a level's own entries not tested | the checker | ``cannot unify IsTrue(levelsOk<A, S(j)>(…)) with IsTrue(both(tabAll<A, Int>(…), …))`` in `levelsSound` |

The program's bugs are refusals; the attacks on the proof are type errors. The variant that tests the table with the program's `children` is
refused before the question of meaning even comes up: a type can only name total functions, and `children`'s `while` loop isn't ranked. Had
it been total, `counted` would have been about `spreadCount(k, children, row)`, which is not `stoneCount`: a type error either way.

## 8. Running it

```
fable run 2024/day11/part1.fab 2024/day11/example        # 55312
fable run 2024/day11/part1.fab 2024/day11/example 6      # 22 (a second argument: the number of blinks)
fable run 2024/day11/part1.fab 2024/day11/input
scripts/run.sh 2024 11 1                                 # both bundles, timed
python3 2024/day11/reference/sweep.py                    # 200 random rows against the reference
```

Both bundles take 0.05–0.07 s on the input, and on the input repeated 3 and 10 times; 0.5 s at 75 blinks; 1.4 s on a row of 20,000 random
numbers of up to 12 digits. [`results.md`](results.md) has every case under `fable run` and both bundles: the example, the input, and
`cases/` (a single 0, the five stones at one blink, the example at six and zero blinks, halves with zeros, 12-digit numbers, 700 stones
(part 2's `beyond-doubles`), and the refusals:
leading zero, negative, two lines, two spaces, a trailing space, an empty file, `5x`, a number of blinks that isn't one). The sweep draws rows
near the interesting numbers (powers of ten and their neighbours, right halves with leading zeros) and 0–30 blinks: 200 rounds, no wrong
answer and no refusal.

## What is *not* proven

- **The specification**: `rule` (its three rules over the decimal text, in order), `spread`/`spreadN` as "every stone at once, n times",
  `stoneCount`, and `render` as the grammar of the line. The pins hold them to the puzzle's examples, all six lines of its trace included.
- **The reading's extra guards**: a negative number and a second line are refused by messages, not by types. Without the second, the first
  line is counted (`cases/two-lines` prints 19025): right for the specification of that line. Without the first, `-5 3` is refused by the
  certificate after a blink (the specification splits the text `"-5"` into `"-"` and `"5"`, the program's arithmetic doesn't), and printed as
  2 stones at 0 blinks, which is what the specification says.
- **The number of blinks**: 25 is a default (`main` is `runDay(25)`), and the `Nat` given to the proof and the `Int` given to `plan` are both read from it,
  side by side (`intToNat(ki)` and `ki`). A `plan` given `ki - 1` is refused (its total is not the sum at the top level), but nothing proves
  that the default is the puzzle's 25: the example's 55312 in `results.md` pins it.
- **The file to the line**: `readText` and `exactLines` (which drops the trailing empty line).
- **The standard library's facts** we use: `eqSound` (`===` on `Int` is equality) from `fable:intprops`, and that `showInt`, `parseIntStr`,
  `strlen` and `substr` compute what they say.
- **The compiler**, and that the plain code (`layers`, `plan`, `children`, `tabFromItems`) terminates. Nothing it computes is trusted: a wrong
  table is refused, and the certificate is sound but not proven complete (an honest table passing the test is checked on every case and in
  the sweep, not proven).

# Part 2: 75 blinks. The same certificate, for a row nobody can build

**Puzzle.** The same stones, the same rules: how many stones after **75** blinks? The puzzle gives no example answer; the reference
([`reference/part2.py`](reference/part2.py), part 1's memoized count at 75) gives 65,601,038,650,482 for `125 17` and **218817038947400**
for our input.

**Plan.** Nothing new to prove: part 1 was written with the number of blinks as a parameter of everything that mentions it. Check that
the program and the certificate scale, and say what changes in what the answer means.

## 9. What changed: one number

Part 1's design choices and which of them depended on "25":

| piece | depends on the number of blinks how |
|---|---|
| the specification, `after(n, row)`, `stoneCount(n, row)` | a parameter `n : Nat` |
| the answer, `Answer(line, blinks)` | a data parameter: an answer for 25 blinks has another type than one for 75 |
| the certificate, `Levels<Int>[k]` | its index: a table per blink left, so 75 tables |
| the proof, `counted<k>` and `levelsSound` | for every k, by induction on the levels |
| the program, `plan(row, k)` | a loop bound |
| the default in `main` | the only literal: now a parameter of `runDay` |

So part 2 is one line:

```fable
effect function main() -{IO}-> Unit = runDay(75)!
```

with `runDay(defaultBlinks)` exported by `part1.fab`, whose own `main` is `runDay(25)!`. `fable run 2024/day11/part2.fab
2024/day11/example 25` prints part 1's 55312: the same code, another parameter. This is the recipe's "make the thing that changed a
parameter", done in advance: AoC's part 2 of a "simulate n steps" puzzle is almost always "now many more steps", and the 25 in part 1 was
small enough to simulate, which is the trap part 2 springs. A part 1 that built the row (183,484 stones, 0.17 s in Python) would have
needed a new algorithm *and* a new certificate here.

## 10. What 75 blinks change

**The specification can't be run.** After 75 blinks our row has 218,817,038,947,400 stones. `after(intToNat(75), row)` is a list of
2 · 10¹⁴ elements: nobody, not the checker and not node, will ever build it. It appears only in types (`Answer`'s `ok` field, `counted`'s
result), and it still says what the number means: the length of the row the puzzle describes. Part 1's specification could, in
principle, have been checked by running it; part 2's can only be reached through the theorem. That is 2026 Day 11 part 2's lesson, here
for free.

**The table grows, the row doesn't matter.** The program's cost is the number of (number, blinks left) pairs, not the number of stones:

| | 25 blinks | 75 blinks |
|---|---|---|
| stones | 183,484 | 218,817,038,947,400 |
| distinct numbers | 1,680 | 3,954 |
| table entries (the certificate) | 3,623 | 126,803 |
| both bundles | 0.05–0.07 s | 0.52–0.56 s |

The numbers nearly saturate: a blink's layer has 1,631 numbers after 40 blinks, 3,431 after 60 and 3,680 after 70, and near the end
only one or two of them are new. So the table grows about linearly in the blinks (500 blinks: 6.7 s, with a 92-digit count). The input repeated 10 times costs the same as the input (0.56 s): the
same numbers. What grows the table is a row of many *different* numbers: 20,000 random numbers of up to 12 digits make 118,761 distinct
numbers and 463,473 entries, 2.1 s.

**The limit is the number of blinks, and it is the stack.** `levelsOf` builds the levels by plain recursion (a call under the `Level`
constructor, with `!`), and `levelsOk` tests them the same way (`both(tabAll(…), levelsOk(below))`, part 1's gotcha that `both(a, f(rest))`
is not a loop). A single 0 takes 0.33 s for 2,000 blinks and answers at 5,000; at 5,500 both bundles end in `RangeError: Maximum call stack
size exceeded` in `levelsOf`. Seventy times the puzzle's 75, so we state it rather than fix it: a loop that stacks the levels from the
bottom would carry an index `shift(r, j)` and need a run-time value moved along `shift(k, Z) = k`, which an erased equation can't do
(`CLAUDE.md`).

**Where the time goes at 75 blinks.** A profile of the input: about half is building the search tables (`tabFromItems`, which sorts each
level with `fable:array`'s `arraySortBy`), the test of the entries about 15%, and the rest the counting, the reading and the garbage collector. The tables exist only for the
certificate, so the certificate costs about twice what it checks. The sort is the expensive part, and not because of the algorithm:
`arraySortBy` on 463,473 `Int`s takes 1.47 s in the `--opt` bundle, node's own `Array.prototype.sort` with the same comparator 0.27 s.
The emitted merge sort counts its indices with `BigInt` (`let k = 0n`, a `Number(i)` and a bounds check on every access) and copies the
scratch array back after every pass. Fine at puzzle size; a sort that delegated to the host would make the certificate nearly free.

**The counts pass 2⁵³.** Our answer, 2.2 · 10¹⁴, still fits a double's exact integers, but a slightly larger row doesn't:
`cases/beyond-doubles` (the 700 numbers 0 … 699) has 15,645,143,049,795,203 stones after 75 blinks, and the same memoized count in
doubles gives …204. FableScript's `Int` is a BigInt, so nothing changes in the code; in JavaScript with `Number`, or C with `double`,
this is where part 2 silently goes wrong (the 20,000-stone row is off by 11).

## 11. Try breaking it

Part 2 adds one literal, and it is trusted: `runDay(74)` checks and prints 144047371557017, the right count for 74 blinks. The answer's
type says "74", but nothing prints the type. The reference in `results.md` is what pins the 75. Everything else is part 1's, and its
broken variants (section 7) are refused at 75 blinks too: a `children` that splits at the wrong power of ten gives `refused: a count in the
table is not the sum of its stones' counts one blink later`, a total started at 1 `refused: the counts of the row's stones don't add up to
the total`.

## 12. Running it

```
fable run 2024/day11/part2.fab 2024/day11/example        # 65601038650482
fable run 2024/day11/part2.fab 2024/day11/input
scripts/run.sh 2024 11 2                                 # both bundles, timed
python3 2024/day11/reference/sweep.py                    # part 1 at 0-30 blinks, and part 2 on every fourth row
```

`fable check 2024/day11/part2.fab` takes as long as part 1's (about 11 s): it checks `part1.fab` again, pins included, and adds nothing.
The sweep's 200 rounds (50 of them at 75 blinks): no wrong answer and no refusal.

## What is *not* proven (part 2)

Part 1's list, with 75 in place of 25: the specification, the reading's guards, the file to the line, the standard library's facts, the
compiler. The default `runDay(75)` is the one literal of part 2, trusted like part 1's 25.
