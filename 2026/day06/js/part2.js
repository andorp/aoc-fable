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

const Certified = (p) => "Certified";
const MkCertified = (value) => ({ tag: "MkCertified", value });

const Dec = (b) => "Dec";
const Yes = { tag: "Yes" };
const No = { tag: "No" };

const NatTri = (a, b) => "NatTri";
const NatTriLt = { tag: "NatTriLt" };
const NatTriEq = { tag: "NatTriEq" };
const NatTriGt = { tag: "NatTriGt" };

const Decision = () => "Decision";
const Proven = (proof) => ({ tag: "Proven", proof });
const Refuted = (refute) => ({ tag: "Refuted", refute });

const DecEq = () => "DecEq";
const MkDecEq = (same, decideEq) => ({ tag: "MkDecEq", same, decideEq });

const Semigroup = () => "Semigroup";
const MkSemigroup = (combine) => ({ tag: "MkSemigroup", combine });

const Monoid = () => "Monoid";
const MkMonoid = (semi, unit) => ({ tag: "MkMonoid", semi, unit });

const LawfulMonoid = () => "LawfulMonoid";
const MkLawfulMonoid = (base) => ({ tag: "MkLawfulMonoid", base });

const IntAx = "IntAx";
const MkIntAx = { tag: "MkIntAx" };

const Tri = (a, b) => "Tri";
const TriLt = { tag: "TriLt" };
const TriEq = { tag: "TriEq" };
const TriGt = { tag: "TriGt" };

const IntView = "IntView";
const NonNeg = (n) => ({ tag: "NonNeg", n });
const NegSuc = (n) => ({ tag: "NegSuc", n });

const IntViewOf = (a) => "IntViewOf";
const NonNegOf = (n) => ({ tag: "NonNegOf", n });
const NegSucOf = (n) => ({ tag: "NegSucOf", n });

const Fin = (n) => "Fin";
const FZ = { tag: "FZ" };
const FS = (pred) => ({ tag: "FS", pred });

const Vec = (n) => "Vec";
const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const KeyIs = (K) => "KeyIs";
const KeyInt = { tag: "KeyInt" };
const KeyString = { tag: "KeyString" };
const KeyBool = { tag: "KeyBool" };
const KeyInt53 = { tag: "KeyInt53" };

const HashSet = () => "HashSet";
const MkHashSet = (keys) => ({ tag: "MkHashSet", keys });

const Wire = "Wire";
const MkWire = (a, b) => ({ tag: "MkWire", a, b });

const Line = "Line";
const MkLine = (id, link, more) => ({ tag: "MkLine", id, link, more });

const Manual = "Manual";
const MkManual = (first, rest) => ({ tag: "MkManual", first, rest });

const Layout = "Layout";
const MkLayout = (k, rows) => ({ tag: "MkLayout", k, rows });

const Trie = (d) => "Trie";
const Bucket = (ws) => ({ tag: "Bucket", ws });
const Fork = (zero, one) => ({ tag: "Fork", zero, one });

const Answer = (m) => "Answer";
const MkAnswer = (grid) => ({ tag: "MkAnswer", grid });

const Point = "Point";
const MkPoint = (x, y) => ({ tag: "MkPoint", x, y });

const Turn = "Turn";
const T0 = { tag: "T0" };
const T1 = { tag: "T1" };
const T2 = { tag: "T2" };
const T3 = { tag: "T3" };
const F0 = { tag: "F0" };
const F1 = { tag: "F1" };
const F2 = { tag: "F2" };
const F3 = { tag: "F3" };

const Placement = "Placement";
const MkPlacement = (turn, dx, dy) => ({ tag: "MkPlacement", turn, dx, dy });

const Anchors = "Anchors";
const MkAnchors = (one, two, three) => ({ tag: "MkAnchors", one, two, three });

const Placed = (m, a) => "Placed";
const MkPlaced = (answer, turn) => ({ tag: "MkPlaced", answer, turn });

const Setup = "Setup";
const MkSetup = (anchors, target) => ({ tag: "MkSetup", anchors, target });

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

function natEq(a, b) {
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

function fable$nlist$m$find($p0, $p1) {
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

function fable$nlist$m$distinct($p0, $p1) {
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
  return whenTrue(p(x), (ok) => Some(MkCertified(x)), None);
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

function odd(n) {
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

function fable$nstring$m$indexOf(hay, needle) {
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
  return fable$nstring$m$indexOf(hay, needle) >= 0n;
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
  return intToOpt(fable$nstring$m$indexOf(hay, needle));
}

const Finite = (A) => "{ all : () -> List<A> }";

function decide(b) {
  return b ? Yes : No;
}

function toBool(b, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Yes": { return true; }
      default: return false;
    }
  }
}

function isYes(b, d) {
  return toBool(b, d);
}

function isNo(b, d) {
  return !toBool(b, d);
}

function decCase(b, yes, no, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Yes": { return yes($irr); }
      default: return no($irr);
    }
  }
}

function decOr(b, d, yes, no) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Yes": { return yes; }
      default: return no;
    }
  }
}

function contradiction(b, yes, no) {
  return b ? ((($sw) => {
  switch ($sw.tag) {

  }
}))(no) : ((($sw) => {
  switch ($sw.tag) {

  }
}))(yes);
}

function decEq($d$Eq$A, x, y) {
  return decide($d$Eq$A.eq(x, y));
}

function decLeq($d$Ord$A, x, y) {
  return decide($d$Ord$A.cmp(x, y) <= 0n);
}

function decLt($d$Ord$A, x, y) {
  return decide($d$Ord$A.cmp(x, y) < 0n);
}

function decNatLeq(a, b) {
  return decide(natLeq(a, b));
}

function decNatLt(a, b) {
  return decide(natLt(a, b));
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

function lt($d$Ord$A, x, y) {
  return $d$Ord$A.cmp(x, y) < 0n;
}

function leq($d$Ord$A, x, y) {
  return $d$Ord$A.cmp(x, y) <= 0n;
}

function gt($d$Ord$A, x, y) {
  return $d$Ord$A.cmp(x, y) > 0n;
}

function geq($d$Ord$A, x, y) {
  return $d$Ord$A.cmp(x, y) >= 0n;
}

function maxOf($d$Ord$A, x, y) {
  return $d$Ord$A.cmp(x, y) >= 0n ? x : y;
}

function minOf($d$Ord$A, x, y) {
  return $d$Ord$A.cmp(x, y) <= 0n ? x : y;
}

function clamp($d$Ord$A, lo, hi, x) {
  return minOf($d$Ord$A, hi, maxOf($d$Ord$A, lo, x));
}

function neq($d$Eq$A, x, y) {
  return !$d$Eq$A.eq(x, y);
}

function identity(x) {
  return x;
}

function constant(x, y) {
  return x;
}

function compose(g, f, x) {
  return g(f(x));
}

function fable$nfunction$m$flip(f, b, a) {
  return f(a, b);
}

function on(f, key, x, y) {
  return f(key(x), key(y));
}

function absurd(x) {
  {
    const $sw = x;
    switch ($sw.tag) {

    }
  }
}

const Not = (P) => "(P) -> Never";

const decidedUnit = Proven({});

const decidedNever = Refuted((v) => v);

function decisionCase(proven, refuted, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Proven": { let p = $sw.proof; return proven(p); }
      default: { let no = $sw.refute; return refuted(no); }
    }
  }
}

function decisionToBool(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Proven": { return true; }
      default: return false;
    }
  }
}

function isProven(d) {
  return decisionToBool(d);
}

function isRefuted(d) {
  return !decisionToBool(d);
}

function decisionToOption(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Proven": { let p = $sw.proof; return Some(p); }
      default: return None;
    }
  }
}

function decisionOr(d, yes, no) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Proven": { return yes; }
      default: return no;
    }
  }
}

function decisionMap(fwd, bwd, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Proven": { let p = $sw.proof; return Proven(fwd(p)); }
      default: { let no = $sw.refute; return Refuted((q) => no(bwd(q))); }
    }
  }
}

function decisionAnd(dp, dq) {
  {
    const $sw = dp;
    switch ($sw.tag) {
      case "Refuted": { let np = $sw.refute; return Refuted((pq) => ((($sw) => {
  let p = $sw.fst;
  return np(p);
}))(pq)); }
      default: { let p = $sw.proof; {
  const $sw = dq;
  switch ($sw.tag) {
    case "Refuted": { let nq = $sw.refute; return Refuted((pq) => ((($sw) => {
  let q = $sw.snd;
  return nq(q);
}))(pq)); }
    default: { let q = $sw.proof; return Proven(MkPair(p, q)); }
  }
} }
    }
  }
}

function decisionNot(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Refuted": { let no = $sw.refute; return Proven(no); }
      default: { let p = $sw.proof; return Refuted((no) => no(p)); }
    }
  }
}

function contradict(p, no, A) {
  return absurd(no(p));
}

function doubleNegation(p) {
  return (no) => no(p);
}

function contrapositive(f, nq) {
  return (p) => nq(f(p));
}

function NatEq($p0, $p1) {
  while (true) {
    let m = $p0;
    let n = $p1;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = n; switch ($v1.tag) {
  case "Z": { return "Unit"; }
  default: return "Never";
} }
      default: { let p = $v.pred; let $v1 = n; switch ($v1.tag) {
  case "Z": { return "Never"; }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function decNatEq($p0, $p1) {
  while (true) {
    let m = $p0;
    let n = $p1;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = n; switch ($v1.tag) {
  case "Z": { return Proven({}); }
  default: return Refuted((v) => v);
} }
      default: { let p = $v.pred; let $v1 = n; switch ($v1.tag) {
  case "Z": { return Refuted((v) => v); }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function natEqRefl($p0) {
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return {}; }
      default: { let p = $v.pred; $p0 = p; continue; }
    }
  }
}

function natEqSym($p0, $p1, $p2) {
  while (true) {
    let m = $p0;
    let n = $p1;
    let e = $p2;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = n; switch ($v1.tag) {
  case "Z": { return {}; }
  default: return absurd(e);
} }
      default: { let p = $v.pred; let $v1 = n; switch ($v1.tag) {
  case "Z": { return absurd(e); }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; $p2 = e; continue; }
} }
    }
  }
}

function natEqTrans($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let c = $p2;
    let ab = $p3;
    let bc = $p4;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $v1 = b; switch ($v1.tag) {
  case "Z": { let $v2 = c; switch ($v2.tag) {
  case "Z": { return {}; }
  default: return absurd(bc);
} }
  default: return absurd(ab);
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return absurd(ab); }
  default: { let q = $v1.pred; let $v2 = c; switch ($v2.tag) {
  case "Z": { return absurd(bc); }
  default: { let r = $v2.pred; $p0 = p; $p1 = q; $p2 = r; $p3 = ab; $p4 = bc; continue; }
} }
} }
    }
  }
}

const NatFamily = "(Nat) -> Type";

function natEqSubst($p0, $p1, $p2, $p3) {
  while (true) {
    let m = $p0;
    let n = $p1;
    let e = $p2;
    let px = $p3;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = n; switch ($v1.tag) {
  case "Z": { return px; }
  default: return absurd(e);
} }
      default: { let p = $v.pred; let $v1 = n; switch ($v1.tag) {
  case "Z": { return absurd(e); }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; $p2 = e; $p3 = px; continue; }
} }
    }
  }
}

const BoolEq = (a, b) => a ? b ? "Unit" : "Never" : b ? "Never" : "Unit";

function decBoolEq(a, b) {
  return a ? b ? Proven({}) : Refuted((v) => v) : b ? Refuted((v) => v) : Proven({});
}

function boolEqRefl(a) {
  return {};
}

const natDecEq = MkDecEq(NatEq, decNatEq);

const boolDecEq = MkDecEq(BoolEq, decBoolEq);

function decideEqOf(d, x, y) {
  return d.decideEq(x, y);
}

function equalBy(d, x, y) {
  return decisionToBool(d.decideEq(x, y));
}

function differentBy(d, x, y) {
  return !equalBy(d, x, y);
}

function semigroupOf(combine) {
  return MkSemigroup(combine);
}

function monoidOf(combine, unit) {
  return MkMonoid(MkSemigroup(combine), unit);
}

function combineWith(s, x, y) {
  return s.combine(x, y);
}

function mcombine(m, x, y) {
  return m.semi.combine(x, y);
}

function munit(m) {
  return m.unit;
}

function msemigroup(m) {
  return m.semi;
}

function dualSemigroup(s) {
  return MkSemigroup((x, y) => s.combine(y, x));
}

function dualMonoid(m) {
  return MkMonoid(dualSemigroup(m.semi), m.unit);
}

function mconcat(m, xs) {
  return fable$nlist$m$foldr((x, acc) => m.semi.combine(x, acc), m.unit, xs);
}

function foldMapList(m, f, xs) {
  return fable$nlist$m$foldr((x, acc) => m.semi.combine(f(x), acc), m.unit, xs);
}

function sconcat(s, x, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return x; }
      default: { let h = $sw.head; let t = $sw.tail; return s.combine(x, sconcat(s, h, t)); }
    }
  }
}

function mtimes(m, n, x) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return m.unit; }
      default: { let k = $sw.pred; return m.semi.combine(x, mtimes(m, k, x)); }
    }
  }
}

const intSum = MkMonoid(MkSemigroup((x, y) => x + y), 0n);

const intProduct = MkMonoid(MkSemigroup((x, y) => x * y), 1n);

const natSum = MkMonoid(MkSemigroup(natAdd), Z);

const natProduct = MkMonoid(MkSemigroup(natMul), S(Z));

const natMaxMonoid = MkMonoid(MkSemigroup(natMax), Z);

const stringMonoid = MkMonoid(MkSemigroup(($x0, $x1) => $x0 + $x1), "");

const stringSemigroup = MkSemigroup(($x0, $x1) => $x0 + $x1);

const anyMonoid = MkMonoid(MkSemigroup((x, y) => x || y), false);

const allMonoid = MkMonoid(MkSemigroup((x, y) => x && y), true);

const comparisonMonoid = MkMonoid(MkSemigroup((x, y) => neq(Int$whas$wEq, x, 0n) ? x : y), 0n);

function listMonoid() {
  return MkMonoid(MkSemigroup((x, y) => appendList(x, y)), Nil);
}

function firstMonoid() {
  return MkMonoid(MkSemigroup((x, y) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return y; }
    default: return x;
  }
}))(x)), None);
}

function lastMonoid() {
  return dualMonoid(firstMonoid());
}

function optionMonoid(s) {
  return MkMonoid(MkSemigroup((x, y) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return y; }
    default: { let a = $sw.value; {
  const $sw = y;
  switch ($sw.tag) {
    case "None": { return x; }
    default: { let b = $sw.value; return Some(s.combine(a, b)); }
  }
} }
  }
}))(x)), None);
}

function pairMonoid(ma, mb) {
  return MkMonoid(MkSemigroup((p, q) => ((($sw) => {
  let a1 = $sw.fst;
  let b1 = $sw.snd;
  {
    const $sw = q;
    let a2 = $sw.fst;
    let b2 = $sw.snd;
    return MkPair(ma.semi.combine(a1, a2), mb.semi.combine(b1, b2));
  }
}))(p)), MkPair(ma.unit, mb.unit));
}

function endoMonoid() {
  return MkMonoid(MkSemigroup((f, g) => (x) => f(g(x))), (x) => x);
}

function semigroupHoldsAt(same, s, x, y, z) {
  return same(s.combine(s.combine(x, y), z), s.combine(x, s.combine(y, z)));
}

function monoidHoldsAt(same, m, x, y, z) {
  return semigroupHoldsAt(same, m.semi, x, y, z) && same(m.semi.combine(m.unit, x), x) && same(m.semi.combine(x, m.unit), x);
}

const ChTruth = "(Q : Prop, Q) -> Q";

const ChAbsurd = "(Q : Prop) -> Q";

function view(a) {
  return a < 0n ? NegSuc(intToNat(0n - 1n - a)) : NonNeg(intToNat(a));
}

function unview(v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "NonNeg": { let n = $sw.n; return natToInt(n); }
      default: { let n = $sw.n; return 0n - 1n - natToInt(n); }
    }
  }
}

function viewOfAt(a, b) {
  if (b) {
    return NegSucOf(intToNat(0n - a - 1n));
  } else {
    return NonNegOf(intToNat(a));
  }
}

function viewOf(a) {
  return viewOfAt(a, a < 0n);
}

function unviewOf(a, v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "NonNegOf": { let n = $sw.n; return natToInt(n); }
      default: { let n = $sw.n; return 0n - 1n - natToInt(n); }
    }
  }
}

function decIntEq(a, b) {
  return decide(a === b);
}

function decIntLt(a, b) {
  return decide(a < b);
}

function decIntLe(a, b) {
  return decide(a <= b);
}

const IntEq = (a, b) => BoolEq(a === b, true);

function decIntEqDecision(a, b) {
  return decBoolEq(a === b, true);
}

const intDecEq = MkDecEq(IntEq, decIntEqDecision);

function compareAt(a, b, x, y) {
  if (x) {
    return TriLt;
  } else {
    if (y) {
      return TriGt;
    } else {
      return TriEq;
    }
  }
}

function compareInt(a, b) {
  return compareAt(a, b, a < b, b < a);
}

const intSumLawful = MkLawfulMonoid(intSum);

const intProductLawful = MkLawfulMonoid(intProduct);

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

function shift(i) {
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

function fromListExact(n, xs) {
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
    default: { let h = $sw.head; let t = $sw.tail; return consSome(h, fromListExact(k, t)); }
  }
} }
    }
  }
}

function consSome(x, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let v = $sw.value; return Some(VCons(x, v)); }
    }
  }
}

function snoc($p0, $p1) {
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

function init($p0) {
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

function pushOut(x, xs) {
  return init(VCons(x, xs));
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

function hashSetNew($d$HashKey$K) {
  const m = hashMapNew($d$HashKey$K);
  return MkHashSet(m);
}

function hashSetSize($d$HashKey$K, s) {
  {
    const $sw = s;
    let m = $sw.keys;
    return hashMapSize($d$HashKey$K, m);
  }
}

function hashSetHas($d$HashKey$K, s, k) {
  {
    const $sw = s;
    let m = $sw.keys;
    return hashMapHas($d$HashKey$K, m, k);
  }
}

function hashSetAdd($d$HashKey$K, s, k) {
  {
    const $sw = s;
    let m = $sw.keys;
    return addKey($d$HashKey$K, m, k);
  }
}

function addKey($d$HashKey$K, m, k) {
  if (hashMapHas($d$HashKey$K, m, k)) {
    return false;
  } else {
}
  hashMapSet($d$HashKey$K, m, k, true);
  return true;
}

function hashSetDelete($d$HashKey$K, s, k) {
  {
    const $sw = s;
    let m = $sw.keys;
    return hashMapDelete($d$HashKey$K, m, k);
  }
}

function hashSetToList($d$HashKey$K, s) {
  {
    const $sw = s;
    let m = $sw.keys;
    return hashMapKeys($d$HashKey$K, m);
  }
}

function hashSetFromList($d$HashKey$K, xs) {
  const s = hashSetNew($d$HashKey$K);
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
        hashSetAdd($d$HashKey$K, s, x);
      }
    }
  }
  return s;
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
  let $sh7_mid = 0n;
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
        $sh7_mid = k + w < n ? k + w : n;
        hi = k + w + w < n ? k + w + w : n;
        i = k;
        j = $sh7_mid;
      } else {
}
      if (i < $sh7_mid && (j >= hi || c(arrayGetOr(a, i, d), arrayGetOr(a, j, d)) <= 0n)) {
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

function wiresFrom($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let bs = $p1;
    let acc = $p2;
    let $v = bs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let b = $v.head; let more = $v.tail; $p0 = a; $p1 = more; $p2 = Cons(MkWire(a, b), acc); continue; }
    }
  }
}

function wiresOf($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let more = $v.tail; $p0 = more; $p1 = wiresFrom(l.id, Cons(l.link, l.more), acc); continue; }
    }
  }
}

function wires(m) {
  return wiresOf(Cons(m.first, m.rest), Nil);
}

function parseId(s) {
  return String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function parseIds($p0, $p1) {
  while (true) {
    let parts = $p0;
    let acc = $p1;
    let $v = parts;
    switch ($v.tag) {
      case "Nil": { return Some(reverse(acc)); }
      default: { let p = $v.head; let rest = $v.tail; let $v1 = parseId(p); switch ($v1.tag) {
  case "None": { return None; }
  default: { let x = $v1.value; $p0 = rest; $p1 = Cons(x, acc); continue; }
} }
    }
  }
}

function parseLine(s) {
  {
    const $sw = stringSplit(s, "-");
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let left = $sw.head; let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let right = $sw.head; let more = $sw.tail; {
  const $sw = more;
  switch ($sw.tag) {
    case "Cons": { return None; }
    default: {
  const $sw = parseId(left);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let id = $sw.value; {
  const $sw = parseIds(stringSplit(right, ","), Nil);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let links = $sw.value; {
  const $sw = links;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let l = $sw.head; let ls = $sw.tail; return Some(MkLine(id, l, ls)); }
  }
} }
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
  let $v1 = parseLine(trim(s));
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let l = $v1.value; $p0 = rest; $p1 = Cons(l, acc); continue; }
  }
} }
    }
  }
}

function parseManual(txt) {
  {
    const $sw = parseLines(stringSplit(txt, "\n"), Nil);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let lines = $sw.value; {
  const $sw = lines;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let first = $sw.head; let rest = $sw.tail; return Some(MkManual(first, rest)); }
  }
} }
    }
  }
}

function double(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: { let j = $sw.pred; return S(S(double(j))); }
    }
  }
}

function Side(k) {
  return S(double(k));
}

function mid($p0, $p1) {
  while (true) {
    let k = $p0;
    let v = $p1;
    let $v = k;
    switch ($v.tag) {
      case "Z": { return fable$nvec$m$head(v); }
      default: { let j = $v.pred; $p0 = j; $p1 = init(fable$nvec$m$tail(v)); continue; }
    }
  }
}

function middle(g) {
  return mid(g.k, mid(g.k, g.rows));
}

function isWire(w, a, b) {
  return w.a === a && w.b === b;
}

function part1$m$listed($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let ws = $p2;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let w = $v.head; let rest = $v.tail; if (isWire(w, a, b)) {
  return true;
} else {
  $p0 = a;
  $p1 = b;
  $p2 = rest;
  continue;
} }
    }
  }
}

function linked(a, b, ws) {
  return part1$m$listed(a, b, ws) || part1$m$listed(b, a, ws);
}

function allLinked($p0, $p1) {
  while (true) {
    let ws = $p0;
    let by = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let w = $v.head; let rest = $v.tail; if (linked(w.a, w.b, by)) {
  $p0 = rest;
  $p1 = by;
  continue;
} else {
  return false;
} }
    }
  }
}

function rowLists($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let r = $v.head; let more = $v.tail; let $n = Cons(toList(r), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function alongRow($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let y = $v1.head; $p0 = rest; $p1 = Cons(MkWire(x, y), acc); continue; }
} }
    }
  }
}

function acrossRows($p0, $p1, $p2) {
  while (true) {
    let top = $p0;
    let below = $p1;
    let acc = $p2;
    let $v = top;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = below; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let y = $v1.head; let ys = $v1.tail; $p0 = xs; $p1 = ys; $p2 = Cons(MkWire(x, y), acc); continue; }
} }
    }
  }
}

function neighboursOf($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = rest; $p1 = alongRow(r, ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return acc; }
    default: { let r2 = $sw.head; return acrossRows(r, r2, acc); }
  }
}))(rest)); continue; }
    }
  }
}

function neighbours(g) {
  return neighboursOf(rowLists(g.rows), Nil);
}

function cellsOf($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = rest; $p1 = pushAll(r, acc); continue; }
    }
  }
}

function pushAll($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = Cons(x, acc); continue; }
    }
  }
}

function cells(g) {
  return cellsOf(rowLists(g.rows), Nil);
}

function has($p0, $p1) {
  while (true) {
    let x = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (y === x) {
  return true;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

function part1$m$distinct($p0) {
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (!has(x, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function unfolds(m, g) {
  return allLinked(wires(m), neighbours(g)) && allLinked(neighbours(g), wires(m)) && part1$m$distinct(cells(g));
}

function nonEmpty(ws) {
  {
    const $sw = ws;
    switch ($sw.tag) {
      case "Nil": { return false; }
      default: return true;
    }
  }
}

const exampleManual = MkManual(MkLine(7n, 8n, Nil), Cons(MkLine(6n, 9n, Cons(8n, Nil)), Cons(MkLine(1n, 4n, Cons(6n, Nil)), Cons(MkLine(5n, 7n, Cons(6n, Cons(2n, Nil))), Cons(MkLine(9n, 2n, Cons(4n, Nil)), Cons(MkLine(3n, 1n, Nil), Cons(MkLine(8n, 3n, Nil), Nil)))))));

const examplePicture = MkLayout(S(Z), VCons(VCons(4n, VCons(9n, VCons(2n, VNil))), VCons(VCons(1n, VCons(6n, VCons(5n, VNil))), VCons(VCons(3n, VCons(8n, VCons(7n, VNil))), VNil))));

const exampleChecks = $irr;

const squareManual = MkManual(MkLine(1n, 2n, Cons(3n, Nil)), Cons(MkLine(4n, 2n, Cons(3n, Nil)), Nil));

const folded = MkLayout(S(Z), VCons(VCons(1n, VCons(2n, VCons(1n, VNil))), VCons(VCons(3n, VCons(4n, VCons(3n, VNil))), VCons(VCons(1n, VCons(2n, VCons(1n, VNil))), VNil))));

const foldedChecks = $irr;

const Depth = S(S(S(S(S(S(S(S(S(S(Z))))))))));

function emptyTrie($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let d = $p0;
    let $v = d;
    switch ($v.tag) {
      case "Z": { let $b = Bucket(Nil); if ($t === undefined) {
  return $b;
} else {
  $t.one = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Fork(emptyTrie(k), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.one = $n;
} $t = $n; $p0 = k; continue; }
    }
  }
}

function wireKey(a, b) {
  return a * 2053n + b;
}

function insert(w, key, t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Bucket": { let ws = $sw.ws; return Bucket(Cons(w, ws)); }
      default: { let x = $sw.zero; let y = $sw.one; return part1$m$insertBy(((($a, $b) => $b === 0n ? 0n : $a % $b))(key, 2n) === 0n, w, ((($a, $b) => $b === 0n ? 0n : $a / $b))(key, 2n), x, y); }
    }
  }
}

function part1$m$insertBy(low, w, key, x, y) {
  return low ? Fork(insert(w, key, x), y) : Fork(x, insert(w, key, y));
}

function findKey(a, b, key, t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Bucket": { let ws = $sw.ws; return part1$m$listed(a, b, ws); }
      default: { let x = $sw.zero; let y = $sw.one; return findBy(((($a, $b) => $b === 0n ? 0n : $a % $b))(key, 2n) === 0n, a, b, ((($a, $b) => $b === 0n ? 0n : $a / $b))(key, 2n), x, y); }
    }
  }
}

function findBy(low, a, b, key, x, y) {
  return low ? findKey(a, b, key, x) : findKey(a, b, key, y);
}

function part1$m$find(a, b, t) {
  return findKey(a, b, wireKey(a, b), t);
}

function inTrie($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let t = $p2;
    let $v = t;
    switch ($v.tag) {
      case "Bucket": { return part1$m$listed(a, b, $v.ws); }
      default: { let x = $v.zero; let y = $v.one; if (inTrie(a, b, x)) {
  return true;
} else {
  $p0 = a;
  $p1 = b;
  $p2 = y;
  continue;
} }
    }
  }
}

function buildAcc($p0, $p1) {
  while (true) {
    let ws = $p0;
    let t = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let w = $v.head; let rest = $v.tail; $p0 = rest; $p1 = insert(w, wireKey(w.a, w.b), t); continue; }
    }
  }
}

function part1$m$indexOf(ws) {
  return buildAcc(ws, emptyTrie(Depth));
}

function allFound($p0, $p1) {
  while (true) {
    let ws = $p0;
    let t = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let w = $v.head; let rest = $v.tail; if (part1$m$find(w.a, w.b, t) || part1$m$find(w.b, w.a, t)) {
  $p0 = rest;
  $p1 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function numberIn($p0, $p1) {
  while (true) {
    let x = $p0;
    let ws = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return 0n - 1n; }
      default: { let w = $v.head; let rest = $v.tail; if (w.a === x) {
  return w.b;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

function numberKey($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let key = $p1;
    let t = $p2;
    let $v = t;
    switch ($v.tag) {
      case "Bucket": { return numberIn(x, $v.ws); }
      default: { let y = $v.zero; let z = $v.one; if (((($a, $b) => $b === 0n ? 0n : $a % $b))(key, 2n) === 0n) {
  $p0 = x;
  $p1 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(key, 2n);
  $p2 = y;
  continue;
} else {
  $p0 = x;
  $p1 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(key, 2n);
  $p2 = z;
  continue;
} }
    }
  }
}

function numberOf(x, t) {
  return numberKey(x, x, t);
}

function numberAcc($p0, $p1, $p2) {
  while (true) {
    let xs = $p0;
    let i = $p1;
    let t = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = i + 1n; $p2 = insert(MkWire(x, i), x, t); continue; }
    }
  }
}

function numbered($p0, $p1, $p2) {
  while (true) {
    let xs = $p0;
    let i = $p1;
    let t = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (numberOf(x, t) === i) {
  $p0 = rest;
  $p1 = i + 1n;
  $p2 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function firstOr(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return 0n - 1n; }
      default: return $sw.head;
    }
  }
}

function secondOr(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return 0n - 1n; }
      default: { let rest = $sw.tail; return firstOr(rest); }
    }
  }
}

function nextTo(adj, placed, x, edge) {
  let found = 0n - 1n;
  {
    let $forcur = hashMapGetOr(Int$whas$wHashKey, adj, x, Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const y = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (found === 0n - 1n && !hashSetHas(Int$whas$wHashKey, placed, y) && (!edge || fable$nlist$m$length(hashMapGetOr(Int$whas$wHashKey, adj, y, Nil)) <= 3n)) {
          found = y;
        } else {
}
      }
    }
  }
  return found;
}

function rowsOf(grid, n) {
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
          row = Cons(arrayGetOr(grid, r * n + c, 0n - 1n), row);
        }
      }
      rows = Cons(row, rows);
    }
  }
  return rows;
}

function toVec(w, xs) {
  {
    const $sw = w;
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
    default: { let x = $sw.head; let rest = $sw.tail; {
  const $sw = toVec(k, rest);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let v = $sw.value; return Some(VCons(x, v)); }
  }
} }
  }
} }
    }
  }
}

function rowVecs($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let rows = $p1;
    let acc = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return Some(reverse(acc)); }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = toVec(w, r); switch ($v1.tag) {
  case "None": { return None; }
  default: { let v = $v1.value; $p0 = w; $p1 = rest; $p2 = Cons(v, acc); continue; }
} }
    }
  }
}

function unfold(m) {
  const adj = hashMapNew(Int$whas$wHashKey);
  let lights = Nil;
  {
    let $forcur = wires(m);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const w = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (!hashMapHas(Int$whas$wHashKey, adj, w.a)) {
          lights = Cons(w.a, lights);
        } else {
}
        if (!hashMapHas(Int$whas$wHashKey, adj, w.b)) {
          lights = Cons(w.b, lights);
        } else {
}
        const fromA = hashMapGetOr(Int$whas$wHashKey, adj, w.a, Nil);
        if (!has(w.b, fromA)) {
          hashMapSet(Int$whas$wHashKey, adj, w.a, Cons(w.b, fromA));
        } else {
}
        const fromB = hashMapGetOr(Int$whas$wHashKey, adj, w.b, Nil);
        if (!has(w.a, fromB)) {
          hashMapSet(Int$whas$wHashKey, adj, w.b, Cons(w.a, fromB));
        } else {
}
      }
    }
  }
  const $sh3_count = fable$nlist$m$length(lights);
  let n = 0n;
  while (true) {
    if (!(((n + 1n) * (n + 1n) <= $sh3_count))) {
      break;
    } else {
}
    n = n + 1n;
  }
  if (n * n !== $sh3_count || ((($a, $b) => $b === 0n ? 0n : $a % $b))(n, 2n) === 0n) {
    return None;
  } else {
}
  let corner = 0n - 1n;
  {
    let $forcur = lights;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (corner === 0n - 1n && fable$nlist$m$length(hashMapGetOr(Int$whas$wHashKey, adj, x, Nil)) === 2n) {
          corner = x;
        } else {
}
      }
    }
  }
  const grid = arrayFill(n * n, 0n - 1n);
  const placed = hashSetNew(Int$whas$wHashKey);
  const around = hashMapGetOr(Int$whas$wHashKey, adj, corner, Nil);
  arraySet(grid, 0n, corner);
  hashSetAdd(Int$whas$wHashKey, placed, corner);
  arraySet(grid, 1n, firstOr(around));
  hashSetAdd(Int$whas$wHashKey, placed, firstOr(around));
  arraySet(grid, n, secondOr(around));
  hashSetAdd(Int$whas$wHashKey, placed, secondOr(around));
  {
    let c = 2n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        c = c + 1n;
      } else {
}
      $forfirst = false;
      if (!((c < n))) {
        break;
      } else {
}
      const x = nextTo(adj, placed, arrayGetOr(grid, c - 1n, 0n - 1n), true);
      arraySet(grid, c, x);
      hashSetAdd(Int$whas$wHashKey, placed, x);
    }
  }
  {
    let i = n + 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < n * n))) {
        break;
      } else {
}
      const x = nextTo(adj, placed, arrayGetOr(grid, i - n, 0n - 1n), false);
      arraySet(grid, i, x);
      hashSetAdd(Int$whas$wHashKey, placed, x);
    }
  }
  const k = intToNat(((($a, $b) => $b === 0n ? 0n : $a / $b))(n - 1n, 2n));
  {
    const $sw = rowVecs(Side(k), rowsOf(grid, n), Nil);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let rows = $sw.value; {
  const $sw = toVec(Side(k), rows);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let square = $sw.value; return Some(MkLayout(k, square)); }
  }
} }
    }
  }
}

function part1$m$certify(m, g) {
  return whenTrue(allFound(wires(m), part1$m$indexOf(neighbours(g))), (wired) => whenTrue(allFound(neighbours(g), part1$m$indexOf(wires(m))), (adjacent) => whenTrue(numbered(cells(g), 0n, numberAcc(cells(g), 0n, emptyTrie(Depth))), (once) => Some(MkAnswer(g)), None), None), None);
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day06/input";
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
    case "None": { return "not a wiring manual"; }
    default: { let m = $sw.value; {
  const $sw = unfold(m);
  switch ($sw.tag) {
    case "None": { return "no square grid with a middle light"; }
    default: { let g = $sw.value; {
  const $sw = part1$m$certify(m, g);
  switch ($sw.tag) {
    case "Some": { let answer = $sw.value; return showInt(middle(answer.grid)); }
    default: return "no certified answer";
  }
} }
  }
} }
  }
}))(parseManual(txt)));
}

function quarter(p) {
  return MkPoint(0n - p.y, p.x);
}

function part2$m$flip(p) {
  return MkPoint(p.x, 0n - p.y);
}

function quarters(n, p) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return p; }
      default: { let k = $sw.pred; return quarter(quarters(k, p)); }
    }
  }
}

function Turn$whas$wEq$m$eq($a, $b) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "T0": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return true; }
    case "T1": { return false; }
    case "T2": { return false; }
    case "T3": { return false; }
    case "F0": { return false; }
    case "F1": { return false; }
    case "F2": { return false; }
    default: return false;
  }
} }
      case "T1": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return true; }
    case "T2": { return false; }
    case "T3": { return false; }
    case "F0": { return false; }
    case "F1": { return false; }
    case "F2": { return false; }
    default: return false;
  }
} }
      case "T2": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return false; }
    case "T2": { return true; }
    case "T3": { return false; }
    case "F0": { return false; }
    case "F1": { return false; }
    case "F2": { return false; }
    default: return false;
  }
} }
      case "T3": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return false; }
    case "T2": { return false; }
    case "T3": { return true; }
    case "F0": { return false; }
    case "F1": { return false; }
    case "F2": { return false; }
    default: return false;
  }
} }
      case "F0": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return false; }
    case "T2": { return false; }
    case "T3": { return false; }
    case "F0": { return true; }
    case "F1": { return false; }
    case "F2": { return false; }
    default: return false;
  }
} }
      case "F1": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return false; }
    case "T2": { return false; }
    case "T3": { return false; }
    case "F0": { return false; }
    case "F1": { return true; }
    case "F2": { return false; }
    default: return false;
  }
} }
      case "F2": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return false; }
    case "T2": { return false; }
    case "T3": { return false; }
    case "F0": { return false; }
    case "F1": { return false; }
    case "F2": { return true; }
    default: return false;
  }
} }
      default: {
  const $sw = $b;
  switch ($sw.tag) {
    case "T0": { return false; }
    case "T1": { return false; }
    case "T2": { return false; }
    case "T3": { return false; }
    case "F0": { return false; }
    case "F1": { return false; }
    case "F2": { return false; }
    default: return true;
  }
}
    }
  }
}

const Turn$whas$wEq = { eq: Turn$whas$wEq$m$eq };

const Turn$whas$wFinite = { all: () => Cons(T0, Cons(T1, Cons(T2, Cons(T3, Cons(F0, Cons(F1, Cons(F2, Cons(F3, Nil)))))))) };

function flipped(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "T0": { return false; }
      case "T1": { return false; }
      case "T2": { return false; }
      case "T3": { return false; }
      case "F0": { return true; }
      case "F1": { return true; }
      case "F2": { return true; }
      default: return true;
    }
  }
}

function quarterCount(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "T0": { return Z; }
      case "F0": { return Z; }
      case "T1": { return S(Z); }
      case "F1": { return S(Z); }
      case "T2": { return S(S(Z)); }
      case "F2": { return S(S(Z)); }
      case "T3": { return S(S(S(Z))); }
      default: return S(S(S(Z)));
    }
  }
}

function turned(t, p) {
  return quarters(quarterCount(t), flipped(t) ? part2$m$flip(p) : p);
}

function allTurns() {
  return Turn$whas$wFinite.all();
}

function images($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let p = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $n = Cons(turned(t, p), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = p; continue; }
    }
  }
}

function pointIn($p0, $p1) {
  while (true) {
    let p = $p0;
    let ps = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let q = $v.head; let rest = $v.tail; if (p.x === q.x && p.y === q.y) {
  return true;
} else {
  $p0 = p;
  $p1 = rest;
  continue;
} }
    }
  }
}

function apart($p0) {
  while (true) {
    let ps = $p0;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let p = $v.head; let rest = $v.tail; if (!pointIn(p, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

const eightTurns = $irr;

function place(pl, c) {
  return MkPoint(turned(pl.turn, c).x + pl.dx, turned(pl.turn, c).y + pl.dy);
}

function findInRow($p0, $p1, $p2, $p3) {
  while (true) {
    let xs = $p0;
    let id = $p1;
    let x = $p2;
    let y = $p3;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let v = $v.head; let rest = $v.tail; if (v === id) {
  return Some(MkPoint(x, y));
} else {
  $p0 = rest;
  $p1 = id;
  $p2 = x + 1n;
  $p3 = y;
  continue;
} }
    }
  }
}

function findInRows($p0, $p1, $p2) {
  while (true) {
    let rows = $p0;
    let id = $p1;
    let y = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let r = $v.head; let more = $v.tail; let $v1 = findInRow(r, id, 0n, y); switch ($v1.tag) {
  case "Some": { return Some($v1.value); }
  default: { $p0 = more; $p1 = id; $p2 = y + 1n; continue; }
} }
    }
  }
}

function cellOf(g, id) {
  return findInRows(rowLists(g.rows), id, 0n);
}

function placeAt(pl, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let c = $sw.value; return Some(place(pl, c)); }
    }
  }
}

function lightAt(g, pl, id) {
  return placeAt(pl, cellOf(g, id));
}

function at(o, a) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let p = $sw.value; return p.x === a.x && p.y === a.y; }
    }
  }
}

function positioned(g, pl, a) {
  return at(lightAt(g, pl, 1n), a.one) && at(lightAt(g, pl, 2n), a.two) && at(lightAt(g, pl, 3n), a.three);
}

function slidBy(o, t, a1) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return MkPlacement(t, 0n, 0n); }
      default: { let c = $sw.value; return MkPlacement(t, a1.x - turned(t, c).x, a1.y - turned(t, c).y); }
    }
  }
}

function slid(g, a, t) {
  return slidBy(cellOf(g, 1n), t, a.one);
}

function turnIn($p0, $p1) {
  while (true) {
    let t = $p0;
    let ts = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let u = $v.head; let rest = $v.tail; if (Turn$whas$wEq.eq(t, u)) {
  return true;
} else {
  $p0 = t;
  $p1 = rest;
  continue;
} }
    }
  }
}

function onlyTurn($p0, $p1, $p2, $p3) {
  while (true) {
    let g = $p0;
    let a = $p1;
    let t = $p2;
    let ts = $p3;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let u = $v.head; let rest = $v.tail; if (Turn$whas$wEq.eq(u, t) || !positioned(g, slid(g, a, u), a)) {
  $p0 = g;
  $p1 = a;
  $p2 = t;
  $p3 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function Settled(g, a, pl) {
  return "(other : Placement, IsTrue(positioned(g, other, a))) -> Id<Placement>(other, pl)";
}

const exampleAnchors = MkAnchors(MkPoint(11n, 20n), MkPoint(10n, 22n), MkPoint(12n, 20n));

const examplePlaced = $irr;

function coordinates(m, a, p, id) {
  return lightAt(p.answer.grid, slid(p.answer.grid, a, p.turn), id);
}

const examplePlacement = MkPlaced(MkAnswer(examplePicture), F1);

const exampleAnswered = $irr;

function findTurn($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let a = $p1;
    let ts = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let t = $v.head; let rest = $v.tail; if (positioned(g, slid(g, a, t), a)) {
  return Some(t);
} else {
  $p0 = g;
  $p1 = a;
  $p2 = rest;
  continue;
} }
    }
  }
}

function placeGrid(m, a, answer, t) {
  return whenTrue(positioned(answer.grid, slid(answer.grid, a, t), a), (fits) => whenTrue(onlyTurn(answer.grid, a, t, allTurns()), (only) => Some(MkPlaced(answer, t)), None), None);
}

function parsePoint(s) {
  {
    const $sw = stringSplit(s, ",");
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let xs = $sw.head; let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let ys = $sw.head; let more = $sw.tail; {
  const $sw = more;
  switch ($sw.tag) {
    case "Cons": { return None; }
    default: {
  const $sw = parseId(xs);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let x = $sw.value; {
  const $sw = parseId(ys);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let y = $sw.value; return Some(MkPoint(x, y)); }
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

const puzzleSetup = MkSetup(MkAnchors(MkPoint(47n, 30n), MkPoint(29n, 59n), MkPoint(56n, 35n)), 2026n);

function parseSetup(rest) {
  {
    const $sw = rest;
    switch ($sw.tag) {
      case "Nil": { return Some(puzzleSetup); }
      default: { let s1 = $sw.head; let r1 = $sw.tail; {
  const $sw = r1;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let s2 = $sw.head; let r2 = $sw.tail; {
  const $sw = r2;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let s3 = $sw.head; let r3 = $sw.tail; {
  const $sw = r3;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let s4 = $sw.head; let r4 = $sw.tail; {
  const $sw = r4;
  switch ($sw.tag) {
    case "Cons": { return None; }
    default: {
  const $sw = parsePoint(s1);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let p1 = $sw.value; {
  const $sw = parsePoint(s2);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let p2 = $sw.value; {
  const $sw = parsePoint(s3);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let p3 = $sw.value; {
  const $sw = parseId(s4);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let id = $sw.value; return Some(MkSetup(MkAnchors(p1, p2, p3), id)); }
  }
} }
  }
} }
  }
} }
  }
}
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

function shown(o, id) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return "no light " + (showInt(id) + " in the grid"); }
      default: { let p = $sw.value; return showInt(p.x) + ("," + showInt(p.y)); }
    }
  }
}

function report(m, s, answer) {
  {
    const $sw = findTurn(answer.grid, s.anchors, allTurns());
    switch ($sw.tag) {
      case "None": { return "lights 1, 2 and 3 can't be put on those points"; }
      default: { let t = $sw.value; {
  const $sw = placeGrid(m, s.anchors, answer, t);
  switch ($sw.tag) {
    case "Some": { let p = $sw.value; return shown(coordinates(m, s.anchors, p, s.target), s.target); }
    default: return "no certified placement: lights 1, 2 and 3 don't fix one orientation";
  }
} }
    }
  }
}

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day06/input";
  }
}))(argv);
  const more = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.tail; }
    default: return Nil;
  }
}))(argv);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "usage: part2.fab <input> [x1,y1 x2,y2 x3,y3 id]"; }
    default: { let s = $sw.value; {
  const $sw = parseManual(txt);
  switch ($sw.tag) {
    case "None": { return "not a wiring manual"; }
    default: { let m = $sw.value; {
  const $sw = unfold(m);
  switch ($sw.tag) {
    case "None": { return "no square grid with a middle light"; }
    default: { let g = $sw.value; {
  const $sw = part1$m$certify(m, g);
  switch ($sw.tag) {
    case "None": { return "no certified answer"; }
    default: { let answer = $sw.value; return report(m, s, answer); }
  }
} }
  }
} }
  }
} }
  }
}))(parseSetup(more)));
}
part2$m$main();
