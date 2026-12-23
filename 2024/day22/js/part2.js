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
const Dir = { tag: "Dir" };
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

const Dec = (b) => "Dec";
const Yes = { tag: "Yes" };
const No = { tag: "No" };

const fable$nnatprops$m$NatTri = (a, b) => "fable:natprops.NatTri";
const fable$nnatprops$m$NatTriLt = { tag: "fable:natprops.NatTriLt" };
const fable$nnatprops$m$NatTriEq = { tag: "fable:natprops.NatTriEq" };
const fable$nnatprops$m$NatTriGt = { tag: "fable:natprops.NatTriGt" };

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

const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$Certified = (p) => ":.:..:.:..lib.prop.Certified";
const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$MkCertified = (value) => ({ tag: ":.:..:.:..lib.prop.MkCertified", value });

const Or = (A, B) => "Or";

const And = (A, B) => "And";

const Decided = (b) => "Decided";
const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTri = (a, b) => ":.:..:.:..lib.natprops.NatTri";
const $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriLt = { tag: ":.:..:.:..lib.natprops.NatTriLt" };
const $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriEq = { tag: ":.:..:.:..lib.natprops.NatTriEq" };
const $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriGt = { tag: ":.:..:.:..lib.natprops.NatTriGt" };

const LtOr = (j, m) => "LtOr";
const Below = (h) => ({ tag: "Below", h });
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

const Digit = "Digit";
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

const Bumped = "Bumped";
const MkBumped = (carry, ds) => ({ tag: "MkBumped", carry, ds });

const Next = (t, n, b) => "Next";
const MkNext = (same, up) => ({ tag: "MkNext", same, up });

const Num = "Num";
const MkNum = (first, more, bin) => ({ tag: "MkNum", first, more, bin });

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Quot = (n, d, q) => "Quot";
const MkQuot = (rest, sum, less) => ({ tag: "MkQuot", rest, sum, less });

const Rem = (n, d, r) => "Rem";
const MkRem = (times, sum, less) => ({ tag: "MkRem", times, sum, less });

const MulMixed = (k, w, n, m) => "MulMixed";
const MkMulMixed = (x, mixed, pruned) => ({ tag: "MkMulMixed", x, mixed, pruned });

const DivMixed = (k, w, n, m) => "DivMixed";
const MkDivMixed = (q, x, divided, mixed, pruned) => ({ tag: "MkDivMixed", q, x, divided, mixed, pruned });

const Trit = "Trit";
const Minus = { tag: "Minus" };
const Nought = { tag: "Nought" };
const Plus = { tag: "Plus" };

const Sums = (n) => "Sums";
const NoSums = { tag: "NoSums" };
const $n$d$n$d$d$n$d$n$d$dlib$dfirsts$m$Sum = (v) => ({ tag: ":.:..:.:..lib.firsts.Sum", v });
const Branch = (minus, nought, plus) => ({ tag: "Branch", minus, nought, plus });

const Three = (k) => "Three";
const MkThree = (minus, nought, plus) => ({ tag: "MkThree", minus, nought, plus });

const Top = (t) => "Top";
const MkTop = (v, key) => ({ tag: "MkTop", v, key });

const Rule = "Rule";
const MkRule = (times, over, again, bits) => ({ tag: "MkRule", times, over, again, bits });

const Evolves = (r, n, m) => "Evolves";
const MkEvolves = (a, b, first, second, third) => ({ tag: "MkEvolves", a, b, first, second, third });

const After = (r, k, n, m) => "After";
const Now = { tag: "Now" };
const Then = (p, before, last) => ({ tag: "Then", p, before, last });

const Totals = (r, k, buyers, sum) => "Totals";
const NoBuyers = { tag: "NoBuyers" };
const OneBuyer = (own, others) => ({ tag: "OneBuyer", own, others });

const Leap = (r, k) => "Leap";
const MkLeap = (m) => ({ tag: "MkLeap", m });

const part1$m$Sum = (r, k, buyers) => "part1.Sum";
const MkSum = (total) => ({ tag: "MkSum", total });

const NextOnes = (r, n, ms) => "NextOnes";
const End = { tag: "End" };
const Comes = (a, b, one, two, three, more) => ({ tag: "Comes", a, b, one, two, three, more });

const Quotes = (r, k, n, ps) => "Quotes";
const LastPrice = (p, price) => ({ tag: "LastPrice", p, price });
const Price = (p, price, m, new1, later) => ({ tag: "Price", p, price, m, new1, later });

const Change = "Change";
const MkChange = (nines, threes, ones) => ({ tag: "MkChange", nines, threes, ones });

const Sequence = "Sequence";
const MkSequence = (a, b, c, d) => ({ tag: "MkSequence", a, b, c, d });

const Takings = (r, k, s, buyers, sum) => "Takings";
const NoBuyer = { tag: "NoBuyer" };
const Buyer = (quotes, others) => ({ tag: "Buyer", quotes, others });

const Best = (r, k, buyers) => "Best";
const MkBest = (n, s) => ({ tag: "MkBest", n, s });

const Secret = "Secret";
const MkSecret = (b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23) => ({ tag: "MkSecret", b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23 });

const Window = "Window";
const MkWindow = (a, b, c, d, price) => ({ tag: "MkWindow", a, b, c, d, price });

const Table = (r, k, buyers) => "Table";
const MkTable = (sums) => ({ tag: "MkTable", sums });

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

function fable$nnatprops$m$natEqId(a, b) {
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
  const $sw = fable$nnatprops$m$natEqId(p, q);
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

function fable$nnatprops$m$natTrichotomy(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return fable$nnatprops$m$NatTriEq; }
    default: return fable$nnatprops$m$NatTriLt;
  }
} }
      default: { let p = $sw.pred; {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return fable$nnatprops$m$NatTriGt; }
    default: { let q = $sw.pred; {
  const $sw = fable$nnatprops$m$natTrichotomy(p, q);
  switch ($sw.tag) {
    case "fable:natprops.NatTriLt": { return fable$nnatprops$m$NatTriLt; }
    case "fable:natprops.NatTriEq": { return fable$nnatprops$m$NatTriEq; }
    default: return fable$nnatprops$m$NatTriGt;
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

function fable$nfunction$m$compose(g, f, x) {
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

function fable$ndecidable$m$natEqRefl($p0) {
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return {}; }
      default: { let p = $v.pred; $p0 = p; continue; }
    }
  }
}

function fable$ndecidable$m$natEqSym($p0, $p1, $p2) {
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

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$below($p0, $p1) {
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

function $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$natEqId(a, b) {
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
  const $sw = $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$natEqId(p, q);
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

function $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$natTrichotomy(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriEq; }
    default: return $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriLt;
  }
} }
      default: { let p = $sw.pred; {
  const $sw = b;
  switch ($sw.tag) {
    case "Z": { return $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriGt; }
    default: { let q = $sw.pred; {
  const $sw = $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$natTrichotomy(p, q);
  switch ($sw.tag) {
    case ":.:..:.:..lib.natprops.NatTriLt": { return $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriLt; }
    case ":.:..:.:..lib.natprops.NatTriEq": { return $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriEq; }
    default: return $n$d$n$d$d$n$d$n$d$dlib$dnatprops$m$NatTriGt;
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

const Finite = (A) => "{ all : () -> List<A> }";

const Digit$whas$wFinite = { all: () => Cons(D0, Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Cons(D6, Cons(D7, Cons(D8, Cons(D9, Nil)))))))))) };

function digitInt(d) {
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

function digitNat(d) {
  return intToNat(digitInt(d));
}

function digitEq(a, b) {
  return digitInt(a) === digitInt(b);
}

function digitBin(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return BZ; }
      case "D1": { return B1(BZ); }
      case "D2": { return B0(B1(BZ)); }
      case "D3": { return B1(B1(BZ)); }
      case "D4": { return B0(B0(B1(BZ))); }
      case "D5": { return B1(B0(B1(BZ))); }
      case "D6": { return B0(B1(B1(BZ))); }
      case "D7": { return B1(B1(B1(BZ))); }
      case "D8": { return B0(B0(B0(B1(BZ)))); }
      default: return B1(B0(B0(B1(BZ))));
    }
  }
}

function numFrom($p0, $p1) {
  while (true) {
    let acc = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = natAdd(natMul(acc, intToNat(10n)), digitNat(d)); $p1 = rest; continue; }
    }
  }
}

function numeral(ds) {
  return numFrom(Z, ds);
}

const tenBin = B0(B1(B0(B1(BZ))));

function binFrom($p0, $p1) {
  while (true) {
    let acc = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = add(mul(acc, tenBin), digitBin(d)); $p1 = rest; continue; }
    }
  }
}

function binNum(ds) {
  return binFrom(BZ, ds);
}

function $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$digitOf(c) {
  return digitIn(c, Digit$whas$wFinite.all());
}

function digitIn($p0, $p1) {
  while (true) {
    let c = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let d = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(showInt(digitInt(d)), c)) {
  return Some(d);
} else {
  $p0 = c;
  $p1 = rest;
  continue;
} }
    }
  }
}

function numeralOf(s) {
  {
    const $sw = stringSplit(s, "");
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let c = $sw.head; let rest = $sw.tail; return digitsOf(Cons(c, rest), Nil); }
    }
  }
}

function digitsOf($p0, $p1) {
  while (true) {
    let cs = $p0;
    let acc = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { if (fable$nlist$m$isEmpty(acc)) {
  return None;
} else {
  return Some(reverse(acc));
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$digitOf(c); switch ($v1.tag) {
  case "None": { return None; }
  default: { let d = $v1.value; $p0 = rest; $p1 = Cons(d, acc); continue; }
} }
    }
  }
}

function digitsText(ds) {
  {
    const $sw = ds;
    switch ($sw.tag) {
      case "Nil": { return ""; }
      default: { let d = $sw.head; let rest = $sw.tail; return showInt(digitInt(d)) + digitsText(rest); }
    }
  }
}

function nextDigit(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return D1; }
      case "D1": { return D2; }
      case "D2": { return D3; }
      case "D3": { return D4; }
      case "D4": { return D5; }
      case "D5": { return D6; }
      case "D6": { return D7; }
      case "D7": { return D8; }
      case "D8": { return D9; }
      default: return D0;
    }
  }
}

function prevDigit(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return D9; }
      case "D1": { return D0; }
      case "D2": { return D1; }
      case "D3": { return D2; }
      case "D4": { return D3; }
      case "D5": { return D4; }
      case "D6": { return D5; }
      case "D7": { return D6; }
      case "D8": { return D7; }
      default: return D8;
    }
  }
}

function write(a, d) {
  return natAdd(natMul(a, intToNat(10n)), digitNat(d));
}

function digitsInt($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = 10n * acc + digitInt(d); continue; }
    }
  }
}

function tens(ds) {
  {
    const $sw = ds;
    switch ($sw.tag) {
      case "Nil": { return S(Z); }
      default: { let rest = $sw.tail; return natMul(intToNat(10n), tens(rest)); }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return false; }
      case "D1": { return true; }
      case "D2": { return true; }
      case "D3": { return true; }
      case "D4": { return true; }
      case "D5": { return true; }
      case "D6": { return true; }
      case "D7": { return true; }
      case "D8": { return true; }
      default: return true;
    }
  }
}

function bump(ds) {
  {
    const $sw = ds;
    switch ($sw.tag) {
      case "Nil": { return MkBumped(true, Nil); }
      default: { let d = $sw.head; let rest = $sw.tail; return bumpAt(d, bump(rest)); }
    }
  }
}

function bumpAt(d, b) {
  {
    const $sw = b;
    let carry = $sw.carry;
    let r = $sw.ds;
    return bumpBy(d, carry, r);
  }
}

function bumpBy(d, carry, r) {
  return MkBumped(carry ? isNine(d) : false, Cons(carry ? nextDigit(d) : d, r));
}

function isNine(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D9": { return true; }
      case "D0": { return false; }
      case "D1": { return false; }
      case "D2": { return false; }
      case "D3": { return false; }
      case "D4": { return false; }
      case "D5": { return false; }
      case "D6": { return false; }
      case "D7": { return false; }
      default: return false;
    }
  }
}

function carried(b) {
  {
    const $sw = b;
    let carry = $sw.carry;
    let r = $sw.ds;
    return carry ? Cons(D1, r) : r;
  }
}

function nextNumeral(ds) {
  return carried(bump(ds));
}

function carryNat(carry, t) {
  return carry ? t : Z;
}

function digitLt(d, e) {
  return digitInt(d) < digitInt(e);
}

function digitsLeq($p0, $p1) {
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let d = $v.head; let xr = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let e = $v1.head; let yr = $v1.tail; if (digitLt(d, e)) {
  return true;
} else {
  if (digitLt(e, d)) {
    return false;
  } else {
    $p0 = xr;
    $p1 = yr;
    continue;
  }
} }
} }
    }
  }
}

function numDigits(x) {
  return Cons(x.first, x.more);
}

function numValue(x) {
  return numeral(numDigits(x));
}

function numOfDigits(d, more) {
  return MkNum(d, more, binNum(Cons(d, more)));
}

function numText(x) {
  return digitsText(numDigits(x));
}

function numGuess(s) {
  {
    const $sw = numeralOf(s);
    switch ($sw.tag) {
      case "None": { return numOfDigits(D0, Cons(D0, Nil)); }
      default: { let ds = $sw.value; {
  const $sw = ds;
  switch ($sw.tag) {
    case "Nil": { return numOfDigits(D0, Cons(D0, Nil)); }
    default: { let d = $sw.head; let rest = $sw.tail; return numOfDigits(d, rest); }
  }
} }
    }
  }
}

function tensBin(ds) {
  {
    const $sw = ds;
    switch ($sw.tag) {
      case "Nil": { return B1(BZ); }
      default: { let rest = $sw.tail; return mul(tenBin, tensBin(rest)); }
    }
  }
}

function printsAs($p0, $p1, $p2) {
  while (true) {
    let render = $p0;
    let xs = $p1;
    let text = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = text; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let more = $v.tail; let $v1 = text; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let l = $v1.head; let rest = $v1.tail; if (String$whas$wEq.eq(render(x), l)) {
  $p0 = render;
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

function keepRead(render, text, xs) {
  return whenTrue(printsAs(render, xs, text), (ok) => Some(MkRead(xs)), None);
}

function readBack(render, guess, text) {
  return keepRead(render, text, fable$nlist$m$map(guess, text));
}

function samePrint(render, x, l) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "None": { {
  const $sw = l;
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
} }
      default: { let a = $sw.value; {
  const $sw = l;
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let s = $sw.value; return String$whas$wEq.eq(render(a), s); }
  }
} }
    }
  }
}

function sameLines(xs, text) {
  return printsAs((s) => s, xs, text);
}

function readDoc(write, guess, text) {
  return keepDoc(write, text, guess(text));
}

function keepDoc(write, text, doc) {
  return whenTrue(sameLines(write(doc), text), (ok) => Some(MkDoc(doc)), None);
}

function textLines(txt) {
  return filter((l) => !isEmptyStr(l), fable$nlist$m$map(trim, stringSplit(txt, "\n")));
}

function charsOf(s) {
  return charsFrom(s, 0n, intToNat(BigInt(s.length)));
}

function charsFrom($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let s = $p0;
    let i = $p1;
    let n = $p2;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let m = $v.pred; let $n = Cons(s.slice(Number(i), Number(i + 1n)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = s; $p1 = i + 1n; $p2 = m; continue; }
    }
  }
}

function exactLines(txt) {
  return reverse(dropEmpty(reverse(fable$nlist$m$map(noReturn, stringSplit(txt, "\n")))));
}

function dropEmpty($p0) {
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let l = $v.head; let rest = $v.tail; if (isEmptyStr(l)) {
  $p0 = rest;
  continue;
} else {
  return ls;
} }
    }
  }
}

function noReturn(l) {
  return endsWith(l, "\r") ? l.slice(Number(0n), Number(BigInt(l.length) - 1n)) : l;
}

function beforeBlank(ls) {
  return reverse(beforeOnto(ls, Nil));
}

function beforeOnto($p0, $p1) {
  while (true) {
    let ls = $p0;
    let acc = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; if (isEmptyStr(l)) {
  return acc;
} else {
  $p0 = rest;
  $p1 = Cons(l, acc);
  continue;
} }
    }
  }
}

function afterBlank($p0) {
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let l = $v.head; let rest = $v.tail; if (isEmptyStr(l)) {
  return rest;
} else {
  $p0 = rest;
  continue;
} }
    }
  }
}

function word($p0, $p1) {
  while (true) {
    let ws = $p0;
    let i = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return ""; }
      default: { let w = $v.head; let rest = $v.tail; if (i <= 0n) {
  return w;
} else {
  $p0 = rest;
  $p1 = i - 1n;
  continue;
} }
    }
  }
}

function pow2(k) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "Z": { return S(Z); }
      default: { let j = $sw.pred; return dbl(pow2(j)); }
    }
  }
}

function bitAt($p0, $p1) {
  while (true) {
    let i = $p0;
    let n = $p1;
    let $v = i;
    switch ($v.tag) {
      case "Z": { return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$odd(n); }
      default: { let j = $v.pred; $p0 = j; $p1 = half(n); continue; }
    }
  }
}

function IsXor(a, b, x) {
  return "(i : Nat) -> Id<Bool>(bitAt(i, x), xor(bitAt(i, a), bitAt(i, b)))";
}

function bxor($p0, $p1) {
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
  default: { let y = $v1.h; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = y; continue; }
} }
    }
  }
}

function shr($p0, $p1) {
  while (true) {
    let k = $p0;
    let a = $p1;
    if (isZero(a)) {
      return BZ;
    } else {
      if (isZero(k)) {
        return a;
      } else {
        let $v = k;
        switch ($v.tag) {
          case "BZ": { return a; }
          case "B0": { let h = $v.h; $p0 = h; $p1 = shr(h, a); continue; }
          default: { let h = $v.h; return highBits(shr(h, shr(h, a))); }
        }
      }
    }
  }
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

function iter(n, f, x) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return x; }
      default: { let m = $sw.pred; return f(iter(m, f, x)); }
    }
  }
}

function iterLoop($p0, $p1, $p2) {
  while (true) {
    let n = $p0;
    let f = $p1;
    let x = $p2;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return x; }
      default: { let m = $v.pred; $p0 = m; $p1 = f; $p2 = f(x); continue; }
    }
  }
}

function regBin($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      default: { let b = $v.head; let t = $v.tail; if (b) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = t;
  continue;
} else {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = t;
  continue;
} }
    }
  }
}

function regVal(v) {
  return toNat(regBin(v));
}

function regInt(v) {
  return binInt(regBin(v));
}

function lowBits($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let w = $p0;
    let b = $p1;
    let $v = w;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(lowBit(b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = highBits(b); continue; }
    }
  }
}

function regXor($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let u = $p0;
    let v = $p1;
    let $v = u;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let s = $v.tail; let $v1 = v; switch ($v1.tag) {
  default: { let b = $v1.head; let t = $v1.tail; let $n = VCons(xor(a, b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = s; $p1 = t; continue; }
} }
    }
  }
}

function shiftIn($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let c = $p0;
    let v = $p1;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let b = $v.head; let t = $v.tail; let $n = VCons(c, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = b; $p1 = t; continue; }
    }
  }
}

function shiftUp(v) {
  return shiftIn(false, v);
}

function shiftDown(v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "VNil": { return VNil; }
      default: { let t = $sw.tail; return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$snoc(t, false); }
    }
  }
}

function upBy(k, v) {
  return iter(k, (z) => shiftUp(z), v);
}

function downBy(k, v) {
  return iter(k, (z) => shiftDown(z), v);
}

function twice(b) {
  return B0(b);
}

function zerosBelow(k, b) {
  return iter(k, (z) => twice(z), b);
}

function mixUp(k, v) {
  return regXor(v, upBy(k, v));
}

function mixDown(k, v) {
  return regXor(v, downBy(k, v));
}

function mixBit(a, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return a; }
      default: { let b = $sw.value; return xor(a, b); }
    }
  }
}

function bitOr(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: return $sw.value;
    }
  }
}

function regMask($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let u = $p0;
    let m = $p1;
    let $v = u;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let s = $v.tail; let $v1 = m; switch ($v1.tag) {
  default: { let o = $v1.head; let t = $v1.tail; let $n = VCons(mixBit(a, o), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = s; $p1 = t; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dregister$m$filled($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let m = $p0;
    let $v = m;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let o = $v.head; let t = $v.tail; let $n = VCons(bitOr(o), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function known($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let b = $v.head; let t = $v.tail; let $n = VCons(Some(b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function holeIn($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let c = $p0;
    let m = $p1;
    let $v = m;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let b = $v.head; let t = $v.tail; let $n = VCons(c, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = b; $p1 = t; continue; }
    }
  }
}

function holeOver(m) {
  {
    const $sw = m;
    switch ($sw.tag) {
      case "VNil": { return VNil; }
      default: { let t = $sw.tail; return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$snoc(t, None); }
    }
  }
}

function holesUp(k, v) {
  return iter(k, (z) => holeIn(None, z), known(v));
}

function holesDown(k, v) {
  return iter(k, (z) => holeOver(z), known(v));
}

const ten = intToNat(10n);

function digitThen(b, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return b ? D1 : D0; }
      case "D5": { return b ? D1 : D0; }
      case "D1": { return b ? D3 : D2; }
      case "D6": { return b ? D3 : D2; }
      case "D2": { return b ? D5 : D4; }
      case "D7": { return b ? D5 : D4; }
      case "D3": { return b ? D7 : D6; }
      case "D8": { return b ? D7 : D6; }
      case "D4": { return b ? D9 : D8; }
      default: return b ? D9 : D8;
    }
  }
}

function lastDigit(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "BZ": { return D0; }
      case "B0": { let h = $sw.h; return digitThen(false, lastDigit(h)); }
      default: { let h = $sw.h; return digitThen(true, lastDigit(h)); }
    }
  }
}

function carries(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return false; }
      case "D1": { return false; }
      case "D2": { return false; }
      case "D3": { return false; }
      case "D4": { return false; }
      case "D5": { return true; }
      case "D6": { return true; }
      case "D7": { return true; }
      case "D8": { return true; }
      default: return true;
    }
  }
}

function digitThen3(h, m, l, d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "D0": { return h ? m ? l ? D7 : D6 : l ? D5 : D4 : m ? l ? D3 : D2 : l ? D1 : D0; }
      case "D5": { return h ? m ? l ? D7 : D6 : l ? D5 : D4 : m ? l ? D3 : D2 : l ? D1 : D0; }
      case "D1": { return h ? m ? l ? D5 : D4 : l ? D3 : D2 : m ? l ? D1 : D0 : l ? D9 : D8; }
      case "D6": { return h ? m ? l ? D5 : D4 : l ? D3 : D2 : m ? l ? D1 : D0 : l ? D9 : D8; }
      case "D2": { return h ? m ? l ? D3 : D2 : l ? D1 : D0 : m ? l ? D9 : D8 : l ? D7 : D6; }
      case "D7": { return h ? m ? l ? D3 : D2 : l ? D1 : D0 : m ? l ? D9 : D8 : l ? D7 : D6; }
      case "D3": { return h ? m ? l ? D1 : D0 : l ? D9 : D8 : m ? l ? D7 : D6 : l ? D5 : D4; }
      case "D8": { return h ? m ? l ? D1 : D0 : l ? D9 : D8 : m ? l ? D7 : D6 : l ? D5 : D4; }
      case "D4": { return h ? m ? l ? D9 : D8 : l ? D7 : D6 : m ? l ? D5 : D4 : l ? D3 : D2; }
      default: return h ? m ? l ? D9 : D8 : l ? D7 : D6 : m ? l ? D5 : D4 : l ? D3 : D2;
    }
  }
}

function tritEq(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Minus": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Minus": { return true; }
    case "Nought": { return false; }
    default: return false;
  }
} }
      case "Nought": { {
  const $sw = b;
  switch ($sw.tag) {
    case "Nought": { return true; }
    case "Minus": { return false; }
    default: return false;
  }
} }
      default: {
  const $sw = b;
  switch ($sw.tag) {
    case "Plus": { return true; }
    case "Minus": { return false; }
    default: return false;
  }
}
    }
  }
}

function at($p0, $p1) {
  while (true) {
    let t = $p0;
    let key = $p1;
    let $v = t;
    switch ($v.tag) {
      case "NoSums": { return 0n; }
      case ":.:..:.:..lib.firsts.Sum": { return $v.v; }
      default: { let a = $v.minus; let b = $v.nought; let c = $v.plus; let $v1 = key; switch ($v1.tag) {
  default: { let x = $v1.head; let more = $v1.tail; let $v2 = x; switch ($v2.tag) {
  case "Minus": { $p0 = a; $p1 = more; continue; }
  case "Nought": { $p0 = b; $p1 = more; continue; }
  default: { $p0 = c; $p1 = more; continue; }
} }
} }
    }
  }
}

function agrees($p0, $p1, $p2) {
  while (true) {
    let tests = $p0;
    let key = $p1;
    let x = $p2;
    let $v = tests;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let f = $v.head; let fs = $v.tail; let $v1 = key; switch ($v1.tag) {
  default: { let k = $v1.head; let more = $v1.tail; if (tritEq(f(x), k)) {
  $p0 = fs;
  $p1 = more;
  $p2 = x;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function firstWorth($p0, $p1, $p2, $p3) {
  while (true) {
    let worth = $p0;
    let tests = $p1;
    let key = $p2;
    let xs = $p3;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return 0n; }
      default: { let x = $v.head; let more = $v.tail; if (agrees(tests, key, x)) {
  return worth(x);
} else {
  $p0 = worth;
  $p1 = tests;
  $p2 = key;
  $p3 = more;
  continue;
} }
    }
  }
}

function having($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let k = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let more = $v.tail; if (tritEq(f(x), k)) {
  let $n = Cons(x, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = f;
  $p1 = k;
  $p2 = more;
  continue;
} else {
  $p0 = f;
  $p1 = k;
  $p2 = more;
  continue;
} }
    }
  }
}

function opened(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "NoSums": { return MkThree(NoSums, NoSums, NoSums); }
      default: { let a = $sw.minus; let b = $sw.nought; let c = $sw.plus; return MkThree(a, b, c); }
    }
  }
}

function child(x, o) {
  {
    const $sw = o;
    let a = $sw.minus;
    let b = $sw.nought;
    let c = $sw.plus;
    {
      const $sw = x;
      switch ($sw.tag) {
        case "Minus": { return a; }
        case "Nought": { return b; }
        default: return c;
      }
    }
  }
}

function leafPlus(v, t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "NoSums": { return $n$d$n$d$d$n$d$n$d$dlib$dfirsts$m$Sum(v); }
      default: { let w = $sw.v; return $n$d$n$d$d$n$d$n$d$dlib$dfirsts$m$Sum(v + w); }
    }
  }
}

function addOne($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let worth = $p0;
    let tests = $p1;
    let x = $p2;
    let t = $p3;
    let $v = tests;
    switch ($v.tag) {
      case "VNil": { let $b = leafPlus(worth(x), t); if ($t === undefined) {
  return $b;
} else {
  $t.plus = $b;
  return $h;
} }
      default: { let f = $v.head; let fs = $v.tail; let $v1 = opened(t); switch ($v1.tag) {
  default: { let a = $v1.minus; let b = $v1.nought; let c = $v1.plus; let $v2 = f(x); switch ($v2.tag) {
  case "Minus": { let $b = Branch(addOne(worth, fs, x, a), b, c); if ($t === undefined) {
  return $b;
} else {
  $t.plus = $b;
  return $h;
} }
  case "Nought": { let $b = Branch(a, addOne(worth, fs, x, b), c); if ($t === undefined) {
  return $b;
} else {
  $t.plus = $b;
  return $h;
} }
  default: { let $n = Branch(a, b, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.plus = $n;
} $t = $n; $p0 = worth; $p1 = fs; $p2 = x; $p3 = c; continue; }
} }
} }
    }
  }
}

function addFirsts($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let worth = $p0;
    let tests = $p1;
    let xs = $p2;
    let t = $p3;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = t; if ($t === undefined) {
  return $b;
} else {
  $t.plus = $b;
  return $h;
} }
      default: { let x = $v.head; let more = $v.tail; let $v1 = more; switch ($v1.tag) {
  case "Nil": { let $b = addOne(worth, tests, x, t); if ($t === undefined) {
  return $b;
} else {
  $t.plus = $b;
  return $h;
} }
  default: { let $v2 = tests; switch ($v2.tag) {
  case "VNil": { let $b = leafPlus(worth(x), t); if ($t === undefined) {
  return $b;
} else {
  $t.plus = $b;
  return $h;
} }
  default: { let f = $v2.head; let fs = $v2.tail; let $v3 = opened(t); switch ($v3.tag) {
  default: { let a = $v3.minus; let b = $v3.nought; let c = $v3.plus; let $n = Branch(addFirsts(worth, fs, having(f, Minus, xs), a), addFirsts(worth, fs, having(f, Nought, xs), b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.plus = $n;
} $t = $n; $p0 = worth; $p1 = fs; $p2 = having(f, Plus, xs); $p3 = c; continue; }
} }
} }
} }
    }
  }
}

function noughts($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(Nought, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; continue; }
    }
  }
}

function topOf(n, t) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = t;
  switch ($sw.tag) {
    case "NoSums": { return MkTop(0n, VNil); }
    default: { let v = $sw.v; return MkTop(v, VNil); }
  }
} }
      default: { let k = $sw.pred; {
  const $sw = t;
  switch ($sw.tag) {
    case "NoSums": { return MkTop(0n, VCons(Nought, noughts(k))); }
    default: { let a = $sw.minus; let b = $sw.nought; let c = $sw.plus; return ofThree(topOf(k, a), topOf(k, b), topOf(k, c)); }
  }
} }
    }
  }
}

function ofThree(x, y, z) {
  return byFirst(x, y, z, x.v <= y.v);
}

function byFirst(x, y, z, s) {
  if (s) {
    return bySecond(x, y, z, y.v <= z.v);
  } else {
}
  return byThird(x, y, z, x.v <= z.v);
}

function bySecond(x, y, z, s) {
  if (s) {
    return MkTop(z.v, VCons(Plus, z.key));
  } else {
}
  return MkTop(y.v, VCons(Nought, y.key));
}

function byThird(x, y, z, s) {
  if (s) {
    return MkTop(z.v, VCons(Plus, z.key));
  } else {
}
  return MkTop(x.v, VCons(Minus, x.key));
}

function Linear(f) {
  return "(u : Vec<Bool>(n), v : Vec<Bool>(n)) -> Id<Vec<Bool>(w)>(f(regXor<n>(u, v)), regXor<w>(f(u), f(v)))";
}

function zeros($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let w = $p0;
    let $v = w;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(false, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; continue; }
    }
  }
}

function columns($p0, $p1) {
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
      default: { let k = $v.pred; let $n = VCons(f(VCons(true, zeros(k))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = (v) => f(VCons(false, v)); continue; }
    }
  }
}

function apply($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let m = $p1;
    let v = $p2;
    let $v = m;
    switch ($v.tag) {
      case "VNil": { return zeros(w); }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = v; switch ($v1.tag) {
  default: { let b = $v1.head; let t = $v1.tail; if (b) {
  return regXor(c, apply(w, rest, t));
} else {
  $p0 = w;
  $p1 = rest;
  $p2 = t;
  continue;
} }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dxorlinear$m$compose($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let w = $p0;
    let m = $p1;
    let k = $p2;
    let $v = k;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $n = VCons(apply(w, m, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = w; $p1 = m; $p2 = rest; continue; }
    }
  }
}

function matrixPower($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let steps = $p1;
    let m = $p2;
    let $v = steps;
    switch ($v.tag) {
      case "BZ": { return columns(w, (v) => v); }
      case "B0": { let h = $v.h; $p0 = w; $p1 = h; $p2 = $n$d$n$d$d$n$d$n$d$dlib$dxorlinear$m$compose(w, m, m); continue; }
      default: return $n$d$n$d$d$n$d$n$d$dlib$dxorlinear$m$compose(w, m, matrixPower(w, $v.h, $n$d$n$d$d$n$d$n$d$dlib$dxorlinear$m$compose(w, m, m)));
    }
  }
}

function leap(w, steps, f) {
  return matrixPower(w, steps, columns(w, f));
}

const monkeys = MkRule(intToNat(6n), intToNat(5n), intToNat(11n), intToNat(24n));

function next(r, v) {
  return mixUp(r.again, mixDown(r.over, mixUp(r.times, v)));
}

function leapOf(r, steps) {
  return MkLeap(leap(r.bits, steps.bin, (v) => next(r, v)));
}

function part1$m$withBuyer(r, l, n, s) {
  return counted(r, apply(r.bits, l.m, lowBits(r.bits, n.bin)), s);
}

function counted(r, v, s) {
  return MkSum(add(regBin(v), s.total));
}

function sumBack($p0, $p1, $p2, $p3) {
  while (true) {
    let r = $p0;
    let l = $p1;
    let back = $p2;
    let acc = $p3;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let n = $v.head; let more = $v.tail; $p0 = r; $p1 = l; $p2 = more; $p3 = part1$m$withBuyer(r, l, n, acc); continue; }
    }
  }
}

function forwards(r, s) {
  return MkSum(s.total);
}

function part1$m$solve(r, l, ns) {
  return forwards(r, sumBack(r, l, reverse(ns), MkSum(BZ)));
}

function part1$m$shown(r, s) {
  return showInt(binInt(s.total));
}

function bitsFrom($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let w = $p0;
    let n = $p1;
    let power = $p2;
    let $v = w;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(((($a, $b) => $b === 0n ? 0n : $a % $b))(((($a, $b) => $b === 0n ? 0n : $a / $b))(n, power), 2n) === 1n, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = n; $p2 = 2n * power; continue; }
    }
  }
}

function bits(r, n) {
  return bitsFrom(r.bits, n, 1n);
}

const powers = Refl;

const mixed = Refl;

const pruned = Refl;

const aDay = numOfDigits(D2, Cons(D0, Cons(D0, Cons(D0, Nil))));

function leapFor(r, steps) {
  return whenTrue(isZero(steps.bin) ? false : true, (some) => Some(leapOf(r, steps)), None);
}

function part1$m$report(steps, text) {
  {
    const $sw = readBack(numText, numGuess, text);
    switch ($sw.tag) {
      case "None": { return "refused: a line is not a number (digits only)"; }
      default: { let read = $sw.value; {
  const $sw = leapFor(monkeys, steps);
  switch ($sw.tag) {
    case "None": { return "refused: no new secret number is asked for"; }
    default: { let l = $sw.value; return part1$m$shown(monkeys, part1$m$solve(monkeys, l, read.items)); }
  }
} }
    }
  }
}

function part1$m$main() {
  const given = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day22/input";
  }
}))(given);
  const second = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return numText(aDay);
  }
} }
    default: return numText(aDay);
  }
}))(given);
  if (!String$whas$wEq.eq(numText(numGuess(second)), second)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: not a number of evolutions: " + second);
    return {};
  } else {
}
  const read = readText(path);
  if (isNone(read)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part1$m$report(numGuess(second), textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}

function tritInt(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Minus": { return 0n - 1n; }
      case "Nought": { return 0n; }
      default: return 1n;
    }
  }
}

function by(c) {
  return 9n * tritInt(c.nines) + 3n * tritInt(c.threes) + tritInt(c.ones);
}

function moves(p, c, q) {
  return digitInt(p) + by(c) === digitInt(q);
}

function follows(s, p0, p1, p2, p3, p4) {
  return moves(p0, s.a, p1) ? moves(p1, s.b, p2) ? moves(p2, s.c, p3) ? moves(p3, s.d, p4) : false : false : false;
}

function sale(s, p0, later) {
  {
    const $sw = later;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let p1 = $sw.head; let l1 = $sw.tail; {
  const $sw = l1;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let p2 = $sw.head; let l2 = $sw.tail; {
  const $sw = l2;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let p3 = $sw.head; let l3 = $sw.tail; {
  const $sw = l3;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let p4 = $sw.head; return follows(s, p0, p1, p2, p3, p4) ? Some(p4) : None; }
  }
} }
  }
} }
  }
} }
    }
  }
}

function earned($p0, $p1) {
  while (true) {
    let s = $p0;
    let ps = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { return 0n; }
      default: { let p0 = $v.head; let later = $v.tail; let $v1 = sale(s, p0, later); switch ($v1.tag) {
  case "Some": { return digitInt($v1.value); }
  default: { $p0 = s; $p1 = later; continue; }
} }
    }
  }
}

function bitsOf(s) {
  {
    const $sw = s;
    let b0 = $sw.b0;
    let b1 = $sw.b1;
    let b2 = $sw.b2;
    let b3 = $sw.b3;
    let b4 = $sw.b4;
    let b5 = $sw.b5;
    let b6 = $sw.b6;
    let b7 = $sw.b7;
    let b8 = $sw.b8;
    let b9 = $sw.b9;
    let b10 = $sw.b10;
    let b11 = $sw.b11;
    let b12 = $sw.b12;
    let b13 = $sw.b13;
    let b14 = $sw.b14;
    let b15 = $sw.b15;
    let b16 = $sw.b16;
    let b17 = $sw.b17;
    let b18 = $sw.b18;
    let b19 = $sw.b19;
    let b20 = $sw.b20;
    let b21 = $sw.b21;
    let b22 = $sw.b22;
    let b23 = $sw.b23;
    return VCons(b0, VCons(b1, VCons(b2, VCons(b3, VCons(b4, VCons(b5, VCons(b6, VCons(b7, VCons(b8, VCons(b9, VCons(b10, VCons(b11, VCons(b12, VCons(b13, VCons(b14, VCons(b15, VCons(b16, VCons(b17, VCons(b18, VCons(b19, VCons(b20, VCons(b21, VCons(b22, VCons(b23, VNil))))))))))))))))))))))));
  }
}

function step(s) {
  {
    const $s = s;
    {
      const b0 = $s.b0;
      const b1 = $s.b1;
      const b2 = $s.b2;
      const b3 = $s.b3;
      const b4 = $s.b4;
      const b5 = $s.b5;
      const b6 = $s.b6;
      const b7 = $s.b7;
      const b8 = $s.b8;
      const b9 = $s.b9;
      const b10 = $s.b10;
      const b11 = $s.b11;
      const b12 = $s.b12;
      const b13 = $s.b13;
      const b14 = $s.b14;
      const b15 = $s.b15;
      const b16 = $s.b16;
      const b17 = $s.b17;
      const b18 = $s.b18;
      const b19 = $s.b19;
      const b20 = $s.b20;
      const b21 = $s.b21;
      const b22 = $s.b22;
      const b23 = $s.b23;
      const x6 = xor(b6, b0);
      const x7 = xor(b7, b1);
      const x8 = xor(b8, b2);
      const x9 = xor(b9, b3);
      const x10 = xor(b10, b4);
      const x11 = xor(b11, b5);
      const x12 = xor(b12, b6);
      const x13 = xor(b13, b7);
      const x14 = xor(b14, b8);
      const x15 = xor(b15, b9);
      const x16 = xor(b16, b10);
      const x17 = xor(b17, b11);
      const x18 = xor(b18, b12);
      const x19 = xor(b19, b13);
      const x20 = xor(b20, b14);
      const x21 = xor(b21, b15);
      const x22 = xor(b22, b16);
      const x23 = xor(b23, b17);
      const y0 = xor(b0, b5);
      const y1 = xor(b1, x6);
      const y2 = xor(b2, x7);
      const y3 = xor(b3, x8);
      const y4 = xor(b4, x9);
      const y5 = xor(b5, x10);
      const y6 = xor(x6, x11);
      const y7 = xor(x7, x12);
      const y8 = xor(x8, x13);
      const y9 = xor(x9, x14);
      const y10 = xor(x10, x15);
      const y11 = xor(x11, x16);
      const y12 = xor(x12, x17);
      const y13 = xor(x13, x18);
      const y14 = xor(x14, x19);
      const y15 = xor(x15, x20);
      const y16 = xor(x16, x21);
      const y17 = xor(x17, x22);
      const y18 = xor(x18, x23);
      const z11 = xor(y11, y0);
      const z12 = xor(y12, y1);
      const z13 = xor(y13, y2);
      const z14 = xor(y14, y3);
      const z15 = xor(y15, y4);
      const z16 = xor(y16, y5);
      const z17 = xor(y17, y6);
      const z18 = xor(y18, y7);
      const z19 = xor(x19, y8);
      const z20 = xor(x20, y9);
      const z21 = xor(x21, y10);
      const z22 = xor(x22, y11);
      const z23 = xor(x23, y12);
      return MkSecret(y0, y1, y2, y3, y4, y5, y6, y7, y8, y9, y10, z11, z12, z13, z14, z15, z16, z17, z18, z19, z20, z21, z22, z23);
    }
  }
}

function one(s) {
  {
    const $sw = s;
    let b0 = $sw.b0;
    let b1 = $sw.b1;
    let b2 = $sw.b2;
    let b3 = $sw.b3;
    let b4 = $sw.b4;
    let b5 = $sw.b5;
    let b6 = $sw.b6;
    let b7 = $sw.b7;
    let b8 = $sw.b8;
    let b9 = $sw.b9;
    let b10 = $sw.b10;
    let b11 = $sw.b11;
    let b12 = $sw.b12;
    let b13 = $sw.b13;
    let b14 = $sw.b14;
    let b15 = $sw.b15;
    let b16 = $sw.b16;
    let b17 = $sw.b17;
    let b18 = $sw.b18;
    let b19 = $sw.b19;
    let b20 = $sw.b20;
    let b21 = $sw.b21;
    let b22 = $sw.b22;
    let b23 = $sw.b23;
    return MkSecret(b0, b1, b2, b3, b4, b5, xor(b6, b0), xor(b7, b1), xor(b8, b2), xor(b9, b3), xor(b10, b4), xor(b11, b5), xor(b12, b6), xor(b13, b7), xor(b14, b8), xor(b15, b9), xor(b16, b10), xor(b17, b11), xor(b18, b12), xor(b19, b13), xor(b20, b14), xor(b21, b15), xor(b22, b16), xor(b23, b17));
  }
}

function two(s) {
  {
    const $sw = s;
    let b0 = $sw.b0;
    let b1 = $sw.b1;
    let b2 = $sw.b2;
    let b3 = $sw.b3;
    let b4 = $sw.b4;
    let b5 = $sw.b5;
    let b6 = $sw.b6;
    let b7 = $sw.b7;
    let b8 = $sw.b8;
    let b9 = $sw.b9;
    let b10 = $sw.b10;
    let b11 = $sw.b11;
    let b12 = $sw.b12;
    let b13 = $sw.b13;
    let b14 = $sw.b14;
    let b15 = $sw.b15;
    let b16 = $sw.b16;
    let b17 = $sw.b17;
    let b18 = $sw.b18;
    let b19 = $sw.b19;
    let b20 = $sw.b20;
    let b21 = $sw.b21;
    let b22 = $sw.b22;
    let b23 = $sw.b23;
    return MkSecret(xor(b0, b5), xor(b1, b6), xor(b2, b7), xor(b3, b8), xor(b4, b9), xor(b5, b10), xor(b6, b11), xor(b7, b12), xor(b8, b13), xor(b9, b14), xor(b10, b15), xor(b11, b16), xor(b12, b17), xor(b13, b18), xor(b14, b19), xor(b15, b20), xor(b16, b21), xor(b17, b22), xor(b18, b23), b19, b20, b21, b22, b23);
  }
}

function three(s) {
  {
    const $sw = s;
    let b0 = $sw.b0;
    let b1 = $sw.b1;
    let b2 = $sw.b2;
    let b3 = $sw.b3;
    let b4 = $sw.b4;
    let b5 = $sw.b5;
    let b6 = $sw.b6;
    let b7 = $sw.b7;
    let b8 = $sw.b8;
    let b9 = $sw.b9;
    let b10 = $sw.b10;
    let b11 = $sw.b11;
    let b12 = $sw.b12;
    let b13 = $sw.b13;
    let b14 = $sw.b14;
    let b15 = $sw.b15;
    let b16 = $sw.b16;
    let b17 = $sw.b17;
    let b18 = $sw.b18;
    let b19 = $sw.b19;
    let b20 = $sw.b20;
    let b21 = $sw.b21;
    let b22 = $sw.b22;
    let b23 = $sw.b23;
    return MkSecret(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, xor(b11, b0), xor(b12, b1), xor(b13, b2), xor(b14, b3), xor(b15, b4), xor(b16, b5), xor(b17, b6), xor(b18, b7), xor(b19, b8), xor(b20, b9), xor(b21, b10), xor(b22, b11), xor(b23, b12));
  }
}

function fromBits(v) {
  {
    const $sw = v;
    let b0 = $sw.head;
    let v1 = $sw.tail;
    {
      const $sw = v1;
      let b1 = $sw.head;
      let v2 = $sw.tail;
      {
        const $sw = v2;
        let b2 = $sw.head;
        let v3 = $sw.tail;
        {
          const $sw = v3;
          let b3 = $sw.head;
          let v4 = $sw.tail;
          {
            const $sw = v4;
            let b4 = $sw.head;
            let v5 = $sw.tail;
            {
              const $sw = v5;
              let b5 = $sw.head;
              let v6 = $sw.tail;
              {
                const $sw = v6;
                let b6 = $sw.head;
                let v7 = $sw.tail;
                {
                  const $sw = v7;
                  let b7 = $sw.head;
                  let v8 = $sw.tail;
                  {
                    const $sw = v8;
                    let b8 = $sw.head;
                    let v9 = $sw.tail;
                    {
                      const $sw = v9;
                      let b9 = $sw.head;
                      let v10 = $sw.tail;
                      {
                        const $sw = v10;
                        let b10 = $sw.head;
                        let v11 = $sw.tail;
                        {
                          const $sw = v11;
                          let b11 = $sw.head;
                          let v12 = $sw.tail;
                          {
                            const $sw = v12;
                            let b12 = $sw.head;
                            let v13 = $sw.tail;
                            {
                              const $sw = v13;
                              let b13 = $sw.head;
                              let v14 = $sw.tail;
                              {
                                const $sw = v14;
                                let b14 = $sw.head;
                                let v15 = $sw.tail;
                                {
                                  const $sw = v15;
                                  let b15 = $sw.head;
                                  let v16 = $sw.tail;
                                  {
                                    const $sw = v16;
                                    let b16 = $sw.head;
                                    let v17 = $sw.tail;
                                    {
                                      const $sw = v17;
                                      let b17 = $sw.head;
                                      let v18 = $sw.tail;
                                      {
                                        const $sw = v18;
                                        let b18 = $sw.head;
                                        let v19 = $sw.tail;
                                        {
                                          const $sw = v19;
                                          let b19 = $sw.head;
                                          let v20 = $sw.tail;
                                          {
                                            const $sw = v20;
                                            let b20 = $sw.head;
                                            let v21 = $sw.tail;
                                            {
                                              const $sw = v21;
                                              let b21 = $sw.head;
                                              let v22 = $sw.tail;
                                              {
                                                const $sw = v22;
                                                let b22 = $sw.head;
                                                let v23 = $sw.tail;
                                                {
                                                  const $sw = v23;
                                                  let b23 = $sw.head;
                                                  return MkSecret(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23);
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
          }
        }
      }
    }
  }
}

function load(b) {
  return fromBits(lowBits(monkeys.bits, b));
}

function eightSteps(f, s) {
  {
    const $sw = s;
    let b0 = $sw.b0;
    let b1 = $sw.b1;
    let b2 = $sw.b2;
    let b3 = $sw.b3;
    let b4 = $sw.b4;
    let b5 = $sw.b5;
    let b6 = $sw.b6;
    let b7 = $sw.b7;
    let b8 = $sw.b8;
    let b9 = $sw.b9;
    let b10 = $sw.b10;
    let b11 = $sw.b11;
    let b12 = $sw.b12;
    let b13 = $sw.b13;
    let b14 = $sw.b14;
    let b15 = $sw.b15;
    let b16 = $sw.b16;
    let b17 = $sw.b17;
    let b18 = $sw.b18;
    let b19 = $sw.b19;
    let b20 = $sw.b20;
    let b21 = $sw.b21;
    let b22 = $sw.b22;
    let b23 = $sw.b23;
    return f(b2, b1, b0, f(b5, b4, b3, f(b8, b7, b6, f(b11, b10, b9, f(b14, b13, b12, f(b17, b16, b15, f(b20, b19, b18, f(b23, b22, b21, D0))))))));
  }
}

function part2$m$digitOf(s) {
  return eightSteps(digitThen3, s);
}

function bitSteps(f, v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "VNil": { return D0; }
      default: { let b = $sw.head; let t = $sw.tail; return f(b, bitSteps(f, t)); }
    }
  }
}

function pricesFrom($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let go = $p0;
    let digit = $p1;
    let k = $p2;
    let s = $p3;
    let $v = k;
    switch ($v.tag) {
      case "Z": { let $b = Cons(digit(s), Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let j = $v.pred; let $n = Cons(digit(s), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = go; $p1 = digit; $p2 = j; $p3 = go(s); continue; }
    }
  }
}

function pricesBy(go, digit, start, k, b) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "Z": { return Cons(lastDigit(b), Nil); }
      default: { let j = $sw.pred; return Cons(lastDigit(b), pricesFrom(go, digit, j, go(start(b)))); }
    }
  }
}

function prices(k, b) {
  return pricesBy(step, part2$m$digitOf, load, k, b);
}

const down9 = MkChange(Minus, Nought, Nought);

const down8 = MkChange(Minus, Nought, Plus);

const down7 = MkChange(Minus, Plus, Minus);

const down6 = MkChange(Minus, Plus, Nought);

const down5 = MkChange(Minus, Plus, Plus);

const down4 = MkChange(Nought, Minus, Minus);

const down3 = MkChange(Nought, Minus, Nought);

const down2 = MkChange(Nought, Minus, Plus);

const down1 = MkChange(Nought, Nought, Minus);

const flat = MkChange(Nought, Nought, Nought);

const up1 = MkChange(Nought, Nought, Plus);

const up2 = MkChange(Nought, Plus, Minus);

const up3 = MkChange(Nought, Plus, Nought);

const up4 = MkChange(Nought, Plus, Plus);

const up5 = MkChange(Plus, Minus, Minus);

const up6 = MkChange(Plus, Minus, Nought);

const up7 = MkChange(Plus, Minus, Plus);

const up8 = MkChange(Plus, Nought, Minus);

const up9 = MkChange(Plus, Nought, Nought);

function change(p, q) {
  {
    const $sw = p;
    switch ($sw.tag) {
      case "D0": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return flat; }
    case "D1": { return up1; }
    case "D2": { return up2; }
    case "D3": { return up3; }
    case "D4": { return up4; }
    case "D5": { return up5; }
    case "D6": { return up6; }
    case "D7": { return up7; }
    case "D8": { return up8; }
    default: return up9;
  }
} }
      case "D1": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down1; }
    case "D1": { return flat; }
    case "D2": { return up1; }
    case "D3": { return up2; }
    case "D4": { return up3; }
    case "D5": { return up4; }
    case "D6": { return up5; }
    case "D7": { return up6; }
    case "D8": { return up7; }
    default: return up8;
  }
} }
      case "D2": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down2; }
    case "D1": { return down1; }
    case "D2": { return flat; }
    case "D3": { return up1; }
    case "D4": { return up2; }
    case "D5": { return up3; }
    case "D6": { return up4; }
    case "D7": { return up5; }
    case "D8": { return up6; }
    default: return up7;
  }
} }
      case "D3": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down3; }
    case "D1": { return down2; }
    case "D2": { return down1; }
    case "D3": { return flat; }
    case "D4": { return up1; }
    case "D5": { return up2; }
    case "D6": { return up3; }
    case "D7": { return up4; }
    case "D8": { return up5; }
    default: return up6;
  }
} }
      case "D4": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down4; }
    case "D1": { return down3; }
    case "D2": { return down2; }
    case "D3": { return down1; }
    case "D4": { return flat; }
    case "D5": { return up1; }
    case "D6": { return up2; }
    case "D7": { return up3; }
    case "D8": { return up4; }
    default: return up5;
  }
} }
      case "D5": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down5; }
    case "D1": { return down4; }
    case "D2": { return down3; }
    case "D3": { return down2; }
    case "D4": { return down1; }
    case "D5": { return flat; }
    case "D6": { return up1; }
    case "D7": { return up2; }
    case "D8": { return up3; }
    default: return up4;
  }
} }
      case "D6": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down6; }
    case "D1": { return down5; }
    case "D2": { return down4; }
    case "D3": { return down3; }
    case "D4": { return down2; }
    case "D5": { return down1; }
    case "D6": { return flat; }
    case "D7": { return up1; }
    case "D8": { return up2; }
    default: return up3;
  }
} }
      case "D7": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down7; }
    case "D1": { return down6; }
    case "D2": { return down5; }
    case "D3": { return down4; }
    case "D4": { return down3; }
    case "D5": { return down2; }
    case "D6": { return down1; }
    case "D7": { return flat; }
    case "D8": { return up1; }
    default: return up2;
  }
} }
      case "D8": { {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down8; }
    case "D1": { return down7; }
    case "D2": { return down6; }
    case "D3": { return down5; }
    case "D4": { return down4; }
    case "D5": { return down3; }
    case "D6": { return down2; }
    case "D7": { return down1; }
    case "D8": { return flat; }
    default: return up1;
  }
} }
      default: {
  const $sw = q;
  switch ($sw.tag) {
    case "D0": { return down9; }
    case "D1": { return down8; }
    case "D2": { return down7; }
    case "D3": { return down6; }
    case "D4": { return down5; }
    case "D5": { return down4; }
    case "D6": { return down3; }
    case "D7": { return down2; }
    case "D8": { return down1; }
    default: return flat;
  }
}
    }
  }
}

function sameChange(x, y) {
  return tritEq(x.nines, y.nines) ? tritEq(x.threes, y.threes) ? tritEq(x.ones, y.ones) : false : false;
}

function tritOf(n) {
  return n === 0n ? Minus : n === 1n ? Nought : Plus;
}

function spelled(n) {
  return MkChange(tritOf(((($a, $b) => $b === 0n ? 0n : $a / $b))(n + 13n, 9n)), tritOf(((($a, $b) => $b === 0n ? 0n : $a % $b))(((($a, $b) => $b === 0n ? 0n : $a / $b))(n + 13n, 3n), 3n)), tritOf(((($a, $b) => $b === 0n ? 0n : $a % $b))(n + 13n, 3n)));
}

function windowsFrom($p0, $p1, $p2, $p3, $p4) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let p = $p0;
    let a = $p1;
    let b = $p2;
    let c = $p3;
    let later = $p4;
    let $v = later;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let q = $v.head; let more = $v.tail; let $n = Cons(MkWindow(a, b, c, change(p, q), q), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = q; $p1 = b; $p2 = c; $p3 = change(p, q); $p4 = more; continue; }
    }
  }
}

function windows(ps) {
  {
    const $sw = ps;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: { let p0 = $sw.head; let l0 = $sw.tail; {
  const $sw = l0;
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: { let p1 = $sw.head; let l1 = $sw.tail; {
  const $sw = l1;
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: { let p2 = $sw.head; let l2 = $sw.tail; {
  const $sw = l2;
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: { let p3 = $sw.head; let l3 = $sw.tail; return windowsFrom(p3, change(p0, p1), change(p1, p2), change(p2, p3), l3); }
  }
} }
  }
} }
  }
} }
    }
  }
}

const twelve = intToNat(12n);

const tests = VCons((w) => w.a.nines, VCons((w) => w.a.threes, VCons((w) => w.a.ones, VCons((w) => w.b.nines, VCons((w) => w.b.threes, VCons((w) => w.b.ones, VCons((w) => w.c.nines, VCons((w) => w.c.threes, VCons((w) => w.c.ones, VCons((w) => w.d.nines, VCons((w) => w.d.threes, VCons((w) => w.d.ones, VNil))))))))))));

function keyOf(s) {
  return VCons(s.a.nines, VCons(s.a.threes, VCons(s.a.ones, VCons(s.b.nines, VCons(s.b.threes, VCons(s.b.ones, VCons(s.c.nines, VCons(s.c.threes, VCons(s.c.ones, VCons(s.d.nines, VCons(s.d.threes, VCons(s.d.ones, VNil))))))))))));
}

function worth(w) {
  return digitInt(w.price);
}

function fourOf(s, a, b, c, d) {
  return sameChange(a, s.a) ? sameChange(b, s.b) ? sameChange(c, s.c) ? sameChange(d, s.d) : false : false : false;
}

function part2$m$withBuyer(k, n, t) {
  return sellTo(prices(k, n.bin), t);
}

function sellTo(ps, t) {
  return MkTable(addFirsts(worth, tests, windows(ps), t.sums));
}

function sellBack($p0, $p1, $p2) {
  while (true) {
    let k = $p0;
    let back = $p1;
    let t = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let n = $v.head; let more = $v.tail; $p0 = k; $p1 = more; $p2 = part2$m$withBuyer(k, n, t); continue; }
    }
  }
}

function sequenceOf(key) {
  {
    const $sw = key;
    let a1 = $sw.head;
    let k1 = $sw.tail;
    {
      const $sw = k1;
      let a2 = $sw.head;
      let k2 = $sw.tail;
      {
        const $sw = k2;
        let a3 = $sw.head;
        let k3 = $sw.tail;
        {
          const $sw = k3;
          let b1 = $sw.head;
          let k4 = $sw.tail;
          {
            const $sw = k4;
            let b2 = $sw.head;
            let k5 = $sw.tail;
            {
              const $sw = k5;
              let b3 = $sw.head;
              let k6 = $sw.tail;
              {
                const $sw = k6;
                let c1 = $sw.head;
                let k7 = $sw.tail;
                {
                  const $sw = k7;
                  let c2 = $sw.head;
                  let k8 = $sw.tail;
                  {
                    const $sw = k8;
                    let c3 = $sw.head;
                    let k9 = $sw.tail;
                    {
                      const $sw = k9;
                      let d1 = $sw.head;
                      let k10 = $sw.tail;
                      {
                        const $sw = k10;
                        let d2 = $sw.head;
                        let k11 = $sw.tail;
                        {
                          const $sw = k11;
                          let d3 = $sw.head;
                          return MkSequence(MkChange(a1, a2, a3), MkChange(b1, b2, b3), MkChange(c1, c2, c3), MkChange(d1, d2, d3));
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

function bestOf(t) {
  return bestBy(topOf(twelve, t.sums));
}

function bestBy(top) {
  return MkBest(top.v, sequenceOf(top.key));
}

function part2$m$solve(k, ns) {
  return bestOf(sellBack(k, reverse(ns), MkTable(NoSums)));
}

function part2$m$shown(b) {
  return showInt(b.n);
}

function priceList(r, n, ms) {
  return Cons(lastDigit(regBin(bits(r, n))), ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: { let m = $sw.head; let more = $sw.tail; return priceList(r, m, more); }
  }
}))(ms));
}

const after123 = Cons(15887950n, Cons(16495136n, Cons(527345n, Cons(704524n, Cons(1553684n, Cons(12683156n, Cons(11100544n, Cons(12249484n, Cons(7753432n, Cons(5908254n, Nil))))))))));

const pricesOf123 = Cons(D3, Cons(D0, Cons(D6, Cons(D5, Cons(D4, Cons(D4, Cons(D6, Cons(D4, Cons(D4, Cons(D2, Cons(D4, Nil)))))))))));

const readRight = Refl;

function changesAlong($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ps = $p0;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let p = $v.head; let more = $v.tail; let $v1 = more; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let q = $v1.head; let $n = Cons(by(change(p, q)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
} }
    }
  }
}

const changesOf123 = Refl;

const forward = Refl;

const sixBananas = Refl;

const tooEarly = Refl;

const threeChanges = Refl;

const firstTime = Refl;

const neverHeard = Refl;

const limit = binOfFuel(10000n, intToNat(14n));

function part2$m$report(steps, text) {
  {
    const $sw = readBack(numText, numGuess, text);
    switch ($sw.tag) {
      case "None": { return "refused: a line is not a number (digits only)"; }
      default: { let read = $sw.value; return !binLeq(steps.bin, limit) ? "refused: more than 10000 new secret numbers per buyer" : part2$m$shown(part2$m$solve(toNat(steps.bin), read.items)); }
    }
  }
}

function part2$m$main() {
  const given = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day22/input";
  }
}))(given);
  const second = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return numText(aDay);
  }
} }
    default: return numText(aDay);
  }
}))(given);
  if (!String$whas$wEq.eq(numText(numGuess(second)), second)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: not a number of evolutions: " + second);
    return {};
  } else {
}
  const read = readText(path);
  if (isNone(read)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(numGuess(second), textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
part2$m$main();
