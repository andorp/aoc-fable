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

const List = () => "List";
const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const NorthWest = { tag: "NorthWest" };
const North = { tag: "North" };
const NorthEast = { tag: "NorthEast" };
const West = { tag: "West" };
const East = { tag: "East" };
const SouthWest = { tag: "SouthWest" };
const South = { tag: "South" };
const SouthEast = { tag: "SouthEast" };

const Letter = "Letter";
const LX = { tag: "LX" };
const LM = { tag: "LM" };
const LA = { tag: "LA" };
const LS = { tag: "LS" };
const Junk = { tag: "Junk" };

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const MkFlags = (nw, nn, ne, ww, ee, sw, ss, se) => ({ tag: "MkFlags", nw, nn, ne, ww, ee, sw, ss, se });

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

function eqB(u, v) {
  return u ? v : v ? false : true;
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

function sumOf(cnt, ks) {
  const $s = ks;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: return cnt($s.head) + sumOf(cnt, $s.tail);
  }
}

function nb(r, c, d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { const $s$1 = r; switch ($s$1.tag) {
  case "Z": { return None; }
  default: return Some(MkPos($s$1.pred, c));
} }
    case "Right": { return Some(MkPos(r, S(c))); }
    case "Down": { return Some(MkPos(S(r), c)); }
    default: { const $s$1 = c; switch ($s$1.tag) {
  case "Z": { return None; }
  default: return Some(MkPos(r, $s$1.pred));
} }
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

function nbAt(g, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let q = $s.value; return nth2(g, q.r, q.c); }
  }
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

function nbP(p, d) {
  return nb(p.r, p.c, d);
}

function andThen(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return nbP($s.value, d);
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

const allWays = Cons(NorthWest, Cons(North, Cons(NorthEast, Cons(West, Cons(East, Cons(SouthWest, Cons(South, Cons(SouthEast, Nil))))))));

function wayStep(p, w) {
  const $s = w;
  switch ($s.tag) {
    case "NorthWest": { return andThen(nbP(p, Up), Left); }
    case "North": { return nbP(p, Up); }
    case "NorthEast": { return andThen(nbP(p, Up), Right); }
    case "West": { return nbP(p, Left); }
    case "East": { return nbP(p, Right); }
    case "SouthWest": { return andThen(nbP(p, Down), Left); }
    case "South": { return nbP(p, Down); }
    default: return andThen(nbP(p, Down), Right);
  }
}

function wayOn(o, w) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return wayStep($s.value, w);
  }
}

function wayIx(w) {
  const $s = w;
  switch ($s.tag) {
    case "NorthWest": { return Z; }
    case "North": { return S(Z); }
    case "NorthEast": { return S(S(Z)); }
    case "West": { return S(S(S(Z))); }
    case "East": { return S(S(S(S(Z)))); }
    case "SouthWest": { return S(S(S(S(S(Z))))); }
    case "South": { return S(S(S(S(S(S(Z)))))); }
    default: return S(S(S(S(S(S(S(Z)))))));
  }
}

function ringAt(ns, w) {
  const o = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ns, wayIx(w));
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return $s.value;
  }
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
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

function Letter$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "LX": { const $s$1 = $b; switch ($s$1.tag) {
  case "LX": { return true; }
  case "LM":
  case "LA":
  case "LS":
  default: return false;
} }
    case "LM": { const $s$1 = $b; switch ($s$1.tag) {
  case "LX": { return false; }
  case "LM": { return true; }
  case "LA":
  case "LS":
  default: return false;
} }
    case "LA": { const $s$1 = $b; switch ($s$1.tag) {
  case "LX":
  case "LM": { return false; }
  case "LA": { return true; }
  case "LS":
  default: return false;
} }
    case "LS": { const $s$1 = $b; switch ($s$1.tag) {
  case "LX":
  case "LM":
  case "LA": { return false; }
  case "LS": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "LX":
  case "LM":
  case "LA":
  case "LS": { return false; }
  default: return true;
} }
  }
}

const Grid = List;

function letterOf(c) {
  return String$whas$wEq.eq(c, "X") ? LX : String$whas$wEq.eq(c, "M") ? LM : String$whas$wEq.eq(c, "A") ? LA : String$whas$wEq.eq(c, "S") ? LS : Junk;
}

function part1$m$rowOf(line) {
  return map(letterOf, charsOf(line));
}

function gridOf(lines) {
  return map(part1$m$rowOf, lines);
}

function isAt(o, l) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return Letter$whas$wEq$m$eq($s.value, l);
  }
}

function reads($p0, $p1, $p2, $p3) {
  while (true) {
    let g = $p0;
    let o = $p1;
    let w = $p2;
    let ws = $p3;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let l = $v.head; let more = $v.tail; if (isAt(nbAt(g, o), l)) {
  $p0 = g;
  $p1 = wayOn(o, w);
  $p2 = w;
  $p3 = more;
  continue;
} else {
  return false;
} }
    }
  }
}

const xmas = Cons(LX, Cons(LM, Cons(LA, Cons(LS, Nil))));

function flag(f, w) {
  const $s = w;
  switch ($s.tag) {
    case "NorthWest": { return f.nw; }
    case "North": { return f.nn; }
    case "NorthEast": { return f.ne; }
    case "West": { return f.ww; }
    case "East": { return f.ee; }
    case "SouthWest": { return f.sw; }
    case "South": { return f.ss; }
    default: return f.se;
  }
}

function flagOf(o, w) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return flag($s.value, w);
  }
}

function part1$m$restOf(l) {
  const $s = l;
  switch ($s.tag) {
    case "LX": { return Some(Cons(LM, Cons(LA, Cons(LS, Nil)))); }
    case "LM": { return Some(Cons(LA, Cons(LS, Nil))); }
    case "LA": { return Some(Cons(LS, Nil)); }
    case "LS": { return Some(Nil); }
    default: return None;
  }
}

function letterAt(rows, r, c) {
  const $s = arrayGet(rows, r);
  switch ($s.tag) {
    case "None": { return None; }
    default: return arrayGet($s.value, c);
  }
}

function along($p0, $p1, $p2, $p3, $p4, $p5) {
  while (true) {
    let rows = $p0;
    let r = $p1;
    let c = $p2;
    let dr = $p3;
    let dc = $p4;
    let ws = $p5;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let l = $v.head; let more = $v.tail; if (isAt(letterAt(rows, r, c), l)) {
  $p0 = rows;
  $p1 = r + dr;
  $p2 = c + dc;
  $p3 = dr;
  $p4 = dc;
  $p5 = more;
  continue;
} else {
  return false;
} }
    }
  }
}

function goes(rows, r, c, dr, dc) {
  const $s = letterAt(rows, r, c);
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = part1$m$restOf($s.value); switch ($s$1.tag) {
  case "None": { return false; }
  default: return along(rows, r + dr, c + dc, dr, dc, $s$1.value);
} }
  }
}

function flagsAt(rows, r, c) {
  return MkFlags(goes(rows, r, c, -1n, -1n), goes(rows, r, c, -1n, 0n), goes(rows, r, c, -1n, 1n), goes(rows, r, c, 0n, -1n), goes(rows, r, c, 0n, 1n), goes(rows, r, c, 1n, -1n), goes(rows, r, c, 1n, 0n), goes(rows, r, c, 1n, 1n));
}

function hintOf(g) {
  const rows = [];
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
        {
          const x = arrayFromList(row);
          ((($x1, $x2) => {
  $x1.push($x2);
}))(rows, x);
        }
      }
    }
  }
  let out = Nil;
  {
    let r = BigInt(rows.length) - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        r = r - 1n;
      } else {
}
      $forfirst = false;
      if (!((r >= 0n))) {
        break;
      } else {
}
      const w = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let row = $sw.value; return BigInt(row.length); }
  }
}))(arrayGet(rows, r));
      let line = Nil;
      {
        let c = w - 1n;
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
          line = Cons(flagsAt(rows, r, c), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return out;
}

function nextIs(m, o, w) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let y = $s.value; return Letter$whas$wEq$m$eq(y.item, m) ? flagOf(y.label, w) : false; }
  }
}

function expect(l, o, w) {
  const $s = l;
  switch ($s.tag) {
    case "LX": { return nextIs(LM, o, w); }
    case "LM": { return nextIs(LA, o, w); }
    case "LA": { return nextIs(LS, o, w); }
    case "LS": { return true; }
    default: return false;
  }
}

function wayOk(x, ns, w) {
  return eqB(flagOf(x.label, w), expect(x.item, ringAt(ns, w), w));
}

function cellOk(x, ns) {
  return allWith((w) => wayOk(x, ns, w), allWays);
}

function startsAt(x, w) {
  return nextIs(LX, Some(x), w);
}

function waysCount(lg) {
  return (w) => countPasses((x, ns) => startsAt(x, w), lg);
}

function part1$m$certify(g, h) {
  return certifyOn(g, h, labelGrid(g, h));
}

function certifyOn(g, h, lg) {
  return whenTrue(gridAll(cellOk, Nil, lg), (ok) => Some(MkAnswer(sumOf(waysCount(lg), allWays))), None);
}

function report(lines) {
  const g = map(part1$m$rowOf, lines);
  const $s = part1$m$certify(g, hintOf(g));
  switch ($s.tag) {
    case "None": { return "refused: the flags found don't pass the test"; }
    default: return showInt($s.value.n);
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day04/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}

const picture = map(part1$m$rowOf, Cons("..X...", Cons(".SAMX.", Cons(".A..A.", Cons("XMAS.S", Cons(".X....", Nil))))));
main();
