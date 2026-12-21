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

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkRead = (items) => ({ tag: "MkRead", items });

const Space = { tag: "Space" };
const Splitter = { tag: "Splitter" };
const Start = { tag: "Start" };

const MkManifold = (read) => ({ tag: "MkManifold", read });

const Went = "Went";
const WentLeft = { tag: "WentLeft" };
const WentRight = { tag: "WentRight" };

const part2$m$Run = (g, o, js) => "part2.Run";

const Timeline = "Timeline";
const MkTimeline = (from, went) => ({ tag: "MkTimeline", from, went });

const Lived = (g, p, js) => "Lived";

const part2$m$MkAnswer = (m, n) => ({ tag: "part2.MkAnswer", m, n });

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

function binInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return 0n; }
    case "B0": { return 2n * binInt($s.h); }
    default: return 2n * binInt($s.h) + 1n;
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

function allPass(t, g) {
  return gridAll(t, Nil, g);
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

function mark(x) {
  const $s = x;
  switch ($s.tag) {
    case "Space": { return "."; }
    case "Splitter": { return "^"; }
    default: return "S";
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function part1$m$cellOf(s) {
  return String$whas$wEq.eq(s, "^") ? Splitter : String$whas$wEq.eq(s, "S") ? Start : Space;
}

function guess(line) {
  return map(part1$m$cellOf, charsOf(line));
}

function isStart(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Space":
  case "Splitter": { return false; }
  default: return true;
} }
  }
}

function isSplitter(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Space": { return false; }
  case "Splitter": { return true; }
  default: return false;
} }
  }
}

function startsIn($p0, $p1) {
  while (true) {
    let row = $p0;
    let acc = $p1;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = succIf(isStart(Some(x)), acc); continue; }
    }
  }
}

function starts($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let row = $v.head; let rest = $v.tail; $p0 = rest; $p1 = startsIn(row, acc); continue; }
    }
  }
}

function oneStart(rows) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(starts(rows, Z), S(Z));
}

function manifoldOf(text, read) {
  return whenTrue(oneStart(read.items), (one) => Some(MkManifold(read)), None);
}

const exampleLines = Cons(".......S.......", Cons("...............", Cons(".......^.......", Cons("...............", Cons("......^.^......", Cons("...............", Cons(".....^.^.^.....", Cons("...............", Cons("....^.^...^....", Cons("...............", Cons("...^.^...^.^...", Cons("...............", Cons("..^...^.....^..", Cons("...............", Cons(".^.^.^.^.^...^.", Cons("...............", Nil))))))))))))))));

const drawing = Cons(".......S.......", Cons(".......|.......", Cons("......|^|......", Cons("......|.|......", Cons(".....|^|^|.....", Cons(".....|.|.|.....", Cons("....|^|^|^|....", Cons("....|.|.|.|....", Cons("...|^|^|||^|...", Cons("...|.|.|||.|...", Cons("..|^|^|||^|^|..", Cons("..|.|.|||.|.|..", Cons(".|^|||^||.||^|.", Cons(".|.|||.||.||.|.", Cons("|^|^|^|^|^|||^|", Cons("|.|.|.|.|.|||.|", Nil))))))))))))))));

const part1$m$exampleRows = map(guess, exampleLines);

function beamOf(above, x) {
  return String$whas$wEq.eq(x, "|") ? true : String$whas$wEq.eq(x, "S") ? true : String$whas$wEq.eq(x, "^") ? String$whas$wEq.eq(above, "|") ? true : String$whas$wEq.eq(above, "S") : false;
}

function drawnRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let above = $p0;
    let row = $p1;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = above; switch ($v1.tag) {
  case "Nil": { let $n = Cons(beamOf(".", x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = Nil; $p1 = rest; continue; }
  default: { let a = $v1.head; let more = $v1.tail; let $n = Cons(beamOf(a, x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; $p1 = rest; continue; }
} }
    }
  }
}

function part1$m$drawn($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let above = $p0;
    let lines = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let l = $v.head; let rest = $v.tail; let $n = Cons(drawnRow(above, charsOf(l)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = charsOf(l); $p1 = rest; continue; }
    }
  }
}

const drawnMarks = part1$m$drawn(Nil, drawing);

const part1$m$smallLines = Cons(".S", Cons(".^", Cons("..", Nil)));

const part1$m$smallRows = Cons(Cons(Space, Cons(Start, Nil)), Cons(Cons(Space, Cons(Splitter, Nil)), Cons(Cons(Space, Cons(Space, Nil)), Nil)));

const smallRead = MkRead(part1$m$smallRows);

const part1$m$small = MkManifold(smallRead);

const smallMarks = ((($cse0) => Cons(Cons(false, $cse0), Cons(Cons(true, $cse0), Cons(Cons(true, Cons(false, Nil)), Nil)))))(Cons(true, Nil));

const part1$m$pairLines = Cons("..S", Cons(".^^", Nil));

const part1$m$pairRows = Cons(Cons(Space, Cons(Space, Cons(Start, Nil))), Cons(Cons(Space, Cons(Splitter, Cons(Splitter, Nil))), Nil));

const part1$m$pair = MkManifold(MkRead(part1$m$pairRows));

function Timelines(g) {
  return (t) => Lived(g, t.from, t.went);
}

const one = B1(BZ);

function num(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return BZ; }
    default: return $s.value;
  }
}

function onward(o) {
  return (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(itemOf(o)) ? num(o) : one;
}

function settled(o, d, l, rt) {
  return isSplitter(itemOf(o)) ? (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(sumIs(num(o), onward(l), onward(rt)))))(isSplitter(itemOf(rt)) ? false : true))))(isSplitter(itemOf(l)) ? false : true) : binEq(num(o), onward(d));
}

function holds(x, ns) {
  const $s = ns;
  switch ($s.tag) {
    case "Nil": { return true; }
    default: { const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return true; }
  default: { const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return true; }
  default: { const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Nil": { return true; }
  default: { let l = $s$3.head; const $s$4 = $s$3.tail; switch ($s$4.tag) {
  case "Nil": { return true; }
  default: { let rt = $s$4.head; const $s$5 = $s$4.tail; switch ($s$5.tag) {
  case "Nil": { return true; }
  default: { const $s$6 = $s$5.tail; switch ($s$6.tag) {
  case "Nil": { return true; }
  default: return settled(Some(x), $s$6.head, l, rt);
} }
} }
} }
} }
} }
} }
  }
}

function onlyAt(p0) {
  return (r, c, x) => isStart(Some(x)) ? posEq(MkPos(r, c), p0) : true;
}

function here(g, t, r, c) {
  return nth2(labelGrid(g, t), r, c);
}

function table(rows) {
  let $sh1_below = arrayFill(0n, one);
  let counts = Nil;
  {
    let $forcur = reverseOnto(rows, Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        const cells = arrayFromList(row);
        const w = BigInt(cells.length);
        const $sh6_here = arrayFill(w, one);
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
            if (!isSplitter(Some(arrayGetOr(cells, c, Space)))) {
              {
                const x = arrayGetOr($sh1_below, c, one);
                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))($sh6_here, c, x);
              }
            } else {
}
          }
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
            if (isSplitter(Some(arrayGetOr(cells, c, Space)))) {
              {
                const x = add(arrayGetOr($sh6_here, c - 1n, one), arrayGetOr($sh6_here, c + 1n, one));
                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))($sh6_here, c, x);
              }
            } else {
}
          }
        }
        counts = Cons(arrayToList($sh6_here), counts);
        $sh1_below = $sh6_here;
      }
    }
  }
  return counts;
}

function startIn($p0, $p1) {
  while (true) {
    let row = $p0;
    let c = $p1;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let x = $v.head; let rest = $v.tail; if (isStart(Some(x))) {
  return Some(c);
} else {
  $p0 = rest;
  $p1 = S(c);
  continue;
} }
    }
  }
}

function startOf($p0, $p1) {
  while (true) {
    let rows = $p0;
    let r = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = startIn(row, Z); switch ($v1.tag) {
  case "None": { $p0 = rest; $p1 = S(r); continue; }
  default: return Some(MkPos(r, $v1.value));
} }
    }
  }
}

function part2$m$certify(text, m, t) {
  const $s = startOf(m.read.items, Z);
  switch ($s.tag) {
    case "None": { return None; }
    default: { let p = $s.value; return certifyAt(text, m, t, p.r, p.c); }
  }
}

function certifyAt(text, m, t, r0, c0) {
  return whenTrue(allPass(holds, labelGrid(m.read.items, t)), (ok) => whenTrue(isStart(nth2(m.read.items, r0, c0)), (entry) => whenTrue(gridIx(onlyAt(MkPos(r0, c0)), m.read.items), (only) => Some(part2$m$MkAnswer(m, binInt(onward(here(m.read.items, t, r0, c0))))), None), None), None);
}

function part2$m$report(text) {
  const read = readBack(render, guess, text);
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a diagram of ., ^ and S"; }
    default: { const $s$1 = manifoldOf(text, $s.value); switch ($s$1.tag) {
  case "None": { return "refused: not exactly one S"; }
  default: { let m = $s$1.value; return part2$m$reportOn(text, m, table(m.read.items)); }
} }
  }
}

function part2$m$reportOn(text, m, t) {
  const $s = part2$m$certify(text, m, t);
  switch ($s.tag) {
    case "None": { return "refused: the counts found don't fit the rules"; }
    default: return showInt($s.value.n);
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day07/input";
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

const part2$m$exampleRows = map(guess, exampleLines);

const alwaysLeftWent = Cons(WentLeft, Cons(WentLeft, Cons(WentLeft, Cons(WentLeft, Cons(WentLeft, Cons(WentLeft, Cons(WentLeft, Nil)))))));

const alternatingWent = Cons(WentLeft, Cons(WentRight, Cons(WentLeft, Cons(WentRight, Cons(WentLeft, Nil)))));

const roundaboutWent = Cons(WentLeft, Cons(WentLeft, Cons(WentLeft, Cons(WentRight, Cons(WentRight, Cons(WentLeft, Cons(WentRight, Nil)))))));

const part2$m$smallLines = Cons(".S", Cons(".^", Cons("..", Nil)));

const part2$m$smallRows = Cons(Cons(Space, Cons(Start, Nil)), Cons(Cons(Space, Cons(Splitter, Nil)), Cons(Cons(Space, Cons(Space, Nil)), Nil)));

const part2$m$small = MkManifold(MkRead(part2$m$smallRows));

const smallTable = ((($cse0) => Cons($cse0, Cons($cse0, Cons(Cons(one, Cons(one, Nil)), Nil)))))(Cons(one, Cons(B0(one), Nil)));

const part2$m$pairLines = Cons("..S", Cons(".^^", Nil));

const part2$m$pairRows = Cons(Cons(Space, Cons(Space, Cons(Start, Nil))), Cons(Cons(Space, Cons(Splitter, Cons(Splitter, Nil))), Nil));

const part2$m$pair = MkManifold(MkRead(part2$m$pairRows));
part2$m$main();
