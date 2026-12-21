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

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkFour = (up, right, down, left) => ({ tag: "MkFour", up, right, down, left });

const MkRead = (items) => ({ tag: "MkRead", items });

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

const Tile = "Tile";
const Level = (h) => ({ tag: "Level", h });
const Impassable = { tag: "Impassable" };

const Climb = (g, p, q) => "Climb";

const MkAnswer = (read, n) => ({ tag: "MkAnswer", read, n });

const MkHint = (self, tops) => ({ tag: "MkHint", self, tops });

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

function posIn($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let q = $v.head; let rest = $v.tail; if (posEq(p, q)) {
  return true;
} else {
  $p0 = p;
  $p1 = rest;
  continue;
} }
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

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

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

function allPairs($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (allWith((y) => g(x, y), rest)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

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

function mark(t) {
  const $s = t;
  switch ($s.tag) {
    case "Level": { return showInt(digitInt($s.h)); }
    default: return ".";
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function tileOf(s) {
  const $s = digitOf(s);
  switch ($s.tag) {
    case "None": { return Impassable; }
    default: return Level($s.value);
  }
}

function guess(line) {
  return map(tileOf, charsOf(line));
}

function rowsOf(read) {
  return read.items;
}

function heightIs(o, k) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Level": { return digitInt($s$1.h) === k; }
  default: return false;
} }
  }
}

function isFoot(t) {
  return heightIs(Some(t), 0n);
}

function isTop(o) {
  return heightIs(o, 9n);
}

function rises(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Level": { return heightIs(b, digitInt($s$1.h) + 1n); }
  default: return false;
} }
  }
}

function Climbs(g) {
  return (p, q) => Climb(g, p, q);
}

function trailheads(g) {
  return whereFrom(isFoot, Z, g);
}

function topsOf(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return Nil; }
    default: return $s.value.tops;
  }
}

function topOk(t, s, ts) {
  return heightIs(t, 9n) ? posIn(s, ts) : true;
}

function within(ts, us) {
  return allWith((n) => posIn(n, ts), us);
}

function closedOk(t, ts, o) {
  return rises(t, itemOf(o)) ? within(ts, topsOf(o)) : true;
}

function fromSide(t, n, o) {
  return rises(t, itemOf(o)) ? posIn(n, topsOf(o)) : false;
}

function reason(t, s, f, n) {
  return (heightIs(t, 9n) ? posEq(n, s) : false) ? true : anyDirs((d) => fromSide(t, n, pick(d, f)));
}

function part1$m$apart(ts) {
  return allPairs((a, b) => posEq(a, b) ? false : true, ts);
}

function cellOk(t, s, ts, f) {
  const a = topOk(t, s, ts);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(part1$m$apart(ts))))(allWith((n) => reason(t, s, f, n), ts)))))(allDirs((d) => closedOk(t, ts, pick(d, f))));
  return a ? b : false;
}

function fitsBy(t, lab, f) {
  const $s = lab;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let hn = $s.value; return cellOk(t, hn.self, hn.tops, f); }
  }
}

function part1$m$fits(y, ns) {
  const $tc = sides(ns);
  return fitsBy(Some(y.item), y.label, MkFour($tc.up, $tc.right, $tc.down, $tc.left));
}

function selfOk(r, c, y) {
  const $s = y.label;
  switch ($s.tag) {
    case "None": { return true; }
    default: return posEq($s.value.self, MkPos(r, c));
  }
}

function left(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Z; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Level": { return intToNat(9n - digitInt($s$1.h)); }
  default: return Z;
} }
  }
}

function score(lg) {
  return (z) => natToInt(lengthNat(topsOf(atPos(lg, z))));
}

function heightOf(t) {
  const $s = t;
  switch ($s.tag) {
    case "Level": { return digitInt($s.h); }
    default: return -1n;
  }
}

function hints(rows) {
  let n = 0n;
  let w = 0n;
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
        const len = natToInt(lengthNat(row));
        if (len > w) {
          w = len;
        } else {
}
        n = n + 1n;
      }
    }
  }
  const size = n * w;
  const hgt = arrayFill(size, -2n);
  const lens = [];
  let r = 0n;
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
        let c = 0n;
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const t = $forcur.head;
            $forcur = $forcur.tail;
            {
              {
                const x = heightOf(t);
                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(hgt, r * w + c, x);
              }
              c = c + 1n;
            }
          }
        }
        {
          const $x1 = lens;
          const $x2 = c;
          $x1.push($x2);
        }
        r = r + 1n;
      }
    }
  }
  const nats = [];
  let k = Z;
  const top = n > w ? n : w;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= top))) {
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
  const pos = [];
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < size))) {
        break;
      } else {
}
      {
        const x = MkPos(arrayGetOr(nats, ((($a, $b) => $b === 0n ? 0n : $a / $b))(i, w), Z), arrayGetOr(nats, ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w), Z));
        ((($x1, $x2) => {
  $x1.push($x2);
}))(pos, x);
      }
    }
  }
  const codes = arrayFill(size, Nil);
  const stamp = arrayFill(size, -1n);
  {
    let lv = 9n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        lv = lv - 1n;
      } else {
}
      $forfirst = false;
      if (!((lv >= 0n))) {
        break;
      } else {
}
      {
        let i = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            i = i + 1n;
          } else {
}
          $forfirst = false;
          if (!((i < size))) {
            break;
          } else {
}
          if (arrayGetOr(hgt, i, -2n) === lv) {
            if (lv === 9n) {
              {
                const $x1 = codes;
                const $x2 = i;
                const $x3 = Cons(i, Nil);
                if ($x2 >= 0n && Number($x2) < $x1.length) {
                  $x1[Number($x2)] = $x3;
                } else {
}
              }
            } else {
              const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w);
              let acc = Nil;
              {
                let $forcur = Cons(i - w, Cons(i + w, Cons(c > 0n ? i - 1n : -1n, Cons(c < w - 1n ? i + 1n : -1n, Nil))));
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const j = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    if (j >= 0n && j < size && arrayGetOr(hgt, j, -2n) === lv + 1n) {
                      {
                        let $forcur = arrayGetOr(codes, j, Nil);
                        while (true) {
                          if ($forcur.tag === "Nil") {
                            break;
                          } else {
}
                          const u = $forcur.head;
                          $forcur = $forcur.tail;
                          {
                            if (arrayGetOr(stamp, u, -1n) !== i) {
                              arraySet(stamp, u, i);
                              acc = Cons(u, acc);
                            } else {
}
                          }
                        }
                      }
                    } else {
}
                  }
                }
              }
              {
                const $x1 = codes;
                const $x2 = i;
                const $x3 = acc;
                if ($x2 >= 0n && Number($x2) < $x1.length) {
                  $x1[Number($x2)] = $x3;
                } else {
}
              }
            }
          } else {
}
        }
      }
    }
  }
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
          let ps = Nil;
          {
            let $forcur = arrayGetOr(codes, i, Nil);
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const u = $forcur.head;
              $forcur = $forcur.tail;
              {
                ps = Cons(arrayGetOr(pos, u, MkPos(Z, Z)), ps);
              }
            }
          }
          line = Cons(MkHint(arrayGetOr(pos, i, MkPos(Z, Z)), ps), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return out;
}

function part1$m$certify(text, read, h) {
  return certifyOn(text, read, h, labelGrid(read.items, h));
}

function certifyOn(text, read, h, lg) {
  return whenTrue(gridAll(part1$m$fits, Nil, lg), (ok) => whenTrue(gridIx(selfOk, lg), (pl) => part1$m$Certified(MkAnswer(read, sumOfAcc(score(lg), whereFrom(isFoot, Z, read.items), 0n))), Refused("refused: a hint names the wrong position")), Refused("refused: the lists of 9s don't fit the map"));
}

function report(text) {
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a map of digits and ."; }
    default: { let read = $s.value; return reportOn(text, read, hints(read.items)); }
  }
}

function reportOn(text, read, h) {
  const $s = part1$m$certify(text, read, h);
  switch ($s.tag) {
    case "Refused": { return $s.why; }
    default: return showInt($s.answer.n);
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day10/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $v = report(exactLines(txt));
    console.log(typeof $v === "bigint" ? $v.toString() : $v);
  }
}

function pt(r, c) {
  return MkPos(intToNat(r), intToNat(c));
}

const oneRows = ((($cse5) => ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons(Level(D0), Cons($cse0, Cons($cse1, Cons($cse2, Nil)))), Cons(Cons($cse0, Cons($cse1, Cons($cse2, Cons(Level(D4), Nil)))), Cons(Cons($cse3, Cons($cse4, Cons($cse5, Cons(Level(D5), Nil)))), Cons(Cons(Level(D9), Cons($cse3, Cons($cse4, Cons($cse5, Nil)))), Nil))))))(Level(D1))))(Level(D2))))(Level(D3))))(Level(D8))))(Level(D7))))(Level(D6));

const oneHints = Cons(Cons(MkHint(pt(0n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(0n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(0n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(0n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Cons(Cons(MkHint(pt(1n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(1n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(1n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(1n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Cons(Cons(MkHint(pt(2n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Cons(Cons(MkHint(pt(3n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 1n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 2n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 3n), Cons(pt(3n, 0n), Nil)), Nil)))), Nil))));

const exampleLines = Cons("89010123", Cons("78121874", Cons("87430965", Cons("96549874", Cons("45678903", Cons("32019012", Cons("01329801", Cons("10456732", Nil))))))));

const exampleRows = ((($cse11) => ((($cse10) => ((($cse9) => ((($cse8) => ((($cse7) => ((($cse6) => ((($cse5) => ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons($cse0, Cons($cse1, Cons($cse2, Cons($cse3, Cons($cse2, Cons($cse3, Cons($cse4, $cse5))))))), Cons(Cons($cse7, Cons($cse0, Cons($cse3, Cons($cse4, Cons($cse3, Cons($cse0, Cons($cse7, $cse8))))))), Cons(Cons($cse0, Cons($cse7, Cons($cse9, Cons($cse6, Cons($cse2, Cons($cse1, Cons($cse10, Cons($cse11, Nil)))))))), Cons(Cons($cse1, Cons($cse10, Cons($cse11, Cons($cse9, Cons($cse1, Cons($cse0, Cons($cse7, $cse8))))))), Cons(Cons($cse9, Cons($cse11, Cons($cse10, Cons($cse7, Cons($cse0, Cons($cse1, Cons($cse2, $cse5))))))), Cons(Cons($cse6, Cons($cse4, Cons($cse2, Cons($cse3, Cons($cse1, Cons($cse2, Cons($cse3, Cons($cse4, Nil)))))))), Cons(Cons($cse2, Cons($cse3, Cons($cse6, Cons($cse4, Cons($cse1, Cons($cse0, Cons($cse2, Cons($cse3, Nil)))))))), Cons(Cons($cse3, Cons($cse2, Cons($cse9, Cons($cse11, Cons($cse10, Cons($cse7, Cons($cse6, Cons($cse4, Nil)))))))), Nil))))))))))(Level(D8))))(Level(D9))))(Level(D0))))(Level(D1))))(Level(D2))))(Cons($cse6, Nil))))(Level(D3))))(Level(D7))))(Cons($cse9, Nil))))(Level(D4))))(Level(D6))))(Level(D5));

const exampleHints = Cons(Cons(MkHint(pt(0n, 0n), Cons(pt(0n, 1n), Nil)), Cons(MkHint(pt(0n, 1n), Cons(pt(0n, 1n), Nil)), Cons(MkHint(pt(0n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(0n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(0n, 4n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))))))), Cons(MkHint(pt(0n, 5n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(0n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(0n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(1n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))), Cons(MkHint(pt(1n, 1n), Cons(pt(0n, 1n), Nil)), Cons(MkHint(pt(1n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(1n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(1n, 4n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(1n, 5n), Cons(pt(2n, 5n), Nil)), Cons(MkHint(pt(1n, 6n), Cons(pt(2n, 5n), Nil)), Cons(MkHint(pt(1n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(2n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(2n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))), Cons(MkHint(pt(2n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(2n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(2n, 4n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(2n, 5n), Cons(pt(2n, 5n), Nil)), Cons(MkHint(pt(2n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(2n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(3n, 0n), Cons(pt(3n, 0n), Nil)), Cons(MkHint(pt(3n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil))), Cons(MkHint(pt(3n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(3n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Nil)))))), Cons(MkHint(pt(3n, 4n), Cons(pt(3n, 4n), Nil)), Cons(MkHint(pt(3n, 5n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(3n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(3n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(4n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(4n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(4n, 2n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))), Cons(MkHint(pt(4n, 3n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))), Cons(MkHint(pt(4n, 4n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))), Cons(MkHint(pt(4n, 5n), Cons(pt(4n, 5n), Nil)), Cons(MkHint(pt(4n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(4n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(5n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(5n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(5n, 2n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(5n, 3n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(5n, 4n), Cons(pt(5n, 4n), Nil)), Cons(MkHint(pt(5n, 5n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(5n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(5n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(6n, 0n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(6n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(6n, 2n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 3n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 4n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 5n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(6n, 6n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Cons(MkHint(pt(6n, 7n), Cons(pt(2n, 5n), Cons(pt(4n, 5n), Cons(pt(3n, 4n), Nil)))), Nil)))))))), Cons(Cons(MkHint(pt(7n, 0n), Nil), Cons(MkHint(pt(7n, 1n), Cons(pt(0n, 1n), Cons(pt(3n, 0n), Cons(pt(3n, 4n), Cons(pt(4n, 5n), Cons(pt(5n, 4n), Nil)))))), Cons(MkHint(pt(7n, 2n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 3n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 4n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 5n), Cons(pt(6n, 4n), Nil)), Cons(MkHint(pt(7n, 6n), Nil), Cons(MkHint(pt(7n, 7n), Nil), Nil)))))))), Nil))))))));
main();
