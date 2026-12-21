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

const Run = () => "Run";
const MkRun = (height, run) => ({ tag: "MkRun", height, run });

const PathKind = "PathKind";
const Missing = { tag: "Missing" };
const File = { tag: "File" };
const Dir = { tag: "Dir" };
const Other = { tag: "Other" };

const Absurd = "Absurd";

const Truth = "Truth";

const fable$nprop$m$Certified = (p) => "fable:prop.Certified";
const fable$nprop$m$MkCertified = (value) => ({ tag: "fable:prop.MkCertified", value });

const KeyIs = (K) => "KeyIs";
const KeyInt = { tag: "KeyInt" };
const KeyString = { tag: "KeyString" };
const KeyBool = { tag: "KeyBool" };
const KeyInt53 = { tag: "KeyInt53" };

const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$Certified = (p) => ":.:..:.:..lib.prop.Certified";
const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$MkCertified = (value) => ({ tag: ":.:..:.:..lib.prop.MkCertified", value });

const Or = (A, B) => "Or";

const And = (A, B) => "And";

const Decided = (b) => "Decided";
const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const Done = { tag: "Done" };

const NatTri = (a, b) => "NatTri";
const NatTriLt = { tag: "NatTriLt" };
const NatTriEq = { tag: "NatTriEq" };
const NatTriGt = { tag: "NatTriGt" };

const LtOr = (j, m) => "LtOr";
const Below = (h) => ({ tag: "Below", h });
const AtEnd = { tag: "AtEnd" };

const LtCase = (j, m) => "LtCase";
const IsBelow = (h) => ({ tag: "IsBelow", h });
const IsEnd = (e) => ({ tag: "IsEnd", e });

const Elem = (x, xs) => "Elem";

const Distinct = (xs) => "Distinct";

const $n$d$n$d$d$n$d$n$d$dlib$delem$m$From = (f, xs, y) => ":.:..:.:..lib.elem.From";

const Counted = (xs, n) => "Counted";

const Suffix = (xs, t) => "Suffix";

const Listed = (xs) => "Listed";
const MkListed = (i) => ({ tag: "MkListed", i });

const Sub = (ys, xs) => "Sub";

const PickedOne = (xs) => "PickedOne";
const MkPickedOne = (b) => ({ tag: "MkPickedOne", b });

const Picked = (xs) => "Picked";
const MkPicked = (a, b) => ({ tag: "MkPicked", a, b });

const Bits = "Bits";
const BE = { tag: "BE" };
const B0 = (rest) => ({ tag: "B0", rest });
const B1 = (rest) => ({ tag: "B1", rest });

const Name = "Name";
const NEnd = { tag: "NEnd" };
const NCons = (letter, rest) => ({ tag: "NCons", letter, rest });

const Pos = "Pos";
const MkPos = (x, y) => ({ tag: "MkPos", x, y });

const Offset = "Offset";
const Up = (by) => ({ tag: "Up", by });
const Down = (by) => ({ tag: "Down", by });

const Instr = "Instr";
const At = (n, p) => ({ tag: "At", n, p });
const part1$m$From = (n, dx, dy, m) => ({ tag: "part1.From", n, dx, dy, m });
const Between = (n, a, b) => ({ tag: "Between", n, a, b });

const Located = (ins, n, p) => "Located";

const part1$m$Answer = (ins) => "part1.Answer";
const part1$m$MkAnswer = (p) => ({ tag: "part1.MkAnswer", p });

const Pair2 = "Pair2";
const MkPair2 = (x, y) => ({ tag: "MkPair2", x, y });

const Raw = "Raw";
const RAt = (n, x, y) => ({ tag: "RAt", n, x, y });
const RFrom = (n, dx, dy, m) => ({ tag: "RFrom", n, dx, dy, m });
const RBetween = (n, a, b) => ({ tag: "RBetween", n, a, b });

const Line = "Line";
const MkLine = (raw, ins) => ({ tag: "MkLine", raw, ins });

const Plain = "Plain";
const MkPlain = (ids, names, target, srcA, srcB, placed, px, py, reason, order) => ({ tag: "MkPlain", ids, names, target, srcA, srcB, placed, px, py, reason, order });

const Derived = (ins) => "Derived";
const MkDerived = (n, p) => ({ tag: "MkDerived", n, p });

const Found = (ins, n) => "Found";
const MkFound = (p) => ({ tag: "MkFound", p });

const Tree = "Tree";
const Leaf = { tag: "Leaf" };
const Node = (left, key, val, right) => ({ tag: "Node", left, key, val, right });

const Item = "Item";
const MkItem = (key, val) => ({ tag: "MkItem", key, val });

const Axis = "Axis";
const Across = { tag: "Across" };
const Upward = { tag: "Upward" };

const Term = "Term";
const MkTerm = (n, plus, minus) => ({ tag: "MkTerm", n, plus, minus });

const Entry = (ins) => "Entry";
const MkEntry = (i, p, q) => ({ tag: "MkEntry", i, p, q });

const part2$m$Answer = (ins, x) => "part2.Answer";
const part2$m$MkAnswer = (v) => ({ tag: "part2.MkAnswer", v });

const Rat = "Rat";
const MkRat = (num, den) => ({ tag: "MkRat", num, den });

const Elim = "Elim";
const MkElim = (piv, order, clash) => ({ tag: "MkElim", piv, order, clash });

const System = "System";
const MkSystem = (ids, names, lhs, rx, ry) => ({ tag: "MkSystem", ids, names, lhs, rx, ry });

const Weights = "Weights";
const MkWeights = (w, scale) => ({ tag: "MkWeights", w, scale });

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

function singleton(x) {
  return Cons(x, Nil);
}

function replicate($p0, $p1) {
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

function isEmpty(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: return false;
    }
  }
}

function length(xs) {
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

function head(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; return Some(h); }
    }
  }
}

function tail(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let t = $sw.tail; return Some(t); }
    }
  }
}

function last($p0) {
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

function nth($p0, $p1) {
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

function map($p0, $p1) {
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
  return concat(map(f, xs));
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

function foldr(f, z, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return z; }
      default: { let h = $sw.head; let t = $sw.tail; return f(h, foldr(f, z, t)); }
    }
  }
}

function foldl($p0, $p1, $p2) {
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
  return foldl((acc, x) => $d$Append$A.append(acc, x), z, xs);
}

function sum(xs) {
  return foldl((a, b) => a + b, 0n, xs);
}

function product(xs) {
  return foldl((a, b) => a * b, 1n, xs);
}

function any($p0, $p1) {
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

function all($p0, $p1) {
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
  return length(filter(p, xs));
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

function take($p0, $p1) {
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

function drop($p0, $p1) {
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

function takeNat($p0, $p1) {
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

function dropNat($p0, $p1) {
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

function zip(xs, ys) {
  return zipWith((a, b) => MkPair(a, b), xs, ys);
}

function zipWith($p0, $p1, $p2) {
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
  return MkPair(map(fst, ps), map(snd, ps));
}

function elem($d$Eq$A, x, xs) {
  return any((y) => $d$Eq$A.eq(x, y), xs);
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

function without($d$Eq$A, xs, ys) {
  return filter((x) => !elem($d$Eq$A, x, ys), xs);
}

function overlaps($d$Eq$A, xs, ys) {
  return any((x) => elem($d$Eq$A, x, ys), xs);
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

function sort($d$Ord$A, xs) {
  return sortBy((a, b) => $d$Ord$A.cmp(a, b), xs);
}

function sortBy(c, xs) {
  return mergeRuns(c, pushRuns(c, xs, Nil), Nil);
}

function pushRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let xs = $p1;
    let stack = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return stack; }
      default: { let h = $v.head; let t = $v.tail; $p0 = c; $p1 = t; $p2 = carryRun(c, MkRun(0n, Cons(h, Nil)), stack); continue; }
    }
  }
}

function mergeRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let stack = $p1;
    let acc = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = c; $p1 = rest; $p2 = mergeBy(c, r.run, acc); continue; }
    }
  }
}

function carryRun($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let r = $p1;
    let stack = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return Cons(r, Nil); }
      default: { let top = $v.head; let rest = $v.tail; if (top.height === r.height) {
  $p0 = c;
  $p1 = MkRun(r.height + 1n, mergeBy(c, top.run, r.run));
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

function mergeBy($p0, $p1, $p2) {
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
      default: { let h = $sw.head; let t = $sw.tail; return Some(foldl((m, x) => $d$Ord$A.cmp(x, m) > 0n ? x : m, h, t)); }
    }
  }
}

function minimum($d$Ord$A, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; let t = $sw.tail; return Some(foldl((m, x) => $d$Ord$A.cmp(x, m) < 0n ? x : m, h, t)); }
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
  return "[" + (joinWith(", ", map((x) => $d$Show$A.show(x), xs)) + "]");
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
  return k === 0n ? Missing : k === 1n ? File : k === 2n ? Dir : Other;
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

function fable$nint$m$parseInt(s) {
  return s.charAt(Number(0n)) === "-" ? optionMap((n) => 0n - n, fable$nint$m$parseDigits(s, 1n, BigInt(s.length) - 1n)) : fable$nint$m$parseDigits(s, 0n, BigInt(s.length));
}

function fable$nint$m$parseDigits(s, i, rem) {
  return rem <= 0n ? None : fable$nint$m$parseDigitsAcc(s, i, rem, 0n);
}

function fable$nint$m$parseDigitsAcc($p0, $p1, $p2, $p3) {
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

function fable$nint$m$min(a, b) {
  return b < a ? b : a;
}

function fable$nint$m$max(a, b) {
  return a < b ? b : a;
}

function fable$nint$m$emod(a, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) < 0n ? ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) + abs(d) : ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d);
}

function fable$nint$m$ediv(a, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) < 0n ? d < 0n ? ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d) + 1n : ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d) - 1n : ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d);
}

function pow(base, k) {
  return k <= 0n ? 1n : base * pow(base, k - 1n);
}

function intToOpt(i) {
  return i < 0n ? None : Some(i);
}

function fable$nint$m$parseUnsigned(s) {
  {
    const $sw = fable$nint$m$parseInt(s);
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

function fable$nint$m$isqrt(n) {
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

const HashKey = (K) => "{ keyIs : () -> KeyIs(K) }";

const Int$whas$wHashKey = { keyIs: () => KeyInt };

const String$whas$wHashKey = { keyIs: () => KeyString };

const Bool$whas$wHashKey = { keyIs: () => KeyBool };

const Int53$whas$wHashKey = { keyIs: () => KeyInt53 };

function hashMapNew($d$HashKey$K) {
  return new Map();
}

function hashMapSize($d$HashKey$K, m) {
  return BigInt(m.size);
}

function hashMapHas($d$HashKey$K, m, k) {
  return ((($x1, $x2, $x3, $x4) => $x1.has($x2) ? $x3($x1.get($x2)) : $x4))(m, k, (v) => true, false);
}

function hashMapGet($d$HashKey$K, m, k) {
  return ((($x1, $x2, $x3, $x4) => $x1.has($x2) ? $x3($x1.get($x2)) : $x4))(m, k, (v) => Some(v), None);
}

function hashMapGetOr($d$HashKey$K, m, k, d) {
  return ((($x1, $x2, $x3, $x4) => $x1.has($x2) ? $x3($x1.get($x2)) : $x4))(m, k, (v) => v, d);
}

function hashMapSet($d$HashKey$K, m, k, v) {
  return ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(m, k, v);
}

function hashMapDelete($d$HashKey$K, m, k) {
  return m.delete(k);
}

function hashMapKeys($d$HashKey$K, m) {
  return reverse(((($x1, $x2, $x3) => {
  let $x4 = $x2;
  $x1.forEach(($x5, $x6) => {
  $x4 = $x3($x4, $x6);
});
  return $x4;
}))(m, Nil, (acc, k) => Cons(k, acc)));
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

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseInt(s) {
  return s.charAt(Number(0n)) === "-" ? optionMap((n) => 0n - n, $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseDigits(s, 1n, BigInt(s.length) - 1n)) : $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseDigits(s, 0n, BigInt(s.length));
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseDigits(s, i, rem) {
  return rem <= 0n ? None : $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseDigitsAcc(s, i, rem, 0n);
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseDigitsAcc($p0, $p1, $p2, $p3) {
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

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$min(a, b) {
  return b < a ? b : a;
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$max(a, b) {
  return a < b ? b : a;
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(a, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) < 0n ? ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) + abs(d) : ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d);
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$ediv(a, d) {
  return ((($a, $b) => $b === 0n ? 0n : $a % $b))(a, d) < 0n ? d < 0n ? ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d) + 1n : ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d) - 1n : ((($a, $b) => $b === 0n ? 0n : $a / $b))(a, d);
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$isqrt(n) {
  return n < 2n ? n : newton(n, n, ((($a, $b) => $b === 0n ? 0n : $a / $b))(n + 1n, 2n));
}

function newton($p0, $p1, $p2) {
  while (true) {
    let n = $p0;
    let x = $p1;
    let y = $p2;
    if (y >= x) {
      return x;
    } else {
      $p0 = n;
      $p1 = y;
      $p2 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(y + ((($a, $b) => $b === 0n ? 0n : $a / $b))(n, y), 2n);
      continue;
    }
  }
}

function isqrtF(n, fuel) {
  return n < 2n ? n : newtonF(n, n, ((($a, $b) => $b === 0n ? 0n : $a / $b))(n + 1n, 2n), fuel);
}

function newtonF($p0, $p1, $p2, $p3) {
  while (true) {
    let n = $p0;
    let x = $p1;
    let y = $p2;
    let f = $p3;
    let $v = f;
    switch ($v.tag) {
      case "Z": { return x; }
      default: { let g = $v.pred; if (y >= x) {
  return x;
} else {
  $p0 = n;
  $p1 = y;
  $p2 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(y + ((($a, $b) => $b === 0n ? 0n : $a / $b))(n, y), 2n);
  $p3 = g;
  continue;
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

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$dbl(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: { let p = $sw.pred; return S(S($n$d$n$d$d$n$d$n$d$dlib$dnat$m$dbl(p))); }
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

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$half($p0) {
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

function apart($p0, $p1) {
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

function toInt(b) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "BE": { return 0n; }
      case "B0": { let r = $sw.rest; return 2n * toInt(r); }
      default: { let r = $sw.rest; return 2n * toInt(r) + 1n; }
    }
  }
}

function bit(c) {
  return c ? 1n : 0n;
}

function bitsEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BE": { let $v1 = b; switch ($v1.tag) {
  case "BE": { return true; }
  case "B0": { return false; }
  default: return false;
} }
      case "B0": { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { return false; }
  case "B0": { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
  default: return false;
} }
      default: { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { return false; }
  case "B0": { return false; }
  default: { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(r) {
  {
    const $sw = r;
    switch ($sw.tag) {
      case "BE": { return BE; }
      case "B0": { return B0(r); }
      default: return B0(r);
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd(r) {
  return B1(r);
}

function succ($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "BE": { let $b = B1(BE); if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      case "B0": { let $b = B1($v.rest); if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let x = $v.rest; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = x; continue; }
    }
  }
}

function add($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let c = $p2;
    let $v = a;
    switch ($v.tag) {
      case "BE": { if (c) {
  let $b = succ(b);
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $b = b;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
      case "B0": { let x = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { if (c) {
  let $b = succ(a);
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.rest; if (c) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} else {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, false));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
  default: { let y = $v1.rest; if (c) {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, true));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
} }
      default: { let x = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { if (c) {
  let $b = succ(a);
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.rest; if (c) {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, true));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
  default: { let y = $v1.rest; if (c) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, true));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
} }
    }
  }
}

function mapB(f, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let r = $sw.value; return Some(f(r)); }
    }
  }
}

function pred(a) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "BE": { return None; }
      case "B0": { let x = $sw.rest; return mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, pred(x)); }
      default: { let x = $sw.rest; return Some($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(x)); }
    }
  }
}

function sub(x, m, b) {
  {
    const $sw = m;
    switch ($sw.tag) {
      case "BE": { return b ? pred(x) : Some(x); }
      case "B0": { let y = $sw.rest; {
  const $sw = x;
  switch ($sw.tag) {
    case "BE": { return None; }
    case "B0": { let u = $sw.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, true)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, false)); }
    default: { let u = $sw.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, false)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, false)); }
  }
} }
      default: { let y = $sw.rest; {
  const $sw = x;
  switch ($sw.tag) {
    case "BE": { return None; }
    case "B0": { let u = $sw.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, true)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, true)); }
    default: { let u = $sw.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, true)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, false)); }
  }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dbits$m$half(w) {
  {
    const $sw = w;
    switch ($sw.tag) {
      case "BE": { return Some(BE); }
      case "B0": { let r = $sw.rest; return Some(r); }
      default: return None;
    }
  }
}

function SubOk(x, k, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Done; }
      default: { let r = $sw.value; return Id(toInt(r) + k, x); }
    }
  }
}

function HalfOk(w, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Done; }
      default: { let r = $sw.value; return Id(2n * toInt(r), w); }
    }
  }
}

function Means(v, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Done; }
      default: { let r = $sw.value; return Id(toInt(r), v); }
    }
  }
}

function bitsOfFuel($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let fuel = $p1;
    let $v = fuel;
    switch ($v.tag) {
      case "Z": { let $b = BE; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let f = $v.pred; if (v === 0n) {
  let $b = BE;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  if (((($a, $b) => $b === 0n ? 0n : $a % $b))(v, 2n) === 1n) {
    let $n = B1(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.rest = $n;
    }
    $t = $n;
    $p0 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, 2n);
    $p1 = f;
    continue;
  } else {
    let $n = B0(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.rest = $n;
    }
    $t = $n;
    $p0 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, 2n);
    $p1 = f;
    continue;
  }
} }
    }
  }
}

const fuel64 = intToNat(64n);

function bitsOf(v) {
  return v < 0n ? None : readsAs(v, bitsOfFuel(v, fuel64));
}

function readsAs(v, b) {
  return toInt(b) === v ? Some(b) : None;
}

function bitsCmp($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BE": { let $v1 = b; switch ($v1.tag) {
  case "BE": { return 0n; }
  case "B0": { return 0n - 1n; }
  default: return 0n - 1n;
} }
      case "B0": { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { return 1n; }
  case "B0": { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
  default: return 0n - 1n;
} }
      default: { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { return 1n; }
  case "B0": { return 1n; }
  default: { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
} }
    }
  }
}

const fuel5 = intToNat(5n);

function nameEq(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "NEnd": { {
  const $sw = b;
  switch ($sw.tag) {
    case "NEnd": { return true; }
    default: return false;
  }
} }
      default: { let k = $sw.letter; let r = $sw.rest; {
  const $sw = b;
  switch ($sw.tag) {
    case "NEnd": { return false; }
    default: { let l = $sw.letter; let s = $sw.rest; return both(bitsEq(k, l), nameEq(r, s)); }
  }
} }
    }
  }
}

function posEq(a, b) {
  return both(bitsEq(a.x, b.x), bitsEq(a.y, b.y));
}

function target(i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { return $sw.n; }
      case "part1.From": { return $sw.n; }
      default: return $sw.n;
    }
  }
}

function move(x, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { let k = $sw.by; return Some(add(x, k, false)); }
      default: { let k = $sw.by; return sub(x, k, false); }
    }
  }
}

function part1$m$shift(q, dx, dy) {
  {
    const $sw = move(q.x, dx);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let x = $sw.value; {
  const $sw = move(q.y, dy);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let y = $sw.value; return Some(MkPos(x, y)); }
  }
} }
    }
  }
}

function halfway(a, b) {
  {
    const $sw = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$half(add(a.x, b.x, false));
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let x = $sw.value; {
  const $sw = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$half(add(a.y, b.y, false));
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let y = $sw.value; return Some(MkPos(x, y)); }
  }
} }
    }
  }
}

function value(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { let k = $sw.by; return toInt(k); }
      default: { let k = $sw.by; return 0n - toInt(k); }
    }
  }
}

function pt(x, y) {
  return MkPos(bitsOfFuel(x, fuel64), bitsOfFuel(y, fuel64));
}

const workedSteps = $irr;

function holds(o, p) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let r = $sw.value; return posEq(r, p); }
    }
  }
}

const shovel = nameOf("SHOVEL");

function Unique(ins, p) {
  return "(q : Pos, Located(ins, shovel, q)) -> Id<Pos>(q, p)";
}

function sourcesIn(rel, i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { return true; }
      case "part1.From": { let m = $sw.m; return rel(m); }
      default: { let a = $sw.a; let b = $sw.b; return both(rel(a), rel(b)); }
    }
  }
}

function settlesBy(on, s) {
  {
    const $sw = s;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let r = $sw.value; return holds(on, r); }
    }
  }
}

function settlesFrom(on, om, dx, dy) {
  {
    const $sw = om;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let q = $sw.value; return settlesBy(on, part1$m$shift(q, dx, dy)); }
    }
  }
}

function settlesBetween(on, oa, ob) {
  {
    const $sw = oa;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let qa = $sw.value; {
  const $sw = ob;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let qb = $sw.value; return settlesBy(on, halfway(qa, qb)); }
  }
} }
    }
  }
}

function settles(m, i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { let n = $sw.n; let p = $sw.p; return holds(m(n), p); }
      case "part1.From": { let n = $sw.n; let dx = $sw.dx; let dy = $sw.dy; let k = $sw.m; return settlesFrom(m(n), m(k), dx, dy); }
      default: { let n = $sw.n; let a = $sw.a; let b = $sw.b; return settlesBetween(m(n), m(a), m(b)); }
    }
  }
}

function closedAt(rel, m, i) {
  return implies(rel(target(i)), both(sourcesIn(rel, i), settles(m, i)));
}

function allClosed($p0, $p1, $p2) {
  while (true) {
    let rel = $p0;
    let m = $p1;
    let ins = $p2;
    let $v = ins;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let i = $v.head; let rest = $v.tail; if (closedAt(rel, m, i)) {
  $p0 = rel;
  $p1 = m;
  $p2 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function part1$m$coordinates(a) {
  return showInt(toInt(a.p.x)) + ("," + showInt(toInt(a.p.y)));
}

function lettersOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { let $b = NEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $n = NCons(bitsOfFuel(((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let k = $sw.value; return k >= 65n && k <= 90n ? k - 64n : 0n; }
  }
}))(stringCodeAt(c, 0n)), fuel5), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function nameOf(s) {
  return lettersOf(stringSplit(s, ""));
}

function nameText(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "NEnd": { return ""; }
      default: { let l = $sw.letter; let rest = $sw.rest; return ((($sw) => {
  switch ($sw.tag) {
    case "None": { return "?"; }
    default: return $sw.value;
  }
}))(stringFromCode(toInt(l) + 64n)) + nameText(rest); }
    }
  }
}

function parseName(s) {
  return !isEmptyStr(s) && capitals(stringSplit(s, "")) && String$whas$wEq.eq(nameText(nameOf(s)), s) ? Some(nameOf(s)) : None;
}

function capitals($p0) {
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let c = $v.head; let rest = $v.tail; if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let k = $sw.value; return k >= 65n && k <= 90n; }
  }
}))(stringCodeAt(c, 0n))) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function signed(s) {
  {
    const $sw = stringSplit(s, "");
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let c = $sw.head; let rest = $sw.tail; return String$whas$wEq.eq(c, "+") ? $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(joinWith("", rest)) : String$whas$wEq.eq(c, "-") ? negOpt($n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(joinWith("", rest))) : None; }
    }
  }
}

function negOpt(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let v = $sw.value; return Some(0n - v); }
    }
  }
}

function pairOf(s, one) {
  {
    const $sw = stringSplit(s, ",");
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let a = $sw.head; let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let b = $sw.head; let more = $sw.tail; {
  const $sw = more;
  switch ($sw.tag) {
    case "Cons": { return None; }
    default: {
  const $sw = one(a);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let x = $sw.value; {
  const $sw = one(b);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let y = $sw.value; return Some(MkPair2(x, y)); }
  }
} }
  }
}
  }
} }
  }
} }
    }
  }
}

function offsetOf(v) {
  return v < 0n ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let k = $sw.value; return Some(Down(k)); }
  }
}))(bitsOf(0n - v)) : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let k = $sw.value; return Some(Up(k)); }
  }
}))(bitsOf(v));
}

function rawOf(ws) {
  {
    const $sw = ws;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let w0 = $sw.head; let r0 = $sw.tail; {
  const $sw = r0;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let w1 = $sw.head; let r1 = $sw.tail; return !String$whas$wEq.eq(w1, "is") ? None : ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let w2 = $sw.head; let r2 = $sw.tail; {
  const $sw = r2;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let w3 = $sw.head; let r3 = $sw.tail; {
  const $sw = r3;
  switch ($sw.tag) {
    case "Nil": { return String$whas$wEq.eq(w2, "at") ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let v = $sw.value; return Some(RAt(w0, v.x, v.y)); }
  }
}))(pairOf(w3, $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned)) : None; }
    default: { let w4 = $sw.head; let r4 = $sw.tail; {
  const $sw = r4;
  switch ($sw.tag) {
    case "Nil": { return String$whas$wEq.eq(w3, "from") ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let v = $sw.value; return Some(RFrom(w0, v.x, v.y, w4)); }
  }
}))(pairOf(w2, signed)) : None; }
    default: { let w5 = $sw.head; let r5 = $sw.tail; {
  const $sw = r5;
  switch ($sw.tag) {
    case "Nil": { return String$whas$wEq.eq(w2, "between") && String$whas$wEq.eq(w4, "and") ? Some(RBetween(w0, w3, w5)) : None; }
    default: return None;
  }
} }
  }
} }
  }
} }
  }
} }
  }
}))(r1); }
  }
} }
    }
  }
}

function instrOf(r) {
  {
    const $sw = r;
    switch ($sw.tag) {
      case "RAt": { let n = $sw.n; let x = $sw.x; let y = $sw.y; {
  const $sw = parseName(n);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let nn = $sw.value; {
  const $sw = bitsOf(x);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let bx = $sw.value; {
  const $sw = bitsOf(y);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let by = $sw.value; return Some(At(nn, MkPos(bx, by))); }
  }
} }
  }
} }
  }
} }
      case "RFrom": { let n = $sw.n; let dx = $sw.dx; let dy = $sw.dy; let m = $sw.m; {
  const $sw = parseName(n);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let nn = $sw.value; {
  const $sw = parseName(m);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let mm = $sw.value; {
  const $sw = offsetOf(dx);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let ox = $sw.value; {
  const $sw = offsetOf(dy);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let oy = $sw.value; return Some(part1$m$From(nn, ox, oy, mm)); }
  }
} }
  }
} }
  }
} }
  }
} }
      default: { let n = $sw.n; let a = $sw.a; let b = $sw.b; {
  const $sw = parseName(n);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let nn = $sw.value; {
  const $sw = parseName(a);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let aa = $sw.value; {
  const $sw = parseName(b);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let bb = $sw.value; return Some(Between(nn, aa, bb)); }
  }
} }
  }
} }
  }
} }
    }
  }
}

function lineOf(s) {
  {
    const $sw = rawOf(stringSplit(s, " "));
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let r = $sw.value; {
  const $sw = instrOf(r);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let i = $sw.value; return Some(MkLine(r, i)); }
  }
} }
    }
  }
}

function parseLines($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return Some(reverse(acc)); }
      default: { let s = $v.head; let rest = $v.tail; if (isEmptyStr(trim(s))) {
  $p0 = rest;
  $p1 = acc;
  continue;
} else {
  let $v1 = lineOf(trim(s));
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let l = $v1.value; $p0 = rest; $p1 = Cons(l, acc); continue; }
  }
} }
    }
  }
}

function instrs($p0, $p1) {
  while (true) {
    let ls = $p0;
    let acc = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return reverse(acc); }
      default: { let l = $v.head; let rest = $v.tail; $p0 = rest; $p1 = Cons(l.ins, acc); continue; }
    }
  }
}

function idOf(ids, names, s) {
  {
    const $s = hashMapGet(String$whas$wHashKey, ids, s);
    if ($s.tag === "Some") {
      const k = $s.value;
      return k;
    } else {
      {
        const k = arrayLength(names);
        hashMapSet(String$whas$wHashKey, ids, s, k);
        arrayPush(names, s);
        return k;
      }
    }
  }
}

function fire(p, raw, k) {
  const t = arrayGetOr(p.target, k, 0n);
  if (arrayGetOr(p.placed, t, false)) {
    return false;
  } else {
}
  const a = arrayGetOr(p.srcA, k, 0n);
  const b = arrayGetOr(p.srcB, k, 0n);
  const ax = arrayGetOr(p.px, a, 0n);
  const ay = arrayGetOr(p.py, a, 0n);
  const bx = arrayGetOr(p.px, b, 0n);
  const by = arrayGetOr(p.py, b, 0n);
  {
    const $s = raw;
    if ($s.tag === "RAt") {
      const n = $s.n;
      const x = $s.x;
      const y = $s.y;
      return place(p, t, k, x, y);
    } else {
      if ($s.tag === "RFrom") {
        const n = $s.n;
        const dx = $s.dx;
        const dy = $s.dy;
        const m = $s.m;
        return place(p, t, k, ax + dx, ay + dy);
      } else {
        {
          const n = $s.n;
          const an = $s.a;
          const bn = $s.b;
          if (((($a, $b) => $b === 0n ? 0n : $a % $b))(ax + bx, 2n) !== 0n || ((($a, $b) => $b === 0n ? 0n : $a % $b))(ay + by, 2n) !== 0n) {
            return false;
          } else {
}
          return place(p, t, k, ((($a, $b) => $b === 0n ? 0n : $a / $b))(ax + bx, 2n), ((($a, $b) => $b === 0n ? 0n : $a / $b))(ay + by, 2n));
        }
      }
    }
  }
}

function place(p, t, k, x, y) {
  arraySet(p.placed, t, true);
  arraySet(p.px, t, x);
  arraySet(p.py, t, y);
  arraySet(p.reason, t, k);
  arrayPush(p.order, t);
  return true;
}

function locate(raws) {
  const ids = hashMapNew(String$whas$wHashKey);
  const names = arrayNew();
  const n = arrayLength(raws);
  const $sh4_target = arrayFill(n, 0n);
  const srcA = arrayFill(n, 0n);
  const srcB = arrayFill(n, 0n);
  const pending = arrayFill(n, 0n);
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
      {
        const $s = arrayGetOr(raws, k, RAt("", 0n, 0n));
        if ($s.tag === "RAt") {
          const t = $s.n;
          const x = $s.x;
          const y = $s.y;
          arraySet($sh4_target, k, idOf(ids, names, t));
        } else {
          if ($s.tag === "RFrom") {
            const t = $s.n;
            const dx = $s.dx;
            const dy = $s.dy;
            const m = $s.m;
            arraySet($sh4_target, k, idOf(ids, names, t));
            const a = idOf(ids, names, m);
            arraySet(srcA, k, a);
            arraySet(srcB, k, a);
            arraySet(pending, k, 1n);
          } else {
            {
              const t = $s.n;
              const an = $s.a;
              const bn = $s.b;
              arraySet($sh4_target, k, idOf(ids, names, t));
              const a = idOf(ids, names, an);
              const b = idOf(ids, names, bn);
              arraySet(srcA, k, a);
              arraySet(srcB, k, b);
              arraySet(pending, k, a === b ? 1n : 2n);
            }
          }
        }
      }
    }
  }
  const $sh8_count = arrayLength(names);
  const waiting = arrayFill($sh8_count, Nil);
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
      {
        const $s = arrayGetOr(raws, k, RAt("", 0n, 0n));
        if ($s.tag === "RAt") {
          const t = $s.n;
          const x = $s.x;
          const y = $s.y;
        } else {
          if ($s.tag === "RFrom") {
            const t = $s.n;
            const dx = $s.dx;
            const dy = $s.dy;
            const m = $s.m;
            const a = arrayGetOr(srcA, k, 0n);
            arraySet(waiting, a, Cons(k, arrayGetOr(waiting, a, Nil)));
          } else {
            {
              const t = $s.n;
              const an = $s.a;
              const bn = $s.b;
              const a = arrayGetOr(srcA, k, 0n);
              const b = arrayGetOr(srcB, k, 0n);
              arraySet(waiting, a, Cons(k, arrayGetOr(waiting, a, Nil)));
              if (b !== a) {
                arraySet(waiting, b, Cons(k, arrayGetOr(waiting, b, Nil)));
              } else {
}
            }
          }
        }
      }
    }
  }
  const p = MkPlain(ids, names, $sh4_target, srcA, srcB, arrayFill($sh8_count, false), arrayFill($sh8_count, 0n), arrayFill($sh8_count, 0n), arrayFill($sh8_count, 0n - 1n), arrayNew());
  const ready = arrayNew();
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
      if (arrayGetOr(pending, k, 0n) === 0n) {
        arrayPush(ready, k);
      } else {
}
    }
  }
  while (true) {
    {
      const $s = arrayPop(ready);
      if ($s.tag === "None") {
        break;
      } else {
        {
          const k = $s.value;
          if (fire(p, arrayGetOr(raws, k, RAt("", 0n, 0n)), k)) {
            const t = arrayGetOr($sh4_target, k, 0n);
            {
              let $forcur = arrayGetOr(waiting, t, Nil);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const w = $forcur.head;
                $forcur = $forcur.tail;
                {
                  const left = arrayGetOr(pending, w, 0n) - 1n;
                  arraySet(pending, w, left);
                  if (left === 0n) {
                    arrayPush(ready, w);
                  } else {
}
                }
              }
            }
          } else {
}
        }
      }
    }
  }
  return p;
}

function expect(want, s) {
  return whenTrue(nameEq(s.n, want), (ok) => Some(MkFound(s.p)), None);
}

function viaFrom(n, dx, dy, m, start) {
  {
    const $sw = part1$m$shift(start.p, dx, dy);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let p = $sw.value; return whenTrue(holds(part1$m$shift(start.p, dx, dy), p), (ok) => Some(MkDerived(n, p)), None); }
    }
  }
}

function viaBetween(n, a, b, left, right) {
  {
    const $sw = halfway(left.p, right.p);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let p = $sw.value; return whenTrue(holds(halfway(left.p, right.p), p), (ok) => Some(MkDerived(n, p)), None); }
    }
  }
}

function deriveAll(p, listed) {
  const memo = arrayFill(arrayLength(p.names), None);
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < arrayLength(p.order)))) {
        break;
      } else {
}
      const t = arrayGetOr(p.order, j, 0n);
      const k = arrayGetOr(p.reason, t, 0n - 1n);
      {
        const $s = arrayGet(listed, k);
        if ($s.tag === "None") {
} else {
          {
            const l = $s.value;
            arraySet(memo, t, deriveBy(l, arrayGetOr(memo, arrayGetOr(p.srcA, k, 0n), None), arrayGetOr(memo, arrayGetOr(p.srcB, k, 0n), None)));
          }
        }
      }
    }
  }
  return memo;
}

function deriveBy(l, sa, sb) {
  {
    const $sw = l;
    let i = $sw.i;
    return deriveFrom(i, sa, sb);
  }
}

function deriveFrom(i, sa, sb) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { let n = $sw.n; let q = $sw.p; return Some(MkDerived(n, q)); }
      case "part1.From": { let n = $sw.n; let dx = $sw.dx; let dy = $sw.dy; let m = $sw.m; {
  const $sw = sa;
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let s = $sw.value; {
  const $sw = expect(m, s);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let start = $sw.value; return viaFrom(n, dx, dy, m, start); }
  }
} }
  }
} }
      default: { let n = $sw.n; let a = $sw.a; let b = $sw.b; {
  const $sw = sa;
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let s = $sw.value; {
  const $sw = sb;
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let r = $sw.value; {
  const $sw = expect(a, s);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let left = $sw.value; {
  const $sw = expect(b, r);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let right = $sw.value; return viaBetween(n, a, b, left, right); }
  }
} }
  }
} }
  }
} }
  }
} }
    }
  }
}

function nameCmp($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "NEnd": { let $v1 = b; switch ($v1.tag) {
  case "NEnd": { return 0n; }
  default: return 0n - 1n;
} }
      default: { let k = $v.letter; let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "NEnd": { return 1n; }
  default: { let l = $v1.letter; let s = $v1.rest; if (bitsCmp(k, l) !== 0n) {
  return bitsCmp(k, l);
} else {
  $p0 = r;
  $p1 = s;
  continue;
} }
} }
    }
  }
}

function entry($p0, $p1) {
  while (true) {
    let t = $p0;
    let n = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Leaf": { return None; }
      default: { let l = $v.left; let key = $v.key; let v = $v.val; let r = $v.right; if (nameCmp(n, key) < 0n) {
  $p0 = l;
  $p1 = n;
  continue;
} else {
  if (nameCmp(n, key) > 0n) {
    $p0 = r;
    $p1 = n;
    continue;
  } else {
    return Some(v);
  }
} }
    }
  }
}

function relevantIn(t, n) {
  {
    const $sw = entry(t, n);
    switch ($sw.tag) {
      case "None": { return false; }
      default: return true;
    }
  }
}

function pointIn(t, n) {
  {
    const $sw = entry(t, n);
    switch ($sw.tag) {
      case "None": { return None; }
      default: return $sw.value;
    }
  }
}

function build(items, lo, hi) {
  if (lo >= hi) {
    return Leaf;
  } else {
}
  const mid = ((($a, $b) => $b === 0n ? 0n : $a / $b))(lo + hi, 2n);
  {
    const $s = arrayGetOr(items, mid, MkItem(NEnd, None));
    {
      const key = $s.key;
      const v = $s.val;
      return Node(build(items, lo, mid), key, v, build(items, mid + 1n, hi));
    }
  }
}

function modelOf(p, raws, start) {
  const $sh3_count = arrayLength(p.names);
  const n = arrayLength(raws);
  const byTarget = arrayFill($sh3_count, Nil);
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
      const t = arrayGetOr(p.target, k, 0n);
      arraySet(byTarget, t, Cons(k, arrayGetOr(byTarget, t, Nil)));
    }
  }
  const seen = arrayFill($sh3_count, false);
  const todo = arrayNew();
  const items = arrayNew();
  arraySet(seen, start, true);
  arrayPush(todo, start);
  let ok = true;
  while (true) {
    {
      const $s = arrayPop(todo);
      if ($s.tag === "None") {
        break;
      } else {
        {
          const t = $s.value;
          const name = nameOf(arrayGetOr(p.names, t, ""));
          if (arrayGetOr(p.placed, t, false)) {
            {
              const $s = bitsOf(arrayGetOr(p.px, t, 0n));
              if ($s.tag === "None") {
                ok = false;
              } else {
                {
                  const x = $s.value;
                  {
                    const $s = bitsOf(arrayGetOr(p.py, t, 0n));
                    if ($s.tag === "None") {
                      ok = false;
                    } else {
                      {
                        const y = $s.value;
                        arrayPush(items, MkItem(name, Some(MkPos(x, y))));
                      }
                    }
                  }
                }
              }
            }
          } else {
            arrayPush(items, MkItem(name, None));
          }
          {
            let $forcur = arrayGetOr(byTarget, t, Nil);
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const k = $forcur.head;
              $forcur = $forcur.tail;
              {
                {
                  let $forcur = sourcesOf(arrayGetOr(raws, k, RAt("", 0n, 0n)), arrayGetOr(p.srcA, k, 0n), arrayGetOr(p.srcB, k, 0n));
                  while (true) {
                    if ($forcur.tag === "Nil") {
                      break;
                    } else {
}
                    const s = $forcur.head;
                    $forcur = $forcur.tail;
                    {
                      if (!arrayGetOr(seen, s, false)) {
                        arraySet(seen, s, true);
                        arrayPush(todo, s);
                      } else {
}
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  if (!ok) {
    return None;
  } else {
}
  arraySortBy((u, v) => nameCmp(u.key, v.key), items);
  return Some(build(items, 0n, arrayLength(items)));
}

function sourcesOf(r, a, b) {
  {
    const $sw = r;
    switch ($sw.tag) {
      case "RAt": { return Nil; }
      case "RFrom": { return Cons(a, Nil); }
      default: return Cons(a, Cons(b, Nil));
    }
  }
}

function part1$m$certify(ins, t, d) {
  return whenTrue(allClosed((n) => relevantIn(t, n), (n) => pointIn(t, n), ins), (closed) => whenTrue(relevantIn(t, shovel), (rs) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let f = $sw.value; return Some(part1$m$MkAnswer(f.p)); }
  }
}))(expect(shovel, d)), None), None);
}

function part1$m$solve(txt) {
  {
    const $s = parseLines(stringSplit(txt, "\n"), Nil);
    if ($s.tag === "None") {
      return "refused: a line is not an instruction the program can read";
    } else {
      {
        const lines = $s.value;
        const ins = instrs(lines, Nil);
        const raws = arrayNew();
        {
          let $forcur = lines;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const l = $forcur.head;
            $forcur = $forcur.tail;
            {
              arrayPush(raws, l.raw);
            }
          }
        }
        const p = locate(raws);
        const listed = arrayFromList(reverse(listedAll(ins, Nil)));
        const memo = deriveAll(p, listed);
        {
          const $s = hashMapGet(String$whas$wHashKey, p.ids, "SHOVEL");
          if ($s.tag === "None") {
            return "refused: no instruction mentions the SHOVEL";
          } else {
            {
              const s = $s.value;
              {
                const $s = arrayGetOr(memo, s, None);
                if ($s.tag === "None") {
                  return "refused: no derivation of the SHOVEL";
                } else {
                  {
                    const d = $s.value;
                    {
                      const $s = modelOf(p, raws, s);
                      if ($s.tag === "None") {
                        return "refused: a relevant location has a negative coordinate";
                      } else {
                        {
                          const t = $s.value;
                          {
                            const $s = part1$m$certify(ins, t, d);
                            if ($s.tag === "None") {
                              return "refused: no certificate (the closure test or the SHOVEL's name check fails; the instructions may contradict each other)";
                            } else {
                              {
                                const answer = $s.value;
                                return part1$m$coordinates(answer);
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day07/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part1$m$solve(txt));
}

function Step(mul) {
  return "(j : Nat, v : Int) -> Id<Int>(mul(S(j), v), v+mul(j, v))";
}

function Zero(mul) {
  return "(v : Int) -> Id<Int>(mul(Z, v), 0)";
}

function times(k, v) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "Z": { return 0n; }
      default: { let j = $sw.pred; return v + times(j, v); }
    }
  }
}

function Cancel(mul) {
  return "(k : Nat, d : Int, Id<Int>(mul(S(k), d), 0)) -> Id<Int>(d, 0)";
}

function coord(ax, p) {
  {
    const $sw = ax;
    switch ($sw.tag) {
      case "Across": { return p.x; }
      default: return p.y;
    }
  }
}

function at(ax, w, n) {
  return toInt(coord(ax, w(n)));
}

function fits(w, i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { let n = $sw.n; let p = $sw.p; return posEq(w(n), p); }
      case "part1.From": { let n = $sw.n; let dx = $sw.dx; let dy = $sw.dy; let m = $sw.m; return holds(part1$m$shift(w(m), dx, dy), w(n)); }
      default: { let n = $sw.n; let a = $sw.a; let b = $sw.b; return holds(halfway(w(a), w(b)), w(n)); }
    }
  }
}

function allFit(w, ins) {
  {
    const $sw = ins;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: { let i = $sw.head; let rest = $sw.tail; return both(fits(w, i), allFit(w, rest)); }
    }
  }
}

function Forced(ins, x, v) {
  return "(ax : Axis, w : (Name) -> Pos, IsTrue(allFit(w, ins))) -> Id<Int>(at(ax, w, x), toInt(coord(ax, v)))";
}

function termVal(mul, ax, w, t) {
  {
    const $sw = t;
    let n = $sw.n;
    let a = $sw.plus;
    let b = $sw.minus;
    return mul(a, at(ax, w, n)) - mul(b, at(ax, w, n));
  }
}

function evalTerms(mul, ax, w, ts) {
  {
    const $sw = ts;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let t = $sw.head; let rest = $sw.tail; return termVal(mul, ax, w, t) + evalTerms(mul, ax, w, rest); }
    }
  }
}

function termsOf(i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { let n = $sw.n; return Cons(MkTerm(n, S(Z), Z), Nil); }
      case "part1.From": { let n = $sw.n; let m = $sw.m; return Cons(MkTerm(n, S(Z), Z), Cons(MkTerm(m, Z, S(Z)), Nil)); }
      default: { let n = $sw.n; let a = $sw.a; let b = $sw.b; return Cons(MkTerm(n, S(S(Z)), Z), Cons(MkTerm(a, Z, S(Z)), Cons(MkTerm(b, Z, S(Z)), Nil))); }
    }
  }
}

function offsetOn(ax, dx, dy) {
  {
    const $sw = ax;
    switch ($sw.tag) {
      case "Across": { return dx; }
      default: return dy;
    }
  }
}

function konst(ax, i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "At": { let p = $sw.p; return 0n - toInt(coord(ax, p)); }
      case "part1.From": { let dx = $sw.dx; let dy = $sw.dy; return 0n - value(offsetOn(ax, dx, dy)); }
      default: return 0n;
    }
  }
}

function pairUp(ox, oy) {
  {
    const $sw = ox;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let x = $sw.value; {
  const $sw = oy;
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let y = $sw.value; return Some(MkPos(x, y)); }
  }
} }
    }
  }
}

function pick(ax, ox, oy) {
  {
    const $sw = ax;
    switch ($sw.tag) {
      case "Across": { return ox; }
      default: return oy;
    }
  }
}

function reduce($p0, $p1, $p2) {
  while (true) {
    let n = $p0;
    let a = $p1;
    let b = $p2;
    let $v = a;
    switch ($v.tag) {
      case "Z": { return MkTerm(n, Z, b); }
      default: { let i = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return MkTerm(n, a, Z); }
  default: { let j = $v1.pred; $p0 = n; $p1 = i; $p2 = j; continue; }
} }
    }
  }
}

function insertAt($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let a = $p1;
    let b = $p2;
    let acc = $p3;
    let $v = acc;
    switch ($v.tag) {
      case "Nil": { let $b = Cons(MkTerm(n, a, b), Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let rest = $v.tail; let $v1 = h; switch ($v1.tag) {
  default: { let m = $v1.n; let c = $v1.plus; let d = $v1.minus; if (nameEq(m, n)) {
  let $b = keep(reduce(m, natAdd(c, a), natAdd(d, b)), rest);
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $n = Cons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = n;
  $p1 = a;
  $p2 = b;
  $p3 = rest;
  continue;
} }
} }
    }
  }
}

function keep(t, rest) {
  {
    const $sw = t;
    let a = $sw.plus;
    let b = $sw.minus;
    {
      const $sw = a;
      switch ($sw.tag) {
        case "Z": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return rest; }
    default: return Cons(t, rest);
  }
} }
        default: return Cons(t, rest);
      }
    }
  }
}

function insertTerm(t, acc) {
  {
    const $sw = t;
    let n = $sw.n;
    let a = $sw.plus;
    let b = $sw.minus;
    return insertAt(n, a, b, acc);
  }
}

function scaleTerm(p, q, t) {
  {
    const $sw = t;
    let n = $sw.n;
    let a = $sw.plus;
    let b = $sw.minus;
    return MkTerm(n, natAdd(natMul(p, a), natMul(q, b)), natAdd(natMul(p, b), natMul(q, a)));
  }
}

function addAll($p0, $p1, $p2, $p3) {
  while (true) {
    let p = $p0;
    let q = $p1;
    let ts = $p2;
    let acc = $p3;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let t = $v.head; let rest = $v.tail; $p0 = p; $p1 = q; $p2 = rest; $p3 = insertTerm(scaleTerm(p, q, t), acc); continue; }
    }
  }
}

function fitsAll($p0, $p1) {
  while (true) {
    let w = $p0;
    let es = $p1;
    let $v = es;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; let $v1 = e; switch ($v1.tag) {
  default: { let i = $v1.i; if (fits(w, i)) {
  $p0 = w;
  $p1 = rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function combine($p0, $p1) {
  while (true) {
    let es = $p0;
    let acc = $p1;
    let $v = es;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let e = $v.head; let rest = $v.tail; let $v1 = e; switch ($v1.tag) {
  default: { let i = $v1.i; let p = $v1.p; let q = $v1.q; $p0 = rest; $p1 = addAll(p, q, termsOf(i), acc); continue; }
} }
    }
  }
}

function constOf(mul, ax, ins, es) {
  {
    const $sw = es;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let e = $sw.head; let rest = $sw.tail; {
  const $sw = e;
  let i = $sw.i;
  let p = $sw.p;
  let q = $sw.q;
  return mul(p, konst(ax, i)) - mul(q, konst(ax, i)) + constOf(mul, ax, ins, rest);
} }
    }
  }
}

function onlyAt($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let c = $p1;
    let ts = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(c, Z); }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = t; switch ($v1.tag) {
  default: { let n = $v1.n; let a = $v1.plus; let b = $v1.minus; if ($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(a, b)) {
  $p0 = x;
  $p1 = c;
  $p2 = rest;
  continue;
} else {
  return both(nameEq(n, x), both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(b, Z), both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(a, c), onlyAt(x, Z, rest))));
} }
} }
    }
  }
}

function ForcedBy(ins, used, x, v) {
  return "(ax : Axis, w : (Name) -> Pos, IsTrue(fitsAll(ins, w, used))) -> Id<Int>(at(ax, w, x), toInt(coord(ax, v)))";
}

function Scaled(mul, ins, used, x, c, v) {
  return "(ax : Axis, w : (Name) -> Pos, IsTrue(fitsAll(ins, w, used))) -> Id<Int>(mul(c, at(ax, w, x)-toInt(coord(ax, v))), 0)";
}

function certified(ins, used, x, k, v) {
  return part2$m$MkAnswer(v);
}

function part2$m$coordinates(a) {
  return showInt(toInt(a.v.x)) + ("," + showInt(toInt(a.v.y)));
}

function letter(k) {
  return NCons(bitsOfFuel(k, fuel5), NEnd);
}

const exA = letter(1n);

const exB = letter(2n);

const exC = letter(3n);

const exX = letter(24n);

function up(k) {
  return Up(bitsOfFuel(k, fuel64));
}

const exIns = Cons(At(exA, pt(10n, 4n)), Cons(Between(exB, exA, exC), Cons(part1$m$From(exC, up(6n), up(2n), exB), Cons(Between(exX, exC, exA), Nil))));

const exEntries = Cons(MkEntry(At(exA, pt(10n, 4n)), S(S(Z)), Z), Cons(MkEntry(Between(exB, exA, exC), S(Z), Z), Cons(MkEntry(part1$m$From(exC, up(6n), up(2n), exB), S(S(Z)), Z), Cons(MkEntry(Between(exX, exC, exA), S(Z), Z), Nil))));

function exWorld(n) {
  return nameEq(n, exA) ? pt(10n, 4n) : nameEq(n, exB) ? pt(16n, 6n) : nameEq(n, exC) ? pt(22n, 8n) : pt(16n, 6n);
}

const exAnswer = certified(exIns, exEntries, exX, S(Z), pt(16n, 6n));

const exReadOut = $irr;

function rat(n, d) {
  return ratBy(d < 0n ? 0n - n : n, d < 0n ? 0n - d : d, gcd(n, d));
}

function ratBy(n, d, g) {
  return g === 0n ? MkRat(0n, 1n) : MkRat(((($a, $b) => $b === 0n ? 0n : $a / $b))(n, g), ((($a, $b) => $b === 0n ? 0n : $a / $b))(d, g));
}

function ratSub(a, b) {
  return rat(a.num * b.den - b.num * a.den, a.den * b.den);
}

function ratMul(a, b) {
  return rat(a.num * b.num, a.den * b.den);
}

function ratDiv(a, b) {
  return rat(a.num * b.den, a.den * b.num);
}

function ratInt(v) {
  return MkRat(v, 1n);
}

const ratZero = MkRat(0n, 1n);

function store(d, k, v) {
  if (v.num === 0n) {
    const gone = hashMapDelete(Int$whas$wHashKey, d, k);
    return {};
  } else {
}
  hashMapSet(Int$whas$wHashKey, d, k, v);
  return {};
}

function bump(d, k, v) {
  return store(d, k, ratSub(hashMapGetOr(Int$whas$wHashKey, d, k, ratZero), ratInt(0n - v)));
}

function axpy(d, c, r) {
  {
    let $forcur = hashMapKeys(Int$whas$wHashKey, r);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        store(d, k, ratSub(hashMapGetOr(Int$whas$wHashKey, d, k, ratZero), ratMul(c, hashMapGetOr(Int$whas$wHashKey, r, k, ratZero))));
      }
    }
  }
}

function copyRow(r) {
  const d = hashMapNew(Int$whas$wHashKey);
  {
    let $forcur = hashMapKeys(Int$whas$wHashKey, r);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        hashMapSet(Int$whas$wHashKey, d, k, hashMapGetOr(Int$whas$wHashKey, r, k, ratZero));
      }
    }
  }
  return d;
}

function choosePivot(d, fills) {
  let best = 0n - 1n;
  let unit = false;
  let fill = 0n;
  {
    let $forcur = hashMapKeys(Int$whas$wHashKey, d);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (k >= 0n) {
          const c = hashMapGetOr(Int$whas$wHashKey, d, k, ratZero);
          const u = c.den === 1n && (c.num === 1n || c.num === 0n - 1n);
          const f = hashMapGetOr(Int$whas$wHashKey, fills, k, 0n);
          if (best < 0n || u && !unit || (u ? unit : !unit) && (f < fill || f === fill && k < best)) {
            best = k;
            unit = u;
            fill = f;
          } else {
}
        } else {
}
      }
    }
  }
  return best;
}

function use(uses, fills, k, u) {
  hashMapSet(Int$whas$wHashKey, uses, k, Cons(u, hashMapGetOr(Int$whas$wHashKey, uses, k, Nil)));
  hashMapSet(Int$whas$wHashKey, fills, k, hashMapGetOr(Int$whas$wHashKey, fills, k, 0n) + 1n);
}

function eliminate(rows) {
  const piv = hashMapNew(Int$whas$wHashKey);
  const uses = hashMapNew(Int$whas$wHashKey);
  const fills = hashMapNew(Int$whas$wHashKey);
  const order = arrayNew();
  let clash = 0n;
  const n = arrayLength(rows);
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
      {
        const $s = arrayGet(rows, i);
        if ($s.tag === "None") {
} else {
          {
            const row = $s.value;
            const d = copyRow(row);
            {
              let $forcur = hashMapKeys(Int$whas$wHashKey, row);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const v = $forcur.head;
                $forcur = $forcur.tail;
                {
                  if (v >= 0n) {
                    {
                      const $s = hashMapGet(Int$whas$wHashKey, piv, v);
                      if ($s.tag === "None") {
} else {
                        {
                          const pr = $s.value;
                          {
                            const $s = hashMapGet(Int$whas$wHashKey, d, v);
                            if ($s.tag === "None") {
} else {
                              {
                                const c = $s.value;
                                axpy(d, c, pr);
                              }
                            }
                          }
                        }
                      }
                    }
                  } else {
}
                }
              }
            }
            const $sh10_pick = choosePivot(d, fills);
            if ($sh10_pick < 0n) {
              {
                const $s = hashMapKeys(Int$whas$wHashKey, d);
                if ($s.tag === "Nil") {
} else {
                  {
                    const k = $s.head;
                    const more = $s.tail;
                    clash = clash + 1n;
                  }
                }
              }
            } else {
              const c = hashMapGetOr(Int$whas$wHashKey, d, $sh10_pick, ratZero);
              {
                let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const k = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    hashMapSet(Int$whas$wHashKey, d, k, ratDiv(hashMapGetOr(Int$whas$wHashKey, d, k, ratZero), c));
                  }
                }
              }
              {
                let $forcur = hashMapGetOr(Int$whas$wHashKey, uses, $sh10_pick, Nil);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const u = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    {
                      const $s = hashMapGet(Int$whas$wHashKey, piv, u);
                      if ($s.tag === "None") {
} else {
                        {
                          const pr = $s.value;
                          {
                            const $s = hashMapGet(Int$whas$wHashKey, pr, $sh10_pick);
                            if ($s.tag === "None") {
} else {
                              {
                                const cc = $s.value;
                                {
                                  let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                                  while (true) {
                                    if ($forcur.tag === "Nil") {
                                      break;
                                    } else {
}
                                    const k = $forcur.head;
                                    $forcur = $forcur.tail;
                                    {
                                      if (k >= 0n && !hashMapHas(Int$whas$wHashKey, pr, k)) {
                                        use(uses, fills, k, u);
                                      } else {
}
                                    }
                                  }
                                }
                                axpy(pr, cc, d);
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
              {
                let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const k = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    if (k >= 0n && k !== $sh10_pick) {
                      use(uses, fills, k, $sh10_pick);
                    } else {
}
                  }
                }
              }
              hashMapSet(Int$whas$wHashKey, piv, $sh10_pick, d);
              arrayPush(order, $sh10_pick);
            }
          }
        }
      }
    }
  }
  return MkElim(piv, order, clash);
}

function systemOf(raws) {
  const ids = hashMapNew(String$whas$wHashKey);
  const names = arrayNew();
  const n = arrayLength(raws);
  const lhs = arrayNew();
  const rx = arrayFill(n, 0n);
  const ry = arrayFill(n, 0n);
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
      const d = hashMapNew(Int$whas$wHashKey);
      {
        const $s = arrayGetOr(raws, k, RAt("", 0n, 0n));
        if ($s.tag === "RAt") {
          const t = $s.n;
          const x = $s.x;
          const y = $s.y;
          bump(d, idOf(ids, names, t), 1n);
          arraySet(rx, k, x);
          arraySet(ry, k, y);
        } else {
          if ($s.tag === "RFrom") {
            const t = $s.n;
            const dx = $s.dx;
            const dy = $s.dy;
            const m = $s.m;
            bump(d, idOf(ids, names, t), 1n);
            bump(d, idOf(ids, names, m), 0n - 1n);
            arraySet(rx, k, dx);
            arraySet(ry, k, dy);
          } else {
            {
              const t = $s.n;
              const a = $s.a;
              const b = $s.b;
              bump(d, idOf(ids, names, t), 2n);
              bump(d, idOf(ids, names, a), 0n - 1n);
              bump(d, idOf(ids, names, b), 0n - 1n);
            }
          }
        }
      }
      arrayPush(lhs, d);
    }
  }
  return MkSystem(ids, names, lhs, rx, ry);
}

function weightsFor(sys, x) {
  const n = arrayLength(sys.lhs);
  const $sh3_count = arrayLength(sys.names);
  const cols = arrayNew();
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < $sh3_count))) {
        break;
      } else {
}
      arrayPush(cols, hashMapNew(Int$whas$wHashKey));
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
      if (!((i < n))) {
        break;
      } else {
}
      {
        const $s = arrayGet(sys.lhs, i);
        if ($s.tag === "None") {
} else {
          {
            const d = $s.value;
            {
              let $forcur = hashMapKeys(Int$whas$wHashKey, d);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const k = $forcur.head;
                $forcur = $forcur.tail;
                {
                  {
                    const $s = arrayGet(cols, k);
                    if ($s.tag === "None") {
} else {
                      {
                        const col = $s.value;
                        hashMapSet(Int$whas$wHashKey, col, i, hashMapGetOr(Int$whas$wHashKey, d, k, ratZero));
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  hashMapSet(Int$whas$wHashKey, arrayGetOr(cols, x, hashMapNew(Int$whas$wHashKey)), 0n - 1n, ratInt(1n));
  const e = eliminate(cols);
  if (e.clash > 0n) {
    return None;
  } else {
}
  let scale = 1n;
  {
    let $forcur = arrayToList(e.order);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const v = $forcur.head;
      $forcur = $forcur.tail;
      {
        scale = lcm(scale, rhsOf(e, v, 0n - 1n).den);
      }
    }
  }
  const w = arrayFill(n, 0n);
  {
    let $forcur = arrayToList(e.order);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const v = $forcur.head;
      $forcur = $forcur.tail;
      {
        const r = rhsOf(e, v, 0n - 1n);
        arraySet(w, v, r.num * ((($a, $b) => $b === 0n ? 0n : $a / $b))(scale, r.den));
      }
    }
  }
  return Some(MkWeights(w, scale));
}

function rhsOf(e, v, key) {
  {
    const $s = hashMapGet(Int$whas$wHashKey, e.piv, v);
    if ($s.tag === "None") {
      return ratZero;
    } else {
      {
        const row = $s.value;
        return hashMapGetOr(Int$whas$wHashKey, row, key, ratZero);
      }
    }
  }
}

function valueOf(e, v, key, f) {
  {
    const $s = hashMapGet(Int$whas$wHashKey, e.piv, v);
    if ($s.tag === "None") {
      return arrayGetOr(f, v, ratZero);
    } else {
      {
        const row = $s.value;
        let acc = hashMapGetOr(Int$whas$wHashKey, row, key, ratZero);
        {
          let $forcur = hashMapKeys(Int$whas$wHashKey, row);
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const k = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (k >= 0n && k !== v) {
                acc = ratSub(acc, ratMul(hashMapGetOr(Int$whas$wHashKey, row, k, ratZero), arrayGetOr(f, k, ratZero)));
              } else {
}
            }
          }
        }
        return acc;
      }
    }
  }
}

function fractional(e, key, f) {
  let bad = 0n - 1n;
  {
    let $forcur = arrayToList(e.order);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const v = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (bad < 0n && valueOf(e, v, key, f).den !== 1n) {
          bad = v;
        } else {
}
      }
    }
  }
  return bad;
}

function lever(e, v) {
  let g = 0n - 1n;
  {
    const $s = hashMapGet(Int$whas$wHashKey, e.piv, v);
    if ($s.tag === "None") {
      return g;
    } else {
      {
        const row = $s.value;
        {
          let $forcur = hashMapKeys(Int$whas$wHashKey, row);
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const k = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (g < 0n && k >= 0n && k !== v && hashMapGetOr(Int$whas$wHashKey, row, k, ratZero).den !== 1n) {
                g = k;
              } else {
}
            }
          }
        }
        return g;
      }
    }
  }
}

function settle(e, key, f) {
  let rounds = 0n;
  let done = false;
  let stuck = false;
  while (true) {
    if (!((!done && !stuck && rounds < 1000n))) {
      break;
    } else {
}
    rounds = rounds + 1n;
    const bad = fractional(e, key, f);
    if (bad < 0n) {
      done = true;
    } else {
      const g = lever(e, bad);
      if (g < 0n) {
        stuck = true;
      } else {
        let tries = 0n;
        let whole = false;
        while (true) {
          if (!((!whole && tries < 64n))) {
            break;
          } else {
}
          tries = tries + 1n;
          arraySet(f, g, ratSub(arrayGetOr(f, g, ratZero), ratInt(0n - 1n)));
          whole = valueOf(e, bad, key, f).den === 1n;
        }
        if (!whole) {
          stuck = true;
        } else {
}
      }
    }
  }
  return done;
}

const freeAt = 12000n;

function equations(sys, ws, all, inUse) {
  const n = arrayLength(sys.lhs);
  const rows = arrayNew();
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
      if (all || arrayGetOr(ws.w, i, 0n) !== 0n) {
        {
          const $s = arrayGet(sys.lhs, i);
          if ($s.tag === "None") {
} else {
            {
              const d = $s.value;
              const r = copyRow(d);
              {
                let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const k = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    arraySet(inUse, k, true);
                  }
                }
              }
              store(r, 0n - 1n, ratInt(arrayGetOr(sys.rx, i, 0n)));
              store(r, 0n - 2n, ratInt(arrayGetOr(sys.ry, i, 0n)));
              arrayPush(rows, r);
            }
          }
        }
      } else {
}
    }
  }
  return rows;
}

function consistent(sys) {
  return eliminate(equations(sys, MkWeights(arrayNew(), 1n), true, arrayFill(arrayLength(sys.names), false))).clash === 0n;
}

function worldOf(sys, ws) {
  const $sh2_count = arrayLength(sys.names);
  const inUse = arrayFill($sh2_count, false);
  const rows = equations(sys, ws, false, inUse);
  const e = eliminate(rows);
  if (e.clash > 0n) {
    return None;
  } else {
}
  const fx = arrayFill($sh2_count, ratInt(freeAt));
  const fy = arrayFill($sh2_count, ratInt(freeAt));
  if (!settle(e, 0n - 1n, fx) || !settle(e, 0n - 2n, fy)) {
    return None;
  } else {
}
  const items = arrayNew();
  let ok = true;
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < $sh2_count))) {
        break;
      } else {
}
      if (arrayGetOr(inUse, j, false)) {
        const vx = valueOf(e, j, 0n - 1n, fx);
        const vy = valueOf(e, j, 0n - 2n, fy);
        {
          const $s = vx.den === 1n ? bitsOf(vx.num) : None;
          if ($s.tag === "None") {
            ok = false;
          } else {
            {
              const bx = $s.value;
              {
                const $s = vy.den === 1n ? bitsOf(vy.num) : None;
                if ($s.tag === "None") {
                  ok = false;
                } else {
                  {
                    const by = $s.value;
                    arrayPush(items, MkItem(nameOf(arrayGetOr(sys.names, j, "")), Some(MkPos(bx, by))));
                  }
                }
              }
            }
          }
        }
      } else {
}
    }
  }
  if (!ok) {
    return None;
  } else {
}
  arraySortBy((u, v) => nameCmp(u.key, v.key), items);
  return Some(build(items, 0n, arrayLength(items)));
}

function placeIn(t, n) {
  {
    const $sw = pointIn(t, n);
    switch ($sw.tag) {
      case "None": { return MkPos(BE, BE); }
      default: return $sw.value;
    }
  }
}

function natOf(v) {
  return v > 0n ? intToNat(v) : Z;
}

function entriesOf(listed, ws) {
  let acc = Nil;
  const n = arrayLength(ws.w);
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
      const c = arrayGetOr(ws.w, i, 0n);
      if (c !== 0n) {
        {
          const $s = arrayGet(listed, i);
          if ($s.tag === "None") {
} else {
            {
              const l = $s.value;
              {
                const $s = l;
                {
                  const ii = $s.i;
                  acc = Cons(MkEntry(ii, natOf(c), natOf(0n - c)), acc);
                }
              }
            }
          }
        }
      } else {
}
    }
  }
  return acc;
}

function certifyAt(ins, x, es, k, t) {
  return whenTrue(fitsAll((n) => placeIn(t, n), es), (fit0) => whenTrue(onlyAt(x, S(k), combine(es, Nil)), (only) => Some(certified(ins, es, x, k, placeIn(t, x))), None), None);
}

function part2$m$solve(txt, target) {
  {
    const $s = parseLines(stringSplit(txt, "\n"), Nil);
    if ($s.tag === "None") {
      return "refused: a line is not an instruction the program can read";
    } else {
      {
        const lines = $s.value;
        const ins = instrs(lines, Nil);
        const raws = arrayNew();
        {
          let $forcur = lines;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const l = $forcur.head;
            $forcur = $forcur.tail;
            {
              arrayPush(raws, l.raw);
            }
          }
        }
        const sys = systemOf(raws);
        {
          const $s = parseName(target);
          if ($s.tag === "None") {
            return "refused: the target is not a name";
          } else {
            {
              const x = $s.value;
              {
                const $s = hashMapGet(String$whas$wHashKey, sys.ids, target);
                if ($s.tag === "None") {
                  return "refused: no instruction mentions " + target;
                } else {
                  {
                    const xid = $s.value;
                    if (!consistent(sys)) {
                      return "refused: the instructions contradict each other";
                    } else {
}
                    {
                      const $s = weightsFor(sys, xid);
                      if ($s.tag === "None") {
                        return target + " is not pinned down: the instructions leave it free to move";
                      } else {
                        {
                          const ws = $s.value;
                          {
                            const $s = worldOf(sys, ws);
                            if ($s.tag === "None") {
                              return "refused: no world in natural numbers found for the instructions used";
                            } else {
                              {
                                const t = $s.value;
                                const listed = arrayFromList(reverse(listedAll(ins, Nil)));
                                const es = entriesOf(listed, ws);
                                {
                                  const $s = certifyAt(ins, x, es, intToNat(ws.scale - 1n), t);
                                  if ($s.tag === "None") {
                                    return "refused: no certificate (the combination does not cancel, or the world does not fit)";
                                  } else {
                                    {
                                      const answer = $s.value;
                                      return part2$m$coordinates(answer);
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day07/input";
  }
}))(argv);
  const $sh2_target = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "X";
  }
} }
    default: return "X";
  }
}))(argv);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$solve(txt, $sh2_target));
}
part2$m$main();
