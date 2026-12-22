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

const Onward = (tiles) => ({ tag: "Onward", tiles });
const Back = (tiles) => ({ tag: "Back", tiles });

const MkRobot = (x, y, vx, vy) => ({ tag: "MkRobot", x, y, vx, vy });

const MkTile = (x, y) => ({ tag: "MkTile", x, y });

const Low = { tag: "Low" };
const Middle = { tag: "Middle" };
const High = { tag: "High" };

const TopLeft = { tag: "TopLeft" };
const TopRight = { tag: "TopRight" };
const BottomLeft = { tag: "BottomLeft" };
const BottomRight = { tag: "BottomRight" };
const Between = { tag: "Between" };

const part2$m$MkAnswer = (seconds) => ({ tag: "part2.MkAnswer", seconds });

const First = (answer) => ({ tag: "First", answer });
const NotEver = { tag: "NotEver" };
const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });

const MkWalk = (v, x) => ({ tag: "MkWalk", v, x });

const Quiet = { tag: "Quiet" };
const Busy = (xs) => ({ tag: "Busy", xs });

const NoDay = { tag: "NoDay" };
const Day = (verdict, more) => ({ tag: "Day", verdict, more });

const MkHint = (rounds, at, cuts) => ({ tag: "MkHint", rounds, at, cuts });

const MkNow = (verdict, more) => ({ tag: "MkNow", verdict, more });

const MkCorner = (left, top) => ({ tag: "MkCorner", left, top });

const MkShown = { tag: "MkShown" };

const MkAxisHint = (cuts, hints) => ({ tag: "MkAxisHint", cuts, hints });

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

function abs(n) {
  return n < 0n ? 0n - n : n;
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
      {
        const $x1 = a;
        const $x2 = x;
        $x1.push($x2);
      }
    }
  }
  return a;
}

function arrayGetOr(a, i, d) {
  return i >= 0n && Number(i) < a.length ? a[Number(i)] : d;
}

function arraySet(a, i, x) {
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
      return true;
    } else {
}
    return false;
  }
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
        {
          const $x1 = a;
          const $x2 = x;
          $x1.push($x2);
        }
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
      acc = ((($x2, $x4) => $x2 >= 0n && Number($x2) < a.length ? Cons(a[Number($x2)], acc) : $x4))(i, acc);
    }
  }
  return acc;
}

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(a, d) {
  return (d === 0n ? 0n : a % d) < 0n ? (d === 0n ? 0n : a % d) + abs(d) : d === 0n ? 0n : a % d;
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

function dbl(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S(dbl($s.pred)));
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

function tally(f, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return succIf(f($s.head), tally(f, $s.tail));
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

function inSpan(l, k, x) {
  return natLeq(l, x) ? (((b) => natLeq(S(x), b)))(natAdd(l, k)) : false;
}

function inRange(a, b, x) {
  return binLeBy(a, x, false) ? binLeBy(x, b, true) : false;
}

function fewIn(n, xs, a, b) {
  const a$1 = B0(tallyBin((x) => inRange(a, b, x), xs, BZ));
  return binLeBy(a$1, n, false);
}

function coverOk($p0, $p1, $p2, $p3, $p4, $p5) {
  while (true) {
    let w = $p0;
    let k = $p1;
    let n = $p2;
    let xs = $p3;
    let from = $p4;
    let cuts = $p5;
    let $v = cuts;
    switch ($v.tag) {
      case "Nil": { return binLeBy(w, from, false); }
      default: { let c = $v.head; let rest = $v.tail; if (fewIn(n, xs, from, add(c, k))) {
  $p0 = w;
  $p1 = k;
  $p2 = n;
  $p3 = xs;
  $p4 = inc(c);
  $p5 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function someBelow($p0, $p1) {
  while (true) {
    let g = $p0;
    let n = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return false; }
      default: { let k = $v.pred; if (g(k)) {
  return true;
} else {
  $p0 = g;
  $p1 = k;
  continue;
} }
    }
  }
}

function decideBelow(n, d) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Fails; }
    default: { let k = $s.pred; const $s$1 = d(k); switch ($s$1.tag) {
  case "Passes": { return Passes; }
  default: { const more = decideBelow(k, d); const $s$2 = more; switch ($s$2.tag) {
  case "Passes": { return Passes; }
  default: return Fails;
} }
} }
  }
}

function sideBy(low, mid) {
  return low ? Low : mid ? Middle : High;
}

function side(size, x) {
  return sideBy(natLeq(S(S(dbl(x))), size), $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(S(dbl(x)), size));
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

function inBox(l, bw, t, bh, z) {
  return inSpan(l, bw, z.x) ? inSpan(t, bh, z.y) : false;
}

function crowded(w, h, n, ts, l, t) {
  const m = tally((z) => inBox(l, third(w), t, third(h), z), ts);
  const b = dbl(m);
  return natLeq(S(n), b);
}

function xWalk(r) {
  return MkWalk(r.vx, r.x);
}

function yWalk(r) {
  return MkWalk(r.vy, r.y);
}

function stepsTo(size, k, x, q, y) {
  const $s = k.v;
  switch ($s.tag) {
    case "Onward": { return landsUp(size, $s.tiles.bin, x, q, y); }
    default: return landsDown(size, $s.tiles.bin, x, q, y);
  }
}

function stepOk($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let size = $p0;
    let ks = $p1;
    let xs = $p2;
    let qs = $p3;
    let ys = $p4;
    let $v = ks;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let k = $v.head; let kt = $v.tail; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let x = $v1.head; let xt = $v1.tail; let $v2 = qs; switch ($v2.tag) {
  case "Nil": { return false; }
  default: { let q = $v2.head; let qt = $v2.tail; let $v3 = ys; switch ($v3.tag) {
  case "Nil": { return false; }
  default: { let y = $v3.head; let yt = $v3.tail; if (stepsTo(size, k, x, q, y)) {
  $p0 = size;
  $p1 = kt;
  $p2 = xt;
  $p3 = qt;
  $p4 = yt;
  continue;
} else {
  return false;
} }
} }
} }
} }
    }
  }
}

function startsIn($p0, $p1) {
  while (true) {
    let size = $p0;
    let ks = $p1;
    let $v = ks;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let k = $v.head; let rest = $v.tail; if (binLeBy(k.x.bin, size, true)) {
  $p0 = size;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function judge(size, xs, k, n, cuts) {
  const $s = decideBool(coverOk(size.bin, k, n, xs, BZ, cuts));
  switch ($s.tag) {
    case "Passes": { return Quiet; }
    default: return Busy(xs);
  }
}

function daysOf(size, ks, m, xs, k, n, cuts, hints) {
  const $s = m;
  switch ($s.tag) {
    case "Z": { return Some(Day(judge(size, xs, k, n, cuts), NoDay)); }
    default: { const $s$1 = hints; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let hint = $s$1.head; const ys = hint.at; const $s$2 = decideBool(stepOk(size.bin, ks, xs, hint.rounds, ys)); switch ($s$2.tag) {
  case "Fails": { return None; }
  default: return dayBefore(judge(size, xs, k, n, cuts), daysOf(size, ks, $s.pred, ys, k, n, hint.cuts, $s$1.tail));
} }
} }
  }
}

function dayBefore(v, more) {
  const $s = more;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(Day(v, $s.value));
  }
}

function next(now, first) {
  const $s = now.more;
  switch ($s.tag) {
    case "Day": { return MkNow($s.verdict, $s.more); }
    default: return MkNow(first.verdict, first.more);
  }
}

function tilesOf($p0, $p1) {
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
      default: { let x = $v.head; let xt = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let y = $v1.head; let yt = $v1.tail; let $n = Cons(MkTile(toNat(x), toNat(y)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xt; $p1 = yt; continue; }
} }
    }
  }
}

function cornerOk(w, h, n, ts, l, t, bw, bh) {
  const a = natLeq(S(l), w);
  const b = (((a) => (((b) => a ? b : false))(binLeBy(n, B0(tallyBin((z) => inBox(l, bw, t, bh, z), ts, BZ)), true))))(natLeq(S(t), h));
  return a ? b : false;
}

function tryCorner(w, h, n, ts, c) {
  const $s = decideBool(cornerOk(w, h, n, ts, c.left, c.top, third(w), third(h)));
  switch ($s.tag) {
    case "Passes": { return Some(MkShown); }
    default: return None;
  }
}

function inColumns(l, bw, z) {
  return inSpan(l, bw, z.x);
}

function tryColumns(w, h, n, ts, l) {
  const $s = decideBool((((b) => natLeq(S(n), b)))(dbl(tally((z) => inColumns(l, third(w), z), ts))));
  switch ($s.tag) {
    case "Passes": { return decideBool(someBelow((t) => crowded(w, h, n, ts, l, t), h)); }
    default: return Fails;
  }
}

function tryAll(w, h, n, ts) {
  return decideBelow(w, (l) => tryColumns(w, h, n, ts, l));
}

function look(w, h, rs, n, ts, c) {
  const $s = tryCorner(numFrom(Z, numDigits(w)), numFrom(Z, numDigits(h)), n, ts, c);
  switch ($s.tag) {
    case "Some": { return Passes; }
    default: { const $s$1 = tryAll(numFrom(Z, numDigits(w)), numFrom(Z, numDigits(h)), lengthNat(rs), ts); switch ($s$1.tag) {
  case "Passes": { return Passes; }
  default: return Fails;
} }
  }
}

function firstCorner(cs) {
  const $s = cs;
  switch ($s.tag) {
    case "Nil": { return MkCorner(Z, Z); }
    default: return $s.head;
  }
}

function search($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7, $p8, $p9, $p10) {
  while (true) {
    let w = $p0;
    let h = $p1;
    let rs = $p2;
    let n = $p3;
    let f = $p4;
    let t = $p5;
    let nx = $p6;
    let ny = $p7;
    let fx = $p8;
    let fy = $p9;
    let corners = $p10;
    let $v = f;
    switch ($v.tag) {
      case "Z": { return NotEver; }
      default: { let g = $v.pred; let $v1 = nx; {
  let vx = $v1.verdict;
  let $v2 = vx;
  switch ($v2.tag) {
    case "Quiet": { $p0 = w; $p1 = h; $p2 = rs; $p3 = n; $p4 = g; $p5 = S(t); $p6 = next(nx, fx); $p7 = next(ny, fy); $p8 = fx; $p9 = fy; $p10 = corners; continue; }
    default: { let xs = $v2.xs; let $v3 = ny; {
  let vy = $v3.verdict;
  let $v4 = vy;
  switch ($v4.tag) {
    case "Quiet": { $p0 = w; $p1 = h; $p2 = rs; $p3 = n; $p4 = g; $p5 = S(t); $p6 = next(nx, fx); $p7 = next(ny, fy); $p8 = fx; $p9 = fy; $p10 = corners; continue; }
    default: { let ys = $v4.xs; let $v5 = look(w, h, rs, n, tilesOf(xs, ys), firstCorner(corners)); switch ($v5.tag) {
  case "Passes": { return First(part2$m$MkAnswer(t)); }
  default: { $p0 = w; $p1 = h; $p2 = rs; $p3 = n; $p4 = g; $p5 = S(t); $p6 = next(nx, fx); $p7 = next(ny, fy); $p8 = fx; $p9 = fy; $p10 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(corners); continue; }
} }
  }
} }
  }
} }
    }
  }
}

function axis(size, ks, n, hint, m) {
  const $s = m;
  switch ($s.tag) {
    case "Z": { return None; }
    default: return axisNow(daysOf(size, ks, $s.pred, map((k) => k.x.bin, ks), natBinOnto(third(numFrom(Z, numDigits(size))), BZ), n, hint.cuts, hint.hints));
  }
}

function axisNow(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let d = $s.value; return Some(MkNow(d.verdict, d.more)); }
  }
}

function part2$m$certify(w, h, rs, hintX, hintY, corners) {
  const $s = decideBool(startsIn(w.bin, map(xWalk, rs)));
  switch ($s.tag) {
    case "Fails": { return part2$m$Refused(outside(w.bin, h.bin, rs)); }
    default: { const $s$1 = decideBool(startsIn(h.bin, map(yWalk, rs))); switch ($s$1.tag) {
  case "Fails": { return part2$m$Refused(outside(w.bin, h.bin, rs)); }
  default: return certifyIn(w, h, rs, natBinOnto(lengthNat(rs), BZ), hintX, hintY, corners, natMul(numFrom(Z, numDigits(w)), numFrom(Z, numDigits(h))));
} }
  }
}

function certifyIn(w, h, rs, n, hintX, hintY, corners, all) {
  const $s = all;
  switch ($s.tag) {
    case "Z": { return part2$m$Refused("the space has no tiles"); }
    default: { const $s$1 = axis(w, map(xWalk, rs), n, hintX, numFrom(Z, numDigits(w))); switch ($s$1.tag) {
  case "None": { return part2$m$Refused("a proposed column failed its test"); }
  default: { let nx = $s$1.value; const $s$2 = axis(h, map(yWalk, rs), n, hintY, numFrom(Z, numDigits(h))); switch ($s$2.tag) {
  case "None": { return part2$m$Refused("a proposed row failed its test"); }
  default: { let ny = $s$2.value; return search(w, h, rs, n, S($s.pred), Z, nx, ny, nx, ny, corners); }
} }
} }
  }
}

function outside($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let h = $p1;
    let rs = $p2;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return "a robot starts outside the space"; }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = r; {
  let x = $v1.x;
  let y = $v1.y;
  let vx = $v1.vx;
  let vy = $v1.vy;
  if ((((a) => (((b) => a ? b : false))(binLeBy(y.bin, h, true))))(binLeBy(x.bin, w, true))) {
    $p0 = w;
    $p1 = h;
    $p2 = rest;
    continue;
  } else {
    return robotText(MkRobot(x, y, vx, vy)) + " starts outside the space";
  }
} }
    }
  }
}

function part2$m$shown(a) {
  return showInt(natToIntAcc(a.seconds, 0n));
}

function speedInt(v) {
  const $s = v;
  switch ($s.tag) {
    case "Onward": { return binInt($s.tiles.bin); }
    default: return 0n - binInt($s.tiles.bin);
  }
}

function roundsOf(size, v, x, y) {
  return size <= 0n ? 0n : v >= 0n ? ((($a) => size === 0n ? 0n : $a / size))(x + v) : ((($a) => size === 0n ? 0n : $a / size))(y - v - x);
}

function binOf(n) {
  return binOfFuel(n, bits(n, 1n, Z));
}

function bits($p0, $p1, $p2) {
  while (true) {
    let n = $p0;
    let top = $p1;
    let acc = $p2;
    if (top > n) {
      return acc;
    } else {
      $p0 = n;
      $p1 = top * 2n;
      $p2 = S(acc);
      continue;
    }
  }
}

function hintsOf(size, ks, busy) {
  const speeds = arrayFromList(map((k) => speedInt(k.v), ks));
  const at = arrayFromList(map((k) => binInt(k.x.bin), ks));
  const n = BigInt(speeds.length);
  const k = size / 3n;
  const bins = [];
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < size + 2n))) {
        break;
      } else {
}
      {
        const x = binOf(i);
        ((($x1, $x2) => {
  $x1.push($x2);
}))(bins, x);
      }
    }
  }
  const out = [];
  let start = Nil;
  {
    let a = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        a = a + 1n;
      } else {
}
      $forfirst = false;
      if (!((a < size))) {
        break;
      } else {
}
      let $sh11_rounds = Nil;
      let places = Nil;
      if (a > 0n) {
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
            const x = arrayGetOr(at, i, 0n);
            const v = arrayGetOr(speeds, i, 0n);
            const y = $n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(x + v, size);
            const q = roundsOf(size, v, x, y);
            {
              const $x1 = at;
              const $x2 = i;
              const $x3 = y;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            places = Cons(arrayGetOr(bins, y, BZ), places);
            $sh11_rounds = Cons(q < size ? arrayGetOr(bins, q, BZ) : binOf(q), $sh11_rounds);
          }
        }
      } else {
}
      const $sh13_count = arrayFill(size + 1n, 0n);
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
          const x = arrayGetOr(at, i, 0n);
          {
            const i = x + 1n;
            (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))($sh13_count, i, x)))(arrayGetOr($sh13_count, x + 1n, 0n) + 1n);
          }
        }
      }
      {
        let i = 1n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            i = i + 1n;
          } else {
}
          $forfirst = false;
          if (!((i <= size))) {
            break;
          } else {
}
          {
            const x = arrayGetOr($sh13_count, i, 0n) + arrayGetOr($sh13_count, i - 1n, 0n);
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))($sh13_count, i, x);
          }
        }
      }
      const links = [];
      let from = 0n;
      let c = 0n;
      let open = true;
      while (true) {
        if (!((open && from < size))) {
          break;
        } else {
}
        const before = arrayGetOr($sh13_count, from, 0n);
        c = from;
        while (true) {
          if (!((c < size && 2n * (arrayGetOr($sh13_count, c + k, n) - before) <= n))) {
            break;
          } else {
}
          c = c + 1n;
        }
        if (c === from) {
          open = false;
        } else {
          {
            const x = arrayGetOr(bins, c - 1n, BZ);
            ((($x1, $x2) => {
  $x1.push($x2);
}))(links, x);
          }
          from = c;
        }
      }
      arraySet(busy, a, !open);
      const cuts = open ? arrayToList(links) : Nil;
      if (a === 0n) {
        start = cuts;
      } else {
        {
          const $x1 = out;
          const $x2 = MkHint($sh11_rounds, places, cuts);
          $x1.push($x2);
        }
      }
    }
  }
  return MkAxisHint(start, arrayToList(out));
}

function cornersOf(w, h, xs, ys, busyX, busyY) {
  const x0 = arrayFromList(map((k) => binInt(k.x.bin), xs));
  const y0 = arrayFromList(map((k) => binInt(k.x.bin), ys));
  const vx = arrayFromList(map((k) => speedInt(k.v), xs));
  const vy = arrayFromList(map((k) => speedInt(k.v), ys));
  const n = BigInt(x0.length);
  const bw = w / 3n;
  const bh = h / 3n;
  const out = [];
  let found = false;
  {
    let t = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        t = t + 1n;
      } else {
}
      $forfirst = false;
      if (!((t < w * h && !found))) {
        break;
      } else {
}
      if (arrayGetOr(busyX, ((($a) => w === 0n ? 0n : $a % w))(t), false) && arrayGetOr(busyY, ((($a) => h === 0n ? 0n : $a % h))(t), false)) {
        const $sh16_sum = arrayFill((w + 1n) * (h + 1n), 0n);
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
            const c = ($n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(arrayGetOr(y0, i, 0n) + t * arrayGetOr(vy, i, 0n), h) + 1n) * (w + 1n) + $n$d$n$d$d$n$d$n$d$dlib$dint$m$emod(arrayGetOr(x0, i, 0n) + t * arrayGetOr(vx, i, 0n), w) + 1n;
            {
              const x = arrayGetOr($sh16_sum, c, 0n) + 1n;
              ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))($sh16_sum, c, x);
            }
          }
        }
        {
          let r = 1n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              r = r + 1n;
            } else {
}
            $forfirst = false;
            if (!((r <= h))) {
              break;
            } else {
}
            {
              let c = 1n;
              let $forfirst = true;
              while (true) {
                if (!$forfirst) {
                  c = c + 1n;
                } else {
}
                $forfirst = false;
                if (!((c <= w))) {
                  break;
                } else {
}
                const i = r * (w + 1n) + c;
                {
                  const x = arrayGetOr($sh16_sum, i, 0n) + arrayGetOr($sh16_sum, i - 1n, 0n) + arrayGetOr($sh16_sum, i - w - 1n, 0n) - arrayGetOr($sh16_sum, i - w - 2n, 0n);
                  ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))($sh16_sum, i, x);
                }
              }
            }
          }
        }
        let best = -1n;
        let left = 0n;
        let top = 0n;
        {
          let r = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              r = r + 1n;
            } else {
}
            $forfirst = false;
            if (!((r + bh <= h))) {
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
                if (!((c + bw <= w))) {
                  break;
                } else {
}
                const i = r * (w + 1n) + c;
                const down = bh * (w + 1n);
                const here = arrayGetOr($sh16_sum, i + down + bw, 0n) - arrayGetOr($sh16_sum, i + down, 0n) - arrayGetOr($sh16_sum, i + bw, 0n) + arrayGetOr($sh16_sum, i, 0n);
                if (here > best) {
                  best = here;
                  left = c;
                  top = r;
                } else {
}
              }
            }
          }
        }
        {
          const x = MkCorner(intToNat(left), intToNat(top));
          ((($x1, $x2) => {
  $x1.push($x2);
}))(out, x);
        }
        if (2n * best > n) {
          found = true;
        } else {
}
      } else {
}
    }
  }
  return arrayToList(out);
}

const pair = Cons(MkRobot(numOfDigits(D0, Nil), numOfDigits(D0, Nil), Onward(numOfDigits(D2, Nil)), Onward(numOfDigits(D1, Nil))), Cons(MkRobot(numOfDigits(D8, Nil), numOfDigits(D5, Nil), Back(numOfDigits(D1, Nil)), Back(numOfDigits(D1, Nil))), Nil));

function part2$m$report(w, h, text) {
  const read = readBack(robotText, robotGuess, text);
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a list of robots (p=x,y v=x,y on each line)"; }
    default: return solve(w, h, $s.value.items);
  }
}

function solve(w, h, rs) {
  const xs = map(xWalk, rs);
  const ys = map(yWalk, rs);
  const busyX = arrayFill(binInt(w.bin), false);
  const busyY = arrayFill(binInt(h.bin), false);
  const hintX = hintsOf(binInt(w.bin), xs, busyX);
  const hintY = hintsOf(binInt(h.bin), ys, busyY);
  const corners = cornersOf(binInt(w.bin), binInt(h.bin), xs, ys, busyX, busyY);
  const $s = part2$m$certify(w, h, rs, hintX, hintY, corners);
  switch ($s.tag) {
    case "First": { return part2$m$shown($s.answer); }
    case "NotEver": { return "never: at no second are most of the robots in one box a third as wide and as tall as the space"; }
    default: return "refused: " + $s.why;
  }
}

function part2$m$main() {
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
    default: { let h = $sw.value; return part2$m$report(w, h, text); }
  }
} }
  }
}))(argument(given, 1n, realWidth)));
  return {};
}
part2$m$main();
