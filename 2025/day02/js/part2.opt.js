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

const MkBumped = (carry, ds) => ({ tag: "MkBumped", carry, ds });

const MkRead = (items) => ({ tag: "MkRead", items });

const MkId = (first, more) => ({ tag: "MkId", first, more });

const MkRange = (from, to) => ({ tag: "MkRange", from, to });

const MkRangeSum = (n) => ({ tag: "MkRangeSum", n });

const MkSum = (n) => ({ tag: "MkSum", n });

const MkSpan = (lo, hi) => ({ tag: "MkSpan", lo, hi });

const MkAnswer = (doc, n) => ({ tag: "MkAnswer", doc, n });

const MkNextId = (id) => ({ tag: "MkNextId", id });

const Beyond = (value) => ({ tag: "Beyond", value });
const Track = (part, value, rest) => ({ tag: "Track", part, value, rest });

const MkFound = (value) => ({ tag: "MkFound", value });

const part2$m$MkSearch = (at, sum, tracks) => ({ tag: "part2.MkSearch", at, sum, tracks });

const Finished = (total) => ({ tag: "Finished", total });
const Further = (st) => ({ tag: "Further", st });
const Stuck = { tag: "Stuck" };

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

function replicate($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let x = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Cons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = x; continue; }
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

function concat($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xss = $p0;
    let $v = xss;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $ap = h; while (true) {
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
} $p0 = t; continue; }
    }
  }
}

function foldl($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let z = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return z; }
      default: { let h = $v.head; let t = $v.tail; $p0 = f; $p1 = f(z, h); $p2 = t; continue; }
    }
  }
}

function sum(xs) {
  return foldl((a, b) => a + b, 0n, xs);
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

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let h = $v1.head; let t = $v1.tail; let $n = Cons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = t; continue; }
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

function nextDigit(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return D1; }
    case "D1": { return D2; }
    case "D2": { return D3; }
    case "D3": { return D4; }
    case "D4": { return D5; }
    case "D5": { return D6; }
    case "D6": { return D7; }
    case "D7": { return D8; }
    case "D8": { return D9; }
    default: return D0;
  }
}

function prevDigit(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return D9; }
    case "D1": { return D0; }
    case "D2": { return D1; }
    case "D3": { return D2; }
    case "D4": { return D3; }
    case "D5": { return D4; }
    case "D6": { return D5; }
    case "D7": { return D6; }
    case "D8": { return D7; }
    default: return D8;
  }
}

function digitsInt($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = 10n * acc + digitInt(d); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return false; }
    case "D1":
    case "D2":
    case "D3":
    case "D4":
    case "D5":
    case "D6":
    case "D7":
    case "D8":
    default: return true;
  }
}

function bump(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return MkBumped(true, Nil); }
    default: return bumpAt($s.head, bump($s.tail));
  }
}

function bumpAt(d, b) {
  return bumpBy(d, b.carry, b.ds);
}

function bumpBy(d, carry, r) {
  return MkBumped(carry ? isNine(d) : false, Cons(carry ? nextDigit(d) : d, r));
}

function isNine(d) {
  const $s = d;
  switch ($s.tag) {
    case "D9": { return true; }
    case "D0":
    case "D1":
    case "D2":
    case "D3":
    case "D4":
    case "D5":
    case "D6":
    case "D7":
    default: return false;
  }
}

function carried(b) {
  const r = b.ds;
  return b.carry ? Cons(D1, r) : r;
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

function digits(x) {
  return Cons(x.first, x.more);
}

function borrow($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let low = $p0;
    let $v = low;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let d = $v.head; let rest = $v.tail; if ($n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero(d)) {
  let $b = Cons(prevDigit(d), rest);
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $n = Cons(D9, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = rest;
  continue;
} }
    }
  }
}

function sumBack($p0, $p1, $p2, $p3) {
  while (true) {
    let solve = $p0;
    let back = $p1;
    let done = $p2;
    let so = $p3;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return Some(so); }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = solve(r); switch ($v1.tag) {
  case "None": { return None; }
  default: { let one = $v1.value; $p0 = solve; $p1 = rest; $p2 = Cons(r, done); $p3 = MkSum(one.n + so.n); continue; }
} }
    }
  }
}

function sumAll(solve, rs) {
  const $s = sumBack(solve, reverseOnto(rs, Nil), Nil, MkSum(0n));
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkSum($s.value.n));
  }
}

function spanOf(r) {
  return MkSpan(binFrom(BZ, digits(r.from)), binFrom(BZ, digits(r.to)));
}

function spans($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rs = $p0;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let r = $v.head; let rest = $v.tail; let $n = Cons(spanOf(r), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function clear(a, b) {
  return binLeBy(a.hi, b.lo, true) ? true : binLeBy(b.hi, a.lo, true);
}

function clearAll($p0, $p1) {
  while (true) {
    let a = $p0;
    let bs = $p1;
    let $v = bs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let b = $v.head; let rest = $v.tail; if (clear(a, b)) {
  $p0 = a;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function allClear($p0) {
  while (true) {
    let bs = $p0;
    let $v = bs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let b = $v.head; let rest = $v.tail; if (clearAll(b, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function render(r) {
  return digitsText(digits(r.from)) + ("-" + digitsText(digits(r.to)));
}

function pieces(txt) {
  return stringSplit(joinWith("", textLines(txt)), ",");
}

const one = MkId(D1, Nil);

function idOf(s) {
  const $s = numeralOf(s);
  switch ($s.tag) {
    case "None": { return one; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return one; }
  default: { let d = $s$1.head; return whenTrue($n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero(d), (lead) => MkId(d, $s$1.tail), one); }
} }
  }
}

function guess(piece) {
  return MkRange(idOf(word(stringSplit(piece, "-"), 0n)), idOf(word(stringSplit(piece, "-"), 1n)));
}

function answerOf(solve, text, doc) {
  const $s = sumAll(solve, doc.items);
  switch ($s.tag) {
    case "None": { return None; }
    default: return whenTrue(allClear(spans(doc.items)), (t) => Some(MkAnswer(doc, $s.value.n)), None);
  }
}

function backwards($p0) {
  while (true) {
    let rs = $p0;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let a = $v.head; let rest = $v.tail; if (binLeBy(a.hi, a.lo, true)) {
  return true;
} else {
  $p0 = rest;
  continue;
} }
    }
  }
}

function why(rs) {
  return backwards(rs) ? "refused: a range ends before it starts" : allClear(rs) ? "refused: no proof for a range" : "refused: two ranges overlap";
}

function report(solve, text) {
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a list of ranges"; }
    default: { let doc = $s.value; const $s$1 = answerOf(solve, text, doc); switch ($s$1.tag) {
  case "None": { return why(spans(doc.items)); }
  default: return showInt($s$1.value.n);
} }
  }
}

function id2(a, b) {
  return MkId(a, Cons(b, Nil));
}

function id3(a, b, c) {
  return MkId(a, Cons(b, Cons(c, Nil)));
}

const range11 = MkRange(id2(D1, D1), id2(D2, D2));

const range95 = MkRange(id2(D9, D5), id3(D1, D1, D5));

const twoPieces = Cons("11-22", Cons("95-115", Nil));

const twoRanges = MkRead(Cons(range11, Cons(range95, Nil)));

function nextId(x) {
  return nextOf(x, carried(bump(digits(x))));
}

function nextOf(x, q) {
  return MkNextId(MkId(q.head, q.tail));
}

function noneBefore($p0, $p1) {
  while (true) {
    let m = $p0;
    let ts = $p1;
    let $v = ts;
    switch ($v.tag) {
      case "Beyond": { return binLeBy(m, $v.value, false); }
      default: { let v = $v.value; let rest = $v.rest; if (binLeBy(m, v, false)) {
  $p0 = m;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function lesser(a, b) {
  return binLeBy(a.value, b.value, false) ? a : b;
}

function smallest(ts) {
  const $s = ts;
  switch ($s.tag) {
    case "Beyond": { return MkFound($s.value); }
    default: return lesser(MkFound($s.value), smallest($s.rest));
  }
}

function advance(g, k, ts) {
  const $s = ts;
  switch ($s.tag) {
    case "Beyond": { return Beyond($s.value); }
    default: return moveOn(g, k, $s.part, $s.value, advance(g, S(k), $s.rest));
  }
}

function moveOn(g, k, part, v, rest) {
  return whenTrue(binLeBy(v, g, false), (t) => trackFrom(k, nextId(part).id, rest), Track(part, v, rest));
}

function trackFrom(k, part, rest) {
  return Track(part, binFrom(BZ, concat(replicate(k, digits(part)))), rest);
}

function turn(r, hi, st, next) {
  const at = st.at;
  const sum = st.sum;
  const ts = st.tracks;
  const g = next.value;
  return binLeBy(g, hi, false) ? part2$m$addNext(r, hi, at, sum, ts, g) : part2$m$finish(r, hi, at, sum, ts);
}

function part2$m$finish(r, hi, at, sum, ts) {
  return whenTrue(noneBefore(inc(hi), ts), (t) => Finished(MkRangeSum(sum)), Stuck);
}

function part2$m$inRange(at, g, hi, ts) {
  const a = binLeBy(g, hi, false);
  const b = (((a) => (((b) => a ? b : false))(noneBefore(g, ts))))(binLeBy(at, g, false));
  return a ? b : false;
}

function part2$m$addNext(r, hi, at, sum, ts, g) {
  return whenTrue(part2$m$inRange(at, g, hi, ts), (t) => part2$m$added(r, hi, at, sum, ts, g), Stuck);
}

function part2$m$added(r, hi, at, sum, ts, g) {
  return Further(part2$m$MkSearch(inc(g), sum + binInt(g), advance(g, S(S(Z)), ts)));
}

function part2$m$search($p0, $p1, $p2, $p3) {
  while (true) {
    let r = $p0;
    let hi = $p1;
    let fuel = $p2;
    let st = $p3;
    let $v = fuel;
    switch ($v.tag) {
      case "Z": { return None; }
      default: { let j = $v.pred; let $v1 = turn(r, hi, st, smallest(st.tracks)); switch ($v1.tag) {
  case "Finished": { return Some($v1.total); }
  case "Further": { let next = $v1.st; $p0 = r; $p1 = hi; $p2 = j; $p3 = next; continue; }
  default: return None;
} }
    }
  }
}

function lastPart(k, ds, n, equal) {
  return part2$m$lastOf(k, ds, n, equal, natToInt(k), natToInt(lengthNat(ds)));
}

function part2$m$lastOf(k, ds, n, equal, c, len) {
  return (c === 0n ? 0n : len % c) === 0n ? orLess(k, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(intToNat(c === 0n ? 0n : len / c), ds), n, equal) : replicate(intToNat(c === 0n ? 0n : len / c), D9);
}

function orLess(k, high, n, equal) {
  return binLeBy(binFrom(BZ, concat(replicate(k, high))), n, equal ? false : true) ? high : reverseOnto(borrow(reverseOnto(high, Nil)), Nil);
}

function tracksFrom(ds, lo, k, more) {
  const $s = more;
  switch ($s.tag) {
    case "Z": { return Some(Beyond(binFrom(BZ, concat(replicate(k, Cons(D1, Nil)))))); }
    default: { const $s$1 = tracksFrom(ds, lo, S(k), $s.pred); switch ($s$1.tag) {
  case "None": { return None; }
  default: return firstTrack(lo, k, lastPart(k, ds, lo, false), $s$1.value);
} }
  }
}

function firstTrack(lo, k, p, rest) {
  return firstBy(lo, k, p, carried(bump(p)), rest);
}

function firstBy(lo, k, p, q, rest) {
  const d = q.head;
  return whenTrue((((a) => (((b) => a ? b : false))(binLeBy(binFrom(BZ, concat(replicate(k, p))), lo, true))))($n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero(d)), (t) => Some(trackFrom(k, MkId(d, q.tail), rest)), None);
}

function enough($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let from = $p0;
    let lo = $p1;
    let to = $p2;
    let hi = $p3;
    let k = $p4;
    let more = $p5;
    let acc = $p6;
    let $v = more;
    switch ($v.tag) {
      case "Z": { return acc + 1n; }
      default: { let j = $v.pred; $p0 = from; $p1 = lo; $p2 = to; $p3 = hi; $p4 = S(k); $p5 = j; $p6 = acc + digitsInt(lastPart(k, to, hi, true), 0n) - digitsInt(lastPart(k, from, lo, false), 0n); continue; }
    }
  }
}

function part2$m$sumRange(r) {
  return part2$m$sumFrom(r, r.to.more, binFrom(BZ, digits(r.from)), binFrom(BZ, digits(r.to)));
}

function part2$m$sumFrom(r, many, lo, hi) {
  const $s = tracksFrom(digits(r.from), lo, S(S(Z)), lengthNat(many));
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = part2$m$begin(r, lo, hi, $s.value); switch ($s$1.tag) {
  case "None": { return None; }
  default: return part2$m$search(r, hi, intToNat(enough(digits(r.from), lo, digits(r.to), hi, S(S(Z)), lengthNat(many), 0n)), $s$1.value);
} }
  }
}

function part2$m$begin(r, lo, hi, ts) {
  return whenTrue(binLeBy(lo, hi, false), (t) => Some(part2$m$MkSearch(lo, 0n, ts)), None);
}

const eleven = binFrom(BZ, Cons(D1, Cons(D1, Nil)));

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day02/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(part2$m$sumRange, pieces(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
part2$m$main();
