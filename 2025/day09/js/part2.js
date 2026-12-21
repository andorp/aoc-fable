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

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Largest = (P, n) => "Largest";
const MkLargest = (can, most) => ({ tag: "MkLargest", can, most });

const Least = (P, n) => "Least";
const MkLeast = (can, least) => ({ tag: "MkLeast", can, least });

const Pt = "Pt";
const MkPt = (x, y) => ({ tag: "MkPt", x, y });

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

const Tile = "Tile";
const MkTile = (x, y) => ({ tag: "MkTile", x, y });

const Corners = (tiles, n) => "Corners";

const part1$m$Answer = (tiles) => "part1.Answer";
const part1$m$MkAnswer = (n) => ({ tag: "part1.MkAnswer", n });

const Hint = "Hint";
const MkHint = (i, k, ul, dr, ur, dl, every) => ({ tag: "MkHint", i, k, ul, dr, ur, dl, every });

const part1$m$Verdict = (tiles) => "part1.Verdict";
const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const part1$m$Refused = (why) => ({ tag: "part1.Refused", why });

const Spot = "Spot";
const MkSpot = (at, x, y, tile) => ({ tag: "MkSpot", at, x, y, tile });

const Best = "Best";
const MkBest = (area, i, j) => ({ tag: "MkBest", area, i, j });

const Rect = (tiles, n) => "Rect";

const Outside = (l) => "Outside";
const MkOutside = (w) => ({ tag: "MkOutside", w });

const part2$m$Answer = (tiles) => "part2.Answer";
const part2$m$MkAnswer = (n) => ({ tag: "part2.MkAnswer", n });

const Plan = (l) => "Plan";
const MkPlan = (i, k, hints) => ({ tag: "MkPlan", i, k, hints });

const part2$m$Verdict = (tiles) => "part2.Verdict";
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

function $n$d$n$d$d$n$d$n$d$dlib$dpairs$m$pairOk(g, o, q) {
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

function cycAll($p0, $p1, $p2, $p3) {
  while (true) {
    let p = $p0;
    let first = $p1;
    let a = $p2;
    let rest = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return p(a, first); }
      default: { let b = $v.head; let r = $v.tail; if (p(a, b)) {
  $p0 = p;
  $p1 = first;
  $p2 = b;
  $p3 = r;
  continue;
} else {
  return false;
} }
    }
  }
}

function cycAny($p0, $p1, $p2, $p3) {
  while (true) {
    let p = $p0;
    let first = $p1;
    let a = $p2;
    let rest = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return p(a, first); }
      default: { let b = $v.head; let r = $v.tail; if (p(a, b)) {
  return true;
} else {
  $p0 = p;
  $p1 = first;
  $p2 = b;
  $p3 = r;
  continue;
} }
    }
  }
}

function cycXor(f, first, a, rest) {
  {
    const $sw = rest;
    switch ($sw.tag) {
      case "Nil": { return f(a, first); }
      default: { let b = $sw.head; let r = $sw.tail; return xor(f(a, b), cycXor(f, first, b, r)); }
    }
  }
}

function loopAll(p, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return true; }
      default: { let a = $sw.head; let r = $sw.tail; return cycAll(p, a, a, r); }
    }
  }
}

function loopAny(p, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return false; }
      default: { let a = $sw.head; let r = $sw.tail; return cycAny(p, a, a, r); }
    }
  }
}

function loopXor(f, xs) {
  {
    const $sw = xs;
    switch ($sw.tag) {
      case "Nil": { return false; }
      default: { let a = $sw.head; let r = $sw.tail; return cycXor(f, a, a, r); }
    }
  }
}

function ptX(p) {
  return toNat(p.x);
}

function ptY(p) {
  return toNat(p.y);
}

function between(a, b, t) {
  return (natLeq(a, t) ? natLeq(t, b) : false) ? true : natLeq(b, t) ? natLeq(t, a) : false;
}

function inBox(a, b, x, y) {
  return both(between(ptX(a), ptX(b), x), between(ptY(a), ptY(b), y));
}

function crossing(a, b, x, y) {
  return both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(ptX(a), ptX(b)), both(natLeq(S(x), ptX(a)), xor(natLeq(ptY(a), y), natLeq(ptY(b), y))));
}

function boxAt(x, y) {
  return (a, b) => inBox(a, b, x, y);
}

function $n$d$n$d$d$n$d$n$d$dlib$drectilinear$m$crossAt(x, y) {
  return (a, b) => crossing(a, b, x, y);
}

function onLoop(l, x, y) {
  return loopAny(boxAt(x, y), l);
}

function inside(l, x, y) {
  return loopXor($n$d$n$d$d$n$d$n$d$dlib$drectilinear$m$crossAt(x, y), l);
}

function enclosed(l, x, y) {
  return onLoop(l, x, y) ? true : inside(l, x, y);
}

function Filled(l, p, q) {
  return "(x : Nat, y : Nat, IsTrue(inBox(p, q, x, y))) -> IsTrue(enclosed(l, x, y))";
}

function hBlocked(a, b, u, v) {
  return both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(ptX(a), ptX(b)), both(natLeq(S(u), ptX(a)), both(not(natLeq(S(S(u)), ptX(a))), xor(natLeq(ptY(a), v), natLeq(ptY(b), v)))));
}

function hBlockedAt(u, v) {
  return (a, b) => hBlocked(a, b, u, v);
}

function vSide(c, u, v) {
  return both(natLeq(S(u), ptX(c)), xor(natLeq(ptY(c), v), natLeq(ptY(c), S(v))));
}

function vBlocked(a, b, u, v) {
  return both(not($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(ptX(a), ptX(b))), xor(vSide(a, u, v), vSide(b, u, v)));
}

function vBlockedAt(u, v) {
  return (a, b) => vBlocked(a, b, u, v);
}

function clear(x1, y1, x2, y2, a, b) {
  return (natLeq(ptX(a), x1) ? natLeq(ptX(b), x1) : false) ? true : (natLeq(x2, ptX(a)) ? natLeq(x2, ptX(b)) : false) ? true : (natLeq(ptY(a), y1) ? natLeq(ptY(b), y1) : false) ? true : natLeq(y2, ptY(a)) ? natLeq(y2, ptY(b)) : false;
}

function aligned(a, b) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(ptX(a), ptX(b)) ? true : $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(ptY(a), ptY(b));
}

function okIn(x1, y1, x2, y2) {
  return (a, b) => both(clear(x1, y1, x2, y2, a, b), aligned(a, b));
}

function betweenB(a, b, t) {
  return (binLeq(a, t) ? binLeq(t, b) : false) ? true : binLeq(b, t) ? binLeq(t, a) : false;
}

function inBoxB(a, b, x, y) {
  return betweenB(a.x, b.x, x) ? betweenB(a.y, b.y, y) : false;
}

function crossingB(a, b, x, y) {
  return binEq(a.x, b.x) ? binLt(x, a.x) ? xor(binLeq(a.y, y), binLeq(b.y, y)) : false : false;
}

function boxAtB(x, y) {
  return (a, b) => inBoxB(a, b, x, y);
}

function crossAtB(x, y) {
  return (a, b) => crossingB(a, b, x, y);
}

function onLoopB(l, x, y) {
  return loopAny(boxAtB(x, y), l);
}

function insideB(l, x, y) {
  return loopXor(crossAtB(x, y), l);
}

function enclosedB(l, x, y) {
  return onLoopB(l, x, y) ? true : insideB(l, x, y);
}

function clearB(x1, y1, x2, y2, a, b) {
  return (binLeq(a.x, x1) ? binLeq(b.x, x1) : false) ? true : (binLeq(x2, a.x) ? binLeq(x2, b.x) : false) ? true : (binLeq(a.y, y1) ? binLeq(b.y, y1) : false) ? true : binLeq(y2, a.y) ? binLeq(y2, b.y) : false;
}

function alignedB(a, b) {
  return binEq(a.x, b.x) ? true : binEq(a.y, b.y);
}

function okInB(x1, y1, x2, y2) {
  return (a, b) => clearB(x1, y1, x2, y2, a, b) ? alignedB(a, b) : false;
}

function fillsFat(l, x1, y1, x2, y2) {
  return binLeq(inc(inc(x1)), x2) ? binLeq(inc(inc(y1)), y2) ? insideB(l, inc(x1), inc(y1)) ? loopAll(okInB(x1, y1, x2, y2), l) : false : false : false;
}

function holdsB(x1, y1, x2, y2) {
  return (a, b) => inBoxB(a, b, x1, y1) ? inBoxB(a, b, x2, y2) : false;
}

function fillsRect(l, x1, y1, x2, y2) {
  return fillsFat(l, x1, y1, x2, y2) ? true : loopAny(holdsB(x1, y1, x2, y2), l);
}

function fillsBox(l, p, q) {
  return fillsX(l, binLeq(p.x, q.x), p, q);
}

function fillsX(l, o, p, q) {
  return o ? fillsY(l, p.x, q.x, binLeq(p.y, q.y), p, q) : fillsY(l, q.x, p.x, binLeq(p.y, q.y), p, q);
}

function fillsY(l, x1, x2, o, p, q) {
  return o ? fillsRect(l, x1, p.y, x2, q.y) : fillsRect(l, x1, q.y, x2, p.y);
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

function column(t) {
  return numValue(t.x);
}

function row(t) {
  return numValue(t.y);
}

function area(p, q) {
  return natMul(S(apart(column(p), column(q))), S(apart(row(p), row(q))));
}

function Rectangles(tiles) {
  return (n) => Corners(tiles, n);
}

function known(p, q, dx, dy) {
  return both(apartIs(p.x.bin, q.x.bin, dx), apartIs(p.y.bin, q.y.bin, dy));
}

function areaFrom(dx, dy) {
  return mul(inc(dx), inc(dy));
}

function fitsBy(best, p, q, dx, dy) {
  return both(known(p, q, dx, dy), binLeq(areaFrom(dx, dy), best));
}

function part1$m$fits(best, p, q) {
  return fitsBy(best, p, q, apartBin(p.x.bin, q.x.bin), apartBin(p.y.bin, q.y.bin));
}

function fitsTo(best) {
  return (p, q) => part1$m$fits(best, p, q);
}

function upLeft(t) {
  return (d) => both(binLeq(d.x.bin, t.x.bin), binLeq(d.y.bin, t.y.bin));
}

function downRight(t) {
  return (d) => both(binLeq(t.x.bin, d.x.bin), binLeq(t.y.bin, d.y.bin));
}

function upRight(t) {
  return (d) => both(binLeq(t.x.bin, d.x.bin), binLeq(d.y.bin, t.y.bin));
}

function downLeft(t) {
  return (d) => both(binLeq(d.x.bin, t.x.bin), binLeq(t.y.bin, d.y.bin));
}

function covered(ul, dr, ur, dl) {
  return (t) => both(anyWith(upLeft(t), ul), both(anyWith(downRight(t), dr), both(anyWith(upRight(t), ur), anyWith(downLeft(t), dl))));
}

function fitsDownRight(best) {
  return (a, b) => (binLt(b.x.bin, a.x.bin) ? true : binLt(b.y.bin, a.y.bin)) ? true : part1$m$fits(best, a, b);
}

function fitsUpRight(best) {
  return (a, b) => (binLt(b.x.bin, a.x.bin) ? true : binLt(a.y.bin, b.y.bin)) ? true : part1$m$fits(best, a, b);
}

function stairsOk(best, ul, dr, ur, dl, tiles) {
  return both(allWith(covered(ul, dr, ur, dl), tiles), both(crossAll(fitsDownRight(best), ul, dr), crossAll(fitsUpRight(best), dl, ur)));
}

function everyOk(best, tiles) {
  return allPairs(fitsTo(best), tiles);
}

function part1$m$certify(tiles, hint) {
  {
    const $sw = pickTwo(tiles, hint.i, hint.k);
    switch ($sw.tag) {
      case "None": { return part1$m$Refused("no two tiles at the hinted places"); }
      default: { let two = $sw.value; return part1$m$withPair(tiles, two, hint, apartBin(two.a.x.bin, two.b.x.bin), apartBin(two.a.y.bin, two.b.y.bin)); }
    }
  }
}

function part1$m$withPair(tiles, two, hint, dx, dy) {
  return whenTrue(known(two.a, two.b, dx, dy), (kn) => part1$m$bounded(tiles, two, hint, areaFrom(dx, dy)), part1$m$Refused("the hinted pair's differences are wrong"));
}

function part1$m$bounded(tiles, two, hint, best) {
  return hint.every ? whenTrue(everyOk(best, tiles), (ok) => part1$m$Certified(part1$m$MkAnswer(best)), part1$m$Refused("some pair of tiles makes a larger rectangle")) : whenTrue(stairsOk(best, hint.ul, hint.dr, hint.ur, hint.dl, tiles), (ok) => part1$m$Certified(part1$m$MkAnswer(best)), part1$m$Refused("a tile without a staircase tile beyond it, or a pair of staircase tiles making a larger rectangle"));
}

function part1$m$shown(answer) {
  return showInt(binInt(answer.n));
}

function spotsFrom($p0, $p1, $p2) {
  while (true) {
    let i = $p0;
    let ts = $p1;
    let acc = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let t = $v.head; let rest = $v.tail; $p0 = i + 1n; $p1 = rest; $p2 = Cons(MkSpot(i, binInt(t.x.bin), binInt(t.y.bin), t), acc); continue; }
    }
  }
}

function stairOrder(sx, sy) {
  return (a, b) => a.x === b.x ? sy * (a.y - b.y) : sx * (a.x - b.x);
}

function part1$m$below(v, low) {
  {
    const $sw = low;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let m = $sw.value; return v < m; }
    }
  }
}

function absInt(v) {
  return v < 0n ? 0n - v : v;
}

function areaInt(a, b) {
  return (absInt(a.x - b.x) + 1n) * (absInt(a.y - b.y) + 1n);
}

function bestWith($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let bs = $p1;
    let acc = $p2;
    let $v = bs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let b = $v.head; let rest = $v.tail; $p0 = a; $p1 = rest; $p2 = areaInt(a, b) > acc.area ? MkBest(areaInt(a, b), a.at, b.at) : acc; continue; }
    }
  }
}

function bestCross($p0, $p1, $p2) {
  while (true) {
    let as = $p0;
    let bs = $p1;
    let acc = $p2;
    let $v = as;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let a = $v.head; let rest = $v.tail; $p0 = rest; $p1 = bs; $p2 = bestWith(a, bs, acc); continue; }
    }
  }
}

function stairSpots(sx, sy, spots) {
  return sweepSpots(sy, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy((a, b) => stairOrder(sx, sy)(a, b), spots), None, Nil);
}

function sweepSpots($p0, $p1, $p2, $p3) {
  while (true) {
    let sy = $p0;
    let ss = $p1;
    let low = $p2;
    let acc = $p3;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let s = $v.head; let rest = $v.tail; if (part1$m$below(sy * s.y, low)) {
  $p0 = sy;
  $p1 = rest;
  $p2 = Some(sy * s.y);
  $p3 = Cons(s, acc);
  continue;
} else {
  $p0 = sy;
  $p1 = rest;
  $p2 = low;
  $p3 = acc;
  continue;
} }
    }
  }
}

function tileOf(s) {
  return s.tile;
}

function hintFor(tiles, every) {
  return hintFrom(spotsFrom(0n, tiles, Nil), every);
}

function hintFrom(spots, every) {
  return hintWith(stairSpots(1n, 1n, spots), stairSpots(0n - 1n, 0n - 1n, spots), stairSpots(0n - 1n, 1n, spots), stairSpots(1n, 0n - 1n, spots), every);
}

function hintWith(ul, dr, ur, dl, every) {
  return hintOf(bestCross(dl, ur, bestCross(ul, dr, MkBest(0n, 0n, 0n))), map(tileOf, ul), map(tileOf, dr), map(tileOf, ur), map(tileOf, dl), every);
}

function hintOf(b, ul, dr, ur, dl, every) {
  return b.i === b.j ? MkHint(Z, Z, ul, dr, ur, dl, every) : b.i < b.j ? MkHint(intToNat(b.i), intToNat(b.j - b.i - 1n), ul, dr, ur, dl, every) : MkHint(intToNat(b.j), intToNat(b.i - b.j - 1n), ul, dr, ur, dl, every);
}

function render(t) {
  return numText(t.x) + ("," + numText(t.y));
}

function guess(line) {
  return MkTile(numGuess(word(stringSplit(line, ","), 0n)), numGuess(word(stringSplit(line, ","), 1n)));
}

function part1$m$report(text, every) {
  return twoOrMore(text) ? part1$m$reportOn(readBack(render, guess, text), every) : "refused: fewer than two tiles";
}

function twoOrMore(text) {
  {
    const $sw = text;
    switch ($sw.tag) {
      case "Nil": { return false; }
      default: { let rest = $sw.tail; return not(isEmpty(rest)); }
    }
  }
}

function part1$m$reportOn(read, every) {
  {
    const $sw = read;
    switch ($sw.tag) {
      case "None": { return "refused: not a list of tiles (column,row in digits on each line)"; }
      default: { let doc = $sw.value; return part1$m$verdictText(part1$m$certify(doc.items, hintFor(doc.items, every))); }
    }
  }
}

function part1$m$verdictText(v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "part1.Certified": { let answer = $sw.answer; return part1$m$shown(answer); }
      default: { let why = $sw.why; return "refused: " + why; }
    }
  }
}

function tileOf2(a, b) {
  {
    const $sw = a;
    switch ($sw.tag) {
      case "Nil": { return MkTile(numOfDigits(D0, Nil), numOfDigits(D0, Nil)); }
      default: { let d = $sw.head; let more = $sw.tail; {
  const $sw = b;
  switch ($sw.tag) {
    case "Nil": { return MkTile(numOfDigits(D0, Nil), numOfDigits(D0, Nil)); }
    default: { let e = $sw.head; let rest = $sw.tail; return MkTile(numOfDigits(d, more), numOfDigits(e, rest)); }
  }
} }
    }
  }
}

function one(d) {
  return Cons(d, Nil);
}

const eleven = Cons(D1, Cons(D1, Nil));

const t7_1 = tileOf2(one(D7), one(D1));

const t11_1 = tileOf2(eleven, one(D1));

const t11_7 = tileOf2(eleven, one(D7));

const t9_7 = tileOf2(one(D9), one(D7));

const t9_5 = tileOf2(one(D9), one(D5));

const t2_5 = tileOf2(one(D2), one(D5));

const t2_3 = tileOf2(one(D2), one(D3));

const t7_3 = tileOf2(one(D7), one(D3));

const exampleTiles = Cons(t7_1, Cons(t11_1, Cons(t11_7, Cons(t9_7, Cons(t9_5, Cons(t2_5, Cons(t2_3, Cons(t7_3, Nil))))))));

const exampleLines = Cons("7,1", Cons("11,1", Cons("11,7", Cons("9,7", Cons("9,5", Cons("2,5", Cons("2,3", Cons("7,3", Nil))))))));

const exampleRead = MkRead(exampleTiles);

const area24 = Refl;

const area35 = Refl;

const area6 = Refl;

const area50 = Refl;

const fifty = binNum(Cons(D5, Cons(D0, Nil)));

const fortyNine = binNum(Cons(D4, Cons(D9, Nil)));

const exUl = Cons(t7_1, Cons(t2_3, Nil));

const exDr = Cons(t11_7, Nil);

const exUr = Cons(t11_1, Nil);

const exDl = Cons(t9_7, Cons(t2_5, Nil));

const exampleFits = $irr;

const exampleTight = $irr;

function part1$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day09/input";
  }
}))(argv);
  const every = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { let m = $sw.head; return String$whas$wEq.eq(m, "every"); }
    default: return false;
  }
} }
    default: return false;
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
}))(read)), every));
  return {};
}

function pointOf(t) {
  return MkPt(t.x.bin, t.y.bin);
}

function loopOf(tiles) {
  return map(pointOf, tiles);
}

function Rects(tiles) {
  return (n) => Rect(tiles, n);
}

function outsideOf(l, w) {
  return outsideBy(l, w, enclosedB(l, w.x, w.y));
}

function outsideBy(l, w, b) {
  if (b) {
    return None;
  } else {
}
  return Some(MkOutside(w));
}

function part2$m$pairOk(best, l) {
  return (h, p, q) => okWith(best, l, h, p, q);
}

function okWith(best, l, h, p, q) {
  {
    const $sw = h;
    switch ($sw.tag) {
      case "None": { return part1$m$fits(best, p, q); }
      default: { let o = $sw.value; return witnessIn(l, o, p, q); }
    }
  }
}

function witnessIn(l, o, p, q) {
  {
    const $sw = o;
    let w = $sw.w;
    return inBoxB(pointOf(p), pointOf(q), w.x, w.y);
  }
}

function part2$m$certify(tiles, l, plan) {
  {
    const $sw = pickTwo(tiles, plan.i, plan.k);
    switch ($sw.tag) {
      case "None": { return part2$m$Refused("no two tiles at the hinted places"); }
      default: { let two = $sw.value; return part2$m$withPair(tiles, l, plan, two, apartBin(two.a.x.bin, two.b.x.bin), apartBin(two.a.y.bin, two.b.y.bin)); }
    }
  }
}

function part2$m$withPair(tiles, l, plan, two, dx, dy) {
  return whenTrue(known(two.a, two.b, dx, dy), (kn) => part2$m$bounded(tiles, l, plan, two, areaFrom(dx, dy)), part2$m$Refused("the hinted pair's differences are wrong"));
}

function part2$m$bounded(tiles, l, plan, two, best) {
  return whenTrue(hintedPairs(part2$m$pairOk(best, l), tiles, plan.hints), (ok) => filledPair(tiles, l, plan, two, best), part2$m$Refused("a pair of tiles makes a larger rectangle with no hinted tile outside the loop in it"));
}

function filledPair(tiles, l, plan, two, best) {
  return whenTrue(fillsBox(l, pointOf(two.a), pointOf(two.b)), (fb) => part2$m$Certified(part2$m$MkAnswer(best)), part2$m$Refused("the hinted pair's rectangle is not shown to hold only red or green tiles"));
}

function part2$m$shown(answer) {
  return showInt(binInt(answer.n));
}

function classesOf(vs) {
  arraySort(Int$whas$wOrd, vs);
  const cs = arrayNew();
  const m = arrayLength(vs);
  arrayPush(cs, arrayGetOr(vs, 0n, 0n) - 1n);
  let $sh3_last = 0n - 2n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < m))) {
        break;
      } else {
}
      const v = arrayGetOr(vs, i, 0n);
      if (i === 0n || v !== $sh3_last) {
        if (i > 0n && v > $sh3_last + 1n) {
          arrayPush(cs, $sh3_last + 1n);
        } else {
}
        arrayPush(cs, v);
        $sh3_last = v;
      } else {
}
    }
  }
  arrayPush(cs, $sh3_last + 1n);
  return cs;
}

function classOf(cs, v) {
  let lo = 0n;
  let hi = arrayLength(cs) - 1n;
  while (true) {
    if (!((lo < hi))) {
      break;
    } else {
}
    const mid = ((($a, $b) => $b === 0n ? 0n : $a / $b))(lo + hi + 1n, 2n);
    if (arrayGetOr(cs, mid, 0n) <= v) {
      lo = mid;
    } else {
      hi = mid - 1n;
    }
  }
  return lo;
}

function solve(tiles, l) {
  const xs = arrayFromList(map((t) => binInt(t.x.bin), tiles));
  const ys = arrayFromList(map((t) => binInt(t.y.bin), tiles));
  const n = arrayLength(xs);
  const cx = classesOf(arrayFromList(map((t) => binInt(t.x.bin), tiles)));
  const cy = classesOf(arrayFromList(map((t) => binInt(t.y.bin), tiles)));
  const w = arrayLength(cx);
  const h = arrayLength(cy);
  const kx = arrayFill(n, 0n);
  const ky = arrayFill(n, 0n);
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
      arraySet(kx, i, classOf(cx, arrayGetOr(xs, i, 0n)));
      arraySet(ky, i, classOf(cy, arrayGetOr(ys, i, 0n)));
    }
  }
  const wall = arrayFill(w * h, false);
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
      const j = i + 1n < n ? i + 1n : 0n;
      const a1 = arrayGetOr(kx, i, 0n);
      const a2 = arrayGetOr(kx, j, 0n);
      const b1 = arrayGetOr(ky, i, 0n);
      const b2 = arrayGetOr(ky, j, 0n);
      const c1 = a1 < a2 ? a1 : a2;
      const c2 = a1 < a2 ? a2 : a1;
      const r1 = b1 < b2 ? b1 : b2;
      const r2 = b1 < b2 ? b2 : b1;
      {
        let r = r1;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            r = r + 1n;
          } else {
}
          $forfirst = false;
          if (!((r <= r2))) {
            break;
          } else {
}
          {
            let c = c1;
            let $forfirst = true;
            while (true) {
              if (!$forfirst) {
                c = c + 1n;
              } else {
}
              $forfirst = false;
              if (!((c <= c2))) {
                break;
              } else {
}
              arraySet(wall, r * w + c, true);
            }
          }
        }
      }
    }
  }
  const out = arrayFill(w * h, false);
  const stack = arrayNew();
  arraySet(out, 0n, true);
  arrayPush(stack, 0n);
  let more = true;
  while (true) {
    if (!more) {
      break;
    } else {
}
    {
      const $s = arrayPop(stack);
      if ($s.tag === "None") {
        more = false;
      } else {
        {
          const k = $s.value;
          const r = ((($a, $b) => $b === 0n ? 0n : $a / $b))(k, w);
          const c = k - r * w;
          {
            let $forcur = Cons(0n - 1n, Cons(1n, Cons(0n - w, Cons(w, Nil))));
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const d = $forcur.head;
              $forcur = $forcur.tail;
              {
                const ok = d === 0n - 1n ? c > 0n : d === 1n ? c + 1n < w : d === 0n - w ? r > 0n : r + 1n < h;
                if (ok && !arrayGetOr(out, k + d, true) && !arrayGetOr(wall, k + d, true)) {
                  arraySet(out, k + d, true);
                  arrayPush(stack, k + d);
                } else {
}
              }
            }
          }
        }
      }
    }
  }
  const pre = arrayFill((w + 1n) * (h + 1n), 0n);
  {
    let r = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        r = r + 1n;
      } else {
}
      $forfirst = false;
      if (!((r < h))) {
        break;
      } else {
}
      {
        let c = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            c = c + 1n;
          } else {
}
          $forfirst = false;
          if (!((c < w))) {
            break;
          } else {
}
          const here = arrayGetOr(out, r * w + c, false) ? 1n : 0n;
          arraySet(pre, (r + 1n) * (w + 1n) + c + 1n, arrayGetOr(pre, r * (w + 1n) + c + 1n, 0n) + arrayGetOr(pre, (r + 1n) * (w + 1n) + c, 0n) - arrayGetOr(pre, r * (w + 1n) + c, 0n) + here);
        }
      }
    }
  }
  let best = 0n;
  let ties = arrayNew();
  const pts = arrayFromList(l);
  let top = 0n;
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
      top = maxI(top, maxI(arrayGetOr(xs, i, 0n), arrayGetOr(ys, i, 0n)));
    }
  }
  const fuel = intToNat(4n * BigInt(showInt(top).length) + 1n);
  const pool = arrayNew();
  const cellWitness = arrayFill(w * h, 0n - 1n);
  let hints = Nil;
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
      let $sh25_row = Nil;
      let lr = 0n - 1n;
      let lc = 0n - 1n;
      let lk = 0n - 1n;
      {
        let j = n - 1n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            j = j - 1n;
          } else {
}
          $forfirst = false;
          if (!((j > i))) {
            break;
          } else {
}
          const a1 = arrayGetOr(kx, i, 0n);
          const a2 = arrayGetOr(kx, j, 0n);
          const b1 = arrayGetOr(ky, i, 0n);
          const b2 = arrayGetOr(ky, j, 0n);
          const c1 = minI(a1, a2);
          const c2 = maxI(a1, a2);
          const r1 = minI(b1, b2);
          const r2 = maxI(b1, b2);
          if (part2$m$count(pre, w, r1, r2, c1, c2) === 0n) {
            const $sh38_area = areaOf(xs, ys, i, j);
            if ($sh38_area > best) {
              best = $sh38_area;
              ties = arrayNew();
            } else {
}
            if ($sh38_area === best) {
              arrayPush(ties, i * n + j);
            } else {
}
            $sh25_row = Cons(None, $sh25_row);
          } else {
            if (!((r1 <= lr && lr <= r2 && c1 <= lc && lc <= c2))) {
              let lo = r1;
              let hi = r2;
              while (true) {
                if (!((lo < hi))) {
                  break;
                } else {
}
                const mid = ((($a, $b) => $b === 0n ? 0n : $a / $b))(lo + hi, 2n);
                if (part2$m$count(pre, w, r1, mid, c1, c2) > 0n) {
                  hi = mid;
                } else {
                  lo = mid + 1n;
                }
              }
              lr = lo;
              lo = c1;
              hi = c2;
              while (true) {
                if (!((lo < hi))) {
                  break;
                } else {
}
                const mid = ((($a, $b) => $b === 0n ? 0n : $a / $b))(lo + hi, 2n);
                if (part2$m$count(pre, w, lr, lr, c1, mid) > 0n) {
                  hi = mid;
                } else {
                  lo = mid + 1n;
                }
              }
              lc = lo;
              lk = arrayGetOr(cellWitness, lr * w + lc, 0n - 1n);
              if (lk < 0n) {
                lk = arrayLength(pool);
                arrayPush(pool, outsideOf(l, MkPt(binOfFuel(arrayGetOr(cx, lc, 0n), fuel), binOfFuel(arrayGetOr(cy, lr, 0n), fuel))));
                arraySet(cellWitness, lr * w + lc, lk);
              } else {
}
            } else {
}
            $sh25_row = Cons(arrayGetOr(pool, lk, None), $sh25_row);
          }
        }
      }
      hints = Cons($sh25_row, hints);
    }
  }
  let bi = 0n;
  let bj = 0n;
  let shown = false;
  const m = arrayLength(ties);
  {
    let t = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        t = t + 1n;
      } else {
}
      $forfirst = false;
      if (!((t < m && !shown))) {
        break;
      } else {
}
      const ij = arrayGetOr(ties, t, 0n);
      const i = ((($a, $b) => $b === 0n ? 0n : $a / $b))(ij, n);
      const j = ij - i * n;
      shown = fillsBox(l, arrayGetOr(pts, i, MkPt(BZ, BZ)), arrayGetOr(pts, j, MkPt(BZ, BZ)));
      if (t === 0n || shown) {
        bi = i;
        bj = j;
      } else {
}
    }
  }
  return MkPlan(intToNat(bi), intToNat(bj - bi - 1n), hints);
}

function minI(a, b) {
  return a < b ? a : b;
}

function maxI(a, b) {
  return a < b ? b : a;
}

function areaOf(xs, ys, i, j) {
  const dx = arrayGetOr(xs, i, 0n) - arrayGetOr(xs, j, 0n);
  const dy = arrayGetOr(ys, i, 0n) - arrayGetOr(ys, j, 0n);
  return ((dx < 0n ? 0n - dx : dx) + 1n) * ((dy < 0n ? 0n - dy : dy) + 1n);
}

function part2$m$count(pre, w, r1, r2, c1, c2) {
  return arrayGetOr(pre, (r2 + 1n) * (w + 1n) + c2 + 1n, 0n) - arrayGetOr(pre, r1 * (w + 1n) + c2 + 1n, 0n) - arrayGetOr(pre, (r2 + 1n) * (w + 1n) + c1, 0n) + arrayGetOr(pre, r1 * (w + 1n) + c1, 0n);
}

function part2$m$report(text) {
  if (!twoOrMore(text)) {
    return "refused: fewer than two tiles";
  } else {
}
  {
    const $sw = readBack(render, guess, text);
    switch ($sw.tag) {
      case "None": { return "refused: not a list of tiles (column,row in digits on each line)"; }
      default: { let doc = $sw.value; return part2$m$reportOn(doc.items, loopOf(doc.items)); }
    }
  }
}

function part2$m$reportOn(tiles, l) {
  if (!loopAll((a, b) => alignedB(a, b), l)) {
    return "refused: two tiles in a row of the list are not on one row or column";
  } else {
}
  return part2$m$verdictText(part2$m$certify(tiles, l, solve(tiles, l)));
}

function part2$m$verdictText(v) {
  {
    const $sw = v;
    switch ($sw.tag) {
      case "part2.Certified": { let answer = $sw.answer; return part2$m$shown(answer); }
      default: { let why = $sw.why; return "refused: " + why; }
    }
  }
}

function rowDrawn($p0, $p1, $p2, $p3) {
  while (true) {
    let test = $p0;
    let cs = $p1;
    let x = $p2;
    let y = $p3;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let c = $v.head; let rest = $v.tail; if (test(x, y) ? not(String$whas$wEq.eq(c, ".")) : String$whas$wEq.eq(c, ".")) {
  $p0 = test;
  $p1 = rest;
  $p2 = S(x);
  $p3 = y;
  continue;
} else {
  return false;
} }
    }
  }
}

function drawn($p0, $p1, $p2) {
  while (true) {
    let test = $p0;
    let rows = $p1;
    let y = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let r = $v.head; let rest = $v.tail; if (rowDrawn(test, charsOf(r), Z, y)) {
  $p0 = test;
  $p1 = rest;
  $p2 = S(y);
  continue;
} else {
  return false;
} }
    }
  }
}

const exampleLoop = Cons(MkPt(B1(B1(B1(BZ))), B1(BZ)), Cons(MkPt(B1(B1(B0(B1(BZ)))), B1(BZ)), Cons(MkPt(B1(B1(B0(B1(BZ)))), B1(B1(B1(BZ)))), Cons(MkPt(B1(B0(B0(B1(BZ)))), B1(B1(B1(BZ)))), Cons(MkPt(B1(B0(B0(B1(BZ)))), B1(B0(B1(BZ)))), Cons(MkPt(B0(B1(BZ)), B1(B0(B1(BZ)))), Cons(MkPt(B0(B1(BZ)), B1(B1(BZ))), Cons(MkPt(B1(B1(B1(BZ))), B1(B1(BZ))), Nil))))))));

const exampleLoopIs = Refl;

const greenDrawing = Cons("..............", Cons(".......#XXX#..", Cons(".......XXXXX..", Cons("..#XXXX#XXXX..", Cons("..XXXXXXXXXX..", Cons("..#XXXXXX#XX..", Cons(".........XXX..", Cons(".........#X#..", Cons("..............", Nil)))))))));

const greenPinned = $irr;

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day09/input";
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
