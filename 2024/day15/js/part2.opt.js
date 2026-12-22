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

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkExplored = (ms) => ({ tag: "MkExplored", ms });

const AllPass = { tag: "AllPass" };
const OneFails = (x) => ({ tag: "OneFails", x });

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Wall = { tag: "Wall" };
const Crate = { tag: "Crate" };
const Floor = { tag: "Floor" };

const MkScene = (g, p) => ({ tag: "MkScene", g, p });

const MkSheet = (start, moves) => ({ tag: "MkSheet", start, moves });

const Brick = { tag: "Brick" };
const Bare = { tag: "Bare" };
const BoxL = { tag: "BoxL" };
const BoxR = { tag: "BoxR" };

const MkRoom = (g, p) => ({ tag: "MkRoom", g, p });

const part2$m$MkTried = (t) => ({ tag: "part2.MkTried", t });

const part2$m$MkEnd = (t) => ({ tag: "part2.MkEnd", t });

const part2$m$MkAnswer = (read, last) => ({ tag: "part2.MkAnswer", read, last });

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

function appendList($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = ys; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; $p1 = ys; continue; }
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

function setNth($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let i = $p1;
    let x = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let y = $v.head; let rest = $v.tail; let $v1 = i; switch ($v1.tag) {
  case "Z": { let $b = Cons(x, rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let j = $v1.pred; let $n = Cons(y, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = j; $p2 = x; continue; }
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

function posEq(p, q) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.r, q.r) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.c, q.c) : false;
}

function atPos(g, p) {
  return nth2(g, p.r, p.c);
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

function nbP(p, d) {
  return nb(p.r, p.c, d);
}

function setRow($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let r = $p1;
    let c = $p2;
    let v = $p3;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = r; switch ($v1.tag) {
  case "Z": { let $b = Cons(setNth(row, c, v), rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let k = $v1.pred; let $n = Cons(row, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = k; $p2 = c; $p3 = v; continue; }
} }
    }
  }
}

function setAt(g, p, v) {
  return setRow(g, p.r, p.c, v);
}

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

function isIn($p0, $p1, $p2) {
  while (true) {
    let same = $p0;
    let x = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (same(x, y)) {
  return true;
} else {
  $p0 = same;
  $p1 = x;
  $p2 = rest;
  continue;
} }
    }
  }
}

function search($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let same = $p0;
    let next = $p1;
    let fuel = $p2;
    let todo = $p3;
    let done = $p4;
    let $v = todo;
    switch ($v.tag) {
      case "Nil": { return MkExplored(done); }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = decideBool(isIn(same, x, done)); switch ($v1.tag) {
  case "Passes": { $p0 = same; $p1 = next; $p2 = fuel; $p3 = rest; $p4 = done; continue; }
  default: { let $v2 = fuel; switch ($v2.tag) {
  case "Z": { return MkExplored(done); }
  default: { let k = $v2.pred; $p0 = same; $p1 = next; $p2 = k; $p3 = appendList(next(x), rest); $p4 = Cons(x, done); continue; }
} }
} }
    }
  }
}

function explore(same, next, starts, n) {
  return search(same, next, n, starts, Nil);
}

function checkFrom($p0, $p1) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return AllPass; }
      default: { let y = $v.head; let rest = $v.tail; let $v1 = decideBool(f(y)); switch ($v1.tag) {
  case "Fails": { return OneFails(y); }
  default: { $p0 = f; $p1 = rest; continue; }
} }
    }
  }
}

function shape(g) {
  return map((row) => lengthNat(row), g);
}

function emptied(floor, ms, g) {
  const $s = ms;
  switch ($s.tag) {
    case "Nil": { return g; }
    default: return setAt(emptied(floor, $s.tail, g), $s.head, floor);
  }
}

function putBy(o, v, h) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return h; }
    default: { const $s$1 = v; switch ($s$1.tag) {
  case "None": { return h; }
  default: return setAt(h, $s.value, $s$1.value);
} }
  }
}

function putAll(g, d, ms, h) {
  const $s = ms;
  switch ($s.tag) {
    case "Nil": { return h; }
    default: { let x = $s.head; return putBy(nbP(x, d), atPos(g, x), putAll(g, d, $s.tail, h)); }
  }
}

function shoved(floor, g, d, ms) {
  return putAll(g, d, ms, emptied(floor, ms, g));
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

function sameLines(xs, text) {
  return printsAs((s) => s, xs, text);
}

function readDoc(write, guess, text) {
  return keepDoc(write, text, guess(text));
}

function keepDoc(write, text, doc) {
  return whenTrue(sameLines(write(doc), text), (ok) => Some(MkDoc(doc)), None);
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

function beforeOnto($p0, $p1) {
  while (true) {
    let ls = $p0;
    let acc = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  return acc;
} else {
  $p0 = rest;
  $p1 = Cons(l, acc);
  continue;
} }
    }
  }
}

function afterBlank($p0) {
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  return rest;
} else {
  $p0 = rest;
  continue;
} }
    }
  }
}

function isFloor(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall":
  case "Crate": { return false; }
  default: return true;
} }
  }
}

function gps(p) {
  return 100n * natToInt(p.r) + natToInt(p.c);
}

function sumGps($p0, $p1) {
  while (true) {
    let ps = $p0;
    let acc = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let p = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc + gps(p); continue; }
    }
  }
}

function joined($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let l = $v.head; let rest = $v.tail; let $ap = l; while (true) {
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
} $p0 = rest; continue; }
    }
  }
}

function tileText(x) {
  const $s = x;
  switch ($s.tag) {
    case "Wall": { return "#"; }
    case "Crate": { return "O"; }
    default: return ".";
  }
}

function rowTexts($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let row = $p0;
    let c = $p1;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = c; switch ($v1.tag) {
  case "Z": { let $b = Cons("@", map(tileText, rest)); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let k = $v1.pred; let $n = Cons(tileText(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = k; continue; }
} }
    }
  }
}

function rowsFrom($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let r = $p1;
    let c = $p2;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = r; switch ($v1.tag) {
  case "Z": { let $b = Cons(joinWith("", rowTexts(row, c)), map(plainRow, rest)); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let k = $v1.pred; let $n = Cons(plainRow(row), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = k; $p2 = c; continue; }
} }
    }
  }
}

function plainRow(row) {
  return joinWith("", map(tileText, row));
}

function drawn(s) {
  const p = s.p;
  return rowsFrom(s.g, p.r, p.c);
}

function arrow(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return "^"; }
    case "Down": { return "v"; }
    case "Left": { return "<"; }
    default: return ">";
  }
}

function arrows(ds) {
  return joinWith("", map(arrow, ds));
}

function write(sh) {
  const $s = sh.moves;
  switch ($s.tag) {
    case "Nil": { return drawn(sh.start); }
    default: return appendList(drawn(sh.start), Cons("", map(arrows, sh.moves)));
  }
}

function tileOf(s) {
  return String$whas$wEq.eq(s, "#") ? Wall : String$whas$wEq.eq(s, "O") ? Crate : Floor;
}

function dirOf(s) {
  return String$whas$wEq.eq(s, "^") ? Up : String$whas$wEq.eq(s, "v") ? Down : String$whas$wEq.eq(s, "<") ? Left : Right;
}

function atIn($p0, $p1) {
  while (true) {
    let cs = $p0;
    let c = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let x = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(x, "@")) {
  return Some(c);
} else {
  $p0 = rest;
  $p1 = S(c);
  continue;
} }
    }
  }
}

function robotIn($p0, $p1) {
  while (true) {
    let rows = $p0;
    let r = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return MkPos(r, Z); }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = atIn(row, Z); switch ($v1.tag) {
  case "Some": { return MkPos(r, $v1.value); }
  default: { $p0 = rest; $p1 = S(r); continue; }
} }
    }
  }
}

function guessWith(rows, moves) {
  return MkSheet(MkScene(map((row) => map(tileOf, row), rows), robotIn(rows, Z)), map((l) => map(dirOf, charsOf(l)), moves));
}

function guess(text) {
  return guessWith(map(charsOf, reverseOnto(beforeOnto(text, Nil), Nil)), afterBlank(text));
}

function sceneOf(rows) {
  return guessWith(map(charsOf, rows), Nil).start;
}

const smallText = Cons("########", Cons("#..O.O.#", Cons("##@.O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Cons("", Cons("<^^>>>vv", Cons("<v>>v<<", Nil)))))))))));

const part1$m$smallMoves = Cons(Left, Cons(Up, Cons(Up, Cons(Right, Cons(Right, Cons(Right, Cons(Down, Cons(Down, Cons(Left, Cons(Down, Cons(Right, Cons(Right, Cons(Down, Cons(Left, Cons(Left, Nil)))))))))))))));

const part1$m$at0 = sceneOf(Cons("########", Cons("#..O.O.#", Cons("##@.O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at1 = sceneOf(Cons("########", Cons("#..O.O.#", Cons("##@.O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at2 = sceneOf(Cons("########", Cons("#.@O.O.#", Cons("##..O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at3 = sceneOf(Cons("########", Cons("#.@O.O.#", Cons("##..O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at4 = sceneOf(Cons("########", Cons("#..@OO.#", Cons("##..O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at5 = sceneOf(Cons("########", Cons("#...@OO#", Cons("##..O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at6 = sceneOf(Cons("########", Cons("#...@OO#", Cons("##..O..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#......#", Cons("########", Nil)))))))));

const part1$m$at7 = sceneOf(Cons("########", Cons("#....OO#", Cons("##..@..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const part1$m$at8 = sceneOf(Cons("########", Cons("#....OO#", Cons("##..@..#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const part1$m$at9 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.@...#", Cons("#...O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const part1$m$at10 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.....#", Cons("#..@O..#", Cons("#.#.O..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const part1$m$at11 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.....#", Cons("#...@O.#", Cons("#.#.O..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const at12 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.....#", Cons("#....@O#", Cons("#.#.O..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const at13 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.....#", Cons("#.....O#", Cons("#.#.O@.#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const at14 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.....#", Cons("#.....O#", Cons("#.#O@..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

const at15 = sceneOf(Cons("########", Cons("#....OO#", Cons("##.....#", Cons("#.....O#", Cons("#.#O@..#", Cons("#...O..#", Cons("#...O..#", Cons("########", Nil)))))))));

function leftOf(x) {
  const $s = x;
  switch ($s.tag) {
    case "Wall": { return Brick; }
    case "Crate": { return BoxL; }
    default: return Bare;
  }
}

function part2$m$rightOf(x) {
  const $s = x;
  switch ($s.tag) {
    case "Wall": { return Brick; }
    case "Crate": { return BoxR; }
    default: return Bare;
  }
}

function widenRow(row) {
  const $s = row;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: { let x = $s.head; return Cons(leftOf(x), Cons(part2$m$rightOf(x), widenRow($s.tail))); }
  }
}

function part2$m$widen(s) {
  const p = s.p;
  return MkRoom(map(widenRow, s.g), MkPos(p.r, dbl(p.c)));
}

function isL(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Brick":
  case "Bare": { return false; }
  case "BoxL": { return true; }
  default: return false;
} }
  }
}

function isR(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Brick":
  case "Bare":
  case "BoxL": { return false; }
  default: return true;
} }
  }
}

function isHalf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Brick":
  case "Bare": { return false; }
  case "BoxL":
  default: return true;
} }
  }
}

function boxAt(x) {
  const $s = x;
  switch ($s.tag) {
    case "Brick":
    case "Bare": { return false; }
    case "BoxL": { return true; }
    default: return false;
  }
}

function part2$m$total(s) {
  return sumGps(whereFrom(boxAt, Z, s.g), 0n);
}

function part2$m$canEnter(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Brick": { return false; }
  case "Bare":
  case "BoxL":
  default: return true;
} }
  }
}

function part2$m$aheadOf(g, d, x) {
  return nbAt(g, nbP(x, d));
}

function onlyIf(t, g, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Nil; }
    default: { let y = $s.value; return t(atPos(g, y)) ? Cons(y, Nil) : Nil; }
  }
}

function nexts(g, d) {
  return (x) => pushedBy(g, d, x, atPos(g, x));
}

function pushedBy(g, d, x, here) {
  return appendList(onlyIf(isHalf, g, nbP(x, d)), otherHalf(g, x, here));
}

function otherHalf(g, x, here) {
  const $s = here;
  switch ($s.tag) {
    case "None": { return Nil; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Brick":
  case "Bare": { return Nil; }
  case "BoxL": { return onlyIf(isR, g, nbP(x, Right)); }
  default: return onlyIf(isL, g, nbP(x, Left));
} }
  }
}

function cells($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ns = $p0;
    let $v = ns;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let n = $v.head; let rest = $v.tail; let $ap = n; while (true) {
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
} $p0 = rest; continue; }
    }
  }
}

function part2$m$pushed(g, p, d, n) {
  return explore(posEq, nexts(g, d), Cons(p, Nil), S(n));
}

function canGo(g, d) {
  return (x) => part2$m$canEnter(part2$m$aheadOf(g, d, x));
}

function part2$m$attempt(s, d, n) {
  const g = s.g;
  const p = s.p;
  return tryAll(g, p, d, part2$m$pushed(g, p, d, n));
}

function tryAll(g, p, d, ex) {
  const ms = ex.ms;
  return part2$m$settle(g, p, d, ms, checkFrom(canGo(g, d), ms));
}

function part2$m$settle(g, p, d, ms, ck) {
  const $s = ck;
  switch ($s.tag) {
    case "OneFails": { return part2$m$MkTried(MkRoom(g, p)); }
    default: return part2$m$advance(g, p, d, ms, nbP(p, d));
  }
}

function part2$m$advance(g, p, d, ms, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return part2$m$MkTried(MkRoom(g, p)); }
    default: return part2$m$MkTried(MkRoom(shoved(Bare, g, d, ms), $s.value));
  }
}

function part2$m$obey($p0, $p1, $p2) {
  while (true) {
    let ds = $p0;
    let s = $p1;
    let n = $p2;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return part2$m$MkEnd(s); }
      default: { let d = $v.head; let rest = $v.tail; let $v1 = part2$m$attempt(s, d, n); {
  let t = $v1.t;
  $p0 = rest;
  $p1 = t;
  $p2 = n;
  continue;
} }
    }
  }
}

function part2$m$solve(read, wide) {
  return part2$m$obey(joined(read.doc.moves), wide, cells(shape(wide.g)));
}

function part2$m$report(text) {
  const $s = readDoc(write, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a map (#, O, . and one @), an empty line, and moves (^, v, <, >)"; }
    default: { let read = $s.value; return whenTrue(isFloor(atPos(read.doc.start.g, read.doc.start.p)), (on) => showInt(part2$m$total(part2$m$MkAnswer(read, part2$m$solve(read, part2$m$widen(read.doc.start)).t).last)), "refused: there is no robot (@) on the map"); }
  }
}

function wideOf(s) {
  return String$whas$wEq.eq(s, "#") ? Brick : String$whas$wEq.eq(s, "[") ? BoxL : String$whas$wEq.eq(s, "]") ? BoxR : Bare;
}

function roomOf(rows) {
  return MkRoom(map((row) => map(wideOf, charsOf(row)), rows), robotIn(map(charsOf, rows), Z));
}

const part2$m$at0 = roomOf(Cons("##############", Cons("##......##..##", Cons("##..........##", Cons("##....[][]@.##", Cons("##....[]....##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at1 = roomOf(Cons("##############", Cons("##......##..##", Cons("##..........##", Cons("##...[][]@..##", Cons("##....[]....##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at2 = roomOf(Cons("##############", Cons("##......##..##", Cons("##..........##", Cons("##...[][]...##", Cons("##....[].@..##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at3 = roomOf(Cons("##############", Cons("##......##..##", Cons("##..........##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##.......@..##", Cons("##############", Nil))))))));

const part2$m$at4 = roomOf(Cons("##############", Cons("##......##..##", Cons("##..........##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##......@...##", Cons("##############", Nil))))))));

const part2$m$at5 = roomOf(Cons("##############", Cons("##......##..##", Cons("##..........##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##.....@....##", Cons("##############", Nil))))))));

const part2$m$at6 = roomOf(Cons("##############", Cons("##......##..##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##.....@....##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at7 = roomOf(Cons("##############", Cons("##......##..##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##.....@....##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at8 = roomOf(Cons("##############", Cons("##......##..##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##....@.....##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at9 = roomOf(Cons("##############", Cons("##......##..##", Cons("##...[][]...##", Cons("##....[]....##", Cons("##...@......##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at10 = roomOf(Cons("##############", Cons("##......##..##", Cons("##...[][]...##", Cons("##...@[]....##", Cons("##..........##", Cons("##..........##", Cons("##############", Nil))))))));

const part2$m$at11 = roomOf(Cons("##############", Cons("##...[].##..##", Cons("##...@.[]...##", Cons("##....[]....##", Cons("##..........##", Cons("##..........##", Cons("##############", Nil))))))));

const size = intToNat(98n);

const part2$m$smallMoves = Cons(Left, Cons(Down, Cons(Down, Cons(Left, Cons(Left, Cons(Up, Cons(Up, Cons(Left, Cons(Left, Cons(Up, Cons(Up, Nil)))))))))));

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day15/input";
  }
}))(args());
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: cannot read " + path; }
    default: { let txt = $sw.value; return part2$m$report(exactLines(txt)); }
  }
}))(readText(path)));
}
part2$m$main();
