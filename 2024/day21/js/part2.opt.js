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
const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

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

const MkNum = (first, more, bin) => ({ tag: "MkNum", first, more, bin });

const MkRead = (items) => ({ tag: "MkRead", items });

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const Push = { tag: "Push" };
const Arrow = (d) => ({ tag: "Arrow", d });

const MkPad = (go, keys, same, code, dirs, dirCode) => ({ tag: "MkPad", go, keys, same, code, dirs, dirCode });

const MkFitted = (h) => ({ tag: "MkFitted", h });

const MkPrices = (c) => ({ tag: "MkPrices", c });

const MkSpelled = (presses) => ({ tag: "MkSpelled", presses });

const MkHints = (h, way) => ({ tag: "MkHints", h, way });

const Unseen = { tag: "Unseen" };
const Priced = (price, first) => ({ tag: "Priced", price, first });

const Dig = (d) => ({ tag: "Dig", d });
const Act = { tag: "Act" };

const MkSum = (total) => ({ tag: "MkSum", total });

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

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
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

function mul($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      case "B0": { let x = $v.h; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = b; continue; }
      default: { let $b = add(b, B0(mul($v.h, b))); if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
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

function digitBin(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return BZ; }
    case "D1": { return B1(BZ); }
    case "D2": { return B0(B1(BZ)); }
    case "D3": { return B1(B1(BZ)); }
    case "D4": { return B0(B0(B1(BZ))); }
    case "D5": { return B1(B0(B1(BZ))); }
    case "D6": { return B0(B1(B1(BZ))); }
    case "D7": { return B1(B1(B1(BZ))); }
    case "D8": { return B0(B0(B0(B1(BZ)))); }
    default: return B1(B0(B0(B1(BZ))));
  }
}

const tenBin = B0(B1(B0(B1(BZ))));

function binFrom($p0, $p1) {
  while (true) {
    let acc = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = add(mul(acc, tenBin), digitBin(d)); $p1 = rest; continue; }
    }
  }
}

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

function numeralOf(s) {
  const $s = stringSplit(s, "");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: return digitsOf(Cons($s.head, $s.tail), Nil);
  }
}

function digitsOf($p0, $p1) {
  while (true) {
    let cs = $p0;
    let acc = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { if (((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(acc)) {
  return None;
} else {
  return Some(reverseOnto(acc, Nil));
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = digitOf(c); switch ($v1.tag) {
  case "None": { return None; }
  default: { let d = $v1.value; $p0 = rest; $p1 = Cons(d, acc); continue; }
} }
    }
  }
}

function digitsText(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return showInt(digitInt($s.head)) + digitsText($s.tail);
  }
}

function numDigits(x) {
  return Cons(x.first, x.more);
}

function numOfDigits(d, more) {
  return MkNum(d, more, binFrom(BZ, Cons(d, more)));
}

function numGuess(s) {
  const $s = numeralOf(s);
  switch ($s.tag) {
    case "None": { return numOfDigits(D0, Cons(D0, Nil)); }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return numOfDigits(D0, Cons(D0, Nil)); }
  default: return numOfDigits($s$1.head, $s$1.tail);
} }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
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

function arraySortBy(c, a) {
  {
    const $s = arrayGet(a, 0n);
    if ($s.tag === "None") {
      return emptyIsSorted();
    } else {
      {
        return mergePasses(c, a, $s.value);
      }
    }
  }
}

function emptyIsSorted() {
}

function mergePasses(c, a, x0) {
  const n = BigInt(a.length);
  const buf = arrayFill(n, x0);
  let w = 1n;
  {
    let p = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        p = p + 1n;
      } else {
}
      $forfirst = false;
      if (!((p < n && w < n))) {
        break;
      } else {
}
      mergePass(c, a, buf, n, w, x0);
      {
        let k = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            k = k + 1n;
          } else {
}
          $forfirst = false;
          if (!((k < n))) {
            break;
          } else {
}
          {
            const $x1 = a;
            const $x2 = k;
            const $x3 = arrayGetOr(buf, k, x0);
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
        }
      }
      w = w + w;
    }
  }
}

function mergePass(c, a, buf, n, w, d) {
  let mid = 0n;
  let hi = 0n;
  let i = 0n;
  let j = 0n;
  {
    let k = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        k = k + 1n;
      } else {
}
      $forfirst = false;
      if (!((k < n))) {
        break;
      } else {
}
      if (k === hi) {
        mid = k + w < n ? k + w : n;
        hi = k + w + w < n ? k + w + w : n;
        i = k;
        j = mid;
      } else {
}
      if (i < mid && (j >= hi || c(arrayGetOr(a, i, d), arrayGetOr(a, j, d)) <= 0n)) {
        {
          const $x1 = buf;
          const $x2 = k;
          const $x3 = arrayGetOr(a, i, d);
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = i + 1n;
      } else {
        {
          const $x1 = buf;
          const $x2 = k;
          const $x3 = arrayGetOr(a, j, d);
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        j = j + 1n;
      }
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

function tabFind(same, t, c, q) {
  const $s = t;
  switch ($s.tag) {
    case "Leaf": { return None; }
    default: { let l = $s.left; let k = $s.code; return tabFindBy(same, c < k, k < c, l, $s.key, $s.value, $s.right, c, q); }
  }
}

function tabFindBy(same, lt, gt, l, key, v, r, c, q) {
  return lt ? tabFind(same, l, c, q) : gt ? tabFind(same, r, c, q) : same(key, q) ? Some(v) : None;
}

function byCode(a, b) {
  return a.code < b.code ? -1n : b.code < a.code ? 1n : 0n;
}

function buildRange(items, lo, hi) {
  if (hi <= lo) {
    return Leaf;
  } else {
}
  const mid = lo + ((hi - lo)) / 2n;
  const left = buildRange(items, lo, mid);
  const right = buildRange(items, mid + 1n, hi);
  const $s = arrayGet(items, mid);
  switch ($s.tag) {
    case "None": { return left; }
    default: { let it = $s.value; return Node(left, it.code, it.key, it.value, right); }
  }
}

function tabFromItems(items) {
  arraySortBy(byCode, items);
  return buildRange(items, 0n, BigInt(items.length));
}

function weighBin(c, last, w) {
  const $s = w;
  switch ($s.tag) {
    case "Nil": { return BZ; }
    default: { let b = $s.head; return add(c(last, b), weighBin(c, b, $s.tail)); }
  }
}

function one(a, b) {
  return B1(BZ);
}

function $n$d$n$d$d$n$d$n$d$dlib$drelay$m$onward(h) {
  return (x, y) => h(x, Push, y);
}

function led(go, x, ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return Some(x); }
    default: return ledFrom(go, go(x, $s.head), $s.tail);
  }
}

function ledFrom(go, to, more) {
  const $s = to;
  switch ($s.tag) {
    case "None": { return None; }
    default: return led(go, $s.value, more);
  }
}

function route($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ds = $p0;
    let rest = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { let $b = Cons(Push, rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let d = $v.head; let more = $v.tail; let $n = Cons(Arrow(d), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; $p1 = rest; continue; }
    }
  }
}

function arrows($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let dirs = $p0;
    let $v = dirs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let d = $v.head; let more = $v.tail; let $n = Cons(Arrow(d), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function pushOk(c, h, bs) {
  return (x) => allWith((b) => binLeBy(h(x, b, x), c(b, Push), false), bs);
}

function stepsOk(go, c, h, bs, dirs, keys) {
  return (x) => allWith((d) => stepOk(c, h, bs, keys, x, d, go(x, d)), dirs);
}

function stepOk(c, h, bs, keys, x, d, to) {
  const $s = to;
  switch ($s.tag) {
    case "None": { return true; }
    default: return allWith((y) => allWith((b) => binLeBy(h(x, b, y), add(c(b, Arrow(d)), h($s.value, Arrow(d), y)), false), bs), keys);
  }
}

function isKey(same, o, y) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return same($s.value, y);
  }
}

function wayOk(go, same, c, h, way, x, y) {
  const a = isKey(same, led(go, x, way(x, y)), y);
  const b = binEq(weighBin(c, Push, route(way(x, y), Nil)), h(x, Push, y));
  return a ? b : false;
}

function waysOk(go, same, c, h, way, keys) {
  return (x) => allWith((y) => wayOk(go, same, c, h, way, x, y), keys);
}

function fitted(pad, c, h, way) {
  const go = pad.go;
  const keys = pad.keys;
  const dirs = pad.dirs;
  const $s = decideBool(allWith(pushOk(c, h, Cons(Push, arrows(dirs))), keys));
  switch ($s.tag) {
    case "Fails": { return None; }
    default: { const $s$1 = decideBool(allWith(stepsOk(go, c, h, Cons(Push, arrows(dirs)), dirs, keys), keys)); switch ($s$1.tag) {
  case "Fails": { return None; }
  default: { const $s$2 = decideBool(allWith(waysOk(go, pad.same, c, h, way, keys), keys)); switch ($s$2.tag) {
  case "Fails": { return None; }
  default: return Some(MkFitted(h));
} }
} }
  }
}

function spell(p, f, start, word) {
  return MkSpelled(weighBin($n$d$n$d$d$n$d$n$d$dlib$drelay$m$onward(f.h), start, word));
}

function sameInt(a, b) {
  return a === b;
}

function buttonCode(dirCode, b) {
  const $s = b;
  switch ($s.tag) {
    case "Push": { return 0n; }
    default: return 1n + dirCode($s.d);
  }
}

function lengthInt($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let more = $v.tail; $p0 = more; $p1 = acc + 1n; continue; }
    }
  }
}

function isBetter(n, old) {
  const $s = old;
  switch ($s.tag) {
    case "Unseen": { return true; }
    default: return binLeBy(n, $s.price, true);
  }
}

function entry(n, m, x, b, y) {
  return (x * m + b) * n + y;
}

function improve(best, i, price, first) {
  if (isBetter(price, arrayGetOr(best, i, Unseen))) {
    {
      const $x1 = best;
      const $x2 = i;
      const $x3 = Priced(price, first);
      if ($x2 >= 0n && Number($x2) < $x1.length) {
        $x1[Number($x2)] = $x3;
        return true;
      } else {
}
      return false;
    }
  } else {
}
  return false;
}

function relax(pad, c, best, n, m, x, b, y) {
  const here = entry(n, m, pad.code(x), buttonCode(pad.dirCode, b), pad.code(y));
  let changed = pad.code(x) === pad.code(y) ? improve(best, here, c(b, Push), None) : false;
  {
    let $forcur = pad.dirs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const $s = pad.go(x, d);
          if ($s.tag === "None") {
} else {
            {
              const j = $s.value;
              {
                const $s = arrayGetOr(best, entry(n, m, pad.code(j), 1n + pad.dirCode(d), pad.code(y)), Unseen);
                if ($s.tag === "Unseen") {
} else {
                  {
                    const rest = $s.price;
                    if (improve(best, here, add(c(b, Arrow(d)), rest), Some(d))) {
                      changed = true;
                    } else {
}
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return changed;
}

function follow(pad, best, n, m, x0, y) {
  let way = Nil;
  let x = x0;
  let b = 0n;
  let fuel = n * m;
  while (true) {
    if (!((fuel > 0n))) {
      break;
    } else {
}
    fuel = fuel - 1n;
    {
      const $s = arrayGetOr(best, entry(n, m, pad.code(x), b, pad.code(y)), Unseen);
      if ($s.tag === "Unseen") {
        fuel = 0n;
      } else {
        {
          const first = $s.first;
          {
            const $s = first;
            if ($s.tag === "None") {
              fuel = 0n;
            } else {
              {
                const d = $s.value;
                way = Cons(d, way);
                b = 1n + pad.dirCode(d);
                {
                  const $s = pad.go(x, d);
                  if ($s.tag === "None") {
                    fuel = 0n;
                  } else {
                    {
                      const j = $s.value;
                      x = j;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return reverseOnto(way, Nil);
}

function search(pad, c) {
  const n = lengthInt(pad.keys, 0n);
  const m = 1n + lengthInt(pad.dirs, 0n);
  const best = arrayFill(n * m * n, Unseen);
  let going = true;
  while (true) {
    if (!going) {
      break;
    } else {
}
    going = false;
    {
      let $forcur = pad.keys;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const x = $forcur.head;
        $forcur = $forcur.tail;
        {
          {
            let $forcur = Cons(Push, arrows(pad.dirs));
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const b = $forcur.head;
              $forcur = $forcur.tail;
              {
                {
                  let $forcur = pad.keys;
                  while (true) {
                    if ($forcur.tag === "Nil") {
                      break;
                    } else {
}
                    const y = $forcur.head;
                    $forcur = $forcur.tail;
                    {
                      if (relax(pad, c, best, n, m, x, b, y)) {
                        going = true;
                      } else {
}
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  const prices = [];
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < n * m * n))) {
        break;
      } else {
}
      (((x) => ((($x1, $x2) => {
  $x1.push($x2);
}))(prices, x)))(MkTabItem(i, i, (((b) => ((($sw) => {
  switch ($sw.tag) {
    case "Unseen": { return BZ; }
    default: return $sw.price;
  }
}))(b)))(arrayGetOr(best, i, Unseen))));
    }
  }
  const routes = [];
  {
    let $forcur = pad.keys;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          let $forcur = pad.keys;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const y = $forcur.head;
            $forcur = $forcur.tail;
            {
              (((x) => ((($x1, $x2) => {
  $x1.push($x2);
}))(routes, x)))(MkTabItem(pad.code(x) * n + pad.code(y), pad.code(x) * n + pad.code(y), follow(pad, best, n, m, x, y)));
            }
          }
        }
      }
    }
  }
  const h = tabFromItems(prices);
  const w = tabFromItems(routes);
  return MkHints(priceIn(h, pad.code, pad.dirCode, n, m), wayIn(w, pad.code, n));
}

function priceIn(t, code, dirCode, n, m) {
  return (x, b, y) => priceAt(t, entry(n, m, code(x), buttonCode(dirCode, b), code(y)));
}

function priceAt(t, i) {
  const o = tabFind(sameInt, t, i, i);
  const $s = o;
  switch ($s.tag) {
    case "None": { return BZ; }
    default: return $s.value;
  }
}

function wayIn(t, code, n) {
  return (x, y) => wayAtCode(t, code(x) * n + code(y));
}

function wayAtCode(t, i) {
  const o = tabFind(sameInt, t, i, i);
  const $s = o;
  switch ($s.tag) {
    case "None": { return Nil; }
    default: return $s.value;
  }
}

function fit(pad, c) {
  const $tc = search(pad, c);
  return fitted(pad, c, $tc.h, $tc.way);
}

function pricesFor(pad, n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Some(MkPrices(one)); }
    default: { const $s$1 = pricesFor(pad, $s.pred); switch ($s$1.tag) {
  case "None": { return None; }
  default: return nextPrices(pad, $s$1.value);
} }
  }
}

function nextPrices(pad, p) {
  const $s = fit(pad, p.c);
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkPrices($n$d$n$d$d$n$d$n$d$dlib$drelay$m$onward($s.value.h)));
  }
}

const doorKeys = Cons(Cons(Some(Dig(D7)), Cons(Some(Dig(D8)), Cons(Some(Dig(D9)), Nil))), Cons(Cons(Some(Dig(D4)), Cons(Some(Dig(D5)), Cons(Some(Dig(D6)), Nil))), Cons(Cons(Some(Dig(D1)), Cons(Some(Dig(D2)), Cons(Some(Dig(D3)), Nil))), Cons(Cons(None, Cons(Some(Dig(D0)), Cons(Some(Act), Nil))), Nil))));

const arrowKeys = Cons(Cons(None, Cons(Some(Arrow(Up)), Cons(Some(Push), Nil))), Cons(Cons(Some(Arrow(Left)), Cons(Some(Arrow(Down)), Cons(Some(Arrow(Right)), Nil))), Nil));

function step(same, drawing, k, d) {
  return keyAt(drawing, d, whereFrom((o) => isThe(same, k, o), Z, drawing));
}

function isThe(same, k, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return same(k, $s.value);
  }
}

function keyAt(drawing, d, places) {
  const $s = places;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: return keyOn(drawing, nbP($s.head, d));
  }
}

function keyOn(drawing, p) {
  const $s = p;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const o = atPos(drawing, $s.value); const $s$1 = o; switch ($s$1.tag) {
  case "None": { return None; }
  default: return $s$1.value;
} }
  }
}

function sameKey(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Act": { const $s$1 = b; switch ($s$1.tag) {
  case "Act": { return true; }
  default: return false;
} }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "Act": { return false; }
  default: return digitEq($s.d, $s$1.d);
} }
  }
}

function sameButton(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Push": { const $s$1 = b; switch ($s$1.tag) {
  case "Push": { return true; }
  default: return false;
} }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "Push": { return false; }
  default: return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($s.d, $s$1.d);
} }
  }
}

function doorStep(k, d) {
  return step(sameKey, doorKeys, k, d);
}

function arrowStep(b, d) {
  return step(sameButton, arrowKeys, b, d);
}

const digitKeys = map((d) => Dig(d), Cons(D0, Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Cons(D6, Cons(D7, Cons(D8, Cons(D9, Nil)))))))))));

const allKeys = Cons(Act, digitKeys);

const allButtons = Cons(Push, Cons(Arrow(Up), Cons(Arrow(Right), Cons(Arrow(Down), Cons(Arrow(Left), Nil)))));

function keyCode(k) {
  const $s = k;
  switch ($s.tag) {
    case "Act": { return 0n; }
    default: return 1n + digitInt($s.d);
  }
}

function dirCode(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 2n; }
    default: return 3n;
  }
}

const doorPad = MkPad(doorStep, allKeys, sameKey, keyCode, dirList, dirCode);

const arrowPad = MkPad(arrowStep, allButtons, sameButton, (b) => buttonCode(dirCode, b), dirList, dirCode);

function part1$m$word(code) {
  return appendList(map((d) => Dig(d), numDigits(code)), Cons(Act, Nil));
}

function written(code) {
  return digitsText(numDigits(code)) + "A";
}

const twoRobots = S(S(Z));

function withCode(code, s, more) {
  return MkSum(add(mul(s.presses, code.bin), more.total));
}

function sumBack($p0, $p1, $p2, $p3) {
  while (true) {
    let p = $p0;
    let f = $p1;
    let back = $p2;
    let acc = $p3;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let code = $v.head; let more = $v.tail; $p0 = p; $p1 = f; $p2 = more; $p3 = withCode(code, spell(p, f, Act, part1$m$word(code)), acc); continue; }
    }
  }
}

function solve(robots, codes) {
  const $s = pricesFor(arrowPad, robots);
  switch ($s.tag) {
    case "None": { return None; }
    default: { let p = $s.value; const $s$1 = fit(doorPad, p.c); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkSum(sumBack(p, $s$1.value, reverseOnto(codes, Nil), MkSum(BZ)).total));
} }
  }
}

function buttonOf(c) {
  return String$whas$wEq.eq(c, "^") ? Arrow(Up) : String$whas$wEq.eq(c, ">") ? Arrow(Right) : String$whas$wEq.eq(c, "v") ? Arrow(Down) : String$whas$wEq.eq(c, "<") ? Arrow(Left) : Push;
}

const code029 = numOfDigits(D0, Cons(D2, Cons(D9, Nil)));

const mine029 = map(buttonOf, charsOf("<vA<AA>>^AvAA<^A>A<v<A>>^AvA^A<vA>^A<v<A>^A>AAvA^A<v<A>A>^AAAvA<^A>A"));

const cold029 = map(buttonOf, charsOf("v<<A>>^A<A>AvA<^AA>A<vAAA>^A"));

const door029 = map(buttonOf, charsOf("<A^A>^^AvvvA"));

function guess(line) {
  return numGuess(line.slice(Number(0n), Number(BigInt(line.length) - 1n)));
}

function report(robots, text) {
  const $s = readBack(written, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: a line is not a code (digits, then A)"; }
    default: { const $s$1 = solve(robots, $s.value.items); switch ($s$1.tag) {
  case "None": { return "refused: a table of prices failed its test"; }
  default: return showInt(binInt($s$1.value.total));
} }
  }
}

function robotsOf(robots, a) {
  const $s = a;
  switch ($s.tag) {
    case "None": { return Some(robots); }
    default: { const $s$1 = $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned($s.value); switch ($s$1.tag) {
  case "None": { return None; }
  default: { let n = $s$1.value; return n > 200n ? None : Some(intToNat(n)); }
} }
  }
}

function runDay(robots) {
  const given = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day21/input";
  }
}))(given);
  const second = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { let n = $sw.head; return Some(n); }
    default: return None;
  }
} }
    default: return None;
  }
}))(given);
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
  {
    const $s = robotsOf(robots, second);
    if ($s.tag === "None") {
      console.log(typeof "refused: the number of robots is not a number up to 200" === "bigint" ? "refused: the number of robots is not a number up to 200".toString() : "refused: the number of robots is not a number up to 200");
      return {};
    } else {
      {
        const n = $s.value;
        ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(n, exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
        return {};
      }
    }
  }
}

const manyRobots = intToNat(25n);

function part2$m$main() {
  return runDay(manyRobots);
}
part2$m$main();
