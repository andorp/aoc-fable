# 2024 Day 8: Resonant Collinearity. Antinodes as places with a witness pair, marked from the pairs and proven exactly them by two tests

**Puzzle.** A map of antennas. Each antenna is a letter or a digit, and that character is its frequency. Any two antennas of the same
frequency make two *antinodes*: the points in line with both where one antenna is twice as far away as the other, one on either side of
the pair. How many places of the map hold an antinode? In the example the answer is **14**.

Our input is 50 × 50 places, with 145 antennas over 38 frequencies (3 or 4 each). The Python reference ([`reference/part1.py`](reference/part1.py))
answers **259**. It reads the sentence literally (every place against every ordered pair) and also the quick way (2b − a for every ordered
pair (a, b), collected in a set). Of the 259 antinodes, 18 lie on an antenna.

**Plan.**

1. State "p is an antinode" as the sentence: p is a place of the map, and two *different* places a, b hold antennas of one frequency with
   a − p = 2(b − p). There is no list of pairs and no set here. It is a `prop` whose proof names the pair.
2. Find the antinodes the quick way, in plain code: group the antennas by frequency, and mark 2b − a for every ordered pair, together with
   the pair that made it.
3. Lay the marks over the map and run two tests. Every mark's pair makes an antinode at the mark (nothing made up). Every pair of one
   frequency has its antinode marked, or off the map (nothing missing).
4. Count the marked places with 2025 Day 4's walk. The theorem: if both tests pass, the count is exactly the number of antinodes.

Today's ideas:

- **"Exactly these places" from a hint and two halves**, with no rank. In 2025 Day 7 and 2024 Day 6 the marks needed a rank, because a mark
  was justified by other marks. Here a mark is justified by the *input* (two antennas), so the half "nothing made up" is a local test of
  the mark alone.
- **"Every pair" needs a list that misses nothing.** The second test walks the antennas twice, as pairs. The proof must find any pair the
  specification names in that list, so `where`, the list of positions that pass a test, needed its completeness lemma `whereIn` (new in
  [`lib/grid.fab`](../../lib/grid.fab) G10).

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Written for the released fable 0.48.0, checked with 0.48.1.

## 1. The map

The map is read as its characters, row by row, with 2025 Day 4's `exactLines` and `charsOf` (`lib/reading.fab`). Those keep blank lines
and leading dots, which matter here: a dot at the start of a row is a place.

```fable
const Grid : Type = List<List<String>>;
function gridOf(lines : List<String>) -> Grid = map(charsOf, lines)
function antenna(x : String) -> Bool = not(eq(x, "."))
```

A place is a character of the map. If the rows are ragged, a place past the end of a short row is off the map, and the specification says
so with no extra rule: `atPos` gives `None` there. The puzzle's maps are rectangles, so nothing has to be checked.

Reading refuses a character that is neither `.`, a letter nor a digit (`allowed`). That guard is plain code, and the specification doesn't
need it: for the specification every character but `.` is an antenna. It catches a mistake in the input, nothing more. `fable:string`'s
`isAlphaNum` accepts `_`, so `allowed` excludes it by hand.

## 2. The specification

"Two antennas of the same frequency" compares two places of the map. It is false off the map and false at a dot. "A and a count as
different frequencies", so it compares the characters as strings:

```fable
function sameFrequency(oa : Option<String>, ob : Option<String>) -> Bool = switch oa {
  None => false;
  Some(u) => switch ob { None => false; Some(v) => antenna(u) ? (antenna(v) ? eq(u, v) : false) : false; };
}
```

"Perfectly in line with two antennas … but only when one of the antennas is twice as far away as the other": seen from p, a lies twice as far
as b, in b's direction. In vectors that is a − p = 2(b − p). Positions are `Nat`s (`lib/grid.fab`'s `Pos`), and in natural numbers the same
equation, with nothing negative, is **a + p = 2b**: b is halfway between a and p.

```fable
function twiceAsFar(p : Pos, a : Pos, b : Pos) -> Bool = switch p {
  MkPos(pr, pc) => switch a {
    MkPos(ar, ac) => switch b { MkPos(br, bc) => natEq(natAdd(ar, pr), dbl(br)) ? natEq(natAdd(ac, pc), dbl(bc)) : false; };
  };
}
```

**Which "twice as far".** The sentence alone allows four points on the line through a and b: the two outside the pair, and the two a third of
the way between them. Between a = (0, 0) and b = (3, 3), the place (1, 1) is in line with both, and b is twice as far from it as a. The next
sentence settles it: "there are two antinodes, one on either side of them". Those are the outside points, which is what a − p = 2(b − p) says,
with the pair taken in both orders. The places between are left out. This reading is the trusted part, so a pin holds it (section 7). The
reference's `--between` mode counts the other reading too. On the example and on our input both readings give the same number: a place a
third of the way between needs both differences to be multiples of three, and no pair of one frequency in either has that. The input can't
tell the readings apart, so only the pin can.

The antinode itself is a `prop`. Its proof is the pair, with four facts:

```fable
prop Antinode(g : Grid)[p : Pos] {
  MkAntinode<p : Pos>(a : Pos, b : Pos, onMap : IsTrue(isSome(atPos<String>(g, p))), same : IsTrue(sameFrequency(atPos<String>(g, a), atPos<String>(g, b))),
    two : (e : Id<Pos>[a, b]) -> Absurd, far : IsTrue(twiceAsFar(p, a, b))) -> Antinode(g)[p]
}
```

- `onMap`: "within the bounds of the map". There is nothing about what is at p. "Antinodes can occur at locations that contain antennas".
- `two`: "two antennas". Without it, a = b = p would make every antenna its own antinode (a + a = 2a).
- `far`: the equation above.

The answer counts *places*, not pairs: "how many unique locations". A place made an antinode by several pairs counts once. This is
`HowMany<Pos>` (2025 Day 4, `lib/howmany.fab`), a count of exactly the places with the property:

```fable
data Answer(g : Grid) { MkAnswer(n : Int, erased ok : HowMany<Pos>(IsAntinode(g), n)) }
```

## 3. The algorithm: from the pairs

**The naive way** is the sentence: every place against every ordered pair. That is 2,500 places × 21,025 pairs of antennas, or 5 · 10⁷ tests
on our input, and 5 · 10¹⁰ on the input ten times over. It is fine for the reference's oracle and nowhere else.

**The quick way** turns it around. The equation a + p = 2b has exactly one solution p for each ordered pair, **p = 2b − a**. So walk the
pairs of each frequency and mark 2b − a when it is on the map. That is O(places + Σ k²) for k antennas of a frequency: 145 antennas in groups
of 3 or 4 give 414 ordered pairs. `hintOf` groups the antennas with a `HashMap` from frequency to antenna numbers, and marks into an
`Array` of rows. It is plain effectful code, and nothing trusts it:

```fable
          const pr = 2 * br - ar;
          const pc = 2 * bc - ac;
          if (pr >= 0 && pc >= 0) {
```

Each mark is `By(a, b)`, the pair that made it. The first pair found wins, and later pairs leave the mark alone. Out of range, `arrayGet`
answers `None`, so an antinode past the last row or column is simply not marked; the test of the sign keeps a negative one from reaching
`posOf`, which would read it as 0.

## 4. The certificate: two tests

The marks are laid over the map with Day 10's `labelGrid` (`lib/grid.fab`). The labelled grid gives the input's characters back whatever the
hint is (`labelAt`), so a bad hint can't change what the tests are about.

**Test 1, nothing made up.** At every cell with a mark `By(a, b)`, the pair makes that cell an antinode. `gridIx` hands the test the cell's
position. The test is the specification's three facts, with `posEq` for "different":

```fable
function pairMeets(g : Grid, p : Pos, a : Pos, b : Pos) -> Bool =
  sameFrequency(atPos<String>(g, a), atPos<String>(g, b)) ? (posEq(a, b) ? false : twiceAsFar(p, a, b)) : false
```

**Test 2, nothing missing.** For every pair of antennas of one frequency, the place 2b − a is marked, or off the map. The test computes that
place in `Nat`, where subtraction is truncated (`natSub`, so 2 − 5 = 0):

```fable
function mirror(a : Pos, b : Pos) -> Pos = switch a {
  MkPos(ar, ac) => switch b { MkPos(br, bc) => MkPos(natSub(dbl(br), ar), natSub(dbl(bc), ac)); };
}
function landed(lg : List<List<Cell>>, a : Pos, b : Pos, q : Pos) -> Bool = twiceAsFar(q, a, b) ? markedAt(atPos<Cell>(lg, q)) : true
```

`landed` first asks the specification's own question at `mirror(a, b)`. When 2b < a in some coordinate, the antinode would be at a negative
place, `natSub` gives 0 instead, and `twiceAsFar` fails there. Then nothing is asked. The guard costs nothing in the proof: the proof only
uses `landed` where `twiceAsFar` holds. Deleting the guard keeps the program *sound* (it still checks, section 8). It makes the program
incomplete: it would ask for a mark at the truncated place, and refuse the example.

The antennas are listed once, each with its character looked up once (`Ant`, `tag`), and `crossAll` (2025 Day 9, `lib/pairs.fab`) runs the
test on every pair of the list with itself, the pairs of different frequencies included:

```fable
function antsOf(g : Grid) -> List<Ant> = map(tag(g), where<String>(antenna, g))
```

**What the tests cost.** Test 1 is one look at each place, and at each marked place two look-ups and the equation. Test 2 is A² pairs for A
antennas: 21,025 on our input, of which 414 are of one frequency and do the arithmetic. That is more than the algorithm's Σ k², since the
test doesn't group by frequency. Grouping would need a proof that the groups miss no pair, and at 0.04 s for the whole program it isn't
worth it (section 9 has the larger inputs).

## 5. The proof

**The first half: a marked place is an antinode.** Test 1 at the place (`gridIxAt`) gives `pairMeets` at the mark's pair. Three small lemmas
take the ternary apart (`meetsSame`, `meetsApart`, `meetsFar`, each a split with `if`), and `apartOf` turns "`posEq` says no" into
"different places":

```fable
erased function apartOf(a : Pos, b : Pos, h : IsFalse(posEq(a, b))) -> (e : Id<Pos>[a, b]) -> Absurd =
  (e) => bothWays(posEq(a, b), transport((z : Pos) => IsTrue(posEq(a, z)), e)(posRefl(a)), h)
```

"The place is on the map" comes from the cell being there at all: `labelAt` says that under the marks is the input, so a cell at (r, c)
means a character at (r, c) (`markedIs`).

**The second half: an antinode is marked.** Take the specification's proof apart: a pair a, b with its four facts. Then:

1. Both a and b hold an antenna (`firstAntenna`, `secondAntenna`, read from `same`), so both are in `where(antenna, g)`. That is the new
   `whereIn`, and `elemMap` (2025 Day 7) puts them in `antsOf(g)` with their characters.
2. `crossAt` reads test 2 at that pair. `two` and `apartBy` say that `posEq(a, b)` is false, so the test went on to `landed`.
3. `far` says a + p = 2b, so `mirror(a, b)` *is* p (`mirrorIs`). In each coordinate that is (a + p) − a = p, `lib/natprops.fab`'s `subAdd`,
   after `natSound` turns the test into an equation:

```fable
erased function halfwayIs(x : Nat, y : Nat, m : Nat, h : IsTrue(natEq(natAdd(x, y), dbl(m)))) -> Id<Nat>[natSub(dbl(m), x), y] =
  trans(cong((z : Nat) => natSub(z, x), sym(natSound(natAdd(x, y), dbl(m), h))), subAdd(x, y))
```

4. `transport` along that equation turns `landed` at `mirror(a, b)` into `landed` at p. Its guard holds (`far` again, through `mp`), so p is
   marked, or off the map. `onMap` rules out the second, and p passes the walk's test (`passAtPlace`).

**`whereIn`, the piece that was missing.** `lib/grid.fab`'s `where(f, g)` lists the positions whose element passes f, row by row. Until
now, only its *use* in tests was needed, never that it misses nothing. The lemma is an induction over the rows and, within a row, over the
columns, stated with Day 9's `shift` so that the starting column moves by computation:

```fable
erased function whereIn<A>(f : (A) -> Bool, g : List<List<A>>, p : Pos) -> (h : IsTrue(holdsAt<A>(f, atPos<A>(g, p)))) -> Elem<Pos>[p, where<A>(f, g)] = switch p {
```

`holdsAt(f, o)` is "an element is there and passes". The step of a row needed a fact about the list it builds, `f(x) ? Cons(p, rest) : rest`.
A member of `rest` is a member of that, and p is one when f(x) holds. These are `hereIf` and `thereIf`, new in `lib/elem.fab`, each proven by
`if (s)`.

**The theorem.** 2025 Day 4's `countIs` makes the walk's count a `HowMany` of the places that pass its test. Both halves together say that
"passes" and "is an antinode" are the same places, so `sameHowMany` (2024 Day 4 part 2) moves the count over:

```fable
erased function counted(g : Grid, h : List<List<Mark>>, ok1 : IsTrue(gridIx<Cell>(marksOk(g), laid(g, h))),
    ok2 : IsTrue(crossAll<Ant, Ant>(pairsCovered(laid(g, h)), antsOf(g), antsOf(g)))) -> HowMany<Pos>(IsAntinode(g), marksCount(laid(g, h))) =
```

The day's proofs are about 120 lines. Each is a `switch` on positions or on the hint's constructors, a `transport` or a `trans`. None is
recursive except `whereIn`'s two inductions in `lib/`.

## 6. The program

`certify` builds the labelled map and the list of antennas once. The proofs speak of `laid(g, h)` and `antsOf(g)`, so these are passed on with
an erased `Refl` that says which values they are (2025 Day 8's "compute once, carry the equation"):

```fable
function certify(g : Grid, h : List<List<Mark>>) -> Outcome(g) = certifyOn(g, h, laid(g, h), Refl, antsOf(g), Refl)
```

Then two `whenTrue`s, one refusal message per test. In the JavaScript all that is left of the answer is `MkAnswer(n)`. `counted`, `whereIn`
and every lemma are gone, and `certifyOn` takes `(g, lg, ants)`: the hint `h` is only named in types there, and is erased with the two equations.

## 7. Pins

The proofs show that the program meets the specification as written. The pins show that the specification is the puzzle's. They count with
a brute force over the specification's own tests (`bruteCount`: every place against every ordered pair), which the program never runs:

- the puzzle's first picture (two `a`s, antinodes at (1, 3) and (7, 6)), and its third (a third `a` and the lone `A`: four antinodes, one of
  them on the `A`);
- a lone antenna makes none, and `a` with `A` makes none;
- **the "between" reading**: of (0, 0) and (3, 3) on a 7 × 7 map, (1, 1) and (2, 2) are not antinodes and (6, 6) is (`notBetween`, `onlyOutside`);
- the example's 14 (`exampleFourteen`).

**What the pins cost, and two things they taught.** With the full set, the check first took 65 s, against 10 s without pins. Timed one pin
at a time:

- `where(antenna, g)` inside the brute force was listed again at every place, since the checker doesn't share a computed value. On the
  10 × 10 picture that pin cost 10 s, and 2 s with the antennas written out. So the pins take the antennas as a literal list, and pin that
  list once against `where` (`twoAntennas`, `exampleAntennas`, nearly free).
- The example's pin cost 43 s while the brute force looked up both antennas first. It cost 6 s with the arithmetic first. `twiceAsFar` on
  literal positions rules out almost every pair without touching the map:

```fable
  Cons(b, rest) => (twiceAsFar(p, a, b) ? (posEq(a, b) ? false : sameFrequency(atPos<String>(g, a), atPos<String>(g, b))) : false) ? true : anyB(g, p, a, rest);
```

- A flat sum over the 100 places of a 10 × 10 map is over the checker's limit: `budget error: definitions force too deeply (force budget 103)`.
  A structural sum `x + f(rest)` nests one level per element, and the limit is about a hundred (the same count with an accumulator checks
  at a thousand). `countRows` adds up rows of 10 instead.

Now the whole file checks in about 18 s, 8 of them pins.

## 8. Try breaking it

Each variant is the real file with one change (in a scratch folder with a link to `lib/`):

| change | what happens |
|---|---|
| test 1 without `posEq(a, b) ? false : …` | `cannot unify IsTrue(pairMeets(g, MkPos(r, c), a, b)) with IsTrue(sameFrequency(…) ? posEq(a, b) ? false : twiceAsFar(MkPos(r, c), a, b) : false)`, at `pairIs` |
| test 1 without the frequency | the same message: the specification's `same` can't be built |
| test 2 checks nothing (`covered = true`) | `cannot unify IsTrue(covered(lg, sf, a, b)) with IsTrue(implies(sf, apartCovered(…)))`, at `coveredAt` |
| test 2 over pairs i < j only (`allPairs`) | `cannot unify IsTrue(allPairs<Ant>(pairsCovered(lg), ants)) with IsTrue(crossAll<Ant, Ant>(pairsCovered(lg), ants, ants))`: the proof needs the pair in the order the antinode has it |
| count every cell, not the marked ones | `cannot unify HowMany<Pos>(…, countPasses<Cell>(…)) with HowMany<Pos>(…, marksCount(laid(g, h)))` |
| the specification without `two` | the proof stops at `scope error: unbound variable: two`: test 2 skips a = b, and only `two` says the antinode's pair isn't one |
| the specification reads "between" too | `cannot unify IsTrue(twiceAsFar(MkPos(pr, pc), MkPos(ar, ac), MkPos(br, bc))) with IsTrue(both(…))`, at `mirrorIs`: the program's 2b − a finds only the outside point |
| test 2 without the guard in `landed` | checks (the proof adjusted by deleting one `mp`). The program then refuses the example and the input: `refused: an antinode of a pair of antennas is not marked` |
| the hint marks 2b − a + 1 | refused: `a mark's pair doesn't make an antinode there` |
| the hint takes only pairs i < j | refused: `an antinode of a pair of antennas is not marked` |

The last three are no type errors, and shouldn't be. The hint is untrusted, so a wrong hint is a refusal. The guard is about completeness, not
soundness.

## 9. Running it

```
fable run 2024/day08/part1.fab 2024/day08/example   # 14
fable run 2024/day08/part1.fab 2024/day08/input     # 259
scripts/run.sh 2024 8 1                              # both bundles, with timings
python3 2024/day08/reference/part1.py 2024/day08/input [--pairs|--between|--trace]
python3 2024/day08/reference/sweep.py                # 300 random maps against both bundles
```

Both bundles take 0.04 s on the input. Larger inputs:

| input | antennas | same-frequency pairs | answer | `js/part1.opt.js` |
|---|---|---|---|---|
| ours, 50 × 50 | 145 | 414 | 259 | 0.04 s |
| stacked ×3, 150 × 50 | 435 | 4,596 | 1199 | 0.12 s |
| stacked ×10, 500 × 50 | 1,450 | 54,450 | 4420 | 1.1–2.0 s, 250–630 MB |
| side by side ×10, 50 × 500 | 1,450 | 54,450 | 4250 | 0.95 s |

At ×10 the cost is test 2's unary arithmetic. A profile puts 36% in `dbl` and 10% in `twiceAsFar`: 2b in unary is b constructors built per
pair. The run is quadratic in the antennas of one frequency, as the algorithm is. Binary positions (`lib/bin.fab`) would cut the constant if
a part needed it.

The cases in [`cases/`](cases/) are an empty file, one antenna, a pair three apart (one antinode outside, none between), `a` with `A`, digits
and letters mixed, a pair whose antinodes are both off the map (`off-map`, `truncated`: 2b − a below zero), ragged rows, Windows line ends,
two pairs with one shared antinode (`same-place`), a full 12 × 12 map of two frequencies (every place an antinode), and a `#` and a `_`
(refused). [`results.md`](results.md) has them under `fable run` and both bundles, all alike. The sweep draws 300 maps, ragged or not,
sparse to full, and compares both bundles with the reference: 600 runs, no refusal, no difference.

## What is *not* proven

- **The specification**: `antenna`, `sameFrequency`, `twiceAsFar` and `Antinode`, with `lib/grid.fab`'s `atPos`. They are short, and pinned
  on the puzzle's pictures, its example and the "between" reading (section 7).
- **The reading**: `exactLines`, `charsOf`, and the file. `allowed` is a guard in plain code. Deleting it changes no proof, and the
  specification then reads `#` as one more frequency.
- **That the marks pass.** The certificate is sound, not complete. If `hintOf` were wrong, the program would refuse a map it should answer.
  The cases and the sweep saw no such refusal.
- **The compiler** and node.

# Part 2

**Puzzle.** Now an antinode is any place *exactly in line* with two antennas of one frequency, at any distance. The antennas themselves
count, unless an antenna is the only one of its frequency. The puzzle's T example has **9**, the first example **34**. On our input the
reference ([`reference/part2.py`](reference/part2.py)) answers **927**, both the literal way (every place against every pair, by the cross
product) and by walking the lines.

**Plan.** The map, the frequencies, the hint grid, the walk that counts the marks and half of the proof are part 1's, imported from
[`part1.fab`](part1.fab). What changes is the relation between a place and a pair, and with it the second test. In part 1 a pair had one
antinode, and test 2 asked for one mark per pair. A line has as many places as the map is high, and the proof must find each of them.

Today's ideas:

- **Collinear without subtraction.** The cross product (a − p) × (b − p) = 0, multiplied out, is the shoelace sum of the triangle p, a, b
  one way round against the other way round. All of it is in `Nat`.
- **A line seen one row at a time.** Down row r, the line meets at most one column c, and it is the solution of X(r) = Y(r) + d·c. X and Y
  are two linear functions of r, carried in binary from row to row by one addition each. The program finds c by `Int` division, as a hint.
  The uniqueness of quotient and remainder (`quotUnique`, `remZero`, 2024 Day 7) turns the hint's test into "c is that column, or there is
  none". Test 2 then costs a few binary operations per pair and per row, and never needs the gcd that the algorithm uses.

## 10. The specification

The sentence is "p is exactly in line with a and b". Three points are collinear when the cross product of a − p and b − p is zero:
(ar − pr)(bc − pc) = (ac − pc)(br − pr). With natural numbers there is no a − p. Multiply both sides out, and move every negative term to
the other side. The terms pr·pc cancel, and what is left is twice the triangle's area, counted one way round against the other way round:

```fable
function lineAt(pr : Nat, pc : Nat, ar : Nat, ac : Nat, br : Nat, bc : Nat) -> Bool =
  natEq(natAdd(natAdd(natMul(pr, ac), natMul(ar, bc)), natMul(br, pc)), natAdd(natAdd(natMul(ar, pc), natMul(pr, bc)), natMul(br, ac)))
```

`Antinode` is part 1's with `line : IsTrue(inLine(p, a, b))` in place of `far`. Nothing in it says "in whole steps of b − a". On (0, 0) and
(2, 2) the place (1, 1) is in line, and it counts (pinned, section 16). That is the puzzle's reading: "exactly in line … regardless of
distance". It is also where the obvious algorithm goes wrong (next section). Our input has no such pair: none of its 207 pairs has
differences with a common factor (`reference/part2.py --trace`).

## 11. The algorithm: walking the lines

**The naive way** is the sentence again: every place against every pair. That is 2,500 × 207 cross products on the input, fine for the
reference, and quadratic in the map.

**The quick way** walks each line. From a pair a, b the places of the line on the grid are a + t·(b − a)/g for every integer t, where g is
the gcd of the two differences. Without the division by g, the walk would step over the places in between: on (0, 0) and (2, 4) it would
miss (1, 2). `hintOf` walks back from a to the edge of the box (all rows × the widest row), then forward across it, and marks every place it
meets with `By(a, b)`:

```fable
        const steps = gcd(absI(br - ar), absI(bc - ac));
        while (inBox(pr - sr, pc - sc, height, wide)) { pr = pr - sr; pc = pc - sc; }
        while (inBox(pr, pc, height, wide)) { markAt(rows, pr, pc, m)!; pr = pr + sr; pc = pc + sc; }
```

The box, and not "until the first place off the map", is for ragged maps. A line can leave a short row and come back in a longer one below
it (`cases/reentry`). `markAt` changes nothing off the map (`arraySet` out of range answers `false`). The walk is O(Σ k² · (rows + widest row)) for k
antennas of a frequency. Each pair overwrites the marks it passes, so the last pair through a place names it. Any pair whose line it is on
will do.

## 12. The certificate

**Test 1, nothing made up**, is part 1's with `inLine` for `twiceAsFar`. Six products in unary would cost the run their size (2,500 at
50 × 50), so the test computes the shoelace in binary, `lineBin`, over `natBin` of the coordinates. Section 13 proves it means `lineAt`.

**Test 2, nothing missing**, can't ask the specification's question at every place for every pair: that is the naive algorithm again. Name
the antennas so that ar ≤ br, with d = br − ar. Put p = (r, c) into the shoelace and solve for c. The terms with c are br·c on one side and
ar·c on the other, so what is left is

  X(r) = Y(r) + d·c,  with  X(r) = r·bc + br·ac  and  Y(r) = r·ac + ar·bc.

So down each row there is at most one column on the line (when d > 0), and every row of a horizontal line (d = 0) is all or nothing. X and Y
grow by bc and by ac from one row to the next. The walk carries both in binary, plus their difference as an untrusted `Int` for the hint:

```fable
  Cons(row, rest) => t(row, x, y, di) ? rowsAll(t, rest, add(bcB, x), add(acB, y), acB, bcB, di + dd, dd) : false;
```

A row passes:

- **d = 0**: if X = Y, every cell of the row is marked; else none of it is on the line (`zeroRow`);
- **d > 0**: X < Y (the column would be negative), or X ≥ Y + W·d where W is the widest row (the column would be past every row), or
  else the hint's quotient q and remainder s, from `Int` division, with X = Y + q·d + s and s < d. Then column q must be marked if s = 0:

```fable
function hinted(row : List<Cell>, x : Bin, y : Bin, dB : Bin, q : Nat, s : Bin) -> Bool =
  sumIs(x, add(y, mul(natBin(q), dB)), s) ? (binLt(s, dB) ? lands(row, q, binEq(s, BZ)) : false) : false
```

`sumIs` (2026 Day 12, `lib/bin.fab`) tests the sum without building it. If the hint is wrong, the test refuses. It can't make the proof
believe a wrong column. The ordered pairs come from `crossAll` as in part 1, and each walks with its lower antenna first:

```fable
  MkPos(ar, ac) => switch b { MkPos(br, bc) => natLeq(ar, br) ? walkFrom(lg, wB, ar, ac, br, bc) : walkFrom(lg, wB, br, bc, ar, ac); };
```

Each unordered pair is walked twice. Testing only one order would need `sameFrequency` to be symmetric, and that is `eq` on `String`, which
the release can't prove symmetric.

**What it costs.** One walk per ordered pair of one frequency, one row test per row: 414 × 50 on the input, with three or four binary
additions and comparisons each, and in the rows the line crosses a quotient read into unary (`intToNat`, at most W) and back (`natBin`).
That is the algorithm's order: its walk visits rows / step places per pair.

## 13. The proof

**The algebra.** `lineRow` turns "(r, c) is in line" and br = ar + d into X(r) = Y(r) + d·c. It is the paper calculation above, done once
over opaque numbers. `lineCore` takes Y + m = u + X with m = u + k, and gives X = Y + k with `plusSwap` and `plusCancelL`. `mulSplit` gives
br·c = ar·c + d·c (`plusMul`, transported along `ed`):

```fable
erased function lineRow(r : Nat, c : Nat, ar : Nat, ac : Nat, br : Nat, bc : Nat, d : Nat, ed : Id<Nat>[br, natAdd(ar, d)],
    l : IsTrue(lineAt(r, c, ar, ac, br, bc))) -> Id<Nat>[lineX(r, ac, br, bc), natAdd(lineY(r, ac, ar, bc), natMul(d, c))] =
```

The left side of the shoelace at p = (r, c) *is* Y(r) + br·c, by computation. The right side is ar·c + X(r) after one `plusAssoc`. So the
specification was written with its terms in the order the proof wants, and each still reads as the shoelace. `lineSym` swaps a and b. Each
side of the one is the other side of the other turned round, `rot` (u + v) + w = (v + w) + u, twice. That is what lets the walk
start from the lower antenna whatever the order of the pair.

**Test 1.** `lineBinSound` reads the binary shoelace in `Nat` (`binSound`, `addSound`, `mulSound` through `sum3`), and `lineNat` takes
the six `natBin`s off one at a time with `transport` along `natBinSound`. The rest is part 1's `markedIs`, with the new `MkAntinode`.

**Test 2 at one row** is three cases, each closed by the equation from `lineRow`:

- X < Y, but X = Y + d·c ≥ Y (`leqPlusFst`, `leqLtAbsurd`);
- X ≥ Y + W·d, but c < length(row) ≤ W gives (c + 1)·d ≤ W·d, more than d·c (`nthLt`, new in `lib/list.fab`; `mulMonoL`; `beyond`);
- the hint: Y + d·c = Y + q·d + s, so c·d = q·d + s (`divides`), and with s < d the uniqueness of division says c = q and s = 0
  (`hintedBy`). The test looked at column q = c.

**Test 2 down the rows** is one induction, `rowsAllOk`, for any row test `t`. The invariant is X and Y in binary (two equations, carried
by `stepNat`), and that every row left is at most W long (`natLeq(widest(rows), w)`, from `maxL`/`maxR`; `widest` is new in
`lib/grid.fab`). What a row test must do is a type, so the induction is written once for both:

```fable
function RowLemma(t : (List<Cell>, Bin, Bin, Int) -> Bool, ar : Nat, ac : Nat, br : Nat, bc : Nat, w : Nat) -> Prop =
```

`zeroLemma` and `succLemma` prove it for `zeroRow` and for the hinted test. The row index moves by `shift`, as in Day 9's sweeps: row j of
the rows after r is row `shift(j, r)`, and `shift(S(j), r)` is `shift(j, S(r))` by computation.

**The second half** is part 1's, with `lineMarked` in place of `mirrorIs`. It splits on `natLeq(ar, br)` (the `Bool` passed as a variable
with its `Refl`, so that `if` refines the test), applies `walkFromOk` (d = br − ar, br = ar + d by `subBack`), and reads the row of p.
The theorem `counted` is part 1's statement for the new `Antinode`.

None of these lemmas is recursive except `rowsAllOk`. `fable check 2024/day08/part2.fab` takes 27 s: 22 s without part 2's pins, and
of these about 18 s are part 1, which the import checks again, pins included (2025 Day 7 part 2 measured the same).

## 14. The program

`certify` computes the labelled map, the list of antennas and W in binary once, and hands each on with an erased `Refl`, as part 1 does:

```fable
function certifyLaid(g : Grid, erased h : List<List<Mark>>, lg : List<List<Cell>>, erased el : Id<List<List<Cell>>>[laid(g, h), lg]) -> Outcome(g) =
  certifyOn(g, h, lg, el, antsOf(g), Refl, natBin(widest<Cell>(lg)), Refl)
```

In the JavaScript the answer is `MkAnswer(n)` again, and `rowsAll` is a `while (true)` loop. The proofs, `RowLemma` and the equations are
gone.

## 15. Timing

| input | antennas | same-frequency pairs (ordered) | answer | `js/part2.opt.js` |
|---|---|---|---|---|
| ours, 50 × 50 | 145 | 414 | 927 | 0.08 s |
| stacked ×3, 150 × 50 | 435 | 4,596 | 7197 | 1.2 s |
| stacked ×10, 500 × 50 | 1,450 | 54,450 | 24572 | 49 s, 350 MB |
| side by side ×10, 50 × 500 | 1,450 | 54,450 | 24825 | 12 s, 350 MB |

Test 2 is O(pairs × rows), and stacking multiplies both: ×10 is 100 times the pairs and 10 times the rows. Side by side has the same pairs
and a tenth of the rows, and takes a quarter of the time. The first version took 81 s on the stacked ×10 input. It read the remainder into unary (`intToNat`, up to d, which is up to 500 there), compared it with `natLeq`, and computed X − Y with
`binInt` at every row. A profile on the ×3 input put 27% of the time in `hintedAt` and 10% in `binInt`. Two changes together, the
remainder read into binary (`binOfFuel`) and compared with `binLt` and `binEq`, and X − Y carried along the walk as an `Int`, gave 49 s;
on ×3 the profile is then 22% `add`, 18% `hintedAt`, 13% `rowsAll`, 12% `natBin` of the quotient, and `binInt` is gone. What remains is the
binary arithmetic of each row. A test that jumps from one place of the line to the next, as the algorithm does, would need a proof that the gcd step misses no place (Bézout). We kept the rows.

## 16. Pins

The brute force is part 1's with `inLine`. Here the frequency test comes first: the shoelace is six products in unary, which cost the checker
more than two look-ups of the map. The pins:

- the T example's 9 (`tNine`), and that the three Ts are antinodes themselves (`tOnAntennas`);
- (0, 0) and (2, 2) on a 3 × 3 map: three places, (1, 1) among them (`diagonalThree`, `middleToo`). A specification in whole steps of b − a
  would give two;
- a lone antenna makes none (`aloneNone`).

The first example's 34 is not pinned. Its brute force over 144 places and 49 ordered pairs, with the products in unary, added 83 s to `fable
check` with the frequency test first and 117 s with the arithmetic first, and every `fable run` would pay for it. `results.md` checks it by
running.

## 17. Try breaking it

| change | what happens |
|---|---|
| the shoelace with `pr·bc` for `pr·ac` | `cannot unify IsTrue(lineAt(r, c, ar, ac, br, bc)) with IsTrue(natEq(natAdd(lineY(r, ac, ar, bc), natMul(br, c)), …))`, at `lineRow`: the algebra no longer holds |
| test 1 without `inLineBin` | `cannot unify IsTrue(pairMeets(g, MkPos(r, c), a, b)) with IsTrue(sameFrequency(…) ? posEq(a, b) ? false : inLineBin(MkPos(r, c), a, b) : false)`, at `pairIs` |
| a horizontal line's rows pass unseen (`zeroRow` = `true`) | `cannot unify IsTrue(zeroRow(row, x, y, di)) with IsTrue(binEq(x, y) ? allOk<Cell>(markedAt, row) : true)`, at `zeroLemma` |
| the hinted rows pass unseen | `cannot unify IsTrue(succTest(dB, wd, dI)(row, x, y, di)) with IsTrue(binLt(x, y) ? true : binLeq(add(y, wd), x) ? true : hintedAt(…))`, at `succLemma` |
| "past every row" as X ≥ Y, not X ≥ Y + W·d | the same message, at `succLemma` |
| the hint's remainder not compared with d | `cannot unify IsTrue(hinted(row, x, y, dB, q, s)) with IsTrue(both(sumIs(…), binLt(s, dB) ? lands(…) : false))`, at `hintedOk` |
| a nonzero remainder lands too (`lands` = `true`) | `cannot unify IsTrue(lands(row, q, true)) with IsTrue(markedAt(nth<Cell>(row, q)))`, at `hintedBy` |
| the walk skips the first row | `cannot unify IsTrue(rowsAll(t, Cons<List<Cell>>(row0, rest), …)) with IsTrue(both(t(row0, x, y, di), rowsAll(…)))`, at `rowsAllOk` |
| X steps by ac, Y by bc | the same message, at the same place |
| pairs with the upper antenna first not walked | `cannot unify IsTrue(lineCovered(…)) with IsTrue(natLeq(ar, br) ? walkFrom(…) : walkFrom(…))`, at `lineMarked` |

The type errors land where the proof needs what was taken away: a weaker test passes rows the proof must rule out. Three bugs in the hint
are refused at run time, each by the case made for it, while the input lets two of them through:

| hint bug | refused on | the input |
|---|---|---|
| no division by the gcd (`steps = 1`) | `cases/common-factor` | 927: no pair has a common factor |
| no walk back from a | the example, the input | refused |
| stop at the first place off the map, not at the box | `cases/reentry` | 927: no line comes back into a longer row |

## 18. Running it

```
fable run 2024/day08/part2.fab 2024/day08/example   # 34
fable run 2024/day08/part2.fab 2024/day08/input     # 927
scripts/run.sh 2024 8 2
python3 2024/day08/reference/part2.py 2024/day08/input [--walk|--steps|--trace]
python3 2024/day08/reference/sweep.py                # both parts, 300 random maps
```

Part 2's cases are a pair with a common factor (`common-factor`), a horizontal and a vertical line, a pair given with the lower antenna
second (`upward`), and a line that leaves a short row and comes back (`reentry`). Part 1's cases run under part 2 too. The sweep now gives every map to both parts: 300 maps, 1,200 runs of the
bundles, no refusal and no difference. 215 of the maps have a pair with a common factor, and 68 a line that comes back into a longer row.

## What is *not* proven (part 2)

- **The specification**: `lineAt`, `inLine` and `Antinode`, with part 1's reading of the map and of a frequency. They are pinned on the T
  example, the diagonal and a lone antenna (section 16).
- **The reading**, as in part 1.
- **That the marks pass.** The certificate is sound, not complete: a hint walk that misses a place is a refusal (section 17), and the cases
  and the sweep saw none from the real one.
- **The compiler** and node.
