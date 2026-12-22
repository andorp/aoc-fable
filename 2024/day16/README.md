# 2024 Day 16: Reindeer Maze. A table of distances, and a theorem that it holds the lowest

**Puzzle.** A reindeer starts on `S` facing east and has to reach `E`. A step forward costs 1 point, a quarter turn either way costs 1000. What is the lowest score it can
get? The first example gives **7036**, the second one ([`cases/example2`](cases/example2)) **11048**.

Our input is a 141 × 141 map with 10,130 open tiles. The Python reference ([`reference/part1.py`](reference/part1.py)) gives **74392**.

**Plan.**

1. Say which scores a reindeer *can* have at a tile, facing some way. This is a relation, and nothing runs it.
2. "The lowest" is a score that some way to `E` has and that no way to `E` is below.
3. Search with Dijkstra's algorithm, and don't trust it. It leaves a table with the lowest score for every tile and facing.
4. Test the table in one walk over the maze, and prove that a table that passes holds exactly the lowest scores.

Today's ideas:

- **Shortest paths with costs** as a specification: a least set (2025 Day 7's `Reach`) that also adds up what was paid.
- **Two local conditions on a table of distances**, one for "none is lower" and one for "some way has it". The second needs every cost to be more than zero.
- **"There is no way" is an answer too**, with its own proof.

Hitchhiker sections: §5 (refinement by `switch`), §9 (`prop`, `Id`), §23 (erasure), §24 (what a type may name). Written for the released fable 0.48.1.

## 1. The maze

```fable
data Tile { Wall | Floor | StartTile | EndTile }
```

The rows are read by printing them back ([2026 Day 11](../../2026/day11/README.md)): `guess` turns any unknown character into floor, floor prints as `.`, and the line is
refused because it isn't what the input says. The puzzle speaks of *the* start tile and *the* end tile, so there has to be one of each. That test sits in the type:

```fable
data Maze(text : List<String>) { MkMaze(read : Read<List<Tile>>(render, text), erased one : IsTrue(oneEach(read.items))) }
```

A place off the map is `None`, and `isOpen(None)` is `false`, so a map without a wall around it needs no code.

## 2. What a reindeer can do

What it can do next depends on where it is *and* on the way it faces, so a state is both:

```fable
data Stand { At(p : Pos, d : Dir) }
```

This is the standard step for puzzles in which turning costs something: a graph of tiles is not enough, since the cheapest way to a tile may arrive facing the wrong way. The
graph of (tile, facing) has four times as many nodes, about 40,000 here.

The rules are one constructor each, and the last index is the cost:

```fable
prop Move(g : List<List<Tile>>, turn : Bin)[from : Stand, to : Stand, cost : Nat] {
    Forward<p : Pos, d : Dir, q : Pos>(next : Id<Option<Pos>>[nbP(p, d), Some(q)], open : IsTrue(isOpen(atPos<Tile>(g, q))))
      -> Move(g, turn)[At(p, d), At(q, d), S(Z)]
  | Clockwise<p : Pos, d : Dir>() -> Move(g, turn)[At(p, d), At(p, turnRight(d)), toNat(turn)]
  | Counter<p : Pos, d : Dir>() -> Move(g, turn)[At(p, d), At(p, turnLeft(d)), toNat(turn)]
}
```

`turn` is a parameter. The proofs never need to know that it is 1000, and the examples at compile time can use a small number.

A sequence of moves adds up its costs. That part has nothing to do with reindeer, so it is in a new module, [`lib/shortest.fab`](../../lib/shortest.fab):

```fable
prop Costs<A>(start : (A) -> Prop, step : (A, A, Nat) -> Prop)[x : A, n : Nat] {
    Free<x : A>(s : start(x)) -> Costs<A>(start, step)[x, Z]
  | Pay<y : A, x : A, n : Nat, k : Nat>(from : Costs<A>(start, step)[y, n], st : step(y, x, k)) -> Costs<A>(start, step)[x, natAdd(k, n)]
}
```

Read `Costs(…)[x, n]` as "x can be reached at a cost of n". A state usually has many costs, since a reindeer may turn round and round. The relation is never run, so that is no problem.

The race is over on the end tile, facing any way:

```fable
prop Finish(g : List<List<Tile>>, turn : Bin, n : Nat) {
  MkFinish(p : Pos, d : Dir, end : IsTrue(endAt(atPos<Tile>(g, p))), way : Costs<Stand>(Starts(g), Moves(g, turn))[At(p, d), n])
}
```

## 3. The answer

```fable
data Answer(text : List<String>) {
    Lowest(maze : Maze(text), n : Bin, erased ok : Least(Finishes(rowsOf(text, maze), thousand), toNat(n)))
  | NoWay(maze : Maze(text), erased none : (n : Nat, f : Finish(rowsOf(text, maze), thousand, n)) -> Absurd)
}
```

`Least` is from [2025 Day 10](../../2025/day10/README.md): n has the property, and every m that has it is at least n. Only one number can be the least (`oneLeast`), so `printed` proves that the
text on the screen is the lowest score, whichever proof we found.

The scores are binary (`Bin`, `lib/bin.fab`), and their meaning is a `Nat`. 74392 as a unary number would be slow to compare, and there are 40,000 of them. The 1000 is binary as well,
lowest bit first, with a compile-time check that we wrote it correctly:

```fable
const thousandIs : Id<Int>[binInt(thousand), 1000] = Refl;
```

## 4. The algorithm: Dijkstra

**The naive way.** Following every way through the maze is hopeless, since their number grows exponentially with the junctions. A breadth-first search counts steps, and here a step
costs 1 and a turn 1000, so the first arrival isn't the cheapest.

**The idea.** Always go on from the open state with the lowest score. All costs are positive, so nothing found later can improve it: it is final. A binary heap gives the
lowest one in O(log s), so the search is O(s log s) for s states.

In FableScript this is plain effectful code: an `Array` with the best score per state and a `Heap` from `fable:heap`:

```fable
  const heap = heapNewBy<Entry>((a : Entry, b : Entry) => a.score - b.score)!;
```

The heap can't lower the key of an entry. When a state's score drops we push it again, and skip the old entry when it comes out:

```fable
        if (arrayGetOr(score, e.s, -1)! === e.score) {
```

Pitfalls:

- The state number is `4 * (r * w + c) + facing`. The column has to be tested before moving left or right, or the last tile of a row would be next to the first of the next one.
- The end can be reached facing any of four ways. In both examples the best arrival faces up. A search that only looks at that one prints the right answers there, and is refused on our input.
- `natToInt(lengthNat(row))` is a plain recursion. It overflowed node's stack on a row of 20,000 tiles, so the width is counted in a loop.

## 5. The certificate

The search returns a hint per tile, four scores (`None` where a reindeer can't get):

```fable
const Scores : Type = Four<Option<Bin>>;
```

They are laid over the maze, as on [Day 6](../day06/README.md), and every tile is tested with its four neighbours. For a score t at a tile, facing d:

**No move leads to more than t plus its cost.**

```fable
function onward(turn : Bin, x : Option<L>, d : Dir, t : Bin, a : Option<L>) -> Bool =
  both(isOpen(tileAt(a)) ? atMost(scoreAt(a, d), inc(t)) : true,
    both(atMost(scoreAt(x, turnRight(d)), add(turn, t)), atMost(scoreAt(x, turnLeft(d)), add(turn, t))))
```

`atMost` also fails if there is no score at all, so the table can't forget a state. With a 0 at the start, an induction over `Costs` shows that every cost of a state
is at least the table's score. In the library this is `costsIn`, with `underBy` for a step.

**Every score has a reason.** It is the start's 0, or it is exactly a neighbouring score plus the cost of the move from there:

```fable
function paidFrom(o : Option<Bin>, k : Bin, t : Bin) -> Bool = switch o { None => false; Some(c) => sumIs(t, k, c); }
```

Following the reasons back gives a way through the maze with that score (`costReal`). Do we ever arrive at the start? Each reason has a lower score than what it explains, because
every cost is more than zero, so the reasons can't go in a circle. On 2025 Day 7 the marks needed a rank for this. Here the scores are the rank. The proof is an
induction on a bound of the score:

```fable
prop Paid<A>(step : (A, A, Nat) -> Prop, D : (A) -> Option<Bin>, x : A, b : Bin) {
  MkPaid(y : A, c : Bin, k : Nat, from : Id<Option<Bin>>[D(y), Some(c)], st : step(y, x, k), sum : Id<Nat>[toNat(b), natAdd(k, toNat(c))], pos : IsTrue(natLt(Z, k)))
}
```

Two more tests connect the table to the answer. No score on the end tile is below the answer (`notBelow`), and one of them equals it (`endsWith`). If the search found no way, then
`best` is `None`, and `notBelow` fails for any score on the end tile. The same theorem then says that a way through can't exist:

```fable
erased function noneIs(g : List<List<Tile>>, h : List<List<Scores>>, turn : Bin, ok : OK(g, h, turn, None<Bin>), n : Nat, f : Finish(g, turn, n)) -> Absurd =
  finishUnder(g, h, turn, None<Bin>, ok, n, f)
```

So "no way" is not the search's word. It is proven, for every sequence of moves.

**What is new in the library.** `lib/shortest.fab` has the specification and both theorems for any states and moves. [`lib/laid.fab`](../../lib/laid.fab) has what Days 6, 10 and 12 each wrote for themselves: a
hint grid laid over a grid, and what a passed walk says at a position (`fitsHere`) and across a side (`sideHere`).

**Cost.** The test looks at each state once and does a few additions and comparisons in binary: O(s · bits). It has no queue and no order, which is why checking is simpler than solving.

| maze | time in node | memory |
|---|---|---|
| our input, 141 × 141 | 0.34 s | 164 MB |
| an empty room, 141 × 141 | 0.6 s | 260 MB |
| a serpentine, 401 × 401 | 2.2 s | 960 MB |
| an empty room, 423 × 423 | 4.2 s | 1.4 GB |

Stacking the input three times would only give three start tiles and a refusal, so the larger mazes are generated. Every score is a list of bits in memory; we think that is where the space goes, but we haven't profiled it.

## 6. Compile-time examples

The proof connects the program to the specification. It can't tell whether the specification is the puzzle. For that there are two small mazes, with 5 for a turn, whose tables are written out
in the file. The theorem is applied to them:

```fable
erased function westLowest() -> Least(Finishes(west, five), intToNat(11)) =
  lowestIs(west, westTable, five, trivial, B1(B1(B0(B1(BZ)))), trivial, At(MkPos(Z, Z), Left), trivial)
```

`west` is `ES`: the end is behind the reindeer, so it costs two turns and a step, 11. Starting west it would be 1, and with the two costs exchanged 7. The second maze has a wall between `S` and `E`
and a way around it, 19.

## Running it

```
fable run 2024/day16/part1.fab 2024/day16/example            # 7036
fable run 2024/day16/part1.fab 2024/day16/cases/example2     # 11048
fable run 2024/day16/part1.fab 2024/day16/input
scripts/run.sh 2024 16 1
python3 2024/day16/reference/sweep.py                        # random mazes, against the Python reference
```

The reference doesn't use Dijkstra's algorithm but repeats improvements until none is left, so the two share no order of search. In a sweep of 1,000 mazes (`sweep.py 1000 3`), 685 had a score, 212 no way, and 103
were refused by both for a missing or second `S` or `E`. No run differed, and no maze with an answer was refused. All cases are in [`results.md`](results.md).

## Try breaking it

Weaken a test, and the step of the proof that needs it fails. The first error is usually only a place where a lemma writes the test out, so change that as well:

- **Don't test the step forward** (`true` for the first line of `onward`): `lowForward` says
  `cannot unify IsTrue(true) (that is, Truth, …) with IsTrue(isOpen(tileAt(beside(g, h, p, d))) ? atMost(…) : true)`.
- **Don't ask for a 0 at the start**: `startUnder`, `cannot unify IsTrue(true) … with IsTrue(begins(x, d) ? isZero(t) : true)`.
- **Accept a step from behind into a wall** (without `isOpen` in `reason`): `whyStep`, which has to build a `Forward`.
- **Don't test that the winning state is on the end tile**: `finishAt`.
- **Print one more** (`Lowest(maze, inc(b), …)`): `cannot unify Least(Finishes(rowsOf(text, maze), thousand), toNat(b)) with Least(Finishes(rowsOf(text, maze), thousand), toNat(inc(b)))`.

Break the search, and it still compiles, but the program refuses. A turn for 900, a state that keeps its first score, or a start facing north all give
`refused: the table of scores doesn't fit the maze`.

Break the specification and the test *together*, and only the compile-time examples notice. With section 7 of the file deleted, these check and print certified wrong numbers:

| mistake | example | example 2 | what refuses it |
|---|---|---|---|
| start facing north | 6036 | 10048 | `westLowest` |
| walls are open | 1024 | 1028 | `detourLowest` |
| a turn costs 100 (and `thousandIs` deleted) | 736 | 1148 | `thousandIs` |

## What is *not* proven

- **The specification**: section 2 of [`part1.fab`](part1.fab), the 1000, `Costs` and `Least` in the library, and what they use (`nbP`, `turnRight`, `turnLeft`, `isOpen`). The examples are evidence for them.
- **That a place off the map can't be entered.** This is our choice for maps the puzzle doesn't have ([`cases/open-edge`](cases/open-edge)).
- **The grammar**, `render`. A blank line inside the file is an empty row.
- **That the program always answers.** If the search were wrong, it would refuse. That the search is right is only tested, and so is that it ends.
- **The compiler**, and `showInt`.
