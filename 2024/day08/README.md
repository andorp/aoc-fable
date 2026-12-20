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

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure). Checked with the released fable 0.48.0.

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
