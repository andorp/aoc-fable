# `lib/`: the library the release is missing

The days are checked with the released fable 0.48.0. Its standard library lacks pieces that the
FableScript development library has: the `IsTrue` lemmas in `fable:prop`, `fable:natprops`, the
`Nat`-counted list functions, a sort a type may call. It also lacks the pieces our own proofs kept
needing (`nth` over `Nat`, the list and arithmetic lemmas). Days 7–9 each wrote their own copies.
This folder holds one copy of each, checked with the release, and the days import from it:

```js
// in dayXX/partN.fab
import { both, andL, andR, idIsTrue } from "../lib/prop.fab"
import { nth, takeNat, dropNat, nthDrop } from "../lib/list.fab"
```

**No compiler flag needed.** The compiler has no library path (no `--lib`, no `fable.json`
import map: HANDBOOK §13, "Bare package specifiers and the `fable.json` import map are not
implemented"). A relative import is enough. It resolves against the importing file, works the
same in `fable check`/`run`/`build`/`build --opt`, and gives one module however it is reached, so
`day08/part1.fab` and `day08/part2.fab` importing `../lib/list.fab` share one `nth`. A name that
both `lib/list.fab` and `fable:list` define (`sortBy`, `mergeBy`) is two functions in the bundle,
kept apart by the module's path.

## What is here

| module | contents | from |
|---|---|---|
| [`prop.fab`](prop.fab) | `both`, `either`, `implies`, `not`; `andL`, `andR`, `andI`, `orFalse`, `orElim`, `andFalseBy`, `bothWays`, `contraT`, `byCases`, `isTrueId`, `idIsTrue`; `Certified`, `certify` | development `fable:prop`, **adapted**: stated over `both`/`either` instead of `&&`/`\|\|`, and `MkCertified(p, x, ok)` with its data parameter written out. `orL`, `orR`, `mp` and the four `Bool` functions written here (Days 7–9) |
| [`id.fab`](id.fab) | `transport` (into `Prop`), `transportT` (into `Type`) | written here (Days 7–9) |
| [`nat.fab`](nat.fab) | `natEq`, `minN`, `predN` | `natEq` is the development `fable:nat`'s name and meaning, written structurally; `minN`, `predN` from Day 8 |
| [`natprops.fab`](natprops.fab) | N1–N4: order (`natLtIrr`, `natLtTrans`, `natLeqTrans`, `natLeqAntisym`, `ltOfLeNe`, …), decisions (`natEqId`, `natTrichotomy`), the derived `eq`/`cmp` (`eqNatSound`, `cmpNatTrans`, …), `natSound`. N5: `predEq`, `plusZero`, `plusSucc`, `plusSwap`, `plusAssoc`, `plusCancel`, `mulSucc`, `subAdd` | N1–N4 development `fable:natprops`, **as is** (except `natSound`, proved by its own induction); N5 from Days 7–8 |
| [`list.fab`](list.fab) | `nth`, `headOf`, `tailOf`, `takeNat`, `dropNat`; `nthAppL`, `nthAppR`, `revOntoAt`, `nthRevOnto`, `nthTake`, `nthDrop`; `lenAppend`, `lenRevOnto`, `lenTake`, `lenDrop`; `dropNth`, `dropStep`; `reverseOntoTwice`, `appendNil`, `reverseReverse`; `sort`, `sortBy`, `mergeBy` | `takeNat`, `dropNat`, the reversal lemmas and the structural bottom-up merge sort from the development `fable:list`, **as is**; the rest from Days 8 and 9 |
| [`vec.fab`](vec.fab) | `fromListExact` (+ `fromListExactToList`), `last`, `init`, `snoc`, `insertBy`, `pushOut`, `take`, `drop` | development `fable:vec`, **as is** |
| [`boolprops.fab`](boolprops.fab) | 40 laws of `Bool` over `&&`/`\|\|`/`!`/`?:`: negation, commutativity, associativity, units, distributivity, absorption, De Morgan, the conditional, the derived `eq`/`cmp` (`eqBoolSound`, `cmpBoolTrans`, …) | development `fable:boolprops` sections B1–B6, **as is** |
| [`numberprops.fab`](numberprops.fab) | refutations of the laws `Number` breaks (`addNotAssoc`, `eqNotRefl`, `subSelfNotZero`, …) | development `fable:numberprops`, **as is** |
| [`int.fab`](int.fab) | `parseInt` (`Option`, refuses `"5x7"`, `""`, `"+5"`), `min`, `max`, `emod`, `ediv` | development `fable:int`'s additions, **as is** |

Every lemma is an `erased function`, so none of them reaches the JavaScript.

**Two forms of `transport`.** The release has no cumulativity. A family into `Prop` (`IsTrue(…)`)
is refused where one into `Type` is expected (`cannot unify Prop with Type`), and the other way
round. Days 7 and 9 rewrite `IsTrue` facts (`transport`); Day 8 rewrites an `Id` (`transportT`).

**`andL(a, b, h)`, not `andL(a, b)(h)`.** Days 7–9 first wrote these lemmas curried, in the
"goal lambda" form. That was a workaround for `&&`, which the release doesn't reduce with an
unknown operand. Over `both`, `if (x)` refines the hypothesis `p : IsTrue(both(x, y))` as well,
so the development library's argument form checks, and the goal-lambda lemmas call it as they
called the curried one.

## What could not be copied

- **`fable:intprops`, `fable:intdiv`, `fable:int53props`**, and `fable:stringprops`, which imports
  them. The order and arithmetic laws of `Int` rest on facts about the host's integers that the
  development compiler supplies as built-in lemmas. The release has none of them, and it has no
  way to declare an axiom, so these laws can't be stated as theorems here. Days 7–8 compare
  numbers in structural types instead (`Bits`, `Bin`); Day 7 part 2 puts the one `Int` law it
  needs in the answer's type as a hypothesis.
- **`fable:boolprops` section B7** (the laws of `anyMonoid`/`allMonoid`, and `LawfulMonoid`):
  the release's monoids combine with `||`/`&&`, which don't reduce with an unknown operand
  (`anyAssoc` is refused at `true || y`).
- **`fable:lawful`** (lawful `Eq`/`Ord`/`Functor`/… traits): its trait heads use syntax the
  release can't parse (``parse error: a trait head declares bare subject parameters … (a
  superclass premise is not supported yet)``). The same holds for the development prelude's
  `ToString` trait.
- The other development modules (`fin`, `dec`, `bytes`, `boilerplate`) differ from the release
  only in comments.

Days 4–6 were written against the development build and still need it (they import
`fable:intprops`); they don't use this folder.

## What it costs

- **Check time.** Checking a day checks every module it imports. That adds about half a second
  to a second: Day 9, 3.3 s → 3.9 s; Day 8 part 2, 8.1 s → 9.0 s.
- **The plain bundle.** `fable build` (without `--opt`) emits every function of an imported
  module, used or not: Day 9's `js/part1.js` grew from 3,760 to 4,182 lines. `--opt` drops what is
  unused (1,237 → 1,238 lines), and run times are unchanged.

## Using it

- Import from `"../lib/<module>.fab"`. A module here imports its own dependencies by `"./x.fab"`.
- `scripts/run.sh` rebuilds a bundle when any `.fab` of the day or of `lib/` is newer than it;
  `scripts/build-js.py` always rebuilds.
- Add to it only what checks with the release and is used by a day. Say in the module's header
  where each part comes from.
- Keep a README's code snippets in step: `scripts/check-snippets.py` checks every ` ```fable `
  line of a README against the day's `.fab` files, this folder, and the installed standard library.
