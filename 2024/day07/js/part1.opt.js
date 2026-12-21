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

const Summed = (f, g, xs) => "Summed";
const MkSummed = (total) => ({ tag: "MkSummed", total });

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

const Equation = "Equation";
const MkEquation = (test, first, rest) => ({ tag: "MkEquation", test, first, rest });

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

function joinWith(sep, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return joinAcc(sep, $s.tail, $s.head);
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

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
}

function decidedOr(db, dc) {
  const $s = db;
  switch ($s.tag) {
    case "Passes": { return Passes; }
    default: { const $s$1 = dc; switch ($s$1.tag) {
  case "Passes": { return Passes; }
  default: return Fails;
} }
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

function tens(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return S(Z); }
    default: return natMul(intToNat(10n), tens($s.tail));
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

function tensBin(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return B1(BZ); }
    default: return mul(tenBin, tensBin($s.tail));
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

function joined(v, x) {
  const $cse0 = numDigits(x);
  return natAdd(natMul(v, tens($cse0)), numFrom(Z, $cse0));
}

function reaches(cat, goal, acc, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return goal(acc); }
    default: { let x = $s.head; let rest = $s.tail; const $cse0 = numDigits(x); const a = cat ? reaches(cat, goal, joined(acc, x), rest) : false; const b = (((a) => (((b) => a ? true : b))(reaches(cat, goal, natMul(acc, numFrom(Z, $cse0)), rest))))(reaches(cat, goal, natAdd(acc, numFrom(Z, $cse0)), rest)); return a ? true : b; }
  }
}

function hits(t) {
  return (v) => $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(v, t);
}

function possible(cat) {
  return (e) => reaches(cat, (((t) => (v) => $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(v, t)))(numFrom(Z, numDigits(e.test))), numFrom(Z, numDigits(e.first)), e.rest);
}

function testValue(e) {
  const ds = numDigits(e.test);
  return numFrom(Z, ds);
}

function Answer(cat, es) {
  return Summed(possible(cat), testValue, es);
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

function decideAt(cat, first, back, t) {
  const $s = back;
  switch ($s.tag) {
    case "Nil": { return Some((((d) => ((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))(d)))(decideBool(binEq(first.bin, t)))); }
    default: { let n = $s.head; const $s$1 = lastOp(cat, first, n, $s.tail, t); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))($s$1.value));
} }
  }
}

function lastOp(cat, first, n, b, t) {
  const $s = plusAt(cat, first, n, b, t);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Passes": { return Some(Passes); }
  default: { const $s$2 = timesAt(cat, first, n, b, t); switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = $s$2.value; switch ($s$3.tag) {
  case "Passes": { return Some(Passes); }
  default: { const $s$4 = catAt(cat, first, n, b, t); switch ($s$4.tag) {
  case "None": { return None; }
  default: return Some(decidedOr($s$4.value, Fails));
} }
} }
} }
} }
  }
}

function plusAt(cat, first, n, b, t) {
  return plusBy(cat, first, n, b, t, binLeBy(t, n.bin, true));
}

function plusBy(cat, first, n, b, t, s) {
  if (s) {
    return Some(Fails);
  } else {
}
  return plusThen(cat, first, n, b, t, subBy(t, n.bin, false));
}

function plusThen(cat, first, n, b, t, p) {
  return plusIf(cat, first, n, b, t, p, sumIs(t, p, n.bin));
}

function plusIf(cat, first, n, b, t, p, s) {
  if (s) {
    const $s = decideAt(cat, first, b, p);
    switch ($s.tag) {
      case "None": { return None; }
      default: return Some(((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))($s.value));
    }
  } else {
}
  return None;
}

function timesAt(cat, first, n, b, t) {
  return timesBy(cat, first, n, b, t, isZero(n.bin));
}

function timesBy(cat, first, n, b, t, z) {
  if (z) {
    return Some((((d) => ((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))(d)))(decideBool(isZero(t))));
  } else {
}
  return timesDiv(cat, first, n, b, t, binInt(t), binInt(n.bin));
}

function timesDiv(cat, first, n, b, t, ti, ni) {
  return timesIf(cat, first, n, b, t, binOfFuel(ni === 0n ? 0n : ti / ni, width(t)), binOfFuel(ni === 0n ? 0n : ti % ni, width(t)));
}

function timesIf(cat, first, n, b, t, q, r) {
  return timesTested(cat, first, n, b, t, q, r, (((a) => (((b) => a ? b : false))(binLeBy(r, n.bin, true))))(sumIs(t, mul(n.bin, q), r)));
}

function timesTested(cat, first, n, b, t, q, r, s) {
  if (s) {
    return timesRem(cat, first, n, b, t, q, r, isZero(r));
  } else {
}
  return None;
}

function timesRem(cat, first, n, b, t, q, r, z) {
  if (z) {
    const $s = decideAt(cat, first, b, q);
    switch ($s.tag) {
      case "None": { return None; }
      default: return Some(((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))($s.value));
    }
  } else {
}
  return Some(Fails);
}

function catAt(cat, first, n, b, t) {
  if (cat) {
    return catBy(first, n, b, t, tensBin(numDigits(n)));
  } else {
}
  return Some(Fails);
}

function catBy(first, n, b, t, p) {
  return catDiv(first, n, b, t, p, binInt(t), binInt(p));
}

function catDiv(first, n, b, t, p, ti, pi) {
  return catIf(first, n, b, t, p, binOfFuel(pi === 0n ? 0n : ti / pi, width(t)), binOfFuel(pi === 0n ? 0n : ti % pi, width(t)));
}

function catIf(first, n, b, t, p, q, r) {
  return catTested(first, n, b, t, p, q, r, (((a) => (((b) => a ? b : false))(binLeBy(r, p, true))))(sumIs(t, mul(p, q), r)));
}

function catTested(first, n, b, t, p, q, r, s) {
  if (s) {
    return catRem(first, n, b, t, p, q, r, binEq(r, n.bin));
  } else {
}
  return None;
}

function catRem(first, n, b, t, p, q, r, z) {
  if (z) {
    const $s = decideAt(true, first, b, q);
    switch ($s.tag) {
      case "None": { return None; }
      default: return Some(((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))($s.value));
    }
  } else {
}
  return Some(Fails);
}

function decide(cat, e) {
  const $s = decideAt(cat, e.first, reverseOnto(e.rest, Nil), e.test.bin);
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(((($sw) => {
  switch ($sw.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}))($s.value));
  }
}

function testInt(e) {
  return binInt(e.test.bin);
}

function part1$m$certify(cat, es) {
  return sumTried(testInt, (e) => decide(cat, e), es);
}

function shown(answer) {
  return showInt(answer.total);
}

function render(e) {
  return digitsText(numDigits(e.test)) + (":" + joinWith("", map((x) => " " + digitsText(numDigits(x)), Cons(e.first, e.rest))));
}

function guess(line) {
  const $s = stringSplit(line, ": ");
  switch ($s.tag) {
    case "Nil": { return MkEquation(numGuess(line), numGuess(""), Nil); }
    default: { let lhs = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return MkEquation(numGuess(line), numGuess(""), Nil); }
  default: return guessNums(numGuess(lhs), stringSplit($s$1.head, " "));
} }
  }
}

function guessNums(t, ws) {
  const $s = ws;
  switch ($s.tag) {
    case "Nil": { return MkEquation(t, numGuess(""), Nil); }
    default: return MkEquation(t, numGuess($s.head), map(numGuess, $s.tail));
  }
}

function report(cat, text) {
  return reportOn(cat, readBack(render, guess, text));
}

function reportOn(cat, read) {
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a list of equations (a number in digits, a colon, numbers one space apart, at least one)"; }
    default: { const $s$1 = part1$m$certify(cat, $s.value.items); switch ($s$1.tag) {
  case "None": { return "refused: a difference or quotient of the search failed its test"; }
  default: return showInt($s$1.value.total);
} }
  }
}

function nm(d, more) {
  return numOfDigits(d, more);
}

function eqn(t, f, r) {
  return MkEquation(t, f, r);
}

const e190 = ((($cse0) => MkEquation(numOfDigits(D1, Cons(D9, $cse0)), numOfDigits(D1, $cse0), Cons(numOfDigits(D1, Cons(D9, Nil)), Nil))))(Cons(D0, Nil));

const e3267 = ((($cse0) => MkEquation(numOfDigits(D3, Cons(D2, Cons(D6, $cse0))), numOfDigits(D8, Cons(D1, Nil)), Cons(numOfDigits(D4, Cons(D0, Nil)), Cons(numOfDigits(D2, $cse0), Nil)))))(Cons(D7, Nil));

const e83 = MkEquation(numOfDigits(D8, Cons(D3, Nil)), numOfDigits(D1, Cons(D7, Nil)), Cons(numOfDigits(D5, Nil), Nil));

const e156 = MkEquation(numOfDigits(D1, Cons(D5, Cons(D6, Nil))), numOfDigits(D1, Cons(D5, Nil)), Cons(numOfDigits(D6, Nil), Nil));

const e7290 = MkEquation(numOfDigits(D7, Cons(D2, Cons(D9, Cons(D0, Nil)))), numOfDigits(D6, Nil), Cons(numOfDigits(D8, Nil), Cons(numOfDigits(D6, Nil), Cons(numOfDigits(D1, Cons(D5, Nil)), Nil))));

const e161011 = MkEquation(numOfDigits(D1, Cons(D6, Cons(D1, Cons(D0, Cons(D1, Cons(D1, Nil)))))), numOfDigits(D1, Cons(D6, Nil)), Cons(numOfDigits(D1, Cons(D0, Nil)), Cons(numOfDigits(D1, Cons(D3, Nil)), Nil)));

const e192 = MkEquation(numOfDigits(D1, Cons(D9, Cons(D2, Nil))), numOfDigits(D1, Cons(D7, Nil)), Cons(numOfDigits(D8, Nil), Cons(numOfDigits(D1, Cons(D4, Nil)), Nil)));

const e21037 = MkEquation(numOfDigits(D2, Cons(D1, Cons(D0, Cons(D3, Cons(D7, Nil))))), numOfDigits(D9, Nil), Cons(numOfDigits(D7, Nil), Cons(numOfDigits(D1, Cons(D8, Nil)), Cons(numOfDigits(D1, Cons(D3, Nil)), Nil))));

const e292 = MkEquation(numOfDigits(D2, Cons(D9, Cons(D2, Nil))), numOfDigits(D1, Cons(D1, Nil)), Cons(numOfDigits(D6, Nil), Cons(numOfDigits(D1, Cons(D6, Nil)), Cons(numOfDigits(D2, Cons(D0, Nil)), Nil))));

const exampleEquations = Cons(e190, Cons(e3267, Cons(e83, Cons(e156, Cons(e7290, Cons(e161011, Cons(e192, Cons(e21037, Cons(e292, Nil)))))))));

const exampleLines = Cons("190: 10 19", Cons("3267: 81 40 27", Cons("83: 17 5", Cons("156: 15 6", Cons("7290: 6 8 6 15", Cons("161011: 16 10 13", Cons("192: 17 8 14", Cons("21037: 9 7 18 13", Cons("292: 11 6 16 20", Nil)))))))));

const exampleRead = MkRead(exampleEquations);

function v(x) {
  return intToNat(x);
}

function n1(d) {
  return numOfDigits(d, Nil);
}

function n2(d, e) {
  return numOfDigits(d, Cons(e, Nil));
}

function main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day07/input";
  }
}))(argv);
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(false, exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
main();
