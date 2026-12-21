const $hostListDir = (d) => { try { return '+' + globalThis.process.getBuiltinModule('node:fs').readdirSync(d).join('\0'); } catch (e) { if (e && e.code === 'ENOENT') return ''; throw e; } };
const $hostPathKind = (p) => { try { const $s = globalThis.process.getBuiltinModule('node:fs').statSync(p); return $s.isFile() ? 1n : $s.isDirectory() ? 2n : 3n; } catch (e) { if (e && e.code === 'ENOENT') return 0n; throw e; } };
const $hostMakeDir = (d) => typeof globalThis.process.getBuiltinModule('node:fs').mkdirSync(d, { recursive: true }) === 'string';
const $u8is = (() => { const $a = globalThis.Reflect.apply, $g = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), globalThis.Symbol.toStringTag).get; return (v) => $a($g, v, []) === 'Uint8Array'; })();
const $ffiBad = (f, w, r, d) => { throw new Error('foreign function `' + f + '`: ' + w + ' (it is ' + (d !== undefined ? d : r === undefined ? 'undefined' : r === null ? 'null' : typeof r === 'function' ? 'a function' : typeof r === 'object' ? 'an object' : 'the ' + typeof r + ' ' + String(r)) + ')'); };
const $ffiGlobal = (n) => { const $v = globalThis[n]; return typeof $v === 'function' ? $v : $ffiBad(n, 'it must name a function of the JavaScript global scope', $v); };
const $ffiNode = (m, n) => { const $v = globalThis.process.getBuiltinModule(m)[n]; return typeof $v === 'function' ? $v : $ffiBad(n, 'it must name a function exported by ' + m, $v); };
const $ffiOutInt = (f, w, x) => x >= -9007199254740991n && x <= 9007199254740991n ? Number(x) : $ffiBad(f, w + ' must fit a JavaScript number exactly, within +/-(2^53 - 1)', x, String(x));
const $ffiInInt = (f, r) => typeof r === 'bigint' ? r : Number.isInteger(r) ? BigInt(r) : $ffiBad(f, 'its result must be an Int, an integral JavaScript number', r);
const $ffiInStr = (f, r) => typeof r === 'string' ? r : $ffiBad(f, 'its result must be a String', r);
const $ffiInBool = (f, r) => typeof r === 'boolean' ? r : $ffiBad(f, 'its result must be a Bool', r);
const $ffiInBytes = (f, r) => $u8is(r) ? r : $ffiBad(f, 'its result must be Bytes, a Uint8Array', r);
const $irr = () => $irr;

const $v$IO$0 = { tag: "IO" };
const Option = () => "Option";
const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Nat = "Nat";
const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const Pair = () => "Pair";
const MkPair = (fst, snd) => ({ tag: "MkPair", fst, snd });

const Id = (x, y) => "Id";
const Refl = { tag: "Refl" };

const List = () => "List";
const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const fable$nlist$m$Run = () => "fable:list.Run";
const fable$nlist$m$MkRun = (height, run) => ({ tag: "fable:list.MkRun", height, run });

const PathKind = "PathKind";
const Missing = { tag: "Missing" };
const File = { tag: "File" };
const fable$nfs$m$Dir = { tag: "fable:fs.Dir" };
const Other = { tag: "Other" };

const Absurd = "Absurd";

const Truth = "Truth";

const fable$nprop$m$Certified = (p) => "fable:prop.Certified";
const fable$nprop$m$MkCertified = (value) => ({ tag: "fable:prop.MkCertified", value });

const Fin = (n) => "Fin";
const FZ = { tag: "FZ" };
const FS = (pred) => ({ tag: "FS", pred });

const Vec = (n) => "Vec";
const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$Certified = (p) => ":.:..:.:..lib.prop.Certified";
const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$MkCertified = (value) => ({ tag: ":.:..:.:..lib.prop.MkCertified", value });

const Or = (A, B) => "Or";

const And = (A, B) => "And";

const Decided = (b) => "Decided";
const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const NatTri = (a, b) => "NatTri";
const NatTriLt = { tag: "NatTriLt" };
const NatTriEq = { tag: "NatTriEq" };
const NatTriGt = { tag: "NatTriGt" };

const LtOr = (j, m) => "LtOr";
const $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$Below = (h) => ({ tag: ":.:..:.:..lib.natprops.Below", h });
const AtEnd = { tag: "AtEnd" };

const LtCase = (j, m) => "LtCase";
const IsBelow = (h) => ({ tag: "IsBelow", h });
const IsEnd = (e) => ({ tag: "IsEnd", e });

const Done = { tag: "Done" };

const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$Run = () => ":.:..:.:..lib.list.Run";
const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun = (height, run) => ({ tag: ":.:..:.:..lib.list.MkRun", height, run });

const Bin = "Bin";
const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Elem = (x, xs) => "Elem";

const Distinct = (xs) => "Distinct";

const From = (f, xs, y) => "From";

const Counted = (xs, n) => "Counted";

const Suffix = (xs, t) => "Suffix";

const Listed = (xs) => "Listed";
const MkListed = (i) => ({ tag: "MkListed", i });

const Sub = (ys, xs) => "Sub";

const PickedOne = (xs) => "PickedOne";
const MkPickedOne = (b) => ({ tag: "MkPickedOne", b });

const Picked = (xs) => "Picked";
const MkPicked = (a, b) => ({ tag: "MkPicked", a, b });

const HowMany = (P, n) => "HowMany";
const MkHowMany = (xs, once, only, every, size) => ({ tag: "MkHowMany", xs, once, only, every, size });

const Without = (x, ys) => "Without";

const Preimage = (P, f, y) => "Preimage";

const Verdict = (P, x) => "Verdict";
const Holds = { tag: "Holds" };
const Lacks = { tag: "Lacks" };
const Open = (why) => ({ tag: "Open", why });

const CountOf = (P) => "CountOf";
const Counts = (n) => ({ tag: "Counts", n });
const Unsettled = (why) => ({ tag: "Unsettled", why });

const $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir = ":.:..:.:..lib.grid.Dir";
const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const Pos = "Pos";
const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const Labelled = () => "Labelled";
const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const Four = () => "Four";
const MkFour = (up, right, down, left) => ({ tag: "MkFour", up, right, down, left });

const Shape = "Shape";
const Bar = { tag: "Bar" };
const Dash = { tag: "Dash" };
const F = { tag: "F" };
const Seven = { tag: "Seven" };
const L = { tag: "L" };
const J = { tag: "J" };

const Tile = "Tile";
const Wall = { tag: "Wall" };
const Trace = (s) => ({ tag: "Trace", s });
const Damaged = { tag: "Damaged" };

const Board = "Board";
const MkBoard = (n, rows) => ({ tag: "MkBoard", n, rows });

const Side = (b, r, c, d, v) => "Side";

const Known = (b, r, c, d) => "Known";
const MkKnown = (v) => ({ tag: "MkKnown", v });

const Cell = (b, r, c) => "Cell";
const MkCell = (tile, up, right, down, left) => ({ tag: "MkCell", tile, up, right, down, left });

const Line = (b, r, c) => "Line";
const LEnd = { tag: "LEnd" };
const LCell = (cell, rest) => ({ tag: "LCell", cell, rest });

const Grid = (b, r) => "Grid";
const GEnd = { tag: "GEnd" };
const GRow = (line, rest) => ({ tag: "GRow", line, rest });

const Nb = (b, r, c, d) => "Nb";
const NOff = { tag: "NOff" };
const NCell = (cell) => ({ tag: "NCell", cell });

const Above = (b, r, c) => "Above";
const ATop = { tag: "ATop" };
const ARow = (line) => ({ tag: "ARow", line });

const part1$m$Below = (b, r, c) => "part1.Below";
const BRow = (line) => ({ tag: "BRow", line });
const BNone = { tag: "BNone" };

const Swept = (b, r, c) => "Swept";
const MkSwept = (line, changed) => ({ tag: "MkSwept", line, changed });

const SweptG = (b, r) => "SweptG";
const MkSweptG = (grid, changed) => ({ tag: "MkSweptG", grid, changed });

const View = "View";
const MkView = (tile, up, right, down, left) => ({ tag: "MkView", tile, up, right, down, left });

const part1$m$Answer = (b) => "part1.Answer";
const part1$m$MkAnswer = (vs) => ({ tag: "part1.MkAnswer", vs });

const Fixes = (ts) => "Fixes";
const FEnd = { tag: "FEnd" };
const FTile = (ch, rest) => ({ tag: "FTile", ch, rest });

const Repair = (g) => "Repair";
const REnd = { tag: "REnd" };
const RRow = (row, rest) => ({ tag: "RRow", row, rest });

const Reach = (g, r0, c0, r, c) => "Reach";

const part2$m$Answer = (b) => "part2.Answer";
const part2$m$MkAnswer = (fx) => ({ tag: "part2.MkAnswer", fx });

const Mark = "Mark";
const Start = { tag: "Start" };
const Back = (d, k) => ({ tag: "Back", d, k });
const Unmarked = { tag: "Unmarked" };

const Spot = "Spot";
const MkSpot = (tile, mark) => ({ tag: "MkSpot", tile, mark });

const Solver = "Solver";
const MkSolver = (n, tiles, sides, other, size, work, live, state) => ({ tag: "MkSolver", n, tiles, sides, other, size, work, live, state });

const Eq = (A) => "{ eq : (A, A) -> Bool }";

const Ord = (A) => "{ cmp : (A, A) -> Int }";

const Show = (A) => "{ show : (A) -> String }";

const Append = (L) => "{ append : (L, L) -> L }";

const ToString = (A) => "{ toString : (A) -> String }";

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

const String$whas$wOrd = { cmp: strCmp };

const String$whas$wShow = { show: (s) => s };

const String$whas$wAppend = { append: ($x0, $x1) => $x0 + $x1 };

const Int$whas$wEq = { eq: (x, y) => x === y };

const Int$whas$wOrd = { cmp: (x, y) => x - y };

const Int$whas$wShow = { show: (x) => showInt(x) };

const Bool$whas$wEq = { eq: (x, y) => x ? y : !y };

const Bool$whas$wOrd = { cmp: (x, y) => x ? y ? 0n : 1n : y ? 0n - 1n : 0n };

const Bool$whas$wShow = { show: (b) => b ? "true" : "false" };

const String$whas$wToString = { toString: (s) => s };

const Int$whas$wToString = { toString: (x) => showInt(x) };

const Bool$whas$wToString = { toString: (b) => b ? "true" : "false" };

function showInt(n) {
  return n < 0n ? "-" + showIntGo(0n - n, 0n - n) : showIntGo(n, n);
}

function showIntGo(n, fuel) {
  return n < 10n || fuel <= 0n ? digit(n) : showIntGo(idiv(n, 10n), fuel - 1n) + digit(((($a, $b) => $b === 0n ? 0n : $a % $b))(n, 10n));
}

function idiv(n, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a / $b))(n - ((($a, $b) => $b === 0n ? 0n : $a % $b))(n, d), d);
}

function digit(d) {
  return "0123456789".slice(Number(d), Number(d + 1n));
}

function strCmp(a, b) {
  return a === b ? 0n : a <= b ? 0n - 1n : 1n;
}

function Option$x$u$x$whas$wEq($d$Eq$A) {
  return { eq: ($a, $b) => Option$x$u$x$whas$wEq$m$eq($d$Eq$A, $a, $b) };
}

function Option$x$u$x$whas$wEq$m$eq($d$Eq$A, $a, $b) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "None": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
} }
      default: { let $a0 = $sw.value; {
  const $sw = $b;
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let $b0 = $sw.value; return $d$Eq$A.eq($a0, $b0); }
  }
} }
    }
  }
}

function Option$x$u$x$whas$wShow($d$Show$A) {
  return { show: ($a) => Option$x$u$x$whas$wShow$m$show($d$Show$A, $a) };
}

function Option$x$u$x$whas$wShow$m$show($d$Show$A, $a) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "None": { return "None"; }
      default: { let $a0 = $sw.value; return "Some(" + ($d$Show$A.show($a0) + ")"); }
    }
  }
}

function Option$x$u$x$whas$wOrd($d$Ord$A) {
  return { cmp: ($a, $b) => Option$x$u$x$whas$wOrd$m$cmp($d$Ord$A, $a, $b) };
}

function Option$x$u$x$whas$wOrd$m$cmp($d$Ord$A, $a, $b) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "None": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return 0n - 1n;
  }
} }
      default: { let $a0 = $sw.value; {
  const $sw = $b;
  switch ($sw.tag) {
    case "None": { return 1n; }
    default: { let $b0 = $sw.value; return $d$Ord$A.cmp($a0, $b0); }
  }
} }
    }
  }
}

function isSome(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: return true;
    }
  }
}

function isNone(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: return false;
    }
  }
}

function withDefault(d, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return d; }
      default: return $sw.value;
    }
  }
}

function optionMap(f, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let a = $sw.value; return Some(f(a)); }
    }
  }
}

function optionThen(o, f) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let a = $sw.value; return f(a); }
    }
  }
}

function optionOr(o, alt) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return alt; }
      default: return o;
    }
  }
}

function optionCase(none, some, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return none; }
      default: { let a = $sw.value; return some(a); }
    }
  }
}

function Nat$whas$wEq$m$eq($p0, $p1) {
  while (true) {
    let $a = $p0;
    let $b = $p1;
    let $v = $a;
    switch ($v.tag) {
      case "Z": { let $v1 = $b; switch ($v1.tag) {
  case "Z": { return true; }
  default: return false;
} }
      default: { let $a0 = $v.pred; let $v1 = $b; switch ($v1.tag) {
  case "Z": { return false; }
  default: { let $b0 = $v1.pred; $p0 = $a0; $p1 = $b0; continue; }
} }
    }
  }
}

const Nat$whas$wEq = { eq: Nat$whas$wEq$m$eq };

function Nat$whas$wShow$m$show($a) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "Z": { return "Z"; }
      default: { let $a0 = $sw.pred; return "S(" + (Nat$whas$wShow$m$show($a0) + ")"); }
    }
  }
}

const Nat$whas$wShow = { show: Nat$whas$wShow$m$show };

function Nat$whas$wOrd$m$cmp($p0, $p1) {
  while (true) {
    let $a = $p0;
    let $b = $p1;
    let $v = $a;
    switch ($v.tag) {
      case "Z": { let $v1 = $b; switch ($v1.tag) {
  case "Z": { return 0n; }
  default: return 0n - 1n;
} }
      default: { let $a0 = $v.pred; let $v1 = $b; switch ($v1.tag) {
  case "Z": { return 1n; }
  default: { let $b0 = $v1.pred; $p0 = $a0; $p1 = $b0; continue; }
} }
    }
  }
}

const Nat$whas$wOrd = { cmp: Nat$whas$wOrd$m$cmp };

function natAdd($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = b; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = b; continue; }
    }
  }
}

function natMul($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $ap = b; while (true) {
  if ($ap.tag !== "S") {
    break;
  } else {
}
  let $an = S(undefined);
  if ($t === undefined) {
    $h = $an;
  } else {
    $t.pred = $an;
  }
  $t = $an;
  $ap = $ap.pred;
} $p0 = p; $p1 = b; continue; }
    }
  }
}

function natSub($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = b;
    switch ($v.tag) {
      case "Z": { return a; }
      default: { let q = $v.pred; let $v1 = a; switch ($v1.tag) {
  case "Z": { return Z; }
  default: { let p = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function natLeq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { return true; }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return false; }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function natLt(a, b) {
  return natLeq(S(a), b);
}

function fable$nnat$m$natEq(a, b) {
  return Nat$whas$wEq.eq(a, b);
}

function natMax($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = b; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { let $b = a; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let q = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function natMin($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let q = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function natPred(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: return $sw.pred;
    }
  }
}

function natDbl(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: { let p = $sw.pred; return S(S(natDbl(p))); }
    }
  }
}

function natIsZero(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return true; }
      default: return false;
    }
  }
}

function natToInt(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return 0n; }
      default: { let p = $sw.pred; return 1n + natToInt(p); }
    }
  }
}

const Nat$whas$wToString = { toString: (n) => showInt(natToInt(n)) };

function intToNat($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    if (n <= 0n) {
      let $b = Z;
      if ($t === undefined) {
        return $b;
      } else {
        $t.pred = $b;
        return $h;
      }
    } else {
      let $n = S(undefined);
      if ($t === undefined) {
        $h = $n;
      } else {
        $t.pred = $n;
      }
      $t = $n;
      $p0 = n - 1n;
      continue;
    }
  }
}

function Pair$x$u$c$w$u$x$whas$wEq($d$Eq$A, $d$Eq$B) {
  return { eq: ($a, $b) => Pair$x$u$c$w$u$x$whas$wEq$m$eq($d$Eq$A, $d$Eq$B, $a, $b) };
}

function Pair$x$u$c$w$u$x$whas$wEq$m$eq($d$Eq$A, $d$Eq$B, $a, $b) {
  {
    const $sw = $a;
    let $a0 = $sw.fst;
    let $a1 = $sw.snd;
    {
      const $sw = $b;
      let $b0 = $sw.fst;
      let $b1 = $sw.snd;
      return $d$Eq$A.eq($a0, $b0) && $d$Eq$B.eq($a1, $b1);
    }
  }
}

function Pair$x$u$c$w$u$x$whas$wShow($d$Show$A, $d$Show$B) {
  return { show: ($a) => Pair$x$u$c$w$u$x$whas$wShow$m$show($d$Show$A, $d$Show$B, $a) };
}

function Pair$x$u$c$w$u$x$whas$wShow$m$show($d$Show$A, $d$Show$B, $a) {
  {
    const $sw = $a;
    let $a0 = $sw.fst;
    let $a1 = $sw.snd;
    return "MkPair(" + ($d$Show$A.show($a0) + (", " + ($d$Show$B.show($a1) + ")")));
  }
}

function Pair$x$u$c$w$u$x$whas$wOrd($d$Ord$A, $d$Ord$B) {
  return { cmp: ($a, $b) => Pair$x$u$c$w$u$x$whas$wOrd$m$cmp($d$Ord$A, $d$Ord$B, $a, $b) };
}

function Pair$x$u$c$w$u$x$whas$wOrd$m$cmp($d$Ord$A, $d$Ord$B, $a, $b) {
  {
    const $sw = $a;
    let $a0 = $sw.fst;
    let $a1 = $sw.snd;
    {
      const $sw = $b;
      let $b0 = $sw.fst;
      let $b1 = $sw.snd;
      return ((($c) => $c !== 0n ? $c : $d$Ord$B.cmp($a1, $b1)))($d$Ord$A.cmp($a0, $b0));
    }
  }
}

function fst(p) {
  {
    const $sw = p;
    return $sw.fst;
  }
}

function snd(p) {
  {
    const $sw = p;
    return $sw.snd;
  }
}

function swap(p) {
  {
    const $sw = p;
    let a = $sw.fst;
    let b = $sw.snd;
    return MkPair(b, a);
  }
}

function uncurry(f, p) {
  {
    const $sw = p;
    let a = $sw.fst;
    let b = $sw.snd;
    return f(a, b);
  }
}

function curry(f, a, b) {
  return f(MkPair(a, b));
}

function mapFst(f, p) {
  {
    const $sw = p;
    let a = $sw.fst;
    let b = $sw.snd;
    return MkPair(f(a), b);
  }
}

function mapSnd(f, p) {
  {
    const $sw = p;
    let a = $sw.fst;
    let b = $sw.snd;
    return MkPair(a, f(b));
  }
}

function List$x$u$x$whas$wEq($d$Eq$A) {
  return { eq: ($a, $b) => List$x$u$x$whas$wEq$m$eq($d$Eq$A, $a, $b) };
}

function List$x$u$x$whas$wEq$m$eq($p0, $p1, $p2) {
  while (true) {
    let $d$Eq$A = $p0;
    let $a = $p1;
    let $b = $p2;
    let $v = $a;
    switch ($v.tag) {
      case "Nil": { let $v1 = $b; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let $a0 = $v.head; let $a1 = $v.tail; let $v1 = $b; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let $b0 = $v1.head; let $b1 = $v1.tail; if ($d$Eq$A.eq($a0, $b0)) {
  $p0 = $d$Eq$A;
  $p1 = $a1;
  $p2 = $b1;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function List$x$u$x$whas$wShow($d$Show$A) {
  return { show: ($a) => List$x$u$x$whas$wShow$m$show($d$Show$A, $a) };
}

function List$x$u$x$whas$wShow$m$show($d$Show$A, $a) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "Nil": { return "Nil"; }
      default: { let $a0 = $sw.head; let $a1 = $sw.tail; return "Cons(" + ($d$Show$A.show($a0) + (", " + (List$x$u$x$whas$wShow$m$show($d$Show$A, $a1) + ")"))); }
    }
  }
}

function List$x$u$x$whas$wOrd($d$Ord$A) {
  return { cmp: ($a, $b) => List$x$u$x$whas$wOrd$m$cmp($d$Ord$A, $a, $b) };
}

function List$x$u$x$whas$wOrd$m$cmp($d$Ord$A, $a, $b) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "Nil": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "Nil": { return 0n; }
    default: return 0n - 1n;
  }
} }
      default: { let $a0 = $sw.head; let $a1 = $sw.tail; {
  const $sw = $b;
  switch ($sw.tag) {
    case "Nil": { return 1n; }
    default: { let $b0 = $sw.head; let $b1 = $sw.tail; return ((($c) => $c !== 0n ? $c : List$x$u$x$whas$wOrd$m$cmp($d$Ord$A, $a1, $b1)))($d$Ord$A.cmp($a0, $b0)); }
  }
} }
    }
  }
}

function List$x$u$x$whas$wAppend() {
  return { append: appendList };
}

function appendList($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = ys; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; $p1 = ys; continue; }
    }
  }
}

function fable$nlist$m$singleton(x) {
  return Cons(x, Nil);
}

function fable$nlist$m$replicate($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let x = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Cons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = x; continue; }
    }
  }
}

function range(lo, hi) {
  return rangeFrom(lo, intToNat(hi - lo));
}

function rangeFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let lo = $p0;
    let count = $p1;
    let $v = count;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Cons(lo, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = lo + 1n; $p1 = k; continue; }
    }
  }
}

function iterateN($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let f = $p1;
    let x = $p2;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Cons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = f; $p2 = f(x); continue; }
    }
  }
}

function fable$nlist$m$isEmpty(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: return false;
    }
  }
}

function fable$nlist$m$length(xs) {
  return lengthAcc(xs, 0n);
}

function lengthAcc($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let t = $v.tail; $p0 = t; $p1 = acc + 1n; continue; }
    }
  }
}

function lengthNat($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let t = $v.tail; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function fable$nlist$m$head(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; return Some(h); }
    }
  }
}

function fable$nlist$m$tail(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let t = $sw.tail; return Some(t); }
    }
  }
}

function fable$nlist$m$last($p0) {
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "Nil": { return Some(h); }
  default: { $p0 = t; continue; }
} }
    }
  }
}

function fable$nlist$m$nth($p0, $p1) {
  while (true) {
    let i = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let h = $v.head; let t = $v.tail; if (i <= 0n) {
  return Some(h);
} else {
  $p0 = i - 1n;
  $p1 = t;
  continue;
} }
    }
  }
}

function nthNat($p0, $p1) {
  while (true) {
    let i = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let h = $v.head; let t = $v.tail; let $v1 = i; switch ($v1.tag) {
  case "Z": { return Some(h); }
  default: { let k = $v1.pred; $p0 = k; $p1 = t; continue; }
} }
    }
  }
}

function fable$nlist$m$map($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = Cons(f(h), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = t; continue; }
    }
  }
}

function mapIndexed(f, xs) {
  return mapIndexedFrom(0n, f, xs);
}

function mapIndexedFrom($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let i = $p0;
    let f = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = Cons(f(i, h), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = i + 1n; $p1 = f; $p2 = t; continue; }
    }
  }
}

function filter($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  let $n = Cons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = p;
  $p1 = t;
  continue;
} else {
  $p0 = p;
  $p1 = t;
  continue;
} }
    }
  }
}

function reject(p, xs) {
  return filter((x) => !p(x), xs);
}

function filterMap($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $v1 = f(h); switch ($v1.tag) {
  case "None": { $p0 = f; $p1 = t; continue; }
  default: { let b = $v1.value; let $n = Cons(b, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = t; continue; }
} }
    }
  }
}

function catOptions(xs) {
  return filterMap((o) => o, xs);
}

function reverse(xs) {
  return reverseOnto(xs, Nil);
}

function reverseOnto($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let h = $v.head; let t = $v.tail; $p0 = t; $p1 = Cons(h, acc); continue; }
    }
  }
}

function concat($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xss = $p0;
    let $v = xss;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $ap = h; while (true) {
  if ($ap.tag !== "Cons") {
    break;
  } else {
}
  let $an = Cons($ap.head, undefined);
  if ($t === undefined) {
    $h = $an;
  } else {
    $t.tail = $an;
  }
  $t = $an;
  $ap = $ap.tail;
} $p0 = t; continue; }
    }
  }
}

function concatMap(f, xs) {
  return concat(fable$nlist$m$map(f, xs));
}

function intersperse(sep, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: { let h = $sw.head; let t = $sw.tail; return Cons(h, prependEach(sep, t)); }
    }
  }
}

function prependEach(sep, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: { let h = $sw.head; let t = $sw.tail; return Cons(sep, Cons(h, prependEach(sep, t))); }
    }
  }
}

function fable$nlist$m$foldr(f, z, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return z; }
      default: { let h = $sw.head; let t = $sw.tail; return f(h, fable$nlist$m$foldr(f, z, t)); }
    }
  }
}

function fable$nlist$m$foldl($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let z = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return z; }
      default: { let h = $v.head; let t = $v.tail; $p0 = f; $p1 = f(z, h); $p2 = t; continue; }
    }
  }
}

function foldAppend($d$Append$A, z, xs) {
  return fable$nlist$m$foldl((acc, x) => $d$Append$A.append(acc, x), z, xs);
}

function sum(xs) {
  return fable$nlist$m$foldl((a, b) => a + b, 0n, xs);
}

function product(xs) {
  return fable$nlist$m$foldl((a, b) => a * b, 1n, xs);
}

function fable$nlist$m$any($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  return true;
} else {
  $p0 = p;
  $p1 = t;
  continue;
} }
    }
  }
}

function fable$nlist$m$all($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  $p0 = p;
  $p1 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function count(p, xs) {
  return fable$nlist$m$length(filter(p, xs));
}

function find($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  return Some(h);
} else {
  $p0 = p;
  $p1 = t;
  continue;
} }
    }
  }
}

function findIndex(p, xs) {
  return findIndexFrom(0n, p, xs);
}

function findIndexFrom($p0, $p1, $p2) {
  while (true) {
    let i = $p0;
    let p = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  return Some(i);
} else {
  $p0 = i + 1n;
  $p1 = p;
  $p2 = t;
  continue;
} }
    }
  }
}

function fable$nlist$m$take($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let xs = $p1;
    if (n <= 0n) {
      let $b = Nil;
      if ($t === undefined) {
        return $b;
      } else {
        $t.tail = $b;
        return $h;
      }
    } else {
      let $v = xs;
      switch ($v.tag) {
        case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
        default: { let h = $v.head; let t = $v.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = n - 1n; $p1 = t; continue; }
      }
    }
  }
}

function fable$nlist$m$drop($p0, $p1) {
  while (true) {
    let n = $p0;
    let xs = $p1;
    if (n <= 0n) {
      return xs;
    } else {
      let $v = xs;
      switch ($v.tag) {
        case "Nil": { return Nil; }
        default: { let t = $v.tail; $p0 = n - 1n; $p1 = t; continue; }
      }
    }
  }
}

function fable$nlist$m$takeNat($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let h = $v1.head; let t = $v1.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = t; continue; }
} }
    }
  }
}

function fable$nlist$m$dropNat($p0, $p1) {
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return xs; }
      default: { let k = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return Nil; }
  default: { let t = $v1.tail; $p0 = k; $p1 = t; continue; }
} }
    }
  }
}

function takeWhile($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  let $n = Cons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = p;
  $p1 = t;
  continue;
} else {
  let $b = Nil;
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} }
    }
  }
}

function dropWhile($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  $p0 = p;
  $p1 = t;
  continue;
} else {
  return xs;
} }
    }
  }
}

function span(p, xs) {
  return MkPair(takeWhile(p, xs), dropWhile(p, xs));
}

function partition(p, xs) {
  return MkPair(filter(p, xs), reject(p, xs));
}

function fable$nlist$m$zip(xs, ys) {
  return fable$nlist$m$zipWith((a, b) => MkPair(a, b), xs, ys);
}

function fable$nlist$m$zipWith($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let as = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let b = $v1.head; let bs = $v1.tail; let $n = Cons(f(a, b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = as; $p2 = bs; continue; }
} }
    }
  }
}

function unzip(ps) {
  return MkPair(fable$nlist$m$map(fst, ps), fable$nlist$m$map(snd, ps));
}

function elem($d$Eq$A, x, xs) {
  return fable$nlist$m$any((y) => $d$Eq$A.eq(x, y), xs);
}

function distinct($p0, $p1) {
  while (true) {
    let $d$Eq$A = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let t = $v.tail; if (!elem($d$Eq$A, x, t)) {
  $p0 = $d$Eq$A;
  $p1 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function strictlyAscending($p0) {
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let y = $v1.head; if (x < y) {
  $p0 = t;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function numberedBy($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let i = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let t = $v.tail; if (f(x) === i) {
  $p0 = f;
  $p1 = t;
  $p2 = i + 1n;
  continue;
} else {
  return false;
} }
    }
  }
}

function remove($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let $d$Eq$A = $p0;
    let x = $p1;
    let ys = $p2;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let y = $v.head; let u = $v.tail; if ($d$Eq$A.eq(x, y)) {
  let $b = u;
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $n = Cons(y, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = $d$Eq$A;
  $p1 = x;
  $p2 = u;
  continue;
} }
    }
  }
}

function nub($d$Eq$A, xs) {
  return nubSeen($d$Eq$A, xs, Nil);
}

function nubSeen($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let $d$Eq$A = $p0;
    let xs = $p1;
    let seen = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; if (elem($d$Eq$A, h, seen)) {
  $p0 = $d$Eq$A;
  $p1 = t;
  $p2 = seen;
  continue;
} else {
  let $n = Cons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = $d$Eq$A;
  $p1 = t;
  $p2 = Cons(h, seen);
  continue;
} }
    }
  }
}

function fable$nlist$m$without($d$Eq$A, xs, ys) {
  return filter((x) => !elem($d$Eq$A, x, ys), xs);
}

function overlaps($d$Eq$A, xs, ys) {
  return fable$nlist$m$any((x) => elem($d$Eq$A, x, ys), xs);
}

function lookup($p0, $p1, $p2) {
  while (true) {
    let $d$Eq$K = $p0;
    let k = $p1;
    let kvs = $p2;
    let $v = kvs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let p = $v.head; let rest = $v.tail; if ($d$Eq$K.eq(k, fst(p))) {
  return Some(snd(p));
} else {
  $p0 = $d$Eq$K;
  $p1 = k;
  $p2 = rest;
  continue;
} }
    }
  }
}

function fable$nlist$m$sort($d$Ord$A, xs) {
  return fable$nlist$m$sortBy((a, b) => $d$Ord$A.cmp(a, b), xs);
}

function fable$nlist$m$sortBy(c, xs) {
  return fable$nlist$m$mergeRuns(c, fable$nlist$m$pushRuns(c, xs, Nil), Nil);
}

function fable$nlist$m$pushRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let xs = $p1;
    let stack = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return stack; }
      default: { let h = $v.head; let t = $v.tail; $p0 = c; $p1 = t; $p2 = fable$nlist$m$carryRun(c, fable$nlist$m$MkRun(0n, Cons(h, Nil)), stack); continue; }
    }
  }
}

function fable$nlist$m$mergeRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let stack = $p1;
    let acc = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = c; $p1 = rest; $p2 = fable$nlist$m$mergeBy(c, r.run, acc); continue; }
    }
  }
}

function fable$nlist$m$carryRun($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let r = $p1;
    let stack = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return Cons(r, Nil); }
      default: { let top = $v.head; let rest = $v.tail; if (top.height === r.height) {
  $p0 = c;
  $p1 = fable$nlist$m$MkRun(r.height + 1n, fable$nlist$m$mergeBy(c, top.run, r.run));
  $p2 = rest;
  continue;
} else {
  return Cons(r, stack);
} }
    }
  }
}

function alternate($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "Nil": { let $b = Cons(h, Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let t2 = $v1.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t2; continue; }
} }
    }
  }
}

function fable$nlist$m$mergeBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let c = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = ys; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let as = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $b = xs; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let b = $v1.head; let bs = $v1.tail; if (c(a, b) <= 0n) {
  let $n = Cons(a, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = c;
  $p1 = as;
  $p2 = ys;
  continue;
} else {
  let $n = Cons(b, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = c;
  $p1 = xs;
  $p2 = bs;
  continue;
} }
} }
    }
  }
}

function maximum($d$Ord$A, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; let t = $sw.tail; return Some(fable$nlist$m$foldl((m, x) => $d$Ord$A.cmp(x, m) > 0n ? x : m, h, t)); }
    }
  }
}

function minimum($d$Ord$A, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; let t = $sw.tail; return Some(fable$nlist$m$foldl((m, x) => $d$Ord$A.cmp(x, m) < 0n ? x : m, h, t)); }
    }
  }
}

function isSorted($p0, $p1) {
  while (true) {
    let $d$Ord$A = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let h2 = $v1.head; if ($d$Ord$A.cmp(h, h2) <= 0n) {
  $p0 = $d$Ord$A;
  $p1 = t;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function joinWith(sep, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return ""; }
      default: { let h = $sw.head; let t = $sw.tail; return joinAcc(sep, t, h); }
    }
  }
}

function joinAcc($p0, $p1, $p2) {
  while (true) {
    let sep = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let h = $v.head; let t = $v.tail; $p0 = sep; $p1 = t; $p2 = acc + (sep + h); continue; }
    }
  }
}

function showList($d$Show$A, xs) {
  return "[" + (joinWith(", ", fable$nlist$m$map((x) => $d$Show$A.show(x), xs)) + "]");
}

const fsExists = (path) => $ffiInBool("fsExists", $ffiNode("node:fs", "existsSync")(path));

const fsReadText = (path, encoding) => $ffiInStr("fsReadText", $ffiNode("node:fs", "readFileSync")(path, encoding));

const fsReadBytes = (path) => $ffiInBytes("fsReadBytes", $ffiNode("node:fs", "readFileSync")(path));

const fsWriteText = (path, s) => void $ffiNode("node:fs", "writeFileSync")(path, s);

const fsWriteBytes = (path, b) => void $ffiNode("node:fs", "writeFileSync")(path, b);

const fsUnlink = (path) => void $ffiNode("node:fs", "unlinkSync")(path);

function readText(path) {
  const here = fsExists(path);
  if (!here) {
    return None;
  } else {
}
  const t = fsReadText(path, "utf8");
  return Some(t);
}

function writeText(path, s) {
  return fsWriteText(path, s);
}

function readBytes(path) {
  const here = fsExists(path);
  if (!here) {
    return None;
  } else {
}
  const b = fsReadBytes(path);
  return Some(b);
}

function writeBytes(path, b) {
  return fsWriteBytes(path, b);
}

function listDir(dir) {
  const l = $hostListDir(dir);
  return BigInt(l.length) === 0n ? None : Some(namesOf(l));
}

function namesOf(listing) {
  const n = BigInt(listing.length);
  let acc = Nil;
  let end = n;
  {
    let i = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i - 1n;
      } else {
}
      $forfirst = false;
      if (!((i >= 1n))) {
        break;
      } else {
}
      if (BigInt(listing.charAt(Number(i)).charCodeAt(0) || 0) === 0n) {
        acc = Cons(listing.slice(Number(i + 1n), Number(end)), acc);
        end = i;
      } else {
}
    }
  }
  return n <= 1n ? Nil : Cons(listing.slice(Number(1n), Number(end)), acc);
}

function pathKind(path) {
  const k = $hostPathKind(path);
  return k === 0n ? Missing : k === 1n ? File : k === 2n ? fable$nfs$m$Dir : Other;
}

function makeDir(dir) {
  return $hostMakeDir(dir);
}

function removeFile(path) {
  const here = fsExists(path);
  if (!here) {
    return false;
  } else {
}
  fsUnlink(path);
  return true;
}

function args() {
  const n = BigInt(process.argv.length - 2);
  let acc = Nil;
  {
    let i = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i - 1n;
      } else {
}
      $forfirst = false;
      if (!((i >= 0n))) {
        break;
      } else {
}
      acc = Cons(process.argv[Number(i) + 2], acc);
    }
  }
  return acc;
}

function IsTrue(b) {
  return b ? Truth : Absurd;
}

function IsFalse(b) {
  return IsTrue(!b);
}

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
}

function whenFalse(b, k, no) {
  return b ? no : k($irr);
}

function whenTrueElse(b, k, no) {
  return b ? k($irr) : no();
}

function fable$nprop$m$certify(p, x) {
  return whenTrue(p(x), (ok) => Some(fable$nprop$m$MkCertified(x)), None);
}

function parseInt(s) {
  return s.charAt(Number(0n)) === "-" ? optionMap((n) => 0n - n, parseDigits(s, 1n, BigInt(s.length) - 1n)) : parseDigits(s, 0n, BigInt(s.length));
}

function parseDigits(s, i, rem) {
  return rem <= 0n ? None : parseDigitsAcc(s, i, rem, 0n);
}

function parseDigitsAcc($p0, $p1, $p2, $p3) {
  while (true) {
    let s = $p0;
    let i = $p1;
    let rem = $p2;
    let acc = $p3;
    if (rem <= 0n) {
      return Some(acc);
    } else {
      if (s.charAt(Number(i)) === "0" || digitVal(s.charAt(Number(i))) > 0n) {
        $p0 = s;
        $p1 = i + 1n;
        $p2 = rem - 1n;
        $p3 = acc * 10n + digitVal(s.charAt(Number(i)));
        continue;
      } else {
        return None;
      }
    }
  }
}

function parseIntStr(s) {
  return s.charAt(Number(0n)) === "-" ? 0n - parseIntFrom(s, 1n, BigInt(s.length) - 1n, 0n) : parseIntFrom(s, 0n, BigInt(s.length), 0n);
}

function parseIntFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let s = $p0;
    let i = $p1;
    let rem = $p2;
    let acc = $p3;
    if (rem <= 0n) {
      return acc;
    } else {
      $p0 = s;
      $p1 = i + 1n;
      $p2 = rem - 1n;
      $p3 = acc * 10n + digitVal(s.charAt(Number(i)));
      continue;
    }
  }
}

function digitVal(c) {
  return c === "1" ? 1n : c === "2" ? 2n : c === "3" ? 3n : c === "4" ? 4n : c === "5" ? 5n : c === "6" ? 6n : c === "7" ? 7n : c === "8" ? 8n : c === "9" ? 9n : 0n;
}

function abs(n) {
  return n < 0n ? 0n - n : n;
}

function negate(n) {
  return 0n - n;
}

function signum(n) {
  return n < 0n ? 0n - 1n : n > 0n ? 1n : 0n;
}

function even(n) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(n, 2n) === 0n;
}

function fable$nint$m$odd(n) {
  return !((((($a, $b) => $b === 0n ? 0n : $a % $b))(n, 2n) === 0n));
}

function gcd(a, b) {
  return gcdGo(abs(a), abs(b), abs(b));
}

function gcdGo($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let fuel = $p2;
    if (b <= 0n || fuel <= 0n) {
      return a;
    } else {
      $p0 = b;
      $p1 = ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, b);
      $p2 = fuel - 1n;
      continue;
    }
  }
}

function lcm(a, b) {
  return a === 0n || b === 0n ? 0n : abs(idiv(a * b, gcd(a, b)));
}

function min(a, b) {
  return b < a ? b : a;
}

function max(a, b) {
  return a < b ? b : a;
}

function emod(a, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) < 0n ? ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) + abs(d) : ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d);
}

function ediv(a, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) < 0n ? d < 0n ? ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d) + 1n : ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d) - 1n : ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d);
}

function pow(base, k) {
  return k <= 0n ? 1n : base * pow(base, k - 1n);
}

function intToOpt(i) {
  return i < 0n ? None : Some(i);
}

function parseUnsigned(s) {
  {
    const $sw = parseInt(s);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let v = $sw.value; return v >= 0n && showInt(v) === s ? Some(v) : None; }
    }
  }
}

function showIntBase(v, base) {
  return v < 0n ? "-" + showIntBaseNonneg(0n - v, base) : showIntBaseNonneg(v, base);
}

function showIntBaseNonneg(v, base) {
  return v === 0n ? "0" : showIntBaseDigits(v, base, 4n * BigInt(showInt(v).length) + 1n, "");
}

function showIntBaseDigits($p0, $p1, $p2, $p3) {
  while (true) {
    let v = $p0;
    let base = $p1;
    let fuel = $p2;
    let acc = $p3;
    if (fuel <= 0n || v <= 0n) {
      return acc;
    } else {
      $p0 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, base);
      $p1 = base;
      $p2 = fuel - 1n;
      $p3 = "0123456789abcdefghijklmnopqrstuvwxyz".charAt(Number(((($a, $b) => $b === 0n ? 0n : $a % $b))(v, base))) + acc;
      continue;
    }
  }
}

function isqrt(n) {
  return n < 2n ? n < 0n ? 0n : n : isqrtNewton(n, n, ((($a, $b) => $b === 0n ? 0n : $a / $b))(n + 1n, 2n), 4n * BigInt(showInt(n).length) + 8n);
}

function isqrtNewton($p0, $p1, $p2, $p3) {
  while (true) {
    let n = $p0;
    let x = $p1;
    let y = $p2;
    let fuel = $p3;
    if (fuel <= 0n || y >= x) {
      return x;
    } else {
      $p0 = n;
      $p1 = y;
      $p2 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(y + ((($a, $b) => $b === 0n ? 0n : $a / $b))(n, y), 2n);
      $p3 = fuel - 1n;
      continue;
    }
  }
}

function Fin$l$u$r$whas$wEq(n) {
  return { eq: (x, y) => Fin$l$u$r$whas$wEq$m$eq(n, x, y) };
}

function Fin$l$u$r$whas$wEq$m$eq(n, x, y) {
  return finToInt(x) === finToInt(y);
}

function Fin$l$u$r$whas$wOrd(n) {
  return { cmp: (x, y) => Fin$l$u$r$whas$wOrd$m$cmp(n, x, y) };
}

function Fin$l$u$r$whas$wOrd$m$cmp(n, x, y) {
  return finToInt(x) - finToInt(y);
}

function Fin$l$u$r$whas$wShow(n) {
  return { show: (x) => Fin$l$u$r$whas$wShow$m$show(n, x) };
}

function Fin$l$u$r$whas$wShow$m$show(n, x) {
  return String(finToInt(x));
}

function Fin$l$u$r$whas$wToString(n) {
  return { toString: (x) => Fin$l$u$r$whas$wToString$m$toString(n, x) };
}

function Fin$l$u$r$whas$wToString$m$toString(n, x) {
  return String(finToInt(x));
}

function finAbsurd(i) {
  {
    const $sw = i;
    switch ($sw.tag) {

    }
  }
}

function finToNat($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let i = $p0;
    let $v = i;
    switch ($v.tag) {
      case "FZ": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let j = $v.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = j; continue; }
    }
  }
}

function finToInt(i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "FZ": { return 0n; }
      default: { let j = $sw.pred; return 1n + finToInt(j); }
    }
  }
}

function fromNat(k, n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return None; }
      default: { let m = $sw.pred; {
  const $sw = k;
  switch ($sw.tag) {
    case "Z": { return Some(FZ); }
    default: { let j = $sw.pred; return optionMapFS(m, fromNat(j, m)); }
  }
} }
    }
  }
}

function optionMapFS(m, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let i = $sw.value; return Some(FS(i)); }
    }
  }
}

function fromInt(k, n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return None; }
      default: { let m = $sw.pred; return k < 0n ? None : k === 0n ? Some(FZ) : optionMapFS(m, fromInt(k - 1n, m)); }
    }
  }
}

function finLast($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = FZ; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let m = $v.pred; let $n = FS(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = m; continue; }
    }
  }
}

function finAll(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Nil; }
      default: { let m = $sw.pred; return Cons(FZ, fable$nlist$m$map((i) => FS(i), finAll(m))); }
    }
  }
}

function weaken($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let i = $p0;
    let $v = i;
    switch ($v.tag) {
      case "FZ": { let $b = FZ; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let j = $v.pred; let $n = FS(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = j; continue; }
    }
  }
}

function fable$nfin$m$shift(i) {
  return FS(i);
}

function vecEq($p0, $p1, $p2) {
  while (true) {
    let $d$Eq$A = $p0;
    let x = $p1;
    let y = $p2;
    let $v = x;
    switch ($v.tag) {
      case "VNil": { let $v1 = y; switch ($v1.tag) {
  default: return true;
} }
      default: { let h = $v.head; let t = $v.tail; let $v1 = y; switch ($v1.tag) {
  default: { let h2 = $v1.head; let t2 = $v1.tail; if ($d$Eq$A.eq(h, h2)) {
  $p0 = $d$Eq$A;
  $p1 = t;
  $p2 = t2;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function Vec$x$u$x$l$u$r$whas$wEq(n, $d$Eq$A) {
  return { eq: (x, y) => Vec$x$u$x$l$u$r$whas$wEq$m$eq(n, $d$Eq$A, x, y) };
}

function Vec$x$u$x$l$u$r$whas$wEq$m$eq(n, $d$Eq$A, x, y) {
  return vecEq($d$Eq$A, x, y);
}

function fable$nvec$m$head(xs) {
  {
    const $sw = xs;
    return $sw.head;
  }
}

function fable$nvec$m$tail(xs) {
  {
    const $sw = xs;
    return $sw.tail;
  }
}

function fable$nvec$m$length($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let t = $v.tail; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function fable$nvec$m$isEmpty(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "VNil": { return true; }
      default: return false;
    }
  }
}

function index($p0, $p1) {
  while (true) {
    let i = $p0;
    let xs = $p1;
    let $v = i;
    switch ($v.tag) {
      case "FZ": { let $v1 = xs; switch ($v1.tag) {
  default: return $v1.head;
} }
      default: { let j = $v.pred; let $v1 = xs; switch ($v1.tag) {
  default: { let t = $v1.tail; $p0 = j; $p1 = t; continue; }
} }
    }
  }
}

function fable$nvec$m$last($p0) {
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "VNil": { return h; }
  default: { $p0 = t; continue; }
} }
    }
  }
}

function fable$nvec$m$singleton(x) {
  return VCons(x, VNil);
}

function fable$nvec$m$replicate($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let x = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = x; continue; }
    }
  }
}

function fromList($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function toList($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function fable$nvec$m$fromListExact(n, xs) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = xs;
  switch ($sw.tag) {
    case "Nil": { return Some(VNil); }
    default: return None;
  }
} }
      default: { let k = $sw.pred; {
  const $sw = xs;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let h = $sw.head; let t = $sw.tail; return fable$nvec$m$consSome(h, fable$nvec$m$fromListExact(k, t)); }
  }
} }
    }
  }
}

function fable$nvec$m$consSome(x, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let v = $sw.value; return Some(VCons(x, v)); }
    }
  }
}

function fable$nvec$m$snoc($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let x = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = VCons(x, VNil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; $p1 = x; continue; }
    }
  }
}

function fable$nvec$m$insertBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let before = $p0;
    let x = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = VCons(x, VNil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; if (before(x, h)) {
  let $b = VCons(x, xs);
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $n = VCons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = before;
  $p1 = x;
  $p2 = t;
  continue;
} }
    }
  }
}

function fable$nvec$m$init($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
} }
    }
  }
}

function fable$nvec$m$pushOut(x, xs) {
  return fable$nvec$m$init(VCons(x, xs));
}

function fable$nvec$m$take($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let k = $p0;
    let xs = $p1;
    let $v = k;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let j = $v.pred; let $v1 = xs; switch ($v1.tag) {
  default: { let h = $v1.head; let t = $v1.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = j; $p1 = t; continue; }
} }
    }
  }
}

function fable$nvec$m$drop($p0, $p1) {
  while (true) {
    let k = $p0;
    let xs = $p1;
    let $v = k;
    switch ($v.tag) {
      case "Z": { return xs; }
      default: { let j = $v.pred; let $v1 = xs; switch ($v1.tag) {
  default: { let t = $v1.tail; $p0 = j; $p1 = t; continue; }
} }
    }
  }
}

function fable$nvec$m$map($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(f(h), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = t; continue; }
    }
  }
}

function vappend($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = ys; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; $p1 = ys; continue; }
    }
  }
}

function fable$nvec$m$zip(xs, ys) {
  return fable$nvec$m$zipWith((a, b) => MkPair(a, b), xs, ys);
}

function fable$nvec$m$zipWith($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $v1 = ys; switch ($v1.tag) {
  default: { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
} }
      default: { let h = $v.head; let t = $v.tail; let $v1 = ys; switch ($v1.tag) {
  default: { let h2 = $v1.head; let t2 = $v1.tail; let $n = VCons(f(h, h2), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = t; $p2 = t2; continue; }
} }
    }
  }
}

function fable$nvec$m$foldr(f, z, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "VNil": { return z; }
      default: { let h = $sw.head; let t = $sw.tail; return f(h, fable$nvec$m$foldr(f, z, t)); }
    }
  }
}

function fable$nvec$m$foldl($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let z = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { return z; }
      default: { let h = $v.head; let t = $v.tail; $p0 = f; $p1 = f(z, h); $p2 = t; continue; }
    }
  }
}

function fable$nvec$m$all($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  $p0 = p;
  $p1 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function fable$nvec$m$any($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { return false; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  return true;
} else {
  $p0 = p;
  $p1 = t;
  continue;
} }
    }
  }
}

function tabulate($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let f = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(f(FZ), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = (i) => f(FS(i)); continue; }
    }
  }
}

function arrayNew() {
  return [];
}

function arrayFill(n, x) {
  const a = [];
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < n))) {
        break;
      } else {
}
      ((($x1, $x2) => {
  $x1.push($x2);
}))(a, x);
    }
  }
  return a;
}

function arrayLength(a) {
  return BigInt(a.length);
}

function arrayGet(a, i) {
  return ((($x1, $x2, $x3, $x4) => $x2 >= 0n && $x2 < BigInt($x1.length) ? $x3($x1[Number($x2)]) : $x4))(a, i, (x) => Some(x), None);
}

function arrayGetOr(a, i, d) {
  return ((($x1, $x2, $x3, $x4) => $x2 >= 0n && $x2 < BigInt($x1.length) ? $x3($x1[Number($x2)]) : $x4))(a, i, (x) => x, d);
}

function arraySet(a, i, x) {
  return ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && $x2 < BigInt($x1.length)) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(a, i, x);
}

function arrayPush(a, x) {
  return ((($x1, $x2) => {
  $x1.push($x2);
}))(a, x);
}

function arrayPop(a) {
  return ((($x1, $x2, $x3) => $x1.length > 0 ? $x2($x1.pop()) : $x3))(a, (x) => Some(x), None);
}

function arrayFromList(xs) {
  const a = [];
  {
    let $forcur = xs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        ((($x1, $x2) => {
  $x1.push($x2);
}))(a, x);
      }
    }
  }
  return a;
}

function arrayToList(a) {
  let acc = Nil;
  const n = BigInt(a.length);
  {
    let i = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i - 1n;
      } else {
}
      $forfirst = false;
      if (!((i >= 0n))) {
        break;
      } else {
}
      acc = ((($x1, $x2, $x3, $x4) => $x2 >= 0n && $x2 < BigInt($x1.length) ? $x3($x1[Number($x2)]) : $x4))(a, i, (x) => Cons(x, acc), acc);
    }
  }
  return acc;
}

function arraySort($d$Ord$A, a) {
  return arraySortBy((x, y) => $d$Ord$A.cmp(x, y), a);
}

function arraySortBy(c, a) {
  {
    const $s = arrayGet(a, 0n);
    if ($s.tag === "None") {
      return emptyIsSorted();
    } else {
      {
        const x0 = $s.value;
        return mergePasses(c, a, x0);
      }
    }
  }
}

function emptyIsSorted() {
}

function mergePasses(c, a, x0) {
  const n = BigInt(a.length);
  const buf = arrayFill(n, x0);
  let w = 1n;
  {
    let p = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        p = p + 1n;
      } else {
}
      $forfirst = false;
      if (!((p < n && w < n))) {
        break;
      } else {
}
      mergePass(c, a, buf, n, w, x0);
      {
        let k = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            k = k + 1n;
          } else {
}
          $forfirst = false;
          if (!((k < n))) {
            break;
          } else {
}
          ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && $x2 < BigInt($x1.length)) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(a, k, arrayGetOr(buf, k, x0));
        }
      }
      w = w + w;
    }
  }
}

function mergePass(c, a, buf, n, w, d) {
  let mid = 0n;
  let hi = 0n;
  let i = 0n;
  let j = 0n;
  {
    let k = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k + 1n;
      } else {
}
      $forfirst = false;
      if (!((k < n))) {
        break;
      } else {
}
      if (k === hi) {
        mid = k + w < n ? k + w : n;
        hi = k + w + w < n ? k + w + w : n;
        i = k;
        j = mid;
      } else {
}
      if (i < mid && (j >= hi || c(arrayGetOr(a, i, d), arrayGetOr(a, j, d)) <= 0n)) {
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && $x2 < BigInt($x1.length)) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(buf, k, arrayGetOr(a, i, d));
        i = i + 1n;
      } else {
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && $x2 < BigInt($x1.length)) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(buf, k, arrayGetOr(a, j, d));
        j = j + 1n;
      }
    }
  }
}

function both(a, b) {
  return a ? b : false;
}

function either(a, b) {
  return a ? true : b;
}

function implies(a, b) {
  return a ? b : true;
}

function not(a) {
  return a ? false : true;
}

function $n$d$n$d$d$n$d$n$d$dlib$dprop$m$certify(p, x) {
  return whenTrue(p(x), (ok) => Some($n$d$n$d$d$n$d$n$d$dlib$dprop$m$MkCertified(x)), None);
}

function eqB(u, v) {
  return u ? v : not(v);
}

function xor(a, b) {
  return a ? not(b) : b;
}

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
}

function decidedIff(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Passes": { return Passes; }
      default: return Fails;
    }
  }
}

function decidedOr(db, dc) {
  {
    const $sw = db;
    switch ($sw.tag) {
      case "Passes": { return Passes; }
      default: {
  const $sw = dc;
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $v1 = b; switch ($v1.tag) {
  case "Z": { return true; }
  default: return false;
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return false; }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function minN($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let q = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function maxN($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = b; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { let $b = S(p); if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let q = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function succIf(b, n) {
  return b ? S(n) : n;
}

function predN(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: return $sw.pred;
    }
  }
}

function dbl(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: { let p = $sw.pred; return S(S(dbl(p))); }
    }
  }
}

function tri($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let m = $p0;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let q = $v.pred; let $ap = S(q); while (true) {
  if ($ap.tag !== "S") {
    break;
  } else {
}
  let $an = S(undefined);
  if ($t === undefined) {
    $h = $an;
  } else {
    $t.pred = $an;
  }
  $t = $an;
  $ap = $ap.pred;
} $p0 = q; continue; }
    }
  }
}

function natToIntAcc($p0, $p1) {
  while (true) {
    let n = $p0;
    let acc = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return acc; }
      default: { let q = $v.pred; $p0 = q; $p1 = acc + 1n; continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$shift($p0, $p1) {
  while (true) {
    let k = $p0;
    let a = $p1;
    let $v = k;
    switch ($v.tag) {
      case "Z": { return a; }
      default: { let j = $v.pred; $p0 = j; $p1 = S(a); continue; }
    }
  }
}

function below($p0, $p1) {
  while (true) {
    let g = $p0;
    let n = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return true; }
      default: { let k = $v.pred; if (g(k)) {
  $p0 = g;
  $p1 = k;
  continue;
} else {
  return false;
} }
    }
  }
}

function half($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let m = $v.pred; let $v1 = m; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let j = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = j; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$apart($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { return b; }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return a; }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$odd($p0) {
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return false; }
      default: { let m = $v.pred; let $v1 = m; switch ($v1.tag) {
  case "Z": { return true; }
  default: { let j = $v1.pred; $p0 = j; continue; }
} }
    }
  }
}

function thrice(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: { let p = $sw.pred; return S(S(S(thrice(p)))); }
    }
  }
}

function third($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let a = $v.pred; let $v1 = a; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let b = $v1.pred; let $v2 = b; switch ($v2.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let c = $v2.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = c; continue; }
} }
} }
    }
  }
}

function natEqId(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return Some(Refl); }
    default: return None;
  }
} }
      default: { let p = $sw.pred; {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return None; }
    default: { let q = $sw.pred; {
  const $sw = natEqId(p, q);
  switch ($sw.tag) {
    case "None": { return None; }
    default: return Some(Refl);
  }
} }
  }
} }
    }
  }
}

function natTrichotomy(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return NatTriEq; }
    default: return NatTriLt;
  }
} }
      default: { let p = $sw.pred; {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return NatTriGt; }
    default: { let q = $sw.pred; {
  const $sw = natTrichotomy(p, q);
  switch ($sw.tag) {
    case "NatTriLt": { return NatTriLt; }
    case "NatTriEq": { return NatTriEq; }
    default: return NatTriGt;
  }
} }
  }
} }
    }
  }
}

function Settles(o, c) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Done; }
      default: { let x = $sw.value; return Id(x, c); }
    }
  }
}

function orElse(x, y) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "None": { return y; }
      default: return x;
    }
  }
}

function refill(o, x) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: return Some(x);
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth($p0, $p1) {
  while (true) {
    let xs = $p0;
    let i = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let x = $v.head; let t = $v.tail; let $v1 = i; switch ($v1.tag) {
  case "Z": { return Some(x); }
  default: { let q = $v1.pred; $p0 = t; $p1 = q; continue; }
} }
    }
  }
}

function headOf(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let x = $sw.head; return Some(x); }
    }
  }
}

function tailOf(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: return $sw.tail;
    }
  }
}

function allSome(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Some(Nil); }
      default: { let o = $sw.head; let t = $sw.tail; {
  const $sw = o;
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let x = $sw.value; {
  const $sw = allSome(t);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let r = $sw.value; return Some(Cons(x, r)); }
  }
} }
  }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let h = $v1.head; let t = $v1.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = t; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat($p0, $p1) {
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return xs; }
      default: { let k = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return Nil; }
  default: { let t = $v1.tail; $p0 = k; $p1 = t; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sort($d$Ord$A, xs) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy((a, b) => $d$Ord$A.cmp(a, b), xs);
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(c, xs) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeRuns(c, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$pushRuns(c, xs, Nil), Nil);
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$pushRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let xs = $p1;
    let stack = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return stack; }
      default: { let h = $v.head; let t = $v.tail; $p0 = c; $p1 = t; $p2 = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$carryRun(c, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun(0n, Cons(h, Nil)), stack); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let stack = $p1;
    let acc = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = c; $p1 = rest; $p2 = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeBy(c, r.run, acc); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$carryRun($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let r = $p1;
    let stack = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return Cons(r, Nil); }
      default: { let top = $v.head; let rest = $v.tail; if (top.height === r.height) {
  $p0 = c;
  $p1 = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun(r.height + 1n, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeBy(c, top.run, r.run));
  $p2 = rest;
  continue;
} else {
  return Cons(r, stack);
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let c = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = ys; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let as = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $b = xs; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let b = $v1.head; let bs = $v1.tail; if (c(a, b) <= 0n) {
  let $n = Cons(a, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = c;
  $p1 = as;
  $p2 = ys;
  continue;
} else {
  let $n = Cons(b, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = c;
  $p1 = xs;
  $p2 = bs;
  continue;
} }
} }
    }
  }
}

function allOk($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x))) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function pairsOk($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z))) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function zipOk($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let y = $v1.head; let rest = $v1.tail; if (g(None, Some(y))) {
  $p0 = g;
  $p1 = xs;
  $p2 = rest;
  continue;
} else {
  return false;
} }
} }
      default: { let x = $v.head; let more = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { if (g(Some(x), None)) {
  $p0 = g;
  $p1 = more;
  $p2 = ys;
  continue;
} else {
  return false;
} }
  default: { let y = $v1.head; let rest = $v1.tail; if (g(Some(x), Some(y))) {
  $p0 = g;
  $p1 = more;
  $p2 = rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function setNth($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let i = $p1;
    let x = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let y = $v.head; let rest = $v.tail; let $v1 = i; switch ($v1.tag) {
  case "Z": { let $b = Cons(x, rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let j = $v1.pred; let $n = Cons(y, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = j; $p2 = x; continue; }
} }
    }
  }
}

function sumNat($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $ap = f(x); while (true) {
  if ($ap.tag !== "S") {
    break;
  } else {
}
  let $an = S(undefined);
  if ($t === undefined) {
    $h = $an;
  } else {
    $t.pred = $an;
  }
  $t = $an;
  $ap = $ap.pred;
} $p0 = f; $p1 = rest; continue; }
    }
  }
}

function tally(f, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Z; }
      default: { let x = $sw.head; let rest = $sw.tail; return succIf(f(x), tally(f, rest)); }
    }
  }
}

function numberFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let k = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(MkPair(k, x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = S(k); $p1 = rest; continue; }
    }
  }
}

function tagOpt(n, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let x = $sw.value; return Some(MkPair(n, x)); }
    }
  }
}

function removals(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: { let x = $sw.head; let rest = $sw.tail; return Cons(rest, fable$nlist$m$map((ys) => Cons(x, ys), removals(rest))); }
    }
  }
}

function natBinOnto($p0, $p1) {
  while (true) {
    let n = $p0;
    let acc = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return acc; }
      default: { let p = $v.pred; $p0 = p; $p1 = inc(acc); continue; }
    }
  }
}

function natBin(n) {
  return natBinOnto(n, BZ);
}

function toNat(b) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "BZ": { return Z; }
      case "B0": { let h = $sw.h; return dbl(toNat(h)); }
      default: { let h = $sw.h; return S(dbl(toNat(h))); }
    }
  }
}

function inc($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let b = $p0;
    let $v = b;
    switch ($v.tag) {
      case "BZ": { let $b = B1(BZ); if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      case "B0": { let $b = B1($v.h); if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      default: { let h = $v.h; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = h; continue; }
    }
  }
}

function add($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { let $b = b; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      case "B0": { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { let $b = a; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
  case "B0": { let y = $v1.h; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = y; continue; }
  default: { let y = $v1.h; let $n = B1(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = y; continue; }
} }
      default: { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { let $b = a; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
  case "B0": { let y = $v1.h; let $n = B1(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = y; continue; }
  default: { let $b = B0(inc(add(x, $v1.h))); if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
} }
    }
  }
}

function mul($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      case "B0": { let x = $v.h; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = b; continue; }
      default: { let $b = add(b, B0(mul($v.h, b))); if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
    }
  }
}

function isZero($p0) {
  while (true) {
    let b = $p0;
    let $v = b;
    switch ($v.tag) {
      case "BZ": { return true; }
      case "B0": { let h = $v.h; $p0 = h; continue; }
      default: return false;
    }
  }
}

function binEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { return isZero(b); }
      case "B0": { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { return isZero(x); }
  case "B0": { let y = $v1.h; $p0 = x; $p1 = y; continue; }
  default: return false;
} }
      default: { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { return false; }
  case "B0": { return false; }
  default: { let y = $v1.h; $p0 = x; $p1 = y; continue; }
} }
    }
  }
}

function lowBit(b) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "BZ": { return false; }
      case "B0": { return false; }
      default: return true;
    }
  }
}

function highBits(b) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "BZ": { return b; }
      case "B0": { return $sw.h; }
      default: return $sw.h;
    }
  }
}

function sumIsBy($p0, $p1, $p2, $p3) {
  while (true) {
    let c = $p0;
    let a = $p1;
    let b = $p2;
    let g = $p3;
    let $v = c;
    switch ($v.tag) {
      case "BZ": { if (g) {
  return false;
} else {
  if (isZero(a)) {
    return isZero(b);
  } else {
    return false;
  }
} }
      case "B0": { let z = $v.h; if (lowBit(a)) {
  if (lowBit(b)) {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    }
  } else {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    } else {
      return false;
    }
  }
} else {
  if (lowBit(b)) {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    } else {
      return false;
    }
  } else {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    }
  }
} }
      default: { let z = $v.h; if (lowBit(a)) {
  if (lowBit(b)) {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    } else {
      return false;
    }
  } else {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    }
  }
} else {
  if (lowBit(b)) {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    }
  } else {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    } else {
      return false;
    }
  }
} }
    }
  }
}

function sumIs(c, a, b) {
  return sumIsBy(c, a, b, false);
}

function binLeBy($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let g = $p2;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { if (g) {
  if (isZero(b)) {
    return false;
  } else {
    return true;
  }
} else {
  return true;
} }
      case "B0": { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { if (g) {
  return false;
} else {
  return isZero(x);
} }
  case "B0": { let y = $v1.h; $p0 = x; $p1 = y; $p2 = g; continue; }
  default: { let y = $v1.h; $p0 = x; $p1 = y; $p2 = false; continue; }
} }
      default: { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { return false; }
  case "B0": { let y = $v1.h; $p0 = x; $p1 = y; $p2 = true; continue; }
  default: { let y = $v1.h; $p0 = x; $p1 = y; $p2 = g; continue; }
} }
    }
  }
}

function binLeq(a, b) {
  return binLeBy(a, b, false);
}

function binLt(a, b) {
  return binLeBy(a, b, true);
}

function lenBin(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return BZ; }
      default: { let t = $sw.tail; return inc(lenBin(t)); }
    }
  }
}

function binInt(b) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "BZ": { return 0n; }
      case "B0": { let h = $sw.h; return 2n * binInt(h); }
      default: { let h = $sw.h; return 2n * binInt(h) + 1n; }
    }
  }
}

function binOfFuel($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let fuel = $p1;
    let $v = fuel;
    switch ($v.tag) {
      case "Z": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      default: { let f = $v.pred; if (n <= 0n) {
  let $b = BZ;
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} else {
  if (((($a, $b) => $b === 0n ? 0n : $a % $b))(n, 2n) === 0n) {
    let $n = B0(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.h = $n;
    }
    $t = $n;
    $p0 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(n, 2n);
    $p1 = f;
    continue;
  } else {
    let $n = B1(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.h = $n;
    }
    $t = $n;
    $p0 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(n, 2n);
    $p1 = f;
    continue;
  }
} }
    }
  }
}

function subBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let g = $p2;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      case "B0": { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { if (g) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = BZ;
  $p2 = true;
  continue;
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.h; if (g) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
  default: { let y = $v1.h; if (g) {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} }
} }
      default: { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { if (g) {
  let $b = B0(x);
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.h; if (g) {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
  default: { let y = $v1.h; if (g) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
} }
    }
  }
}

function sub(a, b) {
  return subBy(a, b, false);
}

function apartBin(a, b) {
  return binLeq(b, a) ? sub(a, b) : sub(b, a);
}

function apartIs(a, b, d) {
  return sumIs(b, a, d) ? true : sumIs(a, b, d);
}

function listedAll($p0, $p1) {
  while (true) {
    let t = $p0;
    let acc = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let i = $v.head; let rest = $v.tail; $p0 = rest; $p1 = Cons(MkListed(i), acc); continue; }
    }
  }
}

function pickOne(xs, k) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let x = $sw.head; let rest = $sw.tail; {
  const $sw = k;
  switch ($sw.tag) {
    case "Z": { return Some(MkPickedOne(x)); }
    default: { let j = $sw.pred; {
  const $sw = pickOne(rest, j);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let o = $sw.value; return Some(MkPickedOne(o.b)); }
  }
} }
  }
} }
    }
  }
}

function pickTwo(xs, i, k) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let x = $sw.head; let rest = $sw.tail; {
  const $sw = i;
  switch ($sw.tag) {
    case "Z": { {
  const $sw = pickOne(rest, k);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let o = $sw.value; return Some(MkPicked(x, o.b)); }
  }
} }
    default: { let j = $sw.pred; {
  const $sw = pickTwo(rest, j, k);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let t = $sw.value; return Some(MkPicked(t.a, t.b)); }
  }
} }
  }
} }
    }
  }
}

function Kept(P, t) {
  return (x) => And(P(x), IsTrue(t(x)));
}

function Among(P, seen) {
  return (x) => And(P(x), Elem(x, seen));
}

function countVerdicts(decide, xs, hs) {
  return countWalk(decide, xs, hs, 0n);
}

function countWalk($p0, $p1, $p2, $p3) {
  while (true) {
    let decide = $p0;
    let rest = $p1;
    let hs = $p2;
    let n = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Counts(n); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decide(headOpt(hs), x); switch ($v1.tag) {
  case "Holds": { $p0 = decide; $p1 = more; $p2 = tailOr(hs); $p3 = n + 1n; continue; }
  case "Lacks": { $p0 = decide; $p1 = more; $p2 = tailOr(hs); $p3 = n; continue; }
  default: return Unsettled($v1.why);
} }
    }
  }
}

function headOpt(hs) {
  {
    const $sw = hs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; return Some(h); }
    }
  }
}

function tailOr(hs) {
  {
    const $sw = hs;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: return $sw.tail;
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($a, $b) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "Up": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "Up": { return true; }
    case "Right": { return false; }
    case "Down": { return false; }
    default: return false;
  }
} }
      case "Right": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "Up": { return false; }
    case "Right": { return true; }
    case "Down": { return false; }
    default: return false;
  }
} }
      case "Down": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "Up": { return false; }
    case "Right": { return false; }
    case "Down": { return true; }
    default: return false;
  }
} }
      default: {
  const $sw = $b;
  switch ($sw.tag) {
    case "Up": { return false; }
    case "Right": { return false; }
    case "Down": { return false; }
    default: return true;
  }
}
    }
  }
}

const $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq = { eq: $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq };

function opp(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return Down; }
      case "Right": { return Left; }
      case "Down": { return Up; }
      default: return Right;
    }
  }
}

function nb(r, c, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { {
  const $sw = r;
  switch ($sw.tag) {
    case "Z": { return None; }
    default: { let k = $sw.pred; return Some(MkPos(k, c)); }
  }
} }
      case "Right": { return Some(MkPos(r, S(c))); }
      case "Down": { return Some(MkPos(S(r), c)); }
      default: {
  const $sw = c;
  switch ($sw.tag) {
    case "Z": { return None; }
    default: { let k = $sw.pred; return Some(MkPos(r, k)); }
  }
}
    }
  }
}

function orNil(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Nil; }
      default: return $sw.value;
    }
  }
}

function nth2(g, r, c) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(orNil($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, r)), c);
}

function nbAt(g, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let q = $sw.value; {
  const $sw = q;
  let qr = $sw.r;
  let qc = $sw.c;
  return nth2(g, qr, qc);
} }
    }
  }
}

function hPair(t, x, y) {
  return both(t(x, Right, y, Left), t(y, Left, x, Right));
}

function vPair(t, x, y) {
  return both(t(x, Down, y, Up), t(y, Up, x, Down));
}

function hTest(t) {
  return (x, y) => hPair(t, x, y);
}

function vTest(t) {
  return (x, y) => vPair(t, x, y);
}

function lineOk(cell, t, row) {
  return both(allOk(cell, row), both(pairsOk(hTest(t), row), hPair(t, None, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(row, Z))));
}

function lineTest(cell, t) {
  return (o) => lineOk(cell, t, orNil(o));
}

function rowsTest(t) {
  return (a, b) => zipOk(vTest(t), orNil(a), orNil(b));
}

function gridOk(cell, t, g) {
  return both(allOk(lineTest(cell, t), g), both(pairsOk(rowsTest(t), g), rowsTest(t)(None, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, Z))));
}

function allIx($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let i = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(i, x)) {
  $p0 = g;
  $p1 = S(i);
  $p2 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function atSome(g, i, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let x = $sw.value; return g(i, x); }
    }
  }
}

function colTest(g, r) {
  return (c, x) => g(r, c, x);
}

function rowTest(g) {
  return (r, row) => allIx(colTest(g, r), Z, row);
}

function gridIx(g, rows) {
  return allIx(rowTest(g), Z, rows);
}

function posEq(p, q) {
  {
    const $sw = p;
    let pr = $sw.r;
    let pc = $sw.c;
    {
      const $sw = q;
      let qr = $sw.r;
      let qc = $sw.c;
      return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(pr, qr) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(pc, qc) : false;
    }
  }
}

function posListEq(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Nil": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
} }
      default: { let p = $sw.head; let ra = $sw.tail; {
  const $sw = b;
  switch ($sw.tag) {
    case "Nil": { return false; }
    default: { let q = $sw.head; let rb = $sw.tail; return both(posEq(p, q), posListEq(ra, rb)); }
  }
} }
    }
  }
}

function atPos(g, p) {
  {
    const $sw = p;
    let r = $sw.r;
    let c = $sw.c;
    return nth2(g, r, c);
  }
}

function labelRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $n = Cons(MkLabelled(x, None), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ys; continue; }
  default: { let y = $v1.head; let more = $v1.tail; let $n = Cons(MkLabelled(x, Some(y)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function labelGrid($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let h = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = h; switch ($v1.tag) {
  case "Nil": { let $n = Cons(labelRow(row, Nil), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = h; continue; }
  default: { let hr = $v1.head; let more = $v1.tail; let $n = Cons(labelRow(row, hr), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function itemOf(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let x = $sw.value; {
  const $sw = x;
  let a = $sw.item;
  return Some(a);
} }
    }
  }
}

function labelOf(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let x = $sw.value; {
  const $sw = x;
  return $sw.label;
} }
    }
  }
}

function rowWhere($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let r = $p1;
    let c = $p2;
    let row = $p3;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; if (f(x)) {
  let $n = Cons(MkPos(r, c), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = f;
  $p1 = r;
  $p2 = S(c);
  $p3 = rest;
  continue;
} else {
  $p0 = f;
  $p1 = r;
  $p2 = S(c);
  $p3 = rest;
  continue;
} }
    }
  }
}

function whereFrom($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let r = $p1;
    let g = $p2;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $ap = rowWhere(f, r, Z, row); while (true) {
  if ($ap.tag !== "Cons") {
    break;
  } else {
}
  let $an = Cons($ap.head, undefined);
  if ($t === undefined) {
    $h = $an;
  } else {
    $t.tail = $an;
  }
  $t = $an;
  $ap = $ap.tail;
} $p0 = f; $p1 = S(r); $p2 = rest; continue; }
    }
  }
}

function where(f, g) {
  return whereFrom(f, Z, g);
}

function nbP(p, d) {
  {
    const $sw = p;
    let r = $sw.r;
    let c = $sw.c;
    return nb(r, c, d);
  }
}

function sidePos(d, m, i) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return MkPos(Z, i); }
      case "Right": { return MkPos(i, m); }
      case "Down": { return MkPos(m, i); }
      default: return MkPos(i, Z);
    }
  }
}

function posIn($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let q = $v.head; let rest = $v.tail; if (posEq(p, q)) {
  return true;
} else {
  $p0 = p;
  $p1 = rest;
  continue;
} }
    }
  }
}

function pick(d, f) {
  {
    const $sw = f;
    let u = $sw.up;
    let r = $sw.right;
    let dn = $sw.down;
    let l = $sw.left;
    {
      const $sw = d;
      switch ($sw.tag) {
        case "Up": { return u; }
        case "Right": { return r; }
        case "Down": { return dn; }
        default: return l;
      }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$allDirs(g) {
  return g(Up) ? g(Right) ? g(Down) ? g(Left) : false : false : false;
}

function rowPos($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let r = $p0;
    let w = $p1;
    let $v = w;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let j = $v.pred; let $n = Cons(MkPos(r, j), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = r; $p1 = j; continue; }
    }
  }
}

function rect(w, h) {
  {
    const $sw = h;
    switch ($sw.tag) {
      case "Z": { return Nil; }
      default: { let k = $sw.pred; return appendList(rect(w, k), rowPos(k, w)); }
    }
  }
}

function inRect(w, h, q) {
  {
    const $sw = q;
    let r = $sw.r;
    let c = $sw.c;
    return both(natLt(c, w), natLt(r, h));
  }
}

function onRow(r, w, q) {
  {
    const $sw = q;
    let qr = $sw.r;
    let qc = $sw.c;
    return both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(qr, r), natLt(qc, w));
  }
}

function turnRight(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return Right; }
      case "Right": { return Down; }
      case "Down": { return Left; }
      default: return Up;
    }
  }
}

function turnLeft(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return Left; }
      case "Right": { return Up; }
      case "Down": { return Right; }
      default: return Down;
    }
  }
}

function setRow($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let r = $p1;
    let c = $p2;
    let v = $p3;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = r; switch ($v1.tag) {
  case "Z": { let $b = Cons(setNth(row, c, v), rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let k = $v1.pred; let $n = Cons(row, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = k; $p2 = c; $p3 = v; continue; }
} }
    }
  }
}

function setAt(g, p, v) {
  {
    const $sw = p;
    let r = $sw.r;
    let c = $sw.c;
    return setRow(g, r, c, v);
  }
}

function holdsAt(f, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; return f(x); }
    }
  }
}

function widest(g) {
  {
    const $sw = g;
    switch ($sw.tag) {
      case "Nil": { return Z; }
      default: { let row = $sw.head; let rest = $sw.tail; return maxN(lengthNat(row), widest(rest)); }
    }
  }
}

function stringCodeAt(s, i) {
  return ((($x1, $x2, $x3, $x4) => $x2 >= 0n && $x2 < BigInt($x1.length) ? $x3(BigInt($x1.charCodeAt(Number($x2)))) : $x4))(s, i, (c) => Some(c), None);
}

function stringFromCode(c) {
  return ((($x1, $x2, $x3) => $x1 >= 0n && $x1 <= 65535n ? $x2(String.fromCharCode(Number($x1))) : $x3))(c, (x) => Some(x), None);
}

function stringSplit(s, sep) {
  return ((($x1, $x2, $x3, $x4) => $x1.split($x2).reduceRight(($x5, $x6) => $x4($x6, $x5), $x3)))(s, sep, Nil, (p, rest) => Cons(p, rest));
}

function isDigit(c) {
  return "0" <= c && c <= "9";
}

function isAlpha(c) {
  return "a" <= c && c <= "z" || "A" <= c && c <= "Z" || c === "_";
}

function isAlphaNum(c) {
  return isAlpha(c) || isDigit(c);
}

function isSpace(c) {
  return c === " " || c === "\t" || c === "\n" || c === "\r";
}

function isEmptyStr(s) {
  return BigInt(s.length) === 0n;
}

function startsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(0n), Number(BigInt(p.length))) === p;
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
}

function indexOf(hay, needle) {
  return indexOfFrom(hay, needle, 0n, BigInt(hay.length) - BigInt(needle.length) + 1n);
}

function indexOfFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let hay = $p0;
    let needle = $p1;
    let i = $p2;
    let rem = $p3;
    if (rem <= 0n) {
      return 0n - 1n;
    } else {
      if (hay.slice(Number(i), Number(i + BigInt(needle.length))) === needle) {
        return i;
      } else {
        $p0 = hay;
        $p1 = needle;
        $p2 = i + 1n;
        $p3 = rem - 1n;
        continue;
      }
    }
  }
}

function containsStr(hay, needle) {
  return indexOf(hay, needle) >= 0n;
}

function repeatStr(s, n) {
  return n <= 0n ? "" : s + repeatStr(s, n - 1n);
}

function padLeft(s, width, fill) {
  return repeatStr(fill, width - BigInt(s.length)) + s;
}

function padRight(s, width, fill) {
  return s + repeatStr(fill, width - BigInt(s.length));
}

function trim(s) {
  return trimEnd(trimStart(s));
}

function trimStart(s) {
  return trimStartAt(s, 0n, BigInt(s.length));
}

function trimStartAt($p0, $p1, $p2) {
  while (true) {
    let s = $p0;
    let i = $p1;
    let rem = $p2;
    if (rem <= 0n) {
      return "";
    } else {
      if (isSpace(s.charAt(Number(i)))) {
        $p0 = s;
        $p1 = i + 1n;
        $p2 = rem - 1n;
        continue;
      } else {
        return s.slice(Number(i), Number(BigInt(s.length)));
      }
    }
  }
}

function trimEnd(s) {
  return trimEndAt(s, BigInt(s.length), BigInt(s.length));
}

function trimEndAt($p0, $p1, $p2) {
  while (true) {
    let s = $p0;
    let j = $p1;
    let rem = $p2;
    if (rem <= 0n) {
      return "";
    } else {
      if (isSpace(s.charAt(Number(j - 1n)))) {
        $p0 = s;
        $p1 = j - 1n;
        $p2 = rem - 1n;
        continue;
      } else {
        return s.slice(Number(0n), Number(j));
      }
    }
  }
}

function indexOfOpt(hay, needle) {
  return intToOpt(indexOf(hay, needle));
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$last($p0) {
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "VNil": { return h; }
  default: { $p0 = t; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, xs) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = xs;
  switch ($sw.tag) {
    case "Nil": { return Some(VNil); }
    default: return None;
  }
} }
      default: { let k = $sw.pred; {
  const $sw = xs;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let h = $sw.head; let t = $sw.tail; return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome(h, $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(k, t)); }
  }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome(x, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let v = $sw.value; return Some(VCons(x, v)); }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$snoc($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let x = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = VCons(x, VNil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; $p1 = x; continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$insertBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let before = $p0;
    let x = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = VCons(x, VNil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; if (before(x, h)) {
  let $b = VCons(x, xs);
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $n = VCons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = before;
  $p1 = x;
  $p2 = t;
  continue;
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$init($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      default: { let h = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$pushOut(x, xs) {
  return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$init(VCons(x, xs));
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$take($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let k = $p0;
    let xs = $p1;
    let $v = k;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let j = $v.pred; let $v1 = xs; switch ($v1.tag) {
  default: { let h = $v1.head; let t = $v1.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = j; $p1 = t; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$drop($p0, $p1) {
  while (true) {
    let k = $p0;
    let xs = $p1;
    let $v = k;
    switch ($v.tag) {
      case "Z": { return xs; }
      default: { let j = $v.pred; let $v1 = xs; switch ($v1.tag) {
  default: { let t = $v1.tail; $p0 = j; $p1 = t; continue; }
} }
    }
  }
}

function rowsAcross(h, cols) {
  {
    const $sw = cols;
    switch ($sw.tag) {
      case "Nil": { return fable$nvec$m$replicate(h, Nil); }
      default: { let c = $sw.head; let more = $sw.tail; return fable$nvec$m$zipWith((x, row) => Cons(x, row), c, rowsAcross(h, more)); }
    }
  }
}

function rowsOnto($p0, $p1) {
  while (true) {
    let acc = $p0;
    let back = $p1;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let c = $v.head; let more = $v.tail; $p0 = fable$nvec$m$zipWith((x, row) => Cons(x, row), c, acc); $p1 = more; continue; }
    }
  }
}

function rowsAcrossFast(h, cols) {
  return rowsOnto(fable$nvec$m$replicate(h, Nil), reverse(cols));
}

function stepAll(step, acc, col) {
  return fable$nvec$m$zipWith(step, acc, col);
}

function foldRows(step, init, rows) {
  return fable$nvec$m$zipWith((s, row) => fable$nlist$m$foldl(step, s, row), init, rows);
}

function vecAll($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (p(x)) {
  $p0 = p;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function points(s, d) {
  {
    const $sw = s;
    switch ($sw.tag) {
      case "Bar": { {
  const $sw = d;
  switch ($sw.tag) {
    case "Up": { return true; }
    case "Right": { return false; }
    case "Down": { return true; }
    default: return false;
  }
} }
      case "Dash": { {
  const $sw = d;
  switch ($sw.tag) {
    case "Up": { return false; }
    case "Right": { return true; }
    case "Down": { return false; }
    default: return true;
  }
} }
      case "F": { {
  const $sw = d;
  switch ($sw.tag) {
    case "Up": { return false; }
    case "Right": { return true; }
    case "Down": { return true; }
    default: return false;
  }
} }
      case "Seven": { {
  const $sw = d;
  switch ($sw.tag) {
    case "Up": { return false; }
    case "Right": { return false; }
    case "Down": { return true; }
    default: return true;
  }
} }
      case "L": { {
  const $sw = d;
  switch ($sw.tag) {
    case "Up": { return true; }
    case "Right": { return true; }
    case "Down": { return false; }
    default: return false;
  }
} }
      default: {
  const $sw = d;
  switch ($sw.tag) {
    case "Up": { return true; }
    case "Right": { return false; }
    case "Down": { return false; }
    default: return true;
  }
}
    }
  }
}

function linesOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(toList(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function grid(b) {
  return linesOf(b.rows);
}

function tileIn(o, c) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let row = $sw.value; return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(row, c); }
    }
  }
}

function at(b, r, c) {
  return tileIn($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(grid(b), r), c);
}

function live(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; {
  const $sw = x;
  switch ($sw.tag) {
    case "Wall": { return false; }
    case "Trace": { return true; }
    default: return true;
  }
} }
    }
  }
}

function liveAt(b, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let q = $sw.value; {
  const $sw = q;
  let qr = $sw.r;
  let qc = $sw.c;
  return live(at(b, qr, qc));
} }
    }
  }
}

function part1$m$apart(a, e, d) {
  return both(not($n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(a, e)), both(not($n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(a, d)), not($n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(e, d))));
}

function given(s, d) {
  return MkKnown(points(s, d));
}

function initCell(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return MkCell(t, None, None, None, None); }
      case "Damaged": { return MkCell(t, None, None, None, None); }
      default: { let s = $sw.s; return MkCell(t, Some(given(s, Up)), Some(given(s, Right)), Some(given(s, Down)), Some(given(s, Left))); }
    }
  }
}

function initLine($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let row = $p0;
    let cells = $p1;
    let $v = cells;
    switch ($v.tag) {
      case "Nil": { let $b = LEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let t = $v.head; let more = $v.tail; let $n = LCell(initCell(t), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = row; $p1 = more; continue; }
    }
  }
}

function initGrid($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { let $b = GEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let row = $v.head; let more = $v.tail; let $n = GRow(initLine(row, row), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function sideK(d, x) {
  {
    const $sw = x;
    let u = $sw.up;
    let ri = $sw.right;
    let dn = $sw.down;
    let le = $sw.left;
    {
      const $sw = d;
      switch ($sw.tag) {
        case "Up": { return u; }
        case "Right": { return ri; }
        case "Down": { return dn; }
        default: return le;
      }
    }
  }
}

function part1$m$across(d, t, facing) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return Some(MkKnown(false)); }
      case "Trace": { return mirrored(d, facing); }
      default: return mirrored(d, facing);
    }
  }
}

function mirrored(d, facing) {
  {
    const $sw = facing;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let k = $sw.value; {
  const $sw = k;
  let v = $sw.v;
  return Some(MkKnown(v));
} }
    }
  }
}

function look(d, old, n) {
  {
    const $sw = old;
    switch ($sw.tag) {
      case "Some": { let k = $sw.value; return Some(k); }
      default: {
  const $sw = n;
  switch ($sw.tag) {
    case "NOff": { return Some(MkKnown(false)); }
    default: { let y = $sw.cell; {
  const $sw = y;
  let t = $sw.tile;
  return part1$m$across(d, t, sideK(opp(d), y));
} }
  }
}
    }
  }
}

function byPair(d, a, ka, e, ke) {
  {
    const $sw = ka;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let k1 = $sw.value; {
  const $sw = ke;
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let k2 = $sw.value; {
  const $sw = k1;
  let v1 = $sw.v;
  {
    const $sw = k2;
    let v2 = $sw.v;
    return samePair(d, a, e, v1, v2);
  }
} }
  }
} }
    }
  }
}

function samePair(d, a, e, v1, v2) {
  if (v1) {
    if (v2) {
      return Some(MkKnown(false));
    } else {
}
    return None;
  } else {
}
  if (v2) {
    return None;
  } else {
}
  return Some(MkKnown(true));
}

function fill(d, own, a, ka, e, ke, f, kf) {
  {
    const $sw = own;
    switch ($sw.tag) {
      case "Some": { let k = $sw.value; return Some(k); }
      default: return orElse(byPair(d, a, ka, e, ke), orElse(byPair(d, a, ka, f, kf), byPair(d, e, ke, f, kf)));
    }
  }
}

function update(x, nu, nr, nd, nl) {
  {
    const $sw = x;
    let t = $sw.tile;
    let u = $sw.up;
    let ri = $sw.right;
    let dn = $sw.down;
    let le = $sw.left;
    return both(live(Some(t)), !((isSome(u) && isSome(ri) && isSome(dn) && isSome(le)))) ? updateLive(t, u, ri, dn, le, nu, nr, nd, nl) : x;
  }
}

function updateLive(t, u, ri, dn, le, nu, nr, nd, nl) {
  return whenTrue(live(Some(t)), (ok) => settle(t, look(Up, u, nu), look(Right, ri, nr), look(Down, dn, nd), look(Left, le, nl)), MkCell(t, u, ri, dn, le));
}

function settle(t, u, ri, dn, le) {
  return MkCell(t, fill(Up, u, Right, ri, Down, dn, Left, le), fill(Right, ri, Up, u, Down, dn, Left, le), fill(Down, dn, Up, u, Right, ri, Left, le), fill(Left, le, Up, u, Right, ri, Down, dn));
}

function rightNb(rest) {
  {
    const $sw = rest;
    switch ($sw.tag) {
      case "LEnd": { return NOff; }
      default: { let y = $sw.cell; return NCell(y); }
    }
  }
}

function upNb(a) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "ATop": { return NOff; }
      default: { let line = $sw.line; {
  const $sw = line;
  switch ($sw.tag) {
    case "LEnd": { return NOff; }
    default: { let y = $sw.cell; return NCell(y); }
  }
} }
    }
  }
}

function upNext(a) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "ATop": { return ATop; }
      default: { let line = $sw.line; {
  const $sw = line;
  switch ($sw.tag) {
    case "LEnd": { return ARow(LEnd); }
    default: { let rest = $sw.rest; return ARow(rest); }
  }
} }
    }
  }
}

function downNb(w) {
  {
    const $sw = w;
    switch ($sw.tag) {
      case "BRow": { let line = $sw.line; {
  const $sw = line;
  switch ($sw.tag) {
    case "LEnd": { return NOff; }
    default: { let y = $sw.cell; return NCell(y); }
  }
} }
      default: return NOff;
    }
  }
}

function downNext(w) {
  {
    const $sw = w;
    switch ($sw.tag) {
      case "BRow": { let line = $sw.line; {
  const $sw = line;
  switch ($sw.tag) {
    case "LEnd": { return BRow(LEnd); }
    default: { let rest = $sw.rest; return BRow(rest); }
  }
} }
      default: return BNone;
    }
  }
}

function fresh(o, n) {
  return isSome(n) ? !isSome(o) : false;
}

function grew(x, y) {
  {
    const $sw = x;
    let u = $sw.up;
    let ri = $sw.right;
    let dn = $sw.down;
    let le = $sw.left;
    {
      const $sw = y;
      let u2 = $sw.up;
      let ri2 = $sw.right;
      let dn2 = $sw.down;
      let le2 = $sw.left;
      return fresh(u, u2) || fresh(ri, ri2) || fresh(dn, dn2) || fresh(le, le2);
    }
  }
}

function sweepLine(line, nl, up, down) {
  {
    const $sw = line;
    switch ($sw.tag) {
      case "LEnd": { return MkSwept(LEnd, false); }
      default: { let x = $sw.cell; let rest = $sw.rest; return sweepOn(x, update(x, upNb(up), rightNb(rest), downNb(down), nl), rest, up, down); }
    }
  }
}

function sweepOn(x, y, rest, up, down) {
  return consCell(y, grew(x, y), sweepLine(rest, NCell(y), upNext(up), downNext(down)));
}

function consCell(y, g, s) {
  {
    const $sw = s;
    let line = $sw.line;
    let ch = $sw.changed;
    return MkSwept(LCell(y, line), g ? true : ch);
  }
}

function part1$m$belowOf(rest) {
  {
    const $sw = rest;
    switch ($sw.tag) {
      case "GEnd": { return BNone; }
      default: { let line = $sw.line; return BRow(line); }
    }
  }
}

function sweepGrid(g, above) {
  {
    const $sw = g;
    switch ($sw.tag) {
      case "GEnd": { return MkSweptG(GEnd, false); }
      default: { let line = $sw.line; let rest = $sw.rest; return sweepRest(sweepLine(line, NOff, above, part1$m$belowOf(rest)), rest); }
    }
  }
}

function sweepRest(s, rest) {
  {
    const $sw = s;
    let line = $sw.line;
    let ch = $sw.changed;
    return consRow(line, ch, sweepGrid(rest, ARow(line)));
  }
}

function consRow(line, ch, s) {
  {
    const $sw = s;
    let g = $sw.grid;
    let ch2 = $sw.changed;
    return MkSweptG(GRow(line, g), ch ? true : ch2);
  }
}

function val(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let k = $sw.value; {
  const $sw = k;
  let v = $sw.v;
  return Some(v);
} }
    }
  }
}

function viewOf(x) {
  {
    const $sw = x;
    let t = $sw.tile;
    let u = $sw.up;
    let ri = $sw.right;
    let dn = $sw.down;
    let le = $sw.left;
    return MkView(t, val(u), val(ri), val(dn), val(le));
  }
}

function viewsL($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let line = $p0;
    let $v = line;
    switch ($v.tag) {
      case "LEnd": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.cell; let rest = $v.rest; let $n = Cons(viewOf(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function viewsG($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "GEnd": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let line = $v.line; let rest = $v.rest; let $n = Cons(viewsL(line), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function side(w, d) {
  {
    const $sw = w;
    let u = $sw.up;
    let ri = $sw.right;
    let dn = $sw.down;
    let le = $sw.left;
    {
      const $sw = d;
      switch ($sw.tag) {
        case "Up": { return u; }
        case "Right": { return ri; }
        case "Down": { return dn; }
        default: return le;
      }
    }
  }
}

function tileV(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let w = $sw.value; {
  const $sw = w;
  let t = $sw.tile;
  return Some(t);
} }
    }
  }
}

function liveV(o) {
  return live(tileV(o));
}

function sideV(o, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let w = $sw.value; return side(w, d); }
    }
  }
}

function isV(o, v) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let u = $sw.value; return eqB(u, v); }
    }
  }
}

function knows(o, d, v) {
  return isV(sideV(o, d), v);
}

function optEq(x, y) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "None": { {
  const $sw = y;
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
} }
      default: { let p = $sw.value; {
  const $sw = y;
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let q = $sw.value; return eqB(p, q); }
  }
} }
    }
  }
}

function expect(l, s) {
  return l ? s : Some(false);
}

function faces(x, dx, y, dy) {
  return implies(liveV(x), optEq(sideV(x, dx), expect(liveV(y), sideV(y, dy))));
}

function part1$m$allDirs(f) {
  return both(f(Up), both(f(Right), both(f(Down), f(Left))));
}

function twoAt(x, y, z) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let p = $sw.value; {
  const $sw = y;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let q = $sw.value; return implies(eqB(p, q), isV(z, not(p))); }
  }
} }
    }
  }
}

function twoOk(w) {
  return part1$m$allDirs((a) => part1$m$allDirs((e) => part1$m$allDirs((d) => implies(part1$m$apart(a, e, d), twoAt(side(w, a), side(w, e), side(w, d))))));
}

function givenOk(w) {
  {
    const $sw = w;
    let t = $sw.tile;
    {
      const $sw = t;
      switch ($sw.tag) {
        case "Wall": { return true; }
        case "Damaged": { return true; }
        default: { let s = $sw.s; return part1$m$allDirs((d) => isV(side(w, d), points(s, d))); }
      }
    }
  }
}

function cellOk(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let w = $sw.value; return both(givenOk(w), twoOk(w)); }
    }
  }
}

function closed(vs) {
  return gridOk(cellOk, faces, vs);
}

function Tiles(b, vs) {
  return "(r : Nat, c : Nat) -> Id<Option<Tile>>(at(b, r, c), tileV(nth2<View>(vs, r, c)))";
}

function views(g) {
  return viewsG(g);
}

function Sound(b, vs) {
  return "(r : Nat, c : Nat, d : :.:..:.:..lib.grid.Dir, v : Bool, IsTrue(knows(nth2<View>(vs, r, c), d, v))) -> Side(b, r, c, d, v)";
}

function Complete(b, vs) {
  return "(r : Nat, c : Nat, d : :.:..:.:..lib.grid.Dir, v : Bool, Side(b, r, c, d, v)) -> IsTrue(knows(nth2<View>(vs, r, c), d, v))";
}

function shapeOf(u, ri, dn, le) {
  return u ? ri ? dn ? None : le ? None : Some(L) : dn ? le ? None : Some(Bar) : le ? Some(J) : None : ri ? dn ? le ? None : Some(F) : le ? Some(Dash) : None : dn ? le ? Some(Seven) : None : None;
}

function hasShape(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let w = $sw.value; {
  const $sw = w;
  let u = $sw.up;
  let ri = $sw.right;
  let dn = $sw.down;
  let le = $sw.left;
  {
    const $sw = u;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let pu = $sw.value; {
  const $sw = ri;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let pr = $sw.value; {
  const $sw = dn;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let pd = $sw.value; {
  const $sw = le;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let pl = $sw.value; return isSome(shapeOf(pu, pr, pd, pl)); }
  }
} }
  }
} }
  }
} }
    }
  }
} }
    }
  }
}

function Shaped(vs) {
  return "(r : Nat, c : Nat) -> IsTrue(hasShape(nth2<View>(vs, r, c)))";
}

function part1$m$certify(g) {
  return whenTrue(closed(views(g)), (ok) => Some(part1$m$MkAnswer(views(g))), None);
}

function base(s) {
  {
    const $sw = s;
    switch ($sw.tag) {
      case "Bar": { return 2n; }
      case "Dash": { return 3n; }
      case "F": { return 5n; }
      case "Seven": { return 7n; }
      case "L": { return 11n; }
      default: return 13n;
    }
  }
}

function timeOf(w) {
  {
    const $sw = w;
    let t = $sw.tile;
    let u = $sw.up;
    let ri = $sw.right;
    let dn = $sw.down;
    let le = $sw.left;
    return !live(Some(t)) ? 0n : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pu = $sw.value; {
  const $sw = ri;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pr = $sw.value; {
  const $sw = dn;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pd = $sw.value; {
  const $sw = le;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pl = $sw.value; {
  const $sw = shapeOf(pu, pr, pd, pl);
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let s = $sw.value; return base(s); }
  }
} }
  }
} }
  }
} }
  }
} }
  }
}))(u);
  }
}

function rowTime($p0, $p1, $p2, $p3) {
  while (true) {
    let row = $p0;
    let r = $p1;
    let c = $p2;
    let acc = $p3;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let w = $v.head; let rest = $v.tail; $p0 = rest; $p1 = r; $p2 = c + 1n; $p3 = acc + timeOf(w) * (1n + r + 1000n * c); continue; }
    }
  }
}

function gridTime($p0, $p1, $p2) {
  while (true) {
    let vs = $p0;
    let r = $p1;
    let acc = $p2;
    let $v = vs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let row = $v.head; let rest = $v.tail; $p0 = rest; $p1 = r + 1n; $p2 = rowTime(row, r, 0n, acc); continue; }
    }
  }
}

function printTime(vs) {
  return gridTime(vs, 0n, 0n);
}

function viewFor(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return MkView(t, None, None, None, None); }
      case "Damaged": { return MkView(t, None, None, None, None); }
      default: { let s = $sw.s; return MkView(t, Some(points(s, Up)), Some(points(s, Right)), Some(points(s, Down)), Some(points(s, Left))); }
    }
  }
}

function rowFor($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $n = Cons(viewFor(t), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

const tinyTime = $irr;

const damagedTime = $irr;

function tileOfChar(ch) {
  return String$whas$wEq.eq(ch, "#") ? Some(Wall) : String$whas$wEq.eq(ch, ".") ? Some(Damaged) : String$whas$wEq.eq(ch, "|") ? Some(Trace(Bar)) : String$whas$wEq.eq(ch, "-") ? Some(Trace(Dash)) : String$whas$wEq.eq(ch, "F") ? Some(Trace(F)) : String$whas$wEq.eq(ch, "7") ? Some(Trace(Seven)) : String$whas$wEq.eq(ch, "L") ? Some(Trace(L)) : String$whas$wEq.eq(ch, "J") ? Some(Trace(J)) : None;
}

function tilesAcc($p0, $p1) {
  while (true) {
    let chars = $p0;
    let acc = $p1;
    let $v = chars;
    switch ($v.tag) {
      case "Nil": { return Some(reverse(acc)); }
      default: { let ch = $v.head; let rest = $v.tail; let $v1 = tileOfChar(ch); switch ($v1.tag) {
  case "None": { return None; }
  default: { let t = $v1.value; $p0 = rest; $p1 = Cons(t, acc); continue; }
} }
    }
  }
}

function rowsAcc($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let lines = $p1;
    let acc = $p2;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return Some(reverse(acc)); }
      default: { let line = $v.head; let rest = $v.tail; let $v1 = tilesAcc(stringSplit(line, ""), Nil); switch ($v1.tag) {
  case "None": { return None; }
  default: { let ts = $v1.value; let $v2 = $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(w, ts); switch ($v2.tag) {
  case "None": { return None; }
  default: { let row = $v2.value; $p0 = w; $p1 = rest; $p2 = Cons(row, acc); continue; }
} }
} }
    }
  }
}

function parseBoard(txt) {
  const body = trim(txt);
  if (isEmptyStr(body)) {
    return Some(MkBoard(Z, VNil));
  } else {
}
  const lines = stringSplit(body, "\n");
  const n = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Z; }
    default: { let first = $sw.head; return lengthNat(stringSplit(first, "")); }
  }
}))(lines);
  {
    const $sw = rowsAcc(n, lines, Nil);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let rows = $sw.value; {
  const $sw = $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, rows);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let square = $sw.value; return Some(MkBoard(n, square)); }
  }
} }
    }
  }
}

function deduce(b) {
  let g = initGrid(grid(b));
  while (true) {
    const s = sweepGrid(g, ATop);
    g = s.grid;
    if (!s.changed) {
      break;
    } else {
}
  }
  return g;
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day09/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: the board is not a square of the eight tile characters"; }
    default: { let b = $sw.value; {
  const $sw = part1$m$certify(deduce(b));
  switch ($sw.tag) {
    case "None": { return "refused: the closure test fails (the board contradicts itself, or the sweeps missed a deduction)"; }
    default: { let answer = $sw.value; return showInt(printTime(answer.vs)); }
  }
} }
  }
}))(parseBoard(txt)));
}

function Choice(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return Done; }
      case "Trace": { return Done; }
      default: return Shape;
    }
  }
}

function repaired(t, ch) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return Wall; }
      case "Trace": { let s = $sw.s; return Trace(s); }
      default: return Trace(ch);
    }
  }
}

function fixRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let fx = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = fx; switch ($v1.tag) {
  default: { let ch = $v1.ch; let more = $v1.rest; let $n = Cons(repaired(t, ch), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function fixGrid($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let fx = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $v1 = fx; switch ($v1.tag) {
  default: { let row = $v1.row; let more = $v1.rest; let $n = Cons(fixRow(ts, row), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function repairOf(b, fx) {
  return fixGrid(grid(b), fx);
}

function joins(o, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let t = $sw.value; {
  const $sw = t;
  switch ($sw.tag) {
    case "Wall": { return false; }
    case "Trace": { let s = $sw.s; return points(s, d); }
    default: return false;
  }
} }
    }
  }
}

function isTrace(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let t = $sw.value; {
  const $sw = t;
  switch ($sw.tag) {
    case "Wall": { return false; }
    case "Trace": { return true; }
    default: return false;
  }
} }
    }
  }
}

function Closed(g) {
  return "(r : Nat, c : Nat, d : :.:..:.:..lib.grid.Dir) -> IsTrue(eqB(joins(nth2<Tile>(g, r, c), d), joins(nbAt<Tile>(g, nb(r, c, d)), opp(d))))";
}

function ways(s) {
  return (points(s, Up) ? 1n : 0n) + (points(s, Right) ? 1n : 0n) + (points(s, Down) ? 1n : 0n) + (points(s, Left) ? 1n : 0n);
}

function Connected(g, r0, c0) {
  return "(r : Nat, c : Nat, IsTrue(isTrace(nth2<Tile>(g, r, c)))) -> Reach(g, r0, c0, r, c)";
}

function spotsRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let ms = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = ms; switch ($v1.tag) {
  case "Nil": { let $n = Cons(MkSpot(t, Unmarked), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ms; continue; }
  default: { let m = $v1.head; let more = $v1.tail; let $n = Cons(MkSpot(t, m), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function spotsOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let ms = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $v1 = ms; switch ($v1.tag) {
  case "Nil": { let $n = Cons(spotsRow(ts, Nil), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ms; continue; }
  default: { let m = $v1.head; let more = $v1.tail; let $n = Cons(spotsRow(ts, m), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function tileS(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let s = $sw.value; {
  const $sw = s;
  let t = $sw.tile;
  return Some(t);
} }
    }
  }
}

function markS(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Unmarked; }
      default: { let s = $sw.value; {
  const $sw = s;
  return $sw.mark;
} }
    }
  }
}

function rank(m) {
  {
    const $sw = m;
    switch ($sw.tag) {
      case "Start": { return BZ; }
      case "Back": { return $sw.k; }
      default: return BZ;
    }
  }
}

function rankS(o) {
  return rank(markS(o));
}

function leads(m, dx, x, y) {
  {
    const $sw = m;
    switch ($sw.tag) {
      case "Start": { return true; }
      case "Back": { let d = $sw.d; let k = $sw.k; return implies($n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(d, dx), both(joins(x, dx), both(isTrace(tileS(y)), binEq(inc(rankS(y)), k)))); }
      default: return true;
    }
  }
}

function meets(x, dx, y, dy) {
  return both(eqB(joins(tileS(x), dx), joins(tileS(y), dy)), leads(markS(x), dx, tileS(x), y));
}

function marked(m) {
  {
    const $sw = m;
    switch ($sw.tag) {
      case "Start": { return true; }
      case "Back": { return true; }
      default: return false;
    }
  }
}

function cellT(o) {
  return implies(isTrace(tileS(o)), marked(markS(o)));
}

function startHere(r0, c0, i, j, s) {
  {
    const $sw = s;
    let m = $sw.mark;
    {
      const $sw = m;
      switch ($sw.tag) {
        case "Start": { return both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(i, r0), $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(j, c0)); }
        case "Back": { return true; }
        default: return true;
      }
    }
  }
}

function startAt(r0, c0) {
  return (i, j, s) => startHere(r0, c0, i, j, s);
}

function loopOk(vs, r0, c0) {
  return both(gridOk(cellT, meets, vs), both(gridIx(startAt(r0, c0), vs), isTrace(tileS(nth2(vs, r0, c0)))));
}

function part2$m$certify(b, fx, ms, r0, c0) {
  return whenTrue(loopOk(spotsOf(repairOf(b, fx), ms), r0, c0), (ok) => Some(part2$m$MkAnswer(fx)), None);
}

function viewsOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $n = Cons(rowFor(ts), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function repairTime(g) {
  return printTime(viewsOf(g));
}

function trow(a, b, c, d, e, f) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Nil))))));
}

const exampleTime = $irr;

const ringBoard = MkBoard(S(S(Z)), VCons(VCons(Damaged, VCons(Damaged, VNil)), VCons(VCons(Damaged, VCons(Damaged, VNil)), VNil)));

const ringFix = RRow(FTile(F, FTile(Seven, FEnd)), RRow(FTile(L, FTile(J, FEnd)), REnd));

const ringMarks = Cons(Cons(Start, Cons(Back(Left, B1(BZ)), Nil)), Cons(Cons(Back(Right, B1(B1(BZ))), Cons(Back(Up, B0(B1(BZ))), Nil)), Nil));

const ringAnswer = part2$m$MkAnswer(ringFix);

const ringTime = $irr;

function dirNum(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return 0n; }
      case "Right": { return 1n; }
      case "Down": { return 2n; }
      default: return 3n;
    }
  }
}

function dirOf(k) {
  return k === 0n ? Up : k === 1n ? Right : k === 2n ? Down : Left;
}

function part2$m$across(n, i, k) {
  const r = ((($a, $b) => $b === 0n ? 0n : $a / $b))(i, n);
  const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, n);
  if (k === 0n) {
    return r === 0n ? -1n : i - n;
  } else {
}
  if (k === 1n) {
    return c === n - 1n ? -1n : i + 1n;
  } else {
}
  if (k === 2n) {
    return r === n - 1n ? -1n : i + n;
  } else {
}
  return c === 0n ? -1n : i - 1n;
}

function facingSide(n, a, b) {
  return part2$m$across(n, a, 0n) === b ? 0n : part2$m$across(n, a, 1n) === b ? 1n : part2$m$across(n, a, 2n) === b ? 2n : part2$m$across(n, a, 3n) === b ? 3n : -1n;
}

function isWall(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return true; }
      case "Trace": { return false; }
      default: return false;
    }
  }
}

function wallAt(st, i) {
  return i < 0n ? true : isWall(arrayGetOr(st.tiles, i, Wall));
}

function stop(st) {
  arraySet(st.state, 0n, 1n);
  return {};
}

function used(st, i) {
  let u = 0n;
  {
    let k = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k + 1n;
      } else {
}
      $forfirst = false;
      if (!((k < 4n))) {
        break;
      } else {
}
      if (arrayGetOr(st.sides, 4n * i + k, 0n) === 1n) {
        u = u + 1n;
      } else {
}
    }
  }
  return u;
}

function put(st, i, k, v) {
  const j = part2$m$across(st.n, i, k);
  const cur = arrayGetOr(st.sides, 4n * i + k, 0n);
  if (cur !== 0n) {
    if (cur !== v) {
      stop(st);
      return {};
    } else {
}
    return {};
  } else {
}
  if (wallAt(st, j)) {
    if (v === 1n) {
      stop(st);
      return {};
    } else {
}
    arraySet(st.sides, 4n * i + k, 2n);
    return {};
  } else {
}
  arraySet(st.sides, 4n * i + k, v);
  arraySet(st.sides, 4n * j + ((($a, $b) => $b === 0n ? 0n : $a % $b))(k + 2n, 4n), v);
  arrayPush(st.work, i);
  arrayPush(st.work, j);
  if (v === 1n) {
    if (used(st, i) > 2n || used(st, j) > 2n) {
      stop(st);
      return {};
    } else {
}
    join(st, i, j);
    return {};
  } else {
}
  return {};
}

function join(st, a, b) {
  const oa = arrayGetOr(st.other, a, a);
  const ob = arrayGetOr(st.other, b, b);
  if (oa === b) {
    if (arrayGetOr(st.size, a, 0n) !== st.live) {
      stop(st);
      return {};
    } else {
}
    arraySet(st.state, 1n, 1n);
    return {};
  } else {
}
  const s = arrayGetOr(st.size, a, 0n) + arrayGetOr(st.size, b, 0n);
  arraySet(st.other, oa, ob);
  arraySet(st.other, ob, oa);
  arraySet(st.size, oa, s);
  arraySet(st.size, ob, s);
  const k = facingSide(st.n, oa, ob);
  if (s < st.live && k >= 0n) {
    if (arrayGetOr(st.sides, 4n * oa + k, 0n) === 0n) {
      put(st, oa, k, 2n);
      return {};
    } else {
}
    return {};
  } else {
}
  return {};
}

function degree(st, i) {
  if (wallAt(st, i)) {
    return {};
  } else {
}
  let u = 0n;
  let open = 0n;
  {
    let k = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k + 1n;
      } else {
}
      $forfirst = false;
      if (!((k < 4n))) {
        break;
      } else {
}
      const v = arrayGetOr(st.sides, 4n * i + k, 0n);
      if (v === 1n) {
        u = u + 1n;
      } else {
}
      if (v === 0n) {
        open = open + 1n;
      } else {
}
    }
  }
  if (u > 2n || u + open < 2n) {
    stop(st);
    return {};
  } else {
}
  if (open > 0n && (u === 2n || u + open === 2n)) {
    {
      let k = 0n;
      let $forfirst = true;
      while (true) {
        if (!$forfirst) {
          k = k + 1n;
        } else {
}
        $forfirst = false;
        if (!((k < 4n))) {
          break;
        } else {
}
        if (arrayGetOr(st.sides, 4n * i + k, 0n) === 0n) {
          put(st, i, k, u === 2n ? 2n : 1n);
        } else {
}
      }
    }
    return {};
  } else {
}
  return {};
}

function propagate(st) {
  while (true) {
    if (!((arrayGetOr(st.state, 0n, 1n) === 0n))) {
      break;
    } else {
}
    {
      const $s = arrayPop(st.work);
      if ($s.tag === "None") {
        break;
      } else {
        {
          const i = $s.value;
          degree(st, i);
        }
      }
    }
  }
  return {};
}

function part2$m$tilesOf(b, cells) {
  const a = arrayFill(cells, Wall);
  let i = 0n;
  {
    let $forcur = grid(b);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const t = $forcur.head;
            $forcur = $forcur.tail;
            {
              arraySet(a, i, t);
              i = i + 1n;
            }
          }
        }
      }
    }
  }
  return a;
}

function solveLoop(b) {
  const n = natToIntAcc(b.n, 0n);
  const cells = n * n;
  const tiles = part2$m$tilesOf(b, cells);
  let $sh4_live = 0n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      if (!isWall(arrayGetOr(tiles, i, Wall))) {
        $sh4_live = $sh4_live + 1n;
      } else {
}
    }
  }
  const sizes = arrayFill(cells, 1n);
  const others = arrayFill(cells, 0n);
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      arraySet(others, i, i);
    }
  }
  const st = MkSolver(n, tiles, arrayFill(4n * cells, 0n), others, sizes, arrayFill(0n, 0n), $sh4_live, arrayFill(2n, 0n));
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      {
        const $s = arrayGetOr(tiles, i, Wall);
        if ($s.tag === "Wall") {
} else {
          if ($s.tag === "Damaged") {
            {
              let k = 0n;
              let $forfirst = true;
              while (true) {
                if (!$forfirst) {
                  k = k + 1n;
                } else {
}
                $forfirst = false;
                if (!((k < 4n))) {
                  break;
                } else {
}
                if (wallAt(st, part2$m$across(n, i, k))) {
                  put(st, i, k, 2n);
                } else {
}
              }
            }
          } else {
            {
              const s = $s.s;
              {
                let k = 0n;
                let $forfirst = true;
                while (true) {
                  if (!$forfirst) {
                    k = k + 1n;
                  } else {
}
                  $forfirst = false;
                  if (!((k < 4n))) {
                    break;
                  } else {
}
                  put(st, i, k, points(s, dirOf(k)) ? 1n : 2n);
                }
              }
            }
          }
        }
      }
    }
  }
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      arrayPush(st.work, i);
    }
  }
  propagate(st);
  if (arrayGetOr(st.state, 0n, 1n) !== 0n) {
    return None;
  } else {
}
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      if (!wallAt(st, i)) {
        {
          let k = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              k = k + 1n;
            } else {
}
            $forfirst = false;
            if (!((k < 4n))) {
              break;
            } else {
}
            if (arrayGetOr(st.sides, 4n * i + k, 0n) === 0n) {
              return None;
            } else {
}
          }
        }
      } else {
}
    }
  }
  return Some(st);
}

function shapeAt(st, i) {
  return shapeOf(arrayGetOr(st.sides, 4n * i, 0n) === 1n, arrayGetOr(st.sides, 4n * i + 1n, 0n) === 1n, arrayGetOr(st.sides, 4n * i + 2n, 0n) === 1n, arrayGetOr(st.sides, 4n * i + 3n, 0n) === 1n);
}

function choose(t, o) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Wall": { return Done; }
      case "Trace": { return Done; }
      default: {
  const $sw = o;
  switch ($sw.tag) {
    case "None": { return Bar; }
    default: return $sw.value;
  }
}
    }
  }
}

function orNone(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Nil; }
      default: return $sw.value;
    }
  }
}

function firstOf(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: return $sw.head;
    }
  }
}

function fixesOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let os = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = FEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $n = FTile(choose(t, firstOf(os)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = rest; $p1 = tailOf(os); continue; }
    }
  }
}

function repairFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let oss = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = REnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $n = RRow(fixesOf(ts, orNone(headOf(oss))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = rest; $p1 = tailOf(oss); continue; }
    }
  }
}

function rowsOf(a, n, d) {
  let rows = Nil;
  {
    let r = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        r = r - 1n;
      } else {
}
      $forfirst = false;
      if (!((r >= 0n))) {
        break;
      } else {
}
      let row = Nil;
      {
        let c = n - 1n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            c = c - 1n;
          } else {
}
          $forfirst = false;
          if (!((c >= 0n))) {
            break;
          } else {
}
          row = Cons(arrayGetOr(a, r * n + c, d), row);
        }
      }
      rows = Cons(row, rows);
    }
  }
  return rows;
}

function marksOf(st, start) {
  const marks = arrayFill(st.n * st.n, Unmarked);
  arraySet(marks, start, Start);
  let prev = -1n;
  let cur = start;
  let k = BZ;
  let steps = 0n;
  while (true) {
    if (!((steps < st.live))) {
      break;
    } else {
}
    let next = -1n;
    let back = 0n;
    {
      let d = 0n;
      let $forfirst = true;
      while (true) {
        if (!$forfirst) {
          d = d + 1n;
        } else {
}
        $forfirst = false;
        if (!((d < 4n))) {
          break;
        } else {
}
        const j = part2$m$across(st.n, cur, d);
        if (next < 0n && arrayGetOr(st.sides, 4n * cur + d, 0n) === 1n && j !== prev) {
          next = j;
          back = ((($a, $b) => $b === 0n ? 0n : $a % $b))(d + 2n, 4n);
        } else {
}
      }
    }
    if (next < 0n || next === start) {
      break;
    } else {
}
    k = inc(k);
    arraySet(marks, next, Back(dirOf(back), k));
    prev = cur;
    cur = next;
    steps = steps + 1n;
  }
  return marks;
}

function firstTrace(st) {
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < st.n * st.n))) {
        break;
      } else {
}
      if (!wallAt(st, i)) {
        return i;
      } else {
}
    }
  }
  return 0n;
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day09/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $s = parseBoard(txt);
    if ($s.tag === "None") {
      ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: the board is not a square of the eight tile characters");
      return {};
    } else {
      {
        const b = $s.value;
        {
          const $s = solveLoop(b);
          if ($s.tag === "None") {
            ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: no single loop found (the board contradicts itself, or the propagation got stuck)");
            return {};
          } else {
            {
              const st = $s.value;
              const shapes = arrayFill(st.n * st.n, None);
              {
                let i = 0n;
                let $forfirst = true;
                while (true) {
                  if (!$forfirst) {
                    i = i + 1n;
                  } else {
}
                  $forfirst = false;
                  if (!((i < st.n * st.n))) {
                    break;
                  } else {
}
                  arraySet(shapes, i, shapeAt(st, i));
                }
              }
              const start = firstTrace(st);
              const fx = repairFrom(grid(b), rowsOf(shapes, st.n, None));
              const ms = rowsOf(marksOf(st, start), st.n, Unmarked);
              ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: the loop test fails"; }
    default: { let answer = $sw.value; return showInt(repairTime(repairOf(b, answer.fx))); }
  }
}))(part2$m$certify(b, fx, ms, intToNat(((($a, $b) => $b === 0n ? 0n : $a / $b))(start, st.n)), intToNat(((($a, $b) => $b === 0n ? 0n : $a % $b))(start, st.n)))));
              return {};
            }
          }
        }
      }
    }
  }
}
part2$m$main();
