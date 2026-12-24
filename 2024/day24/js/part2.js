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

const fable$npair$m$Pair = () => "fable:pair.Pair";
const fable$npair$m$MkPair = (fst, snd) => ({ tag: "fable:pair.MkPair", fst, snd });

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

const KeyIs = (K) => "KeyIs";
const KeyInt = { tag: "KeyInt" };
const KeyString = { tag: "KeyString" };
const KeyBool = { tag: "KeyBool" };
const KeyInt53 = { tag: "KeyInt53" };

const Absurd = "Absurd";

const Truth = "Truth";

const fable$nprop$m$Certified = (p) => "fable:prop.Certified";
const fable$nprop$m$MkCertified = (value) => ({ tag: "fable:prop.MkCertified", value });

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

const Verdict = (P, x) => "Verdict";
const Holds = { tag: "Holds" };
const Lacks = { tag: "Lacks" };
const Open = (why) => ({ tag: "Open", why });

const CountOf = (P) => "CountOf";
const $n$d$n$d$d$n$d$n$d$dlib$dhowmany$m$Counts = (n) => ({ tag: ":.:..:.:..lib.howmany.Counts", n });
const Unsettled = (why) => ({ tag: "Unsettled", why });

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

const Tab = () => "Tab";
const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const Hit = (same, test, q, w) => "Hit";
const MkHit = (key) => ({ tag: "MkHit", key });

const TabItem = () => "TabItem";
const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const MadeOf = (f, xs, ys, c) => "MadeOf";

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Letter = "Letter";
const La = { tag: "La" };
const Lb = { tag: "Lb" };
const Lc = { tag: "Lc" };
const Ld = { tag: "Ld" };
const Le = { tag: "Le" };
const Lf = { tag: "Lf" };
const Lg = { tag: "Lg" };
const Lh = { tag: "Lh" };
const Li = { tag: "Li" };
const Lj = { tag: "Lj" };
const Lk = { tag: "Lk" };
const Ll = { tag: "Ll" };
const Lm = { tag: "Lm" };
const Ln = { tag: "Ln" };
const Lo = { tag: "Lo" };
const Lp = { tag: "Lp" };
const Lq = { tag: "Lq" };
const Lr = { tag: "Lr" };
const Ls = { tag: "Ls" };
const Lt = { tag: "Lt" };
const Lu = { tag: "Lu" };
const Lv = { tag: "Lv" };
const Lw = { tag: "Lw" };
const Lx = { tag: "Lx" };
const Ly = { tag: "Ly" };
const Lz = { tag: "Lz" };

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

const Alnum = "Alnum";
const OfLetter = (l) => ({ tag: "OfLetter", l });
const OfDigit = (d) => ({ tag: "OfDigit", d });

const Wire = "Wire";
const MkWire = (first, second, third) => ({ tag: "MkWire", first, second, third });

const Start = "Start";
const MkStart = (w, v) => ({ tag: "MkStart", w, v });

const Kind = "Kind";
const AndGate = { tag: "AndGate" };
const OrGate = { tag: "OrGate" };
const XorGate = { tag: "XorGate" };

const Gate = "Gate";
const MkGate = (a, kind, b, out) => ({ tag: "MkGate", a, kind, b, out });

const Device = "Device";
const MkDevice = (starts, gates) => ({ tag: "MkDevice", starts, gates });

const Carries = (d, w, v) => "Carries";

const OnDevice = (d, w) => "OnDevice";

const Signal = (d) => "Signal";
const MkSignal = (w, v) => ({ tag: "MkSignal", w, v });

const Combined = (d, names, bits) => "Combined";
const AllRead = (none) => ({ tag: "AllRead", none });
const ThenBit = (here, rest) => ({ tag: "ThenBit", here, rest });

const Shows = (d, names, n) => "Shows";
const MkShows = (v, more, bits, all, value) => ({ tag: "MkShows", v, more, bits, all, value });

const Answer = (d, names) => "Answer";
const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const Bits = (d, names) => "Bits";
const MkBits = (bits) => ({ tag: "MkBits", bits });

const part1$m$Outcome = (d, names) => "part1.Outcome";
const part1$m$Refused = (why) => ({ tag: "part1.Refused", why });
const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });

const part2$m$Pair = "part2.Pair";
const part2$m$MkPair = (one, other) => ({ tag: "part2.MkPair", one, other });

const Repair = (d) => "Repair";
const MkRepair = (pairs, n, names) => ({ tag: "MkRepair", pairs, n, names });

const Stage = "Stage";
const MkStage = (half, made, passed, next) => ({ tag: "MkStage", half, made, passed, next });

const Reading = (d, names, n) => "Reading";
const MkReading = (bits, ok, value) => ({ tag: "MkReading", bits, ok, value });

const Added = (d, z, next, p, q, u) => "Added";

const part2$m$Outcome = (d) => "part2.Outcome";
const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });
const Mended = (r) => ({ tag: "Mended", r });

const Plan = "Plan";
const MkPlan = (pairs, n, carry, rows, names) => ({ tag: "MkPlan", pairs, n, carry, rows, names });

const Bench = "Bench";
const MkBench = (size, n, wires, codes, outs, at, halves, mades, zs, writer, ins) => ({ tag: "MkBench", size, n, wires, codes, outs, at, halves, mades, zs, writer, ins });

const Ends = "Ends";
const MkEnds = (k, a, b) => ({ tag: "MkEnds", k, a, b });

const Stop = "Stop";
const MkStop = (bit, carry, fine) => ({ tag: "MkStop", bit, carry, fine });

const Moves = "Moves";
const MkMoves = (ok, gates) => ({ tag: "MkMoves", ok, gates });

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

function fable$npair$m$Pair$x$u$c$w$u$x$whas$wEq($d$Eq$A, $d$Eq$B) {
  return { eq: ($a, $b) => fable$npair$dPair$x$u$c$w$u$x$whas$wEq$m$eq($d$Eq$A, $d$Eq$B, $a, $b) };
}

function fable$npair$dPair$x$u$c$w$u$x$whas$wEq$m$eq($d$Eq$A, $d$Eq$B, $a, $b) {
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

function fable$npair$m$Pair$x$u$c$w$u$x$whas$wShow($d$Show$A, $d$Show$B) {
  return { show: ($a) => fable$npair$dPair$x$u$c$w$u$x$whas$wShow$m$show($d$Show$A, $d$Show$B, $a) };
}

function fable$npair$dPair$x$u$c$w$u$x$whas$wShow$m$show($d$Show$A, $d$Show$B, $a) {
  {
    const $sw = $a;
    let $a0 = $sw.fst;
    let $a1 = $sw.snd;
    return "MkPair(" + ($d$Show$A.show($a0) + (", " + ($d$Show$B.show($a1) + ")")));
  }
}

function fable$npair$m$Pair$x$u$c$w$u$x$whas$wOrd($d$Ord$A, $d$Ord$B) {
  return { cmp: ($a, $b) => fable$npair$dPair$x$u$c$w$u$x$whas$wOrd$m$cmp($d$Ord$A, $d$Ord$B, $a, $b) };
}

function fable$npair$dPair$x$u$c$w$u$x$whas$wOrd$m$cmp($d$Ord$A, $d$Ord$B, $a, $b) {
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
    return fable$npair$m$MkPair(b, a);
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
  return f(fable$npair$m$MkPair(a, b));
}

function mapFst(f, p) {
  {
    const $sw = p;
    let a = $sw.fst;
    let b = $sw.snd;
    return fable$npair$m$MkPair(f(a), b);
  }
}

function mapSnd(f, p) {
  {
    const $sw = p;
    let a = $sw.fst;
    let b = $sw.snd;
    return fable$npair$m$MkPair(a, f(b));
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
  return foldl((acc, $sh5_x) => $d$Append$A.append(acc, $sh5_x), z, xs);
}

function sum(xs) {
  return foldl((a, b) => a + b, 0n, xs);
}

function fable$nlist$m$product(xs) {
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
  return fable$npair$m$MkPair(takeWhile(p, xs), dropWhile(p, xs));
}

function partition(p, xs) {
  return fable$npair$m$MkPair(filter(p, xs), reject(p, xs));
}

function zip(xs, ys) {
  return zipWith((a, b) => fable$npair$m$MkPair(a, b), xs, ys);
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
  return fable$npair$m$MkPair(map(fst, ps), map(snd, ps));
}

function elem($d$Eq$A, x, xs) {
  return any(($sh4_y) => $d$Eq$A.eq(x, $sh4_y), xs);
}

function distinct($p0, $p1) {
  while (true) {
    let $d$Eq$A = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let $sh3_x = $v.head; let t = $v.tail; if (!elem($d$Eq$A, $sh3_x, t)) {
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
      default: { let $sh4_y = $v.head; let u = $v.tail; if ($d$Eq$A.eq(x, $sh4_y)) {
  let $b = u;
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $n = Cons($sh4_y, undefined);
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
  return filter(($sh4_x) => !elem($d$Eq$A, $sh4_x, ys), xs);
}

function overlaps($d$Eq$A, xs, ys) {
  return any(($sh4_x) => elem($d$Eq$A, $sh4_x, ys), xs);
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
      default: { let h = $sw.head; let t = $sw.tail; return Some(foldl((m, $sh6_x) => $d$Ord$A.cmp($sh6_x, m) > 0n ? $sh6_x : m, h, t)); }
    }
  }
}

function minimum($d$Ord$A, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return None; }
      default: { let h = $sw.head; let t = $sw.tail; return Some(foldl((m, $sh6_x) => $d$Ord$A.cmp($sh6_x, m) < 0n ? $sh6_x : m, h, t)); }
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
  return "[" + (joinWith(", ", map(($sh3_x) => $d$Show$A.show($sh3_x), xs)) + "]");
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
  return arraySortBy(($sh3_x, $sh4_y) => $d$Ord$A.cmp($sh3_x, $sh4_y), a);
}

function arraySortBy(c, a) {
  {
    const $s = arrayGet(a, 0n);
    if ($s.tag === "None") {
      return emptyIsSorted();
    } else {
      {
        const $sh3_x0 = $s.value;
        return mergePasses(c, a, $sh3_x0);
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

function bitInt(u) {
  return u ? 1n : 0n;
}

function sumBit(p, q, u) {
  return xor(xor(p, q), u);
}

function carryBit(p, q, u) {
  return either(both(p, q), both(xor(p, q), u));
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
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(fable$npair$m$MkPair(k, x), undefined); if ($t === undefined) {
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
      default: { let x = $sw.value; return Some(fable$npair$m$MkPair(n, x)); }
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
    default: { let b = $sw.pred; return pairAt(f, rest, fable$npair$m$MkPair(a, b)); }
  }
} }
    }
  }
}))(p));
}

function $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$headOf(k) {
  return fable$npair$m$MkPair(Z, S(k));
}

function onward(q) {
  {
    const $sw = q;
    let i = $sw.fst;
    let j = $sw.snd;
    return fable$npair$m$MkPair(S(i), S(j));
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

function tabFind(same, t, c, q) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Leaf": { return None; }
      default: { let l = $sw.left; let k = $sw.code; let key = $sw.key; let v = $sw.value; let r = $sw.right; return tabFindBy(same, c < k, k < c, l, key, v, r, c, q); }
    }
  }
}

function tabFindBy(same, lt, gt, l, key, v, r, c, q) {
  return lt ? tabFind(same, l, c, q) : gt ? tabFind(same, r, c, q) : same(key, q) ? Some(v) : None;
}

function tabAll(test, t) {
  {
    const $sw = t;
    switch ($sw.tag) {
      case "Leaf": { return true; }
      default: { let l = $sw.left; let key = $sw.key; let v = $sw.value; let r = $sw.right; return both(test(key, v), both(tabAll(test, l), tabAll(test, r))); }
    }
  }
}

function byCode(a, b) {
  return a.code < b.code ? -1n : b.code < a.code ? 1n : 0n;
}

function buildRange(items, lo, hi) {
  if (hi <= lo) {
    return Leaf;
  } else {
}
  const mid = lo + ((($a, $b) => $b === 0n ? 0n : $a / $b))(hi - lo, 2n);
  const left = buildRange(items, lo, mid);
  const right = buildRange(items, mid + 1n, hi);
  {
    const $sw = arrayGet(items, mid);
    switch ($sw.tag) {
      case "None": { return left; }
      default: { let it = $sw.value; return Node(left, it.code, it.key, it.value, right); }
    }
  }
}

function tabFromSorted(items) {
  return buildRange(items, 0n, arrayLength(items));
}

function tabFromItems(items) {
  arraySortBy(byCode, items);
  return buildRange(items, 0n, arrayLength(items));
}

function $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product($p0, $p1, $p2) {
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
      default: { let x = $v.head; let more = $v.tail; let $ap = map((y) => f(x, y), ys); while (true) {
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
} $p0 = f; $p1 = more; $p2 = ys; continue; }
    }
  }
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
      default: { let $sh4_x = $v.head; let more = $v.tail; let $v1 = text; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let l = $v1.head; let rest = $v1.tail; if (String$whas$wEq.eq(render($sh4_x), l)) {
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

function Letter$whas$wEq$m$eq($a, $b) {
  {
    const $sw = $a;
    switch ($sw.tag) {
      case "La": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return true; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lb": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return true; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lc": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return true; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Ld": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return true; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Le": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return true; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lf": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return true; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lg": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return true; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lh": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return true; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Li": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return true; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lj": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return true; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lk": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return true; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Ll": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return true; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lm": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return true; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Ln": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return true; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lo": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return true; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lp": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return true; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lq": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return true; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lr": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return true; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Ls": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return true; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lt": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return true; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lu": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return true; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lv": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return true; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lw": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return true; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Lx": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return true; }
    case "Ly": { return false; }
    default: return false;
  }
} }
      case "Ly": { {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return true; }
    default: return false;
  }
} }
      default: {
  const $sw = $b;
  switch ($sw.tag) {
    case "La": { return false; }
    case "Lb": { return false; }
    case "Lc": { return false; }
    case "Ld": { return false; }
    case "Le": { return false; }
    case "Lf": { return false; }
    case "Lg": { return false; }
    case "Lh": { return false; }
    case "Li": { return false; }
    case "Lj": { return false; }
    case "Lk": { return false; }
    case "Ll": { return false; }
    case "Lm": { return false; }
    case "Ln": { return false; }
    case "Lo": { return false; }
    case "Lp": { return false; }
    case "Lq": { return false; }
    case "Lr": { return false; }
    case "Ls": { return false; }
    case "Lt": { return false; }
    case "Lu": { return false; }
    case "Lv": { return false; }
    case "Lw": { return false; }
    case "Lx": { return false; }
    case "Ly": { return false; }
    default: return true;
  }
}
    }
  }
}

const Letter$whas$wEq = { eq: Letter$whas$wEq$m$eq };

function letterText(l) {
  {
    const $sw = l;
    switch ($sw.tag) {
      case "La": { return "a"; }
      case "Lb": { return "b"; }
      case "Lc": { return "c"; }
      case "Ld": { return "d"; }
      case "Le": { return "e"; }
      case "Lf": { return "f"; }
      case "Lg": { return "g"; }
      case "Lh": { return "h"; }
      case "Li": { return "i"; }
      case "Lj": { return "j"; }
      case "Lk": { return "k"; }
      case "Ll": { return "l"; }
      case "Lm": { return "m"; }
      case "Ln": { return "n"; }
      case "Lo": { return "o"; }
      case "Lp": { return "p"; }
      case "Lq": { return "q"; }
      case "Lr": { return "r"; }
      case "Ls": { return "s"; }
      case "Lt": { return "t"; }
      case "Lu": { return "u"; }
      case "Lv": { return "v"; }
      case "Lw": { return "w"; }
      case "Lx": { return "x"; }
      case "Ly": { return "y"; }
      default: return "z";
    }
  }
}

function letterEq(a, b) {
  return Letter$whas$wEq.eq(a, b);
}

function letterNum(l) {
  {
    const $sw = l;
    switch ($sw.tag) {
      case "La": { return 1n; }
      case "Lb": { return 2n; }
      case "Lc": { return 3n; }
      case "Ld": { return 4n; }
      case "Le": { return 5n; }
      case "Lf": { return 6n; }
      case "Lg": { return 7n; }
      case "Lh": { return 8n; }
      case "Li": { return 9n; }
      case "Lj": { return 10n; }
      case "Lk": { return 11n; }
      case "Ll": { return 12n; }
      case "Lm": { return 13n; }
      case "Ln": { return 14n; }
      case "Lo": { return 15n; }
      case "Lp": { return 16n; }
      case "Lq": { return 17n; }
      case "Lr": { return 18n; }
      case "Ls": { return 19n; }
      case "Lt": { return 20n; }
      case "Lu": { return 21n; }
      case "Lv": { return 22n; }
      case "Lw": { return 23n; }
      case "Lx": { return 24n; }
      case "Ly": { return 25n; }
      default: return 26n;
    }
  }
}

const alphabet = Cons(La, Cons(Lb, Cons(Lc, Cons(Ld, Cons(Le, Cons(Lf, Cons(Lg, Cons(Lh, Cons(Li, Cons(Lj, Cons(Lk, Cons(Ll, Cons(Lm, Cons(Ln, Cons(Lo, Cons(Lp, Cons(Lq, Cons(Lr, Cons(Ls, Cons(Lt, Cons(Lu, Cons(Lv, Cons(Lw, Cons(Lx, Cons(Ly, Cons(Lz, Nil))))))))))))))))))))))))));

function letterOf(c) {
  {
    const $sw = stringCodeAt(c, 0n);
    switch ($sw.tag) {
      case "None": { return La; }
      default: { let k = $sw.value; return letterIn(alphabet, k - 97n); }
    }
  }
}

function letterIn($p0, $p1) {
  while (true) {
    let ls = $p0;
    let k = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return La; }
      default: { let l = $v.head; let rest = $v.tail; if (k === 0n) {
  return l;
} else {
  if (k < 0n) {
    return La;
  } else {
    $p0 = rest;
    $p1 = k - 1n;
    continue;
  }
} }
    }
  }
}

const Word = List;

function wordText(w) {
  {
    const $sw = w;
    switch ($sw.tag) {
      case "Nil": { return ""; }
      default: { let l = $sw.head; let rest = $sw.tail; return letterText(l) + wordText(rest); }
    }
  }
}

function wordEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $v1 = b; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let k = $v.head; let r = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let l = $v1.head; let s = $v1.tail; if (letterEq(k, l)) {
  $p0 = r;
  $p1 = s;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function wordsEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $v1 = b; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let v = $v.head; let r = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let w = $v1.head; let s = $v1.tail; if (wordEq(v, w)) {
  $p0 = r;
  $p1 = s;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function wordCode(w) {
  return codeOnto(w, 0n);
}

function codeOnto($p0, $p1) {
  while (true) {
    let w = $p0;
    let acc = $p1;
    let $v = w;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc * 27n + letterNum(l); continue; }
    }
  }
}

function wordOf(s) {
  return lettersOf(charsOf(s));
}

function lettersOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $n = Cons(letterOf(c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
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

function alnumText(a) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "OfLetter": { let l = $sw.l; return letterText(l); }
      default: { let d = $sw.d; return showInt(digitInt(d)); }
    }
  }
}

function alnumEq(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "OfLetter": { let l = $sw.l; {
  const $sw = b;
  switch ($sw.tag) {
    case "OfLetter": { let m = $sw.l; return letterEq(l, m); }
    default: return false;
  }
} }
      default: { let d = $sw.d; {
  const $sw = b;
  switch ($sw.tag) {
    case "OfLetter": { return false; }
    default: { let e = $sw.d; return digitEq(d, e); }
  }
} }
    }
  }
}

function alnumCode(a) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "OfLetter": { let l = $sw.l; return 9n + letterNum(l); }
      default: { let d = $sw.d; return digitInt(d); }
    }
  }
}

function upFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let i = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Cons(i, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = i + 1n; continue; }
    }
  }
}

const digits = Cons(D0, Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Cons(D6, Cons(D7, Cons(D8, Cons(D9, Nil))))))))));

function alnumOf(c) {
  return digitNamed(c, digits);
}

function digitNamed($p0, $p1) {
  while (true) {
    let c = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return letterNamed(c, alphabet); }
      default: { let d = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(c, showInt(digitInt(d)))) {
  return OfDigit(d);
} else {
  $p0 = c;
  $p1 = rest;
  continue;
} }
    }
  }
}

function letterNamed($p0, $p1) {
  while (true) {
    let c = $p0;
    let ls = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return OfLetter(La); }
      default: { let l = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(c, letterText(l))) {
  return OfLetter(l);
} else {
  $p0 = c;
  $p1 = rest;
  continue;
} }
    }
  }
}

function wireText(w) {
  {
    const $sw = w;
    let a = $sw.first;
    let b = $sw.second;
    let c = $sw.third;
    return alnumText(a) + (alnumText(b) + alnumText(c));
  }
}

function wireEq(v, w) {
  {
    const $sw = v;
    let a = $sw.first;
    let b = $sw.second;
    let c = $sw.third;
    {
      const $sw = w;
      let x = $sw.first;
      let y = $sw.second;
      let z = $sw.third;
      return both(alnumEq(a, x), both(alnumEq(b, y), alnumEq(c, z)));
    }
  }
}

function wireCode(w) {
  {
    const $sw = w;
    let a = $sw.first;
    let b = $sw.second;
    let c = $sw.third;
    return 36n * (36n * alnumCode(a) + alnumCode(b)) + alnumCode(c);
  }
}

function bitText(v) {
  return v ? "1" : "0";
}

function startText(s) {
  {
    const $sw = s;
    let w = $sw.w;
    let v = $sw.v;
    return wireText(w) + (": " + bitText(v));
  }
}

function output(k, u, v) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "AndGate": { return both(u, v); }
      case "OrGate": { return either(u, v); }
      default: return xor(u, v);
    }
  }
}

function kindText(k) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "AndGate": { return " AND "; }
      case "OrGate": { return " OR "; }
      default: return " XOR ";
    }
  }
}

function gateText(g) {
  {
    const $sw = g;
    let a = $sw.a;
    let k = $sw.kind;
    let b = $sw.b;
    let c = $sw.out;
    return wireText(a) + (kindText(k) + (wireText(b) + (" -> " + wireText(c))));
  }
}

function deviceText(d) {
  return appendList(map(startText, d.starts), Cons("", map(gateText, d.gates)));
}

function wireOf(s, i) {
  return MkWire(alnumOf(s.slice(Number(i), Number(i + 1n))), alnumOf(s.slice(Number(i + 1n), Number(i + 2n))), alnumOf(s.slice(Number(i + 2n), Number(i + 3n))));
}

function startOf(s) {
  return MkStart(wireOf(s, 0n), String$whas$wEq.eq(s.slice(Number(5n), Number(6n)), "1"));
}

function gateOf(s) {
  return String$whas$wEq.eq(s.slice(Number(4n), Number(6n)), "OR") ? MkGate(wireOf(s, 0n), OrGate, wireOf(s, 7n), wireOf(s, 14n)) : MkGate(wireOf(s, 0n), String$whas$wEq.eq(s.slice(Number(4n), Number(5n)), "A") ? AndGate : XorGate, wireOf(s, 8n), wireOf(s, 15n));
}

function deviceOf(lines) {
  return MkDevice(map(startOf, beforeBlank(lines)), map(gateOf, afterBlank(lines)));
}

function onStart(p) {
  return (s) => p(s.w);
}

function onGate(p) {
  return (g) => both(p(g.a), both(p(g.b), p(g.out)));
}

function everyWire(d, p) {
  return both(allWith(onStart(p), d.starts), allWith(onGate(p), d.gates));
}

function begin(l) {
  {
    const $sw = l;
    let s = $sw.i;
    {
      const $sw = s;
      let w = $sw.w;
      let v = $sw.v;
      return MkSignal(w, v);
    }
  }
}

function fire(l, sa, sb) {
  {
    const $sw = l;
    let g = $sw.i;
    {
      const $sw = g;
      let a = $sw.a;
      let k = $sw.kind;
      let b = $sw.b;
      let c = $sw.out;
      {
        const $sw = sa;
        let x = $sw.w;
        let u = $sw.v;
        {
          const $sw = sb;
          let y = $sw.w;
          let v = $sw.v;
          return whenTrue(both(wireEq(x, a), wireEq(y, b)), (ok) => Some(MkSignal(c, output(k, u, v))), None);
        }
      }
    }
  }
}

function look(t, w) {
  return tabFind(wireEq, t, wireCode(w), w);
}

function says(o, v) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let s = $sw.value; return eqB(s.v, v); }
    }
  }
}

function startOk(t) {
  return (s) => says(look(t, s.w), s.v);
}

function gateOk(t) {
  return (g) => settledGate(g.kind, look(t, g.a), look(t, g.b), look(t, g.out));
}

function settledGate(k, oa, ob, oc) {
  {
    const $sw = oa;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let sa = $sw.value; {
  const $sw = ob;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let sb = $sw.value; return says(oc, output(k, sa.v, sb.v)); }
  }
} }
    }
  }
}

function closed(d, t) {
  return both(allWith(startOk(t), d.starts), allWith(gateOk(t), d.gates));
}

function OneValue(d) {
  return "(w : Wire, u : Bool, v : Bool, Carries(d, w, u), Carries(d, w, v)) -> Id<Bool>(u, v)";
}

function settle(d) {
  const lines = arrayFromList(reverse(listedAll(d.gates, Nil)));
  const readers = hashMapNew(Int$whas$wHashKey);
  let i = 0n;
  {
    let $forcur = d.gates;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const g = $forcur.head;
      $forcur = $forcur.tail;
      {
        hashMapSet(Int$whas$wHashKey, readers, wireCode(g.a), Cons(i, hashMapGetOr(Int$whas$wHashKey, readers, wireCode(g.a), Nil)));
        hashMapSet(Int$whas$wHashKey, readers, wireCode(g.b), Cons(i, hashMapGetOr(Int$whas$wHashKey, readers, wireCode(g.b), Nil)));
        i = i + 1n;
      }
    }
  }
  const missing = arrayFill(i, 2n);
  const at = hashMapNew(Int$whas$wHashKey);
  const queue = arrayFromList(map((l) => begin(l), listedAll(d.starts, Nil)));
  const items = arrayNew();
  let $sh8_head = 0n;
  while (true) {
    if (!(($sh8_head < arrayLength(queue)))) {
      break;
    } else {
}
    {
      const $s = arrayGet(queue, $sh8_head);
      if ($s.tag === "None") {
} else {
        {
          const s = $s.value;
          const c = wireCode(s.w);
          if (!hashMapHas(Int$whas$wHashKey, at, c)) {
            hashMapSet(Int$whas$wHashKey, at, c, s);
            arrayPush(items, MkTabItem(c, s.w, s));
            {
              let $forcur = hashMapGetOr(Int$whas$wHashKey, readers, c, Nil);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const j = $forcur.head;
                $forcur = $forcur.tail;
                {
                  const left = arrayGetOr(missing, j, 0n) - 1n;
                  arraySet(missing, j, left);
                  if (left === 0n) {
                    {
                      const $s = arrayGet(lines, j);
                      if ($s.tag === "None") {
} else {
                        {
                          const l = $s.value;
                          {
                            const $s = hashMapGet(Int$whas$wHashKey, at, wireCode(leftOf(l)));
                            if ($s.tag === "None") {
} else {
                              {
                                const sa = $s.value;
                                {
                                  const $s = hashMapGet(Int$whas$wHashKey, at, wireCode(rightOf(l)));
                                  if ($s.tag === "None") {
} else {
                                    {
                                      const sb = $s.value;
                                      {
                                        const $s = fire(l, sa, sb);
                                        if ($s.tag === "None") {
} else {
                                          {
                                            const out = $s.value;
                                            arrayPush(queue, out);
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
    $sh8_head = $sh8_head + 1n;
  }
  return tabFromItems(items);
}

function leftOf(l) {
  return l.i.a;
}

function rightOf(l) {
  return l.i.b;
}

function zWire(tens, ones) {
  return MkWire(OfLetter(Lz), OfDigit(tens), OfDigit(ones));
}

const zNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(zWire, digits, digits);

function startsZ(w) {
  return alnumEq(w.first, OfLetter(Lz));
}

function Numbered(d, names) {
  return "(w : Wire, OnDevice(d, w), IsTrue(startsZ(w))) -> Found<Wire>((n : Wire) => wireEq(w, n), names)";
}

function numberOf(bits) {
  {
    const $sw = bits;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let v = $sw.head; let more = $sw.tail; return (v ? 1n : 0n) + 2n * numberOf(more); }
    }
  }
}

function notAmong(names) {
  return (w) => allWith((n) => not(wireEq(w, n)), names);
}

function numbered(names) {
  return (w) => startsZ(w) ? anyWith((n) => wireEq(w, n), names) : true;
}

function readBits(d, t, names) {
  {
    const $sw = names;
    switch ($sw.tag) {
      case "Nil": { return endHere(d, Nil); }
      default: { let w = $sw.head; let rest = $sw.tail; {
  const $sw = look(t, w);
  switch ($sw.tag) {
    case "None": { return endHere(d, Cons(w, rest)); }
    default: { let s = $sw.value; return bitHere(w, s, readBits(d, t, rest)); }
  }
} }
    }
  }
}

function endHere(d, names) {
  return whenTrue(everyWire(d, notAmong(names)), (ok) => Some(MkBits(Nil)), None);
}

function bitHere(w, s, later) {
  {
    const $sw = later;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let l = $sw.value; {
  const $sw = l;
  let bits = $sw.bits;
  {
    const $sw = s;
    let x = $sw.w;
    let v = $sw.v;
    return whenTrue(wireEq(x, w), (h) => Some(MkBits(Cons(v, bits))), None);
  }
} }
    }
  }
}

function part1$m$certify(d, t, names) {
  return whenTrue(closed(d, t), (okc) => whenTrue(everyWire(d, numbered(names)), (okn) => combine(readBits(d, t, names)), part1$m$Refused("refused: a wire starts with z and isn't z and two digits")), part1$m$Refused("refused: a wire gets two different values, or the search missed one"));
}

function combine(bits) {
  {
    const $sw = bits;
    switch ($sw.tag) {
      case "None": { return part1$m$Refused("refused: a wire that starts with z never gets a value, or a number is left out between two of them"); }
      default: { let b = $sw.value; {
  const $sw = b;
  let vs = $sw.bits;
  {
    const $sw = vs;
    switch ($sw.tag) {
      case "Nil": { return part1$m$Refused("refused: no wire is called z00"); }
      default: { let v = $sw.head; let more = $sw.tail; return part1$m$Certified(answerOf(numberOf(Cons(v, more)))); }
    }
  }
} }
    }
  }
}

function answerOf(n) {
  return MkAnswer(n);
}

function part1$m$shown(a) {
  return showInt(a.n);
}

function part1$m$report(text) {
  {
    const $sw = readDoc(deviceText, deviceOf, text);
    switch ($sw.tag) {
      case "None": { return "refused: not a section of lines like x00: 1, an empty line, and a section of lines like x00 AND y00 -> z00"; }
      default: { let r = $sw.value; return part1$m$reportOn(r.doc, settle(r.doc)); }
    }
  }
}

function part1$m$reportOn(d, t) {
  {
    const $sw = part1$m$certify(d, t, zNames);
    switch ($sw.tag) {
      case "part1.Refused": { return $sw.why; }
      default: { let a = $sw.answer; return part1$m$shown(a); }
    }
  }
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day24/input";
  }
}))(args());
  const read = readText(path);
  if (isNone(read)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part1$m$report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}

function truths(k) {
  return Cons(output(k, false, false), Cons(output(k, false, true), Cons(output(k, true, false), Cons(output(k, true, true), Nil))));
}

const andTruths = Refl;

const orTruths = Refl;

const xorTruths = Refl;

const smallLines = Cons("x00: 1", Cons("x01: 1", Cons("x02: 1", Cons("y00: 0", Cons("y01: 1", Cons("y02: 0", Cons("", Cons("x00 AND y00 -> z00", Cons("x01 XOR y01 -> z01", Cons("x02 OR y02 -> z02", Nil))))))))));

function named(l, d) {
  return MkWire(l, OfDigit(D0), OfDigit(d));
}

const x = OfLetter(Lx);

const y = OfLetter(Ly);

const small = MkDevice(Cons(MkStart(named(x, D0), true), Cons(MkStart(named(x, D1), true), Cons(MkStart(named(x, D2), true), Cons(MkStart(named(y, D0), false), Cons(MkStart(named(y, D1), true), Cons(MkStart(named(y, D2), false), Nil)))))), Cons(MkGate(named(x, D0), AndGate, named(y, D0), zWire(D0, D0)), Cons(MkGate(named(x, D1), XorGate, named(y, D1), zWire(D0, D1)), Cons(MkGate(named(x, D2), OrGate, named(y, D2), zWire(D0, D2)), Nil))));

const smallRead = Refl;

const smallWritten = $irr;

const firstNames = Refl;

const lastName = Refl;

const aaa = MkWire(OfLetter(La), OfLetter(La), OfLetter(La));

const selfLoop = MkDevice(Nil, Cons(MkGate(aaa, AndGate, aaa, aaa), Nil));

const zab = MkWire(OfLetter(Lz), OfLetter(La), OfLetter(Lb));

const stray = MkDevice(Cons(MkStart(zWire(D0, D0), true), Cons(MkStart(zab, true), Nil)), Nil);

function renamed($p0, $p1) {
  while (true) {
    let pairs = $p0;
    let w = $p1;
    let $v = pairs;
    switch ($v.tag) {
      case "Nil": { return w; }
      default: { let p = $v.head; let rest = $v.tail; if (wireEq(w, p.one)) {
  return p.other;
} else {
  if (wireEq(w, p.other)) {
    return p.one;
  } else {
    $p0 = rest;
    $p1 = w;
    continue;
  }
} }
    }
  }
}

function regate(pairs) {
  return (g) => MkGate(g.a, g.kind, g.b, renamed(pairs, g.out));
}

function rewired(pairs, d) {
  return MkDevice(d.starts, map(regate(pairs), d.gates));
}

function wiresOf(pairs) {
  {
    const $sw = pairs;
    switch ($sw.tag) {
      case "Nil": { return Nil; }
      default: { let p = $sw.head; let rest = $sw.tail; return Cons(p.one, Cons(p.other, wiresOf(rest))); }
    }
  }
}

function part2$m$apart(v, w) {
  return not(wireEq(v, w));
}

function isOutput(gates) {
  return (w) => anyWith((g) => wireEq(g.out, w), gates);
}

function goodPairs(count, gates, pairs) {
  return both(fable$nnat$m$natEq(lengthNat(pairs), count), both(allPairs(part2$m$apart, wiresOf(pairs)), allWith(isOutput(gates), wiresOf(pairs))));
}

function fourPairs(gates, pairs) {
  return goodPairs(S(S(S(S(Z)))), gates, pairs);
}

function wireNamed(l) {
  return (tens, ones) => MkWire(l, OfDigit(tens), OfDigit(ones));
}

const xNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(wireNamed(OfLetter(Lx)), digits, digits);

const yNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(wireNamed(OfLetter(Ly)), digits, digits);

function among(names) {
  return (w) => anyWith((n) => wireEq(w, n), names);
}

function begins(starts) {
  return (w) => anyWith((s) => wireEq(s.w, w), starts);
}

function noOtherInput(n) {
  return (w) => alnumEq(w.first, OfLetter(Lx)) ? among($n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames))(w) : alnumEq(w.first, OfLetter(Ly)) ? among($n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames))(w) : true;
}

function inputsAre(d, n) {
  return both(allWith(begins(d.starts), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames)), both(allWith(begins(d.starts), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames)), everyWire(d, noOtherInput(n))));
}

function revalued(v) {
  return (s) => MkStart(s.w, v(s.w));
}

function valued(v, d) {
  return MkDevice(map(revalued(v), d.starts), d.gates);
}

function numberOn(v, names) {
  return numberOf(map(v, names));
}

function sumOn(v, n) {
  return numberOn(v, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames)) + numberOn(v, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames));
}

function Adds(d, n) {
  return "(v : (Wire) -> Bool) -> Shows(valued(v, d), zNames, sumOn(v, n))";
}

function OnlySum(d, n) {
  return "(v : (Wire) -> Bool, m : Int, Shows(valued(v, d), zNames, m)) -> Id<Int>(m, sumOn(v, n))";
}

function before(v, w) {
  return wireCode(v) < wireCode(w);
}

function rising($p0) {
  while (true) {
    let ws = $p0;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let v = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let w = $v1.head; if (before(v, w)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function namesAre(pairs, names) {
  return both(rising(names), both(allWith(among(names), wiresOf(pairs)), allWith(among(wiresOf(pairs)), names)));
}

function answerText(names) {
  return joinWith(",", map(wireText, names));
}

function source(t, w) {
  return tabFind(wireEq, t, wireCode(w), w);
}

function kindEq(k, l) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "AndGate": { {
  const $sw = l;
  switch ($sw.tag) {
    case "AndGate": { return true; }
    case "OrGate": { return false; }
    default: return false;
  }
} }
      case "OrGate": { {
  const $sw = l;
  switch ($sw.tag) {
    case "OrGate": { return true; }
    case "AndGate": { return false; }
    default: return false;
  }
} }
      default: {
  const $sw = l;
  switch ($sw.tag) {
    case "XorGate": { return true; }
    case "AndGate": { return false; }
    default: return false;
  }
}
    }
  }
}

function gateEq(g, h) {
  {
    const $sw = g;
    let a = $sw.a;
    let k = $sw.kind;
    let b = $sw.b;
    let c = $sw.out;
    {
      const $sw = h;
      let x = $sw.a;
      let l = $sw.kind;
      let y = $sw.b;
      let z = $sw.out;
      return both(kindEq(k, l), both(wireEq(a, x), both(wireEq(b, y), wireEq(c, z))));
    }
  }
}

function isGate(o, g) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let l = $sw.value; return gateEq(l.i, g); }
    }
  }
}

function wired(t, k, a, b, c) {
  return isGate(source(t, c), MkGate(a, k, b, c)) ? true : isGate(source(t, c), MkGate(b, k, a, c));
}

function rowOk(t, r, x, y, c, z) {
  return both(wired(t, XorGate, x, y, r.half), both(wired(t, AndGate, x, y, r.made), both(wired(t, XorGate, r.half, c, z), both(wired(t, AndGate, r.half, c, r.passed), wired(t, OrGate, r.made, r.passed, r.next)))));
}

function rowsOk($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let ss = $p0;
    let gs = $p1;
    let t = $p2;
    let rows = $p3;
    let xs = $p4;
    let ys = $p5;
    let c = $p6;
    let names = $p7;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $v2 = names; switch ($v2.tag) {
  case "Nil": { return false; }
  default: { let z = $v2.head; return both(wireEq(c, z), everyWire(MkDevice(ss, gs), notAmong($v2.tail))); }
} }
  default: return false;
} }
      default: { let x = $v.head; let xt = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let yt = $v1.tail; let $v2 = names; switch ($v2.tag) {
  case "Nil": { return false; }
  default: { let z = $v2.head; let more = $v2.tail; let $v3 = rows; switch ($v3.tag) {
  case "Nil": { return false; }
  default: { let r = $v3.head; let rt = $v3.tail; if (rowOk(t, r, x, y, c, z)) {
  $p0 = ss;
  $p1 = gs;
  $p2 = t;
  $p3 = rt;
  $p4 = xt;
  $p5 = yt;
  $p6 = r.next;
  $p7 = more;
  continue;
} else {
  return false;
} }
} }
} }
} }
    }
  }
}

function adderOk(ss, gs, t, c, rows, xs, ys, names) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return false; }
      default: { let x = $sw.head; let xt = $sw.tail; {
  const $sw = ys;
  switch ($sw.tag) {
    case "Nil": { return false; }
    default: { let y = $sw.head; let yt = $sw.tail; {
  const $sw = names;
  switch ($sw.tag) {
    case "Nil": { return false; }
    default: { let z = $sw.head; let more = $sw.tail; return both(both(wired(t, XorGate, x, y, z), wired(t, AndGate, x, y, c)), rowsOk(ss, gs, t, rows, xt, yt, c, more)); }
  }
} }
  }
} }
    }
  }
}

function noGate(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: return false;
    }
  }
}

function sourcesOk(ss, gs, t) {
  return both(allWith((s) => noGate(source(t, s.w)), ss), allWith((g) => isGate(source(t, g.out), g), gs));
}

function repairOf(d, pairs, n, names) {
  return MkRepair(pairs, n, names);
}

function part2$m$certify(d, pairs, n, t, c, rows, names) {
  return whenTrue(fourPairs(d.gates, pairs), (ok4) => whenTrue(inputsAre(rewired(pairs, d), n), (oki) => whenTrue(everyWire(rewired(pairs, d), numbered(zNames)), (okz) => whenTrue(adderOk(d.starts, rewired(pairs, d).gates, t, c, rows, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames), zNames), (oka) => whenTrue(sourcesOk(d.starts, rewired(pairs, d).gates, t), (oks) => whenTrue(namesAre(pairs, names), (okn) => Mended(repairOf(d, pairs, n, names)), part2$m$Refused("refused: the names are not those of the pairs, in order")), part2$m$Refused("refused: two gates write to one wire, or a gate writes to a wire that starts with a value")), part2$m$Refused("refused: after the swaps the gates are not an adder")), part2$m$Refused("refused: a wire starts with z and isn't z and two digits")), part2$m$Refused("refused: the wires that start with x and y are not x00, x01, ... and y00, y01, ..., equally many")), part2$m$Refused("refused: not four pairs of different gates"));
}

function kindNo(k) {
  {
    const $sw = k;
    switch ($sw.tag) {
      case "AndGate": { return 0n; }
      case "OrGate": { return 1n; }
      default: return 2n;
    }
  }
}

function gateKey(k, a, b) {
  return (a < b ? a * 46656n + b : b * 46656n + a) * 3n + kindNo(k);
}

function codeNow(b, g) {
  return arrayGetOr(b.codes, arrayGetOr(b.outs, g, -1n), -1n);
}

function gateAt(b, k, g, h) {
  return hashMapGetOr(Int$whas$wHashKey, b.at, gateKey(k, codeNow(b, g), codeNow(b, h)), -1n);
}

function part2$m$fits(b, i, c) {
  const $sh3_half = arrayGetOr(b.halves, i, -1n);
  if (i === 0n) {
    return codeNow(b, $sh3_half) === arrayGetOr(b.zs, 0n, -2n) ? arrayGetOr(b.mades, 0n, -1n) : -1n;
  } else {
}
  if (i === b.n) {
    return codeNow(b, c) === arrayGetOr(b.zs, i, -2n) ? c : -1n;
  } else {
}
  const $sh4_sum = gateAt(b, XorGate, $sh3_half, c);
  if ($sh4_sum < 0n) {
    return -1n;
  } else {
}
  if (codeNow(b, $sh4_sum) !== arrayGetOr(b.zs, i, -2n)) {
    return -1n;
  } else {
}
  const passed = gateAt(b, AndGate, $sh3_half, c);
  if (passed < 0n) {
    return -1n;
  } else {
}
  return gateAt(b, OrGate, arrayGetOr(b.mades, i, -1n), passed);
}

function walk(b, last) {
  let c = -1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= last))) {
        break;
      } else {
}
      const next = part2$m$fits(b, i, c);
      if (next < 0n) {
        return MkStop(i, c, false);
      } else {
}
      c = next;
    }
  }
  return MkStop(last, c, true);
}

function exchange(b, p, q) {
  const u = arrayGetOr(b.outs, p, -1n);
  arraySet(b.outs, p, arrayGetOr(b.outs, q, -1n));
  arraySet(b.outs, q, u);
  return {};
}

function hasInt($p0, $p1) {
  while (true) {
    let xs = $p0;
    let x = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (y === x) {
  return true;
} else {
  $p0 = rest;
  $p1 = x;
  continue;
} }
    }
  }
}

function writes(b, g, code, m) {
  if (!m.ok) {
    return m;
  } else {
}
  if (codeNow(b, g) === code) {
    return m;
  } else {
}
  const q = hashMapGetOr(Int$whas$wHashKey, b.writer, code, -1n);
  if (q < 0n || g < 0n || hasInt(m.gates, g) || hasInt(m.gates, q) || length(m.gates) >= 8n) {
    return MkMoves(false, m.gates);
  } else {
}
  exchange(b, g, q);
  return MkMoves(true, Cons(g, Cons(q, m.gates)));
}

function undo(b, gates, keep) {
  return length(gates) <= keep ? {} : ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return {}; }
    default: { let p = $sw.head; let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return {}; }
    default: { let q = $sw.head; let more = $sw.tail; return undoOne(b, p, q, more, keep); }
  }
} }
  }
}))(gates);
}

function undoOne(b, p, q, more, keep) {
  exchange(b, p, q);
  return undo(b, more, keep);
}

function sumFrom(b, i, c, used, found) {
  const $sh5_half = arrayGetOr(b.halves, i, -1n);
  const z = arrayGetOr(b.zs, i, -2n);
  if (i === 0n) {
    return sumDone(b, 0n, c, writes(b, $sh5_half, z, MkMoves(true, used)), used, found);
  } else {
}
  if (i === b.n) {
    return sumDone(b, i, c, writes(b, c, z, MkMoves(true, used)), used, found);
  } else {
}
  const $sh7_sum = gateAt(b, XorGate, $sh5_half, c);
  if (codeNow(b, $sh7_sum) === z) {
    return carryFrom(b, i, c, used, found);
  } else {
}
  {
    let g = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        g = g + 1n;
      } else {
}
      $forfirst = false;
      if (!((g < b.size))) {
        break;
      } else {
}
      {
        const $s = arrayGetOr(b.ins, g, MkEnds(AndGate, -1n, -1n));
        {
          const k = $s.k;
          const u = $s.a;
          const v = $s.b;
          if (kindEq(k, XorGate)) {
            sumDone(b, i, c, writes(b, g, z, writes(b, c, v, writes(b, $sh5_half, u, MkMoves(true, used)))), used, found);
            sumDone(b, i, c, writes(b, g, z, writes(b, c, u, writes(b, $sh5_half, v, MkMoves(true, used)))), used, found);
          } else {
}
        }
      }
    }
  }
  return {};
}

function sumDone(b, i, c, now, before, found) {
  if (!now.ok) {
    return undo(b, now.gates, length(before));
  } else {
}
  goOn(b, i, c, now.gates, found);
  return undo(b, now.gates, length(before));
}

function goOn(b, i, c, us, found) {
  if (i === 0n) {
    return sumFrom(b, 1n, arrayGetOr(b.mades, 0n, -1n), us, found);
  } else {
}
  if (i < b.n) {
    return carryFrom(b, i, c, us, found);
  } else {
}
  if (!walk(b, b.n).fine) {
    return {};
  } else {
}
  return arrayPush(found, us);
}

function carryFrom(b, i, c, used, found) {
  const made = arrayGetOr(b.mades, i, -1n);
  const passed = gateAt(b, AndGate, arrayGetOr(b.halves, i, -1n), c);
  if (passed < 0n) {
    return {};
  } else {
}
  const next = gateAt(b, OrGate, made, passed);
  if (next >= 0n) {
    return sumFrom(b, i + 1n, next, used, found);
  } else {
}
  {
    let g = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        g = g + 1n;
      } else {
}
      $forfirst = false;
      if (!((g < b.size))) {
        break;
      } else {
}
      {
        const $s = arrayGetOr(b.ins, g, MkEnds(AndGate, -1n, -1n));
        {
          const k = $s.k;
          const u = $s.a;
          const v = $s.b;
          if (kindEq(k, OrGate)) {
            carryDone(b, i, g, writes(b, passed, v, writes(b, made, u, MkMoves(true, used))), used, found);
            carryDone(b, i, g, writes(b, passed, u, writes(b, made, v, MkMoves(true, used))), used, found);
          } else {
}
        }
      }
    }
  }
  return {};
}

function carryDone(b, i, next, now, before, found) {
  if (!now.ok) {
    return undo(b, now.gates, length(before));
  } else {
}
  if (!walk(b, i).fine) {
    return undo(b, now.gates, length(before));
  } else {
}
  sumFrom(b, i + 1n, next, now.gates, found);
  return undo(b, now.gates, length(before));
}

function codesOf(names) {
  return arrayFromList(map(wireCode, names));
}

function benchOf(d) {
  const wires = arrayNew();
  const codes = arrayNew();
  const outs = arrayNew();
  const at = hashMapNew(Int$whas$wHashKey);
  const writer = hashMapNew(Int$whas$wHashKey);
  const ins = arrayNew();
  let size = 0n;
  {
    let $forcur = d.gates;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const g = $forcur.head;
      $forcur = $forcur.tail;
      {
        arrayPush(wires, g.out);
        arrayPush(codes, wireCode(g.out));
        arrayPush(outs, size);
        arrayPush(ins, MkEnds(g.kind, wireCode(g.a), wireCode(g.b)));
        hashMapSet(Int$whas$wHashKey, writer, wireCode(g.out), size);
        hashMapSet(Int$whas$wHashKey, at, gateKey(g.kind, wireCode(g.a), wireCode(g.b)), size);
        size = size + 1n;
      }
    }
  }
  let n = 0n;
  {
    let $forcur = d.starts;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const s = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (alnumEq(s.w.first, OfLetter(Lx))) {
          n = n + 1n;
        } else {
}
      }
    }
  }
  const xs = codesOf(xNames);
  const ys = codesOf(yNames);
  const halves = arrayNew();
  const mades = arrayNew();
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
      const $sh14_x = arrayGetOr(xs, i, -1n);
      const $sh15_y = arrayGetOr(ys, i, -1n);
      arrayPush(halves, hashMapGetOr(Int$whas$wHashKey, at, gateKey(XorGate, $sh14_x, $sh15_y), -1n));
      arrayPush(mades, hashMapGetOr(Int$whas$wHashKey, at, gateKey(AndGate, $sh14_x, $sh15_y), -1n));
    }
  }
  return MkBench(size, n, wires, codes, outs, at, halves, mades, codesOf(zNames), writer, ins);
}

const noWire = MkWire(OfDigit(D0), OfDigit(D0), OfDigit(D0));

function wireFrom(b, g) {
  return arrayGetOr(b.wires, arrayGetOr(b.outs, g, -1n), noWire);
}

function byWire(v, w) {
  return wireCode(v) - wireCode(w);
}

function pairsFrom($p0, $p1, $p2) {
  while (true) {
    let b = $p0;
    let used = $p1;
    let acc = $p2;
    let $v = used;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let p = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let q = $v1.head; let more = $v1.tail; $p0 = b; $p1 = more; $p2 = Cons(part2$m$MkPair(arrayGetOr(b.wires, p, noWire), arrayGetOr(b.wires, q, noWire)), acc); continue; }
} }
    }
  }
}

function sortedNames(pairs) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(byWire, wiresOf(pairs));
}

function planOf(b, pairs, used) {
  let more = used;
  let go = true;
  while (true) {
    if (!go) {
      break;
    } else {
}
    {
      const $s = more;
      if ($s.tag === "Nil") {
        go = false;
      } else {
        {
          const p = $s.head;
          const rest = $s.tail;
          {
            const $s = rest;
            if ($s.tag === "Nil") {
              go = false;
            } else {
              {
                const q = $s.head;
                const others = $s.tail;
                exchange(b, p, q);
                more = others;
              }
            }
          }
        }
      }
    }
  }
  const rows = arrayNew();
  let c = arrayGetOr(b.mades, 0n, -1n);
  {
    let i = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < b.n))) {
        break;
      } else {
}
      const $sh8_half = arrayGetOr(b.halves, i, -1n);
      const made = arrayGetOr(b.mades, i, -1n);
      const passed = gateAt(b, AndGate, $sh8_half, c);
      const next = gateAt(b, OrGate, made, passed);
      arrayPush(rows, MkStage(wireFrom(b, $sh8_half), wireFrom(b, made), wireFrom(b, passed), wireFrom(b, next)));
      c = next;
    }
  }
  return MkPlan(pairs, intToNat(b.n), wireFrom(b, arrayGetOr(b.mades, 0n, -1n)), arrayToList(rows), sortedNames(pairs));
}

function tableOf(gs) {
  const items = arrayNew();
  {
    let $forcur = listedAll(gs, Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const l = $forcur.head;
      $forcur = $forcur.tail;
      {
        arrayPush(items, MkTabItem(wireCode(l.i.out), l.i.out, l));
      }
    }
  }
  return tabFromItems(items);
}

function mend(d) {
  const b = benchOf(d);
  if (b.n === 0n || b.n > 99n) {
    return part2$m$Refused("refused: the device must have between 1 and 99 wires that start with x");
  } else {
}
  const found = arrayNew();
  sumFrom(b, 0n, -1n, Nil, found);
  let best = None;
  let text = "";
  {
    let $forcur = arrayToList(found);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const used = $forcur.head;
      $forcur = $forcur.tail;
      {
        const t = answerText(sortedNames(pairsFrom(b, used, Nil)));
        if (!isNone(best) && !String$whas$wEq.eq(t, text)) {
          return part2$m$Refused("refused: more than one set of swaps makes it add");
        } else {
}
        best = Some(used);
        text = t;
      }
    }
  }
  {
    const $s = best;
    if ($s.tag === "None") {
      return part2$m$Refused("refused: found no four swaps that make it add");
    } else {
      {
        const used = $s.value;
        if (length(used) < 8n) {
          return part2$m$Refused("refused: fewer than four swaps make it add");
        } else {
}
        const p = planOf(b, pairsFrom(b, used, Nil), used);
        return part2$m$certify(d, p.pairs, p.n, tableOf(rewired(p.pairs, d).gates), p.carry, p.rows, p.names);
      }
    }
  }
}

function part2$m$shown(r) {
  return answerText(r.names);
}

function part2$m$report(text) {
  {
    const $sw = readDoc(deviceText, deviceOf, text);
    switch ($sw.tag) {
      case "None": { return "refused: not a section of lines like x00: 1, an empty line, and a section of lines like x00 AND y00 -> z00"; }
      default: { let r = $sw.value; return part2$m$reportOn(mend(r.doc)); }
    }
  }
}

function part2$m$reportOn(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "part2.Refused": { return $sw.why; }
      default: { let r = $sw.r; return part2$m$shown(r); }
    }
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day24/input";
  }
}))(args());
  const read = readText(path);
  if (isNone(read)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}

function z0(d) {
  return MkWire(OfLetter(Lz), OfDigit(D0), OfDigit(d));
}

function x0(d) {
  return MkWire(OfLetter(Lx), OfDigit(D0), OfDigit(d));
}

function y0(d) {
  return MkWire(OfLetter(Ly), OfDigit(D0), OfDigit(d));
}

function both0(d, z) {
  return MkGate(x0(d), AndGate, y0(d), z0(z));
}

const scrambledAnd = Cons(both0(D0, D5), Cons(both0(D1, D2), Cons(both0(D2, D1), Cons(both0(D3, D3), Cons(both0(D4, D4), Cons(both0(D5, D0), Nil))))));

const andPairs = Cons(part2$m$MkPair(z0(D5), z0(D0)), Cons(part2$m$MkPair(z0(D1), z0(D2)), Nil));

function outText(g) {
  return wireText(g.a) + (">" + wireText(g.out));
}

const andMended = Refl;

const andTwoPairs = Refl;

const andText = Refl;

const andNames = Refl;

const notTwoPairs = Refl;

const notTwice = Refl;

const notItself = Refl;

const notNoGate = Refl;

const a3 = OfLetter(La);

const textNames = Cons(MkWire(a3, a3, a3), Cons(MkWire(a3, OfLetter(Lo), OfLetter(Lc)), Cons(MkWire(OfLetter(Lb), OfLetter(Lb), OfLetter(Lb)), Cons(MkWire(OfLetter(Lc), OfLetter(Lc), OfLetter(Lc)), Cons(MkWire(OfLetter(Le), OfLetter(Le), OfLetter(Le)), Cons(MkWire(OfLetter(Lo), OfLetter(Lo), OfLetter(Lo)), Cons(MkWire(OfLetter(Lz), OfDigit(D2), OfDigit(D4)), Cons(MkWire(OfLetter(Lz), OfDigit(D9), OfDigit(D9)), Nil))))))));

const textRises = Refl;

const textText = Refl;

const digitsFirst = Refl;

const notMissing = Refl;

const notExtra = Refl;

function someBits(w) {
  return either(wireEq(w, x0(D2)), either(wireEq(w, y0(D0)), wireEq(w, y0(D1))));
}

const xReads = Refl;

const yReads = Refl;

const sumReads = Refl;

const tensNext = Refl;

const valuedStarts = Refl;

function startsOn(ws) {
  return MkDevice(map((w) => MkStart(w, false), ws), Nil);
}

const twoEach = Refl;

const oneShort = Refl;

const oneOver = Refl;
part2$m$main();
