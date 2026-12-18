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

const MkPickedOne = (b) => ({ tag: "MkPickedOne", b });

const MkPicked = (a, b) => ({ tag: "MkPicked", a, b });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkRead = (items) => ({ tag: "MkRead", items });

const MkPt = (x, y) => ({ tag: "MkPt", x, y });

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

const MkTile = (x, y) => ({ tag: "MkTile", x, y });

const MkOutside = (w) => ({ tag: "MkOutside", w });

const part2$m$MkAnswer = (n) => ({ tag: "part2.MkAnswer", n });

const MkPlan = (i, k, hints) => ({ tag: "MkPlan", i, k, hints });

const part2$m$Certified = (answer) => ({ tag: "part2.Certified", answer });
const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

const Int$whas$wOrd = { cmp: (x, y) => x - y };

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

function arrayGet(a, i) {
  return i >= 0n && Number(i) < a.length ? Some(a[Number(i)]) : None;
}

function arrayGetOr(a, i, d) {
  return i >= 0n && Number(i) < a.length ? a[Number(i)] : d;
}

function arrayPop(a) {
  return a.length > 0 ? Some(a.pop()) : None;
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
        return mergePasses(c, a, $s.value);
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
          {
            const $x1 = a;
            const $x2 = k;
            const $x3 = arrayGetOr(buf, k, x0);
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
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
        {
          const $x1 = buf;
          const $x2 = k;
          const $x3 = arrayGetOr(a, i, d);
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = i + 1n;
      } else {
        {
          const $x1 = buf;
          const $x2 = k;
          const $x3 = arrayGetOr(a, j, d);
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        j = j + 1n;
      }
    }
  }
}

function xor(a, b) {
  return a ? b ? false : true : b;
}

function pickOne(xs, k) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let x = $s.head; const $s$1 = k; switch ($s$1.tag) {
  case "Z": { return Some(MkPickedOne(x)); }
  default: { const $s$2 = pickOne($s.tail, $s$1.pred); switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(MkPickedOne($s$2.value.b));
} }
} }
  }
}

function pickTwo(xs, i, k) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let x = $s.head; let rest = $s.tail; const $s$1 = i; switch ($s$1.tag) {
  case "Z": { const $s$2 = pickOne(rest, k); switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(MkPicked(x, $s$2.value.b));
} }
  default: { const $s$2 = pickTwo(rest, $s$1.pred, k); switch ($s$2.tag) {
  case "None": { return None; }
  default: { let t = $s$2.value; return Some(MkPicked(t.a, t.b)); }
} }
} }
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

function binLeq(a, b) {
  return binLeBy(a, b, false);
}

function binLt(a, b) {
  return binLeBy(a, b, true);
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

function sub(a, b) {
  return subBy(a, b, false);
}

function apartBin(a, b) {
  return binLeq(b, a) ? subBy(a, b, false) : sub(b, a);
}

function apartIs(a, b, d) {
  return sumIs(b, a, d) ? true : sumIs(a, b, d);
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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
  const $s = rest;
  switch ($s.tag) {
    case "Nil": { return f(a, first); }
    default: { let b = $s.head; return xor(f(a, b), cycXor(f, first, b, $s.tail)); }
  }
}

function loopAll(p, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return true; }
    default: { let a = $s.head; return cycAll(p, a, a, $s.tail); }
  }
}

function loopAny(p, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { let a = $s.head; return cycAny(p, a, a, $s.tail); }
  }
}

function loopXor(f, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { let a = $s.head; return cycXor(f, a, a, $s.tail); }
  }
}

function betweenB(a, b, t) {
  return (binLeBy(a, t, false) ? binLeBy(t, b, false) : false) ? true : binLeBy(b, t, false) ? binLeq(t, a) : false;
}

function inBoxB(a, b, x, y) {
  return betweenB(a.x, b.x, x) ? betweenB(a.y, b.y, y) : false;
}

function crossingB(a, b, x, y) {
  return binEq(a.x, b.x) ? binLt(x, a.x) ? xor(binLeBy(a.y, y, false), binLeBy(b.y, y, false)) : false : false;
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
  return (binLeBy(a.x, x1, false) ? binLeBy(b.x, x1, false) : false) ? true : (binLeq(x2, a.x) ? binLeBy(x2, b.x, false) : false) ? true : (binLeBy(a.y, y1, false) ? binLeBy(b.y, y1, false) : false) ? true : binLeq(y2, a.y) ? binLeBy(y2, b.y, false) : false;
}

function alignedB(a, b) {
  return binEq(a.x, b.x) ? true : binEq(a.y, b.y);
}

function okInB(x1, y1, x2, y2) {
  return (a, b) => clearB(x1, y1, x2, y2, a, b) ? alignedB(a, b) : false;
}

function fillsFat(l, x1, y1, x2, y2) {
  return binLeBy(inc(inc(x1)), x2, false) ? binLeBy(inc(inc(y1)), y2, false) ? insideB(l, inc(x1), inc(y1)) ? loopAll(okInB(x1, y1, x2, y2), l) : false : false : false;
}

function holdsB(x1, y1, x2, y2) {
  return (a, b) => inBoxB(a, b, x1, y1) ? inBoxB(a, b, x2, y2) : false;
}

function fillsRect(l, x1, y1, x2, y2) {
  return fillsFat(l, x1, y1, x2, y2) ? true : loopAny(holdsB(x1, y1, x2, y2), l);
}

function fillsBox(l, p, q) {
  return fillsX(l, binLeBy(p.x, q.x, false), p, q);
}

function fillsX(l, o, p, q) {
  return o ? fillsY(l, p.x, q.x, binLeBy(p.y, q.y, false), p, q) : fillsY(l, q.x, p.x, binLeBy(p.y, q.y, false), p, q);
}

function fillsY(l, x1, x2, o, p, q) {
  return o ? fillsRect(l, x1, p.y, x2, q.y) : fillsRect(l, x1, q.y, x2, p.y);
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

function known(p, q, dx, dy) {
  const a = apartIs(p.x.bin, q.x.bin, dx);
  const b = apartIs(p.y.bin, q.y.bin, dy);
  return a ? b : false;
}

function areaFrom(dx, dy) {
  return mul(inc(dx), inc(dy));
}

function fitsBy(best, p, q, dx, dy) {
  const a = known(p, q, dx, dy);
  const b = binLeBy(areaFrom(dx, dy), best, false);
  return a ? b : false;
}

function part1$m$fits(best, p, q) {
  return fitsBy(best, p, q, apartBin(p.x.bin, q.x.bin), apartBin(p.y.bin, q.y.bin));
}

function render(t) {
  return digitsText(numDigits(t.x)) + ("," + digitsText(numDigits(t.y)));
}

function guess(line) {
  return MkTile(numGuess(word(stringSplit(line, ","), 0n)), numGuess(word(stringSplit(line, ","), 1n)));
}

function twoOrMore(text) {
  const $s = text;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { const a = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))($s.tail); return a ? false : true; }
  }
}

function tileOf2(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Nil": { return MkTile(numOfDigits(D0, Nil), numOfDigits(D0, Nil)); }
    default: { let d = $s.head; const $s$1 = b; switch ($s$1.tag) {
  case "Nil": { return MkTile(numOfDigits(D0, Nil), numOfDigits(D0, Nil)); }
  default: return MkTile(numOfDigits(d, $s.tail), numOfDigits($s$1.head, $s$1.tail));
} }
  }
}

const eleven = Cons(D1, Cons(D1, Nil));

const t7_1 = tileOf2(Cons(D7, Nil), Cons(D1, Nil));

const t11_1 = tileOf2(eleven, Cons(D1, Nil));

const t11_7 = tileOf2(eleven, Cons(D7, Nil));

const t9_7 = tileOf2(Cons(D9, Nil), Cons(D7, Nil));

const t9_5 = tileOf2(Cons(D9, Nil), Cons(D5, Nil));

const t2_5 = tileOf2(Cons(D2, Nil), Cons(D5, Nil));

const t2_3 = tileOf2(Cons(D2, Nil), Cons(D3, Nil));

const t7_3 = tileOf2(Cons(D7, Nil), Cons(D3, Nil));

const exampleTiles = Cons(t7_1, Cons(t11_1, Cons(t11_7, Cons(t9_7, Cons(t9_5, Cons(t2_5, Cons(t2_3, Cons(t7_3, Nil))))))));

const exampleLines = Cons("7,1", Cons("11,1", Cons("11,7", Cons("9,7", Cons("9,5", Cons("2,5", Cons("2,3", Cons("7,3", Nil))))))));

const exampleRead = MkRead(exampleTiles);

const fifty = binFrom(BZ, Cons(D5, Cons(D0, Nil)));

const fortyNine = binFrom(BZ, Cons(D4, Cons(D9, Nil)));

const exUl = Cons(t7_1, Cons(t2_3, Nil));

const exDr = Cons(t11_7, Nil);

const exUr = Cons(t11_1, Nil);

const exDl = Cons(t9_7, Cons(t2_5, Nil));

function pointOf(t) {
  return MkPt(t.x.bin, t.y.bin);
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
  const $s = h;
  switch ($s.tag) {
    case "None": { return part1$m$fits(best, p, q); }
    default: return witnessIn(l, $s.value, p, q);
  }
}

function witnessIn(l, o, p, q) {
  const w = o.w;
  return inBoxB(pointOf(p), pointOf(q), w.x, w.y);
}

function part2$m$certify(tiles, l, plan) {
  const $s = pickTwo(tiles, plan.i, plan.k);
  switch ($s.tag) {
    case "None": { return part2$m$Refused("no two tiles at the hinted places"); }
    default: { let two = $s.value; return part2$m$withPair(tiles, l, plan, two, apartBin(two.a.x.bin, two.b.x.bin), apartBin(two.a.y.bin, two.b.y.bin)); }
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

function classesOf(vs) {
  arraySort(Int$whas$wOrd, vs);
  const cs = [];
  const m = BigInt(vs.length);
  {
    const x = arrayGetOr(vs, 0n, 0n) - 1n;
    ((($x1, $x2) => {
  $x1.push($x2);
}))(cs, x);
  }
  let $sh3_last = -2n;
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
          {
            const $x1 = cs;
            const $x2 = $sh3_last + 1n;
            $x1.push($x2);
          }
        } else {
}
        {
          const $x1 = cs;
          const $x2 = v;
          $x1.push($x2);
        }
        $sh3_last = v;
      } else {
}
    }
  }
  {
    const $x1 = cs;
    const $x2 = $sh3_last + 1n;
    $x1.push($x2);
  }
  return cs;
}

function classOf(cs, v) {
  let lo = 0n;
  let hi = BigInt(cs.length) - 1n;
  while (true) {
    if (!((lo < hi))) {
      break;
    } else {
}
    const mid = ((lo + hi + 1n)) / 2n;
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
  const n = BigInt(xs.length);
  const cx = classesOf(arrayFromList(map((t) => binInt(t.x.bin), tiles)));
  const cy = classesOf(arrayFromList(map((t) => binInt(t.y.bin), tiles)));
  const w = BigInt(cx.length);
  const h = BigInt(cy.length);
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
      {
        const x = classOf(cx, arrayGetOr(xs, i, 0n));
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(kx, i, x);
      }
      {
        const x = classOf(cy, arrayGetOr(ys, i, 0n));
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(ky, i, x);
      }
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
              {
                const $x1 = wall;
                const $x2 = r * w + c;
                const $x3 = true;
                if ($x2 >= 0n && Number($x2) < $x1.length) {
                  $x1[Number($x2)] = $x3;
                } else {
}
              }
            }
          }
        }
      }
    }
  }
  const out = arrayFill(w * h, false);
  const stack = [];
  {
    const $x1 = out;
    const $x2 = 0n;
    const $x3 = true;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = stack;
    const $x2 = 0n;
    $x1.push($x2);
  }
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
          const r = w === 0n ? 0n : k / w;
          const c = k - r * w;
          {
            let $forcur = Cons(-1n, Cons(1n, Cons(0n - w, Cons(w, Nil))));
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const d = $forcur.head;
              $forcur = $forcur.tail;
              {
                const ok = d === -1n ? c > 0n : d === 1n ? c + 1n < w : d === 0n - w ? r > 0n : r + 1n < h;
                if (ok && !arrayGetOr(out, k + d, true) && !arrayGetOr(wall, k + d, true)) {
                  {
                    const $x1 = out;
                    const $x2 = k + d;
                    const $x3 = true;
                    if ($x2 >= 0n && Number($x2) < $x1.length) {
                      $x1[Number($x2)] = $x3;
                    } else {
}
                  }
                  {
                    const $x1 = stack;
                    const $x2 = k + d;
                    $x1.push($x2);
                  }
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
          {
            const x = arrayGetOr(pre, r * (w + 1n) + c + 1n, 0n) + arrayGetOr(pre, (r + 1n) * (w + 1n) + c, 0n) - arrayGetOr(pre, r * (w + 1n) + c, 0n) + here;
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(pre, (r + 1n) * (w + 1n) + c + 1n, x);
          }
        }
      }
    }
  }
  let best = 0n;
  let ties = [];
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
  const pool = [];
  const cellWitness = arrayFill(w * h, -1n);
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
      let lr = -1n;
      let lc = -1n;
      let lk = -1n;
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
              ties = [];
            } else {
}
            if ($sh38_area === best) {
              {
                const $x1 = ties;
                const $x2 = i * n + j;
                $x1.push($x2);
              }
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
                const mid = ((lo + hi)) / 2n;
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
                const mid = ((lo + hi)) / 2n;
                if (part2$m$count(pre, w, lr, lr, c1, mid) > 0n) {
                  hi = mid;
                } else {
                  lo = mid + 1n;
                }
              }
              lc = lo;
              lk = arrayGetOr(cellWitness, lr * w + lc, -1n);
              if (lk < 0n) {
                lk = BigInt(pool.length);
                {
                  const x = outsideOf(l, MkPt(binOfFuel(arrayGetOr(cx, lc, 0n), fuel), binOfFuel(arrayGetOr(cy, lr, 0n), fuel)));
                  ((($x1, $x2) => {
  $x1.push($x2);
}))(pool, x);
                }
                {
                  const $x1 = cellWitness;
                  const $x2 = lr * w + lc;
                  const $x3 = lk;
                  if ($x2 >= 0n && Number($x2) < $x1.length) {
                    $x1[Number($x2)] = $x3;
                  } else {
}
                }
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
  const m = BigInt(ties.length);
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
      const i = n === 0n ? 0n : ij / n;
      const j = ij - i * n;
      shown = ((($cse0) => fillsBox(l, arrayGetOr(pts, i, $cse0), arrayGetOr(pts, j, $cse0))))(MkPt(BZ, BZ));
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
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a list of tiles (column,row in digits on each line)"; }
    default: { let doc = $s.value; return part2$m$reportOn(doc.items, map(pointOf, doc.items)); }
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
  const $s = v;
  switch ($s.tag) {
    case "part2.Certified": { return showInt(binInt($s.answer.n)); }
    default: return "refused: " + $s.why;
  }
}

const exampleLoop = ((($cse2) => ((($cse1) => ((($cse0) => Cons(MkPt($cse0, $cse2), Cons(MkPt(B1(B1(B0($cse2))), $cse2), Cons(MkPt(B1(B1(B0($cse2))), $cse0), Cons(MkPt(B1(B0(B0($cse2))), $cse0), Cons(MkPt(B1(B0(B0($cse2))), B1(B0($cse2))), Cons(MkPt(B0($cse2), B1(B0($cse2))), Cons(MkPt(B0($cse2), $cse1), Cons(MkPt($cse0, $cse1), Nil))))))))))(B1($cse1))))(B1($cse2))))(B1(BZ));

const greenDrawing = Cons("..............", Cons(".......#XXX#..", Cons(".......XXXXX..", Cons("..#XXXX#XXXX..", Cons("..XXXXXXXXXX..", Cons("..#XXXXXX#XX..", Cons(".........XXX..", Cons(".........#X#..", Cons("..............", Nil)))))))));

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day09/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
part2$m$main();
