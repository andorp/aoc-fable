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

const KeyInt = { tag: "KeyInt" };

const MkHashSet = (keys) => ({ tag: "MkHashSet", keys });

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const D0 = { tag: "D0" };
const D1 = { tag: "D1" };
const D2 = { tag: "D2" };

const MkCell3 = (x, y) => ({ tag: "MkCell3", x, y });

const MkRow3 = (a, b, c) => ({ tag: "MkRow3", a, b, c });

const MkShape = (top, mid, bot) => ({ tag: "MkShape", top, mid, bot });

const MkRegion = (w, h, counts) => ({ tag: "MkRegion", w, h, counts });

const R0 = { tag: "R0" };
const R1 = { tag: "R1" };
const R2 = { tag: "R2" };
const R3 = { tag: "R3" };
const F0 = { tag: "F0" };
const F1 = { tag: "F1" };
const F2 = { tag: "F2" };
const F3 = { tag: "F3" };

const PEnd = { tag: "PEnd" };
const PPut = (s, t, x, y, more) => ({ tag: "PPut", s, t, x, y, more });

const Yes = { tag: "Yes" };
const No = { tag: "No" };
const part1$m$Open = (why, searched) => ({ tag: "part1.Open", why, searched });

const MkSpot = (t, x, y) => ({ tag: "MkSpot", t, x, y });

const InBoxes = (bw, bh) => ({ tag: "InBoxes", bw, bh });
const TooBig = { tag: "TooBig" };
const Packed = (spots) => ({ tag: "Packed", spots });
const Unsure = (why, searched) => ({ tag: "Unsure", why, searched });

const MkCounted = (lo, hi, opens, searched) => ({ tag: "MkCounted", lo, hi, opens, searched });

const part1$m$Decided = (c) => ({ tag: "part1.Decided", c });
const Refused = (why) => ({ tag: "Refused", why });

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const MkTotals = (presents, cells) => ({ tag: "MkTotals", presents, cells });

const MkOff = (dx, dy) => ({ tag: "MkOff", dx, dy });

const MkOrient = (kind, t, ax, ay, offs) => ({ tag: "MkOrient", kind, t, ax, ay, offs });

const part1$m$Found = (spots) => ({ tag: "part1.Found", spots });
const NoneFound = { tag: "NoneFound" };
const GaveUp = { tag: "GaveUp" };

const MkCand = (kind, spot, cells) => ({ tag: "MkCand", kind, spot, cells });

const MkPlacing = (kind, spot) => ({ tag: "MkPlacing", kind, spot });

const MkSearch = (w, h, occ, left, chosen, nodes, cands, failed) => ({ tag: "MkSearch", w, h, occ, left, chosen, nodes, cands, failed });

const MkSummary = (shapes, regions) => ({ tag: "MkSummary", shapes, regions });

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

function lengthAcc($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let t = $v.tail; $p0 = t; $p1 = acc + 1n; continue; }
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

function filter($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  let $n = Cons(h, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = p;
  $p1 = t;
  continue;
} else {
  $p0 = p;
  $p1 = t;
  continue;
} }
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

function all($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  $p0 = p;
  $p1 = t;
  continue;
} else {
  return false;
} }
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

function parseIntStr(s) {
  return s.charAt(Number(0n)) === "-" ? 0n - parseIntFrom(s, 1n, BigInt(s.length) - 1n, 0n) : parseIntFrom(s, 0n, BigInt(s.length), 0n);
}

function parseIntFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let s = $p0;
    let i = $p1;
    let rem = $p2;
    let acc = $p3;
    if (rem <= 0n) {
      return acc;
    } else {
      $p0 = s;
      $p1 = i + 1n;
      $p2 = rem - 1n;
      $p3 = acc * 10n + digitVal(s.charAt(Number(i)));
      continue;
    }
  }
}

function digitVal(c) {
  return c === "1" ? 1n : c === "2" ? 2n : c === "3" ? 3n : c === "4" ? 4n : c === "5" ? 5n : c === "6" ? 6n : c === "7" ? 7n : c === "8" ? 8n : c === "9" ? 9n : 0n;
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
}

function indexOf(hay, needle) {
  return indexOfFrom(hay, needle, 0n, BigInt(hay.length) - BigInt(needle.length) + 1n);
}

function indexOfFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let hay = $p0;
    let needle = $p1;
    let i = $p2;
    let rem = $p3;
    if (rem <= 0n) {
      return -1n;
    } else {
      if (hay.slice(Number(i), Number(i + BigInt(needle.length))) === needle) {
        return i;
      } else {
        $p0 = hay;
        $p1 = needle;
        $p2 = i + 1n;
        $p3 = rem - 1n;
        continue;
      }
    }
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

function arrayPop(a) {
  return a.length > 0 ? Some(a.pop()) : None;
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

const Int$whas$wHashKey = { keyIs: () => KeyInt };

function hashMapHas($d$HashKey$K, m, k) {
  return m.has(k) ? (((v) => true))(m.get(k)) : false;
}

function hashSetNew($d$HashKey$K) {
  const m = new Map();
  return MkHashSet(m);
}

function hashSetHas($d$HashKey$K, s, k) {
  return hashMapHas($d$HashKey$K, s.keys, k);
}

function hashSetAdd($d$HashKey$K, s, k) {
  return addKey($d$HashKey$K, s.keys, k);
}

function addKey($d$HashKey$K, m, k) {
  if (hashMapHas($d$HashKey$K, m, k)) {
    return false;
  } else {
}
  {
    const $x1 = m;
    const $x2 = k;
    const $x3 = true;
    $x1.set($x2, $x3);
  }
  return true;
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

function thrice(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S(S(thrice($s.pred))));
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

function posEq(p, q) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.r, q.r) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.c, q.c) : false;
}

function inRect(w, h, q) {
  const a = natLeq(S(q.c), w);
  const b = natLeq(S(q.r), h);
  return a ? b : false;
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

function val3(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return Z; }
    case "D1": { return S(Z); }
    default: return S(S(Z));
  }
}

function rowAt(r, x) {
  const $s = x;
  switch ($s.tag) {
    case "D0": { return r.a; }
    case "D1": { return r.b; }
    default: return r.c;
  }
}

function shapeAt(s, p) {
  const x = p.x;
  const $s = p.y;
  switch ($s.tag) {
    case "D0": { return rowAt(s.top, x); }
    case "D1": { return rowAt(s.mid, x); }
    default: return rowAt(s.bot, x);
  }
}

const box9 = Cons(MkCell3(D0, D0), Cons(MkCell3(D1, D0), Cons(MkCell3(D2, D0), Cons(MkCell3(D0, D1), Cons(MkCell3(D1, D1), Cons(MkCell3(D2, D1), Cons(MkCell3(D0, D2), Cons(MkCell3(D1, D2), Cons(MkCell3(D2, D2), Nil)))))))));

function cellsOf(s) {
  return filter((p) => shapeAt(s, p), box9);
}

function copies($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let s = $p0;
    let n = $p1;
    let rest = $p2;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = rest; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Cons(s, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = s; $p1 = k; $p2 = rest; continue; }
    }
  }
}

function wanted(shapes, counts) {
  const $s = shapes;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: { let s = $s.head; const $s$1 = counts; switch ($s$1.tag) {
  case "Nil": { return Nil; }
  default: return copies(s, $s$1.head, wanted($s.tail, $s$1.tail));
} }
  }
}

function back3(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return D2; }
    case "D1": { return D1; }
    default: return D0;
  }
}

function quarter(p) {
  return MkCell3(back3(p.y), p.x);
}

function mirror(p) {
  return MkCell3(back3(p.x), p.y);
}

function turnC(t, p) {
  const $s = t;
  switch ($s.tag) {
    case "R0": { return p; }
    case "R1": { return quarter(p); }
    case "R2": { return quarter(quarter(p)); }
    case "R3": { return quarter(quarter(quarter(p))); }
    case "F0": { return mirror(p); }
    case "F1": { return mirror(quarter(p)); }
    case "F2": { return mirror(quarter(quarter(p))); }
    default: return mirror(quarter(quarter(quarter(p))));
  }
}

function placeAt(t, x, y, p) {
  const $tc = turnC(t, p);
  return MkPos(natAdd(y, val3($tc.y)), natAdd(x, val3($tc.x)));
}

function cellsOfPut(s, t, x, y) {
  return map((p) => placeAt(t, x, y, p), cellsOf(s));
}

function cellsAll($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let p = $p0;
    let $v = p;
    switch ($v.tag) {
      case "PEnd": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let s = $v.s; let t = $v.t; let x = $v.x; let y = $v.y; let more = $v.more; let $ap = cellsOfPut(s, t, x, y); while (true) {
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
} $p0 = more; continue; }
    }
  }
}

function need($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ss = $p0;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let s = $v.head; let rest = $v.tail; let $ap = lengthNat(cellsOf(s)); while (true) {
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

function lay($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ss = $p0;
    let bs = $p1;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { let $b = PEnd; if ($t === undefined) {
  return $b;
} else {
  $t.more = $b;
  return $h;
} }
      default: { let s = $v.head; let rest = $v.tail; let $v1 = bs; switch ($v1.tag) {
  case "Nil": { let $n = PPut(s, R0, Z, Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.more = $n;
} $t = $n; $p0 = rest; $p1 = bs; continue; }
  default: { let b = $v1.head; let bt = $v1.tail; let $v2 = b; {
  let r = $v2.r;
  let c = $v2.c;
  let $n = PPut(s, R0, thrice(c), thrice(r), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.more = $n;
  }
  $t = $n;
  $p0 = rest;
  $p1 = bt;
  continue;
} }
} }
    }
  }
}

function packOk(w, h, ss, p) {
  return packCellsOk(w, h, cellsAll(p));
}

function packCellsOk(w, h, cells) {
  const a = allWith((q) => inRect(w, h, q), cells);
  const b = allPairs((u, v) => posEq(u, v) ? false : true, cells);
  return a ? b : false;
}

function placeAll(ss, spots) {
  const $s = ss;
  switch ($s.tag) {
    case "Nil": { const $s$1 = spots; switch ($s$1.tag) {
  case "Nil": { return Some(PEnd); }
  default: return None;
} }
    default: { let s = $s.head; let rest = $s.tail; const $s$1 = spots; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let sp = $s$1.head; return putOn(s, rest, sp.t, sp.x, sp.y, placeAll(rest, $s$1.tail)); }
} }
  }
}

function putOn(s, rest, t, x, y, p) {
  const $s = p;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(PPut(s, t, x, y, $s.value));
  }
}

function decide(w, h, ss, hint) {
  const $s = hint;
  switch ($s.tag) {
    case "InBoxes": { let bw = $s.bw; let bh = $s.bh; return whenTrue((((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(natLeq(lengthNat(ss), natMul(bh, bw)))))(natLeq(thrice(bh), h)))))(natLeq(thrice(bw), w)), (ok) => Some(Yes), None); }
    case "TooBig": { return whenTrue(natLeq(need(ss), natMul(h, w)) ? false : true, (big) => Some(No), None); }
    case "Packed": { return packedBy(w, h, ss, placeAll(ss, $s.spots)); }
    default: return Some(part1$m$Open($s.why, $s.searched));
  }
}

function packedBy(w, h, ss, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return whenTrue(packOk(w, h, ss, $s.value), (ok) => Some(Yes), None);
  }
}

function extend(shapes, w, h, cs, acc, v) {
  const lo = acc.lo;
  const hi = acc.hi;
  const opens = acc.opens;
  const all = acc.searched;
  const $s = v;
  switch ($s.tag) {
    case "Yes": { return MkCounted(S(lo), S(hi), opens, all); }
    case "No": { return MkCounted(lo, hi, opens, all); }
    default: return MkCounted(lo, S(hi), Cons($s.why, opens), $s.searched ? all : false);
  }
}

function certifyBack($p0, $p1, $p2, $p3) {
  while (true) {
    let shapes = $p0;
    let back = $p1;
    let k = $p2;
    let acc = $p3;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return part1$m$Decided(acc); }
      default: { let r = $v.head; let more = $v.tail; let $v1 = r; {
  let w = $v1.w;
  let h = $v1.h;
  let cs = $v1.counts;
  let $v2 = decide(w, h, wanted(shapes, cs), hintFor(shapes, w, h, cs, k));
  switch ($v2.tag) {
    case "None": { return Refused("the hint for region " + showInt(k)); }
    default: { let v = $v2.value; $p0 = shapes; $p1 = more; $p2 = k - 1n; $p3 = extend(shapes, w, h, cs, acc, v); continue; }
  }
} }
    }
  }
}

function answerOf(shapes, rs, lo, hi) {
  return whenTrue($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(lo, hi), (same) => Some(MkAnswer(lo)), None);
}

function sizeOf(s) {
  return natToIntAcc(lengthNat(cellsOf(s)), 0n);
}

function hintTotals($p0, $p1, $p2, $p3) {
  while (true) {
    let shapes = $p0;
    let cs = $p1;
    let n = $p2;
    let cells = $p3;
    let $v = shapes;
    switch ($v.tag) {
      case "Nil": { return MkTotals(n, cells); }
      default: { let s = $v.head; let more = $v.tail; let $v1 = cs; switch ($v1.tag) {
  case "Nil": { return MkTotals(n, cells); }
  default: { let c = $v1.head; let rest = $v1.tail; $p0 = more; $p1 = rest; $p2 = n + natToIntAcc(c, 0n); $p3 = cells + natToIntAcc(c, 0n) * sizeOf(s); continue; }
} }
    }
  }
}

const searchArea = 400n;

const searchBudget = 3000000n;

function hintFor(shapes, wn, hn, cs, k) {
  const w = natToIntAcc(wn, 0n);
  const h = natToIntAcc(hn, 0n);
  const t = hintTotals(shapes, cs, 0n, 0n);
  if (w / 3n * (h / 3n) >= t.presents) {
    return InBoxes(intToNat(w / 3n), intToNat(h / 3n));
  } else {
}
  if (t.cells > w * h) {
    return TooBig;
  } else {
}
  const name = "region " + showInt(k) + (" (" + showInt(w)) + ("x" + showInt(h) + ")");
  if (w * h > searchArea) {
    return Unsure(name + ": too large to search", false);
  } else {
}
  const $s = search(shapes, w, h, cs);
  switch ($s.tag) {
    case "part1.Found": { return Packed($s.spots); }
    case "NoneFound": { return Unsure(name + ": an exhaustive search finds no placement (not proven)", true); }
    default: return Unsure(name + ": the search gave up", false);
  }
}

const allTurns = Cons(R0, Cons(R1, Cons(R2, Cons(R3, Cons(F0, Cons(F1, Cons(F2, Cons(F3, Nil))))))));

function cellX(p) {
  return natToIntAcc(val3(p.x), 0n);
}

function cellY(p) {
  return natToIntAcc(val3(p.y), 0n);
}

function code3(p) {
  return 3n * cellY(p) + cellX(p);
}

function maskOf(ps) {
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: return pow2(code3($s.head)) + maskOf($s.tail);
  }
}

function pow2(i) {
  return i <= 0n ? 1n : 2n * pow2(i - 1n);
}

function firstCell($p0, $p1) {
  while (true) {
    let ps = $p0;
    let best = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { return best; }
      default: { let p = $v.head; let rest = $v.tail; $p0 = rest; $p1 = code3(p) < code3(best) ? p : best; continue; }
    }
  }
}

function seen($p0, $p1) {
  while (true) {
    let m = $p0;
    let ms = $p1;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let x = $v.head; let rest = $v.tail; if (x === m) {
  return true;
} else {
  $p0 = m;
  $p1 = rest;
  continue;
} }
    }
  }
}

function orientsOf(kind, s, ts, masks, acc) {
  const $s = ts;
  switch ($s.tag) {
    case "Nil": { return acc; }
    default: { let t = $s.head; return orientWith(kind, s, t, $s.tail, masks, acc, map((p) => turnC(t, p), cellsOf(s))); }
  }
}

function orientWith(kind, s, t, rest, masks, acc, ps) {
  return seen(maskOf(ps), masks) ? orientsOf(kind, s, rest, masks, acc) : orientsOf(kind, s, rest, Cons(maskOf(ps), masks), Cons(anchored(kind, t, ps, firstCell(ps, MkCell3(D2, D2))), acc));
}

function anchored(kind, t, ps, a) {
  return MkOrient(kind, t, cellX(a), cellY(a), map((p) => MkOff(cellX(p) - cellX(a), cellY(p) - cellY(a)), ps));
}

function allOrients($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let shapes = $p0;
    let kind = $p1;
    let $v = shapes;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let s = $v.head; let rest = $v.tail; let $ap = reverseOnto(orientsOf(kind, s, allTurns, Nil, Nil), Nil); while (true) {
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
} $p0 = rest; $p1 = kind + 1n; continue; }
    }
  }
}

function search(shapes, w, h, cs) {
  const left = [];
  let total = 0n;
  let cells = 0n;
  let rest = cs;
  {
    let $forcur = shapes;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const s = $forcur.head;
      $forcur = $forcur.tail;
      {
        const c = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return 0n; }
    default: { let n = $sw.head; return natToIntAcc(n, 0n); }
  }
}))(rest);
        rest = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return rest; }
    default: return $sw.tail;
  }
}))(rest);
        {
          const $x1 = left;
          const $x2 = c;
          $x1.push($x2);
        }
        total = total + c;
        cells = cells + c * sizeOf(s);
      }
    }
  }
  const orients = allOrients(shapes, 0n);
  const cands = [];
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < w * h))) {
        break;
      } else {
}
      {
        const x = candsAt(orients, w, h, ((($a) => w === 0n ? 0n : $a % w))(j), ((($a) => w === 0n ? 0n : $a / w))(j));
        ((($x1, $x2) => {
  $x1.push($x2);
}))(cands, x);
      }
    }
  }
  const st = MkSearch(w, h, arrayFill(w * h, false), left, [], arrayFill(1n, 0n), cands, hashSetNew(Int$whas$wHashKey));
  const r = go(st, 0n, w * h - cells, total);
  if (r === 1n) {
    return part1$m$Found(spotsOf(arrayToList(st.chosen), shapes, 0n));
  } else {
}
  if (r === 2n) {
    return GaveUp;
  } else {
}
  return NoneFound;
}

function candsAt($p0, $p1, $p2, $p3, $p4) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let os = $p0;
    let w = $p1;
    let h = $p2;
    let x = $p3;
    let y = $p4;
    let $v = os;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let o = $v.head; let rest = $v.tail; let $v1 = o; {
  let kind = $v1.kind;
  let t = $v1.t;
  let ax = $v1.ax;
  let ay = $v1.ay;
  let offs = $v1.offs;
  if (allInside(offs, w, h, x, y)) {
    let $n = Cons(MkCand(kind, MkSpot(t, intToNat(x - ax), intToNat(y - ay)), map((d) => (y + d.dy) * w + x + d.dx, offs)), undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.tail = $n;
    }
    $t = $n;
    $p0 = rest;
    $p1 = w;
    $p2 = h;
    $p3 = x;
    $p4 = y;
    continue;
  } else {
    $p0 = rest;
    $p1 = w;
    $p2 = h;
    $p3 = x;
    $p4 = y;
    continue;
  }
} }
    }
  }
}

function allInside($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let offs = $p0;
    let w = $p1;
    let h = $p2;
    let x = $p3;
    let y = $p4;
    let $v = offs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let d = $v.head; let rest = $v.tail; if (x + d.dx >= 0n && x + d.dx < w && y + d.dy >= 0n && y + d.dy < h) {
  $p0 = rest;
  $p1 = w;
  $p2 = h;
  $p3 = x;
  $p4 = y;
  continue;
} else {
  return false;
} }
    }
  }
}

function spotsOf($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ps = $p0;
    let shapes = $p1;
    let k = $p2;
    let $v = shapes;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let rest = $v.tail; let $ap = spotsOfKind(ps, k); while (true) {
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
} $p0 = ps; $p1 = rest; $p2 = k + 1n; continue; }
    }
  }
}

function spotsOfKind($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ps = $p0;
    let k = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let p = $v.head; let rest = $v.tail; let $v1 = p; {
  let kd = $v1.kind;
  let sp = $v1.spot;
  if (kd === k) {
    let $n = Cons(sp, undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.tail = $n;
    }
    $t = $n;
    $p0 = rest;
    $p1 = k;
    continue;
  } else {
    $p0 = rest;
    $p1 = k;
    continue;
  }
} }
    }
  }
}

function go(st, i, slack, remaining) {
  const n = arrayGetOr(st.nodes, 0n, 0n);
  if (n >= searchBudget) {
    return 2n;
  } else {
}
  {
    const $x1 = st.nodes;
    const $x2 = 0n;
    const $x3 = n + 1n;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  if (remaining === 0n) {
    return 1n;
  } else {
}
  const j = firstFree(st, i);
  if (j >= st.w * st.h) {
    return 0n;
  } else {
}
  const key = stateKey(st, j);
  if (hashSetHas(Int$whas$wHashKey, st.failed, key)) {
    return 0n;
  } else {
}
  const r = tryCands(st, arrayGetOr(st.cands, j, Nil), j, slack, remaining);
  if (r !== 0n) {
    return r;
  } else {
}
  if (slack <= 0n) {
    hashSetAdd(Int$whas$wHashKey, st.failed, key);
    return 0n;
  } else {
}
  {
    const $x1 = st.occ;
    const $x2 = j;
    const $x3 = true;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  const r2 = go(st, j + 1n, slack - 1n, remaining);
  {
    const $x1 = st.occ;
    const $x2 = j;
    const $x3 = false;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  if (r2 === 0n) {
    hashSetAdd(Int$whas$wHashKey, st.failed, key);
    return 0n;
  } else {
}
  return r2;
}

function firstFree(st, i) {
  let j = i;
  while (true) {
    if (!((j < st.w * st.h && arrayGetOr(st.occ, j, true)))) {
      break;
    } else {
}
    j = j + 1n;
  }
  return j;
}

function stateKey(st, j) {
  let key = j;
  {
    let c = j;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        c = c + 1n;
      } else {
}
      $forfirst = false;
      if (!((c < j + 2n * st.w + 2n))) {
        break;
      } else {
}
      key = 2n * key + (arrayGetOr(st.occ, c, false) ? 1n : 0n);
    }
  }
  {
    let $forcur = arrayToList(st.left);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        key = 1000n * key + k;
      }
    }
  }
  return key;
}

function tryCands(st, cs, j, slack, remaining) {
  const $s = cs;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: { let c = $s.head; return tryOne(st, c, j, slack, remaining, arrayGetOr(st.left, c.kind, 0n) > 0n && allFree(st, c.cells), $s.tail); }
  }
}

function allFree($p0, $p1) {
  while (true) {
    let st = $p0;
    let cells = $p1;
    let $v = cells;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let c = $v.head; let rest = $v.tail; if (arrayGetOr(st.occ, c, true)) {
  return false;
} else {
  $p0 = st;
  $p1 = rest;
  continue;
} }
    }
  }
}

function tryOne(st, c, j, slack, remaining, free, rest) {
  if (!free) {
    return tryCands(st, rest, j, slack, remaining);
  } else {
}
  setAll(st, c.cells, true);
  {
    const x = arrayGetOr(st.left, c.kind, 0n) - 1n;
    ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(st.left, c.kind, x);
  }
  {
    const $x1 = st.chosen;
    const $x2 = MkPlacing(c.kind, c.spot);
    $x1.push($x2);
  }
  const r = go(st, j + 1n, slack, remaining - 1n);
  if (r !== 0n) {
    return r;
  } else {
}
  arrayPop(st.chosen);
  {
    const x = arrayGetOr(st.left, c.kind, 0n) + 1n;
    ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(st.left, c.kind, x);
  }
  setAll(st, c.cells, false);
  return tryCands(st, rest, j, slack, remaining);
}

function setAll(st, cells, v) {
  {
    let $forcur = cells;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const c = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const $x1 = st.occ;
          const $x2 = c;
          const $x3 = v;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
      }
    }
  }
  return {};
}

function rowText(r) {
  return ((r.a ? "#" : ".")) + ((r.b ? "#" : ".")) + ((r.c ? "#" : "."));
}

function shapesText(k, shapes) {
  const $s = shapes;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: { let s = $s.head; return Cons(showInt(k) + ":", Cons(rowText(s.top), Cons(rowText(s.mid), Cons(rowText(s.bot), Cons("", shapesText(k + 1n, $s.tail)))))); }
  }
}

function countsText(cs) {
  const $s = cs;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return " " + showInt(natToIntAcc($s.head, 0n)) + countsText($s.tail);
  }
}

function regionText(r) {
  return showInt(natToIntAcc(r.w, 0n)) + "x" + showInt(natToIntAcc(r.h, 0n)) + (":" + countsText(r.counts));
}

function write(sm) {
  return appendList(shapesText(0n, sm.shapes), map(regionText, sm.regions));
}

function natOf(s) {
  return natGuard(parseIntStr(s));
}

function natGuard(n) {
  return n >= 0n && n <= 100000n ? intToNat(n) : Z;
}

function rowOf(l) {
  return MkRow3(String$whas$wEq.eq(l.slice(Number(0n), Number(1n)), "#"), String$whas$wEq.eq(l.slice(Number(1n), Number(2n)), "#"), String$whas$wEq.eq(l.slice(Number(2n), Number(3n)), "#"));
}

function regionOf(l) {
  return regionAt(l, indexOf(l, ":"));
}

function regionAt(l, i) {
  return regionDims(stringSplit(l.slice(Number(0n), Number(i)), "x"), stringSplit(l.slice(Number(i + 1n), Number(BigInt(l.length))), " "));
}

function regionDims(dims, counts) {
  return MkRegion(natGuard(parseIntStr(word(dims, 0n))), natGuard(parseIntStr(word(dims, 1n))), map(natOf, filter((c) => !((BigInt(c.length) === 0n)), counts)));
}

function guessFrom($p0, $p1, $p2) {
  while (true) {
    let ls = $p0;
    let shapes = $p1;
    let regions = $p2;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return MkSummary(reverseOnto(shapes, Nil), reverseOnto(regions, Nil)); }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  $p0 = rest;
  $p1 = shapes;
  $p2 = regions;
  continue;
} else {
  if (endsWith(l, ":")) {
    return guessShape(rest, shapes, regions);
  } else {
    $p0 = rest;
    $p1 = shapes;
    $p2 = Cons(regionOf(l), regions);
    continue;
  }
} }
    }
  }
}

function guessShape(ls, shapes, regions) {
  const $s = ls;
  switch ($s.tag) {
    case "Nil": { return guessFrom(ls, shapes, regions); }
    default: { let a = $s.head; let r1 = $s.tail; const $s$1 = r1; switch ($s$1.tag) {
  case "Nil": { return guessFrom(r1, shapes, regions); }
  default: { let b = $s$1.head; let r2 = $s$1.tail; const $s$2 = r2; switch ($s$2.tag) {
  case "Nil": { return guessFrom(r2, shapes, regions); }
  default: return guessFrom($s$2.tail, Cons(MkShape(rowOf(a), rowOf(b), rowOf($s$2.head)), shapes), regions);
} }
} }
  }
}

function guess(ls) {
  return guessFrom(ls, Nil, Nil);
}

function spans(s) {
  const a = anyRow(s.top);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(anyCol(D2, s))))(anyCol(D0, s)))))(anyRow(s.bot));
  return a ? b : false;
}

function anyRow(r) {
  return r.a || r.b || r.c;
}

function anyCol(x, s) {
  return shapeAt(s, MkCell3(x, D0)) || shapeAt(s, MkCell3(x, D1)) || shapeAt(s, MkCell3(x, D2));
}

function allSpan($p0) {
  while (true) {
    let shapes = $p0;
    let $v = shapes;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let s = $v.head; let rest = $v.tail; if (spans(s)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function countsFit($p0, $p1) {
  while (true) {
    let n = $p0;
    let rs = $p1;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = r; {
  let cs = $v1.counts;
  if ($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(lengthNat(cs), n)) {
    $p0 = n;
    $p1 = rest;
    continue;
  } else {
    return false;
  }
} }
    }
  }
}

function smallEnough($p0) {
  while (true) {
    let rs = $p0;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = r; {
  let w = $v1.w;
  let h = $v1.h;
  if (natToIntAcc(w, 0n) * natToIntAcc(h, 0n) <= 1000000n) {
    $p0 = rest;
    continue;
  } else {
    return false;
  }
} }
    }
  }
}

function report(sm) {
  const shapes = sm.shapes;
  const regions = sm.regions;
  return !allSpan(shapes) ? "refused: a shape doesn't touch every side of its 3 x 3 box" : !countsFit(lengthNat(shapes), regions) ? "refused: a region doesn't list one count per shape" : !smallEnough(regions) ? "refused: a region larger than a million units" : counted(shapes, regions, certifyBack(shapes, reverseOnto(regions, Nil), lengthAcc(regions, 0n), MkCounted(Z, Z, Nil, true)));
}

function counted(shapes, rs, o) {
  const $s = o;
  switch ($s.tag) {
    case "Refused": { return "refused: " + $s.why; }
    default: { let c = $s.c; return shown(shapes, rs, c.lo, c.hi, c.opens, c.searched); }
  }
}

function shown(shapes, rs, lo, hi, opens, all) {
  const $s = answerOf(shapes, rs, lo, hi);
  switch ($s.tag) {
    case "Some": { return showInt(natToIntAcc($s.value.n, 0n)); }
    default: return ((all ? showInt(natToIntAcc(lo, 0n)) + " (proven: " : "undecided (proven: ")) + ("between " + showInt(natToIntAcc(lo, 0n)) + (" and " + showInt(natToIntAcc(hi, 0n))) + ("; open: " + (joinWith("; ", opens) + ")")));
  }
}

const exShape0 = ((($cse0) => MkShape(MkRow3(true, true, true), $cse0, $cse0)))(MkRow3(true, true, false));

const exShapes = ((($cse2) => ((($cse1) => ((($cse0) => Cons(exShape0, Cons(MkShape($cse0, $cse1, $cse2), Cons(MkShape($cse2, $cse0, $cse1), Cons(MkShape($cse1, $cse0, $cse1), Cons(MkShape($cse0, MkRow3(true, false, false), $cse0), Cons(MkShape($cse0, MkRow3(false, true, false), $cse0), Nil))))))))(MkRow3(true, true, true))))(MkRow3(true, true, false))))(MkRow3(false, true, true));

function nats(xs) {
  return map((x) => intToNat(x), xs);
}

function ints6(a, b, c, d, e, f) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Nil))))));
}

const exCounts1 = nats(ints6(0n, 0n, 0n, 0n, 2n, 0n));

const exCounts2 = nats(ints6(1n, 0n, 1n, 0n, 2n, 2n));

const exCounts3 = nats(ints6(1n, 0n, 1n, 0n, 3n, 2n));

const four = S(S(S(S(Z))));

const five = S(four);

const twelve = intToNat(12n);

const exSummary = MkSummary(exShapes, Cons(MkRegion(four, four, exCounts1), Cons(MkRegion(twelve, five, exCounts2), Cons(MkRegion(twelve, five, exCounts3), Nil))));

const exLines = Cons("0:", Cons("###", Cons("##.", Cons("##.", Cons("", Cons("1:", Cons("###", Cons("##.", Cons(".##", Cons("", Cons("2:", Cons(".##", Cons("###", Cons("##.", Cons("", Cons("3:", Cons("##.", Cons("###", Cons("##.", Cons("", Cons("4:", Cons("###", Cons("#..", Cons("###", Cons("", Cons("5:", Cons("###", Cons(".#.", Cons("###", Cons("", Cons("4x4: 0 0 0 0 2 0", Cons("12x5: 1 0 1 0 2 2", Cons("12x5: 1 0 1 0 3 2", Nil)))))))))))))))))))))))))))))))));

const exRead = MkDoc(exSummary);

function spot(t, x, y) {
  return MkSpot(t, intToNat(x), intToNat(y));
}

function placedOr(ss, spots) {
  const $s = placeAll(ss, spots);
  switch ($s.tag) {
    case "None": { return lay(ss, Nil); }
    default: return $s.value;
  }
}

const exPlaced1 = placedOr(wanted(exShapes, exCounts1), Cons(spot(R1, 0n, 0n), Cons(spot(R3, 1n, 1n), Nil)));

const exPlaced2 = placedOr(wanted(exShapes, exCounts2), Cons(spot(R0, 4n, 0n), Cons(spot(R0, 6n, 0n), Cons(spot(F0, 1n, 1n), Cons(spot(R0, 0n, 2n), Cons(spot(R1, 8n, 2n), Cons(spot(R1, 9n, 0n), Nil)))))));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day12/input";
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
  const text = exactLines(((($sw) => {
  switch ($sw.tag) {
    case "None": { return ""; }
    default: return $sw.value;
  }
}))(read));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: not a list of 3 x 3 shapes numbered from 0 and a list of regions"; }
    default: { let doc = $sw.value; return report(doc.doc); }
  }
}))(readDoc(write, guess, text)));
  return {};
}
main();
