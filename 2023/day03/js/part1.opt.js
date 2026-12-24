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

const MkRead = (items) => ({ tag: "MkRead", items });

const Cell = "Cell";
const Dig = (d) => ({ tag: "Dig", d });
const Dot = { tag: "Dot" };
const Sym = (s) => ({ tag: "Sym", s });

const Numeral = "Numeral";
const MkNumeral = (row, col, first, more) => ({ tag: "MkNumeral", row, col, first, more });

const Mark = (d, near) => ({ tag: "Mark", d, near });
const Gap = { tag: "Gap" };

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

function nbP(p, d) {
  return nb(p.r, p.c, d);
}

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

function andThen(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return nbP($s.value, d);
  }
}

function eight(p) {
  const $cse1 = nbP(p, Down);
  const $cse0 = nbP(p, Up);
  return Cons(andThen($cse0, Left), Cons($cse0, Cons(andThen($cse0, Right), Cons(nbP(p, Left), Cons(nbP(p, Right), Cons(andThen($cse1, Left), Cons($cse1, Cons(andThen($cse1, Right), Nil))))))));
}

function around(g, p) {
  return map((o) => nbAt(g, o), eight(p));
}

function ring(a, b, c, d, e, f, g, h) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Cons(g, Cons(h, Nil))))))));
}

function lineMap($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let a = $p1;
    let b = $p2;
    let d = $p3;
    let us = $p4;
    let ms = $p5;
    let ds = $p6;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = us; switch ($v1.tag) {
  case "Nil": { let $v2 = ds; switch ($v2.tag) {
  case "Nil": { let $n = Cons(f(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; continue; }
  default: { let v = $v2.head; let dt = $v2.tail; let $n = Cons(f(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { let $n = Cons(f(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; continue; }
  default: { let v = $v2.head; let dt = $v2.tail; let $n = Cons(f(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; continue; }
} }
} }
    }
  }
}

function gridMap($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let up = $p1;
    let rows = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { let $b = Cons(lineMap(f, None, None, None, up, m, Nil), Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let n = $v1.head; let $n = Cons(lineMap(f, None, None, None, up, m, n), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = m; $p2 = rest; continue; }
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

function digitEq(a, b) {
  return digitInt(a) === digitInt(b);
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

const symbols = charsOf("*-+$@%&#/=!\"'(),:;<>?[\\]^_`{|}~");

function among($p0, $p1) {
  while (true) {
    let s = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let x = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(s, x)) {
  return true;
} else {
  $p0 = s;
  $p1 = rest;
  continue;
} }
    }
  }
}

const Schematic = List;

function digitAt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Dig": { return Some($s$1.d); }
  case "Dot":
  default: return None;
} }
  }
}

function holds(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return digitEq($s.value, d);
  }
}

function symbolAmong($p0) {
  while (true) {
    let ns = $p0;
    let $v = ns;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let o = $v.head; let rest = $v.tail; if (symbolAt(o)) {
  return true;
} else {
  $p0 = rest;
  continue;
} }
    }
  }
}

function symbolAt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Dig":
  case "Dot": { return false; }
  default: return true;
} }
  }
}

function placeOf(n) {
  return MkPos(n.row, n.col);
}

function part1$m$digitsOf(n) {
  return Cons(n.first, n.more);
}

function worth(n) {
  const ds = part1$m$digitsOf(n);
  return numFrom(Z, ds);
}

function opens(g, r, c) {
  const o = digitAt(nbAt(g, nb(r, c, Left)));
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return false;
  }
}

function reads(g, r, c, ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { const o = digitAt(nth2(g, r, c)); const $s$1 = o; switch ($s$1.tag) {
  case "None": { return true; }
  default: return false;
} }
    default: { let d = $s.head; const a = holds(digitAt(nth2(g, r, c)), d); const b = reads(g, r, S(c), $s.tail); return a ? b : false; }
  }
}

function touches(g, r, c, ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { const a = symbolAmong(around(g, MkPos(r, c))); const b = touches(g, r, S(c), $s.tail); return a ? true : b; }
  }
}

function partNumber(g, n) {
  const r = n.row;
  const c = n.col;
  const d = n.first;
  const more = n.more;
  const a = opens(g, r, c);
  const b = ((($cse0) => (((a) => (((b) => a ? b : false))(touches(g, r, c, $cse0))))(reads(g, r, c, $cse0))))(Cons(d, more));
  return a ? b : false;
}

function spotOf(x, ns) {
  const $s = x;
  switch ($s.tag) {
    case "Dig": { return Mark($s.d, symbolAmong(ns)); }
    case "Dot":
    default: return Gap;
  }
}

function readOn($p0, $p1, $p2) {
  while (true) {
    let ts = $p0;
    let v = $p1;
    let near = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { if (near) {
  return v;
} else {
  return 0n;
} }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "Mark": { let d = $v1.d; let b = $v1.near; $p0 = rest; $p1 = 10n * v + digitInt(d); $p2 = near ? true : b; continue; }
  default: if (near) {
  return v;
} else {
  return 0n;
}
} }
    }
  }
}

function sumRow($p0, $p1, $p2) {
  while (true) {
    let opened = $p0;
    let ts = $p1;
    let acc = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let t = $v.head; let rest = $v.tail; $p0 = ((($sw) => {
  switch ($sw.tag) {
    case "Mark": { return false; }
    default: return true;
  }
}))(t); $p1 = rest; $p2 = opened ? acc + readOn(ts, 0n, false) : acc; continue; }
    }
  }
}

function sumRows($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let ts = $v.head; let rest = $v.tail; $p0 = rest; $p1 = sumRow(true, ts, acc); continue; }
    }
  }
}

function partSum(g) {
  return sumRows(gridMap(spotOf, Nil, g), 0n);
}

function part1$m$numeralOf(r, c, ds, other) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return MkNumeral(r, c, other, Nil); }
    default: return MkNumeral(r, c, $s.head, $s.tail);
  }
}

function cellText(x) {
  const $s = x;
  switch ($s.tag) {
    case "Dig": { return showInt(digitInt($s.d)); }
    case "Dot": { return "."; }
    default: return $s.s;
  }
}

function rowText(xs) {
  return joinWith("", map(cellText, xs));
}

function cellGuess(s) {
  return String$whas$wEq.eq(s, ".") ? Dot : digitOr(s, digitOf(s));
}

function digitOr(s, o) {
  const $s = o;
  switch ($s.tag) {
    case "Some": { return Dig($s.value); }
    default: return whenTrue(among(s, symbols), (ok) => Sym(s), Dot);
  }
}

function rowGuess(line) {
  return map(cellGuess, charsOf(line));
}

function refusal($p0, $p1) {
  while (true) {
    let at = $p0;
    let lines = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return "refused: the lines don't read as a schematic"; }
      default: { let l = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(rowText(map(cellGuess, charsOf(l))), l)) {
  $p0 = at + 1n;
  $p1 = rest;
  continue;
} else {
  return "refused: line " + showInt(at) + " is no line of a schematic: \"" + l + "\"";
} }
    }
  }
}

function answer(lines) {
  return printed(lines, readBack(rowText, rowGuess, lines));
}

function printed(lines, r) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return refusal(1n, lines); }
    default: return showInt(partSum($s.value.items));
  }
}

const example = Cons("467..114..", Cons("...*......", Cons("..35..633.", Cons("......#...", Cons("617*......", Cons(".....+.58.", Cons("..592.....", Cons("......755.", Cons("...$.*....", Cons(".664.598..", Nil))))))))));

function drawn(lines) {
  return map(rowGuess, lines);
}

function num(r, c, ds) {
  return part1$m$numeralOf(intToNat(r), intToNat(c), digitsIn(charsOf(ds)), D0);
}

function digitsIn(cs) {
  const $s = cs;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: return digitFirst(digitOf($s.head), digitsIn($s.tail));
  }
}

function digitFirst(o, ds) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return ds; }
    default: return Cons($s.value, ds);
  }
}

const small = Cons("7*7.12345", Cons("......*.6", Cons("8#.......", Cons("*........", Nil))));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2023/day03/input";
  }
}))(args());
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(answer(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
main();
