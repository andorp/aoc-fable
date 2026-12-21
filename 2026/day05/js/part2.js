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

const Button = "Button";
const part1$m$Append = (a) => ({ tag: "part1.Append", a });
const Times = (a) => ({ tag: "Times", a });
const Divide = (a) => ({ tag: "Divide", a });
const Replace = (a, b) => ({ tag: "Replace", a, b });
const Oct = { tag: "Oct" };
const Bksp = { tag: "Bksp" };

const Oct8 = "Oct8";
const O0 = { tag: "O0" };
const O1 = { tag: "O1" };
const O2 = { tag: "O2" };
const O3 = { tag: "O3" };
const O4 = { tag: "O4" };
const O5 = { tag: "O5" };
const O6 = { tag: "O6" };
const O7 = { tag: "O7" };

const Dec10 = "Dec10";
const D0 = { tag: "D0" };
const D1 = { tag: "D1" };
const D2 = { tag: "D2" };
const D3 = { tag: "D3" };
const D4 = { tag: "D4" };
const D5 = { tag: "D5" };
const D6 = { tag: "D6" };
const D7 = { tag: "D7" };
const D8 = { tag: "D8" };
const D9 = { tag: "D9" };

const Microwave = "Microwave";
const MkMicrowave = (n, buttons) => ({ tag: "MkMicrowave", n, buttons });

const Entry = (n) => "Entry";
const MkEntry = (v, path, left) => ({ tag: "MkEntry", v, path, left });

const part1$m$Answer = (m) => "part1.Answer";
const part1$m$MkAnswer = (set) => ({ tag: "part1.MkAnswer", set });

const Reached = (n) => "Reached";
const MkReached = (v, path) => ({ tag: "MkReached", v, path });

const Trie = (d) => "Trie";
const Bucket = (xs) => ({ tag: "Bucket", xs });
const Fork = (zero, one) => ({ tag: "Fork", zero, one });

const part2$m$Answer = (m) => "part2.Answer";
const part2$m$MkAnswer = (set) => ({ tag: "part2.MkAnswer", set });

const Eq = (A) => "{ eq : (A, A) -> Bool }";

const Ord = (A) => "{ cmp : (A, A) -> Int }";

const Show = (A) => "{ show : (A) -> String }";

const fable$nprelude$m$Append = (L) => "{ append : (L, L) -> L }";

const ToString = (A) => "{ toString : (A) -> String }";

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

const String$whas$wOrd = { cmp: strCmp };

const String$whas$wShow = { show: (s) => s };

const String$whas$wfable$nprelude$m$Append = { append: ($x0, $x1) => $x0 + $x1 };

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

function List$x$u$x$whas$wfable$nprelude$m$Append() {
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

function fable$nfin$m$weaken($p0) {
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

function flip(f, b, a) {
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

function appendSpec(v, a) {
  return v === 0n ? a : parseIntStr(showInt(v) + showInt(a));
}

function replaceSpec(v, a, b) {
  return parseIntStr(joinWith(showInt(b), stringSplit(showInt(v), showInt(a))));
}

function bkspSpec(v) {
  const s = showInt(v);
  return parseIntStr(s.slice(Number(0n), Number(BigInt(s.length) - 1n)));
}

function press(b, v) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "part1.Append": { let a = $sw.a; return appendSpec(v, a); }
      case "Times": { let a = $sw.a; return v * a; }
      case "Divide": { let a = $sw.a; return ediv(v, a); }
      case "Replace": { let a = $sw.a; let c = $sw.b; return replaceSpec(v, a, c); }
      case "Oct": { return octSpec(v); }
      default: return bkspSpec(v);
    }
  }
}

const examplesCompile = $irr;

function val8(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "O0": { return 0n; }
      case "O1": { return 1n; }
      case "O2": { return 2n; }
      case "O3": { return 3n; }
      case "O4": { return 4n; }
      case "O5": { return 5n; }
      case "O6": { return 6n; }
      default: return 7n;
    }
  }
}

function val10(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return 0n; }
      case "D1": { return 1n; }
      case "D2": { return 2n; }
      case "D3": { return 3n; }
      case "D4": { return 4n; }
      case "D5": { return 5n; }
      case "D6": { return 6n; }
      case "D7": { return 7n; }
      case "D8": { return 8n; }
      default: return 9n;
    }
  }
}

function show8(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "O0": { return "0"; }
      case "O1": { return "1"; }
      case "O2": { return "2"; }
      case "O3": { return "3"; }
      case "O4": { return "4"; }
      case "O5": { return "5"; }
      case "O6": { return "6"; }
      default: return "7";
    }
  }
}

function dec10(ch) {
  return String$whas$wEq.eq(ch, "1") ? D1 : String$whas$wEq.eq(ch, "2") ? D2 : String$whas$wEq.eq(ch, "3") ? D3 : String$whas$wEq.eq(ch, "4") ? D4 : String$whas$wEq.eq(ch, "5") ? D5 : String$whas$wEq.eq(ch, "6") ? D6 : String$whas$wEq.eq(ch, "7") ? D7 : String$whas$wEq.eq(ch, "8") ? D8 : String$whas$wEq.eq(ch, "9") ? D9 : D0;
}

function bit(c) {
  return c ? 1n : 0n;
}

function octVal(xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let d = $sw.head; let rest = $sw.tail; return val8(d) + 8n * octVal(rest); }
    }
  }
}

function oct8(t) {
  return t === 1n ? O1 : t === 2n ? O2 : t === 3n ? O3 : t === 4n ? O4 : t === 5n ? O5 : t === 6n ? O6 : t === 7n ? O7 : O0;
}

function sumDigit(a, b, c) {
  const t = val8(a) + val8(b) + bit(c);
  return oct8(t < 8n ? t : t - 8n);
}

function sumCarry(a, b, c) {
  return val8(a) + val8(b) + bit(c) >= 8n;
}

function addOct($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let c = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { if (c) {
  let $b = Cons(O1, Nil);
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $b = Nil;
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} }
  default: { let y = $v1.head; let yr = $v1.tail; let $n = Cons(sumDigit(O0, y, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; $p1 = yr; $p2 = sumCarry(O0, y, c); continue; }
} }
      default: { let x = $v.head; let xr = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $n = Cons(sumDigit(x, O0, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xr; $p1 = ys; $p2 = sumCarry(x, O0, c); continue; }
  default: { let y = $v1.head; let yr = $v1.tail; let $n = Cons(sumDigit(x, y, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xr; $p1 = yr; $p2 = sumCarry(x, y, c); continue; }
} }
    }
  }
}

function ofDec(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return Cons(O0, Nil); }
      case "D1": { return Cons(O1, Nil); }
      case "D2": { return Cons(O2, Nil); }
      case "D3": { return Cons(O3, Nil); }
      case "D4": { return Cons(O4, Nil); }
      case "D5": { return Cons(O5, Nil); }
      case "D6": { return Cons(O6, Nil); }
      case "D7": { return Cons(O7, Nil); }
      case "D8": { return Cons(O0, Cons(O1, Nil)); }
      default: return Cons(O1, Cons(O1, Nil));
    }
  }
}

function times10(acc) {
  return addOct(Cons(O0, acc), addOct(acc, acc, false), false);
}

function hornerOct($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = addOct(times10(acc), ofDec(d), false); continue; }
    }
  }
}

function octSpec(v) {
  return parseIntStr(joinWith("", fable$nlist$m$map(show8, reverse(hornerOct(fable$nlist$m$map(dec10, stringSplit(showInt(v), "")), Nil)))));
}

function hornerDec($p0, $p1) {
  while (true) {
    let ds = $p0;
    let a = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return a; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = a * 10n + val10(d); continue; }
    }
  }
}

function part1$m$run($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let v = $p1;
    let presses = $p2;
    let $v = presses;
    switch ($v.tag) {
      case "Nil": { return v; }
      default: { let i = $v.head; let rest = $v.tail; $p0 = bs; $p1 = press(index(i, bs), v); $p2 = rest; continue; }
    }
  }
}

const Three = S(S(S(Z)));

function part1$m$listed($p0, $p1) {
  while (true) {
    let x = $p0;
    let set = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let e = $v.head; let rest = $v.tail; if (e.v === x) {
  return true;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

function part1$m$witnessed($p0, $p1) {
  while (true) {
    let bs = $p0;
    let set = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (natLeq(lengthNat(e.path), Three) && part1$m$run(bs, 0n, e.path) === e.v) {
  $p0 = bs;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function part1$m$distinct($p0) {
  while (true) {
    let set = $p0;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (!part1$m$listed(e.v, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function part1$m$Complete(m, set) {
  return "(presses : List<Fin(m.n)>, IsTrue(natLeq(lengthNat<?A<m, set, presses>>(presses), Three))) -> IsTrue(part1.listed(m.n, part1.run(m.n, m.buttons, 0, presses), set))";
}

function atLeast($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let r = $p1;
    let set = $p2;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let e = $v.head; let rest = $v.tail; if (e.v === x && natLeq(r, e.left)) {
  return true;
} else {
  $p0 = x;
  $p1 = r;
  $p2 = rest;
  continue;
} }
    }
  }
}

function part1$m$allLead($p0, $p1, $p2, $p3) {
  while (true) {
    let bs = $p0;
    let v = $p1;
    let r = $p2;
    let set = $p3;
    let $v = bs;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let b = $v.head; let more = $v.tail; if (atLeast(press(b, v), r, set)) {
  $p0 = more;
  $p1 = v;
  $p2 = r;
  $p3 = set;
  continue;
} else {
  return false;
} }
    }
  }
}

function closedFrom(bs, set, w, left) {
  {
    const $sw = left;
    switch ($sw.tag) {
      case "Z": { return true; }
      default: { let r = $sw.pred; return part1$m$allLead(bs, w, r, set); }
    }
  }
}

function part1$m$closedAll($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let set = $p1;
    let part = $p2;
    let $v = part;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (closedFrom(bs, set, e.v, e.left)) {
  $p0 = bs;
  $p1 = set;
  $p2 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function digitsOf(v) {
  let ds = Cons(((($a, $b) => $b === 0n ? 0n : $a % $b))(v, 10n), Nil);
  let rest = ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, 10n);
  while (true) {
    if (!((rest > 0n))) {
      break;
    } else {
}
    ds = Cons(((($a, $b) => $b === 0n ? 0n : $a % $b))(rest, 10n), ds);
    rest = ((($a, $b) => $b === 0n ? 0n : $a / $b))(rest, 10n);
  }
  return ds;
}

function fromDigits(ds) {
  let v = 0n;
  {
    let $forcur = ds;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
        v = v * 10n + d;
      }
    }
  }
  return v;
}

function startsWithDigits($p0, $p1) {
  while (true) {
    let xs = $p0;
    let pat = $p1;
    let $v = pat;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let p = $v.head; let prest = $v.tail; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let x = $v1.head; let xrest = $v1.tail; if (x === p) {
  $p0 = xrest;
  $p1 = prest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function dropDigits($p0, $p1) {
  while (true) {
    let xs = $p0;
    let pat = $p1;
    let $v = pat;
    switch ($v.tag) {
      case "Nil": { return xs; }
      default: { let prest = $v.tail; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return Nil; }
  default: { let xrest = $v1.tail; $p0 = xrest; $p1 = prest; continue; }
} }
    }
  }
}

function replaceDigits(xs0, pat, by) {
  let xs = xs0;
  let out = Nil;
  while (true) {
    {
      const $s = xs;
      if ($s.tag === "Nil") {
        break;
      } else {
        {
          const x = $s.head;
          const rest = $s.tail;
          if (startsWithDigits(xs, pat)) {
            out = appendList(reverse(by), out);
            xs = dropDigits(xs, pat);
          } else {
            out = Cons(x, out);
            xs = rest;
          }
        }
      }
    }
  }
  return fromDigits(reverse(out)) === 0n ? Cons(0n, Nil) : reverse(out);
}

function octalQuick(v0) {
  let v = v0;
  let r = 0n;
  let place = 1n;
  while (true) {
    if (!((v > 0n))) {
      break;
    } else {
}
    r = r + ((($a, $b) => $b === 0n ? 0n : $a % $b))(v, 8n) * place;
    place = place * 10n;
    v = ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, 8n);
  }
  return r;
}

function quickPress(b, v) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "part1.Append": { let a = $sw.a; return v === 0n ? a : v * pow(10n, lengthInt(digitsOf(a))) + a; }
      case "Times": { let a = $sw.a; return v * a; }
      case "Divide": { let a = $sw.a; return ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, a); }
      case "Replace": { let a = $sw.a; let c = $sw.b; return fromDigits(replaceDigits(digitsOf(v), digitsOf(a), digitsOf(c))); }
      case "Oct": { return octalQuick(v); }
      default: return ((($a, $b) => $b === 0n ? 0n : $a / $b))(v, 10n);
    }
  }
}

function lengthInt(xs) {
  let k = 0n;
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
        k = k + 1n;
      }
    }
  }
  return k;
}

function part1$m$explore(m) {
  const pairs = fable$nlist$m$zip(finAll(m.n), toList(m.buttons));
  const seen = hashSetNew(Int$whas$wHashKey);
  hashSetAdd(Int$whas$wHashKey, seen, 0n);
  const start = MkEntry(0n, Nil, Three);
  let $sh4_found = Cons(start, Nil);
  let level = Cons(start, Nil);
  let left = Three;
  while (true) {
    {
      const $s = left;
      if ($s.tag === "Z") {
        break;
      } else {
        {
          const r = $s.pred;
          let next = Nil;
          {
            let $forcur = level;
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const e = $forcur.head;
              $forcur = $forcur.tail;
              {
                {
                  let $forcur = pairs;
                  while (true) {
                    if ($forcur.tag === "Nil") {
                      break;
                    } else {
}
                    const p = $forcur.head;
                    $forcur = $forcur.tail;
                    {
                      const w = quickPress(p.snd, e.v);
                      if (hashSetAdd(Int$whas$wHashKey, seen, w)) {
                        const f = MkEntry(w, appendList(e.path, Cons(p.fst, Nil)), r);
                        next = Cons(f, next);
                        $sh4_found = Cons(f, $sh4_found);
                      } else {
}
                    }
                  }
                }
              }
            }
          }
          level = next;
          left = r;
        }
      }
    }
  }
  return $sh4_found;
}

function number(s) {
  const k = parseIntStr(s);
  return String$whas$wEq.eq(showInt(k), s) && k >= 0n ? Some(k) : None;
}

function mapOpt(o, f) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let k = $sw.value; return Some(f(k)); }
    }
  }
}

function replaceOf(inner) {
  {
    const $sw = stringSplit(inner, "->");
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
  const $sw = number(a);
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let x = $sw.value; return mapOpt(number(b), (y) => Replace(x, y)); }
  }
}
  }
} }
  }
} }
    }
  }
}

function divideOf(s) {
  {
    const $sw = number(s);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let k = $sw.value; return k === 0n ? None : Some(Divide(k)); }
    }
  }
}

function buttonOfInner(inner) {
  return String$whas$wEq.eq(inner, "oct") ? Some(Oct) : String$whas$wEq.eq(inner, "bksp") ? Some(Bksp) : startsWith(inner, "*") ? mapOpt(number(inner.slice(Number(1n), Number(BigInt(inner.length)))), (k) => Times(k)) : startsWith(inner, "/") ? divideOf(inner.slice(Number(1n), Number(BigInt(inner.length)))) : containsStr(inner, "->") ? replaceOf(inner) : mapOpt(number(inner), (k) => part1$m$Append(k));
}

function buttonOf(tok) {
  return startsWith(tok, "[") && endsWith(tok, "]") && BigInt(tok.length) >= 2n ? buttonOfInner(tok.slice(Number(1n), Number(BigInt(tok.length) - 1n))) : None;
}

function buttonsAcc($p0, $p1) {
  while (true) {
    let toks = $p0;
    let acc = $p1;
    let $v = toks;
    switch ($v.tag) {
      case "Nil": { return Some(reverse(acc)); }
      default: { let t = $v.head; let rest = $v.tail; if (isEmptyStr(t)) {
  $p0 = rest;
  $p1 = acc;
  continue;
} else {
  let $v1 = buttonOf(t);
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let b = $v1.value; $p0 = rest; $p1 = Cons(b, acc); continue; }
  }
} }
    }
  }
}

function tokens($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; $p0 = rest; $p1 = appendList(acc, stringSplit(trim(l), " ")); continue; }
    }
  }
}

function parseMicrowave(txt) {
  {
    const $sw = buttonsAcc(tokens(stringSplit(txt, "\n"), Nil), Nil);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let bs = $sw.value; return Some(MkMicrowave(lengthNat(bs), fromList(bs))); }
    }
  }
}

function sumEntries($p0, $p1) {
  while (true) {
    let set = $p0;
    let acc = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let e = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc + e.v; continue; }
    }
  }
}

function part1$m$total(m, answer) {
  return sumEntries(answer.set, 0n);
}

function part1$m$certify(m, set) {
  return whenTrue(part1$m$witnessed(m.buttons, set), (sound) => whenTrue(part1$m$distinct(set), (once) => whenTrue(atLeast(0n, Three, set), (start) => whenTrue(part1$m$closedAll(m.buttons, set, set), (closed) => Some(part1$m$MkAnswer(set)), None), None), None), None);
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day05/input";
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
    case "Some": { let m = $sw.value; {
  const $sw = part1$m$certify(m, part1$m$explore(m));
  switch ($sw.tag) {
    case "Some": { let answer = $sw.value; return showInt(part1$m$total(m, answer)); }
    default: return "no certified answer";
  }
} }
    default: return "not a list of microwave buttons";
  }
}))(parseMicrowave(txt)));
}

function pressCap(b, v) {
  const w = press(b, v);
  return BigInt(showInt(w).length) <= 4n ? w : v;
}

const capCompiles = $irr;

function part2$m$run($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let v = $p1;
    let presses = $p2;
    let $v = presses;
    switch ($v.tag) {
      case "Nil": { return v; }
      default: { let i = $v.head; let rest = $v.tail; $p0 = bs; $p1 = pressCap(index(i, bs), v); $p2 = rest; continue; }
    }
  }
}

function part2$m$listed($p0, $p1) {
  while (true) {
    let x = $p0;
    let set = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let e = $v.head; let rest = $v.tail; if (e.v === x) {
  return true;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

function part2$m$witnessed($p0, $p1) {
  while (true) {
    let bs = $p0;
    let set = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (part2$m$run(bs, 0n, e.path) === e.v) {
  $p0 = bs;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function part2$m$distinct($p0) {
  while (true) {
    let set = $p0;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (!part2$m$listed(e.v, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function part2$m$Complete(m, set) {
  return "(presses : List<Fin(m.n)>) -> IsTrue(part2.listed(m.n, part2.run(m.n, m.buttons, 0, presses), set))";
}

function part2$m$allLead($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let v = $p1;
    let t = $p2;
    let $v = bs;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let b = $v.head; let more = $v.tail; if (part2$m$find(pressCap(b, v), t)) {
  $p0 = more;
  $p1 = v;
  $p2 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function part2$m$closedAll($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let t = $p1;
    let part = $p2;
    let $v = part;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (part2$m$allLead(bs, e.v, t)) {
  $p0 = bs;
  $p1 = t;
  $p2 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function memInt($p0, $p1) {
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

function insert(x, key, t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Bucket": { let xs = $sw.xs; return Bucket(Cons(x, xs)); }
      default: { let a = $sw.zero; let b = $sw.one; return part2$m$insertBy(((($a, $b) => $b === 0n ? 0n : $a % $b))(key, 2n) === 0n, x, ((($a, $b) => $b === 0n ? 0n : $a / $b))(key, 2n), a, b); }
    }
  }
}

function part2$m$insertBy(low, x, key, a, b) {
  return low ? Fork(insert(x, key, a), b) : Fork(a, insert(x, key, b));
}

function findKey(x, key, t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Bucket": { let xs = $sw.xs; return memInt(x, xs); }
      default: { let a = $sw.zero; let b = $sw.one; return findBy(((($a, $b) => $b === 0n ? 0n : $a % $b))(key, 2n) === 0n, x, ((($a, $b) => $b === 0n ? 0n : $a / $b))(key, 2n), a, b); }
    }
  }
}

function findBy(low, x, key, a, b) {
  return low ? findKey(x, key, a) : findKey(x, key, b);
}

function part2$m$find(x, t) {
  return findKey(x, x, t);
}

function inTrie($p0, $p1) {
  while (true) {
    let x = $p0;
    let t = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Bucket": { return memInt(x, $v.xs); }
      default: { let a = $v.zero; let b = $v.one; if (inTrie(x, a)) {
  return true;
} else {
  $p0 = x;
  $p1 = b;
  continue;
} }
    }
  }
}

function buildAcc($p0, $p1) {
  while (true) {
    let set = $p0;
    let t = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let e = $v.head; let rest = $v.tail; $p0 = rest; $p1 = insert(e.v, e.v, t); continue; }
    }
  }
}

function part2$m$indexOf(set) {
  return buildAcc(set, emptyTrie(Depth));
}

function below(x, set) {
  {
    const $sw = set;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: { let e = $sw.head; return x < e.v; }
    }
  }
}

function ascending($p0) {
  while (true) {
    let set = $p0;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (below(e.v, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function quickCap(b, v) {
  const w = quickPress(b, v);
  return w <= 9999n ? w : v;
}

function part2$m$explore(m) {
  const pairs = fable$nlist$m$zip(finAll(m.n), toList(m.buttons));
  const seen = hashSetNew(Int$whas$wHashKey);
  hashSetAdd(Int$whas$wHashKey, seen, 0n);
  const start = MkReached(0n, Nil);
  let $sh4_found = Cons(start, Nil);
  let level = Cons(start, Nil);
  let more = true;
  while (true) {
    if (!more) {
      break;
    } else {
}
    let next = Nil;
    {
      let $forcur = level;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const e = $forcur.head;
        $forcur = $forcur.tail;
        {
          {
            let $forcur = pairs;
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const p = $forcur.head;
              $forcur = $forcur.tail;
              {
                const w = quickCap(p.snd, e.v);
                if (hashSetAdd(Int$whas$wHashKey, seen, w)) {
                  const f = MkReached(w, appendList(e.path, Cons(p.fst, Nil)));
                  next = Cons(f, next);
                  $sh4_found = Cons(f, $sh4_found);
                } else {
}
              }
            }
          }
        }
      }
    }
    more = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return false; }
    default: return true;
  }
}))(next);
    level = next;
  }
  const arr = arrayFromList($sh4_found);
  arraySortBy((a, b) => a.v < b.v ? 0n - 1n : a.v > b.v ? 1n : 0n, arr);
  return arrayToList(arr);
}

function sumReached($p0, $p1) {
  while (true) {
    let set = $p0;
    let acc = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let e = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc + e.v; continue; }
    }
  }
}

function part2$m$total(m, answer) {
  return sumReached(answer.set, 0n);
}

function part2$m$certify(m, set) {
  return whenTrue(part2$m$witnessed(m.buttons, set), (sound) => whenTrue(ascending(set), (asc) => whenTrue(part2$m$listed(0n, set), (start) => whenTrue(part2$m$closedAll(m.buttons, part2$m$indexOf(set), set), (closed) => Some(part2$m$MkAnswer(set)), None), None), None), None);
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day05/input";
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
    case "Some": { let m = $sw.value; {
  const $sw = part2$m$certify(m, part2$m$explore(m));
  switch ($sw.tag) {
    case "Some": { let answer = $sw.value; return showInt(part2$m$total(m, answer)); }
    default: return "no certified answer";
  }
} }
    default: return "not a list of microwave buttons";
  }
}))(parseMicrowave(txt)));
}
part2$m$main();
