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
const Counts = (n) => ({ tag: "Counts", n });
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

const Reach = (start, step, x) => "Reach";

const Before = (step, M, rank, x) => "Before";

const Path = (step, a, b) => "Path";

const Path1 = (step, a, b) => "Path1";

const Goes = (step, x) => "Goes";

const Read = (render, text) => "Read";
const MkRead = (items) => ({ tag: "MkRead", items });

const Doc = (write, text) => "Doc";
const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Bin = "Bin";
const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Cell = "Cell";
const Floor = { tag: "Floor" };
const Block = { tag: "Block" };
const Guard = (facing) => ({ tag: "Guard", facing });

const Lab = (text) => "Lab";
const MkLab = (read) => ({ tag: "MkLab", read });

const Stand = "Stand";
const At = (p, d) => ({ tag: "At", p, d });

const Move = (g, from, to) => "Move";

const Visited = (g, p) => "Visited";

const Leaves = (g) => "Leaves";

const Answer = (text) => "Answer";
const MkAnswer = (lab, n) => ({ tag: "MkAnswer", lab, n });

const SomeWay = (f) => "SomeWay";

const Walked = "Walked";
const Out = (steps, exit) => ({ tag: "Out", steps, exit });
const Loops = (steps) => ({ tag: "Loops", steps });

const Trapped = (text) => "Trapped";
const MkTrapped = (lab) => ({ tag: "MkTrapped", lab });

const Answer2 = (text) => "Answer2";
const MkAnswer2 = (lab, n) => ({ tag: "MkAnswer2", lab, n });

const part2$m$Run = "part2.Run";
const part2$m$MkRun = (stop, k, off) => ({ tag: "part2.MkRun", stop, k, off });

const RunNext = (g, J, p, d, stop, k, off) => "RunNext";
const MkNext = (q, nx, lab) => ({ tag: "MkNext", q, nx, lab });

const RanTo = (g, x, a, d, stop, off) => "RanTo";

const HitAt = (g, x, a, d) => "HitAt";

const Escape = (g, x, s) => "Escape";

const Route = (g, J, s) => "Route";
const REnd = { tag: "REnd" };
const RLeg = (p, d, stop, k, off, rest) => ({ tag: "RLeg", p, d, stop, k, off, rest });

const Went = (g, J, x, s) => "Went";
const Gone = { tag: "Gone" };
const Onto = (t, rt) => ({ tag: "Onto", t, rt });
const Lost = (why) => ({ tag: "Lost", why });

const Fate = (g, x) => "Fate";
const Free = { tag: "Free" };
const Caught = { tag: "Caught" };
const Unsure = (why) => ({ tag: "Unsure", why });

const Hint = "Hint";
const Exits = (n) => ({ tag: "Exits", n });
const Cycles = (j, m) => ({ tag: "Cycles", j, m });
const Skip = { tag: "Skip" };

const Plan = "Plan";
const MkPlan = (runs, hints, p0, d0, fuel) => ({ tag: "MkPlan", runs, hints, p0, d0, fuel });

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
  const $sh1_here = fsExists(path);
  if (!$sh1_here) {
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
  const $sh1_here = fsExists(path);
  if (!$sh1_here) {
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
  const $sh1_here = fsExists(path);
  if (!$sh1_here) {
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

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, b, c, d, e, f, g, h) {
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
  case "Nil": { $p0 = t; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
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

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$before(a, xs, j) {
  {
    const $sw = j;
    switch ($sw.tag) {
      case "Z": { return a; }
      default: { let i = $sw.pred; return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i); }
    }
  }
}

function window(a, b, d, us, ms, ds, j) {
  return $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring($n$d$n$d$d$n$d$n$d$dlib$daround$m$before(a, us, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(us, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(us, S(j)), $n$d$n$d$d$n$d$n$d$dlib$daround$m$before(b, ms, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ms, S(j)), $n$d$n$d$d$n$d$n$d$dlib$daround$m$before(d, ds, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ds, j), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ds, S(j)));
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

function rowOf(p) {
  {
    const $sw = p;
    return $sw.r;
  }
}

function colOf(p) {
  {
    const $sw = p;
    return $sw.c;
  }
}

function beyond(r, c, q) {
  return either(natLeq(S(r), rowOf(q)), natLeq(c, colOf(q)));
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
  case "Nil": { if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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
  case "Nil": { if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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

function Functional(step) {
  return "(y : A, t : A, z : A, step(y, t), step(y, z), P : (A) -> Prop, P(t)) -> P(z)";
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

function arrow(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return "^"; }
      case "Right": { return ">"; }
      case "Down": { return "v"; }
      default: return "<";
    }
  }
}

function mark(x) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "Floor": { return "."; }
      case "Block": { return "#"; }
      default: { let d = $sw.facing; return arrow(d); }
    }
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function part1$m$cellOf(s) {
  return String$whas$wEq.eq(s, "#") ? Block : String$whas$wEq.eq(s, "^") ? Guard(Up) : String$whas$wEq.eq(s, ">") ? Guard(Right) : String$whas$wEq.eq(s, "v") ? Guard(Down) : String$whas$wEq.eq(s, "<") ? Guard(Left) : Floor;
}

function guess(line) {
  return map(part1$m$cellOf, charsOf(line));
}

function isBlock(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; {
  const $sw = x;
  switch ($sw.tag) {
    case "Floor": { return false; }
    case "Block": { return true; }
    default: return false;
  }
} }
    }
  }
}

function isFree(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; {
  const $sw = x;
  switch ($sw.tag) {
    case "Floor": { return true; }
    case "Block": { return false; }
    default: return true;
  }
} }
    }
  }
}

function facesAt(o, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; {
  const $sw = x;
  switch ($sw.tag) {
    case "Floor": { return false; }
    case "Block": { return false; }
    default: { let e = $sw.facing; return $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(e, d); }
  }
} }
    }
  }
}

function isGuard(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let x = $sw.value; {
  const $sw = x;
  switch ($sw.tag) {
    case "Floor": { return false; }
    case "Block": { return false; }
    default: return true;
  }
} }
    }
  }
}

function guardsIn($p0, $p1) {
  while (true) {
    let row = $p0;
    let acc = $p1;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = succIf(isGuard(Some(x)), acc); continue; }
    }
  }
}

function guards($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let row = $v.head; let rest = $v.tail; $p0 = rest; $p1 = guardsIn(row, acc); continue; }
    }
  }
}

function oneGuard(rows) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(guards(rows, Z), S(Z));
}

function rowsOf(lab) {
  return lab.read.items;
}

function ahead(g, p, d) {
  return nbAt(g, nbP(p, d));
}

function startsAt(g, s) {
  {
    const $sw = s;
    let p = $sw.p;
    let d = $sw.d;
    return facesAt(atPos(g, p), d);
  }
}

function Starts(g) {
  return (s) => IsTrue(startsAt(g, s));
}

function Moves(g) {
  return (s, t) => Move(g, s, t);
}

function Patrol(g) {
  return (s) => Reach(Starts(g), Moves(g), s);
}

function Visits(g) {
  return (p) => Visited(g, p);
}

function outOf(g, s) {
  {
    const $sw = s;
    let p = $sw.p;
    let d = $sw.d;
    return isNone(ahead(g, p, d));
  }
}

function shown(answer) {
  return showInt(answer.n);
}

const Steps = Four;

const L = Labelled;

const noSteps = MkFour(None, None, None, None);

function stepsOf(o) {
  {
    const $sw = labelOf(o);
    switch ($sw.tag) {
      case "None": { return noSteps; }
      default: return $sw.value;
    }
  }
}

function stepAt(o, d) {
  return pick(d, stepsOf(o));
}

function kind(o) {
  return itemOf(o);
}

function part1$m$before(o, t) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let s = $sw.value; return binLt(s, t); }
    }
  }
}

function onward(x, d, a) {
  return isBlock(kind(a)) ? isSome(stepAt(x, turnRight(d))) : isFree(kind(a)) ? isSome(stepAt(a, d)) : true;
}

function turned(x, d, t, f) {
  return both(part1$m$before(stepAt(x, turnLeft(d)), t), isBlock(kind(pick(turnLeft(d), f))));
}

function stepped(x, d, t, f) {
  return both(isFree(kind(x)), part1$m$before(stepAt(pick(opp(d), f), d), t));
}

function reason(x, d, t, f) {
  return facesAt(kind(x), d) ? true : turned(x, d, t, f) ? true : stepped(x, d, t, f);
}

function wayBy(o, x, f, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return not(facesAt(kind(x), d)); }
      default: { let t = $sw.value; return both(onward(x, d, pick(d, f)), reason(x, d, t, f)); }
    }
  }
}

function wayOk(x, f, d) {
  return wayBy(stepAt(x, d), x, f, d);
}

function fitsBy(x, f) {
  return allDirs((d) => wayOk(x, f, d));
}

function part1$m$fits(y, ns) {
  {
    const $sw = sides(ns);
    let u = $sw.up;
    let r = $sw.right;
    let dn = $sw.down;
    let l = $sw.left;
    return fitsBy(Some(y), MkFour(u, r, dn, l));
  }
}

function anyFour(f) {
  {
    const $sw = f;
    let u = $sw.up;
    let r = $sw.right;
    let dn = $sw.down;
    let l = $sw.left;
    return isSome(u) ? true : isSome(r) ? true : isSome(dn) ? true : isSome(l);
  }
}

function counted(y, ns) {
  return anyFour(stepsOf(Some(y)));
}

function inside(x, f, d) {
  return isSome(stepAt(x, d)) ? isSome(kind(pick(d, f))) : true;
}

function stays(y, ns) {
  {
    const $sw = sides(ns);
    let u = $sw.up;
    let r = $sw.right;
    let dn = $sw.down;
    let l = $sw.left;
    return allDirs((d) => inside(Some(y), MkFour(u, r, dn, l), d));
  }
}

function exitIn(g, lg, s) {
  {
    const $sw = s;
    let p = $sw.p;
    let d = $sw.d;
    return isSome(stepAt(atPos(lg, p), d)) ? isNone(ahead(g, p, d)) : false;
  }
}

function exitOk(g, h, s) {
  return exitIn(g, labelGrid(g, h), s);
}

function here(g, h, p) {
  return atPos(labelGrid(g, h), p);
}

function round(g, h, p) {
  return sides(around(labelGrid(g, h), p));
}

function markedB(g, h, s) {
  {
    const $sw = s;
    let p = $sw.p;
    let d = $sw.d;
    return isSome(stepAt(here(g, h, p), d));
  }
}

function part1$m$marked(g, h) {
  return (s) => IsTrue(markedB(g, h, s));
}

function rankOf(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Z; }
      default: { let b = $sw.value; return toNat(b); }
    }
  }
}

function rank(g, h) {
  return (s) => ((($sw) => {
  let p = $sw.p;
  let d = $sw.d;
  return rankOf(stepAt(here(g, h, p), d));
}))(s);
}

function OK(g, h) {
  return IsTrue(allPass(part1$m$fits, labelGrid(g, h)));
}

function Why(g, h, s) {
  return Or(Starts(g)(s), Before(Moves(g), part1$m$marked(g, h), rank(g, h), s));
}

function part1$m$dirIx(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return 0n; }
      case "Right": { return 1n; }
      case "Down": { return 2n; }
      default: return 3n;
    }
  }
}

function part1$m$dr(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return -1n; }
      case "Right": { return 0n; }
      case "Down": { return 1n; }
      default: return 0n;
    }
  }
}

function part1$m$dc(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return 0n; }
      case "Right": { return 1n; }
      case "Down": { return 0n; }
      default: return -1n;
    }
  }
}

function part1$m$facingOf(x) {
  {
    const $sw = x;
    switch ($sw.tag) {
      case "Floor": { return None; }
      case "Block": { return None; }
      default: { let d = $sw.facing; return Some(d); }
    }
  }
}

function walk(rows) {
  const cells = arrayNew();
  const marks = arrayNew();
  let r = 0n;
  let c = 0n;
  let d = Up;
  let i = 0n;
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
        const a = arrayFromList(row);
        const w = arrayLength(a);
        arrayPush(cells, a);
        arrayPush(marks, arrayFill(4n * w, None));
        {
          let j = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              j = j + 1n;
            } else {
}
            $forfirst = false;
            if (!((j < w))) {
              break;
            } else {
}
            {
              const $s = part1$m$facingOf(arrayGetOr(a, j, Floor));
              if ($s.tag === "None") {
} else {
                {
                  const f = $s.value;
                  r = i;
                  c = j;
                  d = f;
                }
              }
            }
          }
        }
        i = i + 1n;
      }
    }
  }
  const n = i;
  let t = BZ;
  let going = true;
  let looped = false;
  while (true) {
    if (!going) {
      break;
    } else {
}
    const ms = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return arrayNew(); }
    default: return $sw.value;
  }
}))(arrayGet(marks, r));
    const k = 4n * c + part1$m$dirIx(d);
    if (isSome(arrayGetOr(ms, k, None))) {
      looped = true;
      going = false;
    } else {
      arraySet(ms, k, Some(t));
      t = inc(t);
      const nr = r + part1$m$dr(d);
      const nc = c + part1$m$dc(d);
      const front = nr < 0n || nr >= n || nc < 0n ? None : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let a = $sw.value; return arrayGet(a, nc); }
  }
}))(arrayGet(cells, nr));
      {
        const $s = front;
        if ($s.tag === "None") {
          going = false;
        } else {
          {
            const x = $s.value;
            if (isBlock(Some(x))) {
              d = turnRight(d);
            } else {
              r = nr;
              c = nc;
            }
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
      const ms = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return arrayNew(); }
    default: return $sw.value;
  }
}))(arrayGet(marks, q));
      const w = ((($a, $b) => $b === 0n ? 0n : $a / $b))(arrayLength(ms), 4n);
      let line = Nil;
      {
        let j = w - 1n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            j = j - 1n;
          } else {
}
          $forfirst = false;
          if (!((j >= 0n))) {
            break;
          } else {
}
          line = Cons(MkFour(arrayGetOr(ms, 4n * j, None), arrayGetOr(ms, 4n * j + 1n, None), arrayGetOr(ms, 4n * j + 2n, None), arrayGetOr(ms, 4n * j + 3n, None)), line);
        }
      }
      out = Cons(line, out);
    }
  }
  if (looped) {
    return Loops(out);
  } else {
}
  return Out(out, At(MkPos(intToNat(r), intToNat(c)), d));
}

function part1$m$certify(text, lab, h, exit) {
  return certifyOn(text, lab, h, exit, labelGrid(rowsOf(lab), h));
}

function certifyOn(text, lab, h, exit, lg) {
  return whenTrue(allPass(part1$m$fits, lg), (ok) => whenTrue(exitIn(rowsOf(lab), lg, exit), (x) => Some(MkAnswer(lab, countPasses(counted, lg))), None), None);
}

function never(text, lab, h) {
  return neverOn(text, lab, h, labelGrid(rowsOf(lab), h));
}

function neverOn(text, lab, h, lg) {
  return whenTrue(allPass(part1$m$fits, lg), (ok) => whenTrue(allPass(stays, lg), (stay) => Some(MkTrapped(lab)), None), None);
}

function loopOn(text, lab, h) {
  {
    const $sw = never(text, lab, h);
    switch ($sw.tag) {
      case "None": { return "refused: the walk found doesn't fit the rules"; }
      default: return "refused: the guard walks in a loop and never leaves";
    }
  }
}

function labOf(text, read) {
  return whenTrue(oneGuard(read.items), (one) => Some(MkLab(read)), None);
}

function report(text) {
  const read = readBack(render, guess, text);
  {
    const $sw = read;
    switch ($sw.tag) {
      case "None": { return "refused: not a map of ., # and one of ^ > v <"; }
      default: { let rd = $sw.value; {
  const $sw = labOf(text, rd);
  switch ($sw.tag) {
    case "None": { return "refused: not exactly one guard"; }
    default: { let lab = $sw.value; {
  const $sw = walk(rowsOf(lab));
  switch ($sw.tag) {
    case "Loops": { let h = $sw.steps; return loopOn(text, lab, h); }
    default: { let h = $sw.steps; let exit = $sw.exit; return reportOn(text, lab, h, exit); }
  }
} }
  }
} }
    }
  }
}

function reportOn(text, lab, h, exit) {
  {
    const $sw = part1$m$certify(text, lab, h, exit);
    switch ($sw.tag) {
      case "None": { return "refused: the walk found doesn't fit the rules"; }
      default: { let answer = $sw.value; return shown(answer); }
    }
  }
}

const exampleLines = Cons("....#.....", Cons(".........#", Cons("..........", Cons("..#.......", Cons(".......#..", Cons("..........", Cons(".#..^.....", Cons("........#.", Cons("#.........", Cons("......#...", Nil))))))))));

const drawing = Cons("....#.....", Cons("....XXXXX#", Cons("....X...X.", Cons("..#.X...X.", Cons("..XXXXX#X.", Cons("..X.X.X.X.", Cons(".#XXXXXXX.", Cons(".XXXXXXX#.", Cons("#XXXXXXX..", Cons("......#X..", Nil))))))))));

const exampleRows = Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Cons(Guard(Up), Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Nil)))))))))), Cons(Cons(Block, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))))))))), Nil))))))))));

const exampleRead = $irr;

const exampleOne = $irr;

function unmark(l) {
  return joinWith("", map((x) => String$whas$wEq.eq(x, "X") ? "." : String$whas$wEq.eq(x, "^") ? "." : x, charsOf(l)));
}

function sameText($p0, $p1) {
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let more = $v1.tail; if (String$whas$wEq.eq(x, y)) {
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

const drawingIsExample = $irr;

const exampleSteps = Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B1(B0(B1(BZ)))), Some(B0(B1(B1(BZ)))), None, None), Cons(MkFour(None, Some(B1(B1(B1(BZ)))), None, None), Cons(MkFour(None, Some(B0(B0(B0(B1(BZ))))), None, None), Cons(MkFour(None, Some(B1(B0(B0(B1(BZ))))), None, None), Cons(MkFour(None, Some(B0(B1(B0(B1(BZ))))), Some(B1(B1(B0(B1(BZ))))), None), Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B0(B0(B1(BZ)))), None, None, None), Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(None, None, Some(B0(B0(B1(B1(BZ))))), None), Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B1(B1(BZ))), None, None, None), Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(None, None, Some(B1(B0(B1(B1(BZ))))), None), Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B0(B1(B0(B1(B1(BZ)))))), Some(B1(B1(B0(B1(B1(BZ)))))), None, None), Cons(MkFour(None, Some(B0(B0(B1(B1(B1(BZ)))))), None, None), Cons(MkFour(Some(B0(B1(BZ))), Some(B1(B0(B1(B1(B1(BZ)))))), None, None), Cons(MkFour(None, Some(B0(B1(B1(B1(B1(BZ)))))), None, None), Cons(MkFour(None, Some(B1(B1(B1(B1(B1(BZ)))))), Some(B0(B0(B0(B0(B0(B1(BZ))))))), None), Cons(noSteps, Cons(MkFour(None, None, Some(B0(B1(B1(B1(BZ))))), None), Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B1(B0(B0(B1(B1(BZ)))))), None, None, None), Cons(noSteps, Cons(MkFour(Some(B1(BZ)), None, None, None), Cons(noSteps, Cons(MkFour(None, None, Some(B1(B0(B0(B0(B0(B1(BZ))))))), None), Cons(noSteps, Cons(MkFour(None, None, Some(B1(B1(B1(B1(BZ))))), None), Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B0(B0(B0(B1(B1(BZ)))))), None, None, Some(B1(B1(B1(B0(B1(BZ))))))), Cons(MkFour(None, None, None, Some(B0(B1(B1(B0(B1(BZ))))))), Cons(MkFour(Some(BZ), None, None, Some(B1(B0(B1(B0(B1(BZ))))))), Cons(MkFour(None, None, None, Some(B0(B0(B1(B0(B1(BZ))))))), Cons(MkFour(None, None, Some(B0(B1(B0(B0(B0(B1(BZ))))))), Some(B1(B1(B0(B0(B1(BZ))))))), Cons(MkFour(None, None, None, Some(B0(B1(B0(B0(B1(BZ))))))), Cons(MkFour(None, None, Some(B0(B0(B0(B0(B1(BZ)))))), Some(B1(B0(B0(B0(B1(BZ))))))), Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(MkFour(Some(B0(B0(B1(B1(B0(B1(BZ))))))), Some(B1(B0(B1(B1(B0(B1(BZ))))))), None, None), Cons(MkFour(None, Some(B0(B1(B1(B1(B0(B1(BZ))))))), None, None), Cons(MkFour(None, Some(B1(B1(B1(B1(B0(B1(BZ))))))), None, None), Cons(MkFour(None, Some(B0(B0(B0(B0(B1(B1(BZ))))))), None, None), Cons(MkFour(None, Some(B1(B0(B0(B0(B1(B1(BZ))))))), None, None), Cons(MkFour(None, Some(B0(B1(B0(B0(B1(B1(BZ))))))), Some(B1(B1(B0(B0(B0(B1(BZ))))))), None), Cons(MkFour(None, Some(B1(B1(B0(B0(B1(B1(BZ))))))), Some(B0(B0(B1(B0(B1(B1(BZ))))))), None), Cons(noSteps, Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(MkFour(Some(B1(B1(B0(B1(B0(B1(BZ))))))), None, None, Some(B0(B1(B0(B1(B0(B1(BZ)))))))), Cons(MkFour(None, None, None, Some(B1(B0(B0(B1(B0(B1(BZ)))))))), Cons(MkFour(None, None, None, Some(B0(B0(B0(B1(B0(B1(BZ)))))))), Cons(MkFour(None, None, None, Some(B1(B1(B1(B0(B0(B1(BZ)))))))), Cons(MkFour(None, None, None, Some(B0(B1(B1(B0(B0(B1(BZ)))))))), Cons(MkFour(None, None, Some(B0(B0(B1(B0(B0(B1(BZ))))))), Some(B1(B0(B1(B0(B0(B1(BZ)))))))), Cons(MkFour(None, None, Some(B1(B0(B1(B0(B1(B1(BZ))))))), None), Cons(noSteps, Cons(noSteps, Nil)))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(None, None, Some(B0(B1(B1(B0(B1(B1(BZ))))))), None), Cons(noSteps, Cons(noSteps, Nil)))))))))), Nil))))))))));

const exampleExit = At(MkPos(intToNat(9n), intToNat(7n)), Down);

const exampleFits = $irr;

const exampleOut = $irr;

function sameBools($p0, $p1) {
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let more = $v1.tail; if (x ? y : !y) {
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

function sameGrid($p0, $p1) {
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let more = $v1.tail; if (sameBools(x, y)) {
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

function drawn(l) {
  return map((x) => String$whas$wEq.eq(x, "X"), charsOf(l));
}

function markRow(row) {
  return map(anyFour, row);
}

const drawingIsMarked = $irr;

function tallyRow(row) {
  {
    const $sw = row;
    switch ($sw.tag) {
      case "Nil": { return Z; }
      default: { let x = $sw.head; let rest = $sw.tail; return succIf(x, tallyRow(rest)); }
    }
  }
}

function tallyGrid($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $ap = tallyRow(row); while (true) {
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
} $p0 = rest; continue; }
    }
  }
}

const fortyOne = Refl;

const cornerLines = Cons(".#.", Cons(".^#", Cons("...", Nil)));

const cornerRows = Cons(Cons(Floor, Cons(Block, Cons(Floor, Nil))), Cons(Cons(Floor, Cons(Guard(Up), Cons(Block, Nil))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Nil))), Nil)));

const corner = MkLab(MkRead(cornerRows));

const mid = MkPos(S(Z), S(Z));

const low = MkPos(S(S(Z)), S(Z));

const cornerSteps = Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Nil))), Cons(Cons(noSteps, Cons(MkFour(Some(BZ), Some(B1(BZ)), Some(B0(B1(BZ))), None), Cons(noSteps, Nil))), Cons(Cons(noSteps, Cons(MkFour(None, None, Some(B1(B1(BZ))), None), Cons(noSteps, Nil))), Nil)));

const cornerTwo = Refl;

const refusal = "refused: the walk found doesn't fit the rules";

const cornerMissing = Refl;

const cornerMadeUp = Refl;

const cornerNoExit = Refl;

const ringLines = Cons(".#..", Cons(".^.#", Cons("#...", Cons("..#.", Nil))));

const ringRows = Cons(Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Nil)))), Cons(Cons(Floor, Cons(Guard(Up), Cons(Floor, Cons(Block, Nil)))), Cons(Cons(Block, Cons(Floor, Cons(Floor, Cons(Floor, Nil)))), Cons(Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Nil)))), Nil))));

const part1$m$ring = MkLab(MkRead(ringRows));

const ringSteps = Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Nil)))), Cons(Cons(noSteps, Cons(MkFour(Some(BZ), Some(B1(BZ)), None, None), Cons(MkFour(None, Some(B0(B1(BZ))), Some(B1(B1(BZ))), None), Cons(noSteps, Nil)))), Cons(Cons(noSteps, Cons(MkFour(Some(B1(B1(B1(BZ)))), None, None, Some(B0(B1(B1(BZ))))), Cons(MkFour(None, None, Some(B0(B0(B1(BZ)))), Some(B1(B0(B1(BZ))))), Cons(noSteps, Nil)))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Nil)))), Nil))));

const ringLoops = Refl;

const noGuard = $irr;

const twoGuards = $irr;

function part1$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day06/input";
  }
}))(args());
  const txt = readText(path);
  if (isNone(txt)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}

function put(g, x) {
  return setAt(g, x, Block);
}

function isFloor(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let c = $sw.value; {
  const $sw = c;
  switch ($sw.tag) {
    case "Floor": { return true; }
    case "Block": { return false; }
    default: return false;
  }
} }
    }
  }
}

function Stuck(g) {
  return (x) => And(IsTrue(isFloor(atPos(g, x))), "(Leaves(put(g, x))) -> Absurd");
}

function shown2(answer) {
  return showInt(answer.n);
}

function here1(g, h, p) {
  return atPos(labelGrid(g, h), p);
}

function unmarked(o) {
  return allDirs((d) => isNone(stepAt(o, d)));
}

function Both(g, x) {
  return (s) => And(Patrol(g)(s), Patrol(put(g, x))(s));
}

const Runs = Four;

const L2 = Labelled;

function labRun(lab, d) {
  {
    const $sw = lab;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let f = $sw.value; return Some(pick(d, f)); }
    }
  }
}

function runIn(o, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let y = $sw.value; {
  const $sw = y;
  let c = $sw.item;
  let lab = $sw.label;
  return isFree(Some(c)) ? labRun(lab, d) : None;
} }
    }
  }
}

function sameRun(o, stop, k, off) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return false; }
      default: { let u = $sw.value; {
  const $sw = u;
  let s2 = $sw.stop;
  let k2 = $sw.k;
  let o2 = $sw.off;
  return posEq(s2, stop) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(k2, k) ? eqB(o2, off) : false : false;
} }
    }
  }
}

function runOk(o, n, d) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let u = $sw.value; {
  const $sw = u;
  let stop = $sw.stop;
  let k = $sw.k;
  let off = $sw.off;
  {
    const $sw = k;
    switch ($sw.tag) {
      case "Z": { return off ? isNone(itemOf(n)) : isBlock(itemOf(n)); }
      default: { let k1 = $sw.pred; return sameRun(runIn(n, d), stop, k1, off); }
    }
  }
} }
    }
  }
}

function jfitsBy(y, f) {
  return allDirs((d) => runOk(runIn(Some(y), d), pick(d, f), d));
}

function jfits(y, ns) {
  {
    const $sw = sides(ns);
    let u = $sw.up;
    let r = $sw.right;
    let dn = $sw.down;
    let l = $sw.left;
    return jfitsBy(y, MkFour(u, r, dn, l));
  }
}

function stopHere(r, c, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return true; }
      default: { let u = $sw.value; {
  const $sw = u;
  let stop = $sw.stop;
  let k = $sw.k;
  {
    const $sw = k;
    switch ($sw.tag) {
      case "Z": { return posEq(stop, MkPos(r, c)); }
      default: return true;
    }
  }
} }
    }
  }
}

function stopOk(r, c, y) {
  return allDirs((d) => stopHere(r, c, runIn(Some(y), d)));
}

function here2(g, J, p) {
  return atPos(labelGrid(g, J), p);
}

function round2(g, J, p) {
  return sides(around(labelGrid(g, J), p));
}

function RunsOk(g, J) {
  return IsTrue(allPass(jfits, labelGrid(g, J)));
}

function StopsOk(g, J) {
  return IsTrue(gridIx(stopOk, labelGrid(g, J)));
}

function hitBy(b, kx, k) {
  return b ? natLt(kx, k) : false;
}

function stopOfRun(o, dflt) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return dflt; }
      default: { let u = $sw.value; {
  const $sw = u;
  return $sw.stop;
} }
    }
  }
}

function kOfRun(o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Z; }
      default: { let u = $sw.value; {
  const $sw = u;
  return $sw.k;
} }
    }
  }
}

function routeFrom(lj, n, s) {
  {
    const $sw = n;
    switch ($sw.tag) {
      case "Z": { return REnd; }
      default: { let m = $sw.pred; {
  const $sw = s;
  let p = $sw.p;
  let d = $sw.d;
  return routeAt(lj, m, p, d, runIn(atPos(lj, p), d));
} }
    }
  }
}

function routeAt(lj, m, p, d, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return REnd; }
      default: { let u = $sw.value; {
  const $sw = u;
  let stop = $sw.stop;
  let k = $sw.k;
  let off = $sw.off;
  return RLeg(p, d, stop, k, off, off ? REnd : routeFrom(lj, m, At(stop, turnRight(d))));
} }
    }
  }
}

function legEnd(p, d, stop, off, rest) {
  if (off) {
    return Gone;
  } else {
}
  return Onto(At(stop, turnRight(d)), rest);
}

function legHit(x, p, d, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Lost("refused: an obstruction on her way with no place in front of it"); }
      default: { let a = $sw.value; return Onto(At(a, turnRight(d)), REnd); }
    }
  }
}

function legRun(x, p, d, stop, k, off, rest, sx, kx, ox) {
  {
    const $sw = decideBool(hitBy(posEq(sx, stop), kx, k));
    switch ($sw.tag) {
      case "Passes": { return legHit(x, p, d, nbP(x, opp(d))); }
      default: return legEnd(p, d, stop, off, rest);
    }
  }
}

function legXBy(x, yx, p, d, stop, k, off, rest, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Lost("refused: no run at the new obstruction"); }
      default: { let u = $sw.value; {
  const $sw = u;
  let sx = $sw.stop;
  let kx = $sw.k;
  let ox = $sw.off;
  return legRun(x, p, d, stop, k, off, rest, sx, kx, ox);
} }
    }
  }
}

function legX(x, yx, p, d, stop, k, off, rest) {
  return legXBy(x, yx, p, d, stop, k, off, rest, runIn(Some(yx), d));
}

function legLook(lj, x, yx, p, d, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Lost("refused: no run where she stands"); }
      default: { let u = $sw.value; {
  const $sw = u;
  let stop = $sw.stop;
  let k = $sw.k;
  let off = $sw.off;
  return legX(x, yx, p, d, stop, k, off, REnd);
} }
    }
  }
}

function legAt(lj, x, yx, s, rt) {
  {
    const $sw = rt;
    switch ($sw.tag) {
      case "REnd": { {
  const $sw = s;
  let p = $sw.p;
  let d = $sw.d;
  return legLook(lj, x, yx, p, d, runIn(atPos(lj, p), d));
} }
      default: { let p = $sw.p; let d = $sw.d; let stop = $sw.stop; let k = $sw.k; let off = $sw.off; let rest = $sw.rest; return legX(x, yx, p, d, stop, k, off, rest); }
    }
  }
}

function guardIs(p0, d0, r, c, y) {
  {
    const $sw = y;
    switch ($sw.tag) {
      case "Floor": { return true; }
      case "Block": { return true; }
      default: { let e = $sw.facing; return posEq(MkPos(r, c), p0) ? $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(e, d0) : false; }
    }
  }
}

function guardsAt(p0, d0) {
  return (r, c, y) => guardIs(p0, d0, r, c, y);
}

function OnlyStart(g, p0, d0) {
  return IsTrue(gridIx(guardsAt(p0, d0), g));
}

function sameStand(a, b) {
  {
    const $sw = a;
    let p = $sw.p;
    let d = $sw.d;
    {
      const $sw = b;
      let q = $sw.p;
      let e = $sw.d;
      return posEq(p, q) ? $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$Dir$whas$wEq.eq(d, e) : false;
    }
  }
}

function escapes($p0, $p1, $p2, $p3, $p4, $p5) {
  while (true) {
    let lj = $p0;
    let x = $p1;
    let yx = $p2;
    let n = $p3;
    let s = $p4;
    let rt = $p5;
    let $v = legAt(lj, x, yx, s, rt);
    switch ($v.tag) {
      case "Gone": { return Free; }
      case "Onto": { let t = $v.t; let rt2 = $v.rt; let $v1 = n; switch ($v1.tag) {
  case "Z": { return Unsure("refused: she doesn't leave after the legs the hint says"); }
  default: { let m = $v1.pred; $p0 = lj; $p1 = x; $p2 = yx; $p3 = m; $p4 = t; $p5 = rt2; continue; }
} }
      default: return Unsure($v.why);
    }
  }
}

function toLoop($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let lj = $p0;
    let x = $p1;
    let yx = $p2;
    let j = $p3;
    let m = $p4;
    let s = $p5;
    let rt = $p6;
    let $v = j;
    switch ($v.tag) {
      case "Z": { return cycleStart(lj, x, yx, m, s, rt); }
      default: { let i = $v.pred; let $v1 = legAt(lj, x, yx, s, rt); switch ($v1.tag) {
  case "Gone": { return Free; }
  case "Onto": { let t = $v1.t; let rt2 = $v1.rt; $p0 = lj; $p1 = x; $p2 = yx; $p3 = i; $p4 = m; $p5 = t; $p6 = rt2; continue; }
  default: return Unsure($v1.why);
} }
    }
  }
}

function cycleStart(lj, x, yx, m, e, rt) {
  {
    const $sw = m;
    switch ($sw.tag) {
      case "Z": { return Unsure("refused: a hint of a loop with no legs"); }
      default: { let m1 = $sw.pred; {
  const $sw = legAt(lj, x, yx, e, rt);
  switch ($sw.tag) {
    case "Gone": { return Free; }
    case "Onto": { let t = $sw.t; let rt2 = $sw.rt; return cycleOn(lj, x, yx, m1, e, t, rt2); }
    default: { let why = $sw.why; return Unsure(why); }
  }
} }
    }
  }
}

function cycleOn($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let lj = $p0;
    let x = $p1;
    let yx = $p2;
    let m = $p3;
    let e = $p4;
    let w = $p5;
    let rt = $p6;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = decideBool(sameStand(w, e)); switch ($v1.tag) {
  case "Passes": { return Caught; }
  default: return Unsure("refused: she doesn't come back where the hint says");
} }
      default: { let m1 = $v.pred; let $v1 = legAt(lj, x, yx, w, rt); switch ($v1.tag) {
  case "Gone": { return Free; }
  case "Onto": { let t = $v1.t; let rt2 = $v1.rt; $p0 = lj; $p1 = x; $p2 = yx; $p3 = m1; $p4 = e; $p5 = t; $p6 = rt2; continue; }
  default: return Unsure($v1.why);
} }
    }
  }
}

function verdictOf(f) {
  {
    const $sw = f;
    switch ($sw.tag) {
      case "Free": { return Lacks; }
      case "Caught": { return Holds; }
      default: { let why = $sw.why; return Open(why); }
    }
  }
}

function onPath(lj, p0, d0, route, ho, x, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Open("refused: no runs at the new obstruction"); }
      default: { let yx = $sw.value; {
  const $sw = ho;
  switch ($sw.tag) {
    case "None": { return Open("refused: no hint for a place of her walk"); }
    default: { let hint = $sw.value; {
  const $sw = hint;
  switch ($sw.tag) {
    case "Exits": { let n = $sw.n; return verdictOf(escapes(lj, x, yx, n, At(p0, d0), route)); }
    case "Cycles": { let j = $sw.j; let m = $sw.m; return verdictOf(toLoop(lj, x, yx, j, m, At(p0, d0), route)); }
    default: return Open("refused: the hint skips a place of her walk");
  }
} }
  }
} }
    }
  }
}

function onFloor(lg1, lj, p0, d0, route, ho, x) {
  {
    const $sw = decideBool(unmarked(atPos(lg1, x)));
    switch ($sw.tag) {
      case "Passes": { return Lacks; }
      default: return onPath(lj, p0, d0, route, ho, x, atPos(lj, x));
    }
  }
}

function decideAt(g, lg1, lj, p0, d0, route, ho, x, o) {
  {
    const $sw = o;
    switch ($sw.tag) {
      case "None": { return Lacks; }
      default: { let c = $sw.value; {
  const $sw = c;
  switch ($sw.tag) {
    case "Floor": { return onFloor(lg1, lj, p0, d0, route, ho, x); }
    case "Block": { return Lacks; }
    default: return Lacks;
  }
} }
    }
  }
}

function anyPos(p) {
  return true;
}

function countAll(text, lab, lg1, lj, p0, d0, route, hints) {
  {
    const $sw = countVerdicts((ho, x) => decideAt(rowsOf(lab), lg1, lj, p0, d0, route, ho, x, atPos(rowsOf(lab), x)), scanGrid(anyPos, Z, rowsOf(lab)), hints);
    switch ($sw.tag) {
      case "Counts": { let n = $sw.n; return shown2(MkAnswer2(lab, n)); }
      default: return $sw.why;
    }
  }
}

function part2$m$dirIx(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return 0n; }
      case "Right": { return 1n; }
      case "Down": { return 2n; }
      default: return 3n;
    }
  }
}

function part2$m$dr(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return -1n; }
      case "Right": { return 0n; }
      case "Down": { return 1n; }
      default: return 0n;
    }
  }
}

function part2$m$dc(d) {
  {
    const $sw = d;
    switch ($sw.tag) {
      case "Up": { return 0n; }
      case "Right": { return 1n; }
      case "Down": { return 0n; }
      default: return -1n;
    }
  }
}

function runAt(nats, sid, sk, soff, w, key) {
  const id = arrayGetOr(sid, key, 0n);
  return part2$m$MkRun(MkPos(arrayGetOr(nats, ((($a, $b) => $b === 0n ? 0n : $a / $b))(id, w), Z), arrayGetOr(nats, ((($a, $b) => $b === 0n ? 0n : $a % $b))(id, w), Z)), arrayGetOr(nats, arrayGetOr(sk, key, 0n), Z), arrayGetOr(soff, key, false));
}

function cellAt(cells, h, r, c) {
  if (r < 0n || r >= h || c < 0n) {
    return None;
  } else {
}
  {
    const $sw = arrayGet(cells, r);
    switch ($sw.tag) {
      case "None": { return None; }
      default: { let a = $sw.value; return arrayGet(a, c); }
    }
  }
}

function part2$m$marked(st) {
  {
    const $sw = st;
    let u = $sw.up;
    let r = $sw.right;
    let d = $sw.down;
    let l = $sw.left;
    return isSome(u) || isSome(r) || isSome(d) || isSome(l);
  }
}

function plan(rows, marks) {
  const cells = arrayNew();
  let h = 0n;
  let w = 1n;
  let r0 = 0n;
  let c0 = 0n;
  let d0 = Up;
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
        const a = arrayFromList(row);
        arrayPush(cells, a);
        const n = arrayLength(a);
        if (n > w) {
          w = n;
        } else {
}
        {
          let j = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              j = j + 1n;
            } else {
}
            $forfirst = false;
            if (!((j < n))) {
              break;
            } else {
}
            {
              const $s = arrayGetOr(a, j, Floor);
              if ($s.tag === "Guard") {
                const f = $s.facing;
                r0 = h;
                c0 = j;
                d0 = f;
              } else {
                if ($s.tag === "Floor") {
} else {
                  {
}
                }
              }
            }
          }
        }
        h = h + 1n;
      }
    }
  }
  const nats = arrayNew();
  let nn = Z;
  {
    let q = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        q = q + 1n;
      } else {
}
      $forfirst = false;
      if (!((q <= 4n * h * w + h + w + 2n))) {
        break;
      } else {
}
      arrayPush(nats, nn);
      nn = S(nn);
    }
  }
  const sid = arrayFill(4n * h * w, 0n);
  const sk = arrayFill(4n * h * w, 0n);
  const soff = arrayFill(4n * h * w, false);
  {
    let $forcur = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
        const rs = part2$m$dr(d) > 0n ? h - 1n : 0n;
        const re = part2$m$dr(d) > 0n ? -1n : h;
        const rstep = part2$m$dr(d) > 0n ? -1n : 1n;
        {
          let r = rs;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              r = r + rstep;
            } else {
}
            $forfirst = false;
            if (!((r !== re))) {
              break;
            } else {
}
            const rw = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let a = $sw.value; return arrayLength(a); }
  }
}))(arrayGet(cells, r));
            const cs = part2$m$dc(d) > 0n ? rw - 1n : 0n;
            const ce = part2$m$dc(d) > 0n ? -1n : rw;
            const cstep = part2$m$dc(d) > 0n ? -1n : 1n;
            {
              let c = cs;
              let $forfirst = true;
              while (true) {
                if (!$forfirst) {
                  c = c + cstep;
                } else {
}
                $forfirst = false;
                if (!((c !== ce))) {
                  break;
                } else {
}
                const key = 4n * (r * w + c) + part2$m$dirIx(d);
                const nr = r + part2$m$dr(d);
                const nc = c + part2$m$dc(d);
                {
                  const $s = cellAt(cells, h, nr, nc);
                  if ($s.tag === "None") {
                    arraySet(sid, key, r * w + c);
                    arraySet(sk, key, 0n);
                    arraySet(soff, key, true);
                  } else {
                    {
                      const nx = $s.value;
                      if (isBlock(Some(nx))) {
                        arraySet(sid, key, r * w + c);
                        arraySet(sk, key, 0n);
                        arraySet(soff, key, false);
                      } else {
                        const nk = 4n * (nr * w + nc) + part2$m$dirIx(d);
                        arraySet(sid, key, arrayGetOr(sid, nk, 0n));
                        arraySet(sk, key, arrayGetOr(sk, nk, 0n) + 1n);
                        arraySet(soff, key, arrayGetOr(soff, nk, false));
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
  let runs = Nil;
  {
    let r = h - 1n;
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
      const rw = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let a = $sw.value; return arrayLength(a); }
  }
}))(arrayGet(cells, r));
      let line = Nil;
      {
        let c = rw - 1n;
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
          const b = 4n * (r * w + c);
          line = Cons(MkFour(runAt(nats, sid, sk, soff, w, b), runAt(nats, sid, sk, soff, w, b + 1n), runAt(nats, sid, sk, soff, w, b + 2n), runAt(nats, sid, sk, soff, w, b + 3n)), line);
        }
      }
      runs = Cons(line, runs);
    }
  }
  const stamp = arrayFill(4n * h * w, -1n);
  const $sh15_legAt = arrayFill(4n * h * w, 0n);
  let hints = Nil;
  let mr = 0n;
  let cand = 0n;
  {
    let $forcur = marks;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const mrow = $forcur.head;
      $forcur = $forcur.tail;
      {
        let mc = 0n;
        {
          let $forcur = mrow;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const st = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (isFloor(cellAt(cells, h, mr, mc)) && part2$m$marked(st)) {
                let r = r0;
                let c = c0;
                let d = d0;
                let legs = 0n;
                let going = true;
                let hint = Skip;
                while (true) {
                  if (!going) {
                    break;
                  } else {
}
                  const key = 4n * (r * w + c) + part2$m$dirIx(d);
                  if (legs > 4n * h * w) {
                    going = false;
                  } else {
                    if (arrayGetOr(stamp, key, -1n) === cand) {
                      const j = arrayGetOr($sh15_legAt, key, 0n);
                      hint = Cycles(arrayGetOr(nats, j, Z), arrayGetOr(nats, legs - j, Z));
                      going = false;
                    } else {
                      arraySet(stamp, key, cand);
                      arraySet($sh15_legAt, key, legs);
                      const k = arrayGetOr(sk, key, 0n);
                      const t = part2$m$dr(d) === 0n ? mr === r ? (mc - c) * part2$m$dc(d) : -1n : mc === c ? (mr - r) * part2$m$dr(d) : -1n;
                      if (t >= 1n && t <= k) {
                        r = r + (t - 1n) * part2$m$dr(d);
                        c = c + (t - 1n) * part2$m$dc(d);
                        d = turnRight(d);
                        legs = legs + 1n;
                      } else {
                        if (arrayGetOr(soff, key, false)) {
                          hint = Exits(arrayGetOr(nats, legs, Z));
                          going = false;
                        } else {
                          r = r + k * part2$m$dr(d);
                          c = c + k * part2$m$dc(d);
                          d = turnRight(d);
                          legs = legs + 1n;
                        }
                      }
                    }
                  }
                }
                hints = Cons(hint, hints);
                cand = cand + 1n;
              } else {
                hints = Cons(Skip, hints);
              }
              mc = mc + 1n;
            }
          }
        }
        mr = mr + 1n;
      }
    }
  }
  return MkPlan(runs, reverse(hints), MkPos(arrayGetOr(nats, r0, Z), arrayGetOr(nats, c0, Z)), d0, arrayGetOr(nats, 4n * h * w, Z));
}

function runsOn(text, lab, lg1, hints, p0, d0, fuel, lj) {
  return whenTrue(facesAt(atPos(rowsOf(lab), p0), d0), (sg) => whenTrue(gridIx(guardsAt(p0, d0), rowsOf(lab)), (okU) => whenTrue(allPass(jfits, lj), (tj) => whenTrue(gridIx(stopOk, lj), (ts) => countAll(text, lab, lg1, lj, p0, d0, routeFrom(lj, fuel, At(p0, d0)), hints), "refused: a run doesn't stop where it ends"), "refused: a run doesn't fit the map"), "refused: a second guard on the map"), "refused: the guard is not where the plan says");
}

function startOn(text, lab, h, exit, lg1, pl) {
  {
    const $sw = pl;
    let J = $sw.runs;
    let hints = $sw.hints;
    let p0 = $sw.p0;
    let d0 = $sw.d0;
    let fuel = $sw.fuel;
    return whenTrue(allPass(part1$m$fits, lg1), (ok) => whenTrue(exitIn(rowsOf(lab), lg1, exit), (x) => runsOn(text, lab, lg1, hints, p0, d0, fuel, labelGrid(rowsOf(lab), J)), "refused: part 1's walk doesn't leave the map"), "refused: part 1's walk doesn't fit the rules");
  }
}

function report2(text) {
  const read = readBack(render, guess, text);
  {
    const $sw = read;
    switch ($sw.tag) {
      case "None": { return "refused: not a map of ., # and one of ^ > v <"; }
      default: { let rd = $sw.value; {
  const $sw = labOf(text, rd);
  switch ($sw.tag) {
    case "None": { return "refused: not exactly one guard"; }
    default: { let lab = $sw.value; {
  const $sw = walk(rowsOf(lab));
  switch ($sw.tag) {
    case "Loops": { return "refused: she never leaves the map as it is"; }
    default: { let h = $sw.steps; let exit = $sw.exit; return startOn(text, lab, h, exit, labelGrid(rowsOf(lab), h), plan(rowsOf(lab), h)); }
  }
} }
  }
} }
    }
  }
}

const smallRows = Cons(Cons(Floor, Cons(Block, Cons(Floor, Nil))), Cons(Cons(Floor, Cons(Guard(Up), Cons(Floor, Nil))), Nil));

const putPinned = Refl;

const putOffMap = Refl;

const floorOnly = $irr;

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day06/input";
  }
}))(args());
  const txt = readText(path);
  if (isNone(txt)) {
    ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))("refused: cannot read " + path);
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report2(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}
part2$m$main();
