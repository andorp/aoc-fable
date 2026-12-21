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

const Done = { tag: "Done" };

const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$Run = () => ":.:..:.:..lib.list.Run";
const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun = (height, run) => ({ tag: ":.:..:.:..lib.list.MkRun", height, run });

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

const Tallied = (f, xs) => "Tallied";
const MkTallied = (n) => ({ tag: "MkTallied", n });

const $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$Found = (g, ys) => ":.:..:.:..lib.pairs.Found";
const MkFound = (y, m, ok) => ({ tag: "MkFound", y, m, ok });

const Hinted = (t, x, y) => "Hinted";

const AnyOf = (F, ks, x) => "AnyOf";

const Summed = (f, g, xs) => "Summed";
const MkSummed = (total) => ({ tag: "MkSummed", total });

const Cube = (n) => "Cube";
const Corner = (v) => ({ tag: "Corner", v });
const Split = (off, on) => ({ tag: "Split", off, on });

const Taken = (n) => "Taken";
const MkTaken = (cube, rest) => ({ tag: "MkTaken", cube, rest });

const Tab = () => "Tab";
const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const Hit = (same, test, q, w) => "Hit";
const MkHit = (key) => ({ tag: "MkHit", key });

const TabItem = () => "TabItem";
const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const Largest = (P, n) => "Largest";
const MkLargest = (can, most) => ({ tag: "MkLargest", can, most });

const Least = (P, n) => "Least";
const MkLeast = (can, least) => ({ tag: "MkLeast", can, least });

const Subset = (n, b, cols) => "Subset";
const MkSubset = (s, a) => ({ tag: "MkSubset", s, a });

const SubsetIn = (n, b, cols, s) => "SubsetIn";
const MkSubsetIn = (p) => ({ tag: "MkSubsetIn", p });

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Machine = "Machine";
const MkMachine = (n, b, goal, buttons, jolts) => ({ tag: "MkMachine", n, b, goal, buttons, jolts });

const Configured = (m, k) => "Configured";

const Total = (R, ms, t) => "Total";
const TNil = { tag: "TNil" };
const TCons = (here, rest) => ({ tag: "TCons", here, rest });

const Solved = (m) => "Solved";
const MkSolved = (k) => ({ tag: "MkSolved", k });

const Answer = (ms) => "Answer";
const MkAnswer = (total) => ({ tag: "MkAnswer", total });

const part1$m$Found = (m) => "part1.Found";
const FoundIt = (solved) => ({ tag: "FoundIt", solved });
const NotFound = (why) => ({ tag: "NotFound", why });

const Outcome = (ms) => "Outcome";
const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

const Configured2 = (m, k) => "Configured2";

const Solved2 = (m) => "Solved2";
const MkSolved2 = (k) => ({ tag: "MkSolved2", k });

const Found2 = (m) => "Found2";
const FoundIt2 = (solved) => ({ tag: "FoundIt2", solved });
const NoPlan2 = { tag: "NoPlan2" };
const NotFound2 = (why) => ({ tag: "NotFound2", why });

const Answer2 = (ms) => "Answer2";
const MkAnswer2 = (total) => ({ tag: "MkAnswer2", total });

const Ctx = (m) => "Ctx";
const MkCtx = (sums, sizes, buckets, memo, choice, items) => ({ tag: "MkCtx", sums, sizes, buckets, memo, choice, items });

const Outcome2 = (ms) => "Outcome2";
const Certified2 = (answer) => ({ tag: "Certified2", answer });
const Unmet2 = (why) => ({ tag: "Unmet2", why });
const Refused2 = (why) => ({ tag: "Refused2", why });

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
  return fable$nlist$m$rangeFrom(lo, intToNat(hi - lo));
}

function fable$nlist$m$rangeFrom($p0, $p1) {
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
  default: { let $sh5_h2 = $v1.head; if ($d$Ord$A.cmp(h, $sh5_h2) <= 0n) {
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
  default: { let $sh8_h2 = $v1.head; let t2 = $v1.tail; if ($d$Eq$A.eq(h, $sh8_h2)) {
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
      default: { let x = $sw.head; let rest = $sw.tail; return Cons(rest, fable$nlist$m$map((ys) => Cons(x, ys), removals(rest))); }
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

function AnyOfs(F, ks) {
  return (x) => AnyOf(F, ks, x);
}

function $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$sumOf(cnt, ks) {
  {
    const $sw = ks;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let k = $sw.head; let rest = $sw.tail; return cnt(k) + $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$sumOf(cnt, rest); }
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

function cubeAt($p0, $p1) {
  while (true) {
    let t = $p0;
    let s = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Corner": { return $v.v; }
      default: { let a = $v.off; let b = $v.on; let $v1 = s; switch ($v1.tag) {
  default: { let x = $v1.head; let r = $v1.tail; if (x) {
  $p0 = b;
  $p1 = r;
  continue;
} else {
  $p0 = a;
  $p1 = r;
  continue;
} }
} }
    }
  }
}

function cubeOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let f = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Corner(f(VNil)); if ($t === undefined) {
  return $b;
} else {
  $t.on = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Split(cubeOf(k, (s) => f(VCons(false, s))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.on = $n;
} $t = $n; $p0 = k; $p1 = (s) => f(VCons(true, s)); continue; }
    }
  }
}

function cubeAll($p0, $p1) {
  while (true) {
    let test = $p0;
    let t = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Corner": { return test(VNil, $v.v); }
      default: { let a = $v.off; let b = $v.on; if (cubeAll((s, v) => test(VCons(false, s), v), a)) {
  $p0 = (s, v) => test(VCons(true, s), v);
  $p1 = b;
  continue;
} else {
  return false;
} }
    }
  }
}

function cubeTake(n, d, xs) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { {
  const $sw = xs;
  switch ($sw.tag) {
    case "Nil": { return MkTaken(Corner(d), Nil); }
    default: { let x = $sw.head; let rest = $sw.tail; return MkTaken(Corner(x), rest); }
  }
} }
      default: { let k = $sw.pred; return takeOn(k, d, cubeTake(k, d, xs)); }
    }
  }
}

function takeOn(k, d, a) {
  return takeBoth(k, a.cube, cubeTake(k, d, a.rest));
}

function takeBoth(k, off, b) {
  return MkTaken(Split(off, b.cube), b.rest);
}

function cubeUpdate($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let t = $p1;
    let s = $p2;
    let $v = t;
    switch ($v.tag) {
      case "Corner": { let $b = Corner(f($v.v)); if ($t === undefined) {
  return $b;
} else {
  $t.on = $b;
  return $h;
} }
      default: { let a = $v.off; let b = $v.on; let $v1 = s; switch ($v1.tag) {
  default: { let x = $v1.head; let r = $v1.tail; if (x) {
  let $n = Split(a, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.on = $n;
  }
  $t = $n;
  $p0 = f;
  $p1 = b;
  $p2 = r;
  continue;
} else {
  let $b = Split(cubeUpdate(f, a, r), b);
  if ($t === undefined) {
    return $b;
  } else {
    $t.on = $b;
    return $h;
  }
} }
} }
    }
  }
}

function corners(n) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return Cons(VNil, Nil); }
      default: { let k = $sw.pred; return cornersFrom(k, corners(k)); }
    }
  }
}

function cornersFrom(k, cs) {
  return appendList(fable$nlist$m$map((s) => VCons(false, s), cs), fable$nlist$m$map((s) => VCons(true, s), cs));
}

function cubeGroupOnto($p0, $p1, $p2) {
  while (true) {
    let key = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = key; $p1 = rest; $p2 = cubeUpdate((ys) => Cons(x, ys), acc, key(x)); continue; }
    }
  }
}

function cubeGroup(n, key, xs) {
  return cubeGroupOnto(key, xs, cubeOf(n, (s) => Nil));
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

function vzero($p0) {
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
      default: { let k = $v.pred; let $n = VCons(Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; continue; }
    }
  }
}

function vadd($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; switch ($v1.tag) {
  default: { let y = $v1.head; let ys = $v1.tail; let $n = VCons(natAdd(x, y), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; $p1 = ys; continue; }
} }
    }
  }
}

function vsub($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; switch ($v1.tag) {
  default: { let y = $v1.head; let ys = $v1.tail; let $n = VCons(natSub(x, y), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; $p1 = ys; continue; }
} }
    }
  }
}

function vhalf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $n = VCons(half(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; continue; }
    }
  }
}

function vodd($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $n = VCons($n$d$n$d$d$n$d$n$d$dlib$dnat$m$odd(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; continue; }
    }
  }
}

function vtotal($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $ap = x; while (true) {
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
} $p0 = xs; continue; }
    }
  }
}

function vecEqN($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; switch ($v1.tag) {
  default: { let y = $v1.head; let ys = $v1.tail; if ($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(x, y)) {
  $p0 = xs;
  $p1 = ys;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function isZeroV($p0) {
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = x; switch ($v1.tag) {
  case "Z": { $p0 = xs; continue; }
  default: return false;
} }
    }
  }
}

function natsOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let s = $p0;
    let $v = s;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let on = $v.head; let r = $v.tail; let $n = VCons(on ? S(Z) : Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = r; continue; }
    }
  }
}

function scale($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let x = $p0;
    let c = $p1;
    let $v = c;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let on = $v.head; let r = $v.tail; let $n = VCons(on ? x : Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = x; $p1 = r; continue; }
    }
  }
}

function combo(n, cols, xs) {
  {
    const $sw = cols;
    switch ($sw.tag) {
      case "VNil": { return vzero(n); }
      default: { let c = $sw.head; let cs = $sw.tail; {
  const $sw = xs;
  let x = $sw.head;
  let rest = $sw.tail;
  return vadd(scale(x, c), combo(n, cs, rest));
} }
    }
  }
}

function bump($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let j = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      default: { let x = $v.head; let rest = $v.tail; let $v1 = j; switch ($v1.tag) {
  case "FZ": { let $b = VCons(S(x), rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let i = $v1.pred; let $n = VCons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = i; $p1 = rest; continue; }
} }
    }
  }
}

function setOf(n, cols, p) {
  {
    const $sw = p;
    return $sw.s;
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dnatvec$m$sumOf(n, cols, p) {
  {
    const $sw = p;
    return $sw.a;
  }
}

function subOff(n, c, cs, p) {
  {
    const $sw = p;
    let s = $sw.s;
    let a = $sw.a;
    return MkSubset(VCons(false, s), a);
  }
}

function subOn(n, c, cs, p) {
  {
    const $sw = p;
    let s = $sw.s;
    let a = $sw.a;
    return MkSubset(VCons(true, s), vadd(scale(S(Z), c), a));
  }
}

function subsets(n, cols) {
  {
    const $sw = cols;
    switch ($sw.tag) {
      case "VNil": { return Cons(MkSubset(VNil, vzero(n)), Nil); }
      default: { let c = $sw.head; let cs = $sw.tail; return subsetsFrom(n, c, cs, subsets(n, cs)); }
    }
  }
}

function subsetsFrom(n, c, cs, ps) {
  return appendList(fable$nlist$m$map((p) => subOff(n, c, cs, p), ps), fable$nlist$m$map((p) => subOn(n, c, cs, p), ps));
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

function light(x) {
  return x ? "#" : ".";
}

function diagram(v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "VNil": { return ""; }
      default: { let x = $sw.head; let r = $sw.tail; return light(x) + diagram(r); }
    }
  }
}

function listed($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let i = $p1;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let r = $v.tail; if (x) {
  let $n = Cons(showInt(i), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = r;
  $p1 = i + 1n;
  continue;
} else {
  $p0 = r;
  $p1 = i + 1n;
  continue;
} }
    }
  }
}

function schematic(button) {
  return "(" + (joinWith(",", listed(button, 0n)) + ")");
}

function render(m) {
  {
    const $sw = m;
    let goal = $sw.goal;
    let buttons = $sw.buttons;
    let jolts = $sw.jolts;
    return joinWith(" ", Cons("[" + (diagram(goal) + "]"), appendList(toList(fable$nvec$m$map((button) => schematic(button), buttons)), Cons("{" + (joinWith(",", fable$nlist$m$map(showInt, jolts)) + "}"), Nil))));
  }
}

function maskOf($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let ids = $p1;
    let i = $p2;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(fable$nlist$m$any((j) => j === i, ids), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = ids; $p2 = i + 1n; continue; }
    }
  }
}

function inner(w) {
  return w.slice(Number(1n), Number(BigInt(w.length) - 1n));
}

function numbers(w) {
  return fable$nlist$m$map(parseIntStr, stringSplit(inner(w), ","));
}

function guess(line) {
  const ws = stringSplit(line, " ");
  const lights = fable$nlist$m$map((c) => String$whas$wEq.eq(c, "#"), charsOf(inner(word(ws, 0n))));
  const n = lengthNat(lights);
  const buttons = fable$nlist$m$map((w) => maskOf(n, numbers(w), 0n), filter((w) => String$whas$wEq.eq(w.slice(Number(0n), Number(1n)), "("), ws));
  const jolts = filter((w) => String$whas$wEq.eq(w.slice(Number(0n), Number(1n)), "{"), ws);
  return MkMachine(n, lengthNat(buttons), fromList(lights), fromList(buttons), numbers(word(jolts, 0n)));
}

function toggle(s, button) {
  return fable$nvec$m$zipWith((x, listedHere) => listedHere ? !x : x, s, button);
}

function allOff(n) {
  return fable$nvec$m$replicate(n, false);
}

function run($p0, $p1, $p2) {
  while (true) {
    let buttons = $p0;
    let s = $p1;
    let plan = $p2;
    let $v = plan;
    switch ($v.tag) {
      case "Nil": { return s; }
      default: { let j = $v.head; let rest = $v.tail; $p0 = buttons; $p1 = toggle(s, index(j, buttons)); $p2 = rest; continue; }
    }
  }
}

function lightsEq($p0, $p1) {
  while (true) {
    let s = $p0;
    let t = $p1;
    let $v = s;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let r = $v.tail; let $v1 = t; switch ($v1.tag) {
  default: { let y = $v1.head; let q = $v1.tail; if (x ? y : !y) {
  $p0 = r;
  $p1 = q;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function configures(m, plan) {
  return lightsEq(run(m.buttons, allOff(m.n), plan), m.goal);
}

function Presses(m) {
  return (k) => Configured(m, k);
}

function Fewest(m, k) {
  return Least(Presses(m), k);
}

function cornerOk(goal, buttons, t, s, h) {
  return both(implies(lightsEq(s, goal), natIsZero(h)), vecAll((button) => natLeq(h, S(cubeAt(t, toggle(s, button)))), buttons));
}

function cornerTest(goal, buttons, t) {
  return (s, h) => cornerOk(goal, buttons, t, s, h);
}

function heightsOk(goal, buttons, t) {
  return cubeAll(cornerTest(goal, buttons, t), t);
}

function part1$m$certify(m, plan, t) {
  return whenTrue(configures(m, plan), (reached) => whenTrue(heightsOk(m.goal, m.buttons, t), (ok) => whenTrue(natLeq(lengthNat(plan), cubeAt(t, allOff(m.n))), (le) => Some(MkSolved(lengthNat(plan))), None), None), None);
}

function printed(a) {
  return showInt(natToIntAcc(a.total, 0n));
}

const part1$m$four = S(S(S(S(Z))));

function part1$m$ids1(a) {
  return Cons(a, Nil);
}

function part1$m$ids2(a, b) {
  return Cons(a, Cons(b, Nil));
}

const part1$m$exampleOne = MkMachine(part1$m$four, S(S(S(S(S(S(Z)))))), VCons(false, VCons(true, VCons(true, VCons(false, VNil)))), VCons(maskOf(part1$m$four, part1$m$ids1(3n), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(1n, 3n), 0n), VCons(maskOf(part1$m$four, part1$m$ids1(2n), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(2n, 3n), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(0n, 2n), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(0n, 1n), 0n), VNil)))))), Cons(3n, Cons(5n, Cons(4n, Cons(7n, Nil)))));

const renderPin = $irr;

const pressPin = $irr;

const lastTwo = Cons(FS(FS(FS(FS(FZ)))), Cons(FS(FS(FS(FS(FS(FZ))))), Nil));

const planPin = $irr;

const h0 = Z;

const h1 = S(Z);

const h2 = S(S(Z));

const h3 = S(S(S(Z)));

function pairC(a, b) {
  return Split(Corner(a), Corner(b));
}

function cube4(a, b, c, d, e, f, g, h) {
  return Split(Split(Split(a, b), Split(c, d)), Split(Split(e, f), Split(g, h)));
}

const exampleHeights = cube4(pairC(h2, h2), pairC(h2, h1), pairC(h1, h1), pairC(h0, h1), pairC(h2, h2), pairC(h1, h2), pairC(h1, h2), pairC(h2, h2));

const exampleList = Cons(2n, Cons(2n, Cons(2n, Cons(1n, Cons(1n, Cons(1n, Cons(0n, Cons(1n, Cons(2n, Cons(2n, Cons(1n, Cons(2n, Cons(1n, Cons(2n, Cons(2n, Cons(2n, Nil))))))))))))))));

const readPin = Refl;

const part1$m$sixButtons = S(S(S(S(S(S(Z))))));

const heightsPin = $irr;

const part1$m$tooHighPin = $irr;

const allUpPin = $irr;

const zeros = cube4(pairC(h0, h0), pairC(h0, h0), pairC(h0, h0), pairC(h0, h0), pairC(h0, h0), pairC(h0, h0), pairC(h0, h0), pairC(h0, h0));

const zerosPin = $irr;

function code(v) {
  return codeFrom(v, 0n);
}

function codeFrom($p0, $p1) {
  while (true) {
    let v = $p0;
    let acc = $p1;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { return acc; }
      default: { let x = $v.head; let r = $v.tail; $p0 = r; $p1 = 2n * acc + (x ? 1n : 0n); continue; }
    }
  }
}

function xorCode(a, b, bits) {
  let x = a;
  let y = b;
  let out = 0n;
  let place = 1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < bits))) {
        break;
      } else {
}
      if (((($a, $b) => $b === 0n ? 0n : $a % $b))(x, 2n) !== ((($a, $b) => $b === 0n ? 0n : $a % $b))(y, 2n)) {
        out = out + place;
      } else {
}
      x = ((($a, $b) => $b === 0n ? 0n : $a / $b))(x, 2n);
      y = ((($a, $b) => $b === 0n ? 0n : $a / $b))(y, 2n);
      place = place * 2n;
    }
  }
  return out;
}

function solveMachine(m, which) {
  const bits = natToIntAcc(m.n, 0n);
  const masks = fable$nlist$m$map((button) => code(button), toList(m.buttons));
  let size = 1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < bits))) {
        break;
      } else {
}
      size = size * 2n;
    }
  }
  const dist = arrayFill(size, -1n);
  const queue = arrayFill(size, 0n);
  const goal = code(m.goal);
  arraySet(dist, goal, 0n);
  arraySet(queue, 0n, goal);
  let head = 0n;
  let tail = 1n;
  while (true) {
    if (!((head < tail))) {
      break;
    } else {
}
    const s = arrayGetOr(queue, head, 0n);
    const d = arrayGetOr(dist, s, 0n);
    head = head + 1n;
    {
      let $forcur = masks;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const mask = $forcur.head;
        $forcur = $forcur.tail;
        {
          const t = xorCode(s, mask, bits);
          if (arrayGetOr(dist, t, 0n) < 0n) {
            arraySet(dist, t, d + 1n);
            arraySet(queue, tail, t);
            tail = tail + 1n;
          } else {
}
        }
      }
    }
  }
  if (arrayGetOr(dist, 0n, -1n) < 0n) {
    return NotFound("machine " + showInt(which) + ": no presses configure its lights");
  } else {
}
  let at = 0n;
  let back = Nil;
  let stuck = false;
  while (true) {
    if (!((arrayGetOr(dist, at, 0n) > 0n && !stuck))) {
      break;
    } else {
}
    const d = arrayGetOr(dist, at, 0n);
    let j = 0n;
    let next = -1n;
    {
      let $forcur = masks;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const mask = $forcur.head;
        $forcur = $forcur.tail;
        {
          const t = xorCode(at, mask, bits);
          if (next < 0n && arrayGetOr(dist, t, 0n) === d - 1n) {
            next = t;
            back = Cons(j, back);
          } else {
}
          if (next < 0n) {
            j = j + 1n;
          } else {
}
        }
      }
    }
    if (next < 0n) {
      stuck = true;
    } else {
      at = next;
    }
  }
  let hs = Nil;
  {
    let i = size - 1n;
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
      const d = arrayGetOr(dist, i, 0n);
      hs = Cons(intToNat(d < 0n ? 0n : d), hs);
    }
  }
  {
    const $sw = allSome(fable$nlist$m$map((j) => fromInt(j, m.b), back));
    switch ($sw.tag) {
      case "None": { return NotFound("machine " + showInt(which) + ": the search named a button the machine doesn't have"); }
      default: { let plan = $sw.value; {
  const $sw = part1$m$certify(m, plan, cubeTake(m.n, Z, hs).cube);
  switch ($sw.tag) {
    case "None": { return NotFound("machine " + showInt(which) + ": the certificate refused the presses or the heights"); }
    default: { let solved = $sw.value; return FoundIt(solved); }
  }
} }
    }
  }
}

function addOne(one, a) {
  {
    const $sw = one;
    switch ($sw.tag) {
      case "NotFound": { let why = $sw.why; return Refused(why); }
      default: { let solved = $sw.solved; return part1$m$Certified(MkAnswer(natAdd(solved.k, a.total))); }
    }
  }
}

function solveBack($p0, $p1, $p2) {
  while (true) {
    let back = $p0;
    let a = $p1;
    let which = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return part1$m$Certified(a); }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = addOne(solveMachine(m, which), a); switch ($v1.tag) {
  case "Refused": { return Refused($v1.why); }
  default: { let b = $v1.answer; $p0 = rest; $p1 = b; $p2 = which - 1n; continue; }
} }
    }
  }
}

function report(ms) {
  {
    const $sw = solveBack(reverse(ms), MkAnswer(Z), fable$nlist$m$length(ms));
    switch ($sw.tag) {
      case "Refused": { let why = $sw.why; return "refused: " + why; }
      default: { let a = $sw.answer; return printed(a); }
    }
  }
}

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day10/input";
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
    case "None": { return "refused: a line doesn't print back as a machine"; }
    default: { let r = $sw.value; return report(r.items); }
  }
}))(readBack(render, guess, textLines(txt))));
}

function raise($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let cs = $p0;
    let button = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = button; switch ($v1.tag) {
  default: { let on = $v1.head; let more = $v1.tail; let $n = VCons(on ? S(c) : c, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function charge($p0, $p1, $p2) {
  while (true) {
    let buttons = $p0;
    let cs = $p1;
    let plan = $p2;
    let $v = plan;
    switch ($v.tag) {
      case "Nil": { return cs; }
      default: { let j = $v.head; let rest = $v.tail; $p0 = buttons; $p1 = raise(cs, index(j, buttons)); $p2 = rest; continue; }
    }
  }
}

function part2$m$fits(c, j) {
  return j >= 0n ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(c, intToNat(j)) : false;
}

function meets($p0, $p1) {
  while (true) {
    let cs = $p0;
    let js = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "VNil": { let $v1 = js; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = js; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let j = $v1.head; let more = $v1.tail; if (part2$m$fits(c, j)) {
  $p0 = rest;
  $p1 = more;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function configures2(m, plan) {
  return meets(charge(m.buttons, vzero(m.n), plan), m.jolts);
}

function Presses2(m) {
  return (k) => Configured2(m, k);
}

function Fewest2(m, k) {
  return Least(Presses2(m), k);
}

function goalOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let js = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $v1 = js; switch ($v1.tag) {
  case "Nil": { let $n = VCons(Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = Nil; continue; }
  default: { let j = $v1.head; let more = $v1.tail; let $n = VCons(intToNat(j), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = more; continue; }
} }
    }
  }
}

function counts(b, plan) {
  {
    const $sw = plan;
    switch ($sw.tag) {
      case "Nil": { return vzero(b); }
      default: { let j = $sw.head; let rest = $sw.tail; return bump(j, counts(b, rest)); }
    }
  }
}

function once(m, s) {
  return combo(m.n, m.buttons, natsOf(s));
}

function SetOf(m) {
  return Subset(m.n, m.b, m.buttons);
}

function Buckets(m) {
  return Cube(m.n);
}

function bucketsOf(m) {
  return cubeGroup(m.n, (p) => vodd($n$d$n$d$d$n$d$n$d$dlib$dnatvec$m$sumOf(m.n, m.buttons, p)), subsets(m.n, m.buttons));
}

function codeOf(c) {
  {
    const $sw = c;
    switch ($sw.tag) {
      case "VNil": { return 0n; }
      default: { let x = $sw.head; let r = $sw.tail; return natToIntAcc(x, 0n) + 512n * codeOf(r); }
    }
  }
}

function lookFor(m, t, c) {
  return tabFind(vecEqN, t, codeOf(c), c);
}

function bounds(o, t) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let v = $sw.value; return natLeq(v, t); }
    }
  }
}

function zeroOk(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let v = $sw.value; return natIsZero(v); }
    }
  }
}

function okBy(o, k, oc) {
  {
    const $sw = oc;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let w = $sw.value; return bounds(o, natAdd(k, natAdd(w, w))); }
    }
  }
}

function childOk(o, k, found) {
  {
    const $sw = found;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let oc = $sw.value; return okBy(o, k, oc); }
    }
  }
}

function pickAt(m, t, key, o, k, a, c) {
  return vecEqN(vadd(a, vadd(c, c)), key) ? childOk(o, k, lookFor(m, t, c)) : true;
}

function pickBy(m, t, key, o, s, a) {
  return pickAt(m, t, key, o, vtotal(natsOf(s)), a, vhalf(vsub(key, a)));
}

function pickOk(m, t, key, o, p) {
  return pickBy(m, t, key, o, setOf(m.n, m.buttons, p), $n$d$n$d$d$n$d$n$d$dlib$dnatvec$m$sumOf(m.n, m.buttons, p));
}

function entryBy(m, bk, t, z, key, o) {
  return z ? zeroOk(o) : allWith((p) => pickOk(m, t, key, o, p), cubeAt(bk, vodd(key)));
}

function entryOk(m, bk, t) {
  return (key, o) => entryBy(m, bk, t, isZeroV(key), key, o);
}

function tableOk(m, bk, t) {
  return tabAll(entryOk(m, bk, t), t);
}

function Claim(m, t, f) {
  return "(key : Vec<Nat>(m.n), o : Option<Nat>, x : Vec<Nat>(m.b), IsTrue(entryOk(m, bucketsOf(m), t)(key, o)), Id<Vec<Nat>(m.n)>(combo<m.b>(m.n, m.buttons, x), key), IsTrue(natLeq(vtotal<m.b>(x), f))) -> IsTrue(bounds(o, vtotal<m.b>(x)))";
}

function rootOk(found, len) {
  {
    const $sw = found;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let o = $sw.value; {
  const $sw = o;
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let v = $sw.value; return natLeq(len, v); }
  }
} }
    }
  }
}

function rootNone(found) {
  {
    const $sw = found;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let o = $sw.value; {
  const $sw = o;
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
} }
    }
  }
}

function Unmeetable(m) {
  return "(k : Nat, Configured2(m, k)) -> IsTrue(false)";
}

function certify2(m, plan, t) {
  return certifyWith(m, plan, t, bucketsOf(m));
}

function certifyWith(m, plan, t, bk) {
  return whenTrue(configures2(m, plan), (reached) => whenTrue(tableOk(m, bk, t), (ok) => whenTrue(rootOk(lookFor(m, t, goalOf(m.n, m.jolts)), lengthNat(plan)), (hr) => FoundIt2(MkSolved2(lengthNat(plan))), NotFound2(": the requirements' state is not in the table with a value at least the plan's length")), NotFound2(": an entry of the table fails its test")), NotFound2(": the plan doesn't meet the requirements"));
}

function certifyNone(m, t) {
  return noneWith(m, t, bucketsOf(m));
}

function noneWith(m, t, bk) {
  return whenTrue(tableOk(m, bk, t), (ok) => whenTrue(rootNone(lookFor(m, t, goalOf(m.n, m.jolts))), (hn) => NoPlan2, NotFound2(": the requirements' state is not in the table with no plan")), NotFound2(": an entry of the table fails its test"));
}

function printed2(a) {
  return showInt(natToIntAcc(a.total, 0n));
}

const part2$m$four = S(S(S(S(Z))));

function part2$m$ids1(a) {
  return Cons(a, Nil);
}

function part2$m$ids2(a, b) {
  return Cons(a, Cons(b, Nil));
}

function nats4(a, b, c, d) {
  return goalOf(part2$m$four, Cons(a, Cons(b, Cons(c, Cons(d, Nil)))));
}

const raisePin = $irr;

const part2$m$sixButtons = S(S(S(S(S(S(Z))))));

const part2$m$exampleOne = MkMachine(part2$m$four, part2$m$sixButtons, VCons(false, VCons(true, VCons(true, VCons(false, VNil)))), VCons(maskOf(part2$m$four, part2$m$ids1(3n), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(1n, 3n), 0n), VCons(maskOf(part2$m$four, part2$m$ids1(2n), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(2n, 3n), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(0n, 2n), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(0n, 1n), 0n), VNil)))))), Cons(3n, Cons(5n, Cons(4n, Cons(7n, Nil)))));

const b0 = FZ;

const b1 = FS(FZ);

const b3 = FS(FS(FS(FZ)));

const b4 = FS(FS(FS(FS(FZ))));

const b5 = FS(FS(FS(FS(FS(FZ)))));

const tenPresses = Cons(b0, Cons(b1, Cons(b1, Cons(b1, Cons(b3, Cons(b3, Cons(b3, Cons(b4, Cons(b5, Cons(b5, Nil))))))))));

const tenPin = $irr;

const ninePin = $irr;

const overPin = $irr;

const shortPin = $irr;

const negativePin = $irr;

const countsPin = $irr;

const comboPin = $irr;

const two = S(S(Z));

const small = MkMachine(two, two, VCons(false, VCons(false, VNil)), VCons(maskOf(two, part2$m$ids1(0n), 0n), VCons(maskOf(two, part2$m$ids2(0n, 1n), 0n), VNil)), Cons(3n, Cons(1n, Nil)));

function smallTable(o31) {
  return Node(Node(Leaf, 0n, goalOf(two, Cons(0n, Cons(0n, Nil))), Some(Z), Leaf), 1n, goalOf(two, Cons(1n, Cons(0n, Nil))), Some(S(Z)), Node(Leaf, 515n, goalOf(two, Cons(3n, Cons(1n, Nil))), o31, Leaf));
}

const smallPlan = Cons(FS(FZ), Cons(FZ, Cons(FZ, Nil)));

const smallPin = $irr;

const part2$m$tooHighPin = $irr;

const tooLowPin = $irr;

const noneWrongPin = $irr;

const oddPair = MkMachine(two, S(Z), VCons(false, VCons(false, VNil)), VCons(maskOf(two, part2$m$ids2(0n, 1n), 0n), VNil), Cons(1n, Cons(2n, Nil)));

const oddTable = Node(Leaf, 1025n, goalOf(two, Cons(1n, Cons(2n, Nil))), None, Leaf);

function addCols($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let y = $v1.head; let ys = $v1.tail; let $n = Cons(x + y, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; $p1 = ys; continue; }
} }
    }
  }
}

function fitsUnder($p0, $p1) {
  while (true) {
    let a = $p0;
    let st = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = st; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let ys = $v1.tail; if (x <= y) {
  $p0 = xs;
  $p1 = ys;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function halfLeft($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let st = $p0;
    let a = $p1;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let y = $v.head; let ys = $v.tail; let $v1 = a; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let x = $v1.head; let xs = $v1.tail; let $n = Cons(((($a, $b) => $b === 0n ? 0n : $a / $b))(y - x, 2n), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = ys; $p1 = xs; continue; }
} }
    }
  }
}

function parityCode(st) {
  {
    const $sw = st;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let x = $sw.head; let rest = $sw.tail; return ((($a, $b) => $b === 0n ? 0n : $a % $b))(x, 2n) + 2n * parityCode(rest); }
    }
  }
}

function stateCode(st) {
  {
    const $sw = st;
    switch ($sw.tag) {
      case "Nil": { return 0n; }
      default: { let x = $sw.head; let rest = $sw.tail; return x + 512n * stateCode(rest); }
    }
  }
}

function allZero($p0) {
  while (true) {
    let st = $p0;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (x === 0n) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function prepare(m) {
  const bits = natToIntAcc(m.n, 0n);
  const nb = natToIntAcc(m.b, 0n);
  const cols = arrayFromList(fable$nlist$m$map((button) => fable$nlist$m$map((on) => on ? 1n : 0n, toList(button)), toList(m.buttons)));
  let total = 1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < nb))) {
        break;
      } else {
}
      total = total * 2n;
    }
  }
  let cells = 1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < bits))) {
        break;
      } else {
}
      cells = cells * 2n;
    }
  }
  const zero = fable$nlist$m$map((on) => 0n, toList(m.goal));
  const sums = arrayFill(total, zero);
  const sizes = arrayFill(total, 0n);
  const buckets = arrayFill(cells, Nil);
  {
    let i = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < total))) {
        break;
      } else {
}
      let low = 0n;
      let place = 1n;
      while (true) {
        if (!((((($a, $b) => $b === 0n ? 0n : $a % $b))(((($a, $b) => $b === 0n ? 0n : $a / $b))(i, place), 2n) === 0n))) {
          break;
        } else {
}
        low = low + 1n;
        place = place * 2n;
      }
      arraySet(sums, i, addCols(arrayGetOr(sums, i - place, zero), arrayGetOr(cols, low, zero)));
      arraySet(sizes, i, arrayGetOr(sizes, i - place, 0n) + 1n);
    }
  }
  {
    let i = total - 1n;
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
      const p = parityCode(arrayGetOr(sums, i, zero));
      arraySet(buckets, p, Cons(i, arrayGetOr(buckets, p, Nil)));
    }
  }
  return MkCtx(sums, sizes, buckets, hashMapNew(Int$whas$wHashKey), hashMapNew(Int$whas$wHashKey), arrayNew());
}

function value(m, cx, st) {
  const c = stateCode(st);
  const known = hashMapGetOr(Int$whas$wHashKey, cx.memo, c, -2n);
  if (known > -2n) {
    return known;
  } else {
}
  if (allZero(st)) {
    return record(m, cx, st, c, 0n, 0n);
  } else {
}
  let best = -1n;
  let pick = 0n;
  {
    let $forcur = arrayGetOr(cx.buckets, parityCode(st), Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const i = $forcur.head;
      $forcur = $forcur.tail;
      {
        const a = arrayGetOr(cx.sums, i, Nil);
        if (fitsUnder(a, st)) {
          const w = value(m, cx, halfLeft(st, a));
          const cand = arrayGetOr(cx.sizes, i, 0n) + 2n * w;
          if (w >= 0n && (best < 0n || cand < best)) {
            best = cand;
            pick = i;
          } else {
}
        } else {
}
      }
    }
  }
  return record(m, cx, st, c, best, pick);
}

function record(m, cx, st, c, best, pick) {
  hashMapSet(Int$whas$wHashKey, cx.memo, c, best);
  hashMapSet(Int$whas$wHashKey, cx.choice, c, pick);
  const key = goalOf(m.n, st);
  arrayPush(cx.items, MkTabItem(codeOf(key), key, best < 0n ? None : Some(intToNat(best))));
  return best;
}

function countsFrom(m, cx, st, nb) {
  if (allZero(st)) {
    return fable$nlist$m$map((i) => 0n, rangeTo(nb));
  } else {
}
  const i = hashMapGetOr(Int$whas$wHashKey, cx.choice, stateCode(st), 0n);
  const $sh5_below = countsFrom(m, cx, halfLeft(st, arrayGetOr(cx.sums, i, Nil)), nb);
  return addBits($sh5_below, i);
}

function rangeTo(k) {
  return part2$m$rangeFrom(k, Nil);
}

function part2$m$rangeFrom($p0, $p1) {
  while (true) {
    let k = $p0;
    let acc = $p1;
    if (k <= 0n) {
      return acc;
    } else {
      $p0 = k - 1n;
      $p1 = Cons(k - 1n, acc);
      continue;
    }
  }
}

function addBits($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let below = $p0;
    let i = $p1;
    let $v = below;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(2n * x + ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, 2n), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ((($a, $b) => $b === 0n ? 0n : $a / $b))(i, 2n); continue; }
    }
  }
}

function planOf($p0, $p1, $p2) {
  while (true) {
    let xs = $p0;
    let j = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = j + 1n; $p2 = pressN(x, j, acc); continue; }
    }
  }
}

function pressN($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let j = $p1;
    let acc = $p2;
    if (x <= 0n) {
      return acc;
    } else {
      $p0 = x - 1n;
      $p1 = j;
      $p2 = Cons(j, acc);
      continue;
    }
  }
}

function machineNo(which, what) {
  return "machine " + showInt(which) + what;
}

function labelled(which, f) {
  {
    const $sw = f;
    switch ($sw.tag) {
      case "NotFound2": { let why = $sw.why; return NotFound2(machineNo(which, why)); }
      case "FoundIt2": { return f; }
      default: return f;
    }
  }
}

function solveMachine2(m, which) {
  const jolts = m.jolts;
  if (fable$nlist$m$length(jolts) !== natToIntAcc(m.n, 0n)) {
    return NotFound2(machineNo(which, ": not one joltage requirement per counter"));
  } else {
}
  if (fable$nlist$m$any((j) => j < 0n, jolts)) {
    return NotFound2(machineNo(which, ": a negative joltage requirement"));
  } else {
}
  const cx = prepare(m);
  const best = value(m, cx, jolts);
  if (best < 0n) {
    return labelled(which, certifyNone(m, tabFromItems(cx.items)));
  } else {
}
  const xs = countsFrom(m, cx, jolts, natToIntAcc(m.b, 0n));
  {
    const $sw = allSome(fable$nlist$m$map((j) => fromInt(j, m.b), planOf(xs, 0n, Nil)));
    switch ($sw.tag) {
      case "None": { return NotFound2(machineNo(which, ": the search named a button the machine doesn't have")); }
      default: { let plan = $sw.value; return labelled(which, certify2(m, plan, tabFromItems(cx.items))); }
    }
  }
}

function addOne2(one, a, which) {
  {
    const $sw = one;
    switch ($sw.tag) {
      case "NotFound2": { let why = $sw.why; return Refused2(why); }
      case "NoPlan2": { return Unmet2(machineNo(which, ": no presses configure its counters")); }
      default: { let solved = $sw.solved; return Certified2(MkAnswer2(natAdd(solved.k, a.total))); }
    }
  }
}

function solveBack2($p0, $p1, $p2) {
  while (true) {
    let back = $p0;
    let a = $p1;
    let which = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return Certified2(a); }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = addOne2(solveMachine2(m, which), a, which); switch ($v1.tag) {
  case "Refused2": { return Refused2($v1.why); }
  case "Unmet2": { return Unmet2($v1.why); }
  default: { let b = $v1.answer; $p0 = rest; $p1 = b; $p2 = which - 1n; continue; }
} }
    }
  }
}

function report2(ms) {
  {
    const $sw = solveBack2(reverse(ms), MkAnswer2(Z), fable$nlist$m$length(ms));
    switch ($sw.tag) {
      case "Refused2": { let why = $sw.why; return "refused: " + why; }
      case "Unmet2": { let why = $sw.why; return "refused: " + why; }
      default: { let a = $sw.answer; return printed2(a); }
    }
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day10/input";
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
    case "None": { return "refused: a line doesn't print back as a machine"; }
    default: { let r = $sw.value; return report2(r.items); }
  }
}))(readBack(render, guess, textLines(txt))));
}
part2$m$main();
