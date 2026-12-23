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
const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkFour = (up, right, down, left) => ({ tag: "MkFour", up, right, down, left });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkHint = (labels, path) => ({ tag: "MkHint", labels, path });

const MkDistances = (rows) => ({ tag: "MkDistances", rows });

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

const Wall = { tag: "Wall" };
const Track = { tag: "Track" };
const StartTile = { tag: "StartTile" };
const EndTile = { tag: "EndTile" };

const MkRace = (read, start, end) => ({ tag: "MkRace", read, start, end });

const part1$m$Counted = (race, fair, n) => ({ tag: "part1.Counted", race, fair, n });
const NoRace = (race) => ({ tag: "NoRace", race });

const Ready = (race) => ({ tag: "Ready", race });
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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function opp(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Down; }
    case "Right": { return Left; }
    case "Down": { return Up; }
    default: return Right;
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

function posEq(p, q) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.r, q.r) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.c, q.c) : false;
}

function posListEq(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Nil": { const $s$1 = b; switch ($s$1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
    default: { let p = $s.head; const $s$1 = b; switch ($s$1.tag) {
  case "Nil": { return false; }
  default: { let q = $s$1.head; const a$1 = posEq(p, q); const b$1 = posListEq($s.tail, $s$1.tail); return a$1 ? b$1 : false; }
} }
  }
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

function $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$itemOf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some($s.value.item);
  }
}

function labelOf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return $s.value.label;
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

function pick(d, f) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return f.up; }
    case "Right": { return f.right; }
    case "Down": { return f.down; }
    default: return f.left;
  }
}

function allDirs(g) {
  return g(Up) ? g(Right) ? g(Down) ? g(Left) : false : false : false;
}

function anyDirs(g) {
  return g(Up) ? true : g(Right) ? true : g(Down) ? true : g(Left);
}

function holdsAt(f, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return f($s.value);
  }
}

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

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

function countdown(n, room) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Nil; }
    default: return Cons(room, isZero(room) ? Nil : countdown($s.pred, subBy(room, BZ, true)));
  }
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

function ring(a, b, c, d, e, f, g, h) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Cons(g, Cons(h, Nil))))))));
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
  case "Nil": { if (t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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
  case "Nil": { if (t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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

function sides(ns) {
  const $s = ns;
  switch ($s.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { let u = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return MkFour(u, None, None, None); }
  default: { const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Nil": { return MkFour(u, None, None, None); }
  default: { let l = $s$3.head; const $s$4 = $s$3.tail; switch ($s$4.tag) {
  case "Nil": { return MkFour(u, None, None, l); }
  default: { let rt = $s$4.head; const $s$5 = $s$4.tail; switch ($s$5.tag) {
  case "Nil": { return MkFour(u, rt, None, l); }
  default: { const $s$6 = $s$5.tail; switch ($s$6.tag) {
  case "Nil": { return MkFour(u, rt, None, l); }
  default: return MkFour(u, rt, $s$6.head, l);
} }
} }
} }
} }
} }
} }
  }
}

function here(g, h, p) {
  return atPos(labelGrid(g, h), p);
}

function fitsFour(t) {
  return (y, ns) => ((($tc) => t(Some(y), MkFour($tc.up, $tc.right, $tc.down, $tc.left))))(sides(ns));
}

function atMost(o, b) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return binLeBy($s.value, b, false);
  }
}

function labelIn(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return None; }
    default: return $s.value;
  }
}

function stepsTo(open, y, b1) {
  return holdsAt(open, $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$itemOf(y)) ? atMost(labelIn(y), b1) : true;
}

function lowBy(open, o, f) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return lowFrom(open, inc($s.value), f);
  }
}

function lowFrom(open, b1, f) {
  return allDirs((d) => stepsTo(open, pick(d, f), b1));
}

function lowOk(open) {
  return (x, f) => lowBy(open, labelIn(x), f);
}

function allLow(open, g, h) {
  const t = fitsFour(lowOk(open));
  const g$1 = labelGrid(g, h);
  return gridAll(t, Nil, g$1);
}

function label(g, h, p) {
  return labelIn(here(g, h, p));
}

function isNought(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return isZero($s.value);
  }
}

function numberOf(p, w) {
  return numberBy(natToIntAcc(p.r, 0n), natToIntAcc(p.c, 0n), w);
}

function numberBy(r, c, w) {
  return c < w ? r * w + c : -1n;
}

const bits = intToNat(64n);

function labelFor(n) {
  return n < 0n ? None : Some(binOfFuel(n, bits));
}

function breadthFirst(open, g, from, to) {
  const lens = [];
  let w = 0n;
  let n = 0n;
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
        let len = 0n;
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            $forcur = $forcur.tail;
            {
              len = len + 1n;
            }
          }
        }
        {
          const $x1 = lens;
          const $x2 = len;
          $x1.push($x2);
        }
        if (len > w) {
          w = len;
        } else {
}
        n = n + 1n;
      }
    }
  }
  const free = arrayFill(n * w, false);
  let r = 0n;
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
              (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(free, r * w + c, x)))(open(x));
              c = c + 1n;
            }
          }
        }
        r = r + 1n;
      }
    }
  }
  const dist = arrayFill(n * w, -1n);
  const came = arrayFill(n * w, -1n);
  const queue = [];
  const start = numberOf(from, w);
  {
    const $x1 = dist;
    const $x2 = start;
    const $x3 = 0n;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = queue;
    const $x2 = start;
    $x1.push($x2);
  }
  let i = 0n;
  while (true) {
    const at = arrayGetOr(queue, i, -1n);
    if (at < 0n) {
      break;
    } else {
}
    i = i + 1n;
    const c = ((($b) => $b === 0n ? 0n : at % $b))(w);
    {
      let d = 0n;
      let $forfirst = true;
      while (true) {
        if (!$forfirst) {
          d = d + 1n;
        } else {
}
        $forfirst = false;
        if (!((d < 4n))) {
          break;
        } else {
}
        const next = d === 0n ? at - w : d === 1n ? c < w - 1n ? at + 1n : -1n : d === 2n ? at + w : c > 0n ? at - 1n : -1n;
        if (next >= 0n && arrayGetOr(free, next, false)) {
          if (arrayGetOr(dist, next, 0n) < 0n) {
            {
              const x = arrayGetOr(dist, at, 0n) + 1n;
              ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(dist, next, x);
            }
            {
              const $x1 = came;
              const $x2 = next;
              const $x3 = d;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            {
              const $x1 = queue;
              const $x2 = next;
              $x1.push($x2);
            }
          } else {
}
        } else {
}
      }
    }
  }
  let path = Nil;
  let back = numberOf(to, w);
  {
    let k = back < 0n ? 0n : arrayGetOr(dist, back, 0n);
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k - 1n;
      } else {
}
      $forfirst = false;
      if (!((k > 0n))) {
        break;
      } else {
}
      const d = arrayGetOr(came, back, 0n);
      path = Cons(d === 0n ? Up : d === 1n ? Right : d === 2n ? Down : Left, path);
      back = d === 0n ? back + w : d === 1n ? back - 1n : d === 2n ? back - w : back + 1n;
    }
  }
  let labels = Nil;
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
      let line = Nil;
      {
        let c = arrayGetOr(lens, q, 0n) - 1n;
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
          line = Cons(labelFor(arrayGetOr(dist, q * w + c, -1n)), line);
        }
      }
      labels = Cons(line, labels);
    }
  }
  return MkHint(labels, path);
}

const one = B1(BZ);

function $n$d$n$d$d$n$d$n$d$dlib$ddistances$m$oneMore(b, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return sumIs(b, one, $s.value);
  }
}

function realBy(open, x, o, f) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let b = $s.value; const a = holdsAt(open, $n$d$n$d$d$n$d$n$d$dlib$dgrid$m$itemOf(x)); const b$1 = isZero(b) ? true : anyDirs((d) => $n$d$n$d$d$n$d$n$d$dlib$ddistances$m$oneMore(b, labelIn(pick(opp(d), f)))); return a ? b$1 : false; }
  }
}

function realOk(open) {
  return (x, f) => realBy(open, x, labelIn(x), f);
}

function allReal(open, g, h) {
  const t = fitsFour(realOk(open));
  const g$1 = labelGrid(g, h);
  return gridAll(t, Nil, g$1);
}

function noughtItem(y) {
  return isNought(labelIn(Some(y)));
}

function onlyZero(g, h, from) {
  return posListEq(whereFrom(noughtItem, Z, labelGrid(g, h)), Cons(from, Nil));
}

function distancesBy(open, g, from, h) {
  const $s = decideBool(allLow(open, g, h));
  switch ($s.tag) {
    case "Fails": { return None; }
    default: { const $s$1 = decideBool(allReal(open, g, h)); switch ($s$1.tag) {
  case "Fails": { return None; }
  default: { const $s$2 = decideBool(onlyZero(g, h, from)); switch ($s$2.tag) {
  case "Fails": { return None; }
  default: { const $s$3 = decideBool(isNought(label(g, h, from))); switch ($s$3.tag) {
  case "Fails": { return None; }
  default: return Some(MkDistances(labelGrid(g, h)));
} }
} }
} }
  }
}

function distancesFrom(open, g, from) {
  const $tc = breadthFirst(open, g, from, from);
  return distancesBy(open, g, from, $tc.labels);
}

function sumPlaces($p0, $p1, $p2, $p3) {
  while (true) {
    let cnt = $p0;
    let i = $p1;
    let xs = $p2;
    let acc = $p3;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = cnt; $p1 = S(i); $p2 = rest; $p3 = acc + cnt(i, x); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dreachpairs$m$along($p0, $p1, $p2, $p3) {
  while (true) {
    let add = $p0;
    let ks = $p1;
    let xs = $p2;
    let acc = $p3;
    let $v = ks;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let k = $v.head; let more = $v.tail; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let x = $v1.head; let rest = $v1.tail; $p0 = add; $p1 = more; $p2 = rest; $p3 = add(k, x, acc); continue; }
} }
    }
  }
}

function outBy(add, m, v, vs, xs, acc) {
  return $n$d$n$d$d$n$d$n$d$dlib$dreachpairs$m$along(add, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(natSub(v, m), vs), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(natSub(m, v), xs), acc);
}

function outFrom(add, m, ks, xs, acc) {
  const $s = ks;
  switch ($s.tag) {
    case "Nil": { return acc; }
    default: { let rest = $s.tail; return outBy(add, m, lengthNat(rest), reverseOnto(rest, ks), xs, acc); }
  }
}

function ends($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ks = $p0;
    let $v = ks;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let rest = $v.tail; let $n = Cons(ks, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function cellAdd(s) {
  return (k, y, acc) => s(k, y) ? acc + 1n : acc;
}

function lineAdd(s, c) {
  return (us, line, acc) => outFrom(cellAdd(s), c, us, line, acc);
}

function star(s, r, c, us, h) {
  return outFrom(lineAdd(s, c), r, ends(us), h, 0n);
}

function starsOf(ks, s, h, r) {
  return (c, x) => star(s, r, c, ks(x), h);
}

function starLine(ks, s, h) {
  return (r, line) => sumPlaces(starsOf(ks, s, h, r), Z, line, 0n);
}

function reachPairs(ks, s, g, h) {
  return sumPlaces(starLine(ks, s, h), Z, g, 0n);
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

function isTrack(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return false; }
    case "Track":
    case "StartTile":
    default: return true;
  }
}

function isStart(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Track": { return false; }
    case "StartTile": { return true; }
    default: return false;
  }
}

function isEnd(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Track":
    case "StartTile": { return false; }
    default: return true;
  }
}

function mark(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return "#"; }
    case "Track": { return "."; }
    case "StartTile": { return "S"; }
    default: return "E";
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function tileOf(s) {
  return String$whas$wEq.eq(s, "#") ? Wall : String$whas$wEq.eq(s, "S") ? StartTile : String$whas$wEq.eq(s, "E") ? EndTile : Track;
}

function guess(line) {
  return map(tileOf, charsOf(line));
}

function onlyAt(f, g, p) {
  return posListEq(whereFrom(f, Z, g), Cons(p, Nil));
}

function shown(answer) {
  const $s = answer;
  switch ($s.tag) {
    case "part1.Counted": { return showInt($s.n); }
    default: return "no way";
  }
}

function firstOf(ps) {
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return MkPos(Z, Z); }
    default: return $s.head;
  }
}

function raceOf(text, read) {
  return raceAt(text, read, firstOf(whereFrom(isStart, Z, read.items)), firstOf(whereFrom(isEnd, Z, read.items)));
}

function raceAt(text, read, start, end) {
  return whenTrue(onlyAt(isStart, read.items, start), (s) => whenTrue(onlyAt(isEnd, read.items, end), (e) => Ready(MkRace(read, start, end)), Refused("refused: not exactly one E")), Refused("refused: not exactly one S"));
}

function solve(counter, text, race, most, least) {
  const $s = distancesFrom(isTrack, race.read.items, race.start);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = distancesFrom(isTrack, race.read.items, race.end); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(counter(text, race, most, least, $s.value, $s$1.value));
} }
  }
}

function report(counter, text, most, least) {
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a map of #, ., S and E"; }
    default: { const $s$1 = raceOf(text, $s.value); switch ($s$1.tag) {
  case "Refused": { return $s$1.why; }
  default: { const $s$2 = solve(counter, text, $s$1.race, most, least); switch ($s$2.tag) {
  case "None": { return "refused: a table of distances failed its test"; }
  default: return shown($s$2.value);
} }
} }
  }
}

const two = S(S(Z));

const hundred = numOfDigits(D1, Cons(D0, Cons(D0, Nil)));

const part1$m$around = Cons(Cons(StartTile, Cons(Wall, Cons(EndTile, Nil))), Cons(Cons(Track, Cons(Track, Cons(Track, Nil))), Nil));

const aroundS = ((($cse1) => ((($cse0) => Cons(Cons(Some(BZ), Cons(None, Cons(Some(B0($cse0)), Nil))), Cons(Cons(Some($cse1), Cons(Some($cse0), Cons(Some(B1($cse1)), Nil))), Nil))))(B0($cse1))))(B1(BZ));

const aroundE = ((($cse1) => ((($cse0) => Cons(Cons(Some(B0($cse0)), Cons(None, Cons(Some(BZ), Nil))), Cons(Cons(Some(B1($cse1)), Cons(Some($cse0), Cons(Some($cse1), Nil))), Nil))))(B0($cse1))))(B1(BZ));

const corner = ((($cse0) => Cons(Cons(Track, Cons(Track, $cse0)), Cons(Cons(StartTile, Cons(Wall, $cse0)), Cons(Cons(Wall, Cons(Track, Cons(EndTile, Nil))), Nil)))))(Cons(Track, Nil));

const n1 = Some(B1(BZ));

const n2 = Some(B0(B1(BZ)));

const n3 = Some(B1(B1(BZ)));

const n4 = Some(B0(B0(B1(BZ))));

const n5 = Some(B1(B0(B1(BZ))));

const n6 = Some(B0(B1(B1(BZ))));

const cornerS = Cons(Cons(n1, Cons(n2, Cons(n3, Nil))), Cons(Cons(Some(BZ), Cons(None, Cons(n4, Nil))), Cons(Cons(None, Cons(n6, Cons(n5, Nil))), Nil)));

const cornerE = Cons(Cons(n4, Cons(n3, Cons(n2, Nil))), Cons(Cons(n5, Cons(None, Cons(n1, Nil))), Cons(Cons(None, Cons(n1, Cons(Some(BZ), Nil))), Nil)));

function argument(given, i, usual) {
  return argumentBy(word(given, i), usual);
}

function argumentBy(s, usual) {
  return String$whas$wEq.eq(s, "") ? Some(usual) : String$whas$wEq.eq(digitsText(numDigits(numGuess(s))), s) ? Some(numGuess(s)) : None;
}

function longest(given, usual) {
  return longestBy(word(given, 2n), usual);
}

function longestBy(s, usual) {
  return String$whas$wEq.eq(s, "") ? Some(usual) : String$whas$wEq.eq(digitsText(numDigits(numGuess(s))), s) ? atMostThousand(numGuess(s).bin) : None;
}

function atMostThousand(n) {
  return binLeBy(n, thousand.bin, false) ? Some(intToNat(binInt(n))) : None;
}

const thousand = numOfDigits(D1, Cons(D0, Cons(D0, Cons(D0, Nil))));

function runDay(counter, most, usual) {
  const given = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day20/input";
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
    case "None": { return "refused: the least saving is not a number"; }
    default: { let least = $sw.value; {
  const $sw = longest(given, most);
  switch ($sw.tag) {
    case "None": { return "refused: the longest cheat is not a number up to 1000"; }
    default: { let k = $sw.value; return isZero(least.bin) ? "refused: a cheat has to save something" : report(counter, text, k, least.bin); }
  }
} }
  }
}))(argument(given, 1n, usual)));
  return {};
}

function budgetBy(most, spent, fair) {
  return binLeBy(spent, fair, false) ? countdown(S(most), subBy(fair, spent, false)) : Nil;
}

function budget(most, least, fair) {
  return (x) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: { let a = $sw.value; return budgetBy(most, add(least, a), fair); }
  }
}))(labelIn(Some(x)));
}

function near(t, y) {
  const $s = labelIn(Some(y));
  switch ($s.tag) {
    case "None": { return false; }
    default: return binLeBy($s.value, t, false);
  }
}

function cheats(most, least, fair, g, h) {
  return reachPairs(budget(most, least, fair), near, g, h);
}

function countOut(text, race, most, least, ds, de) {
  return countOutBy(race, most, least, ds, de, labelIn(atPos(ds.rows, race.end)));
}

function countOutBy(race, most, least, ds, de, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return NoRace(race); }
    default: { let fair = $s.value; return part1$m$Counted(race, fair, cheats(most, least, fair, ds.rows, de.rows)); }
  }
}

const wide = Cons(Cons(StartTile, Cons(Wall, Cons(Wall, Cons(EndTile, Nil)))), Cons(Cons(Track, Cons(Track, Cons(Track, Cons(Track, Nil)))), Nil));

const b1 = Some(B1(BZ));

const b2 = Some(B0(B1(BZ)));

const b3 = Some(B1(B1(BZ)));

const b4 = Some(B0(B0(B1(BZ))));

const b5 = Some(B1(B0(B1(BZ))));

const wideS = Cons(Cons(Some(BZ), Cons(None, Cons(None, Cons(b5, Nil)))), Cons(Cons(b1, Cons(b2, Cons(b3, Cons(b4, Nil)))), Nil));

const wideE = Cons(Cons(b5, Cons(None, Cons(None, Cons(Some(BZ), Nil)))), Cons(Cons(b4, Cons(b3, Cons(b2, Cons(b1, Nil)))), Nil));

const twenty = intToNat(20n);

function part2$m$main() {
  return runDay(countOut, twenty, hundred);
}
part2$m$main();
