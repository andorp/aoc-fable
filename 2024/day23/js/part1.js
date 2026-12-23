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

const Done = { tag: "Done" };

const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$Run = () => ":.:..:.:..lib.list.Run";
const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun = (height, run) => ({ tag: ":.:..:.:..lib.list.MkRun", height, run });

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

const ByLetter = () => "ByLetter";
const MkByLetter = (atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ) => ({ tag: "MkByLetter", atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ });

const MadeOf = (f, xs, ys, c) => "MadeOf";

const Ascending = (lt, xs) => "Ascending";
const NothingAfter = { tag: "NothingAfter" };
const Smallest = (below, rest) => ({ tag: "Smallest", below, rest });

const Computer = "Computer";
const MkComputer = (first, second) => ({ tag: "MkComputer", first, second });

const Link = "Link";
const MkLink = (x, y) => ({ tag: "MkLink", x, y });

const Connected = (net, a, b) => "Connected";

const Trio = "Trio";
const MkTrio = (a, b, c) => ({ tag: "MkTrio", a, b, c });

const Party = (net, t) => "Party";

const Count = (net, want) => "Count";
const MkCount = (n) => ({ tag: "MkCount", n });

const Spelled = (net, x, y, z) => "Spelled";

const Exact = (net, link) => "Exact";

const Starts = (W, a, t) => "Starts";

const Goes = (W, a, b, t) => "Goes";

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

function letterAt(t, l) {
  {
    const $sw = l;
    switch ($sw.tag) {
      case "La": { return t.atA; }
      case "Lb": { return t.atB; }
      case "Lc": { return t.atC; }
      case "Ld": { return t.atD; }
      case "Le": { return t.atE; }
      case "Lf": { return t.atF; }
      case "Lg": { return t.atG; }
      case "Lh": { return t.atH; }
      case "Li": { return t.atI; }
      case "Lj": { return t.atJ; }
      case "Lk": { return t.atK; }
      case "Ll": { return t.atL; }
      case "Lm": { return t.atM; }
      case "Ln": { return t.atN; }
      case "Lo": { return t.atO; }
      case "Lp": { return t.atP; }
      case "Lq": { return t.atQ; }
      case "Lr": { return t.atR; }
      case "Ls": { return t.atS; }
      case "Lt": { return t.atT; }
      case "Lu": { return t.atU; }
      case "Lv": { return t.atV; }
      case "Lw": { return t.atW; }
      case "Lx": { return t.atX; }
      case "Ly": { return t.atY; }
      default: return t.atZ;
    }
  }
}

function letterTab(f) {
  return MkByLetter(f(La), f(Lb), f(Lc), f(Ld), f(Le), f(Lf), f(Lg), f(Lh), f(Li), f(Lj), f(Lk), f(Ll), f(Lm), f(Ln), f(Lo), f(Lp), f(Lq), f(Lr), f(Ls), f(Lt), f(Lu), f(Lv), f(Lw), f(Lx), f(Ly), f(Lz));
}

function letterPut(t, l, v) {
  {
    const $sw = t;
    let atA = $sw.atA;
    let atB = $sw.atB;
    let atC = $sw.atC;
    let atD = $sw.atD;
    let atE = $sw.atE;
    let atF = $sw.atF;
    let atG = $sw.atG;
    let atH = $sw.atH;
    let atI = $sw.atI;
    let atJ = $sw.atJ;
    let atK = $sw.atK;
    let atL = $sw.atL;
    let atM = $sw.atM;
    let atN = $sw.atN;
    let atO = $sw.atO;
    let atP = $sw.atP;
    let atQ = $sw.atQ;
    let atR = $sw.atR;
    let atS = $sw.atS;
    let atT = $sw.atT;
    let atU = $sw.atU;
    let atV = $sw.atV;
    let atW = $sw.atW;
    let atX = $sw.atX;
    let atY = $sw.atY;
    let atZ = $sw.atZ;
    {
      const $sw = l;
      switch ($sw.tag) {
        case "La": { return MkByLetter(v, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lb": { return MkByLetter(atA, v, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lc": { return MkByLetter(atA, atB, v, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Ld": { return MkByLetter(atA, atB, atC, v, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Le": { return MkByLetter(atA, atB, atC, atD, v, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lf": { return MkByLetter(atA, atB, atC, atD, atE, v, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lg": { return MkByLetter(atA, atB, atC, atD, atE, atF, v, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lh": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, v, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Li": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, v, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lj": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, v, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lk": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, v, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Ll": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, v, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lm": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, v, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Ln": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, v, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lo": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, v, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lp": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, v, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lq": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, v, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lr": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, v, atS, atT, atU, atV, atW, atX, atY, atZ); }
        case "Ls": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, v, atT, atU, atV, atW, atX, atY, atZ); }
        case "Lt": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, v, atU, atV, atW, atX, atY, atZ); }
        case "Lu": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, v, atV, atW, atX, atY, atZ); }
        case "Lv": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, v, atW, atX, atY, atZ); }
        case "Lw": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, v, atX, atY, atZ); }
        case "Lx": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, v, atY, atZ); }
        case "Ly": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, v, atZ); }
        default: return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, v);
      }
    }
  }
}

const letters = alphabet;

function letterLt(a, b) {
  return letterNum(a) < letterNum(b);
}

function placeOf(l) {
  {
    const $sw = l;
    switch ($sw.tag) {
      case "La": { return Z; }
      case "Lb": { return S(Z); }
      case "Lc": { return S(S(Z)); }
      case "Ld": { return S(S(S(Z))); }
      case "Le": { return S(S(S(S(Z)))); }
      case "Lf": { return S(S(S(S(S(Z))))); }
      case "Lg": { return S(S(S(S(S(S(Z)))))); }
      case "Lh": { return S(S(S(S(S(S(S(Z))))))); }
      case "Li": { return S(S(S(S(S(S(S(S(Z)))))))); }
      case "Lj": { return S(S(S(S(S(S(S(S(S(Z))))))))); }
      case "Lk": { return S(S(S(S(S(S(S(S(S(S(Z)))))))))); }
      case "Ll": { return S(S(S(S(S(S(S(S(S(S(S(Z))))))))))); }
      case "Lm": { return S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))); }
      case "Ln": { return S(S(S(S(S(S(S(S(S(S(S(S(S(Z))))))))))))); }
      case "Lo": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))); }
      case "Lp": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z))))))))))))))); }
      case "Lq": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))))); }
      case "Lr": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z))))))))))))))))); }
      case "Ls": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))))))); }
      case "Lt": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z))))))))))))))))))); }
      case "Lu": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))))))))); }
      case "Lv": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z))))))))))))))))))))); }
      case "Lw": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))))))))))); }
      case "Lx": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z))))))))))))))))))))))); }
      case "Ly": { return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))))))))))))); }
      default: return S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(S(Z)))))))))))))))))))))))));
    }
  }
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

const Network = List;

function named(c) {
  return letterText(c.first) + letterText(c.second);
}

function lineOf(l) {
  return named(l.x) + ("-" + named(l.y));
}

function sameName(a, b) {
  {
    const $sw = a;
    let l = $sw.first;
    let m = $sw.second;
    {
      const $sw = b;
      let p = $sw.first;
      let q = $sw.second;
      return letterEq(l, p) ? letterEq(m, q) : false;
    }
  }
}

function before(a, b) {
  {
    const $sw = a;
    let l = $sw.first;
    let m = $sw.second;
    {
      const $sw = b;
      let p = $sw.first;
      let q = $sw.second;
      return letterLt(l, p) ? true : letterEq(l, p) ? letterLt(m, q) : false;
    }
  }
}

function Parties(net) {
  return (t) => Party(net, t);
}

function startsWithT(c) {
  return letterEq(c.first, Lt);
}

function someT(t) {
  return startsWithT(t.a) ? true : startsWithT(t.b) ? true : startsWithT(t.c);
}

function three(x, y, z) {
  return Cons(x, Cons(y, Cons(z, Nil)));
}

function members(t) {
  return three(t.a, t.b, t.c);
}

const Wired = ByLetter;

const Wires = ByLetter;

function nameAt(t, c) {
  {
    const $sw = c;
    let l = $sw.first;
    let m = $sw.second;
    return letterAt(letterAt(t, l), m);
  }
}

function nameTab(f) {
  return letterTab((l) => letterTab((m) => f(MkComputer(l, m))));
}

function namePut(t, c, v) {
  {
    const $sw = c;
    let l = $sw.first;
    let m = $sw.second;
    return letterPut(t, l, letterPut(letterAt(t, l), m, v));
  }
}

function has(rowAt, cellAt, t, a, b) {
  return cellAt(rowAt(t, a), b);
}

function put(rowAt, rowPut, cellAt, cellPut, t, a, b) {
  return rowPut(t, a, cellPut(rowAt(t, a), b, true));
}

function addAll($p0, $p1, $p2) {
  while (true) {
    let add = $p0;
    let links = $p1;
    let t = $p2;
    let $v = links;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let l = $v.head; let more = $v.tail; let $v1 = l; switch ($v1.tag) {
  default: { let a = $v1.x; let b = $v1.y; $p0 = add; $p1 = more; $p2 = add(add(t, a, b), b, a); continue; }
} }
    }
  }
}

function wiring(rowAt, rowPut, cellAt, cellPut, net, t0) {
  return addAll((t, a, b) => put(rowAt, rowPut, cellAt, cellPut, t, a, b), net, t0);
}

const noWires = nameTab((a) => nameTab((b) => false));

const computers = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product((l, m) => MkComputer(l, m), letters, letters);

function linkedAfter(link, b) {
  return (c) => before(b, c) ? link(b, c) : false;
}

function after(link, b) {
  return filter(linkedAfter(link, b), computers);
}

function closes(want, link, a, b) {
  return (c) => link(a, c) ? want(MkTrio(a, b, c)) : false;
}

function withTwo(want, link, a, b, cs) {
  return natToInt(lengthNat(filter(closes(want, link, a, b), cs)));
}

function secondCount(want, link, afters, a) {
  return (b) => withTwo(want, link, a, b, afters(b));
}

function withOne(want, link, afters) {
  return (a) => sumOfAcc(secondCount(want, link, afters, a), afters(a), 0n);
}

function countAll(want, link, afters, ks) {
  return sumOfAcc(withOne(want, link, afters), ks, 0n);
}

function Wanted(net, want) {
  return Kept(Parties(net), want);
}

function StartsWith(W) {
  return (a) => (t) => Starts(W, a, t);
}

function GoesOn(W, a) {
  return (b) => (t) => Goes(W, a, b, t);
}

function In(cs) {
  return (c) => Elem(c, cs);
}

function Goes2(net, want, a) {
  return GoesOn(Wanted(net, want), a);
}

function part1$m$count(net, want) {
  return countTable(nameAt, namePut, nameAt, namePut, net, want, noWires);
}

function countTable(rowAt, rowPut, cellAt, cellPut, net, want, t0) {
  return countWired(rowAt, cellAt, want, wiring(rowAt, rowPut, cellAt, cellPut, net, t0));
}

function countWired(rowAt, cellAt, want, t) {
  return countLinked(want, (x, y) => has(rowAt, cellAt, t, x, y));
}

function countLinked(want, link) {
  return countListed(want, link, nameTab((b) => after(link, b)));
}

function countListed(want, link, lists) {
  return countBy(want, link, (b) => nameAt(lists, b));
}

function countBy(want, link, afters) {
  return countOver(want, link, afters, computers);
}

function countOver(want, link, afters, ks) {
  return MkCount(countAll(want, link, afters, ks));
}

function nameGuess(s, i) {
  return MkComputer(letterOf(s.slice(Number(i), Number(i + 1n))), letterOf(s.slice(Number(i + 1n), Number(i + 2n))));
}

function guess(line) {
  return MkLink(nameGuess(line, 0n), nameGuess(line, 3n));
}

function shown(c) {
  return showInt(c.n);
}

function report(text) {
  {
    const $sw = readBack(lineOf, guess, text);
    switch ($sw.tag) {
      case "None": { return "refused: a line isn't two names of two lower-case letters, like kh-tc"; }
      default: { let r = $sw.value; return shown(part1$m$count(r.items, someT)); }
    }
  }
}

function trioText(t) {
  return named(t.a) + ("," + (named(t.b) + ("," + named(t.c))));
}

const allTwelve = Cons(MkTrio(MkComputer(La, Lq), MkComputer(Lc, Lg), MkComputer(Ly, Ln)), Cons(MkTrio(MkComputer(La, Lq), MkComputer(Lv, Lc), MkComputer(Lw, Lq)), Cons(MkTrio(MkComputer(Lc, Lo), MkComputer(Ld, Le), MkComputer(Lk, La)), Cons(MkTrio(MkComputer(Lc, Lo), MkComputer(Ld, Le), MkComputer(Lt, La)), Cons(MkTrio(MkComputer(Lc, Lo), MkComputer(Lk, La), MkComputer(Lt, La)), Cons(MkTrio(MkComputer(Ld, Le), MkComputer(Lk, La), MkComputer(Lt, La)), Cons(MkTrio(MkComputer(Lk, Lh), MkComputer(Lq, Lp), MkComputer(Lu, Lb)), Cons(MkTrio(MkComputer(Lq, Lp), MkComputer(Lt, Ld), MkComputer(Lw, Lh)), Cons(MkTrio(MkComputer(Lt, Lb), MkComputer(Lv, Lc), MkComputer(Lw, Lq)), Cons(MkTrio(MkComputer(Lt, Lc), MkComputer(Lt, Ld), MkComputer(Lw, Lh)), Cons(MkTrio(MkComputer(Lt, Ld), MkComputer(Lw, Lh), MkComputer(Ly, Ln)), Cons(MkTrio(MkComputer(Lu, Lb), MkComputer(Lv, Lc), MkComputer(Lw, Lq)), Nil))))))))))));

const twelveText = Refl;

function upwards($p0) {
  while (true) {
    let ts = $p0;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let t = $v.head; let more = $v.tail; if (before(t.a, t.b) ? before(t.b, t.c) : false) {
  $p0 = more;
  continue;
} else {
  return false;
} }
    }
  }
}

const twelveUp = Refl;

const sevenText = Refl;

const notInside = Refl;

const firstLineText = Refl;

const threeLines = Cons(MkLink(MkComputer(Lw, Lh), MkComputer(Lt, Lc)), Cons(MkLink(MkComputer(Lt, Lc), MkComputer(Lt, Ld)), Cons(MkLink(MkComputer(Lw, Lh), MkComputer(Lt, Ld)), Nil)));

const twoLines = Cons(MkLink(MkComputer(Lw, Lh), MkComputer(Lt, Lc)), Cons(MkLink(MkComputer(Lw, Lh), MkComputer(Lt, Ld)), Nil));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day23/input";
  }
}))(args());
  const read = readText(path);
  if (isNone(read)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
main();
