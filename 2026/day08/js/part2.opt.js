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
const $v$IO$0 = { tag: "IO" };
const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const MkSpot = (c) => ({ tag: "MkSpot", c });

const MkHop = (j, k) => ({ tag: "MkHop", j, k });

const MkParams = (seed, start, len) => ({ tag: "MkParams", seed, start, len });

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

const MkBHop = (j, k, t) => ({ tag: "MkBHop", j, k, t });

const Ends = { tag: "Ends" };
const Then = (spot, rest) => ({ tag: "Then", spot, rest });

const MkPassword = (p, e, word) => ({ tag: "MkPassword", p, e, word });

const MkChain = (at, hops) => ({ tag: "MkChain", at, hops });

const MkBefore = { tag: "MkBefore" };

const MkFrom = (p, word) => ({ tag: "MkFrom", p, word });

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

function stringCodeAt(s, i) {
  return i >= 0n && Number(i) < s.length ? Some(BigInt(s.charCodeAt(Number(i)))) : None;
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

function dbl(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S(dbl($s.pred)));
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

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function isqrtF(n, fuel) {
  return n < 2n ? n : newtonF(n, n, ((n + 1n)) / 2n, fuel);
}

function newtonF($p0, $p1, $p2, $p3) {
  while (true) {
    let n = $p0;
    let x = $p1;
    let y = $p2;
    let f = $p3;
    let $v = f;
    switch ($v.tag) {
      case "Z": { return x; }
      default: { let g = $v.pred; if (y >= x) {
  return x;
} else {
  $p0 = n;
  $p1 = y;
  $p2 = ((y + (y === 0n ? 0n : n / y))) / 2n;
  $p3 = g;
  continue;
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

const exampleSeed = Cons("a", Cons("b", Cons("c", Cons("d", Cons("e", Nil)))));

function hop(j, k) {
  return MkHop(intToNat(j), intToNat(k));
}

const exampleChains = Cons(Cons(hop(4n, 6n), Cons(hop(0n, 3n), Nil)), Cons(Cons(hop(5n, 5n), Cons(hop(4n, 0n), Cons(hop(2n, 0n), Nil))), Cons(Cons(hop(6n, 4n), Cons(hop(3n, 1n), Cons(hop(0n, 1n), Nil))), Cons(Cons(hop(7n, 3n), Cons(hop(2n, 2n), Cons(hop(1n, 0n), Nil))), Cons(Cons(hop(8n, 2n), Cons(hop(1n, 3n), Cons(hop(0n, 0n), Nil))), Cons(Cons(hop(9n, 1n), Cons(hop(0n, 4n), Nil)), Cons(Cons(hop(10n, 0n), Cons(hop(5n, 0n), Cons(hop(0n, 2n), Nil))), Cons(Cons(hop(0n, 9n), Cons(hop(1n, 1n), Nil)), Nil))))))));

function letters($p0) {
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let c = $v.head; let rest = $v.tail; if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let k = $sw.value; return k >= 97n && k <= 122n || k >= 65n && k <= 90n; }
  }
}))(stringCodeAt(c, 0n))) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function field(line, label) {
  const $s = stringSplit(trimEnd(trimStart(line)), ": ");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let l = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let v = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Cons": { return None; }
  default: return String$whas$wEq.eq(l, label) ? Some(trimEnd(trimStart(v))) : None;
} }
} }
  }
}

function paramsOf(lines) {
  const $s = nonBlank(lines, Nil);
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let a = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let b = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return None; }
  default: { let c = $s$2.head; const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Cons": { return None; }
  default: return paramsFrom(field(a, "Seed"), field(b, "Password start"), field(c, "Password length"));
} }
} }
} }
  }
}

function paramsFrom(seed, start, len) {
  const $s = seed;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let s = $s.value; const $s$1 = start; switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = len; switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned($s$1.value); switch ($s$3.tag) {
  case "None": { return None; }
  default: { let a = $s$3.value; const $s$4 = $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned($s$2.value); switch ($s$4.tag) {
  case "None": { return None; }
  default: return a >= 1n && !((BigInt(s.length) === 0n)) && letters(stringSplit(s, "")) ? Some(MkParams(stringSplit(s, ""), a, $s$4.value)) : None;
} }
} }
} }
} }
  }
}

function nonBlank($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return reverseOnto(acc, Nil); }
      default: { let s = $v.head; let rest = $v.tail; if (BigInt(trimEnd(trimStart(s)).length) === 0n) {
  $p0 = rest;
  $p1 = acc;
  continue;
} else {
  $p0 = rest;
  $p1 = Cons(s, acc);
  continue;
} }
    }
  }
}

function toNat(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return Z; }
    case "B0": { return dbl(toNat($s.h)); }
    default: return S(dbl(toNat($s.h)));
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

function lenBin(xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return BZ; }
    default: return inc(lenBin($s.tail));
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

function twoPlus(seed) {
  const $s = seed;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return false; }
  default: return true;
} }
  }
}

function bfits(seed, p, j, k, t) {
  const a = twoPlus(seed);
  const b = (((a) => (((b) => a ? b : false))(binEq(p, add(add(t, lenBin(seed)), k)))))(binEq(B0(t), mul(add(j, k), inc(add(j, k)))));
  return a ? b : false;
}

function binToInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return 0n; }
    case "B0": { return 2n * binToInt($s.h); }
    default: return 2n * binToInt($s.h) + 1n;
  }
}

function bfollow($p0, $p1, $p2) {
  while (true) {
    let seed = $p0;
    let p = $p1;
    let hops = $p2;
    let $v = hops;
    switch ($v.tag) {
      case "Nil": { if (binToInt(p) < lengthAcc(seed, 0n)) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(seed, toNat(p));
} else {
  return None;
} }
      default: { let h = $v.head; let rest = $v.tail; let $v1 = h; {
  let j = $v1.j;
  let k = $v1.k;
  let t = $v1.t;
  if (bfits(seed, p, j, k, t)) {
    $p0 = seed;
    $p1 = add(add(j, k), j);
    $p2 = rest;
    continue;
  } else {
    return None;
  }
} }
    }
  }
}

function spotB(seed, p, hops) {
  return settleB(seed, p, hops, bfollow(seed, p, hops));
}

function settleB(seed, p, hops, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkSpot($s.value));
  }
}

function before(p, b) {
  return beforeBy(p, b, binEq(inc(p), b));
}

function beforeBy(p, b, s) {
  if (s) {
    return Some(MkBefore);
  } else {
    return None;
  }
}

function spellB($p0, $p1, $p2, $p3) {
  while (true) {
    let seed = $p0;
    let b = $p1;
    let acc = $p2;
    let chains = $p3;
    let $v = chains;
    switch ($v.tag) {
      case "Nil": { return Some(MkFrom(b, acc)); }
      default: { let ch = $v.head; let more = $v.tail; let $v1 = before(ch.at, b); switch ($v1.tag) {
  case "None": { return None; }
  default: { let $v2 = spotB(seed, ch.at, ch.hops); switch ($v2.tag) {
  case "None": { return None; }
  default: { let sp = $v2.value; $p0 = seed; $p1 = ch.at; $p2 = Then(sp, acc); $p3 = more; continue; }
} }
} }
    }
  }
}

function part2$m$natBinOnto($p0, $p1) {
  while (true) {
    let n = $p0;
    let b = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return b; }
      default: { let q = $v.pred; $p0 = q; $p1 = inc(b); continue; }
    }
  }
}

function wordTest(sd, od, n, p, e) {
  const a = binEq(inc(p), add(binFrom(BZ, sd), binFrom(BZ, od)));
  const b = binEq(e, part2$m$natBinOnto(n, p));
  return a ? b : false;
}

function passwordOf(seed, sd, od, n, e, chains) {
  const $s = spellB(seed, e, Ends, chains);
  switch ($s.tag) {
    case "None": { return None; }
    default: { let w = $s.value; const p = w.p; return finish(seed, sd, od, n, p, e, w.word, wordTest(sd, od, n, p, e)); }
  }
}

function finish(seed, sd, od, n, p, e, word, s) {
  if (s) {
    return Some(MkPassword(p, e, word));
  } else {
    return None;
  }
}

function lettersText($p0, $p1) {
  while (true) {
    let w = $p0;
    let acc = $p1;
    let $v = w;
    switch ($v.tag) {
      case "Ends": { return acc; }
      default: { let sp = $v.spot; let rest = $v.rest; $p0 = rest; $p1 = acc + sp.c; continue; }
    }
  }
}

function passwordText(pw) {
  const $s = pw;
  switch ($s.tag) {
    case "None": { return "refused: a position of the password has no certified letter"; }
    default: return lettersText($s.value.word, "");
  }
}

const fuel = intToNat(256n);

function chainB(l0, p, acc, f) {
  const $s = f;
  switch ($s.tag) {
    case "Z": { return reverseOnto(acc, Nil); }
    default: return p < l0 ? reverseOnto(acc, Nil) : hopFrom(l0, p, ((isqrtF(8n * (p - l0) + 1n, fuel) - 1n)) / 2n, acc, $s.pred);
  }
}

function hopFrom(l0, p, m, acc, g) {
  return hopTo(l0, p, m, p - l0 - m * (m + 1n) / 2n, m * (m + 1n) / 2n, acc, g);
}

function hopTo(l0, p, m, k, t, acc, g) {
  return m + (m - k) >= p ? reverseOnto(Cons(MkBHop(binOfFuel(m - k, fuel), binOfFuel(k, fuel), binOfFuel(t, fuel)), acc), Nil) : chainB(l0, m + (m - k), Cons(MkBHop(binOfFuel(m - k, fuel), binOfFuel(k, fuel), binOfFuel(t, fuel)), acc), g);
}

function chainsB($p0, $p1, $p2, $p3) {
  while (true) {
    let l0 = $p0;
    let p = $p1;
    let r = $p2;
    let acc = $p3;
    let $v = r;
    switch ($v.tag) {
      case "Z": { return acc; }
      default: { let q = $v.pred; $p0 = l0; $p1 = p + 1n; $p2 = q; $p3 = Cons(MkChain(binOfFuel(p, fuel), chainB(l0, p, Nil, fuel)), acc); continue; }
    }
  }
}

function part2$m$answerFor(ps, od) {
  const $s = numeralOf(showInt(ps.start));
  switch ($s.tag) {
    case "None": { return "refused: the start is not a numeral"; }
    default: return part2$m$answerIn(ps.seed, $s.value, od, intToNat(ps.len));
  }
}

function part2$m$answerIn(seed, sd, od, n) {
  return answerAt(seed, sd, od, n, digitsInt(sd, 0n) + digitsInt(od, 0n) - 1n);
}

function answerAt(seed, sd, od, n, s0) {
  return passwordText(passwordOf(seed, sd, od, n, binOfFuel(s0 + natToIntAcc(n, 0n), fuel), chainsB(lengthAcc(seed, 0n), s0, n, Nil)));
}

const sixty = Cons(D6, Cons(D0, Nil));

function part2$m$solve(txt, offset) {
  const $s = numeralOf(offset);
  switch ($s.tag) {
    case "None": { return "refused: the offset is not a number"; }
    default: { const $s$1 = paramsOf(stringSplit(txt, "\n")); switch ($s$1.tag) {
  case "None": { return "refused: the input is not a seed, a start and a length"; }
  default: return part2$m$answerFor($s$1.value, $s.value);
} }
  }
}

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day08/input";
  }
}))(argv);
  const offset = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "100000000000000";
  }
} }
    default: return "100000000000000";
  }
}))(argv);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $v = part2$m$solve(txt, offset);
    console.log(typeof $v === "bigint" ? $v.toString() : $v);
  }
}
part2$m$main();
