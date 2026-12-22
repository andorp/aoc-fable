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

const Done = { tag: "Done" };

const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$Run = () => ":.:..:.:..lib.list.Run";
const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun = (height, run) => ({ tag: ":.:..:.:..lib.list.MkRun", height, run });

const HowMany = (P, n) => "HowMany";
const MkHowMany = (xs, once, only, every, size) => ({ tag: "MkHowMany", xs, once, only, every, size });

const Without = (x, ys) => "Without";

const Preimage = (P, f, y) => "Preimage";

const $n$d$n$d$d$n$d$n$d$dlib$dhowmany$m$Verdict = (P, x) => ":.:..:.:..lib.howmany.Verdict";
const Holds = { tag: "Holds" };
const Lacks = { tag: "Lacks" };
const Open = (why) => ({ tag: "Open", why });

const CountOf = (P) => "CountOf";
const $n$d$n$d$d$n$d$n$d$dlib$dhowmany$m$Counts = (n) => ({ tag: ":.:..:.:..lib.howmany.Counts", n });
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

const SomeDir = (g) => "SomeDir";

const Tallied = (f, xs) => "Tallied";
const MkTallied = (n) => ({ tag: "MkTallied", n });

const Found = (g, ys) => "Found";
const MkFound = (y, m, ok) => ({ tag: "MkFound", y, m, ok });

const Hinted = (t, x, y) => "Hinted";

const AnyOf = (F, ks, x) => "AnyOf";

const $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$Counts = (F, ks, n) => ":.:..:.:..lib.pairs.Counts";
const NoKeys = { tag: "NoKeys" };
const AddKey = (here, rest) => ({ tag: "AddKey", here, rest });

const Summed = (f, g, xs) => "Summed";
const MkSummed = (total) => ({ tag: "MkSummed", total });

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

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

const $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$Next = (t, n, b) => ":.:..:.:..lib.decimal.Next";
const MkNext = (same, up) => ({ tag: "MkNext", same, up });

const Num = "Num";
const MkNum = (first, more, bin) => ({ tag: "MkNum", first, more, bin });

const Reach = (start, step, x) => "Reach";

const Before = (step, M, rank, x) => "Before";

const Path = (step, a, b) => "Path";

const Path1 = (step, a, b) => "Path1";

const Goes = (step, x) => "Goes";

const PathTo = (goal, step, a) => "PathTo";

const Tile = "Tile";
const Level = (h) => ({ tag: "Level", h });
const Impassable = { tag: "Impassable" };

const Climb = (g, p, q) => "Climb";

const Peak = (g, z, n) => "Peak";

const part1$m$Answer = (text) => "part1.Answer";
const part1$m$MkAnswer = (read, n) => ({ tag: "part1.MkAnswer", read, n });

const Hint = "Hint";
const MkHint = (self, tops) => ({ tag: "MkHint", self, tops });

const View = (g, h, p) => "View";
const MkView = (t, s, ts, at, ok, me) => ({ tag: "MkView", t, s, ts, at, ok, me });

const part1$m$Verdict = (text) => "part1.Verdict";
const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const part1$m$Refused = (why) => ({ tag: "part1.Refused", why });

const Trail = (g, p, ps) => "Trail";

const part2$m$Answer = (text) => "part2.Answer";
const part2$m$MkAnswer = (read, n) => ({ tag: "part2.MkAnswer", read, n });

const Via = (g, p, d, ps) => "Via";

const part2$m$Verdict = (text) => "part2.Verdict";
const part2$m$Certified = (answer) => ({ tag: "part2.Certified", answer });
const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });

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

function fable$nlist$m$count(p, xs) {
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

function fable$nlist$m$without($d$Eq$A, xs, ys) {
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
  return foldr((x, acc) => m.semi.combine(x, acc), m.unit, xs);
}

function foldMapList(m, f, xs) {
  return foldr((x, acc) => m.semi.combine(f(x), acc), m.unit, xs);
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

function fable$nintprops$m$viewOf(a) {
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

function shift($p0, $p1) {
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

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$headOf(xs) {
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
      default: { let x = $sw.head; let rest = $sw.tail; return Cons(rest, map((ys) => Cons(x, ys), removals(rest))); }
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
      case "Nil": { return $n$d$n$d$d$n$d$n$d$dlib$dhowmany$m$Counts(n); }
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

function allDirs(g) {
  return g(Up) ? g(Right) ? g(Down) ? g(Left) : false : false : false;
}

function anyDirs(g) {
  return g(Up) ? true : g(Right) ? true : g(Down) ? true : g(Left);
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

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

function $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$rowOf(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Z; }
      default: { let p = $sw.value; {
  const $sw = p;
  return $sw.r;
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$colOf(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Z; }
      default: { let p = $sw.value; {
  const $sw = p;
  return $sw.c;
} }
    }
  }
}

function passesOpt(f, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; return f(x); }
    }
  }
}

function atPasses(f, xs, i) {
  return passesOpt(f, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i));
}

function passing(f, xs) {
  return (i) => IsTrue(atPasses(f, xs, i));
}

function firstIf(b) {
  return (i) => IsTrue(((($sw) => {
  switch ($sw.tag) {
    case "Z": { return b; }
    default: return false;
  }
}))(i));
}

function laterAt(f, rest) {
  return (i) => IsTrue(((($sw) => {
  switch ($sw.tag) {
    case "Z": { return false; }
    default: { let k = $sw.pred; return atPasses(f, rest, k); }
  }
}))(i));
}

function tallyAcc($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = f; $p1 = rest; $p2 = succIf(f(x), acc); continue; }
    }
  }
}

function tallyWalk($p0, $p1, $p2) {
  while (true) {
    let decide = $p0;
    let rest = $p1;
    let acc = $p2;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return MkTallied(acc); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decide(x); switch ($v1.tag) {
  case "Passes": { $p0 = decide; $p1 = more; $p2 = S(acc); continue; }
  default: { $p0 = decide; $p1 = more; $p2 = acc; continue; }
} }
    }
  }
}

function tallyDecided(decide, xs) {
  return tallyWalk(decide, xs, Z);
}

function pairOpt(f, o, q) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let a = $sw.value; return passesOpt((b) => f(a, b), q); }
    }
  }
}

function pairAt(f, xs, p) {
  {
    const $sw = p;
    let i = $sw.fst;
    let j = $sw.snd;
    return natLt(i, j) ? pairOpt(f, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, j)) : false;
  }
}

function pairsOf(f, xs) {
  return (p) => IsTrue(pairAt(f, xs, p));
}

function countPairs($p0, $p1) {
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
      default: { let x = $v.head; let rest = $v.tail; let $ap = tally((y) => f(x, y), rest); while (true) {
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

function headPair(f, x, rest) {
  return (p) => IsTrue(((($sw) => {
  let i = $sw.fst;
  let j = $sw.snd;
  {
    const $sw = i;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = j;
  switch ($sw.tag) {
    case "Z": { return false; }
    default: { let k = $sw.pred; return atPasses((y) => f(x, y), rest, k); }
  }
} }
      default: return false;
    }
  }
}))(p));
}

function tailPair(f, rest) {
  return (p) => IsTrue(((($sw) => {
  let i = $sw.fst;
  let j = $sw.snd;
  {
    const $sw = i;
    switch ($sw.tag) {
      case "Z": { return false; }
      default: { let a = $sw.pred; {
  const $sw = j;
  switch ($sw.tag) {
    case "Z": { return false; }
    default: { let b = $sw.pred; return pairAt(f, rest, MkPair(a, b)); }
  }
} }
    }
  }
}))(p));
}

function $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$headOf(k) {
  return MkPair(Z, S(k));
}

function onward(q) {
  {
    const $sw = q;
    let i = $sw.fst;
    let j = $sw.snd;
    return MkPair(S(i), S(j));
  }
}

function countPairsAcc($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = f; $p1 = rest; $p2 = tallyAcc((y) => f(x, y), rest, acc); continue; }
    }
  }
}

function okOpt(g, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let x = $sw.value; return g(x); }
    }
  }
}

function pairOk(g, o, q) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let a = $sw.value; return okOpt((b) => g(a, b), q); }
    }
  }
}

function allWith($p0, $p1) {
  while (true) {
    let g = $p0;
    let ys = $p1;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let y = $v.head; let rest = $v.tail; if (g(y)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function allPairs($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (allWith((y) => g(x, y), rest)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function crossAll($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (allWith((y) => g(x, y), ys)) {
  $p0 = g;
  $p1 = rest;
  $p2 = ys;
  continue;
} else {
  return false;
} }
    }
  }
}

function anyWith($p0, $p1) {
  while (true) {
    let g = $p0;
    let ys = $p1;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (g(y)) {
  return true;
} else {
  $p0 = g;
  $p1 = rest;
  continue;
} }
    }
  }
}

function hintedWith($p0, $p1, $p2, $p3) {
  while (true) {
    let t = $p0;
    let x = $p1;
    let ys = $p2;
    let hs = $p3;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let y = $v.head; let rest = $v.tail; let $v1 = hs; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let h = $v1.head; let hr = $v1.tail; if (t(h, x, y)) {
  $p0 = t;
  $p1 = x;
  $p2 = rest;
  $p3 = hr;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function hintedPairs($p0, $p1, $p2) {
  while (true) {
    let t = $p0;
    let xs = $p1;
    let hss = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = hss; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let hs = $v1.head; let hr = $v1.tail; if (hintedWith(t, x, rest, hs)) {
  $p0 = t;
  $p1 = rest;
  $p2 = hr;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function sumOfAcc($p0, $p1, $p2) {
  while (true) {
    let cnt = $p0;
    let ks = $p1;
    let acc = $p2;
    let $v = ks;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let k = $v.head; let rest = $v.tail; $p0 = cnt; $p1 = rest; $p2 = acc + cnt(k); continue; }
    }
  }
}

function AnyOfs(F, ks) {
  return (x) => AnyOf(F, ks, x);
}

function sumOf(cnt, ks) {
  {
    const $sw = ks;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let k = $sw.head; let rest = $sw.tail; return cnt(k) + sumOf(cnt, rest); }
    }
  }
}

function decideAllWith(d, xs) {
  return decideAllFrom(d, xs);
}

function decideAllFrom($p0, $p1) {
  while (true) {
    let d = $p0;
    let rest = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Passes; }
      default: { let x = $v.head; let more = $v.tail; let $v1 = d(x); switch ($v1.tag) {
  case "Passes": { $p0 = d; $p1 = more; continue; }
  default: return Fails;
} }
    }
  }
}

function decideAllPairs(d, xs) {
  return decidePairsFrom(d, xs);
}

function decidePairsFrom($p0, $p1) {
  while (true) {
    let d = $p0;
    let rest = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Passes; }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decideAllWith((y) => d(x, y), more); switch ($v1.tag) {
  case "Passes": { $p0 = d; $p1 = more; continue; }
  default: return Fails;
} }
    }
  }
}

function sumWhere($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let g = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; if (f(x)) {
  let $ap = g(x);
  while (true) {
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
  }
  $p0 = f;
  $p1 = g;
  $p2 = rest;
  continue;
} else {
  $p0 = f;
  $p1 = g;
  $p2 = rest;
  continue;
} }
    }
  }
}

function sumWalk($p0, $p1, $p2, $p3) {
  while (true) {
    let w = $p0;
    let decide = $p1;
    let rest = $p2;
    let acc = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return MkSummed(acc); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decide(x); switch ($v1.tag) {
  case "Passes": { $p0 = w; $p1 = decide; $p2 = more; $p3 = acc + w(x); continue; }
  default: { $p0 = w; $p1 = decide; $p2 = more; $p3 = acc; continue; }
} }
    }
  }
}

function sumDecided(w, decide, xs) {
  return sumWalk(w, decide, xs, 0n);
}

function sumTriedWalk($p0, $p1, $p2, $p3) {
  while (true) {
    let w = $p0;
    let decide = $p1;
    let rest = $p2;
    let acc = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Some(MkSummed(acc)); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decide(x); switch ($v1.tag) {
  case "None": { return None; }
  default: { let d = $v1.value; let $v2 = d; switch ($v2.tag) {
  case "Passes": { $p0 = w; $p1 = decide; $p2 = more; $p3 = acc + w(x); continue; }
  default: { $p0 = w; $p1 = decide; $p2 = more; $p3 = acc; continue; }
} }
} }
    }
  }
}

function sumTried(w, decide, xs) {
  return sumTriedWalk(w, decide, xs, 0n);
}

function andThen(o, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let p = $sw.value; return nbP(p, d); }
    }
  }
}

function eight(p) {
  return Cons(andThen(nbP(p, Up), Left), Cons(nbP(p, Up), Cons(andThen(nbP(p, Up), Right), Cons(nbP(p, Left), Cons(nbP(p, Right), Cons(andThen(nbP(p, Down), Left), Cons(nbP(p, Down), Cons(andThen(nbP(p, Down), Right), Nil))))))));
}

function around(g, p) {
  return map((o) => nbAt(g, o), eight(p));
}

function passAt(t, x, ns) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let a = $sw.value; return t(a, ns); }
    }
  }
}

function passes(t, g, p) {
  return passAt(t, atPos(g, p), around(g, p));
}

function ring(a, b, c, d, e, f, g, h) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Cons(g, Cons(h, Nil))))))));
}

function addIf(b, n) {
  return b ? n + 1n : n;
}

function lineCount($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let t = $p0;
    let a = $p1;
    let b = $p2;
    let d = $p3;
    let us = $p4;
    let ms = $p5;
    let ds = $p6;
    let acc = $p7;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = us; switch ($v1.tag) {
  case "Nil": { let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
} }
    }
  }
}

function gridCount($p0, $p1, $p2, $p3) {
  while (true) {
    let t = $p0;
    let up = $p1;
    let rows = $p2;
    let acc = $p3;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return lineCount(t, None, None, None, up, m, Nil, acc); }
  default: { let n = $v1.head; $p0 = t; $p1 = m; $p2 = rest; $p3 = lineCount(t, None, None, None, up, m, n, acc); continue; }
} }
    }
  }
}

function countPasses(t, g) {
  return gridCount(t, Nil, g, 0n);
}

function keepIf(b, x, xs) {
  return b ? Cons(x, xs) : xs;
}

function scanLine(f, r, c, ms, tail) {
  {
    const $sw = ms;
    switch ($sw.tag) {
      case "Nil": { return tail; }
      default: { let rest = $sw.tail; return keepIf(f(MkPos(r, c)), MkPos(r, c), scanLine(f, r, S(c), rest, tail)); }
    }
  }
}

function scanGrid(f, r, g) {
  {
    const $sw = g;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: { let m = $sw.head; let rest = $sw.tail; return scanLine(f, r, Z, m, scanGrid(f, S(r), rest)); }
    }
  }
}

function before(a, xs, j) {
  {
    const $sw = j;
    switch ($sw.tag) {
      case "Z": { return a; }
      default: { let i = $sw.pred; return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i); }
    }
  }
}

function window(a, b, d, us, ms, ds, j) {
  return ring(before(a, us, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(us, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(us, S(j)), before(b, ms, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ms, S(j)), before(d, ds, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ds, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ds, S(j)));
}

function winPass(t, a, b, d, us, ms, ds, j) {
  return passAt(t, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ms, j), window(a, b, d, us, ms, ds, j));
}

function rowAt(g, i) {
  return orNil($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, i));
}

function above(up, rows, i) {
  {
    const $sw = i;
    switch ($sw.tag) {
      case "Z": { return up; }
      default: { let k = $sw.pred; return rowAt(rows, k); }
    }
  }
}

function gridPass(t, up, rows, i, j) {
  return winPass(t, None, None, None, above(up, rows, i), rowAt(rows, i), rowAt(rows, S(i)), j);
}

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$rowOf(p) {
  {
    const $sw = p;
    return $sw.r;
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$colOf(p) {
  {
    const $sw = p;
    return $sw.c;
  }
}

function beyond(r, c, q) {
  return either(natLeq(S(r), $n$d$n$d$d$n$d$n$d$dlib$daround$m$rowOf(q)), natLeq(c, $n$d$n$d$d$n$d$n$d$dlib$daround$m$colOf(q)));
}

function lineAll($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let t = $p0;
    let a = $p1;
    let b = $p2;
    let d = $p3;
    let us = $p4;
    let ms = $p5;
    let ds = $p6;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = us; switch ($v1.tag) {
  case "Nil": { let $v2 = ds; switch ($v2.tag) {
  case "Nil": { if (t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
  $p0 = t;
  $p1 = None;
  $p2 = Some(x);
  $p3 = None;
  $p4 = Nil;
  $p5 = rest;
  $p6 = Nil;
  continue;
} else {
  return false;
} }
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
  $p0 = t;
  $p1 = None;
  $p2 = Some(x);
  $p3 = Some(v);
  $p4 = Nil;
  $p5 = rest;
  $p6 = dt;
  continue;
} else {
  return false;
} }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { if (t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
  $p0 = t;
  $p1 = Some(u);
  $p2 = Some(x);
  $p3 = None;
  $p4 = ut;
  $p5 = rest;
  $p6 = Nil;
  continue;
} else {
  return false;
} }
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
  $p0 = t;
  $p1 = Some(u);
  $p2 = Some(x);
  $p3 = Some(v);
  $p4 = ut;
  $p5 = rest;
  $p6 = dt;
  continue;
} else {
  return false;
} }
} }
} }
    }
  }
}

function gridAll($p0, $p1, $p2) {
  while (true) {
    let t = $p0;
    let up = $p1;
    let rows = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return lineAll(t, None, None, None, up, m, Nil); }
  default: { let n = $v1.head; if (lineAll(t, None, None, None, up, m, n)) {
  $p0 = t;
  $p1 = m;
  $p2 = rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function allPass(t, g) {
  return gridAll(t, Nil, g);
}

function sides(ns) {
  {
    const $sw = ns;
    switch ($sw.tag) {
      case "Nil": { return MkFour(None, None, None, None); }
      default: { let t1 = $sw.tail; {
  const $sw = t1;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let u = $sw.head; let t2 = $sw.tail; {
  const $sw = t2;
  switch ($sw.tag) {
    case "Nil": { return MkFour(u, None, None, None); }
    default: { let t3 = $sw.tail; {
  const $sw = t3;
  switch ($sw.tag) {
    case "Nil": { return MkFour(u, None, None, None); }
    default: { let l = $sw.head; let t4 = $sw.tail; {
  const $sw = t4;
  switch ($sw.tag) {
    case "Nil": { return MkFour(u, None, None, l); }
    default: { let rt = $sw.head; let t5 = $sw.tail; {
  const $sw = t5;
  switch ($sw.tag) {
    case "Nil": { return MkFour(u, rt, None, l); }
    default: { let t6 = $sw.tail; {
  const $sw = t6;
  switch ($sw.tag) {
    case "Nil": { return MkFour(u, rt, None, l); }
    default: { let dn = $sw.head; return MkFour(u, rt, dn, l); }
  }
} }
  }
} }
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

function diagonals(ns) {
  {
    const $sw = ns;
    switch ($sw.tag) {
      case "Nil": { return MkFour(None, None, None, None); }
      default: { let ul = $sw.head; let t1 = $sw.tail; {
  const $sw = t1;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let t2 = $sw.tail; {
  const $sw = t2;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let ur = $sw.head; let t3 = $sw.tail; {
  const $sw = t3;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let t4 = $sw.tail; {
  const $sw = t4;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let t5 = $sw.tail; {
  const $sw = t5;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let dl = $sw.head; let t6 = $sw.tail; {
  const $sw = t6;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let t7 = $sw.tail; {
  const $sw = t7;
  switch ($sw.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let dr = $sw.head; return MkFour(ur, dr, dl, ul); }
  }
} }
  }
} }
  }
} }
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
  return keepRead(render, text, map(guess, text));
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
  return filter((l) => !isEmptyStr(l), map(trim, stringSplit(txt, "\n")));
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
  return reverse(dropEmpty(reverse(map(noReturn, stringSplit(txt, "\n")))));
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

const Finite = (A) => "{ all : () -> List<A> }";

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

function digitOf(c) {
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
      case "Nil": { if (isEmpty(acc)) {
  return None;
} else {
  return Some(reverse(acc));
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = digitOf(c); switch ($v1.tag) {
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

function Functional(step) {
  return "(y : A, t : A, z : A, step(y, t), step(y, z), P : (A) -> Prop, P(t)) -> P(z)";
}

function Reversed(step) {
  return (y, x) => step(x, y);
}

function mark(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Level": { let d = $sw.h; return showInt(digitInt(d)); }
      default: return ".";
    }
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function tileOf(s) {
  {
    const $sw = digitOf(s);
    switch ($sw.tag) {
      case "None": { return Impassable; }
      default: { let d = $sw.value; return Level(d); }
    }
  }
}

function guess(line) {
  return map(tileOf, charsOf(line));
}

function rowsOf(read) {
  return read.items;
}

function heightIs(o, k) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let t = $sw.value; {
  const $sw = t;
  switch ($sw.tag) {
    case "Level": { let d = $sw.h; return digitInt(d) === k; }
    default: return false;
  }
} }
    }
  }
}

function isFoot(t) {
  return heightIs(Some(t), 0n);
}

function isTop(o) {
  return heightIs(o, 9n);
}

function rises(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let t = $sw.value; {
  const $sw = t;
  switch ($sw.tag) {
    case "Level": { let d = $sw.h; return heightIs(b, digitInt(d) + 1n); }
    default: return false;
  }
} }
    }
  }
}

function Climbs(g) {
  return (p, q) => Climb(g, p, q);
}

function Peaks(g) {
  return (z) => (n) => Peak(g, z, n);
}

function trailheads(g) {
  return where(isFoot, g);
}

function part1$m$Total(g, n) {
  return $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$Counts(Peaks(g), trailheads(g), n);
}

function part1$m$shown(answer) {
  return showInt(answer.n);
}

const L = Labelled;

function part1$m$tileAt(o) {
  return itemOf(o);
}

function topsOf(o) {
  {
    const $sw = labelOf(o);
    switch ($sw.tag) {
      case "None": { return Nil; }
      default: { let hn = $sw.value; {
  const $sw = hn;
  return $sw.tops;
} }
    }
  }
}

function topOk(t, s, ts) {
  return isTop(t) ? posIn(s, ts) : true;
}

function within(ts, us) {
  return allWith((n) => posIn(n, ts), us);
}

function closedOk(t, ts, o) {
  return rises(t, part1$m$tileAt(o)) ? within(ts, topsOf(o)) : true;
}

function fromSide(t, n, o) {
  return rises(t, part1$m$tileAt(o)) ? posIn(n, topsOf(o)) : false;
}

function reason(t, s, f, n) {
  return (isTop(t) ? posEq(n, s) : false) ? true : anyDirs((d) => fromSide(t, n, pick(d, f)));
}

function part1$m$apart(ts) {
  return allPairs((a, b) => not(posEq(a, b)), ts);
}

function part1$m$cellOk(t, s, ts, f) {
  return both(topOk(t, s, ts), both(allDirs((d) => closedOk(t, ts, pick(d, f))), both(allWith((n) => reason(t, s, f, n), ts), part1$m$apart(ts))));
}

function fitsBy(t, lab, f) {
  {
    const $sw = lab;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let hn = $sw.value; {
  const $sw = hn;
  let s = $sw.self;
  let ts = $sw.tops;
  return part1$m$cellOk(t, s, ts, f);
} }
    }
  }
}

function part1$m$fits(y, ns) {
  {
    const $sw = y;
    let t = $sw.item;
    let lab = $sw.label;
    {
      const $sw = sides(ns);
      let u = $sw.up;
      let r = $sw.right;
      let dn = $sw.down;
      let l = $sw.left;
      return fitsBy(Some(t), lab, MkFour(u, r, dn, l));
    }
  }
}

function selfOk(r, c, y) {
  {
    const $sw = y;
    let lab = $sw.label;
    {
      const $sw = lab;
      switch ($sw.tag) {
        case "None": { return true; }
        default: { let hn = $sw.value; {
  const $sw = hn;
  let s = $sw.self;
  return posEq(s, MkPos(r, c));
} }
      }
    }
  }
}

function part1$m$here(g, h, p) {
  return atPos(labelGrid(g, h), p);
}

function part1$m$round(g, h, p) {
  return sides(around(labelGrid(g, h), p));
}

function tops(g, h, p) {
  return topsOf(part1$m$here(g, h, p));
}

function part1$m$OK(g, h) {
  return IsTrue(allPass(part1$m$fits, labelGrid(g, h)));
}

function Placed(g, h) {
  return IsTrue(gridIx(selfOk, labelGrid(g, h)));
}

function left(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Z; }
      default: { let t = $sw.value; {
  const $sw = t;
  switch ($sw.tag) {
    case "Level": { let d = $sw.h; return intToNat(9n - digitInt(d)); }
    default: return Z;
  }
} }
    }
  }
}

function rank(g) {
  return (p) => left(atPos(g, p));
}

function atGoal(g, n, x) {
  return both(posEq(x, n), isTop(atPos(g, x)));
}

function Goal(g, n) {
  return (x) => IsTrue(atGoal(g, n, x));
}

function Marked(g, h, n) {
  return (p) => IsTrue(posIn(n, tops(g, h, p)));
}

function score(lg) {
  return (z) => natToInt(lengthNat(topsOf(atPos(lg, z))));
}

function heightOf(t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Level": { let d = $sw.h; return digitInt(d); }
      default: return -1n;
    }
  }
}

function hints(rows) {
  let n = 0n;
  let w = 0n;
  {
    let $forcur = rows;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        const len = natToInt(lengthNat(row));
        if (len > w) {
          w = len;
        } else {
}
        n = n + 1n;
      }
    }
  }
  const size = n * w;
  const hgt = arrayFill(size, -2n);
  const lens = arrayNew();
  let r = 0n;
  {
    let $forcur = rows;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        let c = 0n;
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
              arraySet(hgt, r * w + c, heightOf(t));
              c = c + 1n;
            }
          }
        }
        arrayPush(lens, c);
        r = r + 1n;
      }
    }
  }
  const nats = arrayNew();
  let k = Z;
  const top = n > w ? n : w;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= top))) {
        break;
      } else {
}
      arrayPush(nats, k);
      k = S(k);
    }
  }
  const pos = arrayNew();
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < size))) {
        break;
      } else {
}
      arrayPush(pos, MkPos(arrayGetOr(nats, ((($a, $b) => $b === 0n ? 0n : $a / $b))(i, w), Z), arrayGetOr(nats, ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w), Z)));
    }
  }
  const codes = arrayFill(size, Nil);
  const stamp = arrayFill(size, -1n);
  {
    let lv = 9n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        lv = lv - 1n;
      } else {
}
      $forfirst = false;
      if (!((lv >= 0n))) {
        break;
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
          if (!((i < size))) {
            break;
          } else {
}
          if (arrayGetOr(hgt, i, -2n) === lv) {
            if (lv === 9n) {
              arraySet(codes, i, Cons(i, Nil));
            } else {
              const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w);
              let acc = Nil;
              {
                let $forcur = Cons(i - w, Cons(i + w, Cons(c > 0n ? i - 1n : -1n, Cons(c < w - 1n ? i + 1n : -1n, Nil))));
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const j = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    if (j >= 0n && j < size && arrayGetOr(hgt, j, -2n) === lv + 1n) {
                      {
                        let $forcur = arrayGetOr(codes, j, Nil);
                        while (true) {
                          if ($forcur.tag === "Nil") {
                            break;
                          } else {
}
                          const u = $forcur.head;
                          $forcur = $forcur.tail;
                          {
                            if (arrayGetOr(stamp, u, -1n) !== i) {
                              arraySet(stamp, u, i);
                              acc = Cons(u, acc);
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
              arraySet(codes, i, acc);
            }
          } else {
}
        }
      }
    }
  }
  let out = Nil;
  {
    let q = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        q = q - 1n;
      } else {
}
      $forfirst = false;
      if (!((q >= 0n))) {
        break;
      } else {
}
      let line = Nil;
      {
        let c = arrayGetOr(lens, q, 0n) - 1n;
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
          const i = q * w + c;
          let ps = Nil;
          {
            let $forcur = arrayGetOr(codes, i, Nil);
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const u = $forcur.head;
              $forcur = $forcur.tail;
              {
                ps = Cons(arrayGetOr(pos, u, MkPos(Z, Z)), ps);
              }
            }
          }
          line = Cons(MkHint(arrayGetOr(pos, i, MkPos(Z, Z)), ps), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return out;
}

function part1$m$certify(text, read, h) {
  return part1$m$certifyOn(text, read, h, labelGrid(rowsOf(read), h));
}

function part1$m$certifyOn(text, read, h, lg) {
  return whenTrue(allPass(part1$m$fits, lg), (ok) => whenTrue(gridIx(selfOk, lg), (pl) => part1$m$Certified(part1$m$MkAnswer(read, sumOfAcc(score(lg), trailheads(rowsOf(read)), 0n))), part1$m$Refused("refused: a hint names the wrong position")), part1$m$Refused("refused: the lists of 9s don't fit the map"));
}

function part1$m$report(text) {
  {
    const $sw = readBack(render, guess, text);
    switch ($sw.tag) {
      case "None": { return "refused: not a map of digits and ."; }
      default: { let read = $sw.value; return part1$m$reportOn(text, read, hints(rowsOf(read))); }
    }
  }
}

function part1$m$reportOn(text, read, h) {
  {
    const $sw = part1$m$certify(text, read, h);
    switch ($sw.tag) {
      case "part1.Refused": { return $sw.why; }
      default: { let answer = $sw.answer; return part1$m$shown(answer); }
    }
  }
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day10/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part1$m$report(exactLines(txt)));
}

function pt(r, c) {
  return MkPos(intToNat(r), intToNat(c));
}

const risesByOne = $irr;

const oneRows = Cons(Cons(Level(D0), Cons(Level(D1), Cons(Level(D2), Cons(Level(D3), Nil)))), Cons(Cons(Level(D1), Cons(Level(D2), Cons(Level(D3), Cons(Level(D4), Nil)))), Cons(Cons(Level(D8), Cons(Level(D7), Cons(Level(D6), Cons(Level(D5), Nil)))), Cons(Cons(Level(D9), Cons(Level(D8), Cons(Level(D7), Cons(Level(D6), Nil)))), Nil))));

const oneHints = Cons(Cons(MkHint(pt(0n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(0n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(0n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(0n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Cons(Cons(MkHint(pt(1n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(1n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(1n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(1n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Cons(Cons(MkHint(pt(2n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Cons(Cons(MkHint(pt(3n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Nil))));

const part1$m$oneFits = $irr;

const onePlaced = $irr;

function oneWith(ts, s) {
  return setAt(oneHints, pt(0n, 0n), MkHint(s, ts));
}

const missingRefused = Refl;

const madeUpRefused = Refl;

const twiceRefused = Refl;

const elsewhereRefused = Refl;

const exampleLines = Cons("89010123", Cons("78121874", Cons("87430965", Cons("96549874", Cons("45678903", Cons("32019012", Cons("01329801", Cons("10456732", Nil))))))));

const exampleRows = Cons(Cons(Level(D8), Cons(Level(D9), Cons(Level(D0), Cons(Level(D1), Cons(Level(D0), Cons(Level(D1), Cons(Level(D2), Cons(Level(D3), Nil)))))))), Cons(Cons(Level(D7), Cons(Level(D8), Cons(Level(D1), Cons(Level(D2), Cons(Level(D1), Cons(Level(D8), Cons(Level(D7), Cons(Level(D4), Nil)))))))), Cons(Cons(Level(D8), Cons(Level(D7), Cons(Level(D4), Cons(Level(D3), Cons(Level(D0), Cons(Level(D9), Cons(Level(D6), Cons(Level(D5), Nil)))))))), Cons(Cons(Level(D9), Cons(Level(D6), Cons(Level(D5), Cons(Level(D4), Cons(Level(D9), Cons(Level(D8), Cons(Level(D7), Cons(Level(D4), Nil)))))))), Cons(Cons(Level(D4), Cons(Level(D5), Cons(Level(D6), Cons(Level(D7), Cons(Level(D8), Cons(Level(D9), Cons(Level(D0), Cons(Level(D3), Nil)))))))), Cons(Cons(Level(D3), Cons(Level(D2), Cons(Level(D0), Cons(Level(D1), Cons(Level(D9), Cons(Level(D0), Cons(Level(D1), Cons(Level(D2), Nil)))))))), Cons(Cons(Level(D0), Cons(Level(D1), Cons(Level(D3), Cons(Level(D2), Cons(Level(D9), Cons(Level(D8), Cons(Level(D0), Cons(Level(D1), Nil)))))))), Cons(Cons(Level(D1), Cons(Level(D0), Cons(Level(D4), Cons(Level(D5), Cons(Level(D6), Cons(Level(D7), Cons(Level(D3), Cons(Level(D2), Nil)))))))), Nil))))))));

const exampleHints = Cons(Cons(MkHint(pt(0n, 0n), Cons(pt(0n, 1n), Nil)), Cons(MkHint(pt(0n, 1n), Cons(pt(0n, 1n), Nil)), Cons(MkHint(pt(0n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(0n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(0n, 4n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))))))), Cons(MkHint(pt(0n, 5n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(0n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(0n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(1n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))), Cons(MkHint(pt(1n, 1n), Cons(pt(0n, 1n), Nil)), Cons(MkHint(pt(1n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(1n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(1n, 4n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(1n, 5n), Cons(pt(2n, 5n), Nil)), Cons(MkHint(pt(1n, 6n), Cons(pt(2n, 5n), Nil)), Cons(MkHint(pt(1n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(2n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))), Cons(MkHint(pt(2n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(2n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(2n, 4n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(2n, 5n), Cons(pt(2n, 5n), Nil)), Cons(MkHint(pt(2n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(2n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(3n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))), Cons(MkHint(pt(3n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(3n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(3n, 4n), Cons(pt(3n, 4n), Nil)), Cons(MkHint(pt(3n, 5n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(3n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(3n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(4n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(4n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(4n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))), Cons(MkHint(pt(4n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))), Cons(MkHint(pt(4n, 4n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))), Cons(MkHint(pt(4n, 5n), Cons(pt(4n, 5n), Nil)), Cons(MkHint(pt(4n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(4n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(5n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(5n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(5n, 2n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(5n, 3n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(5n, 4n), Cons(pt(5n, 4n), Nil)), Cons(MkHint(pt(5n, 5n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(5n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(5n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(6n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(6n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(6n, 2n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 3n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 4n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 5n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(6n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(7n, 0n), Nil), Cons(MkHint(pt(7n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(7n, 2n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 3n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 4n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 5n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 6n), Nil), Cons(MkHint(pt(7n, 7n), Nil), Nil)))))))), Nil))))))));

const exampleRead = $irr;

const part1$m$exampleFits = Refl;

const examplePlaced = Refl;

const exampleScores = Refl;

function Trails(g) {
  return (z) => (ps) => Trail(g, z, ps);
}

function part2$m$Total(g, n) {
  return $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$Counts(Trails(g), trailheads(g), n);
}

function part2$m$shown(answer) {
  return showInt(answer.n);
}

const CL = Labelled;

function part2$m$tileAt(o) {
  return itemOf(o);
}

function countOf(o) {
  {
    const $sw = labelOf(o);
    switch ($sw.tag) {
      case "None": { return 0n; }
      default: return $sw.value;
    }
  }
}

function side(t, o) {
  return rises(t, part2$m$tileAt(o)) ? countOf(o) : 0n;
}

function part2$m$cellOk(t, n, f) {
  return isTop(t) ? n === 1n : n === side(t, pick(Up, f)) + side(t, pick(Right, f)) + side(t, pick(Down, f)) + side(t, pick(Left, f));
}

function part2$m$fits(y, ns) {
  {
    const $sw = y;
    let t = $sw.item;
    let lab = $sw.label;
    {
      const $sw = lab;
      switch ($sw.tag) {
        case "None": { return false; }
        default: { let n = $sw.value; {
  const $sw = sides(ns);
  let u = $sw.up;
  let r = $sw.right;
  let dn = $sw.down;
  let l = $sw.left;
  return part2$m$cellOk(Some(t), n, MkFour(u, r, dn, l));
} }
      }
    }
  }
}

function part2$m$here(g, h, p) {
  return atPos(labelGrid(g, h), p);
}

function part2$m$round(g, h, p) {
  return sides(around(labelGrid(g, h), p));
}

function part2$m$count(g, h, p) {
  return countOf(part2$m$here(g, h, p));
}

function part2$m$OK(g, h) {
  return IsTrue(allPass(part2$m$fits, labelGrid(g, h)));
}

function Vias(g, p) {
  return (d) => (ps) => Via(g, p, d, ps);
}

function Claim(g, h, f) {
  return "(p : Pos, IsTrue(natLt(left(atPos<Tile>(g, p)), f))) -> HowMany<List<Pos>>(Trails(g)(p), part2.count(g, h, p))";
}

function rating(lg) {
  return (z) => countOf(atPos(lg, z));
}

function counts(rows) {
  let n = 0n;
  let w = 0n;
  {
    let $forcur = rows;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        const len = natToInt(lengthNat(row));
        if (len > w) {
          w = len;
        } else {
}
        n = n + 1n;
      }
    }
  }
  const size = n * w;
  const hgt = arrayFill(size, -2n);
  const lens = arrayNew();
  let r = 0n;
  {
    let $forcur = rows;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        let c = 0n;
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
              arraySet(hgt, r * w + c, heightOf(t));
              c = c + 1n;
            }
          }
        }
        arrayPush(lens, c);
        r = r + 1n;
      }
    }
  }
  const cnt = arrayFill(size, 0n);
  {
    let lv = 9n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        lv = lv - 1n;
      } else {
}
      $forfirst = false;
      if (!((lv >= 0n))) {
        break;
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
          if (!((i < size))) {
            break;
          } else {
}
          if (arrayGetOr(hgt, i, -2n) === lv) {
            if (lv === 9n) {
              arraySet(cnt, i, 1n);
            } else {
              const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w);
              let $sh11_sum = 0n;
              {
                let $forcur = Cons(i - w, Cons(i + w, Cons(c > 0n ? i - 1n : -1n, Cons(c < w - 1n ? i + 1n : -1n, Nil))));
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const j = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    if (j >= 0n && j < size && arrayGetOr(hgt, j, -2n) === lv + 1n) {
                      $sh11_sum = $sh11_sum + arrayGetOr(cnt, j, 0n);
                    } else {
}
                  }
                }
              }
              arraySet(cnt, i, $sh11_sum);
            }
          } else {
}
        }
      }
    }
  }
  let out = Nil;
  {
    let q = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        q = q - 1n;
      } else {
}
      $forfirst = false;
      if (!((q >= 0n))) {
        break;
      } else {
}
      let line = Nil;
      {
        let c = arrayGetOr(lens, q, 0n) - 1n;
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
          line = Cons(arrayGetOr(cnt, q * w + c, 0n), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return out;
}

function part2$m$certify(text, read, h) {
  return part2$m$certifyOn(text, read, h, labelGrid(rowsOf(read), h));
}

function part2$m$certifyOn(text, read, h, lg) {
  return whenTrue(allPass(part2$m$fits, lg), (ok) => part2$m$Certified(part2$m$MkAnswer(read, sumOfAcc(rating(lg), trailheads(rowsOf(read)), 0n))), part2$m$Refused("refused: the counts of trails don't fit the map"));
}

function part2$m$report(text) {
  {
    const $sw = readBack(render, guess, text);
    switch ($sw.tag) {
      case "None": { return "refused: not a map of digits and ."; }
      default: { let read = $sw.value; return part2$m$reportOn(text, read, counts(rowsOf(read))); }
    }
  }
}

function part2$m$reportOn(text, read, h) {
  {
    const $sw = part2$m$certify(text, read, h);
    switch ($sw.tag) {
      case "part2.Refused": { return $sw.why; }
      default: { let answer = $sw.answer; return part2$m$shown(answer); }
    }
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day10/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(exactLines(txt)));
}

const threeRows = Cons(Cons(Impassable, Cons(Impassable, Cons(Impassable, Cons(Impassable, Cons(Impassable, Cons(Level(D0), Cons(Impassable, Nil))))))), Cons(Cons(Impassable, Cons(Impassable, Cons(Level(D4), Cons(Level(D3), Cons(Level(D2), Cons(Level(D1), Cons(Impassable, Nil))))))), Cons(Cons(Impassable, Cons(Impassable, Cons(Level(D5), Cons(Impassable, Cons(Impassable, Cons(Level(D2), Cons(Impassable, Nil))))))), Cons(Cons(Impassable, Cons(Impassable, Cons(Level(D6), Cons(Level(D5), Cons(Level(D4), Cons(Level(D3), Cons(Impassable, Nil))))))), Cons(Cons(Impassable, Cons(Impassable, Cons(Level(D7), Cons(Impassable, Cons(Impassable, Cons(Level(D4), Cons(Impassable, Nil))))))), Cons(Cons(Impassable, Cons(Impassable, Cons(Level(D8), Cons(Level(D7), Cons(Level(D6), Cons(Level(D5), Cons(Impassable, Nil))))))), Cons(Cons(Impassable, Cons(Impassable, Cons(Level(D9), Cons(Impassable, Cons(Impassable, Cons(Impassable, Cons(Impassable, Nil))))))), Nil)))))));

const threeCounts = Cons(Cons(0n, Cons(0n, Cons(0n, Cons(0n, Cons(0n, Cons(3n, Cons(0n, Nil))))))), Cons(Cons(0n, Cons(0n, Cons(1n, Cons(1n, Cons(1n, Cons(3n, Cons(0n, Nil))))))), Cons(Cons(0n, Cons(0n, Cons(1n, Cons(0n, Cons(0n, Cons(2n, Cons(0n, Nil))))))), Cons(Cons(0n, Cons(0n, Cons(1n, Cons(1n, Cons(1n, Cons(2n, Cons(0n, Nil))))))), Cons(Cons(0n, Cons(0n, Cons(1n, Cons(0n, Cons(0n, Cons(1n, Cons(0n, Nil))))))), Cons(Cons(0n, Cons(0n, Cons(1n, Cons(1n, Cons(1n, Cons(1n, Cons(0n, Nil))))))), Cons(Cons(0n, Cons(0n, Cons(1n, Cons(0n, Cons(0n, Cons(0n, Cons(0n, Nil))))))), Nil)))))));

const threeFits = Refl;

const oneTable = Cons(Cons(16n, Cons(12n, Cons(8n, Cons(4n, Nil)))), Cons(Cons(4n, Cons(4n, Cons(4n, Cons(4n, Nil)))), Cons(Cons(1n, Cons(2n, Cons(3n, Cons(4n, Nil)))), Cons(Cons(1n, Cons(1n, Cons(1n, Cons(1n, Nil)))), Nil))));

const part2$m$oneFits = Refl;

const topTwiceRefused = Refl;

const sideDroppedRefused = Refl;

const exampleCounts = Cons(Cons(1n, Cons(1n, Cons(20n, Cons(10n, Cons(24n, Cons(4n, Cons(4n, Cons(4n, Nil)))))))), Cons(Cons(3n, Cons(1n, Cons(10n, Cons(10n, Cons(10n, Cons(1n, Cons(1n, Cons(4n, Nil)))))))), Cons(Cons(1n, Cons(2n, Cons(5n, Cons(10n, Cons(10n, Cons(1n, Cons(4n, Cons(4n, Nil)))))))), Cons(Cons(1n, Cons(2n, Cons(5n, Cons(5n, Cons(1n, Cons(3n, Cons(3n, Cons(4n, Nil)))))))), Cons(Cons(5n, Cons(5n, Cons(3n, Cons(3n, Cons(3n, Cons(1n, Cons(4n, Cons(4n, Nil)))))))), Cons(Cons(5n, Cons(5n, Cons(1n, Cons(1n, Cons(1n, Cons(4n, Cons(4n, Cons(4n, Nil)))))))), Cons(Cons(5n, Cons(5n, Cons(1n, Cons(1n, Cons(1n, Cons(1n, Cons(8n, Cons(4n, Nil)))))))), Cons(Cons(0n, Cons(5n, Cons(1n, Cons(1n, Cons(1n, Cons(1n, Cons(0n, Cons(0n, Nil)))))))), Nil))))))));

const part2$m$exampleFits = Refl;

const exampleRatings = Refl;
part2$m$main();
