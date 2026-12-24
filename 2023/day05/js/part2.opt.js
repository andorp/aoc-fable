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

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Passes = { tag: "Passes" };
const $n$d$n$d$d$n$d$n$d$dlib$dprop$m$Fails = { tag: ":.:..:.:..lib.prop.Fails" };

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

const NoBest = { tag: "NoBest" };
const BestSoFar = (a) => ({ tag: "BestSoFar", a });

const MkAllOf = (list) => ({ tag: "MkAllOf", list });

const LowestIs = (a) => ({ tag: "LowestIs", a });
const NothingHas = { tag: "NothingHas" };

const MkSpan = (lo, hi) => ({ tag: "MkSpan", lo, hi });

const MkSpans = (list) => ({ tag: "MkSpans", list });

const MkWindow = (lo, hi) => ({ tag: "MkWindow", lo, hi });

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const MkLine = (dest, source, len) => ({ tag: "MkLine", dest, source, len });

const Seed = { tag: "Seed" };
const Soil = { tag: "Soil" };
const Fertilizer = { tag: "Fertilizer" };
const Water = { tag: "Water" };
const Light = { tag: "Light" };
const Temperature = { tag: "Temperature" };
const Humidity = { tag: "Humidity" };
const Location = { tag: "Location" };

const End = { tag: "End" };
const Map1 = (to, lines, rest) => ({ tag: "Map1", to, lines, rest });

const MkAlmanac = (seeds, maps) => ({ tag: "MkAlmanac", seeds, maps });

const MkRange = (start, len) => ({ tag: "MkRange", start, len });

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return $n$d$n$d$d$n$d$n$d$dlib$dprop$m$Fails;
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

function binLeq(a, b) {
  return binLeBy(a, b, false);
}

function binInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return 0n; }
    case "B0": { return 2n * binInt($s.h); }
    default: return 2n * binInt($s.h) + 1n;
  }
}

function subBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let g = $p2;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      case "B0": { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { if (g) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = BZ;
  $p2 = true;
  continue;
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.h; if (g) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
  default: { let y = $v1.h; if (g) {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} }
} }
      default: { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { if (g) {
  let $b = B0(x);
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.h; if (g) {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
  default: { let y = $v1.h; if (g) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $n = B0(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.h = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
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

function better(x, best) {
  const $s = best;
  switch ($s.tag) {
    case "NoBest": { return BestSoFar(x); }
    default: { let a = $s.a; return smaller(x, a, binLeBy(a, x, false)); }
  }
}

function smaller(x, a, s) {
  if (s) {
    return BestSoFar(a);
  } else {
}
  return BestSoFar(x);
}

function lowestOn($p0, $p1) {
  while (true) {
    let rest = $p0;
    let best = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return atEnd(best); }
      default: { let x = $v.head; let more = $v.tail; $p0 = more; $p1 = better(x, best); continue; }
    }
  }
}

function atEnd(best) {
  const $s = best;
  switch ($s.tag) {
    case "NoBest": { return NothingHas; }
    default: return LowestIs($s.a);
  }
}

function between(lo, hi) {
  const $s = decideBool(binLeBy(lo, hi, true));
  switch ($s.tag) {
    case "Passes": { return MkSpans(Cons(MkSpan(lo, hi), Nil)); }
    default: return MkSpans(Nil);
  }
}

function joinSpans(a, b) {
  return MkSpans(reverseOnto(a.list, b.list));
}

function gatherLoop($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let rest = $p1;
    let acc = $p2;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return MkSpans(acc); }
      default: { let a = $v.head; let more = $v.tail; let $v1 = f(a); {
  let ys = $v1.list;
  $p0 = f;
  $p1 = more;
  $p2 = reverseOnto(ys, acc);
  continue;
} }
    }
  }
}

function imageSpans(f, all) {
  const all$1 = gatherLoop(f, all.list, Nil);
  return MkSpans(all$1.list);
}

function lesser(a, b) {
  return binLeBy(a, b, false) ? a : b;
}

function larger(a, b) {
  return binLeBy(a, b, false) ? b : a;
}

function cut(k, r) {
  const a = r.lo;
  const b = r.hi;
  const all = joinSpans(between(a, lesser(b, k.lo)), between(larger(a, k.hi), b));
  return MkSpans(all.list);
}

function cutAll(k, all) {
  const all$1 = gatherLoop((r) => cut(k, r), all.list, Nil);
  return MkSpans(all$1.list);
}

function outsideLoop($p0, $p1, $p2) {
  while (true) {
    let block = $p0;
    let rest = $p1;
    let all = $p2;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return MkSpans(all.list); }
      default: { let a = $v.head; let more = $v.tail; $p0 = block; $p1 = more; $p2 = cutAll(block(a), all); continue; }
    }
  }
}

function monus(a, b) {
  return binLeq(b, a) ? subBy(a, b, false) : BZ;
}

function slide(s, d, n, lo, hi) {
  return slideBy(d, n, monus(lo, s), monus(hi, s));
}

function slideBy(d, n, i, j) {
  const all = between(add(d, i), add(d, lesser(n, j)));
  return MkSpans(all.list);
}

function startOf(r) {
  return r.lo;
}

function lowestSpan(all) {
  return ofAll(lowestOn(MkAllOf(map(startOf, all.list)).list, NoBest));
}

function ofAll(w) {
  const $s = w;
  switch ($s.tag) {
    case "LowestIs": { return LowestIs($s.a); }
    default: return NothingHas;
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

const Category$whas$wFinite = { all: () => Cons(Seed, Cons(Soil, Cons(Fertilizer, Cons(Water, Cons(Light, Cons(Temperature, Cons(Humidity, Cons(Location, Nil)))))))) };

function mapLines($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let c = $p0;
    let ms = $p1;
    let $v = ms;
    switch ($v.tag) {
      case "End": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let to = $v.to; let ls = $v.lines; let rest = $v.rest; let $n = Cons(ls, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = to; $p1 = rest; continue; }
    }
  }
}

function name(c) {
  const $s = c;
  switch ($s.tag) {
    case "Seed": { return "seed"; }
    case "Soil": { return "soil"; }
    case "Fertilizer": { return "fertilizer"; }
    case "Water": { return "water"; }
    case "Light": { return "light"; }
    case "Temperature": { return "temperature"; }
    case "Humidity": { return "humidity"; }
    default: return "location";
  }
}

function seedsText($p0, $p1) {
  while (true) {
    let ns = $p0;
    let acc = $p1;
    let $v = ns;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let n = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc + " " + digitsText(numDigits(n)); continue; }
    }
  }
}

function lineText(l) {
  return digitsText(numDigits(l.dest)) + " " + digitsText(numDigits(l.source)) + " " + digitsText(numDigits(l.len));
}

function headerText(from, to) {
  return name(from) + "-to-" + name(to) + " map:";
}

function mapsText(from, ms) {
  const $s = ms;
  switch ($s.tag) {
    case "End": { return Nil; }
    default: { let to = $s.to; return Cons("", Cons(headerText(from, to), appendList(map(lineText, $s.lines), mapsText(to, $s.rest)))); }
  }
}

function almanacText(al) {
  return Cons(seedsText(al.seeds, "seeds:"), mapsText(Seed, al.maps));
}

function almanacGuess(lines) {
  return almanacOf(sections(lines, Nil));
}

function sections($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ls = $p0;
    let now = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { let $b = Cons(reverseOnto(now, Nil), Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  let $n = Cons(reverseOnto(now, Nil), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = rest;
  $p1 = Nil;
  continue;
} else {
  $p0 = rest;
  $p1 = Cons(l, now);
  continue;
} }
    }
  }
}

function almanacOf(ss) {
  const $s = ss;
  switch ($s.tag) {
    case "Nil": { return MkAlmanac(Nil, mapsGuess(Seed, Nil)); }
    default: return MkAlmanac(map(numGuess, (((xs) => ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(xs)))(stringSplit(word($s.head, 0n), " "))), mapsGuess(Seed, $s.tail));
  }
}

function mapsGuess(from, ss) {
  const $s = ss;
  switch ($s.tag) {
    case "Nil": { return ended(from); }
    default: { let s = $s.head; return mapGuess(from, target(word(s, 0n)), ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(s), $s.tail); }
  }
}

function mapGuess(from, to, ls, rest) {
  return Map1(to, map(lineGuess, ls), mapsGuess(to, rest));
}

function ended(from) {
  const $s = from;
  switch ($s.tag) {
    case "Location": { return End; }
    case "Seed":
    case "Soil":
    case "Fertilizer":
    case "Water":
    case "Light":
    case "Temperature":
    default: return Map1(Location, Nil, End);
  }
}

function target(header) {
  return categoryIn(word(stringSplit(word(stringSplit(header, " "), 0n), "-to-"), 1n), Category$whas$wFinite.all());
}

function categoryIn($p0, $p1) {
  while (true) {
    let w = $p0;
    let cs = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return Location; }
      default: { let c = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(name(c), w)) {
  return c;
} else {
  $p0 = w;
  $p1 = rest;
  continue;
} }
    }
  }
}

function lineGuess(l) {
  return lineOfWords(stringSplit(l, " "));
}

function lineOfWords(ws) {
  return MkLine(numGuess(word(ws, 0n)), numGuess(word(ws, 1n)), numGuess(word(ws, 2n)));
}

function refusal($p0, $p1, $p2) {
  while (true) {
    let at = $p0;
    let printed = $p1;
    let lines = $p2;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return "refused: the text ends before the maps reach a location"; }
      default: { let l = $v.head; let rest = $v.tail; let $v1 = printed; switch ($v1.tag) {
  case "Nil": { return misfit(at, l); }
  default: { let p = $v1.head; let more = $v1.tail; if (String$whas$wEq.eq(p, l)) {
  $p0 = at + 1n;
  $p1 = more;
  $p2 = rest;
  continue;
} else {
  return misfit(at, l);
} }
} }
    }
  }
}

function misfit(at, l) {
  return "refused: line " + showInt(at) + " doesn't fit here: \"" + l + "\"";
}

function answer(text, lines) {
  return printed(text, lines, readDoc(almanacText, almanacGuess, lines));
}

function printed(text, lines, r) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return refusal(1n, almanacText(almanacOf(sections(lines, Nil))), lines); }
    default: return text($s.value.doc);
  }
}

function two(d, e) {
  return numOfDigits(d, Cons(e, Nil));
}

const toSoil = Cons(MkLine(two(D5, D0), two(D9, D8), numOfDigits(D2, Nil)), Cons(MkLine(two(D5, D2), two(D5, D0), two(D4, D8)), Nil));

const toFertilizer = Cons(MkLine(numOfDigits(D0, Nil), two(D1, D5), two(D3, D7)), Cons(MkLine(two(D3, D7), two(D5, D2), numOfDigits(D2, Nil)), Cons(MkLine(two(D3, D9), numOfDigits(D0, Nil), two(D1, D5)), Nil)));

const toWater = Cons(MkLine(two(D4, D9), two(D5, D3), numOfDigits(D8, Nil)), Cons(MkLine(numOfDigits(D0, Nil), two(D1, D1), two(D4, D2)), Cons(MkLine(two(D4, D2), numOfDigits(D0, Nil), numOfDigits(D7, Nil)), Cons(MkLine(two(D5, D7), numOfDigits(D7, Nil), numOfDigits(D4, Nil)), Nil))));

const toLight = Cons(MkLine(two(D8, D8), two(D1, D8), numOfDigits(D7, Nil)), Cons(MkLine(two(D1, D8), two(D2, D5), two(D7, D0)), Nil));

const toTemperature = Cons(MkLine(two(D4, D5), two(D7, D7), two(D2, D3)), Cons(MkLine(two(D8, D1), two(D4, D5), two(D1, D9)), Cons(MkLine(two(D6, D8), two(D6, D4), two(D1, D3)), Nil)));

const toHumidity = Cons(MkLine(numOfDigits(D0, Nil), two(D6, D9), numOfDigits(D1, Nil)), Cons(MkLine(numOfDigits(D1, Nil), numOfDigits(D0, Nil), two(D6, D9)), Nil));

const toLocation = Cons(MkLine(two(D6, D0), two(D5, D6), two(D3, D7)), Cons(MkLine(two(D5, D6), two(D9, D3), numOfDigits(D4, Nil)), Nil));

const planting = MkAlmanac(Cons(two(D7, D9), Cons(two(D1, D4), Cons(two(D5, D5), Cons(two(D1, D3), Nil)))), Map1(Soil, toSoil, Map1(Fertilizer, toFertilizer, Map1(Water, toWater, Map1(Light, toLight, Map1(Temperature, toTemperature, Map1(Humidity, toHumidity, Map1(Location, toLocation, End))))))));

const three = MkAlmanac(Cons(numOfDigits(D7, Nil), Cons(numOfDigits(D6, Nil), Cons(numOfDigits(D5, Nil), Nil))), Map1(Location, Cons(MkLine(numOfDigits(D3, Nil), numOfDigits(D5, Nil), numOfDigits(D1, Nil)), Cons(MkLine(numOfDigits(D1, Nil), numOfDigits(D6, Nil), numOfDigits(D1, Nil)), Nil)), End));

const part1$m$overlap = Cons(MkLine(numOfDigits(D9, Nil), numOfDigits(D5, Nil), numOfDigits(D1, Nil)), Cons(MkLine(numOfDigits(D0, Nil), numOfDigits(D4, Nil), numOfDigits(D2, Nil)), Nil));

function runDay(text) {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2023/day05/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(answer(text, exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}

function seedSpan(r) {
  const s = r.start;
  const all = between(s.bin, add(s.bin, r.len.bin));
  return MkSpans(all.list);
}

function movedBy(l, r) {
  const all = slide(l.source.bin, l.dest.bin, l.len.bin, r.lo, r.hi);
  return MkSpans(all.list);
}

function sourceOf(l) {
  const s = l.source;
  return MkWindow(s.bin, add(s.bin, l.len.bin));
}

function oneSpanBy(ls, r) {
  const all = joinSpans(gatherLoop((l) => movedBy(l, r), ls, Nil), outsideLoop(sourceOf, ls, oneOf(r)));
  return MkSpans(all.list);
}

function oneOf(r) {
  return between(r.lo, r.hi);
}

function allBy(ms, all) {
  const $s = ms;
  switch ($s.tag) {
    case "Nil": { return MkSpans(all.list); }
    default: { let ls = $s.head; const all$1 = allBy($s.tail, imageSpans((r) => oneSpanBy(ls, r), all)); return MkSpans(all$1.list); }
  }
}

function part2$m$lowestLocation(rs, maps) {
  return lowestSpan(allBy(mapLines(Seed, maps), gatherLoop(seedSpan, rs, Nil)));
}

function pairs($p0, $p1) {
  while (true) {
    let ns = $p0;
    let acc = $p1;
    let $v = ns;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let s = $v.head; let more = $v.tail; let $v1 = more; switch ($v1.tag) {
  case "Nil": { return None; }
  default: { let n = $v1.head; let rest = $v1.tail; $p0 = rest; $p1 = Cons(MkRange(s, n), acc); continue; }
} }
    }
  }
}

function part2$m$report(al) {
  return ofPairs(al.maps, pairs(al.seeds, Nil));
}

function ofPairs(maps, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return "refused: the seed numbers don't come in pairs"; }
    default: return part2$m$shown(part2$m$lowestLocation($s.value, maps));
  }
}

function part2$m$shown(w) {
  const $s = w;
  switch ($s.tag) {
    case "LowestIs": { return showInt(binInt($s.a)); }
    default: return "no location: there is no seed";
  }
}

const twoRanges = Cons(MkRange(two(D7, D9), two(D1, D4)), Cons(MkRange(two(D5, D5), two(D1, D3)), Nil));

const part2$m$overlap = Cons(MkLine(numOfDigits(D9, Nil), numOfDigits(D5, Nil), numOfDigits(D1, Nil)), Cons(MkLine(numOfDigits(D0, Nil), numOfDigits(D4, Nil), numOfDigits(D2, Nil)), Nil));

const small = MkAlmanac(Cons(numOfDigits(D3, Nil), Cons(numOfDigits(D4, Nil), Nil)), Map1(Location, Cons(MkLine(numOfDigits(D1, Nil), numOfDigits(D5, Nil), numOfDigits(D9, Nil)), Nil), End));

function part2$m$main() {
  return runDay(part2$m$report);
}
part2$m$main();
