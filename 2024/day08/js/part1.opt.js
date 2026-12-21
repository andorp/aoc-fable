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

const KeyString = { tag: "KeyString" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const Labelled = () => "Labelled";
const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const Mark = "Mark";
const Clear = { tag: "Clear" };
const By = (a, b) => ({ tag: "By", a, b });

const Ant = "Ant";
const MkAnt = (at, what) => ({ tag: "MkAnt", at, what });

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

const Grid = List;

function gridOf(lines) {
  return map(charsOf, lines);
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

function twiceAsFar(p, a, b) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(natAdd(a.r, p.r), dbl(b.r)) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(natAdd(a.c, p.c), dbl(b.c)) : false;
}

function posOf(r, c) {
  return MkPos(intToNat(r), intToNat(c));
}

function hintOf(g) {
  const rows = [];
  const groups = new Map();
  const antR = [];
  const antC = [];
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
        {
          const $x1 = rows;
          const $x2 = marks;
          $x1.push($x2);
        }
        r = r + 1n;
      }
    }
  }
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
              let j = 0n;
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
                if (i !== j) {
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
                  const pr = 2n * br - ar;
                  const pc = 2n * bc - ac;
                  if (pr >= 0n && pc >= 0n) {
                    {
                      const $s = arrayGet(rows, pr);
                      if ($s.tag === "None") {
} else {
                        {
                          const marks = $s.value;
                          {
                            const $s = arrayGet(marks, pc);
                            if ($s.tag === "None") {
} else {
                              {
                                const m = $s.value;
                                {
                                  const $s = m;
                                  if ($s.tag === "Clear") {
                                    {
                                      const x = By(posOf(ar, ac), posOf(br, bc));
                                      ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(marks, pc, x);
                                    }
                                  } else {
                                    {
}
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  } else {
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

const Cell = Labelled;

function laid(g, h) {
  return labelGrid(g, h);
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

function pairMeets(g, p, a, b) {
  return sameFrequency(atPos(g, a), atPos(g, b)) ? posEq(a, b) ? false : twiceAsFar(p, a, b) : false;
}

function markOk(g, r, c, x) {
  const $s = x.label;
  switch ($s.tag) {
    case "None": { return true; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Clear": { return true; }
  default: return pairMeets(g, MkPos(r, c), $s$1.a, $s$1.b);
} }
  }
}

function marksOk(g) {
  return (r, c, x) => markOk(g, r, c, x);
}

function mirror(a, b) {
  return MkPos(natSub(dbl(b.r), a.r), natSub(dbl(b.c), a.c));
}

function markedAt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return markedCell($s.value);
  }
}

function landed(lg, a, b, q) {
  return twiceAsFar(q, a, b) ? markedAt(atPos(lg, q)) : true;
}

function apartCovered(lg, same, a, b) {
  return same ? true : landed(lg, a, b, mirror(a, b));
}

function covered(lg, sf, a, b) {
  return sf ? apartCovered(lg, posEq(a, b), a, b) : true;
}

function tag(g) {
  return (p) => MkAnt(p, atPos(g, p));
}

function antsOf(g) {
  return map(tag(g), whereFrom(antenna, Z, g));
}

function pairCovered(lg, x, y) {
  return covered(lg, sameFrequency(x.what, y.what), x.at, y.at);
}

function pairsCovered(lg) {
  return (x, y) => pairCovered(lg, x, y);
}

function marksCount(lg) {
  return countPasses((x, ns) => markedCell(x), lg);
}

function part1$m$certify(g, h) {
  return certifyOn(g, labelGrid(g, h), antsOf(g));
}

function certifyOn(g, lg, ants) {
  return whenTrue(gridIx(marksOk(g), lg), (ok1) => whenTrue(crossAll(pairsCovered(lg), ants, ants), (ok2) => part1$m$Certified(MkAnswer(marksCount(lg))), Refused("an antinode of a pair of antennas is not marked")), Refused("a mark's pair doesn't make an antinode there"));
}

function report(lines) {
  const g = map(charsOf, lines);
  if (!gridAllowed(g)) {
    return "refused: a character of the map is neither '.', a letter nor a digit";
  } else {
}
  const $s = part1$m$certify(g, hintOf(g));
  switch ($s.tag) {
    case "Refused": { return "refused: " + $s.why; }
    default: return showInt($s.answer.n);
  }
}

function main() {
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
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
main();
