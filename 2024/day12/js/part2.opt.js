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

const MkRead = (items) => ({ tag: "MkRead", items });

const MkAnswer = (read, n) => ({ tag: "MkAnswer", read, n });

const MkHint = (root, parent, rank, area, fence) => ({ tag: "MkHint", root, parent, rank, area, fence });

const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

const MkHints = (hints, top) => ({ tag: "MkHints", hints, top });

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

function natToInt(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return 0n; }
    default: return 1n + natToInt($s.pred);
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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "Up": { const $s$1 = $b; switch ($s$1.tag) {
  case "Up": { return true; }
  case "Right":
  case "Down":
  default: return false;
} }
    case "Right": { const $s$1 = $b; switch ($s$1.tag) {
  case "Up": { return false; }
  case "Right": { return true; }
  case "Down":
  default: return false;
} }
    case "Down": { const $s$1 = $b; switch ($s$1.tag) {
  case "Up":
  case "Right": { return false; }
  case "Down": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "Up":
  case "Right":
  case "Down": { return false; }
  default: return true;
} }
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

function itemOf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some($s.value.item);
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

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

function sumOfAcc($p0, $p1, $p2) {
  while (true) {
    let cnt = $p0;
    let ks = $p1;
    let acc = $p2;
    let $v = ks;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let k = $v.head; let rest = $v.tail; $p0 = cnt; $p1 = rest; $p2 = acc + cnt(k); continue; }
    }
  }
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

function diagonals(ns) {
  const $s = ns;
  switch ($s.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { let ul = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { let ur = $s$2.head; const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { const $s$4 = $s$3.tail; switch ($s$4.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { const $s$5 = $s$4.tail; switch ($s$5.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { let dl = $s$5.head; const $s$6 = $s$5.tail; switch ($s$6.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { const $s$7 = $s$6.tail; switch ($s$7.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: return MkFour(ur, $s$7.head, dl, ul);
} }
} }
} }
} }
} }
} }
} }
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

function stringCodeAt(s, i) {
  return i >= 0n && Number(i) < s.length ? Some(BigInt(s.charCodeAt(Number(i)))) : None;
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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

function lexLt(x, y, z) {
  return x ? true : y ? z : false;
}

function posBefore(p, q) {
  const pr = p.r;
  const qr = q.r;
  return lexLt(natLeq(S(pr), qr), $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(pr, qr), natLeq(S(p.c), q.c));
}

function posUpTo(p, q) {
  return posEq(p, q) ? true : posBefore(p, q);
}

function add4(F, a, b, c, d) {
  return add(F(a), add(F(b), add(F(c), add(F(d), BZ))));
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

const capitals = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const letters = intToNat(26n);

function plantText(n) {
  return natLeq(S(n), letters) ? capitals.slice(Number(natToInt(n)), Number(natToInt(n) + 1n)) : "#" + (showInt(natToInt(n)) + "#");
}

function render(row) {
  return joinWith("", map(plantText, row));
}

function plantOf(c) {
  const $s = stringCodeAt(c, 0n);
  switch ($s.tag) {
    case "None": { return Z; }
    default: { let k = $s.value; return k - 65n < 26n ? intToNat(k - 65n) : intToNat(26n); }
  }
}

function guess(line) {
  return map(plantOf, charsOf(line));
}

function always(l) {
  return true;
}

function areaOf(hn) {
  return hn.area;
}

function fenceOf(hn) {
  return hn.fence;
}

function sameAs(l, n) {
  const $s = n;
  switch ($s.tag) {
    case "None": { return false; }
    default: return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(l, $s.value);
  }
}

function differs(l, n) {
  const $s = n;
  switch ($s.tag) {
    case "None": { return true; }
    default: { const a = $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(l, $s.value); return a ? false : true; }
  }
}

function rootIs(rt, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return false; }
  default: return posEq($s$1.value.root, rt);
} }
  }
}

function closed(l, rt, o) {
  return sameAs(l, itemOf(o)) ? rootIs(rt, o) : true;
}

function upOk(l, rk, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let y = $s.value; const $s$1 = y.label; switch ($s$1.tag) {
  case "None": { return false; }
  default: { const a = $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(l, y.item); const b = binLeBy($s$1.value.rank, rk, true); return a ? b : false; }
} }
  }
}

function parentOk(l, rk, par, f) {
  const $s = par;
  switch ($s.tag) {
    case "None": { return true; }
    default: return upOk(l, rk, pick($s.value, f));
  }
}

function pointsTo(par, d) {
  const $s = par;
  switch ($s.tag) {
    case "None": { return false; }
    default: return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($s.value, d);
  }
}

function kidOf(d, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return false; }
  default: return pointsTo($s$1.value.parent, opp(d));
} }
  }
}

function binOf(val, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return BZ; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return BZ; }
  default: return val($s$1.value);
} }
  }
}

function kidBin(val, d, o) {
  return kidOf(d, o) ? binOf(val, o) : BZ;
}

function kidsB(val, f) {
  return add4((d) => kidBin(val, d, pick(d, f)), Up, Right, Down, Left);
}

function bitB(c) {
  return c ? B1(BZ) : BZ;
}

function ownB(fs) {
  return add4((d) => bitB(pick(d, fs)), Up, Right, Down, Left);
}

function closedAll(l, hn, f) {
  return allDirs((d) => closed(l, hn.root, pick(d, f)));
}

function areaOk(hn, f) {
  return binEq(hn.area, add(B1(BZ), kidsB(areaOf, f)));
}

function fenceOk(hn, f, fs) {
  return binEq(hn.fence, add(ownB(fs), kidsB(fenceOf, f)));
}

function sizesOk(hn, f, fs) {
  const a = areaOk(hn, f);
  const b = fenceOk(hn, f, fs);
  return a ? b : false;
}

function rankOk(top, hn, f, fs) {
  const a = binLeBy(hn.rank, top, false);
  const b = sizesOk(hn, f, fs);
  return a ? b : false;
}

function treeOk(top, l, hn, f, fs) {
  const a = parentOk(l, hn.rank, hn.parent, f);
  const b = rankOk(top, hn, f, fs);
  return a ? b : false;
}

function cellOk(top, l, hn, f, fs) {
  const a = closedAll(l, hn, f);
  const b = treeOk(top, l, hn, f, fs);
  return a ? b : false;
}

function fitsAt(rule, top, y, ns) {
  const l = y.item;
  const $s = y.label;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $tc = sides(ns); return cellOk(top, l, $s.value, MkFour($tc.up, $tc.right, $tc.down, $tc.left), rule(l, ns)); }
  }
}

function part1$m$fits(rule, top) {
  return (y, ns) => fitsAt(rule, top, y, ns);
}

function rootHere(par, rt, p) {
  const $s = par;
  switch ($s.tag) {
    case "None": { return posEq(rt, p); }
    default: return true;
  }
}

function placedAt(r, c, y) {
  const $s = y.label;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let hn = $s.value; const $cse0 = MkPos(r, c); const a = rootHere(hn.parent, hn.root, $cse0); const b = posUpTo(hn.root, $cse0); return a ? b : false; }
  }
}

function priceIn(p, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return 0n; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return 0n; }
  default: { let hn = $s$1.value; return posEq(hn.root, p) ? binInt(hn.area) * binInt(hn.fence) : 0n; }
} }
  }
}

function priceOf(lg) {
  return (p) => priceIn(p, atPos(lg, p));
}

function part1$m$certify(rule, text, read, hs) {
  const h = hs.hints;
  return certifyOn(rule, text, read, h, hs.top, labelGrid(read.items, h));
}

function certifyOn(rule, text, read, h, top, lg) {
  return whenTrue(gridAll(part1$m$fits(rule, top), Nil, lg), (ok) => placedOn(rule, text, read, h, top, lg), Refused("refused: the hints don't fit the garden"));
}

function placedOn(rule, text, read, h, top, lg) {
  return whenTrue(gridIx(placedAt, lg), (pl) => part1$m$Certified(MkAnswer(read, sumOfAcc(priceOf(lg), whereFrom(always, Z, read.items), 0n))), Refused("refused: a region's first plot is not where the hints say"));
}

function stepR(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return -1n; }
    case "Down": { return 1n; }
    case "Right":
    default: return 0n;
  }
}

function stepC(d) {
  const $s = d;
  switch ($s.tag) {
    case "Left": { return -1n; }
    case "Right": { return 1n; }
    case "Up":
    default: return 0n;
  }
}

function codeAt(code, lens, n, w, r, c) {
  if (r < 0n || r >= n || c < 0n || c >= arrayGetOr(lens, r, 0n)) {
    return -1n;
  } else {
}
  return arrayGetOr(code, r * w + c, -1n);
}

function hintsOf(own, rows) {
  let n = 0n;
  let w = 0n;
  const lens = [];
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
  const size = n * w;
  const code = arrayFill(size, -1n);
  let r0 = 0n;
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
        let c0 = 0n;
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const pl = $forcur.head;
            $forcur = $forcur.tail;
            {
              {
                const x = natToInt(pl);
                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(code, r0 * w + c0, x);
              }
              c0 = c0 + 1n;
            }
          }
        }
        r0 = r0 + 1n;
      }
    }
  }
  const nats = [];
  let k = Z;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= n + w))) {
        break;
      } else {
}
      {
        const $x1 = nats;
        const $x2 = k;
        $x1.push($x2);
      }
      k = S(k);
    }
  }
  const root = arrayFill(size, -1n);
  const par = arrayFill(size, -1n);
  const depth = arrayFill(size, 0n);
  const order = [];
  let deepest = 0n;
  {
    let s = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        s = s + 1n;
      } else {
}
      $forfirst = false;
      if (!((s < size))) {
        break;
      } else {
}
      if (arrayGetOr(code, s, -1n) >= 0n && arrayGetOr(root, s, -1n) < 0n) {
        {
          const $x1 = root;
          const $x2 = s;
          const $x3 = s;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        let $sh16_head = BigInt(order.length);
        {
          const $x1 = order;
          const $x2 = s;
          $x1.push($x2);
        }
        while (true) {
          if (!(($sh16_head < BigInt(order.length)))) {
            break;
          } else {
}
          const i = arrayGetOr(order, $sh16_head, 0n);
          $sh16_head = $sh16_head + 1n;
          const r = ((($a, $b) => $b === 0n ? 0n : $a / $b))(i, w);
          const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w);
          let di = 0n;
          {
            let $forcur = dirList;
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const d = $forcur.head;
              $forcur = $forcur.tail;
              {
                const rr = r + stepR(d);
                const cc = c + stepC(d);
                if (codeAt(code, lens, n, w, rr, cc) === arrayGetOr(code, i, -1n)) {
                  const j = rr * w + cc;
                  if (arrayGetOr(root, j, -1n) < 0n) {
                    {
                      const $x1 = root;
                      const $x2 = j;
                      const $x3 = s;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                    {
                      const $x1 = par;
                      const $x2 = j;
                      const $x3 = ((di + 2n)) % 4n;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                    const dj = arrayGetOr(depth, i, 0n) + 1n;
                    {
                      const $x1 = depth;
                      const $x2 = j;
                      const $x3 = dj;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                    if (dj > deepest) {
                      deepest = dj;
                    } else {
}
                    {
                      const $x1 = order;
                      const $x2 = j;
                      $x1.push($x2);
                    }
                  } else {
}
                } else {
}
                di = di + 1n;
              }
            }
          }
        }
      } else {
}
    }
  }
  const area = arrayFill(size, 0n);
  const fence = arrayFill(size, 0n);
  {
    let q = BigInt(order.length) - 1n;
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
      const i = arrayGetOr(order, q, 0n);
      const r = ((($a, $b) => $b === 0n ? 0n : $a / $b))(i, w);
      const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w);
      const a = arrayGetOr(area, i, 0n) + 1n;
      const f = arrayGetOr(fence, i, 0n) + own(code, lens, n, w, r, c);
      arraySet(area, i, a);
      {
        const $x1 = fence;
        const $x2 = i;
        const $x3 = f;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      const p = arrayGetOr(par, i, -1n);
      if (p >= 0n) {
        const j = ((($cse0) => (r + stepR($cse0)) * w + (c + stepC($cse0))))(dirAt(p));
        arraySet(area, j, arrayGetOr(area, j, 0n) + a);
        {
          const x = arrayGetOr(fence, j, 0n) + f;
          ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(fence, j, x);
        }
      } else {
}
    }
  }
  const bits = intToNat(64n);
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
          const i = q * w + c;
          const rt = arrayGetOr(root, i, 0n);
          const p = arrayGetOr(par, i, -1n);
          const hn = MkHint(MkPos(arrayGetOr(nats, ((($b) => $b === 0n ? 0n : rt / $b))(w), Z), arrayGetOr(nats, ((($b) => $b === 0n ? 0n : rt % $b))(w), Z)), p < 0n ? None : Some(dirAt(p)), binOfFuel(arrayGetOr(depth, i, 0n), bits), binOfFuel(arrayGetOr(area, i, 0n), bits), binOfFuel(arrayGetOr(fence, i, 0n), bits));
          line = Cons(hn, line);
        }
      }
      out = Cons(line, out);
    }
  }
  return MkHints(out, binOfFuel(deepest, bits));
}

function dirAt(k) {
  return k === 0n ? Up : k === 1n ? Right : k === 2n ? Down : Left;
}

function report(rule, own, text) {
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a map of capital letters"; }
    default: { let read = $s.value; return reportOn(rule, text, read, hintsOf(own, read.items)); }
  }
}

function reportOn(rule, text, read, hs) {
  const $s = part1$m$certify(rule, text, read, hs);
  switch ($s.tag) {
    case "Refused": { return $s.why; }
    default: return showInt($s.answer.n);
  }
}

function runWith(rule, own) {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day12/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $v = report(rule, own, exactLines(txt));
    console.log(typeof $v === "bigint" ? $v.toString() : $v);
  }
}

function pt(r, c) {
  return MkPos(intToNat(r), intToNat(c));
}

function hint(r, c, par, rank, area, fence) {
  return MkHint(pt(r, c), par, natBinOnto(intToNat(rank), BZ), natBinOnto(intToNat(area), BZ), natBinOnto(intToNat(fence), BZ));
}

const smallRows = ((($cse0) => Cons(Cons(Z, Cons(Z, Cons(Z, Cons(Z, Nil)))), Cons(Cons($cse0, Cons($cse0, Cons(S($cse0), Cons(S(S($cse0)), Nil)))), Cons(Cons($cse0, Cons($cse0, Cons(S($cse0), Cons(S($cse0), Nil)))), Cons(Cons(S(S(S($cse0))), Cons(S(S(S($cse0))), Cons(S(S(S($cse0))), Cons(S($cse0), Nil)))), Nil))))))(S(Z));

const smallHints = ((($cse1) => ((($cse0) => Cons(Cons(hint(0n, 0n, None, 0n, 4n, 10n), Cons(hint(0n, 0n, $cse0, 1n, 3n, 7n), Cons(hint(0n, 0n, $cse0, 2n, 2n, 5n), Cons(hint(0n, 0n, $cse0, 3n, 1n, 3n), Nil)))), Cons(Cons(hint(1n, 0n, None, 0n, 4n, 8n), Cons(hint(1n, 0n, $cse0, 1n, 2n, 4n), Cons(hint(1n, 2n, None, 0n, 4n, 10n), Cons(hint(1n, 3n, None, 0n, 1n, 4n), Nil)))), Cons(Cons(hint(1n, 0n, $cse1, 1n, 1n, 2n), Cons(hint(1n, 0n, $cse1, 2n, 1n, 2n), Cons(hint(1n, 2n, $cse1, 1n, 3n, 7n), Cons(hint(1n, 2n, $cse0, 2n, 2n, 5n), Nil)))), Cons(Cons(hint(3n, 0n, None, 0n, 3n, 8n), Cons(hint(3n, 0n, $cse0, 1n, 2n, 5n), Cons(hint(3n, 0n, $cse0, 2n, 1n, 3n), Cons(hint(1n, 2n, $cse1, 3n, 1n, 3n), Nil)))), Nil))))))(Some(Left))))(Some(Up));

function back(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up":
    case "Down": { return Left; }
    case "Right":
    default: return Up;
  }
}

function comes(l, b, c) {
  const a = sameAs(l, b);
  const b$1 = differs(l, c);
  return a ? b$1 : false;
}

function starts(l, n, b, c) {
  const a = differs(l, n);
  const b$1 = comes(l, b, c) ? false : true;
  return a ? b$1 : false;
}

function startL(l, n, b, c) {
  return starts(l, itemOf(n), itemOf(b), itemOf(c));
}

function beginsBy(l, f, k) {
  const u = f.up;
  const lf = f.left;
  const ul = k.left;
  return MkFour(startL(l, u, lf, ul), startL(l, f.right, u, k.up), startL(l, f.down, lf, k.down), startL(l, lf, u, ul));
}

function begins(l, ns) {
  return beginsBy(l, sides(ns), diagonals(ns));
}

function startSides(code, lens, n, w, r, c) {
  const l = codeAt(code, lens, n, w, r, c);
  let k = 0n;
  {
    let $forcur = dirList;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (codeAt(code, lens, n, w, r + stepR(d), c + stepC(d)) !== l) {
          const r1 = r + stepR(back(d));
          const c1 = c + stepC(back(d));
          if (codeAt(code, lens, n, w, r1, c1) !== l || codeAt(code, lens, n, w, r1 + stepR(d), c1 + stepC(d)) === l) {
            k = k + 1n;
          } else {
}
        } else {
}
      }
    }
  }
  return k;
}

function part2$m$main() {
  return runWith(begins, startSides);
}

const smallSides = ((($cse1) => ((($cse0) => Cons(Cons(hint(0n, 0n, None, 0n, 4n, 4n), Cons(hint(0n, 0n, $cse0, 1n, 3n, 1n), Cons(hint(0n, 0n, $cse0, 2n, 2n, 1n), Cons(hint(0n, 0n, $cse0, 3n, 1n, 1n), Nil)))), Cons(Cons(hint(1n, 0n, None, 0n, 4n, 4n), Cons(hint(1n, 0n, $cse0, 1n, 2n, 1n), Cons(hint(1n, 2n, None, 0n, 4n, 8n), Cons(hint(1n, 3n, None, 0n, 1n, 4n), Nil)))), Cons(Cons(hint(1n, 0n, $cse1, 1n, 1n, 1n), Cons(hint(1n, 0n, $cse1, 2n, 1n, 0n), Cons(hint(1n, 2n, $cse1, 1n, 3n, 5n), Cons(hint(1n, 2n, $cse0, 2n, 2n, 4n), Nil)))), Cons(Cons(hint(3n, 0n, None, 0n, 3n, 4n), Cons(hint(3n, 0n, $cse0, 1n, 2n, 1n), Cons(hint(3n, 0n, $cse0, 2n, 1n, 1n), Cons(hint(1n, 2n, $cse1, 3n, 1n, 2n), Nil)))), Nil))))))(Some(Left))))(Some(Up));

const cornerRows = ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons($cse0, Cons(Cons(Z, Cons($cse3, $cse1)), Cons(Cons(Z, Cons(Z, Cons($cse3, $cse2))), Cons($cse0, Nil))))))(Cons(Z, Cons(Z, $cse1)))))(Cons(Z, $cse2))))(Cons(Z, Nil))))(S(Z));

const cornerSides = ((($cse1) => ((($cse0) => Cons(Cons(hint(0n, 0n, None, 0n, 14n, 12n), Cons(hint(0n, 0n, $cse0, 1n, 7n, 5n), Cons(hint(0n, 0n, $cse0, 2n, 6n, 4n), Cons(hint(0n, 0n, $cse0, 3n, 4n, 2n), Nil)))), Cons(Cons(hint(0n, 0n, $cse1, 1n, 6n, 5n), Cons(hint(1n, 1n, None, 0n, 1n, 4n), Cons(hint(0n, 0n, $cse1, 3n, 1n, 2n), Cons(hint(0n, 0n, $cse1, 4n, 3n, 1n), Nil)))), Cons(Cons(hint(0n, 0n, $cse1, 2n, 5n, 4n), Cons(hint(0n, 0n, $cse0, 3n, 3n, 3n), Cons(hint(2n, 2n, None, 0n, 1n, 4n), Cons(hint(0n, 0n, $cse1, 5n, 2n, 1n), Nil)))), Cons(Cons(hint(0n, 0n, $cse1, 3n, 1n, 1n), Cons(hint(0n, 0n, $cse1, 4n, 2n, 1n), Cons(hint(0n, 0n, $cse0, 5n, 1n, 1n), Cons(hint(0n, 0n, $cse1, 6n, 1n, 0n), Nil)))), Nil))))))(Some(Left))))(Some(Up));
part2$m$main();
