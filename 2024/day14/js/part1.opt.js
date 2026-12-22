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

const MkRead = (items) => ({ tag: "MkRead", items });

const MkLanding = (rounds, at) => ({ tag: "MkLanding", rounds, at });

const Speed = "Speed";
const Onward = (tiles) => ({ tag: "Onward", tiles });
const Back = (tiles) => ({ tag: "Back", tiles });

const Robot = "Robot";
const MkRobot = (x, y, vx, vy) => ({ tag: "MkRobot", x, y, vx, vy });

const Tile = "Tile";
const MkTile = (x, y) => ({ tag: "MkTile", x, y });

const Low = { tag: "Low" };
const Middle = { tag: "Middle" };
const High = { tag: "High" };

const TopLeft = { tag: "TopLeft" };
const TopRight = { tag: "TopRight" };
const BottomLeft = { tag: "BottomLeft" };
const BottomRight = { tag: "BottomRight" };
const Between = { tag: "Between" };

const MkAnswer = (factor) => ({ tag: "MkAnswer", factor });

const MkLanded = (at) => ({ tag: "MkLanded", at });

const InArea = (area) => ({ tag: "InArea", area });
const Lost = (why) => ({ tag: "Lost", why });

const MkAreas = (areas) => ({ tag: "MkAreas", areas });
const NoAreas = (why) => ({ tag: "NoAreas", why });

const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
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

function abs(n) {
  return n < 0n ? 0n - n : n;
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

function dbl(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S(dbl($s.pred)));
  }
}

function iter(n, f, x) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return x; }
    default: return f(iter($s.pred, f, x));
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

function tallyBin($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = f; $p1 = rest; $p2 = f(x) ? inc(acc) : acc; continue; }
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

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(a, d) {
  return (d === 0n ? 0n : a % d) < 0n ? (d === 0n ? 0n : a % d) + abs(d) : d === 0n ? 0n : a % d;
}

function wrapUp(size, x) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(S(x), size) ? Z : S(x);
}

function wrapDown(size, x) {
  const $s = x;
  switch ($s.tag) {
    case "Z": { const $s$1 = size; switch ($s$1.tag) {
  case "Z": { return Z; }
  default: return $s$1.pred;
} }
    default: return $s.pred;
  }
}

function landsUp(size, n, x, q, r) {
  const a = binLeBy(r, size, true);
  const b = sumIs(add(x, n), mul(q, size), r);
  return a ? b : false;
}

function landsDown(size, n, x, q, r) {
  const a = binLeBy(r, size, true);
  const b = sumIs(add(r, n), mul(q, size), x);
  return a ? b : false;
}

function bitsUpTo($p0) {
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

function hintUp(size, n, x) {
  return hintUpBy(binInt(size), binInt(x) + binInt(n), bitsUpTo(add(size, n)));
}

function hintUpBy(size, far, fuel) {
  return MkLanding(binOfFuel(size === 0n ? 0n : far / size, fuel), binOfFuel(size === 0n ? 0n : far % size, fuel));
}

function hintDown(size, n, x) {
  return hintDownBy(binInt(size), binInt(x) - binInt(n), $n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(binInt(x) - binInt(n), binInt(size)), bitsUpTo(add(size, n)));
}

function hintDownBy(size, to, at, fuel) {
  return MkLanding(binOfFuel(((($a) => size === 0n ? 0n : $a / size))(at - to), fuel), binOfFuel(at, fuel));
}

function moved(size, v, x) {
  const $s = v;
  switch ($s.tag) {
    case "Onward": { return iter(numFrom(Z, numDigits($s.tiles)), (z) => wrapUp(size, z), x); }
    default: return iter(numFrom(Z, numDigits($s.tiles)), (z) => wrapDown(size, z), x);
  }
}

function second(w, h, vx, vy, t) {
  return MkTile(moved(w, vx, t.x), moved(h, vy, t.y));
}

function after(s, secs, r) {
  return iter(numFrom(Z, numDigits(secs)), (t) => second(numFrom(Z, numDigits(s.width)), numFrom(Z, numDigits(s.height)), r.vx, r.vy, t), MkTile(numFrom(Z, numDigits(r.x)), numFrom(Z, numDigits(r.y))));
}

function sideBy(low, mid) {
  return low ? Low : mid ? Middle : High;
}

function side(size, x) {
  return sideBy(natLeq(S(S(dbl(x))), size), $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(S(dbl(x)), size));
}

function Area$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "TopLeft": { const $s$1 = $b; switch ($s$1.tag) {
  case "TopLeft": { return true; }
  case "TopRight":
  case "BottomLeft":
  case "BottomRight":
  default: return false;
} }
    case "TopRight": { const $s$1 = $b; switch ($s$1.tag) {
  case "TopLeft": { return false; }
  case "TopRight": { return true; }
  case "BottomLeft":
  case "BottomRight":
  default: return false;
} }
    case "BottomLeft": { const $s$1 = $b; switch ($s$1.tag) {
  case "TopLeft":
  case "TopRight": { return false; }
  case "BottomLeft": { return true; }
  case "BottomRight":
  default: return false;
} }
    case "BottomRight": { const $s$1 = $b; switch ($s$1.tag) {
  case "TopLeft":
  case "TopRight":
  case "BottomLeft": { return false; }
  case "BottomRight": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "TopLeft":
  case "TopRight":
  case "BottomLeft":
  case "BottomRight": { return false; }
  default: return true;
} }
  }
}

function areaOf(x, y) {
  const $s = x;
  switch ($s.tag) {
    case "Low": { const $s$1 = y; switch ($s$1.tag) {
  case "Low": { return TopLeft; }
  case "Middle": { return Between; }
  default: return BottomLeft;
} }
    case "Middle": { return Between; }
    default: { const $s$1 = y; switch ($s$1.tag) {
  case "Low": { return TopRight; }
  case "Middle": { return Between; }
  default: return BottomRight;
} }
  }
}

function areaAt(w, h, t) {
  return areaOf(side(w, t.x), side(h, t.y));
}

function landAt(size, secs, v, x) {
  const $s = v;
  switch ($s.tag) {
    case "Onward": { let n = $s.tiles; return onward(size, x, mul(secs.bin, n.bin), hintUp(size.bin, mul(secs.bin, n.bin), x.bin)); }
    default: { let n = $s.tiles; return back(size, x, mul(secs.bin, n.bin), hintDown(size.bin, mul(secs.bin, n.bin), x.bin)); }
  }
}

function onward(size, x, m, l) {
  const r = l.at;
  const $s = decideBool(landsUp(size.bin, m, x.bin, l.rounds, r));
  switch ($s.tag) {
    case "Fails": { return None; }
    default: return Some(MkLanded(r));
  }
}

function back(size, x, m, l) {
  const r = l.at;
  const $s = decideBool(landsDown(size.bin, m, x.bin, l.rounds, r));
  switch ($s.tag) {
    case "Fails": { return None; }
    default: return Some(MkLanded(r));
  }
}

function sideBin(size, x) {
  const $cse0 = B1(x);
  return sideBy(binLeBy($cse0, size, true), binEq($cse0, size));
}

function place(w, h, secs, x, y, vx, vy) {
  const $s = decideBool(binLeBy(x.bin, w.bin, true));
  switch ($s.tag) {
    case "Fails": { return Lost("starts outside the space"); }
    default: { const $s$1 = decideBool(binLeBy(y.bin, h.bin, true)); switch ($s$1.tag) {
  case "Fails": { return Lost("starts outside the space"); }
  default: return placeBy(w, h, landAt(w, secs, vx, x), landAt(h, secs, vy, y));
} }
  }
}

function placeBy(w, h, onX, onY) {
  const $s = onX;
  switch ($s.tag) {
    case "None": { return Lost("has a proposed tile that failed its test"); }
    default: { const $s$1 = onY; switch ($s$1.tag) {
  case "None": { return Lost("has a proposed tile that failed its test"); }
  default: return InArea(areaOf(sideBin(w.bin, $s.value.at), sideBin(h.bin, $s$1.value.at)));
} }
  }
}

function placeAll($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let w = $p0;
    let h = $p1;
    let secs = $p2;
    let back = $p3;
    let xs = $p4;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return MkAreas(xs); }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = r; {
  let x = $v1.x;
  let y = $v1.y;
  let vx = $v1.vx;
  let vy = $v1.vy;
  let $v2 = place(w, h, secs, x, y, vx, vy);
  switch ($v2.tag) {
    case "Lost": { return NoAreas(robotText(MkRobot(x, y, vx, vy)) + (" " + $v2.why)); }
    default: { let a = $v2.area; $p0 = w; $p1 = h; $p2 = secs; $p3 = rest; $p4 = Cons(a, xs); continue; }
  }
} }
    }
  }
}

function countBin(a, xs) {
  return tallyBin((b) => Area$whas$wEq$m$eq(a, b), xs, BZ);
}

function factorBin(xs) {
  return mul(mul(countBin(TopLeft, xs), countBin(TopRight, xs)), mul(countBin(BottomLeft, xs), countBin(BottomRight, xs)));
}

function part1$m$certify(w, h, secs, rs) {
  const $s = placeAll(w, h, secs, reverseOnto(rs, Nil), Nil);
  switch ($s.tag) {
    case "NoAreas": { return Refused($s.why); }
    default: return part1$m$Certified(MkAnswer(factorBin($s.areas)));
  }
}

function speedText(v) {
  const $s = v;
  switch ($s.tag) {
    case "Onward": { return digitsText(numDigits($s.tiles)); }
    default: return "-" + digitsText(numDigits($s.tiles));
  }
}

function robotText(r) {
  return "p=" + (digitsText(numDigits(r.x)) + ("," + (digitsText(numDigits(r.y)) + (" v=" + (speedText(r.vx) + ("," + speedText(r.vy)))))));
}

function speedGuess(s) {
  return String$whas$wEq.eq(s.slice(Number(0n), Number(1n)), "-") ? Back(numGuess(s.slice(Number(1n), Number(BigInt(s.length))))) : Onward(numGuess(s));
}

function robotGuess(l) {
  return robotFrom(stringSplit(word(stringSplit(word(stringSplit(l, "="), 1n), " "), 0n), ","), stringSplit(word(stringSplit(l, "="), 2n), ","));
}

function robotFrom(p, v) {
  return MkRobot(numGuess(word(p, 0n)), numGuess(word(p, 1n)), speedGuess(word(v, 0n)), speedGuess(word(v, 1n)));
}

function report(w, h, secs, text) {
  const $s = readBack(robotText, robotGuess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a list of robots (p=x,y v=x,y on each line)"; }
    default: { const $s$1 = part1$m$certify(w, h, secs, $s.value.items); switch ($s$1.tag) {
  case "Refused": { return "refused: " + $s$1.why; }
  default: return showInt(binInt($s$1.answer.factor));
} }
  }
}

function n1(d) {
  return numOfDigits(d, Nil);
}

function n3(d, e, f) {
  return numOfDigits(d, Cons(e, Cons(f, Nil)));
}

const realWidth = n3(D1, D0, D1);

const realHeight = n3(D1, D0, D3);

const hundred = n3(D1, D0, D0);

function tile(x, y) {
  return MkTile(intToNat(x), intToNat(y));
}

const walker = MkRobot(numOfDigits(D2, Nil), numOfDigits(D4, Nil), Onward(numOfDigits(D2, Nil)), Back(numOfDigits(D3, Nil)));

const pictured = Cons(tile(6n, 0n), Cons(tile(6n, 0n), Cons(tile(9n, 0n), Cons(tile(0n, 2n), Cons(tile(1n, 3n), Cons(tile(2n, 3n), Cons(tile(5n, 4n), Cons(tile(3n, 5n), Cons(tile(4n, 5n), Cons(tile(4n, 5n), Cons(tile(1n, 6n), Cons(tile(6n, 6n), Nil))))))))))));

const picturedAreas = map((t) => areaAt(intToNat(11n), intToNat(7n), t), pictured);

function argument(ws, i, usual) {
  return argumentBy(word(ws, i), usual);
}

function argumentBy(s, usual) {
  return String$whas$wEq.eq(s, "") ? Some(usual) : String$whas$wEq.eq(digitsText(numDigits(numGuess(s))), s) ? Some(numGuess(s)) : None;
}

function main() {
  const given = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day14/input";
  }
}))(given);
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
  const text = exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: the width is not a number"; }
    default: { let w = $sw.value; {
  const $sw = argument(given, 2n, realHeight);
  switch ($sw.tag) {
    case "None": { return "refused: the height is not a number"; }
    default: { let h = $sw.value; {
  const $sw = argument(given, 3n, hundred);
  switch ($sw.tag) {
    case "None": { return "refused: the seconds are not a number"; }
    default: { let secs = $sw.value; return report(w, h, secs, text); }
  }
} }
  }
} }
  }
}))(argument(given, 1n, realWidth)));
  return {};
}
main();
