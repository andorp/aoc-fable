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
const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Proven = (proof) => ({ tag: "Proven", proof });
const Refuted = (refute) => ({ tag: "Refuted", refute });

const MkDecEq = (same, decideEq) => ({ tag: "MkDecEq", same, decideEq });

const MkSemigroup = (combine) => ({ tag: "MkSemigroup", combine });

const MkMonoid = (semi, unit) => ({ tag: "MkMonoid", semi, unit });

const MkLawfulMonoid = (base) => ({ tag: "MkLawfulMonoid", base });

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const MTip = { tag: "MTip" };
const MOne = (x) => ({ tag: "MOne", x });
const MTwo = (l, r, top) => ({ tag: "MTwo", l, r, top });

const LHit = (t2) => ({ tag: "LHit", t2 });
const LMiss = { tag: "LMiss" };

const NoLast = { tag: "NoLast" };
const HasLast = (rest, x) => ({ tag: "HasLast", rest, x });

const MkMaxTreeOf = (t) => ({ tag: "MkMaxTreeOf", t });

const MkPiece = (t) => ({ tag: "MkPiece", t });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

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

const MkRead = (items) => ({ tag: "MkRead", items });

const MkRearranged = (n) => ({ tag: "MkRearranged", n });

const MkPlaced = (id, lenM1) => ({ tag: "MkPlaced", id, lenM1 });

const MkGap = (moved, rem) => ({ tag: "MkGap", moved, rem });

const MkCell = (gap, id, lenM1) => ({ tag: "MkCell", gap, id, lenM1 });

const Fits = (r) => ({ tag: "Fits", r });
const Short = { tag: "Short" };

const MkLoop = (t, tr, done, j) => ({ tag: "MkLoop", t, tr, done, j });

const part2$m$MkAnswer = (read, done) => ({ tag: "part2.MkAnswer", read, done });

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

const Int$whas$wEq = { eq: (x, y) => x === y };

function showInt(n) {
  return n < 0n ? "-" + showIntGo(0n - n, 0n - n) : showIntGo(n, n);
}

function showIntGo(n, fuel) {
  return n < 10n || fuel <= 0n ? digit(n) : showIntGo(idiv(n, 10n), fuel - 1n) + digit(n % 10n);
}

function idiv(n, d) {
  {
    const $a = n - (d === 0n ? 0n : n % d);
    return d === 0n ? 0n : $a / d;
  }
}

function digit(d) {
  return "0123456789".slice(Number(d), Number(d + 1n));
}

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function neq($d$Eq$A, x, y) {
  return !$d$Eq$A.eq(x, y);
}

const decidedUnit = Proven({});

const decidedNever = Refuted((v) => v);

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

const BoolEq = (a, b) => a ? b ? "Unit" : "Never" : b ? "Never" : "Unit";

function decBoolEq(a, b) {
  return a ? b ? Proven({}) : Refuted((v) => v) : b ? Refuted((v) => v) : Proven({});
}

const natDecEq = MkDecEq(NatEq, decNatEq);

const boolDecEq = MkDecEq(BoolEq, decBoolEq);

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

const IntEq = (a, b) => BoolEq(a === b, true);

function decIntEqDecision(a, b) {
  return decBoolEq(a === b, true);
}

const intDecEq = MkDecEq(IntEq, decIntEqDecision);

const intSumLawful = MkLawfulMonoid(intSum);

const intProductLawful = MkLawfulMonoid(intProduct);

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
}

function mtTop(size, t) {
  const $s = t;
  switch ($s.tag) {
    case "MTip": { return Z; }
    case "MOne": { return size($s.x); }
    default: return $s.top;
  }
}

function mtTwo(size, l, r) {
  return MTwo(l, r, maxN(mtTop(size, l), mtTop(size, r)));
}

function leftmost(size, t, s, f) {
  const $s = t;
  switch ($s.tag) {
    case "MTip": { return LMiss; }
    case "MOne": { let x = $s.x; const $s$1 = decideBool(natLeq(s, size(x))); switch ($s$1.tag) {
  case "Passes": { return LHit(MOne(f(x))); }
  default: return LMiss;
} }
    default: { let l = $s.l; let r = $s.r; const $s$1 = decideBool(natLeq(s, $s.top)); switch ($s$1.tag) {
  case "Fails": { return LMiss; }
  default: return leftOf(size, l, r, s, f, leftmost(size, l, s, f));
} }
  }
}

function leftOf(size, l, r, s, f, sl) {
  const $s = sl;
  switch ($s.tag) {
    case "LHit": { return LHit(mtTwo(size, $s.t2, r)); }
    default: return rightOf(size, l, s, f, leftmost(size, r, s, f));
  }
}

function rightOf(size, l, s, f, sr) {
  const $s = sr;
  switch ($s.tag) {
    case "LHit": { return LHit(mtTwo(size, l, $s.t2)); }
    default: return LMiss;
  }
}

function unsnoc(size, t) {
  const $s = t;
  switch ($s.tag) {
    case "MTip": { return NoLast; }
    case "MOne": { return HasLast(MTip, $s.x); }
    default: return unsnocTwo(size, $s.l, unsnoc(size, $s.r));
  }
}

function unsnocTwo(size, l, ur) {
  const $s = ur;
  switch ($s.tag) {
    case "NoLast": { return unsnocLeft(size, unsnoc(size, l)); }
    default: return HasLast(mtTwo(size, l, $s.rest), $s.x);
  }
}

function unsnocLeft(size, ul) {
  const $s = ul;
  switch ($s.tag) {
    case "NoLast": { return NoLast; }
    default: return HasLast($s.rest, $s.x);
  }
}

function leaves($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let size = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(MkPiece(MOne(x)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = size; $p1 = rest; continue; }
    }
  }
}

function join(size, a, b) {
  return MkPiece(mtTwo(size, a.t, b.t));
}

function pairUp($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let size = $p0;
    let ps = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { let $b = Cons(a, Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let b = $v1.head; let more = $v1.tail; let $n = Cons(join(size, a, b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = size; $p1 = more; continue; }
} }
    }
  }
}

function build(size, fuel, ps) {
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return MkMaxTreeOf(MTip); }
    default: { let a = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return MkMaxTreeOf(a.t); }
  default: { let b = $s$1.head; let more = $s$1.tail; const $s$2 = fuel; switch ($s$2.tag) {
  case "Z": { return joinAll(size, Cons(a, Cons(b, more))); }
  default: { const $tc = build(size, $s$2.pred, pairUp(size, Cons(a, Cons(b, more)))); return MkMaxTreeOf($tc.t); }
} }
} }
  }
}

function joinAll(size, ps) {
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return MkMaxTreeOf(MTip); }
    default: { let a = $s.head; const $tc = joinAll(size, $s.tail); return MkMaxTreeOf(mtTwo(size, a.t, $tc.t)); }
  }
}

function dbl6(n) {
  return $n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice($n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice($n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice($n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice($n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice($n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice(n))))));
}

function $n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S($n$d$n$d$d$n$d$n$d$dlib$dmaxtree$m$twice($s.pred)));
  }
}

function maxTreeOf(size, xs) {
  const $tc = build(size, dbl6(S(Z)), leaves(size, xs));
  return MkMaxTreeOf($tc.t);
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
}

const Digit$whas$wFinite = { all: () => Cons(D0, Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Cons(D6, Cons(D7, Cons(D8, Cons(D9, Nil)))))))))) };

function digitInt(d) {
  const $s = d;
  switch ($s.tag) {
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

const tenBin = B0(B1(B0(B1(BZ))));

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
  const xs = dropEmpty(reverseOnto(map(noReturn, stringSplit(txt, "\n")), Nil));
  return reverseOnto(xs, Nil);
}

function dropEmpty($p0) {
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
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

function worth(p, b) {
  const $s = b;
  switch ($s.tag) {
    case "None": { return 0n; }
    default: return p * $s.value;
  }
}

function showDigit(d) {
  return showInt(digitInt(d));
}

function guessDigit(c) {
  const $s = digitOf(c);
  switch ($s.tag) {
    case "None": { return D0; }
    default: return $s.value;
  }
}

function lineOf(lines) {
  const $s = lines;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let line = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return Some(line); }
  default: return None;
} }
  }
}

function topId($p0, $p1, $p2) {
  while (true) {
    let id = $p0;
    let isFile = $p1;
    let ds = $p2;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return id - 1n; }
      default: { let rest = $v.tail; if (isFile) {
  $p0 = id + 1n;
  $p1 = false;
  $p2 = rest;
  continue;
} else {
  $p0 = id;
  $p1 = true;
  $p2 = rest;
  continue;
} }
    }
  }
}

function placedOnto(p, w) {
  return appendList(replicate(S(p.lenM1), Some(p.id)), w);
}

function movedOnto($p0, $p1) {
  while (true) {
    let m = $p0;
    let w = $p1;
    let $v = m;
    switch ($v.tag) {
      case "Nil": { return w; }
      default: { let p = $v.head; let rest = $v.tail; $p0 = rest; $p1 = placedOnto(p, w); continue; }
    }
  }
}

function gapOnto(g, w) {
  return movedOnto(g.moved, appendList(replicate(g.rem, None), w));
}

function cellOnto(c, w) {
  return gapOnto(c.gap, appendList(replicate(S(c.lenM1), Some(c.id)), w));
}

function nine() {
  return S(S(S(S(S(S(S(S(S(Z)))))))));
}

function cellSize(c) {
  return minN(c.gap.rem, nine());
}

function fit(s, n) {
  const $s = s;
  switch ($s.tag) {
    case "Z": { return Fits(n); }
    default: { const $s$1 = n; switch ($s$1.tag) {
  case "Z": { return Short; }
  default: return fitUp(fit($s.pred, $s$1.pred));
} }
  }
}

function fitUp(f) {
  const $s = f;
  switch ($s.tag) {
    case "Fits": { return Fits($s.r); }
    default: return Short;
  }
}

function placeIn(p, s, c) {
  const g = c.gap;
  return MkCell(MkGap(Cons(p, g.moved), natSub(g.rem, s)), c.id, c.lenM1);
}

function treeOnto($p0, $p1) {
  while (true) {
    let t = $p0;
    let w = $p1;
    let $v = t;
    switch ($v.tag) {
      case "MTip": { return w; }
      case "MOne": { return cellOnto($v.x, w); }
      default: { let l = $v.l; let r = $v.r; $p0 = l; $p1 = treeOnto(r, w); continue; }
    }
  }
}

function checksumAcc($p0, $p1, $p2) {
  while (true) {
    let p = $p0;
    let d = $p1;
    let acc = $p2;
    let $v = d;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let b = $v.head; let rest = $v.tail; $p0 = p + 1n; $p1 = rest; $p2 = acc + worth(p, b); continue; }
    }
  }
}

function part2$m$run($p0) {
  while (true) {
    let st = $p0;
    let $v = st;
    {
      let t = $v.t;
      let tr = $v.tr;
      let done = $v.done;
      let j = $v.j;
      let $v1 = decideBool(j < 0n);
      switch ($v1.tag) {
        case "Passes": { return MkRearranged(checksumAcc(0n, treeOnto(t, gapOnto(tr, done)), 0n)); }
        default: { $p0 = attempt(unsnoc(cellSize, t), t, tr, done, j); continue; }
      }
    }
  }
}

function attempt(pop, t, tr, done, j) {
  const $s = pop;
  switch ($s.tag) {
    case "NoLast": { return MkLoop(t, tr, done, j - 1n); }
    default: return lastCell($s.rest, $s.x, t, tr, done, j);
  }
}

function lastCell(t1, c, t, tr, done, j) {
  const l = c.lenM1;
  const $s = decideBool(c.id === j);
  switch ($s.tag) {
    case "Passes": { return found(t1, c.gap, l, j, tr, done, leftmost(cellSize, t1, S(l), (x) => placeIn(MkPlaced(j, l), S(l), x))); }
    default: return MkLoop(t, tr, done, j - 1n);
  }
}

function found(t1, g, l, j, tr, done, sr) {
  const $s = sr;
  switch ($s.tag) {
    case "LHit": { return MkLoop($s.t2, g, appendList(replicate(S(l), None), gapOnto(tr, done)), j - 1n); }
    default: { const mL = g.moved; const rem = g.rem; const $s$1 = fit(S(l), rem); switch ($s$1.tag) {
  case "Fits": { return MkLoop(t1, MkGap(Cons(MkPlaced(j, l), mL), $s$1.r), appendList(replicate(S(l), None), gapOnto(tr, done)), j - 1n); }
  default: return MkLoop(t1, MkGap(mL, rem), appendList(replicate(S(l), Some(j)), gapOnto(tr, done)), j - 1n);
} }
  }
}

function cellsOf($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let id = $p0;
    let isFile = $p1;
    let ds = $p2;
    let pend = $p3;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let d = $v.head; let rest = $v.tail; if (isFile) {
  let $v1 = intToNat(digitInt(d));
  switch ($v1.tag) {
    case "Z": { $p0 = id + 1n; $p1 = false; $p2 = rest; $p3 = pend; continue; }
    default: { let l = $v1.pred; let $n = Cons(MkCell(MkGap(Nil, pend), id, l), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = id + 1n; $p1 = false; $p2 = rest; $p3 = Z; continue; }
  }
} else {
  $p0 = id;
  $p1 = true;
  $p2 = rest;
  $p3 = natAdd(intToNat(digitInt(d)), pend);
  continue;
} }
    }
  }
}

function trailOf($p0, $p1, $p2) {
  while (true) {
    let isFile = $p0;
    let ds = $p1;
    let pend = $p2;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return pend; }
      default: { let d = $v.head; let rest = $v.tail; if (isFile) {
  let $v1 = intToNat(digitInt(d));
  switch ($v1.tag) {
    case "Z": { $p0 = false; $p1 = rest; $p2 = pend; continue; }
    default: { $p0 = false; $p1 = rest; $p2 = Z; continue; }
  }
} else {
  $p0 = true;
  $p1 = rest;
  $p2 = natAdd(intToNat(digitInt(d)), pend);
  continue;
} }
    }
  }
}

function begin(ds) {
  const $tc = maxTreeOf(cellSize, cellsOf(0n, true, ds, Z));
  return MkLoop($tc.t, MkGap(Nil, trailOf(true, ds, Z)), Nil, topId(0n, true, ds));
}

function part2$m$answer(line) {
  const $s = readBack(showDigit, guessDigit, charsOf(line));
  switch ($s.tag) {
    case "None": { return None; }
    default: { let read = $s.value; return Some(part2$m$MkAnswer(read, part2$m$run(begin(read.items)))); }
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day09/input";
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
    case "None": { return "refused: the disk map is not a single line"; }
    default: { let line = $sw.value; {
  const $sw = part2$m$answer(line);
  switch ($sw.tag) {
    case "None": { return "refused: the disk map is not all digits"; }
    default: { let a = $sw.value; return showInt(a.done.n); }
  }
} }
  }
}))(lineOf(exactLines(txt))));
}
part2$m$main();
