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

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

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

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Machine = "Machine";
const MkMachine = (ax, ay, bx, by, px, py) => ({ tag: "MkMachine", ax, ay, bx, by, px, py });

const Plan = (ms) => "Plan";
const Home = { tag: "Home" };
const Play = (a, b, more) => ({ tag: "Play", a, b, more });

const Best = (ms, k, n) => "Best";
const MkBest = (plan, won, spent, most, fewest) => ({ tag: "MkBest", plan, won, spent, most, fewest });

const Answer = (ms) => "Answer";
const MkAnswer = (won, spent) => ({ tag: "MkAnswer", won, spent });

const Cheapest = (a, b) => ({ tag: "Cheapest", a, b });
const Lost = { tag: "Lost" };

const MkWay = (a, b) => ({ tag: "MkWay", a, b });

const Outcome = (ms) => "Outcome";
const part1$m$Certified = (answer, long) => ({ tag: "part1.Certified", answer, long });
const Refused = (why) => ({ tag: "Refused", why });

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
}

function both(a, b) {
  return a ? b : false;
}

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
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

function succIf(b, n) {
  return b ? S(n) : n;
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
  case "BZ":
  case "B0": { return false; }
  default: { let y = $v1.h; $p0 = x; $p1 = y; continue; }
} }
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

function binInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return 0n; }
    case "B0": { return 2n * binInt($s.h); }
    default: return 2n * binInt($s.h) + 1n;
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

function numFrom($p0, $p1) {
  while (true) {
    let acc = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = natAdd(natMul(acc, intToNat(10n)), intToNat(digitInt(d))); $p1 = rest; continue; }
    }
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
      default: { let c = $v.head; let rest = $v.tail; let $v1 = digitOf(c); switch ($v1.tag) {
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

function sameLines(xs, text) {
  return printsAs((s) => s, xs, text);
}

function readDoc(write, guess, text) {
  return keepDoc(write, text, guess(text));
}

function keepDoc(write, text, doc) {
  return whenTrue(sameLines(write(doc), text), (ok) => Some(MkDoc(doc)), None);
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

function divides(d, low, high, q) {
  const a = isZero(d) ? false : true;
  const b = sumIs(high, mul(q, d), low);
  return a ? b : false;
}

function misses(d, low, high, q, r) {
  return binLeBy(high, low, true) ? true : isZero(d) ? binEq(low, high) ? false : true : (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(sumIs(high, mul(q, d), add(low, r)))))(binLeBy(r, d, true)))))(isZero(r) ? false : true);
}

function width($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let b = $p0;
    let $v = b;
    switch ($v.tag) {
      case "BZ": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      case "B0": { let h = $v.h; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = h; continue; }
      default: { let h = $v.h; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = h; continue; }
    }
  }
}

function quotHint(d, low, high) {
  return binOfFuel(((($a, $b) => $b === 0n ? 0n : $a / $b))(binInt(high) - binInt(low), binInt(d)), width(high));
}

function remHint(d, low, high) {
  return binOfFuel(((($a, $b) => $b === 0n ? 0n : $a % $b))(binInt(high) - binInt(low), binInt(d)), width(high));
}

function lands(a, b, stepA, stepB, prize) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(natAdd(natMul(a, numFrom(Z, numDigits(stepA))), natMul(b, numFrom(Z, numDigits(stepB)))), numFrom(Z, numDigits(prize)));
}

function above(ax, ay, bx, by, px, py, a, b) {
  return both(lands(a, b, ax, bx, px), lands(a, b, ay, by, py));
}

function wins(m, a, b) {
  return above(m.ax, m.ay, m.bx, m.by, m.px, m.py, a, b);
}

function price(a, b) {
  return natAdd(natMul(a, S(S(S(Z)))), b);
}

function prizes(ms, plan) {
  const $s = ms;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return succIf(wins($s.head, plan.a, plan.b), prizes($s.tail, plan.more));
  }
}

function tokens($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ms = $p0;
    let plan = $p1;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let rest = $v.tail; let $v1 = plan; {
  let a = $v1.a;
  let b = $v1.b;
  let more = $v1.more;
  let $ap = price(a, b);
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
  $p0 = rest;
  $p1 = more;
  continue;
} }
    }
  }
}

const three = B1(B1(BZ));

function priceBin(a, b) {
  return add(mul(a, three), b);
}

function addOne(v, t) {
  const $s = v;
  switch ($s.tag) {
    case "Lost": { return MkAnswer(t.won, t.spent); }
    default: return MkAnswer(inc(t.won), add(priceBin($s.a, $s.b), t.spent));
  }
}

function detIs(ax, ay, bx, by, d) {
  return sumIs(mul(ax.bin, by.bin), mul(ay.bin, bx.bin), d);
}

function winTest(ax, ay, bx, by, px, py, a, b) {
  return both(sumIs(px.bin, mul(a, ax.bin), mul(b, bx.bin)), sumIs(py.bin, mul(a, ay.bin), mul(b, by.bin)));
}

function settle(ax, ay, bx, by, px, py, d) {
  return settleBy(ax, ay, bx, by, px, py, d, mul(py.bin, bx.bin), mul(px.bin, by.bin), mul(px.bin, ay.bin), mul(py.bin, ax.bin));
}

function settleBy(ax, ay, bx, by, px, py, d, lowA, highA, lowB, highB) {
  const a = quotHint(d, lowA, highA);
  const b = quotHint(d, lowB, highB);
  const $s = decideBool(misses(d, lowA, highA, a, remHint(d, lowA, highA)));
  switch ($s.tag) {
    case "Passes": { return Some(Lost); }
    default: { const $s$1 = decideBool(misses(d, lowB, highB, b, remHint(d, lowB, highB))); switch ($s$1.tag) {
  case "Passes": { return Some(Lost); }
  default: { const $s$2 = decideBool(isZero(d) ? false : true); switch ($s$2.tag) {
  case "Fails": { return parallelOf(ax, ay, bx, by, px, py); }
  default: return single(ax, ay, bx, by, px, py, a, b);
} }
} }
  }
}

function single(ax, ay, bx, by, px, py, a, b) {
  const $s = decideBool(winTest(ax, ay, bx, by, px, py, a, b));
  switch ($s.tag) {
    case "Passes": { return Some(Cheapest(a, b)); }
    default: return None;
  }
}

function turn(v) {
  const $s = v;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Lost": { return Some(Lost); }
  default: return Some(Cheapest($s$1.a, $s$1.b));
} }
  }
}

function dear(aFirst, best, x, y) {
  const $s = best;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const b = aFirst ? priceBin(x, y) : priceBin(y, x); return binLeBy($s.value, b, false); }
  }
}

function axisOk(aFirst, best, x, d, low, high) {
  return axisBy(aFirst, best, x, d, low, high, quotHint(d, low, high));
}

function axisBy(aFirst, best, x, d, low, high, q) {
  return misses(d, low, high, q, remHint(d, low, high)) ? true : divides(d, low, high, q) ? dear(aFirst, best, x, q) : false;
}

function rowOk(aFirst, best, ux, uy, vx, vy, px, py, x) {
  return dear(aFirst, best, x, BZ) ? true : axisOk(aFirst, best, x, vx, mul(x, ux), px) ? true : axisOk(aFirst, best, x, vy, mul(x, uy), py);
}

function rowAt(aFirst, best, ux, uy, vx, vy, px, py) {
  return (i) => rowOk(aFirst, best, ux, uy, vx, vy, px, py, natBinOnto(i, BZ));
}

function tradeOk(aFirst, best, ux, uy, vx, vy, px, py, c, cb, e) {
  const a = rateOk(aFirst, cb, e);
  const b = (((a) => (((b) => a ? b : false))(below(rowAt(aFirst, best, ux, uy, vx, vy, px, py), c))))(moveOk(ux, uy, vx, vy, cb, e));
  return a ? b : false;
}

function rateOk(aFirst, cb, e) {
  const a = isZero(cb) ? false : true;
  const b = aFirst ? binLeBy(e, mul(cb, three), false) : binLeBy(mul(e, three), cb, false);
  return a ? b : false;
}

function moveOk(ux, uy, vx, vy, cb, e) {
  const a = binEq(mul(cb, ux), mul(e, vx));
  const b = binEq(mul(cb, uy), mul(e, vy));
  return a ? b : false;
}

function coversTest(aFirst, ax, ay, bx, by, px, py, best, c, e) {
  return aFirst ? tradeOk(true, best, ax.bin, ay.bin, bx.bin, by.bin, px.bin, py.bin, c, natBinOnto(c, BZ), e) : tradeOk(false, best, bx.bin, by.bin, ax.bin, ay.bin, px.bin, py.bin, c, natBinOnto(c, BZ), e);
}

function parallel(ax, ay, bx, by, px, py, aFirst, c, e, found) {
  const $s = found;
  switch ($s.tag) {
    case "None": { const $s$1 = decideBool(coversTest(aFirst, ax, ay, bx, by, px, py, None, c, e)); switch ($s$1.tag) {
  case "Passes": { return Some(Lost); }
  default: return None;
} }
    default: { let w = $s.value; const a = w.a; const b = w.b; const $s$1 = decideBool(winTest(ax, ay, bx, by, px, py, a, b)); switch ($s$1.tag) {
  case "Passes": { const $s$2 = decideBool(coversTest(aFirst, ax, ay, bx, by, px, py, Some(priceBin(a, b)), c, e)); switch ($s$2.tag) {
  case "Passes": { return Some(Cheapest(a, b)); }
  default: return None;
} }
  default: return None;
} }
  }
}

function part1$m$gcd($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    if (b === 0n) {
      return a;
    } else {
      $p0 = b;
      $p1 = b === 0n ? 0n : a % b;
      continue;
    }
  }
}

function firstWay($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let i = $p0;
    let c = $p1;
    let ux = $p2;
    let uy = $p3;
    let vx = $p4;
    let vy = $p5;
    let px = $p6;
    let py = $p7;
    if (i >= c) {
      return None;
    } else {
      if (fitsAt(i, vx === 0n ? ((($a) => vy === 0n ? 0n : $a / vy))(py - i * uy) : ((($a) => vx === 0n ? 0n : $a / vx))(px - i * ux), ux, uy, vx, vy, px, py)) {
        return Some({ x: i, y: vx === 0n ? ((($a) => vy === 0n ? 0n : $a / vy))(py - i * uy) : ((($a) => vx === 0n ? 0n : $a / vx))(px - i * ux) });
      } else {
        $p0 = i + 1n;
        $p1 = c;
        $p2 = ux;
        $p3 = uy;
        $p4 = vx;
        $p5 = vy;
        $p6 = px;
        $p7 = py;
        continue;
      }
    }
  }
}

function fitsAt(x, y, ux, uy, vx, vy, px, py) {
  return y >= 0n && x * ux + y * vx === px && x * uy + y * vy === py;
}

function bin(n) {
  return binOfFuel(n, intToNat(bitsOf(n, 0n)));
}

function bitsOf($p0, $p1) {
  while (true) {
    let n = $p0;
    let acc = $p1;
    if (n <= 0n) {
      return acc;
    } else {
      $p0 = n / 2n;
      $p1 = acc + 1n;
      continue;
    }
  }
}

function wayOf(aFirst, w) {
  const $s = w;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let r = $s.value; return Some(aFirst ? MkWay(bin(r.x), bin(r.y)) : MkWay(bin(r.y), bin(r.x))); }
  }
}

const maxRows = 10000n;

function rowsOf(a, b) {
  return rowsFor(a, b, part1$m$gcd(a, b));
}

function rowsFor(a, b, g) {
  return g === 0n ? 1n : a <= 3n * b ? g === 0n ? 0n : b / g : g === 0n ? 0n : a / g;
}

function parallelOf(ax, ay, bx, by, px, py) {
  return parallelAt(ax, ay, bx, by, px, py, binInt(ax.bin), binInt(ay.bin), binInt(bx.bin), binInt(by.bin), binInt(px.bin), binInt(py.bin));
}

function parallelAt(ax, ay, bx, by, px, py, a1, a2, b1, b2, p1, p2) {
  const g = part1$m$gcd(a1 + a2, b1 + b2);
  const c = g === 0n ? 1n : ((($a) => g === 0n ? 0n : $a / g))(b1 + b2);
  const e = g === 0n ? 0n : ((($a) => g === 0n ? 0n : $a / g))(a1 + a2);
  const aFirst = e <= 3n * c;
  if (rowsOf(a1 + a2, b1 + b2) > maxRows) {
    return None;
  } else {
}
  return aFirst ? parallel(ax, ay, bx, by, px, py, true, intToNat(c), bin(e), wayOf(true, firstWay(0n, c, a1, a2, b1, b2, p1, p2))) : parallel(ax, ay, bx, by, px, py, false, intToNat(e), bin(c), wayOf(false, firstWay(0n, e, b1, b2, a1, a2, p1, p2)));
}

function judge(ax, ay, bx, by, px, py) {
  const s = binInt(mul(ax.bin, by.bin)) - binInt(mul(ay.bin, bx.bin));
  if (s >= 0n) {
    return oriented(ax, ay, bx, by, px, py, bin(s));
  } else {
}
  return turn(oriented(ay, ax, by, bx, py, px, bin(0n - s)));
}

function oriented(ax, ay, bx, by, px, py, d) {
  const $s = decideBool(detIs(ax, ay, bx, by, d));
  switch ($s.tag) {
    case "Fails": { return None; }
    default: return settle(ax, ay, bx, by, px, py, d);
  }
}

function isLong(ax, ay, bx, by, px, py, v) {
  const $s = v;
  switch ($s.tag) {
    case "Lost": { return false; }
    default: return binInt($s.a) > 100n ? true : binInt($s.b) > 100n;
  }
}

function whyNot(a1, a2, b1, b2) {
  return a1 * b2 === a2 * b1 && rowsOf(a1 + a2, b1 + b2) > maxRows ? "two buttons that point the same way need " + (showInt(rowsOf(a1 + a2, b1 + b2)) + (" rows, more than " + showInt(maxRows))) : "a proposed number failed its test";
}

function playAll($p0, $p1, $p2) {
  while (true) {
    let back = $p0;
    let t = $p1;
    let long = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return part1$m$Certified(t, long); }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = m; {
  let ax = $v1.ax;
  let ay = $v1.ay;
  let bx = $v1.bx;
  let by = $v1.by;
  let px = $v1.px;
  let py = $v1.py;
  let $v2 = judge(ax, ay, bx, by, px, py);
  switch ($v2.tag) {
    case "None": { return Refused(whyNot(binInt(ax.bin), binInt(ay.bin), binInt(bx.bin), binInt(by.bin))); }
    default: { let v = $v2.value; $p0 = rest; $p1 = addOne(v, t); $p2 = isLong(ax, ay, bx, by, px, py, v) ? long + 1n : long; continue; }
  }
} }
    }
  }
}

const nothing = MkAnswer(BZ, BZ);

function part1$m$certify(ms) {
  const $s = playAll(reverseOnto(ms, Nil), nothing, 0n);
  switch ($s.tag) {
    case "Refused": { return Refused($s.why); }
    default: { let t = $s.answer; return part1$m$Certified(MkAnswer(t.won, t.spent), $s.long); }
  }
}

function shown(t) {
  return showInt(binInt(t.spent));
}

function line(name, sign, x, y) {
  return name + (": X" + (sign + (digitsText(numDigits(x)) + (", Y" + (sign + digitsText(numDigits(y)))))));
}

function writeOnto($p0, $p1) {
  while (true) {
    let back = $p0;
    let acc = $p1;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = m; {
  let ax = $v1.ax;
  let ay = $v1.ay;
  let bx = $v1.bx;
  let by = $v1.by;
  let px = $v1.px;
  let py = $v1.py;
  $p0 = rest;
  $p1 = Cons(line("Button A", "+", ax, ay), Cons(line("Button B", "+", bx, by), Cons(line("Prize", "=", px, py), ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(acc) ? acc : Cons("", acc))));
  continue;
} }
    }
  }
}

function writeAll(ms) {
  return writeOnto(reverseOnto(ms, Nil), Nil);
}

function numAt(l, sign, n) {
  const $s = stringSplit(word(stringSplit(l, sign), n), ",");
  switch ($s.tag) {
    case "Nil": { return numGuess(""); }
    default: return numGuess($s.head);
  }
}

function guessOnto($p0, $p1) {
  while (true) {
    let ls = $p0;
    let acc = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return reverseOnto(acc, Nil); }
      default: { let a = $v.head; let r1 = $v.tail; let $v1 = r1; switch ($v1.tag) {
  case "Nil": { return reverseOnto(acc, Nil); }
  default: { let b = $v1.head; let r2 = $v1.tail; let $v2 = r2; switch ($v2.tag) {
  case "Nil": { return reverseOnto(acc, Nil); }
  default: { let p = $v2.head; let r3 = $v2.tail; $p0 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return r3; }
    default: return $sw.tail;
  }
}))(r3); $p1 = Cons(MkMachine(numAt(a, "+", 1n), numAt(a, "+", 2n), numAt(b, "+", 1n), numAt(b, "+", 2n), numAt(p, "=", 1n), numAt(p, "=", 2n)), acc); continue; }
} }
} }
    }
  }
}

function report(text) {
  const $s = readDoc(writeAll, (ls) => guessOnto(ls, Nil), text);
  switch ($s.tag) {
    case "None": { return "refused: not a list of machines (three lines each, an empty line between two)"; }
    default: { const $s$1 = part1$m$certify($s.value.doc); switch ($s$1.tag) {
  case "Refused": { return "refused: " + $s$1.why; }
  default: { let t = $s$1.answer; let long = $s$1.long; return showInt(binInt(t.spent)) + ((long === 0n ? "" : " (over the estimate of 100 presses of a button: " + (showInt(long) + " of the cheapest ways)"))); }
} }
  }
}

function n2(d, e) {
  return numOfDigits(d, Cons(e, Nil));
}

function n4(d, e, f, g) {
  return numOfDigits(d, Cons(e, Cons(f, Cons(g, Nil))));
}

const first = MkMachine(n2(D9, D4), n2(D3, D4), n2(D2, D2), n2(D6, D7), n4(D8, D4, D0, D0), n4(D5, D4, D0, D0));

const part1$m$third = MkMachine(n2(D1, D7), n2(D8, D6), n2(D8, D4), n2(D3, D7), n4(D7, D8, D7, D0), n4(D6, D4, D5, D0));

const twoMachines = Cons(first, Cons(part1$m$third, Nil));

const twoRead = MkDoc(twoMachines);

const pinPlan = ((($cse0) => Play(S($cse0), $cse0, Play($cse0, $cse0, Home))))(S(Z));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day13/input";
  }
}))(args());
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
main();
