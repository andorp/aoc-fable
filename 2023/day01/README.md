# 2023 Day 1: Trebuchet?! What "the first" and "the last" mean

Part 1 is below; [part 2](#part-2) follows it.

**Puzzle.** Every line of a text hides a two-digit number: its first digit, followed by its last digit. `a1b2c3d4e5f` is 15, and `treb7uchet` is 77. Add up the numbers of all lines. In the example the sum is **142**.

Our input has 1000 lines and 21,568 characters. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **57346**.

**Plan.**

1. Say what the first and the last digit of a line are, without saying how to find them.
2. Prove that this description fits one number only.
3. Find both digits with one search, used from both ends, and add up in a loop that carries its proof.

The algorithm is easy, so this is a good day to look at the method alone. Today's ideas:

- **A description with a witness.** "The first digit" is a place where the line can be cut in two.
- **A theorem that tests the description.** If the description allowed two answers, "the" would be wrong, and the proof of uniqueness would fail.
- **No answer, proven.** A line without a digit has no value. The program says so only together with a proof that the document has no sum.

Hitchhiker sections: §5 (`switch`), §6 (indexed families), §9 (`Id`), §23 (erasure). Written for the released fable 0.48.1.

## 1. The first digit

A program finds the first digit by walking. A specification should say what is found. The line is some characters, then the digit, then the rest, and there is no digit among the characters before it:

```fable
data FirstOf<A, B>(read : (A) -> Option<B>, xs : List<A>, b : B) {
  MkFirstOf(before : List<A>, x : A, after : List<A>, cut : Id<List<A>>[xs, appendList<A>(before, Cons<A>(x, after))],
    here : Id<Option<B>>[read(x), Some<B>(b)], none : IsTrue(allWith<A>(silent<A, B>(read), before)))
}
```

This is in the new [`lib/outermost.fab`](../../lib/outermost.fab), for any list and any `read`. Here the list is the characters of the line, and `read` is `digitOf`, which gives `Some(d)` for the ten characters `0` to `9` and `None` for all others. `silent(read)`
is the test "reads as nothing". `LastOf` is the same type, with `none` about `after` in place of `before`.

You can write such a value by hand. This is the first digit of `1abc2` in our file, as part of a proof that the line's value is 12:

```fable
erased function line1() -> Calibration<String>(charsOf, digitOf, "1abc2", 12) = MkCalibration(D1, D2,
  MkFirstOf(Nil<String>, "1", Cons("a", Cons("b", Cons("c", Cons("2", Nil)))), Refl, Refl, trivial),
  MkLastOf(Cons("1", Cons("a", Cons("b", Cons("c", Nil)))), "2", Nil<String>, Refl, Refl, trivial), Refl)
```

The three proofs at the end of each cut are computed by the checker: the parts give the line, the character in the middle reads as the digit, and the other side has no digit.

## 2. The value of a line, and the sum

```fable
function written(a : Digit, b : Digit) -> Int = parseIntStr(digitsText(Cons(a, Cons(b, Nil))))
data Calibration<A>(places : (String) -> List<A>, read : (A) -> Option<Digit>, line : String, v : Int) {
  MkCalibration(a : Digit, b : Digit,
    first : FirstOf<A, Digit>(read, places(line), a),
    last : LastOf<A, Digit>(read, places(line), b),
    value : Id<Int>[v, written(a, b)])
}
```

`places` says where a digit can be in a line, and `read` what is there. In part 1 the places are the characters (`charsOf`) and `read` is `digitOf`. We first wrote part 1 with these two built in; part 2 made them parameters.

"Combining the first digit and the last digit (in that order)" is about writing, so `written` writes: it puts the digits next to each other as text and reads the number.

`treb7uchet` has one digit. That needs no special case, since nothing in `Calibration` says that the two cuts are at different places. In our input, 346 of the 1000 lines have only one digit.

For the document, a relation says that n is the sum:

```fable
data SumsTo<A>(V : (A, Int) -> Type)[xs : List<A>, n : Int] {
    NoTerms -> SumsTo<A>(V)[Nil<A>, 0]
  | Term<x : A, xs : List<A>, v : Int, n : Int>(has : V(x, v), rest : SumsTo<A>(V)[xs, n]) -> SumsTo<A>(V)[Cons<A>(x, xs), v + n]
}
```

```fable
function Total<A>(places : (String) -> List<A>, read : (A) -> Option<Digit>, lines : List<String>, n : Int) -> Type = SumsTo<String>(Value<A>(places, read))[lines, n]
```

`SumsTo` is in the new [`lib/relsum.fab`](../../lib/relsum.fab). (`Value(places, read)` is `Calibration` as a function of the line and the number.) Why a relation, and not a function that adds? Because `Calibration` isn't a function: it describes a value, and some lines have none. A document with such a line has no `Total` for any n, which is what we want
to say about it.

## 3. One description, one number

The puzzle says "the first digit" and "the calibration value". A description deserves "the" only if one thing fits it:

```fable
erased function oneFirst<A, B>(read : (A) -> Option<B>, xs : List<A>, b : B, c : B, p : FirstOf<A, B>(read, xs, b), q : FirstOf<A, B>(read, xs, c)) -> Id<B>[b, c] = switch p {
```

Take two cuts of one list. If one front were shorter, its digit would lie in the other front, where there are no digits. So the fronts are equal, and then the characters after them are equal too. The first half of that argument was already in the library:
`firstCut` and `lastCut` of [`lib/cut.fab`](../../lib/cut.fab), written for [2024 Day 9](../../2024/day09/README.md). From `oneFirst` and `oneLast` the day proves `oneValue` for a line and `oneTotal` for a document.

These theorems aren't decoration. We dropped "no digit after it" from `LastOf`, so that any digit counts as the last one. If `oneLast` and what depends on it are deleted too, everything checks, and the program prints the right 57346. Its own search still finds the last digit; only
the claim about it has become weaker. `oneLast` is what refuses the weaker claim (section 7).

## 4. Finding both digits

```fable
function firstRead<A, B>(read : (A) -> Option<B>, xs : List<A>) -> Option<B> = switch xs {
  Nil => None<B>;
  Cons(x, rest) => switch read(x) { None => firstRead<A, B>(read, rest); Some(b) => Some<B>(b); };
}
```

A loop that stops at the first hit. `firstIs` proves that a hit is a `FirstOf`, and `noneIs` that without a hit every element is silent.

For the last digit there are two choices. One pass from the front can remember the latest digit it has seen; that needs a second loop with its own invariant. Or the same search runs on the reversed line. We took the second: it needs one lemma about
reversed cuts (`lastBack`) and no new loop. The price is a reversed copy of each line. Both are O(length).

```fable
function outermost<A, B>(read : (A) -> Option<B>, xs : List<A>) -> Outermost<A, B>(read, xs) =
  outerBy<A, B>(read, xs, firstRead<A, B>(read, xs), Refl, firstRead<A, B>(read, reverse<A>(xs)), Refl)
```

**The case that can't happen.** Two searches have four outcomes, and one of them is absurd: a digit from the front, but none from the back. In a program that runs, an arm like that must still return something, and an erased contradiction can't stand there. There is a way out
without any contradiction. If the search from the back finds nothing, that alone proves that the line has no digit, so the arm returns `AllSilent` with that proof:

```fable
    None => AllSilent(silentBack<A, B>(read, xs, noneIs<A, B>(read, reverse<A>(xs))(eu)));
```

It is a true answer with an honest proof, and it never runs.

## 5. Adding up

```fable
function tensOnes(a : Digit, b : Digit) -> Int = 10 * digitInt(a) + digitInt(b)
erased function tensOnesIs(a : Digit, b : Digit) -> Id<Int>[tensOnes(a, b), written(a, b)] = switch a {
  D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 => switch b { D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 => Refl; };
}
```

The program calculates where the specification writes and reads. That the two agree is a theorem by computation, a hundred cases in three lines.

`calibrate` turns the result of `outermost` into the value with its `Calibration`, or into a proof that the line has none. `sumValued` (`lib/relsum.fab`) adds up. Its loop has the lines seen so far and their `SumsTo` as erased parameters, so the JavaScript is a `while (true)` with four
variables: the function, the remaining lines, the line number and the sum.

When a line has no value, the loop stops and returns `NoSum(at, x, no)`, where `no` proves that no n is the sum of the *whole* document. The rest of the text needn't be read for that.

## 6. What is printed

```fable
erased function printedTotal<A>(places : (String) -> List<A>, read : (A) -> Option<Digit>, lines : List<String>, n : Int, p : Total<A>(places, read, lines, n)) -> Id<String>[report<A>(places, read, lines), showInt(n)] = printedBy<A>(places, read, lines, n, p, recover<A>(places, read, lines))
```

For every document: if n is its sum, then the text printed is n. `main` prints `report(charsOf, digitOf, lines)`, so `showInt(n + 1)` in it would be refused. `printedRefusal` is the other half: if there is no sum, the text is the refusal of some line. Together they
cover every document, and nothing is tested at run time.

## 7. Try breaking it

| Change | What happens |
|---|---|
| the program reads the last digit from the front (`firstRead(read, xs)` twice) | refused: `cannot unify Id<Option<B>>[firstRead<A, B>(read, reverse<A>(xs)), …] with …` |
| the program writes the digits in the wrong order | refused, and the message names a pair: `… (that is, Id<Int>[10, 10], …) with Id<Int>[tensOnes(D0, D1), written(D0, D1)] (that is, Id<Int>[10, 1], …)` |
| a line without a digit counts 0, with made-up cuts | refused: `cannot unify Truth with FirstOf<A, Digit>(read, places(line), D0)` |
| a line without a digit is skipped | refused: `cannot unify SumsTo<A>(V)[seen, n] with SumsTo<A>(V)[Cons<A>(x, seen), n]` |
| `report` prints n + 1 | refused by the examples, and without them by `printedBy` |
| `LastOf` without "no digit after it", in the specification | refused by `oneLast` only |
| the wrong order in the specification *and* in the program | refused by the examples only; without them it prints 55888 |
| 0 is no digit, in both | refused by the examples `zeros` and `tenDigits` only; without the examples it prints 57346 |

The last two rows are the limit of the method. A proof shows that the program does what the specification says. If both make one mistake, the proofs still go through, and only the puzzle's own numbers can object. The last one is worse: our input has no 0 at all, so
even the right answer wouldn't show it. That is why `zeros` is in the file next to the puzzle's examples:

```fable
const zeros : Id<String>[answer(Cons("a0b9", Cons("7x0", Nil))), "79"] = Refl;
```

## 8. Running it

```
fable run 2023/day01/part1.fab 2023/day01/example    # 142
scripts/run.sh 2023 1 1                              # both bundles on the input, with times
scripts/build-js.py 2023/day01                       # rebuild js/ and results.md
python3 2023/day01/reference/part1.py 2023/day01/input
python3 2023/day01/reference/sweep.py 300            # random documents
```

Both bundles take about 0.1 s on the input, node included, and 1.7 s on a hundred copies of it. One line of a million characters and 200,000 short lines run as well, so nothing recurses along the text. The sweep compared 300 random documents with the reference, with
accents, emoji and the digits of other scripts among the characters: 213 sums and 87 refusals, all the same.

A detail for the Python side: `str.isdigit()` is true for `٣` and `²`. The reference looks for `[0-9]`, like `digitOf`.

`fable check` spends nearly all of its time on the modules that the day imports. The examples cost almost nothing.

To try: replace the reversed search by one pass that remembers the latest digit. What must its loop know about the characters since that digit?

## What is *not* proven

- **The specification**: that `Calibration`, `written` and `Total` say what the puzzle means, that `digitOf` knows the ten digits, and that `charsOf` gives
  the characters of a line. The program uses the last two as well, so no proof can object to them. The examples hold them, all ten digits included.
- **Reading the file and splitting it into lines.** `stringSplit` isn't evaluated in types, so no example can run it. With `lib/reading.fab`'s `textLines`, which drops empty lines, in place of `exactLines`, everything checks, and only `cases/blank-line-in-the-middle` differs. An empty
  line in the middle of the document is a line without a digit for us, and is refused. Empty lines at the end aren't lines.
- **Which line a refusal names.** `NoSum` proves that there is no sum; that the line it names is the first one without a digit, and the number in front of it, is checked by the example `refusedLine` and the sweep.
- **How long it takes.** Every loop is structural, so it ends.
- **The compiler**, and node.

# Part 2

**Puzzle.** `one`, `two`, … `nine` also count as digits. `eightwothree` is 83, `7pqrstsixteen` is 76. The example ([`cases/example2`](cases/example2)) sums to **281**, our input to **57345**, one less than in part 1. That is an accident: the values of 623 of the 1000 lines changed.

**What changed.** Only what a digit is. The first, the last, the two-digit number, the sum, the refusal and all the theorems stay. But a digit is no longer a character: `one` is three of them. So part 1's list of characters is the wrong list.

## 9. Places instead of characters

A digit *is somewhere* in the line. Take as elements the places of the line, and let a place be the line from there on. `twone` has five: `twone`, `wone`, `one`, `ne`, `e`. At each place we can ask whether a spelled digit begins there.

```fable
function places<A>(xs : List<A>) -> List<List<A>> = switch xs { Nil => Nil; Cons(x, rest) => Cons(xs, places(rest)); }
```

It looks quadratic, and it isn't: the places are tails of one list, so they share their cells, and n characters give n more cells. `placeAt` and `placesLength` ([`lib/spelled.fab`](../../lib/spelled.fab), new) prove that no place is missing and none is made up.

Then part 1's `Calibration` does the rest, unchanged, with other arguments:

```fable
function placesOf(line : String) -> List<List<String>> = places<String>(charsOf(line))
```

```fable
function answer(lines : List<String>) -> String = report<List<String>>(placesOf, digitAt, lines)
```

`FirstOf` and `outermost` were written for any element type and any `read`. Only the day had `String` and `digitOf` built in, and part 1's file needed two more parameters. No proof in it needed a new idea.

## 10. The trap: digits that share letters

What is the value of `twone`? The common way to do this puzzle is a regular expression that collects all digits, and it finds `two`, goes on after it, and sees `ne`. That gives 22. But the last digit in `twone` is `one`: it is there, in full. The value is 21.

The example can't tell. Three of its lines have such pairs (`eightwothree`, `xtwone3four`, `zoneight234`), but always in the middle or at the front, where the first digit is right either way. Both readings give 281. On our input they differ on 25 lines: 57345 against 57325.

With places the question doesn't come up. Each place is asked on its own, and what stands at another place has no say. The search from the end goes through the places in reverse, not through the letters, so there are no words to spell backwards. Since the puzzle doesn't spell this case out,
we pin it, with both cuts written by hand:

```fable
erased function twone() -> Calibration<List<String>>(placesOf, digitAt, "twone", 21) = MkCalibration(D2, D1,
  MkFirstOf(Nil<List<String>>, from("twone"), Cons(from("wone"), Cons(from("one"), Cons(from("ne"), Cons(from("e"), Nil)))), Refl, Refl, trivial),
  MkLastOf(Cons(from("twone"), Cons(from("wone"), Nil)), from("one"), Cons(from("ne"), Cons(from("e"), Nil)), Refl, Refl, trivial), Refl)
```

## 11. What stands at a place

The digits are a table of nineteen spellings, `spellings`: the ten characters and the nine words. The puzzle's list has no `zero`, so neither has ours. `readFront` goes through the table and returns the meaning of the first spelling that the place begins with.

The specification uses `readFront` too, so what it does should be said without it:

```fable
data Stands<A, V>(table : List<Spelling<A, V>>, xs : List<A>, v : V) {
  MkStands(i : Nat, word : List<A>, more : List<A>, listed : Id<Option<Spelling<A, V>>>[nth<Spelling<A, V>>(table, i), Some<Spelling<A, V>>(MkSpelling<A, V>(word, v))],
    cut : Id<List<A>>[xs, appendList<A>(word, more)])
}
```

Some row of the table has a word that means v, and the place is that word followed by something. The day proves both directions and the negative one:

```fable
erased function digitStands(place : List<String>, d : Digit, e : Id<Option<Digit>>[digitAt(place), Some<Digit>(d)]) -> Stands<String, Digit>(spellings, place, d) =
erased function standsDigit(place : List<String>, d : Digit, h : Stands<String, Digit>(spellings, place, d)) -> Id<Option<Digit>>[digitAt(place), Some<Digit>(d)] =
erased function noneStands(place : List<String>, e : Id<Option<Digit>>[digitAt(place), None<Digit>], d : Digit, h : Stands<String, Digit>(spellings, place, d)) -> Absurd =
```

`standsDigit` isn't true for every table. With `nine` and `ninety` in it, two spellings begin at one place, and which of them is read depends on the order of the rows. It is true if no spelling is the beginning of another one, and the checker tests that for our table:

```fable
const oneReading : IsTrue(prefixFree<String, Digit>(sameChar, spellings)) = trivial;
```

From this test the theorem follows for every text. If two words both stand at the front of one list, the shorter one is the beginning of the longer one (`comparable` in the library). So a place has one meaning, and the order of the rows doesn't matter.

The proofs compare characters, which are `String`s. `strEqSound` from `fable:stringprops` turns `eq(a, b)` into an equation; this is new in 0.48.1.

## 12. Try breaking it

| Change | What happens |
|---|---|
| a row `ninety` in the table | refused at `oneReading`: `cannot unify Truth with IsTrue(prefixFree<String, Digit>(sameChar, spellings)) (that is, Absurd, …)` |
| `frontIs` doesn't compare the last letter | refused at `oneReading` as well |
| `readFront` looks at the first row only | refused in the proof of `readSound`, in the library |
| `places` leaves out the last place | refused at `placeAt`, in the library |
| the row `eight` missing | refused by the examples only; without them it prints 54857 |

The last row is about trust again: the table is the puzzle's rule, and no theorem can know that `eight` belongs in it. So we changed each of the 19 rows, in Python, by deleting it or giving it any of the nine other values. The puzzle's seven lines notice such a mistake in ten rows
only; for nine rows (`0`, `1`, `3`, `5`, `6`, `8`, `9`, `five`, `seven`) some mistake gets through. With the pin `table`, which uses every row, none does.

## 13. Cost

Each place is compared with 19 spellings, and nearly all comparisons end at the first letter. The input takes about 0.05 s in node, a hundred copies of it 0.4 s, one line of a million characters 0.45 s and 200,000 short lines 0.35 s. (Part 1's times above were taken on a busier machine.) With hundreds of words one would use a trie ([2024 Day 19](../../2024/day19/README.md)).

`part2.fab` checks `part1.fab` again, examples included.

```
fable run 2023/day01/part2.fab 2023/day01/cases/example2     # 281
scripts/run.sh 2023 1 2                                      # both bundles on the input
python3 2023/day01/reference/part2.py 2023/day01/input       # two ways that must agree
python3 2023/day01/reference/sweep.py 300                    # both parts
```

The sweep's lines are full of pieces like `twone` and `sevenine`. Of its 300 documents, 259 have a sum in part 2, and for 120 of these the sum depends on digits that share letters. Both bundles agree with the reference on all of them, and on the 41 refusals.

To try: write the regular expression's reading as a specification. Which place may the next digit begin at, and what does the search from the end have to know?

## What is *not* proven (part 2)

- Everything on part 1's list, with the table `spellings` in place of `digitOf`.
- **That digits may share letters.** It is our reading of "the real first and last digit". The puzzle's examples allow both.
- **That "last" means the one that begins last.** One could also ask which one ends last. No spelling occurs inside another one (checked with a line of Python), so the two are the same digit; we didn't prove that step.
