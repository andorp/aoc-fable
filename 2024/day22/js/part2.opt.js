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

const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const Proven = (proof) => ({ tag: "Proven", proof });
const Refuted = (refute) => ({ tag: "Refuted", refute });

const MkDecEq = (same, decideEq) => ({ tag: "MkDecEq", same, decideEq });

const MkSemigroup = (combine) => ({ tag: "MkSemigroup", combine });

const MkMonoid = (semi, unit) => ({ tag: "MkMonoid", semi, unit });

const MkLawfulMonoid = (base) => ({ tag: "MkLawfulMonoid", base });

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

const MkNum = (first, more, bin) => ({ tag: "MkNum", first, more, bin });

const MkRead = (items) => ({ tag: "MkRead", items });

const Minus = { tag: "Minus" };
const Nought = { tag: "Nought" };
const Plus = { tag: "Plus" };

const NoSums = { tag: "NoSums" };
const $n$d$n$d$d$n$d$n$d$dlib$dfirsts$m$Sum = (v) => ({ tag: ":.:..:.:..lib.firsts.Sum", v });
const Branch = (minus, nought, plus) => ({ tag: "Branch", minus, nought, plus });

const MkThree = (minus, nought, plus) => ({ tag: "MkThree", minus, nought, plus });

const MkTop = (v, key) => ({ tag: "MkTop", v, key });

const MkRule = (times, over, again, bits) => ({ tag: "MkRule", times, over, again, bits });

const MkChange = (nines, threes, ones) => ({ tag: "MkChange", nines, threes, ones });

const MkSequence = (a, b, c, d) => ({ tag: "MkSequence", a, b, c, d });

const MkBest = (n, s) => ({ tag: "MkBest", n, s });

const MkSecret = (b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23) => ({ tag: "MkSecret", b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23 });

const MkWindow = (a, b, c, d, price) => ({ tag: "MkWindow", a, b, c, d, price });

const MkTable = (sums) => ({ tag: "MkTable", sums });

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

function xor(a, b) {
  return a ? b ? false : true : b;
}

function dbl(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S(dbl($s.pred)));
  }
}

function toNat(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return Z; }
    case "B0": { return dbl(toNat($s.h)); }
    default: return S(dbl(toNat($s.h)));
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

function lowBit(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ":
    case "B0": { return false; }
    default: return true;
  }
}

function highBits(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return b; }
    case "B0":
    default: return $s.h;
  }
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
  if (n % 2n === 0n) {
    let $n = B0(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.h = $n;
    }
    $t = $n;
    $p0 = n / 2n;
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
    $p0 = n / 2n;
    $p1 = f;
    continue;
  }
} }
    }
  }
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function isSpace(c) {
  return c === " " || c === "\t" || c === "\n" || c === "\r";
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
  const $cse0 = BigInt(s.length);
  return trimEndAt(s, $cse0, $cse0);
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

function digitBin(d) {
  const $s = d;
  switch ($s.tag) {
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
  const $s = stringSplit(s, "");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: return digitsOf(Cons($s.head, $s.tail), Nil);
  }
}

function digitsOf($p0, $p1) {
  while (true) {
    let cs = $p0;
    let acc = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { if (((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(acc)) {
  return None;
} else {
  return Some(reverseOnto(acc, Nil));
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$digitOf(c); switch ($v1.tag) {
  case "None": { return None; }
  default: { let d = $v1.value; $p0 = rest; $p1 = Cons(d, acc); continue; }
} }
    }
  }
}

function digitsText(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return showInt(digitInt($s.head)) + digitsText($s.tail);
  }
}

function numDigits(x) {
  return Cons(x.first, x.more);
}

function numOfDigits(d, more) {
  return MkNum(d, more, binFrom(BZ, Cons(d, more)));
}

function numText(x) {
  return digitsText(numDigits(x));
}

function numGuess(s) {
  const $s = numeralOf(s);
  switch ($s.tag) {
    case "None": { return numOfDigits(D0, Cons(D0, Nil)); }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return numOfDigits(D0, Cons(D0, Nil)); }
  default: return numOfDigits($s$1.head, $s$1.tail);
} }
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

function textLines(txt) {
  return filter((l) => !((BigInt(l.length) === 0n)), fable$nlist$m$map(trim, stringSplit(txt, "\n")));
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

const ten = intToNat(10n);

function digitThen(b, d) {
  const $s = d;
  switch ($s.tag) {
    case "D0":
    case "D5": { return b ? D1 : D0; }
    case "D1":
    case "D6": { return b ? D3 : D2; }
    case "D2":
    case "D7": { return b ? D5 : D4; }
    case "D3":
    case "D8": { return b ? D7 : D6; }
    case "D4":
    default: return b ? D9 : D8;
  }
}

function lastDigit(n) {
  const $s = n;
  switch ($s.tag) {
    case "BZ": { return D0; }
    case "B0": { return digitThen(false, lastDigit($s.h)); }
    default: return digitThen(true, lastDigit($s.h));
  }
}

function digitThen3(h, m, l, d) {
  const $s = d;
  switch ($s.tag) {
    case "D0":
    case "D5": { return h ? m ? l ? D7 : D6 : l ? D5 : D4 : m ? l ? D3 : D2 : l ? D1 : D0; }
    case "D1":
    case "D6": { return h ? m ? l ? D5 : D4 : l ? D3 : D2 : m ? l ? D1 : D0 : l ? D9 : D8; }
    case "D2":
    case "D7": { return h ? m ? l ? D3 : D2 : l ? D1 : D0 : m ? l ? D9 : D8 : l ? D7 : D6; }
    case "D3":
    case "D8": { return h ? m ? l ? D1 : D0 : l ? D9 : D8 : m ? l ? D7 : D6 : l ? D5 : D4; }
    case "D4":
    default: return h ? m ? l ? D9 : D8 : l ? D7 : D6 : m ? l ? D5 : D4 : l ? D3 : D2;
  }
}

function tritEq(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Minus": { const $s$1 = b; switch ($s$1.tag) {
  case "Minus": { return true; }
  case "Nought":
  default: return false;
} }
    case "Nought": { const $s$1 = b; switch ($s$1.tag) {
  case "Nought": { return true; }
  case "Minus":
  default: return false;
} }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "Plus": { return true; }
  case "Minus":
  default: return false;
} }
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
  const $s = t;
  switch ($s.tag) {
    case "NoSums": { return MkThree(NoSums, NoSums, NoSums); }
    default: return MkThree($s.minus, $s.nought, $s.plus);
  }
}

function leafPlus(v, t) {
  const $s = t;
  switch ($s.tag) {
    case "NoSums": { return $n$d$n$d$d$n$d$n$d$dlib$dfirsts$m$Sum(v); }
    default: return $n$d$n$d$d$n$d$n$d$dlib$dfirsts$m$Sum(v + $s.v);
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
      default: { let f = $v.head; let fs = $v.tail; let $v1 = opened(t); {
  let a = $v1.minus;
  let b = $v1.nought;
  let c = $v1.plus;
  let $v2 = f(x);
  switch ($v2.tag) {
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
  }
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
  default: { let f = $v2.head; let fs = $v2.tail; let $v3 = opened(t); {
  let a = $v3.minus;
  let b = $v3.nought;
  let c = $v3.plus;
  let $n = Branch(addFirsts(worth, fs, having(f, Minus, xs), a), addFirsts(worth, fs, having(f, Nought, xs), b), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.plus = $n;
  }
  $t = $n;
  $p0 = worth;
  $p1 = fs;
  $p2 = having(f, Plus, xs);
  $p3 = c;
  continue;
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
  const $s = n;
  switch ($s.tag) {
    case "Z": { const $s$1 = t; switch ($s$1.tag) {
  case "NoSums": { return MkTop(0n, VNil); }
  default: return MkTop($s$1.v, VNil);
} }
    default: { let k = $s.pred; const $s$1 = t; switch ($s$1.tag) {
  case "NoSums": { return MkTop(0n, VCons(Nought, noughts(k))); }
  default: return ofThree(topOf(k, $s$1.minus), topOf(k, $s$1.nought), topOf(k, $s$1.plus));
} }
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

const monkeys = MkRule(intToNat(6n), intToNat(5n), intToNat(11n), intToNat(24n));

const aDay = numOfDigits(D2, Cons(D0, Cons(D0, Cons(D0, Nil))));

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

function fromBits(v) {
  const v1 = v.tail;
  const v2 = v1.tail;
  const v3 = v2.tail;
  const v4 = v3.tail;
  const v5 = v4.tail;
  const v6 = v5.tail;
  const v7 = v6.tail;
  const v8 = v7.tail;
  const v9 = v8.tail;
  const v10 = v9.tail;
  const v11 = v10.tail;
  const v12 = v11.tail;
  const v13 = v12.tail;
  const v14 = v13.tail;
  const v15 = v14.tail;
  const v16 = v15.tail;
  const v17 = v16.tail;
  const v18 = v17.tail;
  const v19 = v18.tail;
  const v20 = v19.tail;
  const v21 = v20.tail;
  const v22 = v21.tail;
  return MkSecret(v.head, v1.head, v2.head, v3.head, v4.head, v5.head, v6.head, v7.head, v8.head, v9.head, v10.head, v11.head, v12.head, v13.head, v14.head, v15.head, v16.head, v17.head, v18.head, v19.head, v20.head, v21.head, v22.head, v22.tail.head);
}

function load(b) {
  return fromBits(lowBits(monkeys.bits, b));
}

function eightSteps(f, s) {
  return f(s.b2, s.b1, s.b0, f(s.b5, s.b4, s.b3, f(s.b8, s.b7, s.b6, f(s.b11, s.b10, s.b9, f(s.b14, s.b13, s.b12, f(s.b17, s.b16, s.b15, f(s.b20, s.b19, s.b18, f(s.b23, s.b22, s.b21, D0))))))));
}

function part2$m$digitOf(s) {
  return eightSteps(digitThen3, s);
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
  const $s = k;
  switch ($s.tag) {
    case "Z": { return Cons(lastDigit(b), Nil); }
    default: return Cons(lastDigit(b), pricesFrom(go, digit, $s.pred, go(start(b))));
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
  const $s = p;
  switch ($s.tag) {
    case "D0": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D1": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D2": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D3": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D4": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D5": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D6": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D7": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    case "D8": { const $s$1 = q; switch ($s$1.tag) {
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
} }
    default: { const $s$1 = q; switch ($s$1.tag) {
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
} }
  }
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
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: { let p0 = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return Nil; }
  default: { let p1 = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return Nil; }
  default: { let p2 = $s$2.head; const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Nil": { return Nil; }
  default: { let p3 = $s$3.head; return windowsFrom(p3, change(p0, p1), change(p1, p2), change(p2, p3), $s$3.tail); }
} }
} }
} }
  }
}

const twelve = intToNat(12n);

const tests = VCons((w) => w.a.nines, VCons((w) => w.a.threes, VCons((w) => w.a.ones, VCons((w) => w.b.nines, VCons((w) => w.b.threes, VCons((w) => w.b.ones, VCons((w) => w.c.nines, VCons((w) => w.c.threes, VCons((w) => w.c.ones, VCons((w) => w.d.nines, VCons((w) => w.d.threes, VCons((w) => w.d.ones, VNil))))))))))));

function worth(w) {
  return digitInt(w.price);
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
  const k1 = key.tail;
  const k2 = k1.tail;
  const k3 = k2.tail;
  const k4 = k3.tail;
  const k5 = k4.tail;
  const k6 = k5.tail;
  const k7 = k6.tail;
  const k8 = k7.tail;
  const k9 = k8.tail;
  const k10 = k9.tail;
  return MkSequence(MkChange(key.head, k1.head, k2.head), MkChange(k3.head, k4.head, k5.head), MkChange(k6.head, k7.head, k8.head), MkChange(k9.head, k10.head, k10.tail.head));
}

function bestOf(t) {
  return bestBy(topOf(twelve, t.sums));
}

function bestBy(top) {
  return MkBest(top.v, sequenceOf(top.key));
}

function part2$m$solve(k, ns) {
  return bestOf(sellBack(k, reverseOnto(ns, Nil), MkTable(NoSums)));
}

const after123 = Cons(15887950n, Cons(16495136n, Cons(527345n, Cons(704524n, Cons(1553684n, Cons(12683156n, Cons(11100544n, Cons(12249484n, Cons(7753432n, Cons(5908254n, Nil))))))))));

const pricesOf123 = Cons(D3, Cons(D0, Cons(D6, Cons(D5, Cons(D4, Cons(D4, Cons(D6, Cons(D4, Cons(D4, Cons(D2, Cons(D4, Nil)))))))))));

const limit = binOfFuel(10000n, intToNat(14n));

function part2$m$report(steps, text) {
  const $s = readBack(numText, numGuess, text);
  switch ($s.tag) {
    case "None": { return "refused: a line is not a number (digits only)"; }
    default: return !binLeBy(steps.bin, limit, false) ? "refused: more than 10000 new secret numbers per buyer" : showInt(part2$m$solve(toNat(steps.bin), $s.value.items).n);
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
    default: return digitsText(numDigits(aDay));
  }
} }
    default: return digitsText(numDigits(aDay));
  }
}))(given);
  if (!String$whas$wEq.eq(digitsText(numDigits(numGuess(second))), second)) {
    {
      const $v = "refused: not a number of evolutions: " + second;
      console.log(typeof $v === "bigint" ? $v.toString() : $v);
    }
    return {};
  } else {
}
  const read = readText(path);
  if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(read)) {
    {
      const $v = "refused: cannot read " + path;
      console.log(typeof $v === "bigint" ? $v.toString() : $v);
    }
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
