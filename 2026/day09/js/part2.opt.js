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

const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const Done = { tag: "Done" };

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const Bar = { tag: "Bar" };
const Dash = { tag: "Dash" };
const F = { tag: "F" };
const Seven = { tag: "Seven" };
const L = { tag: "L" };
const J = { tag: "J" };

const Wall = { tag: "Wall" };
const Trace = (s) => ({ tag: "Trace", s });
const Damaged = { tag: "Damaged" };

const MkBoard = (n, rows) => ({ tag: "MkBoard", n, rows });

const MkView = (tile, up, right, down, left) => ({ tag: "MkView", tile, up, right, down, left });

const FEnd = { tag: "FEnd" };
const FTile = (ch, rest) => ({ tag: "FTile", ch, rest });

const REnd = { tag: "REnd" };
const RRow = (row, rest) => ({ tag: "RRow", row, rest });

const part2$m$MkAnswer = (fx) => ({ tag: "part2.MkAnswer", fx });

const Start = { tag: "Start" };
const Back = (d, k) => ({ tag: "Back", d, k });
const Unmarked = { tag: "Unmarked" };

const MkSpot = (tile, mark) => ({ tag: "MkSpot", tile, mark });

const MkSolver = (n, tiles, sides, other, size, work, live, state) => ({ tag: "MkSolver", n, tiles, sides, other, size, work, live, state });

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

function toList($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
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

function eqB(u, v) {
  return u ? v : v ? false : true;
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

function headOf(xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: return Some($s.head);
  }
}

function allOk($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x))) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function pairsOk($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z))) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function zipOk($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let y = $v1.head; let rest = $v1.tail; if (g(None, Some(y))) {
  $p0 = g;
  $p1 = xs;
  $p2 = rest;
  continue;
} else {
  return false;
} }
} }
      default: { let x = $v.head; let more = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { if (g(Some(x), None)) {
  $p0 = g;
  $p1 = more;
  $p2 = ys;
  continue;
} else {
  return false;
} }
  default: { let y = $v1.head; let rest = $v1.tail; if (g(Some(x), Some(y))) {
  $p0 = g;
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

function nth2(g, r, c) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth((((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o)))($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, r)), c);
}

function hPair(t, x, y) {
  const a = t(x, Right, y, Left);
  const b = t(y, Left, x, Right);
  return a ? b : false;
}

function vPair(t, x, y) {
  const a = t(x, Down, y, Up);
  const b = t(y, Up, x, Down);
  return a ? b : false;
}

function hTest(t) {
  return (x, y) => hPair(t, x, y);
}

function vTest(t) {
  return (x, y) => vPair(t, x, y);
}

function lineOk(cell, t, row) {
  const a = allOk(cell, row);
  const b = (((a) => (((b) => a ? b : false))(hPair(t, None, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(row, Z)))))(pairsOk(hTest(t), row));
  return a ? b : false;
}

function lineTest(cell, t) {
  return (o) => lineOk(cell, t, ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o));
}

function rowsTest(t) {
  return (a, b) => zipOk(vTest(t), ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(a), ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(b));
}

function gridOk(cell, t, g) {
  const a = allOk(lineTest(cell, t), g);
  const b = (((a) => (((b) => a ? b : false))(rowsTest(t)(None, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, Z)))))(pairsOk(rowsTest(t), g));
  return a ? b : false;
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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function isSpace(c) {
  return c === " " || c === "\t" || c === "\n" || c === "\r";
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

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, xs) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return Some(VNil); }
  default: return None;
} }
    default: { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome($s$1.head, $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact($s.pred, $s$1.tail));
} }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome(x, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(VCons(x, $s.value));
  }
}

function points(s, d) {
  const $s = s;
  switch ($s.tag) {
    case "Bar": { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return true; }
  case "Right": { return false; }
  case "Down": { return true; }
  default: return false;
} }
    case "Dash": { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return false; }
  case "Right": { return true; }
  case "Down": { return false; }
  default: return true;
} }
    case "F": { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return false; }
  case "Right":
  case "Down": { return true; }
  default: return false;
} }
    case "Seven": { const $s$1 = d; switch ($s$1.tag) {
  case "Up":
  case "Right": { return false; }
  case "Down":
  default: return true;
} }
    case "L": { const $s$1 = d; switch ($s$1.tag) {
  case "Up":
  case "Right": { return true; }
  case "Down":
  default: return false;
} }
    default: { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return true; }
  case "Right":
  case "Down": { return false; }
  default: return true;
} }
  }
}

function linesOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(toList(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function live(t) {
  const $s = t;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall": { return false; }
  case "Trace":
  default: return true;
} }
  }
}

function shapeOf(u, ri, dn, le) {
  return u ? ri ? dn ? None : le ? None : Some(L) : dn ? le ? None : Some(Bar) : le ? Some(J) : None : ri ? dn ? le ? None : Some(F) : le ? Some(Dash) : None : dn ? le ? Some(Seven) : None : None;
}

function base(s) {
  const $s = s;
  switch ($s.tag) {
    case "Bar": { return 2n; }
    case "Dash": { return 3n; }
    case "F": { return 5n; }
    case "Seven": { return 7n; }
    case "L": { return 11n; }
    default: return 13n;
  }
}

function timeOf(w) {
  return !live(Some(w.tile)) ? 0n : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pu = $sw.value; {
  const $sw = w.right;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pr = $sw.value; {
  const $sw = w.down;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pd = $sw.value; {
  const $sw = w.left;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pl = $sw.value; {
  const $sw = shapeOf(pu, pr, pd, pl);
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let s = $sw.value; return base(s); }
  }
} }
  }
} }
  }
} }
  }
} }
  }
}))(w.up);
}

function rowTime($p0, $p1, $p2, $p3) {
  while (true) {
    let row = $p0;
    let r = $p1;
    let c = $p2;
    let acc = $p3;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let w = $v.head; let rest = $v.tail; $p0 = rest; $p1 = r; $p2 = c + 1n; $p3 = acc + timeOf(w) * (1n + r + 1000n * c); continue; }
    }
  }
}

function gridTime($p0, $p1, $p2) {
  while (true) {
    let vs = $p0;
    let r = $p1;
    let acc = $p2;
    let $v = vs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let row = $v.head; let rest = $v.tail; $p0 = rest; $p1 = r + 1n; $p2 = rowTime(row, r, 0n, acc); continue; }
    }
  }
}

function viewFor(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Damaged": { return MkView(t, None, None, None, None); }
    default: { let s = $s.s; return MkView(t, Some(points(s, Up)), Some(points(s, Right)), Some(points(s, Down)), Some(points(s, Left))); }
  }
}

function rowFor($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $n = Cons(viewFor(t), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function tileOfChar(ch) {
  return String$whas$wEq.eq(ch, "#") ? Some(Wall) : String$whas$wEq.eq(ch, ".") ? Some(Damaged) : String$whas$wEq.eq(ch, "|") ? Some(Trace(Bar)) : String$whas$wEq.eq(ch, "-") ? Some(Trace(Dash)) : String$whas$wEq.eq(ch, "F") ? Some(Trace(F)) : String$whas$wEq.eq(ch, "7") ? Some(Trace(Seven)) : String$whas$wEq.eq(ch, "L") ? Some(Trace(L)) : String$whas$wEq.eq(ch, "J") ? Some(Trace(J)) : None;
}

function tilesAcc($p0, $p1) {
  while (true) {
    let chars = $p0;
    let acc = $p1;
    let $v = chars;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let ch = $v.head; let rest = $v.tail; let $v1 = tileOfChar(ch); switch ($v1.tag) {
  case "None": { return None; }
  default: { let t = $v1.value; $p0 = rest; $p1 = Cons(t, acc); continue; }
} }
    }
  }
}

function rowsAcc($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let lines = $p1;
    let acc = $p2;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let line = $v.head; let rest = $v.tail; let $v1 = tilesAcc(stringSplit(line, ""), Nil); switch ($v1.tag) {
  case "None": { return None; }
  default: { let ts = $v1.value; let $v2 = $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(w, ts); switch ($v2.tag) {
  case "None": { return None; }
  default: { let row = $v2.value; $p0 = w; $p1 = rest; $p2 = Cons(row, acc); continue; }
} }
} }
    }
  }
}

function parseBoard(txt) {
  const body = trimEnd(trimStart(txt));
  if (BigInt(body.length) === 0n) {
    return Some(MkBoard(Z, VNil));
  } else {
}
  const lines = stringSplit(body, "\n");
  const n = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Z; }
    default: { let first = $sw.head; return lengthNat(stringSplit(first, "")); }
  }
}))(lines);
  const $s = rowsAcc(n, lines, Nil);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, $s.value); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkBoard(n, $s$1.value));
} }
  }
}

function repaired(t, ch) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return Wall; }
    case "Trace": { return Trace($s.s); }
    default: return Trace(ch);
  }
}

function fixRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let fx = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = fx; {
  let ch = $v1.ch;
  let more = $v1.rest;
  let $n = Cons(repaired(t, ch), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = rest;
  $p1 = more;
  continue;
} }
    }
  }
}

function fixGrid($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let fx = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $v1 = fx; {
  let row = $v1.row;
  let more = $v1.rest;
  let $n = Cons(fixRow(ts, row), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = rest;
  $p1 = more;
  continue;
} }
    }
  }
}

function joins(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall": { return false; }
  case "Trace": { return points($s$1.s, d); }
  default: return false;
} }
  }
}

function isTrace(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall": { return false; }
  case "Trace": { return true; }
  default: return false;
} }
  }
}

function spotsRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let ms = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = ms; switch ($v1.tag) {
  case "Nil": { let $n = Cons(MkSpot(t, Unmarked), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ms; continue; }
  default: { let m = $v1.head; let more = $v1.tail; let $n = Cons(MkSpot(t, m), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function spotsOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let ms = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $v1 = ms; switch ($v1.tag) {
  case "Nil": { let $n = Cons(spotsRow(ts, Nil), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ms; continue; }
  default: { let m = $v1.head; let more = $v1.tail; let $n = Cons(spotsRow(ts, m), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function tileS(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some($s.value.tile);
  }
}

function markS(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Unmarked; }
    default: return $s.value.mark;
  }
}

function rank(m) {
  const $s = m;
  switch ($s.tag) {
    case "Start": { return BZ; }
    case "Back": { return $s.k; }
    default: return BZ;
  }
}

function leads(m, dx, x, y) {
  const $s = m;
  switch ($s.tag) {
    case "Start": { return true; }
    case "Back": { let d = $s.d; const a = $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, dx); const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(binEq(inc(rank(markS(y))), $s.k))))(isTrace(tileS(y))))))(joins(x, dx)); return a ? b : true; }
    default: return true;
  }
}

function meets(x, dx, y, dy) {
  const $cse0 = tileS(x);
  const a = eqB(joins($cse0, dx), joins(tileS(y), dy));
  const b = leads(markS(x), dx, $cse0, y);
  return a ? b : false;
}

function marked(m) {
  const $s = m;
  switch ($s.tag) {
    case "Start":
    case "Back": { return true; }
    default: return false;
  }
}

function cellT(o) {
  const a = isTrace(tileS(o));
  const b = marked(markS(o));
  return a ? b : true;
}

function startHere(r0, c0, i, j, s) {
  const $s = s.mark;
  switch ($s.tag) {
    case "Start": { const a = $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(i, r0); const b = $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(j, c0); return a ? b : false; }
    case "Back":
    default: return true;
  }
}

function startAt(r0, c0) {
  return (i, j, s) => startHere(r0, c0, i, j, s);
}

function loopOk(vs, r0, c0) {
  const a = gridOk(cellT, meets, vs);
  const b = (((a) => (((b) => a ? b : false))(isTrace(tileS(nth2(vs, r0, c0))))))(gridIx(startAt(r0, c0), vs));
  return a ? b : false;
}

function part2$m$certify(b, fx, ms, r0, c0) {
  return whenTrue(loopOk(spotsOf(fixGrid(linesOf(b.rows), fx), ms), r0, c0), (ok) => Some(part2$m$MkAnswer(fx)), None);
}

function viewsOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $n = Cons(rowFor(ts), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

const ringBoard = ((($cse0) => MkBoard(S(S(Z)), VCons($cse0, VCons($cse0, VNil)))))(VCons(Damaged, VCons(Damaged, VNil)));

const ringFix = RRow(FTile(F, FTile(Seven, FEnd)), RRow(FTile(L, FTile(J, FEnd)), REnd));

const ringMarks = ((($cse0) => Cons(Cons(Start, Cons(Back(Left, $cse0), Nil)), Cons(Cons(Back(Right, B1($cse0)), Cons(Back(Up, B0($cse0)), Nil)), Nil))))(B1(BZ));

const ringAnswer = part2$m$MkAnswer(ringFix);

function dirOf(k) {
  return k === 0n ? Up : k === 1n ? Right : k === 2n ? Down : Left;
}

function part2$m$across(n, i, k) {
  const r = n === 0n ? 0n : i / n;
  const c = n === 0n ? 0n : i % n;
  if (k === 0n) {
    return r === 0n ? -1n : i - n;
  } else {
}
  if (k === 1n) {
    return c === n - 1n ? -1n : i + 1n;
  } else {
}
  if (k === 2n) {
    return r === n - 1n ? -1n : i + n;
  } else {
}
  return c === 0n ? -1n : i - 1n;
}

function facingSide(n, a, b) {
  return part2$m$across(n, a, 0n) === b ? 0n : part2$m$across(n, a, 1n) === b ? 1n : part2$m$across(n, a, 2n) === b ? 2n : part2$m$across(n, a, 3n) === b ? 3n : -1n;
}

function isWall(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return true; }
    case "Trace":
    default: return false;
  }
}

function wallAt(st, i) {
  return i < 0n ? true : isWall(arrayGetOr(st.tiles, i, Wall));
}

function stop(st) {
  {
    const $x1 = st.state;
    const $x2 = 0n;
    const $x3 = 1n;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  return {};
}

function used(st, i) {
  let u = 0n;
  {
    let k = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k + 1n;
      } else {
}
      $forfirst = false;
      if (!((k < 4n))) {
        break;
      } else {
}
      if (arrayGetOr(st.sides, 4n * i + k, 0n) === 1n) {
        u = u + 1n;
      } else {
}
    }
  }
  return u;
}

function put(st, i, k, v) {
  const j = part2$m$across(st.n, i, k);
  const cur = arrayGetOr(st.sides, 4n * i + k, 0n);
  if (cur !== 0n) {
    if (cur !== v) {
      stop(st);
      return {};
    } else {
}
    return {};
  } else {
}
  if (wallAt(st, j)) {
    if (v === 1n) {
      stop(st);
      return {};
    } else {
}
    {
      const $x1 = st.sides;
      const $x2 = 4n * i + k;
      const $x3 = 2n;
      if ($x2 >= 0n && Number($x2) < $x1.length) {
        $x1[Number($x2)] = $x3;
      } else {
}
    }
    return {};
  } else {
}
  {
    const $x1 = st.sides;
    const $x2 = 4n * i + k;
    const $x3 = v;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = st.sides;
    const $x2 = 4n * j + ((k + 2n)) % 4n;
    const $x3 = v;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = st.work;
    const $x2 = i;
    $x1.push($x2);
  }
  {
    const $x1 = st.work;
    const $x2 = j;
    $x1.push($x2);
  }
  if (v === 1n) {
    if (used(st, i) > 2n || used(st, j) > 2n) {
      stop(st);
      return {};
    } else {
}
    join(st, i, j);
    return {};
  } else {
}
  return {};
}

function join(st, a, b) {
  const oa = arrayGetOr(st.other, a, a);
  const ob = arrayGetOr(st.other, b, b);
  if (oa === b) {
    if (arrayGetOr(st.size, a, 0n) !== st.live) {
      stop(st);
      return {};
    } else {
}
    {
      const $x1 = st.state;
      const $x2 = 1n;
      const $x3 = 1n;
      if ($x2 >= 0n && Number($x2) < $x1.length) {
        $x1[Number($x2)] = $x3;
      } else {
}
    }
    return {};
  } else {
}
  const s = arrayGetOr(st.size, a, 0n) + arrayGetOr(st.size, b, 0n);
  {
    const $x1 = st.other;
    const $x2 = oa;
    const $x3 = ob;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = st.other;
    const $x2 = ob;
    const $x3 = oa;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = st.size;
    const $x2 = oa;
    const $x3 = s;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = st.size;
    const $x2 = ob;
    const $x3 = s;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  const k = facingSide(st.n, oa, ob);
  if (s < st.live && k >= 0n) {
    if (arrayGetOr(st.sides, 4n * oa + k, 0n) === 0n) {
      put(st, oa, k, 2n);
      return {};
    } else {
}
    return {};
  } else {
}
  return {};
}

function degree(st, i) {
  if (wallAt(st, i)) {
    return {};
  } else {
}
  let u = 0n;
  let open = 0n;
  {
    let k = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k + 1n;
      } else {
}
      $forfirst = false;
      if (!((k < 4n))) {
        break;
      } else {
}
      const v = arrayGetOr(st.sides, 4n * i + k, 0n);
      if (v === 1n) {
        u = u + 1n;
      } else {
}
      if (v === 0n) {
        open = open + 1n;
      } else {
}
    }
  }
  if (u > 2n || u + open < 2n) {
    stop(st);
    return {};
  } else {
}
  if (open > 0n && (u === 2n || u + open === 2n)) {
    {
      let k = 0n;
      let $forfirst = true;
      while (true) {
        if (!$forfirst) {
          k = k + 1n;
        } else {
}
        $forfirst = false;
        if (!((k < 4n))) {
          break;
        } else {
}
        if (arrayGetOr(st.sides, 4n * i + k, 0n) === 0n) {
          put(st, i, k, u === 2n ? 2n : 1n);
        } else {
}
      }
    }
    return {};
  } else {
}
  return {};
}

function propagate(st) {
  while (true) {
    if (!((arrayGetOr(st.state, 0n, 1n) === 0n))) {
      break;
    } else {
}
    {
      const $s = arrayPop(st.work);
      if ($s.tag === "None") {
        break;
      } else {
        {
          const i = $s.value;
          degree(st, i);
        }
      }
    }
  }
  return {};
}

function part2$m$tilesOf(b, cells) {
  const a = arrayFill(cells, Wall);
  let i = 0n;
  {
    let $forcur = linesOf(b.rows);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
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
                const $x1 = a;
                const $x2 = i;
                const $x3 = t;
                if ($x2 >= 0n && Number($x2) < $x1.length) {
                  $x1[Number($x2)] = $x3;
                } else {
}
              }
              i = i + 1n;
            }
          }
        }
      }
    }
  }
  return a;
}

function solveLoop(b) {
  const n = natToIntAcc(b.n, 0n);
  const cells = n * n;
  const tiles = part2$m$tilesOf(b, cells);
  let $sh4_live = 0n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      if (!isWall(arrayGetOr(tiles, i, Wall))) {
        $sh4_live = $sh4_live + 1n;
      } else {
}
    }
  }
  const sizes = arrayFill(cells, 1n);
  const others = arrayFill(cells, 0n);
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      {
        const $x1 = others;
        const $x2 = i;
        const $x3 = i;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
    }
  }
  const st = MkSolver(n, tiles, arrayFill(4n * cells, 0n), others, sizes, arrayFill(0n, 0n), $sh4_live, arrayFill(2n, 0n));
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < cells))) {
        break;
      } else {
}
      {
        const $s = arrayGetOr(tiles, i, Wall);
        if ($s.tag === "Wall") {
} else {
          if ($s.tag === "Damaged") {
            {
              let k = 0n;
              let $forfirst = true;
              while (true) {
                if (!$forfirst) {
                  k = k + 1n;
                } else {
}
                $forfirst = false;
                if (!((k < 4n))) {
                  break;
                } else {
}
                if (wallAt(st, part2$m$across(n, i, k))) {
                  put(st, i, k, 2n);
                } else {
}
              }
            }
          } else {
            {
              const s = $s.s;
              {
                let k = 0n;
                let $forfirst = true;
                while (true) {
                  if (!$forfirst) {
                    k = k + 1n;
                  } else {
}
                  $forfirst = false;
                  if (!((k < 4n))) {
                    break;
                  } else {
}
                  put(st, i, k, points(s, dirOf(k)) ? 1n : 2n);
                }
              }
            }
          }
        }
      }
    }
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
      if (!((i < cells))) {
        break;
      } else {
}
      {
        const $x1 = st.work;
        const $x2 = i;
        $x1.push($x2);
      }
    }
  }
  propagate(st);
  if (arrayGetOr(st.state, 0n, 1n) !== 0n) {
    return None;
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
      if (!((i < cells))) {
        break;
      } else {
}
      if (!wallAt(st, i)) {
        {
          let k = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              k = k + 1n;
            } else {
}
            $forfirst = false;
            if (!((k < 4n))) {
              break;
            } else {
}
            if (arrayGetOr(st.sides, 4n * i + k, 0n) === 0n) {
              return None;
            } else {
}
          }
        }
      } else {
}
    }
  }
  return Some(st);
}

function shapeAt(st, i) {
  return shapeOf(arrayGetOr(st.sides, 4n * i, 0n) === 1n, arrayGetOr(st.sides, 4n * i + 1n, 0n) === 1n, arrayGetOr(st.sides, 4n * i + 2n, 0n) === 1n, arrayGetOr(st.sides, 4n * i + 3n, 0n) === 1n);
}

function choose(t, o) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Trace": { return Done; }
    default: { const $s$1 = o; switch ($s$1.tag) {
  case "None": { return Bar; }
  default: return $s$1.value;
} }
  }
}

function fixesOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ts = $p0;
    let os = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { let $b = FEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let t = $v.head; let rest = $v.tail; let $n = FTile(choose(t, ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: return $sw.head;
  }
}))(os)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = rest; $p1 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(os); continue; }
    }
  }
}

function repairFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let oss = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = REnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let ts = $v.head; let rest = $v.tail; let $n = RRow(fixesOf(ts, (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o)))(headOf(oss))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = rest; $p1 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(oss); continue; }
    }
  }
}

function rowsOf(a, n, d) {
  let rows = Nil;
  {
    let r = n - 1n;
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
      let row = Nil;
      {
        let c = n - 1n;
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
          row = Cons(arrayGetOr(a, r * n + c, d), row);
        }
      }
      rows = Cons(row, rows);
    }
  }
  return rows;
}

function marksOf(st, start) {
  const marks = arrayFill(st.n * st.n, Unmarked);
  {
    const $x1 = marks;
    const $x2 = start;
    const $x3 = Start;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  let prev = -1n;
  let cur = start;
  let k = BZ;
  let steps = 0n;
  while (true) {
    if (!((steps < st.live))) {
      break;
    } else {
}
    let next = -1n;
    let back = 0n;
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
        const j = part2$m$across(st.n, cur, d);
        if (next < 0n && arrayGetOr(st.sides, 4n * cur + d, 0n) === 1n && j !== prev) {
          next = j;
          back = ((d + 2n)) % 4n;
        } else {
}
      }
    }
    if (next < 0n || next === start) {
      break;
    } else {
}
    k = inc(k);
    {
      const x = Back(dirOf(back), k);
      ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(marks, next, x);
    }
    prev = cur;
    cur = next;
    steps = steps + 1n;
  }
  return marks;
}

function firstTrace(st) {
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < st.n * st.n))) {
        break;
      } else {
}
      if (!wallAt(st, i)) {
        return i;
      } else {
}
    }
  }
  return 0n;
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day09/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $s = parseBoard(txt);
    if ($s.tag === "None") {
      console.log(typeof "refused: the board is not a square of the eight tile characters" === "bigint" ? "refused: the board is not a square of the eight tile characters".toString() : "refused: the board is not a square of the eight tile characters");
      return {};
    } else {
      {
        const b = $s.value;
        {
          const $s = solveLoop(b);
          if ($s.tag === "None") {
            console.log(typeof "refused: no single loop found (the board contradicts itself, or the propagation got stuck)" === "bigint" ? "refused: no single loop found (the board contradicts itself, or the propagation got stuck)".toString() : "refused: no single loop found (the board contradicts itself, or the propagation got stuck)");
            return {};
          } else {
            {
              const st = $s.value;
              const shapes = arrayFill(st.n * st.n, None);
              {
                let i = 0n;
                let $forfirst = true;
                while (true) {
                  if (!$forfirst) {
                    i = i + 1n;
                  } else {
}
                  $forfirst = false;
                  if (!((i < st.n * st.n))) {
                    break;
                  } else {
}
                  {
                    const x = shapeAt(st, i);
                    ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(shapes, i, x);
                  }
                }
              }
              const start = firstTrace(st);
              const fx = repairFrom(linesOf(b.rows), rowsOf(shapes, st.n, None));
              const ms = rowsOf(marksOf(st, start), st.n, Unmarked);
              ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: the loop test fails"; }
    default: { let answer = $sw.value; return showInt(gridTime(viewsOf(fixGrid(linesOf(b.rows), answer.fx)), 0n, 0n)); }
  }
}))(part2$m$certify(b, fx, ms, intToNat(((($b) => $b === 0n ? 0n : start / $b))(st.n)), intToNat(((($b) => $b === 0n ? 0n : start % $b))(st.n)))));
              return {};
            }
          }
        }
      }
    }
  }
}
part2$m$main();
