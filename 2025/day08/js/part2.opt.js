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

const MkPair = (fst, snd) => ({ tag: "MkPair", fst, snd });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkRead = (items) => ({ tag: "MkRead", items });

const MkPoint = (x, y, z) => ({ tag: "MkPoint", x, y, z });

const MkHint = (label, rank, parent) => ({ tag: "MkHint", label, rank, parent });

const MkLast = (i, j, p, q) => ({ tag: "MkLast", i, j, p, q });

const part2$m$Certified = (last) => ({ tag: "part2.Certified", last });
const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });

const part2$m$MkPlan = (i, j, tree, cut) => ({ tag: "part2.MkPlan", i, j, tree, cut });
const FewBoxes = { tag: "FewBoxes" };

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

function numberFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let k = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(MkPair(k, x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = S(k); $p1 = rest; continue; }
    }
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

const around = Cons(-3n, Cons(-2n, Cons(-1n, Cons(0n, Cons(1n, Cons(2n, Cons(3n, Nil)))))));

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function isSpace(c) {
  return c === " " || c === "\t" || c === "\n" || c === "\r";
}

function trim(s) {
  return trimEnd(trimStart(s));
}

function trimStart(s) {
  return trimStartAt(s, 0n, BigInt(s.length));
}

function trimStartAt($p0, $p1, $p2) {
  while (true) {
    let s = $p0;
    let i = $p1;
    let rem = $p2;
    if (rem <= 0n) {
      return "";
    } else {
      if (isSpace(s.charAt(Number(i)))) {
        $p0 = s;
        $p1 = i + 1n;
        $p2 = rem - 1n;
        continue;
      } else {
        return s.slice(Number(i), Number(BigInt(s.length)));
      }
    }
  }
}

function trimEnd(s) {
  const $cse0 = BigInt(s.length);
  return trimEndAt(s, $cse0, $cse0);
}

function trimEndAt($p0, $p1, $p2) {
  while (true) {
    let s = $p0;
    let j = $p1;
    let rem = $p2;
    if (rem <= 0n) {
      return "";
    } else {
      if (isSpace(s.charAt(Number(j - 1n)))) {
        $p0 = s;
        $p1 = j - 1n;
        $p2 = rem - 1n;
        continue;
      } else {
        return s.slice(Number(0n), Number(j));
      }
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

function textLines(txt) {
  return filter((l) => !((BigInt(l.length) === 0n)), map(trim, stringSplit(txt, "\n")));
}

function passesOpt(f, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return f($s.value);
  }
}

function pairOpt(f, o, q) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return passesOpt((b) => f($s.value, b), q);
  }
}

function pairAt(f, xs, p) {
  const i = p.fst;
  const j = p.snd;
  return natLeq(S(i), j) ? pairOpt(f, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, j)) : false;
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

function render(p) {
  return showInt(p.x) + ("," + (showInt(p.y) + ("," + showInt(p.z))));
}

function part1$m$word($p0, $p1) {
  while (true) {
    let ws = $p0;
    let i = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return 0n; }
      default: { let w = $v.head; let rest = $v.tail; if (i <= 0n) {
  return parseIntStr(w);
} else {
  $p0 = rest;
  $p1 = i - 1n;
  continue;
} }
    }
  }
}

function guess(line) {
  const ws = stringSplit(line, ",");
  return MkPoint(part1$m$word(ws, 0n), part1$m$word(ws, 1n), part1$m$word(ws, 2n));
}

function dist(p, q) {
  const a = p.x;
  const b = p.y;
  const c = p.z;
  const d = q.x;
  const e = q.y;
  const f = q.z;
  return (a - d) * (a - d) + (b - e) * (b - e) + (c - f) * (c - f);
}

function nearer(t) {
  return (p, q) => dist(p, q) < t;
}

function labelIs(l) {
  return (u) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let h = $sw.value; return binEq(h.label, l); }
  }
}))(u.label);
}

function sameLabel(u, v) {
  const $s = u.label;
  switch ($s.tag) {
    case "None": { return false; }
    default: return labelIs($s.value.label)(v);
  }
}

function labelOfBox(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some($s$1.value.label);
} }
  }
}

function sameIfNear(t) {
  return (u, v) => (((a) => (((b) => a ? b : true))(sameLabel(u, v))))(nearer(t)(u.item, v.item));
}

function joined(t, pts, p, i) {
  return pairAt(nearer(t), pts, MkPair(p, i)) ? true : pairAt(nearer(t), pts, MkPair(i, p));
}

function parentOk(t, pts, i, l, r, p, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return false; }
  default: { let h = $s$1.value; return binEq(h.label, l) ? natLeq(S(h.rank), r) ? joined(t, pts, p, i) : false : false; }
} }
  }
}

function forestOk(t, pts, boxes) {
  return (i, u) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let h = $sw.value; {
  const l = h.label;
  return ((($sw) => {
  switch ($sw.tag) {
    case "None": { return binEq(l, natBinOnto(i, BZ)); }
    default: { let p = $sw.value; return parentOk(t, pts, i, l, h.rank, p, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(boxes, p)); }
  }
}))(h.parent);
} }
  }
}))(u.label);
}

const examplePts = Cons(MkPoint(162n, 817n, 812n), Cons(MkPoint(57n, 618n, 57n), Cons(MkPoint(906n, 360n, 560n), Cons(MkPoint(592n, 479n, 940n), Cons(MkPoint(352n, 342n, 300n), Cons(MkPoint(466n, 668n, 158n), Cons(MkPoint(542n, 29n, 236n), Cons(MkPoint(431n, 825n, 988n), Cons(MkPoint(739n, 650n, 466n), Cons(MkPoint(52n, 470n, 668n), Cons(MkPoint(216n, 146n, 977n), Cons(MkPoint(819n, 987n, 18n), Cons(MkPoint(117n, 168n, 530n), Cons(MkPoint(805n, 96n, 715n), Cons(MkPoint(346n, 949n, 466n), Cons(MkPoint(970n, 615n, 88n), Cons(MkPoint(941n, 993n, 340n), Cons(MkPoint(862n, 61n, 35n), Cons(MkPoint(984n, 92n, 344n), Cons(MkPoint(425n, 690n, 689n), Nil))))))))))))))))))));

const smallPts = Cons(MkPoint(0n, 0n, 0n), Cons(MkPoint(2n, 0n, 0n), Cons(MkPoint(5n, 0n, 0n), Cons(MkPoint(50n, 0n, 0n), Cons(MkPoint(51n, 0n, 0n), Cons(MkPoint(200n, 0n, 0n), Nil))))));

function hintsOf(h3, h4) {
  const $cse0 = S(Z);
  return Cons(MkHint(natBinOnto(Z, BZ), Z, None), Cons(MkHint(natBinOnto(Z, BZ), $cse0, Some(Z)), Cons(MkHint(natBinOnto(Z, BZ), S($cse0), Some($cse0)), Cons(h3, Cons(h4, Cons(MkHint(natBinOnto(intToNat(5n), BZ), Z, None), Nil))))));
}

const smallHints = hintsOf(MkHint(natBinOnto(intToNat(3n), BZ), Z, None), MkHint(natBinOnto(intToNat(3n), BZ), S(Z), Some(intToNat(3n))));

function xProduct(p, q) {
  return p.x * q.x;
}

function answerOf(last) {
  return xProduct(last.p, last.q);
}

function onlyAt(d, i, j) {
  return (u, v) => dist(u.snd, v.snd) === d ? (((a) => (((b) => a ? b : false))($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(v.fst, j))))($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(u.fst, i)) : true;
}

function part2$m$certify(pts, i, j, tree, cut) {
  return pointsOf(pts, i, j, tree, cut, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(pts, i), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(pts, j));
}

function pointsOf(pts, i, j, tree, cut, oi, oj) {
  const $s = oi;
  switch ($s.tag) {
    case "None": { return part2$m$Refused("refused: the pair is not two boxes"); }
    default: { const $s$1 = oj; switch ($s$1.tag) {
  case "None": { return part2$m$Refused("refused: the pair is not two boxes"); }
  default: return certifyAt(pts, i, j, $s.value, $s$1.value, labelRow(pts, tree), labelRow(pts, cut));
} }
  }
}

function certifyAt(pts, i, j, p, q, bt, bc) {
  return whenTrue(natLeq(S(i), j), (lt) => whenTrue(allIx(forestOk(dist(p, q) + 1n, pts, bt), Z, bt), (test2) => whenTrue(allPairs(sameIfNear(dist(p, q)), bc), (test1) => whenTrue(allPairs(onlyAt(dist(p, q), i, j), numberFrom(Z, pts)), (test3) => labelsOf(pts, i, j, p, q, bt, bc, labelOfBox($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(bt, i)), labelOfBox($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(bc, i)), labelOfBox($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(bc, j))), part2$m$Refused("refused: another pair is as far apart as the last one")), part2$m$Refused("refused: a pair closer than the last one crosses the cut")), part2$m$Refused("refused: a box is not joined to the tree by pairs up to the last one")), part2$m$Refused("refused: the pair is not in order"));
}

function labelsOf(pts, i, j, p, q, bt, bc, ot, oa, ob) {
  const $s = ot;
  switch ($s.tag) {
    case "None": { return part2$m$Refused("refused: a box without a label"); }
    default: { const $s$1 = oa; switch ($s$1.tag) {
  case "None": { return part2$m$Refused("refused: a box without a label"); }
  default: { const $s$2 = ob; switch ($s$2.tag) {
  case "None": { return part2$m$Refused("refused: a box without a label"); }
  default: return whenTrue(allWith(labelIs($s.value), bt), (one) => whenTrue(binEq($s$1.value, $s$2.value) ? false : true, (ne) => part2$m$Certified(MkLast(i, j, p, q)), part2$m$Refused("refused: the cut doesn't separate the pair")), part2$m$Refused("refused: the tree has two labels"));
} }
} }
  }
}

function part2$m$solve(pts) {
  const ps = arrayFromList(pts);
  const n = BigInt(ps.length);
  if (n < 2n) {
    return FewBoxes;
  } else {
}
  const origin = MkPoint(0n, 0n, 0n);
  const best = arrayFill(n, -1n);
  const via = arrayFill(n, -1n);
  const rank = arrayFill(n, 0n);
  const order = arrayFill(n, 0n);
  const left = arrayFill(n - 1n, 0n);
  {
    let v = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        v = v + 1n;
      } else {
}
      $forfirst = false;
      if (!((v < n))) {
        break;
      } else {
}
      {
        const $x1 = left;
        const $x2 = v - 1n;
        const $x3 = v;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
    }
  }
  let m = n - 1n;
  let cur = 0n;
  let top = -1n;
  let ti = 0n;
  let tj = 0n;
  {
    let step = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        step = step + 1n;
      } else {
}
      $forfirst = false;
      if (!((step < n))) {
        break;
      } else {
}
      const p = arrayGetOr(ps, cur, origin);
      let at = -1n;
      let $sh17_nb = 0n;
      {
        let k = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            k = k + 1n;
          } else {
}
          $forfirst = false;
          if (!((k < m))) {
            break;
          } else {
}
          const v = arrayGetOr(left, k, 0n);
          const d = dist(p, arrayGetOr(ps, v, origin));
          let b = arrayGetOr(best, v, 0n);
          if (b < 0n || d < b) {
            {
              const $x1 = best;
              const $x2 = v;
              const $x3 = d;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            {
              const $x1 = via;
              const $x2 = v;
              const $x3 = cur;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            b = d;
          } else {
}
          if (at < 0n || b < $sh17_nb) {
            at = k;
            $sh17_nb = b;
          } else {
}
        }
      }
      const next = arrayGetOr(left, at, 0n);
      {
        const x = arrayGetOr(left, m - 1n, 0n);
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(left, at, x);
      }
      m = m - 1n;
      {
        const $x1 = rank;
        const $x2 = next;
        const $x3 = step;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      {
        const $x1 = order;
        const $x2 = step;
        const $x3 = next;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      if ($sh17_nb > top) {
        top = $sh17_nb;
        ti = next;
        tj = arrayGetOr(via, next, 0n);
      } else {
}
      cur = next;
    }
  }
  const side = arrayFill(n, false);
  {
    let s = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        s = s + 1n;
      } else {
}
      $forfirst = false;
      if (!((s < n))) {
        break;
      } else {
}
      const v = arrayGetOr(order, s, 0n);
      const up = arrayGetOr(side, arrayGetOr(via, v, 0n), false);
      {
        const $x1 = side;
        const $x2 = v;
        const $x3 = v === ti ? true : up;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
    }
  }
  const fuel = intToNat(64n);
  const zero = binOfFuel(0n, fuel);
  const one = binOfFuel(1n, fuel);
  let tree = Nil;
  let cut = Nil;
  {
    let v = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        v = v - 1n;
      } else {
}
      $forfirst = false;
      if (!((v >= 0n))) {
        break;
      } else {
}
      const pv = arrayGetOr(via, v, -1n);
      const sv = arrayGetOr(side, v, false);
      tree = Cons(MkHint(zero, intToNat(arrayGetOr(rank, v, 0n)), pv < 0n ? None : Some(intToNat(pv))), tree);
      cut = Cons(MkHint(sv ? one : zero, Z, None), cut);
    }
  }
  return part2$m$MkPlan(intToNat(ti < tj ? ti : tj), intToNat(ti < tj ? tj : ti), tree, cut);
}

function part2$m$shown(ch) {
  const $s = ch;
  switch ($s.tag) {
    case "part2.Refused": { return $s.why; }
    default: return showInt(answerOf($s.last));
  }
}

function part2$m$report(lines) {
  const $s = readBack(render, guess, lines);
  switch ($s.tag) {
    case "None": { return "refused: a line is not X,Y,Z"; }
    default: { let rd = $s.value; const $s$1 = part2$m$solve(rd.items); switch ($s$1.tag) {
  case "FewBoxes": { return "refused: fewer than two boxes"; }
  default: return part2$m$shown(part2$m$certify(rd.items, $s$1.i, $s$1.j, $s$1.tree, $s$1.cut));
} }
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day08/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}
part2$m$main();
