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

const KeyString = { tag: "KeyString" };

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const Clear = { tag: "Clear" };
const By = (a, b) => ({ tag: "By", a, b });

const MkAnt = (at, what) => ({ tag: "MkAnt", at, what });

const part2$m$MkAnswer = (n) => ({ tag: "part2.MkAnswer", n });

const part2$m$Certified = (answer) => ({ tag: "part2.Certified", answer });
const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });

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

function arrayGet(a, i) {
  return i >= 0n && Number(i) < a.length ? Some(a[Number(i)]) : None;
}

const String$whas$wHashKey = { keyIs: () => KeyString };

function hashMapGet($d$HashKey$K, m, k) {
  return m.has(k) ? Some(m.get(k)) : None;
}

function hashMapKeys($d$HashKey$K, m) {
  const xs = ((($x1, $x2, $x3) => {
  let $x4 = $x2;
  $x1.forEach(($x5, $x6) => {
  $x4 = $x3($x4, $x6);
});
  return $x4;
}))(m, Nil, (acc, k) => Cons(k, acc));
  return reverseOnto(xs, Nil);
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

function nth2(g, r, c) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth((((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o)))($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, r)), c);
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
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.r, q.r) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.c, q.c) : false;
}

function atPos(g, p) {
  return nth2(g, p.r, p.c);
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

function widest(g) {
  const $s = g;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return maxN(lengthNat($s.head), widest($s.tail));
  }
}

function ring(a, b, c, d, e, f, g, h) {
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
  case "Nil": { $p0 = t; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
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

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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

function antenna(x) {
  const a = String$whas$wEq.eq(x, ".");
  return a ? false : true;
}

function allowed(x) {
  return String$whas$wEq.eq(x, ".") ? true : String$whas$wEq.eq(x, "_") ? false : isAlphaNum(x);
}

function rowAllowed($p0) {
  while (true) {
    let row = $p0;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (allowed(x)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function gridAllowed($p0) {
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let row = $v.head; let rest = $v.tail; if (rowAllowed(row)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function sameFrequency(oa, ob) {
  const $s = oa;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let u = $s.value; const $s$1 = ob; switch ($s$1.tag) {
  case "None": { return false; }
  default: { let v = $s$1.value; return antenna(u) ? antenna(v) ? String$whas$wEq.eq(u, v) : false : false; }
} }
  }
}

function posOf(r, c) {
  return MkPos(intToNat(r), intToNat(c));
}

function markedCell(x) {
  const $s = x.label;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Clear": { return false; }
  default: return true;
} }
  }
}

function markedAt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return markedCell($s.value);
  }
}

function tag(g) {
  return (p) => MkAnt(p, atPos(g, p));
}

function antsOf(g) {
  return map(tag(g), whereFrom(antenna, Z, g));
}

function marksCount(lg) {
  return countPasses((x, ns) => markedCell(x), lg);
}

function places($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ps = $p0;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let q = $v.head; let rest = $v.tail; let $n = Cons(posOf(q[0], q[1]), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

const twoA = map(charsOf, Cons("..........", Cons("..........", Cons("..........", Cons("....a.....", Cons("..........", Cons(".....a....", Cons("..........", Cons("..........", Cons("..........", Cons("..........", Nil)))))))))));

const twoAnts = places(Cons([3n, 4n], Cons([5n, 5n], Nil)));

const threeA = map(charsOf, Cons("..........", Cons("..........", Cons("..........", Cons("....a.....", Cons("........a.", Cons(".....a....", Cons("..........", Cons("......A...", Cons("..........", Cons("..........", Nil)))))))))));

const threeAnts = places(Cons([3n, 4n], Cons([4n, 8n], Cons([5n, 5n], Cons([7n, 6n], Nil)))));

const farApart = map(charsOf, Cons("a......", Cons(".......", Cons(".......", Cons("...a...", Cons(".......", Cons(".......", Cons(".......", Nil))))))));

const farAnts = places(Cons([0n, 0n], Cons([3n, 3n], Nil)));

const example = map(charsOf, Cons("............", Cons("........0...", Cons(".....0......", Cons(".......0....", Cons("....0.......", Cons("......A.....", Cons("............", Cons("............", Cons("........A...", Cons(".........A..", Cons("............", Cons("............", Nil)))))))))))));

const exampleAnts = places(Cons([1n, 8n], Cons([2n, 5n], Cons([3n, 7n], Cons([4n, 4n], Cons([5n, 6n], Cons([8n, 8n], Cons([9n, 9n], Nil))))))));

function part2$m$gcd($p0, $p1) {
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

function absI(a) {
  return a < 0n ? 0n - a : a;
}

function inBox(r, c, rows, wide) {
  return r >= 0n && r < rows && c >= 0n && c < wide;
}

function markAt(rows, r, c, m) {
  const $s = arrayGet(rows, r);
  switch ($s.tag) {
    case "None": { return false; }
    default: {
  const $x1 = $s.value;
  const $x2 = c;
  const $x3 = m;
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}
  }
}

function part2$m$hintOf(g) {
  const rows = [];
  const groups = new Map();
  const antR = [];
  const antC = [];
  let r = 0n;
  let wide = 0n;
  {
    let $forcur = g;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        let c = 0n;
        const marks = [];
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const x = $forcur.head;
            $forcur = $forcur.tail;
            {
              {
                const $x1 = marks;
                const $x2 = Clear;
                $x1.push($x2);
              }
              if (antenna(x)) {
                const k = BigInt(antR.length);
                {
                  const $x1 = antR;
                  const $x2 = r;
                  $x1.push($x2);
                }
                {
                  const $x1 = antC;
                  const $x2 = c;
                  $x1.push($x2);
                }
                {
                  const $s = hashMapGet(String$whas$wHashKey, groups, x);
                  if ($s.tag === "None") {
                    const ks = [];
                    {
                      const $x1 = ks;
                      const $x2 = k;
                      $x1.push($x2);
                    }
                    {
                      const $x1 = groups;
                      const $x2 = x;
                      const $x3 = ks;
                      $x1.set($x2, $x3);
                    }
                  } else {
                    {
                      const ks = $s.value;
                      {
                        const $x1 = ks;
                        const $x2 = k;
                        $x1.push($x2);
                      }
                    }
                  }
                }
              } else {
}
              c = c + 1n;
            }
          }
        }
        if (c > wide) {
          wide = c;
        } else {
}
        {
          const $x1 = rows;
          const $x2 = marks;
          $x1.push($x2);
        }
        r = r + 1n;
      }
    }
  }
  const height = r;
  {
    let $forcur = hashMapKeys(String$whas$wHashKey, groups);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const f = $forcur.head;
      $forcur = $forcur.tail;
      {
        const ks = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return []; }
    default: return $sw.value;
  }
}))(hashMapGet(String$whas$wHashKey, groups, f));
        const n = BigInt(ks.length);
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
            {
              let j = i + 1n;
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
                const ka = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return $sw.value;
  }
}))(arrayGet(ks, i));
                const kb = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return $sw.value;
  }
}))(arrayGet(ks, j));
                const ar = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return $sw.value;
  }
}))(arrayGet(antR, ka));
                const ac = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return $sw.value;
  }
}))(arrayGet(antC, ka));
                const br = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return $sw.value;
  }
}))(arrayGet(antR, kb));
                const bc = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: return $sw.value;
  }
}))(arrayGet(antC, kb));
                const steps = part2$m$gcd(absI(br - ar), absI(bc - ac));
                const sr = ((($a) => steps === 0n ? 0n : $a / steps))(br - ar);
                const sc = ((($a) => steps === 0n ? 0n : $a / steps))(bc - ac);
                const m = By(posOf(ar, ac), posOf(br, bc));
                let pr = ar;
                let pc = ac;
                while (true) {
                  if (!inBox(pr - sr, pc - sc, height, wide)) {
                    break;
                  } else {
}
                  pr = pr - sr;
                  pc = pc - sc;
                }
                while (true) {
                  if (!inBox(pr, pc, height, wide)) {
                    break;
                  } else {
}
                  markAt(rows, pr, pc, m);
                  pr = pr + sr;
                  pc = pc + sc;
                }
              }
            }
          }
        }
      }
    }
  }
  let out = Nil;
  {
    let i = BigInt(rows.length) - 1n;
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
      const marks = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return []; }
    default: return $sw.value;
  }
}))(arrayGet(rows, i));
      let line = Nil;
      {
        let j = BigInt(marks.length) - 1n;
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
          line = Cons(((($sw) => {
  switch ($sw.tag) {
    case "None": { return Clear; }
    default: return $sw.value;
  }
}))(arrayGet(marks, j)), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return out;
}

function lineBin(pr, pc, ar, ac, br, bc) {
  return binEq(add(add(mul(pr, ac), mul(ar, bc)), mul(br, pc)), add(add(mul(ar, pc), mul(pr, bc)), mul(br, ac)));
}

function inLineBin(p, a, b) {
  return lineBin(natBinOnto(p.r, BZ), natBinOnto(p.c, BZ), natBinOnto(a.r, BZ), natBinOnto(a.c, BZ), natBinOnto(b.r, BZ), natBinOnto(b.c, BZ));
}

function part2$m$pairMeets(g, p, a, b) {
  return sameFrequency(atPos(g, a), atPos(g, b)) ? posEq(a, b) ? false : inLineBin(p, a, b) : false;
}

function part2$m$markOk(g, r, c, x) {
  const $s = x.label;
  switch ($s.tag) {
    case "None": { return true; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Clear": { return true; }
  default: return part2$m$pairMeets(g, MkPos(r, c), $s$1.a, $s$1.b);
} }
  }
}

function part2$m$marksOk(g) {
  return (r, c, x) => part2$m$markOk(g, r, c, x);
}

function rowsAll($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let t = $p0;
    let rows = $p1;
    let x = $p2;
    let y = $p3;
    let acB = $p4;
    let bcB = $p5;
    let di = $p6;
    let dd = $p7;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let row = $v.head; let rest = $v.tail; if (t(row, x, y, di)) {
  $p0 = t;
  $p1 = rest;
  $p2 = add(bcB, x);
  $p3 = add(acB, y);
  $p4 = acB;
  $p5 = bcB;
  $p6 = di + dd;
  $p7 = dd;
  continue;
} else {
  return false;
} }
    }
  }
}

function zeroRow(row, x, y, di) {
  return binEq(x, y) ? allOk(markedAt, row) : true;
}

function lands(row, q, zero) {
  return zero ? markedAt($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(row, q)) : true;
}

function hinted(row, x, y, dB, q, s) {
  return sumIs(x, add(y, mul(natBinOnto(q, BZ), dB)), s) ? binLeBy(s, dB, true) ? lands(row, q, binEq(s, BZ)) : false : false;
}

const fuel64 = intToNat(64n);

function hintedAt(row, x, y, dB, di, dI) {
  return hinted(row, x, y, dB, intToNat(dI === 0n ? 0n : di / dI), binOfFuel(dI === 0n ? 0n : di % dI, fuel64));
}

function succRow(row, x, y, dB, wd, dI, di) {
  return binLeBy(x, y, true) ? true : binLeBy(add(y, wd), x, false) ? true : hintedAt(row, x, y, dB, di, dI);
}

function succTest(dB, wd, dI) {
  return (row, x, y, di) => succRow(row, x, y, dB, wd, dI, di);
}

function walkBy(lg, wB, d, arB, acB, brB, bcB) {
  const $s = d;
  switch ($s.tag) {
    case "Z": { return rowsAll(zeroRow, lg, mul(brB, acB), mul(arB, bcB), acB, bcB, 0n, 0n); }
    default: return walkSucc(lg, wB, natBinOnto(S($s.pred), BZ), arB, acB, brB, bcB);
  }
}

function walkSucc(lg, wB, dB, arB, acB, brB, bcB) {
  return rowsAll(succTest(dB, mul(wB, dB), binInt(dB)), lg, mul(brB, acB), mul(arB, bcB), acB, bcB, binInt(brB) * binInt(acB) - binInt(arB) * binInt(bcB), binInt(bcB) - binInt(acB));
}

function walkFrom(lg, wB, ar, ac, br, bc) {
  return walkBy(lg, wB, natSub(br, ar), natBinOnto(ar, BZ), natBinOnto(ac, BZ), natBinOnto(br, BZ), natBinOnto(bc, BZ));
}

function lineCovered(lg, wB, a, b) {
  const ar = a.r;
  const ac = a.c;
  const br = b.r;
  const bc = b.c;
  return natLeq(ar, br) ? walkFrom(lg, wB, ar, ac, br, bc) : walkFrom(lg, wB, br, bc, ar, ac);
}

function part2$m$apartCovered(lg, wB, same, a, b) {
  return same ? true : lineCovered(lg, wB, a, b);
}

function part2$m$covered(lg, wB, sf, a, b) {
  return sf ? part2$m$apartCovered(lg, wB, posEq(a, b), a, b) : true;
}

function part2$m$pairCovered(lg, wB, x, y) {
  return part2$m$covered(lg, wB, sameFrequency(x.what, y.what), x.at, y.at);
}

function part2$m$pairsCovered(lg, wB) {
  return (x, y) => part2$m$pairCovered(lg, wB, x, y);
}

function part2$m$certify(g, h) {
  return certifyLaid(g, labelGrid(g, h));
}

function certifyLaid(g, lg) {
  return part2$m$certifyOn(g, lg, antsOf(g), natBinOnto(widest(lg), BZ));
}

function part2$m$certifyOn(g, lg, ants, wB) {
  return whenTrue(gridIx(part2$m$marksOk(g), lg), (ok1) => whenTrue(crossAll(part2$m$pairsCovered(lg, wB), ants, ants), (ok2) => part2$m$Certified(part2$m$MkAnswer(marksCount(lg))), part2$m$Refused("a place on the line of a pair of antennas is not marked")), part2$m$Refused("a mark's pair is not in line with it"));
}

function part2$m$report(lines) {
  const g = map(charsOf, lines);
  if (!gridAllowed(g)) {
    return "refused: a character of the map is neither '.', a letter nor a digit";
  } else {
}
  const $s = part2$m$certify(g, part2$m$hintOf(g));
  switch ($s.tag) {
    case "part2.Refused": { return "refused: " + $s.why; }
    default: return showInt($s.answer.n);
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day08/input";
  }
}))(args());
  const txt = readText(path);
  if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(txt)) {
    {
      const $v = "refused: cannot read " + path;
      console.log(typeof $v === "bigint" ? $v.toString() : $v);
    }
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}

const tMap = map(charsOf, Cons("T.........", Cons("...T......", Cons(".T........", Cons("..........", Cons("..........", Cons("..........", Cons("..........", Cons("..........", Cons("..........", Cons("..........", Nil)))))))))));

const tAnts = places(Cons([0n, 0n], Cons([1n, 3n], Cons([2n, 1n], Nil))));

const diagonal = map(charsOf, Cons("a..", Cons("...", Cons("..a", Nil))));

const diagonalAnts = places(Cons([0n, 0n], Cons([2n, 2n], Nil)));
part2$m$main();
