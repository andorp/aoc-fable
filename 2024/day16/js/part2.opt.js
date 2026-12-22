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

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkRead = (items) => ({ tag: "MkRead", items });

const MkHeap = (items, ord) => ({ tag: "MkHeap", items, ord });

const Wall = { tag: "Wall" };
const Floor = { tag: "Floor" };
const StartTile = { tag: "StartTile" };
const EndTile = { tag: "EndTile" };

const MkMaze = (read) => ({ tag: "MkMaze", read });

const At = (p, d) => ({ tag: "At", p, d });

const MkFound = (h, best, end) => ({ tag: "MkFound", h, best, end });

const MkEntry = (score, s) => ({ tag: "MkEntry", score, s });

const Tiles = (maze, n) => ({ tag: "Tiles", maze, n });
const NoPath = (maze) => ({ tag: "NoPath", maze });

const part2$m$MkFrom = (s, score) => ({ tag: "part2.MkFrom", s, score });

const Certain = (answer) => ({ tag: "Certain", answer });
const Unsure = (why) => ({ tag: "Unsure", why });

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

function arrayGet(a, i) {
  return i >= 0n && Number(i) < a.length ? Some(a[Number(i)]) : None;
}

function arrayGetOr(a, i, d) {
  return i >= 0n && Number(i) < a.length ? a[Number(i)] : d;
}

function arrayPop(a) {
  return a.length > 0 ? Some(a.pop()) : None;
}

function both(a, b) {
  return a ? b : false;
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

function turnRight(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Right; }
    case "Right": { return Down; }
    case "Down": { return Left; }
    default: return Up;
  }
}

function turnLeft(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Left; }
    case "Right": { return Up; }
    case "Down": { return Right; }
    default: return Down;
  }
}

const dirList = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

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

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, b, c, d, e, f, g, h) {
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
  case "Nil": { $p0 = t; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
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
  case "Nil": { if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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
  case "Nil": { if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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

function fitsFour(t) {
  return (y, ns) => ((($tc) => t(Some(y), MkFour($tc.up, $tc.right, $tc.down, $tc.left))))(sides(ns));
}

function atMost(o, b) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return binLeBy($s.value, b, false);
  }
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function fable$nstring$m$endsWith(s, p) {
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
  return fable$nstring$m$endsWith(l, "\r") ? l.slice(Number(0n), Number(BigInt(l.length) - 1n)) : l;
}

function heapNewBy(c) {
  const a = [];
  return MkHeap(a, c);
}

function heapPush(h, x) {
  return pushUp(h.items, h.ord, x);
}

function pushUp(a, c, x) {
  {
    const $x1 = a;
    const $x2 = x;
    $x1.push($x2);
  }
  const n = BigInt(a.length);
  let i = n - 1n;
  {
    let steps = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        steps = steps + 1n;
      } else {
}
      $forfirst = false;
      if (!((steps < n && i > 0n))) {
        break;
      } else {
}
      const p = ((i - 1n)) / 2n;
      const up = arrayGetOr(a, p, x);
      if (c(x, up) < 0n) {
        {
          const $x1 = a;
          const $x2 = i;
          const $x3 = up;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = p;
      } else {
        break;
      }
    }
  }
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
}

function heapPop(h) {
  return popDown(h.items, h.ord);
}

function popDown(a, c) {
  {
    const $s = arrayGet(a, 0n);
    if ($s.tag === "None") {
      return None;
    } else {
      {
        const top = $s.value;
        {
          const $s = arrayPop(a);
          if ($s.tag === "None") {
            return None;
          } else {
            {
              const $sh4_last = $s.value;
              siftDown(a, c, $sh4_last);
              return Some(top);
            }
          }
        }
      }
    }
  }
}

function siftDown(a, c, x) {
  const n = BigInt(a.length);
  let i = 0n;
  {
    let steps = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        steps = steps + 1n;
      } else {
}
      $forfirst = false;
      if (!((steps < n))) {
        break;
      } else {
}
      const l = 2n * i + 1n;
      const r = l + 1n;
      if (l >= n) {
        break;
      } else {
}
      const lv = arrayGetOr(a, l, x);
      const rv = arrayGetOr(a, r, x);
      const m = r < n && c(rv, lv) < 0n ? r : l;
      const mv = m === r ? rv : lv;
      if (c(mv, x) < 0n) {
        {
          const $x1 = a;
          const $x2 = i;
          const $x3 = mv;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = m;
      } else {
        break;
      }
    }
  }
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
}

function mark(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return "#"; }
    case "Floor": { return "."; }
    case "StartTile": { return "S"; }
    default: return "E";
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function tileOf(s) {
  return String$whas$wEq.eq(s, "#") ? Wall : String$whas$wEq.eq(s, "S") ? StartTile : String$whas$wEq.eq(s, "E") ? EndTile : Floor;
}

function guess(line) {
  return map(tileOf, charsOf(line));
}

function isOpen(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall": { return false; }
  case "Floor":
  case "StartTile":
  default: return true;
} }
  }
}

function isStart(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Floor": { return false; }
    case "StartTile": { return true; }
    default: return false;
  }
}

function isEnd(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Floor":
    case "StartTile": { return false; }
    default: return true;
  }
}

function startAt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return isStart($s.value);
  }
}

function endAt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return isEnd($s.value);
  }
}

function single(ps) {
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
  }
}

function oneEach(g) {
  const a = single(whereFrom(isStart, Z, g));
  const b = single(whereFrom(isEnd, Z, g));
  return a ? b : false;
}

const thousand = B0(B0(B0(B1(B0(B1(B1(B1(B1(B1(BZ))))))))));

const noScores = MkFour(None, None, None, None);

function scoresOf(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return noScores; }
    default: return $s.value;
  }
}

function onward(turn, x, d, t, a) {
  const $cse0 = scoresOf(x);
  const a$1 = isOpen(itemOf(a)) ? atMost(pick(d, scoresOf(a)), inc(t)) : true;
  const b = (((a) => (((b) => a ? b : false))(atMost(pick(turnLeft(d), $cse0), add(turn, t)))))(atMost(pick(turnRight(d), $cse0), add(turn, t)));
  return a$1 ? b : false;
}

function paidFrom(o, k, t) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return sumIs(t, k, $s.value);
  }
}

function begins(x, d) {
  const a = startAt(itemOf(x));
  const b = $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, Right);
  return a ? b : false;
}

function reason(turn, x, d, t, b) {
  return (((a) => (((b) => a ? b : false))(isZero(t))))(begins(x, d)) ? true : (((a) => (((b) => a ? b : false))(paidFrom(pick(d, scoresOf(b)), B1(BZ), t))))(isOpen(itemOf(x))) ? true : paidFrom(pick(turnLeft(d), scoresOf(x)), turn, t) ? true : paidFrom(pick(turnRight(d), scoresOf(x)), turn, t);
}

function notBelow(best, x, t) {
  return endAt(itemOf(x)) ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let b = $sw.value; return binLeBy(b, t, false); }
  }
}))(best) : true;
}

function wayBy(turn, best, o, x, f, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { const a = begins(x, d); return a ? false : true; }
    default: { let t = $s.value; const a = begins(x, d) ? isZero(t) : true; const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(notBelow(best, x, t))))(reason(turn, x, d, t, pick(opp(d), f))))))(onward(turn, x, d, t, pick(d, f))); return a ? b : false; }
  }
}

function wayOk(turn, best, x, f, d) {
  return wayBy(turn, best, pick(d, scoresOf(x)), x, f, d);
}

function tileOk(turn, best) {
  return (x, f) => allDirs((d) => wayOk(turn, best, x, f, d));
}

function isScore(o, b) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return binEq($s.value, b);
  }
}

function part1$m$endsWith(lg, b, s) {
  const p = s.p;
  const a = endAt(itemOf(atPos(lg, p)));
  const b$1 = isScore((((o) => pick(s.d, scoresOf(o))))(atPos(lg, p)), b);
  return a ? b$1 : false;
}

function dirOf(i) {
  return i === 0n ? Up : i === 1n ? Right : i === 2n ? Down : Left;
}

const bits = intToNat(64n);

function binOf(n) {
  return n < 0n ? None : Some(binOfFuel(n, bits));
}

function search(rows) {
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
        if (len > w) {
          w = len;
        } else {
}
        n = n + 1n;
      }
    }
  }
  const size = n * w;
  const open = arrayFill(size, false);
  const lens = [];
  let start = -1n;
  let end = -1n;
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
                const x = isOpen(Some(t));
                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(open, r * w + c, x);
              }
              if (isStart(t)) {
                start = r * w + c;
              } else {
}
              if (isEnd(t)) {
                end = r * w + c;
              } else {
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
  const score = arrayFill(4n * size, -1n);
  const heap = heapNewBy((a, b) => a.score - b.score);
  {
    const $x1 = score;
    const $x2 = 4n * start + 1n;
    const $x3 = 0n;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  heapPush(heap, MkEntry(0n, 4n * start + 1n));
  while (true) {
    {
      const $s = heapPop(heap);
      if ($s.tag === "None") {
        break;
      } else {
        {
          const e = $s.value;
          if (arrayGetOr(score, e.s, -1n) === e.score) {
            const d = e.s % 4n;
            const i = e.s / 4n;
            const c = ((($b) => $b === 0n ? 0n : i % $b))(w);
            const j = d === 0n ? i - w : d === 1n ? c < w - 1n ? i + 1n : -1n : d === 2n ? i + w : c > 0n ? i - 1n : -1n;
            const ahead = arrayGetOr(open, j, false) ? 4n * j + d : -1n;
            {
              let $forcur = Cons(MkEntry(e.score + 1n, ahead), Cons(MkEntry(e.score + 1000n, 4n * i + ((d + 1n)) % 4n), Cons(MkEntry(e.score + 1000n, 4n * i + ((d + 3n)) % 4n), Nil)));
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const m = $forcur.head;
                $forcur = $forcur.tail;
                {
                  if (m.s >= 0n) {
                    const old = arrayGetOr(score, m.s, -1n);
                    if (old < 0n || m.score < old) {
                      {
                        const $x1 = score;
                        const $x2 = m.s;
                        const $x3 = m.score;
                        if ($x2 >= 0n && Number($x2) < $x1.length) {
                          $x1[Number($x2)] = $x3;
                        } else {
}
                      }
                      heapPush(heap, m);
                    } else {
}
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
  }
  let best = -1n;
  let way = 0n;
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
      const s = arrayGetOr(score, 4n * end + d, -1n);
      if (s >= 0n && (best < 0n || s < best)) {
        best = s;
        way = d;
      } else {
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
          const k = 4n * (q * w + c);
          line = Cons(MkFour(binOf(arrayGetOr(score, k, -1n)), binOf(arrayGetOr(score, k + 1n, -1n)), binOf(arrayGetOr(score, k + 2n, -1n)), binOf(arrayGetOr(score, k + 3n, -1n))), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return MkFound(out, binOf(best), At(w > 0n && end >= 0n ? MkPos(intToNat(((($a, $b) => $b === 0n ? 0n : $a / $b))(end, w)), intToNat(((($a, $b) => $b === 0n ? 0n : $a % $b))(end, w))) : MkPos(Z, Z), dirOf(way)));
}

function mazeOf(text, read) {
  return whenTrue(oneEach(read.items), (one) => Some(MkMaze(read)), None);
}

const five = B1(B0(B1(BZ)));

const west = Cons(Cons(EndTile, Cons(StartTile, Nil)), Nil);

const westTable = ((($cse1) => ((($cse0) => Cons(Cons(MkFour($cse0, Some(B1(B0(B1($cse1)))), $cse0, Some(B1(B1($cse1)))), Cons(MkFour(Some(B1($cse1)), Some(BZ), Some(B1($cse1)), Some(B0(B1($cse1)))), Nil)), Nil)))(Some(B0(B0(B0($cse1)))))))(B0(B1(BZ)));

const detour = Cons(Cons(StartTile, Cons(Wall, Cons(EndTile, Nil))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Nil))), Nil));

const detourTable = ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons(MkFour($cse0, Some(BZ), $cse0, Some(B0($cse1))), Cons(noScores, Cons(MkFour(Some(B1(B1(B0($cse2)))), Some(B0(B0(B0(B1($cse3))))), Some(B1(B0(B1(B1($cse3))))), Some(B0(B0(B0(B1($cse3)))))), Nil))), Cons(Cons(MkFour(Some(B0(B0(B0($cse2)))), Some(B1($cse1)), Some(B0(B1($cse3))), Some(B1($cse1))), Cons(MkFour(Some(B1(B0(B0($cse2)))), Some(B0(B0(B1($cse3)))), Some(B1(B0(B0($cse2)))), Some(B0(B1($cse1)))), Cons(MkFour(Some(B0(B1(B0($cse2)))), Some(B1(B0(B1($cse3)))), Some(B0(B1(B0($cse2)))), Some(B1(B1($cse1)))), Nil))), Nil))))(Some($cse1))))(B1($cse2))))(B0($cse3))))(B1(BZ));

const zeros = ((($cse0) => MkFour($cse0, $cse0, $cse0, $cse0)))(Some(BZ));

function told(answer) {
  const $s = answer;
  switch ($s.tag) {
    case "Tiles": { return showInt($s.n); }
    default: return "no way";
  }
}

const noMarks = MkFour(false, false, false, false);

function marksOf(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return noMarks; }
    default: return $s.value;
  }
}

function goesTo(best, t, k, o, m) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let b = $s.value; return m ? (((a) => (((b) => a ? b : false))(binLeBy(b, best, false))))(sumIs(b, k, t)) : false; }
  }
}

function spare(s, o, m) {
  return m ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let b = $sw.value; return binLeBy(b, s, true); }
  }
}))(o) : true;
}

function onPath(turn, best, x, xm, a, am, d, t) {
  return (((a) => (((b) => a ? b : false))(binEq(t, best))))(endAt(itemOf(x))) ? true : both(isOpen(itemOf(a)), goesTo(best, t, B1(BZ), pick(d, scoresOf(a)), pick(d, marksOf(am)))) ? true : goesTo(best, t, turn, pick(turnRight(d), scoresOf(x)), pick(turnRight(d), marksOf(xm))) ? true : goesTo(best, t, turn, pick(turnLeft(d), scoresOf(x)), pick(turnLeft(d), marksOf(xm)));
}

function offPath(turn, best, x, xm, a, am, d, t) {
  const $cse1 = marksOf(xm);
  const $cse0 = scoresOf(x);
  return both(endAt(itemOf(x)) ? binLeBy(best, t, true) : true, (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(spare(add(turn, t), pick(turnLeft(d), $cse0), pick(turnLeft(d), $cse1)))))(spare(add(turn, t), pick(turnRight(d), $cse0), pick(turnRight(d), $cse1))))))(isOpen(itemOf(a)) ? spare(inc(t), pick(d, scoresOf(a)), pick(d, marksOf(am))) : true));
}

function markBy(turn, best, m, o, x, xm, a, am, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return m ? false : true; }
    default: { let t = $s.value; return m ? onPath(turn, best, x, xm, a, am, d, t) : offPath(turn, best, x, xm, a, am, d, t); }
  }
}

function markOk(turn, best, xm, am, d) {
  const $cse0 = itemOf(xm);
  return markBy(turn, best, pick(d, marksOf(xm)), pick(d, scoresOf($cse0)), $cse0, xm, itemOf(am), am, d);
}

function marksOk(turn, best) {
  return (xm, f) => allDirs((d) => markOk(turn, best, xm, pick(d, f), d));
}

function sits(o) {
  return anyDirs((d) => pick(d, marksOf(o)));
}

function seat(y, ns) {
  return sits(Some(y));
}

function codeOf(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 2n; }
    default: return 3n;
  }
}

function marksBack(h, best, end) {
  let n = 0n;
  let w = 0n;
  {
    let $forcur = h;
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
        if (len > w) {
          w = len;
        } else {
}
        n = n + 1n;
      }
    }
  }
  const score = arrayFill(4n * n * w, -1n);
  const on = arrayFill(4n * n * w, false);
  let r = 0n;
  {
    let $forcur = h;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        let i = r * w;
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const f = $forcur.head;
            $forcur = $forcur.tail;
            {
              {
                let $forcur = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const d = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    (((i) => (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(score, i, x)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return -1n; }
    default: { let b = $sw.value; return binInt(b); }
  }
}))(pick(d, f)))))(4n * i + codeOf(d));
                  }
                }
              }
              i = i + 1n;
            }
          }
        }
        r = r + 1n;
      }
    }
  }
  const todo = [];
  const goal = (((p) => natToIntAcc(p.r, 0n) * w + natToIntAcc(p.c, 0n)))(end.p);
  const low = binInt(best);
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
      if (arrayGetOr(score, 4n * goal + d, -1n) === low) {
        {
          const $x1 = on;
          const $x2 = 4n * goal + d;
          const $x3 = true;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        {
          const $x1 = todo;
          const $x2 = 4n * goal + d;
          $x1.push($x2);
        }
      } else {
}
    }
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
      if (!((j < BigInt(todo.length)))) {
        break;
      } else {
}
      const s = arrayGetOr(todo, j, 0n);
      const t = arrayGetOr(score, s, -1n);
      const d = s % 4n;
      const i = s / 4n;
      const c = ((($a, $b) => $b === 0n ? 0n : $a % $b))(i, w);
      const behind = d === 0n ? i + w : d === 1n ? c > 0n ? i - 1n : -1n : d === 2n ? i - w : c < w - 1n ? i + 1n : -1n;
      {
        let $forcur = Cons(part2$m$MkFrom(4n * behind + d, t - 1n), Cons(part2$m$MkFrom(4n * i + ((d + 1n)) % 4n, t - 1000n), Cons(part2$m$MkFrom(4n * i + ((d + 3n)) % 4n, t - 1000n), Nil)));
        while (true) {
          if ($forcur.tag === "Nil") {
            break;
          } else {
}
          const m = $forcur.head;
          $forcur = $forcur.tail;
          {
            if (m.s >= 0n && m.score >= 0n) {
              if (arrayGetOr(score, m.s, -1n) === m.score && !arrayGetOr(on, m.s, true)) {
                {
                  const $x1 = on;
                  const $x2 = m.s;
                  const $x3 = true;
                  if ($x2 >= 0n && Number($x2) < $x1.length) {
                    $x1[Number($x2)] = $x3;
                  } else {
}
                }
                {
                  const $x1 = todo;
                  const $x2 = m.s;
                  $x1.push($x2);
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
          const k = 4n * (q * w + c);
          line = Cons(MkFour(arrayGetOr(on, k, false), arrayGetOr(on, k + 1n, false), arrayGetOr(on, k + 2n, false), arrayGetOr(on, k + 3n, false)), line);
        }
      }
      out = Cons(line, out);
    }
  }
  return out;
}

function judge(text, maze, h, best, s, ms) {
  return whenTrue(gridAll(fitsFour(tileOk(thousand, Some(best))), Nil, labelGrid(maze.read.items, h)), (ok) => whenTrue(part1$m$endsWith(labelGrid(maze.read.items, h), best, s), (w) => whenTrue(gridAll(fitsFour(marksOk(thousand, best)), Nil, labelGrid(labelGrid(maze.read.items, h), ms)), (fit) => Certain(Tiles(maze, countPasses(seat, labelGrid(labelGrid(maze.read.items, h), ms)))), Unsure("refused: the marks don't fit the table of scores")), Unsure("refused: the end tile doesn't have the score")), Unsure("refused: the table of scores doesn't fit the maze"));
}

function judgeNone(text, maze, h) {
  return whenTrue(gridAll(fitsFour(tileOk(thousand, None)), Nil, labelGrid(maze.read.items, h)), (ok) => Certain(NoPath(maze)), Unsure("refused: the table of scores doesn't fit the maze"));
}

function judged(text, maze, found) {
  const h = found.h;
  const s = found.end;
  const $s = found.best;
  switch ($s.tag) {
    case "None": { return judgeNone(text, maze, h); }
    default: { let b = $s.value; return judge(text, maze, h, b, s, marksBack(h, b, s)); }
  }
}

function reportSeats(text) {
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a maze of #, ., S and E"; }
    default: { const $s$1 = mazeOf(text, $s.value); switch ($s$1.tag) {
  case "None": { return "refused: not one S and one E"; }
  default: { let maze = $s$1.value; const $s$2 = judged(text, maze, search(maze.read.items)); switch ($s$2.tag) {
  case "Unsure": { return $s$2.why; }
  default: return told($s$2.answer);
} }
} }
  }
}

const corner = Cons(Cons(Floor, Cons(StartTile, Nil)), Cons(Cons(EndTile, Cons(Floor, Nil)), Nil));

const cornerTable = ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons(MkFour($cse0, Some(B1(B0(B1($cse2)))), $cse0, Some(B1(B1($cse2)))), Cons(MkFour(Some(B1($cse2)), Some(BZ), Some(B1($cse2)), Some(B0(B1($cse2)))), Nil)), Cons(Cons(MkFour(Some(B1($cse1)), Some(B0(B1(B1($cse2)))), Some(B1($cse1)), Some(B0(B0(B1($cse3))))), Cons(MkFour($cse0, Some(B1(B1($cse2))), Some(B0(B1($cse3))), Some(B1(B1($cse2)))), Nil)), Nil))))(Some(B0($cse1)))))(B0(B0($cse2)))))(B0($cse3))))(B1(BZ));

const cornerMarks = Cons(Cons(noMarks, Cons(MkFour(false, true, true, false), Nil)), Cons(Cons(MkFour(false, false, false, true), Cons(MkFour(false, false, true, true), Nil)), Nil));

const part2$m$ring = ((($cse0) => Cons($cse0, Cons(Cons(EndTile, Cons(Wall, Cons(StartTile, Nil))), Cons(Cons(Floor, $cse0), Nil)))))(Cons(Floor, Cons(Floor, Cons(Floor, Nil))));

const ringTable = ((($cse5) => ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons($cse0, Cons(MkFour(Some(B1(B0($cse3))), Some(B0(B1(B1($cse4)))), Some(B1(B0($cse3))), Some(B0(B0(B1($cse5))))), Cons(MkFour(Some(B0(B1($cse5))), Some(B1(B1($cse4))), Some(B0(B0($cse3))), Some(B1(B1($cse4)))), Nil))), Cons(Cons(MkFour(Some(B1($cse2)), Some(B0(B0(B0(B1($cse5))))), Some(B1($cse2)), Some(B0(B0(B0(B1($cse5)))))), Cons(noScores, Cons(MkFour(Some(B1($cse4)), Some(BZ), Some(B1($cse4)), Some(B0(B1($cse4)))), Nil))), Cons(Cons($cse0, Cons(MkFour(Some(B1(B0($cse3))), Some(B0(B1(B1($cse4)))), Some(B1(B0($cse3))), Some(B0(B0(B1($cse5))))), Cons(MkFour(Some(B0(B0($cse3))), Some(B1(B1($cse4))), Some(B0(B1($cse5))), Some(B1(B1($cse4)))), Cons(MkFour(Some(B1(B0($cse3))), Some(B0(B0(B1($cse5)))), Some(B1(B0($cse3))), Some(B0(B1(B1($cse4))))), Nil)))), Nil)))))(MkFour($cse1, Some(B1(B1(B1($cse4)))), $cse1, Some(B1(B0(B1($cse5))))))))(Some(B0($cse2)))))(B1($cse3))))(B0($cse4))))(B0($cse5))))(B1(BZ));

const ringMarks = ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons($cse0, Cons($cse1, Cons($cse2, Nil))), Cons(Cons(MkFour(true, false, true, false), Cons(noMarks, Cons(MkFour(true, true, true, false), Nil))), Cons(Cons($cse2, Cons($cse1, Cons($cse0, Cons(noMarks, Nil)))), Nil)))))(MkFour(false, false, true, true))))(MkFour(false, false, false, true))))(MkFour(true, false, false, true));

const everyMark = MkFour(true, true, true, true);

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day16/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $v = reportSeats(exactLines(txt));
    console.log(typeof $v === "bigint" ? $v.toString() : $v);
  }
}
part2$m$main();
