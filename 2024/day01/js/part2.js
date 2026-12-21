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

const $n$d$n$d$d$n$d$n$d$dlib$doption$m$Done = { tag: ":.:..:.:..lib.option.Done" };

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

const $n$d$n$d$d$n$d$n$d$dlib$dhowmany$m$Verdict = (P, x) => ":.:..:.:..lib.howmany.Verdict";
const $n$d$n$d$d$n$d$n$d$dlib$dhowmany$m$Holds = { tag: ":.:..:.:..lib.howmany.Holds" };
const Lacks = { tag: "Lacks" };
const Open = (why) => ({ tag: "Open", why });

const CountOf = (P) => "CountOf";
const Counts = (n) => ({ tag: "Counts", n });
const Unsettled = (why) => ({ tag: "Unsettled", why });

const Tallied = (f, xs) => "Tallied";
const MkTallied = (n) => ({ tag: "MkTallied", n });

const Found = (g, ys) => "Found";
const MkFound = (y, m, ok) => ({ tag: "MkFound", y, m, ok });

const Hinted = (t, x, y) => "Hinted";

const AnyOf = (F, ks, x) => "AnyOf";

const Summed = (f, g, xs) => "Summed";
const MkSummed = (total) => ({ tag: "MkSummed", total });

const Bin = "Bin";
const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Scan = (r, xs) => "Scan";
const Clean = { tag: "Clean" };
const Break = (pre, a, b, post) => ({ tag: "Break", pre, a, b, post });

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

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

const Entry = "Entry";
const MkEntry = (left, right) => ({ tag: "MkEntry", left, right });

const Ascending = (xs) => "Ascending";
const MkAscending = { tag: "MkAscending" };

const TotalDistance = (es, n) => "TotalDistance";
const MkTotal = (l, r) => ({ tag: "MkTotal", l, r });

const Walk = (ls, rs) => "Walk";
const MkWalk = (restL, restR, acc) => ({ tag: "MkWalk", restL, restR, acc });

const Stepped = (ls, rs) => "Stepped";
const Going = (w) => ({ tag: "Going", w });
const part1$m$Ended = (sum) => ({ tag: "part1.Ended", sum });
const Stuck = (why) => ({ tag: "Stuck", why });

const Answer = (es) => "Answer";
const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const part1$m$Verdict = (es) => "part1.Verdict";
const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

const State = (ls, rs) => "State";
const Walking = (restL, restR, acc) => ({ tag: "Walking", restL, restR, acc });
const Counting = (a, l, restR, scan, j, acc) => ({ tag: "Counting", a, l, restR, scan, j, acc });
const Adding = (a, m, restL, restR, acc) => ({ tag: "Adding", a, m, restL, restR, acc });
const part2$m$Ended = (sum) => ({ tag: "part2.Ended", sum });

const part2$m$Done = (ls, rs) => "part2.Done";
const MkDone = (sum) => ({ tag: "MkDone", sum });

const Score = (es) => "Score";
const MkScore = (n) => ({ tag: "MkScore", n });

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
      case "None": { return $n$d$n$d$d$n$d$n$d$dlib$doption$m$Done; }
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
  case ":.:..:.:..lib.howmany.Holds": { $p0 = decide; $p1 = more; $p2 = tailOr(hs); $p3 = n + 1n; continue; }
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

function $n$d$n$d$d$n$d$n$d$dlib$dsorted$m$leads(le, a, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: { let b = $sw.head; return le(a, b); }
    }
  }
}

function inOrder(le, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: { let a = $sw.head; let rest = $sw.tail; return both($n$d$n$d$d$n$d$n$d$dlib$dsorted$m$leads(le, a, rest), inOrder(le, rest)); }
    }
  }
}

function SameCounts(xs, ys) {
  return "(p : (A) -> Bool) -> Id<Nat>(tally<A>(p, xs), tally<A>(p, ys))";
}

function Reflexive(le) {
  return "(a : A) -> IsTrue(le(a, a))";
}

function Transitive(le) {
  return "(a : A, b : A, c : A, IsTrue(le(a, b)), IsTrue(le(b, c))) -> IsTrue(le(a, c))";
}

function Antisymmetric(le) {
  return "(a : A, b : A, IsTrue(le(a, b)), IsTrue(le(b, a))) -> Id<A>(a, b)";
}

function Total(le) {
  return "(a : A, b : A, IsFalse(le(a, b))) -> IsTrue(le(b, a))";
}

function notAbove(le, b) {
  return (z) => not(le(b, z));
}

function leOf(c) {
  return (a, b) => c(a, b) <= 0n;
}

function runsTally($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let p = $p0;
    let stack = $p1;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let r = $v.head; let rest = $v.tail; let $ap = tally(p, r.run); while (true) {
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
} $p0 = p; $p1 = rest; continue; }
    }
  }
}

function runsInOrder(le, stack) {
  {
    const $sw = stack;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: { let r = $sw.head; let rest = $sw.tail; return both(inOrder(le, r.run), runsInOrder(le, rest)); }
    }
  }
}

function binCmp(a, b) {
  return binLeq(a, b) ? 0n : 1n;
}

function above(g, k) {
  return (x) => natLeq(S(k), g(x));
}

function over(g, b) {
  return (x) => not(natLeq(g(x), b));
}

function layerOne(b, u) {
  {
    const $sw = b;
    switch ($sw.tag) {
      case "Z": { return Z; }
      default: { let k = $sw.pred; return succIf(natLeq(S(k), u), layerOne(k, u)); }
    }
  }
}

function layers($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let b = $p1;
    let xs = $p2;
    let $v = b;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let k = $v.pred; let $ap = tally(above(g, k), xs); while (true) {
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
} $p0 = g; $p1 = k; $p2 = xs; continue; }
    }
  }
}

function inOrderLoop($p0, $p1) {
  while (true) {
    let r = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let a = $v.head; let rest = $v.tail; if ($n$d$n$d$d$n$d$n$d$dlib$dsorted$m$leads(r, a, rest)) {
  $p0 = r;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function scanFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let r = $p0;
    let seen = $p1;
    let x = $p2;
    let rest = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Clean; }
      default: { let y = $v.head; let more = $v.tail; let $v1 = decideBool(r(x, y)); switch ($v1.tag) {
  case "Passes": { $p0 = r; $p1 = Cons(x, seen); $p2 = y; $p3 = more; continue; }
  default: return Break(reverse(seen), x, y, more);
} }
    }
  }
}

function scanChain(r, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return Clean; }
      default: { let x = $sw.head; let rest = $sw.tail; return scanFrom(r, Nil, x, rest); }
    }
  }
}

function almostInOrder(r, xs) {
  return either(inOrder(r, xs), anyWith((ys) => inOrder(r, ys), removals(xs)));
}

function decideAlmost(r, xs) {
  {
    const $sw = scanChain(r, xs);
    switch ($sw.tag) {
      case "Clean": { return Passes; }
      default: { let pre = $sw.pre; let a = $sw.a; let b = $sw.b; let post = $sw.post; {
  const $sw = decideBool(inOrderLoop(r, appendList(pre, Cons(b, post))));
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: {
  const $sw = decideBool(inOrderLoop(r, appendList(pre, Cons(a, post))));
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}
  }
} }
    }
  }
}

function forced(eq, ok) {
  return (a, b) => eq(a, b) ? true : not(ok(b, a));
}

function forcedBefore(eq, ok, w) {
  return (p) => eq(p, w) ? false : not(ok(w, p));
}

function decideInOrder(d, xs) {
  return decideOrderFrom(d, xs);
}

function decideOrderFrom($p0, $p1) {
  while (true) {
    let d = $p0;
    let rest = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Passes; }
      default: { let a = $v.head; let more = $v.tail; let $v1 = more; switch ($v1.tag) {
  case "Nil": { return Passes; }
  default: { let b = $v1.head; let $v2 = d(a, b); switch ($v2.tag) {
  case "Passes": { $p0 = d; $p1 = more; continue; }
  default: return Fails;
} }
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

function leftNum(e) {
  return e.left;
}

function rightNum(e) {
  return e.right;
}

function numbers(xs) {
  return map(numValue, xs);
}

function lefts(es) {
  return map(leftNum, es);
}

function rights(es) {
  return map(rightNum, es);
}

function ascending(s) {
  return inOrder(natLeq, s);
}

function distance($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ls = $p0;
    let rs = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let a = $v.head; let l2 = $v.tail; let $v1 = rs; switch ($v1.tag) {
  case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let b = $v1.head; let r2 = $v1.tail; let $ap = apart(a, b); while (true) {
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
} $p0 = l2; $p1 = r2; continue; }
} }
    }
  }
}

function numBin(x) {
  return x.bin;
}

function sortedBins(xs) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(binCmp, map(numBin, xs));
}

function nats(bs) {
  return map(toNat, bs);
}

function step(w) {
  {
    const $sw = w;
    let rl = $sw.restL;
    let rr = $sw.restR;
    let acc = $sw.acc;
    {
      const $sw = rl;
      switch ($sw.tag) {
        case "Nil": { return part1$m$Ended(acc); }
        default: { let a = $sw.head; let l2 = $sw.tail; {
  const $sw = rr;
  switch ($sw.tag) {
    case "Nil": { return part1$m$Ended(acc); }
    default: { let b = $sw.head; let r2 = $sw.tail; return stepPair(a, l2, b, r2, acc, apartBin(a, b)); }
  }
} }
      }
    }
  }
}

function stepPair(a, l2, b, r2, acc, d) {
  return whenTrue(apartIs(a, b, d), (ok) => Going(MkWalk(l2, r2, add(acc, d))), Stuck("a distance that doesn't add back"));
}

function part1$m$walk($p0) {
  while (true) {
    let w = $p0;
    let $v = step(w);
    switch ($v.tag) {
      case "Going": { let next = $v.w; $p0 = next; continue; }
      case "part1.Ended": { return part1$m$Ended($v.sum); }
      default: return Stuck($v.why);
    }
  }
}

function part1$m$certify(es) {
  return part1$m$sumOf(sortedBins(lefts(es)), sortedBins(rights(es)));
}

function part1$m$sumOf(sl, sr) {
  {
    const $sw = part1$m$walk(MkWalk(sl, sr, BZ));
    switch ($sw.tag) {
      case "Going": { return Refused("the walk stopped early"); }
      case "part1.Ended": { let sum = $sw.sum; return part1$m$Certified(MkAnswer(sum)); }
      default: { let why = $sw.why; return Refused(why); }
    }
  }
}

function part1$m$shown(answer) {
  return showInt(binInt(answer.n));
}

function render(e) {
  return numText(e.left) + ("   " + numText(e.right));
}

function guess(line) {
  return MkEntry(numGuess(word(stringSplit(line, "   "), 0n)), numGuess(word(stringSplit(line, "   "), 1n)));
}

function part1$m$report(text) {
  return part1$m$reportOn(readBack(render, guess, text));
}

function part1$m$reportOn(read) {
  {
    const $sw = read;
    switch ($sw.tag) {
      case "None": { return "refused: not a list of location IDs (two numbers in digits, three spaces apart, on each line)"; }
      default: { let doc = $sw.value; return verdictText(part1$m$certify(doc.items)); }
    }
  }
}

function verdictText(v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "part1.Certified": { let answer = $sw.answer; return part1$m$shown(answer); }
      default: { let why = $sw.why; return "refused: " + why; }
    }
  }
}

function one(d) {
  return numOfDigits(d, Nil);
}

const exampleEntries = Cons(MkEntry(one(D3), one(D4)), Cons(MkEntry(one(D4), one(D3)), Cons(MkEntry(one(D2), one(D5)), Cons(MkEntry(one(D1), one(D3)), Cons(MkEntry(one(D3), one(D9)), Cons(MkEntry(one(D3), one(D3)), Nil))))));

const exampleLines = Cons("3   4", Cons("4   3", Cons("2   5", Cons("1   3", Cons("3   9", Cons("3   3", Nil))))));

const exampleRead = MkRead(exampleEntries);

function natList(xs) {
  return map(intToNat, xs);
}

const sortedLeft = natList(Cons(1n, Cons(2n, Cons(3n, Cons(3n, Cons(3n, Cons(4n, Nil)))))));

const sortedRight = natList(Cons(3n, Cons(3n, Cons(3n, Cons(4n, Cons(5n, Cons(9n, Nil)))))));

const exampleLeft = Refl;

const part1$m$exampleRight = Refl;

const upIsUp = $irr;

const downIsNot = $irr;

const threeSeven = Refl;

const nineThree = Refl;

const eleven = Refl;

function part1$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day01/input";
  }
}))(argv);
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

function appears(x, rs) {
  return tally((y) => $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(y, x), rs);
}

function term(rs) {
  return (x) => natMul(appears(x, rs), x);
}

function similarity(ls, rs) {
  return sumNat(term(rs), ls);
}

function score(es) {
  return similarity(numbers(lefts(es)), numbers(rights(es)));
}

function part2$m$Holds(ls, rs, restL, restR, acc) {
  return Id(similarity(nats(ls), nats(rs)), natAdd(toNat(acc), similarity(nats(restL), nats(restR))));
}

function walkStep(restL, restR, acc) {
  {
    const $sw = restL;
    switch ($sw.tag) {
      case "Nil": { return part2$m$Ended(acc); }
      default: { let a = $sw.head; let l = $sw.tail; {
  const $sw = restR;
  switch ($sw.tag) {
    case "Nil": { return part2$m$Ended(acc); }
    default: { let b = $sw.head; let r = $sw.tail; return sameHeads(a, l, b, r, acc, binEq(b, a)); }
  }
} }
    }
  }
}

function sameHeads(a, l, b, r, acc, s) {
  if (s) {
    return Counting(a, l, Cons(b, r), Cons(b, r), BZ, acc);
  } else {
}
  return lowerHead(a, l, b, r, acc, binLt(a, b));
}

function lowerHead(a, l, b, r, acc, s) {
  if (s) {
    return Walking(l, Cons(b, r), acc);
  } else {
}
  return Walking(Cons(a, l), r, acc);
}

function countStep(a, l, restR, scan, j, acc) {
  {
    const $sw = scan;
    switch ($sw.tag) {
      case "Nil": { return Adding(a, mul(j, a), Cons(a, l), restR, acc); }
      default: { let c = $sw.head; let u = $sw.tail; return runGoes(a, l, restR, c, u, j, acc, binEq(c, a)); }
    }
  }
}

function runGoes(a, l, restR, c, u, j, acc, s) {
  if (s) {
    return Counting(a, l, restR, u, inc(j), acc);
  } else {
}
  return Adding(a, mul(j, a), Cons(a, l), restR, acc);
}

function part2$m$addStep(a, m, restL, restR, acc) {
  {
    const $sw = restL;
    switch ($sw.tag) {
      case "Nil": { return part2$m$Ended(acc); }
      default: { let c = $sw.head; let l = $sw.tail; return addGoes(a, m, c, l, restR, acc, binEq(c, a)); }
    }
  }
}

function addGoes(a, m, c, l, restR, acc, s) {
  if (s) {
    return Adding(a, m, l, restR, add(acc, m));
  } else {
}
  return Walking(Cons(c, l), restR, acc);
}

function part2$m$walk($p0) {
  while (true) {
    let st = $p0;
    let $v = st;
    switch ($v.tag) {
      case "Walking": { let restL = $v.restL; let restR = $v.restR; let acc = $v.acc; $p0 = walkStep(restL, restR, acc); continue; }
      case "Counting": { let a = $v.a; let l = $v.l; let restR = $v.restR; let scan = $v.scan; let j = $v.j; let acc = $v.acc; $p0 = countStep(a, l, restR, scan, j, acc); continue; }
      case "Adding": { let a = $v.a; let m = $v.m; let restL = $v.restL; let restR = $v.restR; let acc = $v.acc; $p0 = part2$m$addStep(a, m, restL, restR, acc); continue; }
      default: return MkDone($v.sum);
    }
  }
}

function part2$m$certify(es) {
  return scoreOf(sortedBins(lefts(es)), sortedBins(rights(es)));
}

function scoreOf(sl, sr) {
  {
    const $sw = part2$m$walk(Walking(sl, sr, BZ));
    let sum = $sw.sum;
    return MkScore(sum);
  }
}

function part2$m$shown(s) {
  return showInt(binInt(s.n));
}

function part2$m$report(lines) {
  return part2$m$reportOn(readBack(render, guess, lines));
}

function part2$m$reportOn(read) {
  {
    const $sw = read;
    switch ($sw.tag) {
      case "None": { return "refused: not a list of location IDs (two numbers in digits, three spaces apart, on each line)"; }
      default: { let doc = $sw.value; return part2$m$shown(part2$m$certify(doc.items)); }
    }
  }
}

const part2$m$exampleRight = numbers(rights(exampleEntries));

const threeThrice = Refl;

const fourOnce = Refl;

const twoNever = Refl;

const exampleTerms = Refl;

const thirtyOne = Refl;

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day01/input";
  }
}))(argv);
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
part2$m$main();
