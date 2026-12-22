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

const MkNum = (first, more, bin) => ({ tag: "MkNum", first, more, bin });

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Works = { tag: "Works" };
const $n$d$n$d$d$n$d$n$d$dlib$dleastof$m$Fails = { tag: ":.:..:.:..lib.leastof.Fails" };
const Unsure = (why) => ({ tag: "Unsure", why });

const LeastIs = (a) => ({ tag: "LeastIs", a });
const NoneHas = { tag: "NoneHas" };
const Undecided = (why) => ({ tag: "Undecided", why });

const NoBest = { tag: "NoBest" };
const BestSoFar = (a) => ({ tag: "BestSoFar", a });

const T0 = { tag: "T0" };
const T1 = { tag: "T1" };
const T2 = { tag: "T2" };
const T3 = { tag: "T3" };
const T4 = { tag: "T4" };
const T5 = { tag: "T5" };
const T6 = { tag: "T6" };
const T7 = { tag: "T7" };

const MkState = (ip, a, b, c) => ({ tag: "MkState", ip, a, b, c });

const MkSetup = (a, b, c, prog) => ({ tag: "MkSetup", a, b, c, prog });

const MkAnswer = (outs) => ({ tag: "MkAnswer", outs });

const Over = { tag: "Over" };
const Moved = (o, jp, a2, b2, c2) => ({ tag: "Moved", o, jp, a2, b2, c2 });
const NoRule = (why) => ({ tag: "NoRule", why });

const Halted = (answer) => ({ tag: "Halted", answer });
const Refused = (why) => ({ tag: "Refused", why });

const I = (op, x) => ({ tag: "I", op, x });

const Yet = { tag: "Yet" };
const Already = { tag: "Already" };

const MkLevel = (xs) => ({ tag: "MkLevel", xs });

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

function $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$digitOf(c) {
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
      default: { let c = $v.head; let rest = $v.tail; let $v1 = $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$digitOf(c); switch ($v1.tag) {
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

function bxor($p0, $p1) {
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
  default: { let y = $v1.h; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.h = $n;
} $t = $n; $p0 = x; $p1 = y; continue; }
} }
    }
  }
}

function shr($p0, $p1) {
  while (true) {
    let k = $p0;
    let a = $p1;
    if (isZero(a)) {
      return BZ;
    } else {
      if (isZero(k)) {
        return a;
      } else {
        let $v = k;
        switch ($v.tag) {
          case "BZ": { return a; }
          case "B0": { let h = $v.h; $p0 = h; $p1 = shr(h, a); continue; }
          default: { let h = $v.h; return highBits(shr(h, shr(h, a))); }
        }
      }
    }
  }
}

function say(o, os) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return os; }
    default: return Cons($s.value, os);
  }
}

function leastWalk($p0, $p1, $p2) {
  while (true) {
    let test = $p0;
    let rest = $p1;
    let best = $p2;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return ending(best); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = test(x); switch ($v1.tag) {
  case "Works": { $p0 = test; $p1 = more; $p2 = better(x, best); continue; }
  case ":.:..:.:..lib.leastof.Fails": { $p0 = test; $p1 = more; $p2 = passed(best); continue; }
  default: return Undecided($v1.why);
} }
    }
  }
}

function ending(best) {
  const $s = best;
  switch ($s.tag) {
    case "NoBest": { return NoneHas; }
    default: return LeastIs($s.a);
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

function passed(best) {
  const $s = best;
  switch ($s.tag) {
    case "NoBest": { return NoBest; }
    default: return BestSoFar($s.a);
  }
}

function literal(x) {
  const $s = x;
  switch ($s.tag) {
    case "T0": { return Z; }
    case "T1": { return S(Z); }
    case "T2": { return S(S(Z)); }
    case "T3": { return S(S(S(Z))); }
    case "T4": { return S(S(S(S(Z)))); }
    case "T5": { return S(S(S(S(S(Z))))); }
    case "T6": { return S(S(S(S(S(S(Z)))))); }
    default: return S(S(S(S(S(S(S(Z)))))));
  }
}

const eight = S(S(S(S(S(S(S(S(Z))))))));

function digit3(x) {
  const $s = x;
  switch ($s.tag) {
    case "T0": { return "0"; }
    case "T1": { return "1"; }
    case "T2": { return "2"; }
    case "T3": { return "3"; }
    case "T4": { return "4"; }
    case "T5": { return "5"; }
    case "T6": { return "6"; }
    default: return "7";
  }
}

function joined(xs) {
  return joinWith(",", map(digit3, xs));
}

function literalBin(x) {
  const $s = x;
  switch ($s.tag) {
    case "T0": { return BZ; }
    case "T1": { return B1(BZ); }
    case "T2": { return B0(B1(BZ)); }
    case "T3": { return B1(B1(BZ)); }
    case "T4": { return B0(B0(B1(BZ))); }
    case "T5": { return B1(B0(B1(BZ))); }
    case "T6": { return B0(B1(B1(BZ))); }
    default: return B1(B1(B1(BZ)));
  }
}

function comboBin(x, a, b, c) {
  const $s = x;
  switch ($s.tag) {
    case "T0":
    case "T1":
    case "T2":
    case "T3": { return Some(literalBin(x)); }
    case "T4": { return Some(a); }
    case "T5": { return Some(b); }
    case "T6": { return Some(c); }
    default: return None;
  }
}

function ofBits(b0, b1, b2) {
  return b2 ? b1 ? b0 ? T7 : T6 : b0 ? T5 : T4 : b1 ? b0 ? T3 : T2 : b0 ? T1 : T0;
}

function lowThree(b) {
  const $cse0 = highBits(b);
  return ofBits(lowBit(b), lowBit($cse0), lowBit(highBits($cse0)));
}

function adv(ip, a, b, c, v) {
  const $s = v;
  switch ($s.tag) {
    case "None": { return NoRule("combo operand 7 is reserved"); }
    default: return Moved(None, S(S(ip)), shr($s.value, a), b, c);
  }
}

function bst(ip, a, b, c, v) {
  const $s = v;
  switch ($s.tag) {
    case "None": { return NoRule("combo operand 7 is reserved"); }
    default: return Moved(None, S(S(ip)), a, literalBin(lowThree($s.value)), c);
  }
}

function out(ip, a, b, c, v) {
  const $s = v;
  switch ($s.tag) {
    case "None": { return NoRule("combo operand 7 is reserved"); }
    default: return Moved(Some(lowThree($s.value)), S(S(ip)), a, b, c);
  }
}

function bdv(ip, a, b, c, v) {
  const $s = v;
  switch ($s.tag) {
    case "None": { return NoRule("combo operand 7 is reserved"); }
    default: return Moved(None, S(S(ip)), a, shr($s.value, a), c);
  }
}

function cdv(ip, a, b, c, v) {
  const $s = v;
  switch ($s.tag) {
    case "None": { return NoRule("combo operand 7 is reserved"); }
    default: return Moved(None, S(S(ip)), a, b, shr($s.value, a));
  }
}

function jnz(ip, a, b, c, x, z) {
  if (z) {
    return Moved(None, S(S(ip)), a, b, c);
  } else {
}
  return Moved(None, literal(x), a, b, c);
}

function act(ip, a, b, c, op, x) {
  const $s = op;
  switch ($s.tag) {
    case "T0": { return adv(ip, a, b, c, comboBin(x, a, b, c)); }
    case "T1": { return Moved(None, S(S(ip)), a, bxor(b, literalBin(x)), c); }
    case "T2": { return bst(ip, a, b, c, comboBin(x, a, b, c)); }
    case "T3": { return jnz(ip, a, b, c, x, isZero(a)); }
    case "T4": { return Moved(None, S(S(ip)), a, bxor(b, c), c); }
    case "T5": { return out(ip, a, b, c, comboBin(x, a, b, c)); }
    case "T6": { return bdv(ip, a, b, c, comboBin(x, a, b, c)); }
    default: return cdv(ip, a, b, c, comboBin(x, a, b, c));
  }
}

function execute(prog, ip, a, b, c) {
  return fetched(prog, ip, a, b, c, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(prog, ip));
}

function fetched(prog, ip, a, b, c, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Over; }
    default: return withOperand(ip, a, b, c, $s.value, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(prog, S(ip)));
  }
}

function withOperand(ip, a, b, c, op, p) {
  const $s = p;
  switch ($s.tag) {
    case "None": { return NoRule("an opcode at the end of the program has no operand"); }
    default: return act(ip, a, b, c, op, $s.value);
  }
}

function run($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let fuel = $p0;
    let prog = $p1;
    let ip = $p2;
    let a = $p3;
    let b = $p4;
    let c = $p5;
    let back = $p6;
    let $v = fuel;
    switch ($v.tag) {
      case "Z": { return Refused("still running"); }
      default: { let k = $v.pred; let $v1 = execute(prog, ip, a, b, c); switch ($v1.tag) {
  case "Over": { return Halted(MkAnswer(reverseOnto(back, Nil))); }
  case "Moved": { let o = $v1.o; let jp = $v1.jp; let a2 = $v1.a2; let b2 = $v1.b2; let c2 = $v1.c2; $p0 = k; $p1 = prog; $p2 = jp; $p3 = a2; $p4 = b2; $p5 = c2; $p6 = say(o, back); continue; }
  default: return Refused($v1.why);
} }
    }
  }
}

function part1$m$write(s) {
  return Cons("Register A: " + digitsText(numDigits(s.a)), Cons("Register B: " + digitsText(numDigits(s.b)), Cons("Register C: " + digitsText(numDigits(s.c)), Cons("", Cons("Program: " + joined(s.prog), Nil)))));
}

function threeOf(s) {
  return String$whas$wEq.eq(s, "1") ? T1 : String$whas$wEq.eq(s, "2") ? T2 : String$whas$wEq.eq(s, "3") ? T3 : String$whas$wEq.eq(s, "4") ? T4 : String$whas$wEq.eq(s, "5") ? T5 : String$whas$wEq.eq(s, "6") ? T6 : String$whas$wEq.eq(s, "7") ? T7 : T0;
}

function after(l) {
  return word(stringSplit(l, ": "), 1n);
}

function guess(ls) {
  return MkSetup(numGuess(after(word(ls, 0n))), numGuess(after(word(ls, 1n))), numGuess(after(word(ls, 2n))), programOf(after(word(ls, 4n))));
}

function programOf(s) {
  return String$whas$wEq.eq(s, "") ? Nil : map(threeOf, stringSplit(s, ","));
}

const allThree = Cons(T0, Cons(T1, Cons(T2, Cons(T3, Cons(T4, Cons(T5, Cons(T6, Cons(T7, Nil))))))));

const p26 = Cons(T2, Cons(T6, Nil));

const p17 = Cons(T1, Cons(T7, Nil));

const p40 = Cons(T4, Cons(T0, Nil));

const p05 = Cons(T0, Cons(T5, Nil));

const p6571 = Cons(T7, Cons(T5, Cons(T6, Cons(T1, Nil))));

const p335 = Cons(T3, Cons(T3, Cons(T0, Cons(T3, Cons(T5, Nil)))));

const zero = numOfDigits(D0, Nil);

const p015430 = Cons(T0, Cons(T1, Cons(T5, Cons(T4, Cons(T3, Cons(T0, Nil))))));

const six = S(S(S(S(S(S(Z))))));

function flat(body) {
  const $s = body;
  switch ($s.tag) {
    case "Nil": { return Cons(T3, Cons(T0, Nil)); }
    default: { let i = $s.head; return Cons(i.op, Cons(i.x, flat($s.tail))); }
  }
}

function isThree(x) {
  const $s = x;
  switch ($s.tag) {
    case "T3": { return true; }
    case "T0":
    case "T1":
    case "T2":
    case "T4":
    case "T5":
    case "T6":
    default: return false;
  }
}

function shaped($p0, $p1, $p2) {
  while (true) {
    let body = $p0;
    let cut = $p1;
    let said = $p2;
    let $v = body;
    switch ($v.tag) {
      case "Nil": { let $v1 = cut; switch ($v1.tag) {
  case "Yet": { return false; }
  default: { let $v2 = said; switch ($v2.tag) {
  case "Yet": { return false; }
  default: return true;
} }
} }
      default: { let i = $v.head; let rest = $v.tail; let $v1 = i; {
  let op = $v1.op;
  let x = $v1.x;
  let $v2 = op;
  switch ($v2.tag) {
    case "T0": { let $v3 = cut; switch ($v3.tag) {
  case "Yet": { if (isThree(x)) {
  $p0 = rest;
  $p1 = Already;
  $p2 = said;
  continue;
} else {
  return false;
} }
  default: return false;
} }
    case "T3": { return false; }
    case "T5": { let $v3 = said; switch ($v3.tag) {
  case "Yet": { $p0 = rest; $p1 = cut; $p2 = Already; continue; }
  default: return false;
} }
    case "T1":
    case "T2":
    case "T4":
    case "T6":
    default: { $p0 = rest; $p1 = cut; $p2 = said; continue; }
  }
} }
    }
  }
}

function xorOpt(r, s) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = s; switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(bxor($s.value, $s$1.value));
} }
  }
}

function shrOpt(r, a) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(shr($s.value, a));
  }
}

function lowOpt(r) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(lowThree($s.value));
  }
}

function lowBin(r) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(literalBin(lowThree($s.value)));
  }
}

function comboOpt(x, a, b, c) {
  const $s = x;
  switch ($s.tag) {
    case "T0":
    case "T1":
    case "T2":
    case "T3": { return Some(literalBin(x)); }
    case "T4": { return Some(a); }
    case "T5": { return b; }
    case "T6": { return c; }
    default: return None;
  }
}

function glimpse($p0, $p1, $p2, $p3) {
  while (true) {
    let body = $p0;
    let a = $p1;
    let b = $p2;
    let c = $p3;
    let $v = body;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let i = $v.head; let rest = $v.tail; let $v1 = i; {
  let op = $v1.op;
  let x = $v1.x;
  let $v2 = op;
  switch ($v2.tag) {
    case "T0": { $p0 = rest; $p1 = shr(literalBin(T3), a); $p2 = b; $p3 = c; continue; }
    case "T1": { $p0 = rest; $p1 = a; $p2 = xorOpt(b, Some(literalBin(x))); $p3 = c; continue; }
    case "T2": { $p0 = rest; $p1 = a; $p2 = lowBin(comboOpt(x, a, b, c)); $p3 = c; continue; }
    case "T3": { return None; }
    case "T4": { $p0 = rest; $p1 = a; $p2 = xorOpt(b, c); $p3 = c; continue; }
    case "T5": { return lowOpt(comboOpt(x, a, b, c)); }
    case "T6": { $p0 = rest; $p1 = a; $p2 = shrOpt(comboOpt(x, a, b, c), a); $p3 = c; continue; }
    default: { $p0 = rest; $p1 = a; $p2 = b; $p3 = shrOpt(comboOpt(x, a, b, c), a); continue; }
  }
} }
    }
  }
}

function child(d, p) {
  const $s = d;
  switch ($s.tag) {
    case "T0": { return B0(B0(B0(p))); }
    case "T1": { return B1(B0(B0(p))); }
    case "T2": { return B0(B1(B0(p))); }
    case "T3": { return B1(B1(B0(p))); }
    case "T4": { return B0(B0(B1(p))); }
    case "T5": { return B1(B0(B1(p))); }
    case "T6": { return B0(B1(B1(p))); }
    default: return B1(B1(B1(p)));
  }
}

function sameThree(x, y) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(literal(x), literal(y));
}

function suits(g, o) {
  const $s = g;
  switch ($s.tag) {
    case "None": { return true; }
    default: return sameThree($s.value, o);
  }
}

function fits(body, o, a) {
  return isZero(a) ? false : suits(glimpse(body, a, None, None), o);
}

function keep(body, o, a, acc) {
  return fits(body, o, a) ? Cons(a, acc) : acc;
}

function keepAll($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let body = $p0;
    let o = $p1;
    let ds = $p2;
    let p = $p3;
    let acc = $p4;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let more = $v.tail; $p0 = body; $p1 = o; $p2 = more; $p3 = p; $p4 = keep(body, o, child(d, p), acc); continue; }
    }
  }
}

const digits8 = Cons(T0, Cons(T1, Cons(T2, Cons(T3, Cons(T4, Cons(T5, Cons(T6, Cons(T7, Nil))))))));

function grow($p0, $p1, $p2, $p3) {
  while (true) {
    let body = $p0;
    let o = $p1;
    let ps = $p2;
    let acc = $p3;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let p = $v.head; let more = $v.tail; $p0 = body; $p1 = o; $p2 = more; $p3 = keepAll(body, o, digits8, p, acc); continue; }
    }
  }
}

const widest = intToNat(5000n);

function longer($p0, $p1) {
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let more = $v.tail; let $v1 = n; switch ($v1.tag) {
  case "Z": { return true; }
  default: { let k = $v1.pred; $p0 = k; $p1 = more; continue; }
} }
    }
  }
}

function level(prog, body, ws) {
  const $s = ws;
  switch ($s.tag) {
    case "Nil": { return Some(MkLevel(Cons(BZ, Nil))); }
    default: { let w = $s.head; const $s$1 = level(prog, body, $s.tail); switch ($s$1.tag) {
  case "None": { return None; }
  default: return narrow(grow(body, w, $s$1.value.xs, Nil));
} }
  }
}

function narrow(xs) {
  return longer(widest, xs) ? None : Some(MkLevel(xs));
}

function sameList($p0, $p1) {
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let xt = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let yt = $v1.tail; if (sameThree(x, y)) {
  $p0 = xt;
  $p1 = yt;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function try1(prog, b, c, fuel, x) {
  return positiveOnly(prog, b, c, fuel, x, isZero(x));
}

function positiveOnly(prog, b, c, fuel, x, z) {
  if (z) {
    return $n$d$n$d$d$n$d$n$d$dlib$dleastof$m$Fails;
  } else {
}
  return judged(prog, run(fuel, prog, Z, x, b, c, Nil));
}

function judged(prog, r) {
  const $s = r;
  switch ($s.tag) {
    case "Refused": { return Unsure($s.why); }
    default: return compared(sameList($s.answer.outs, prog));
  }
}

function compared(s) {
  if (s) {
    return Works;
  } else {
}
  return $n$d$n$d$d$n$d$n$d$dlib$dleastof$m$Fails;
}

function lowest(prog, b, c) {
  return ofLoop(prog, b, c, bodyOf(prog), sameList(prog, flat(bodyOf(prog))), shaped(bodyOf(prog), Yet, Yet));
}

function bodyOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let prog = $p0;
    let $v = prog;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let op = $v.head; let r = $v.tail; let $v1 = r; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let x = $v1.head; let more = $v1.tail; let $v2 = more; switch ($v2.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let $n = Cons(I(op, x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
} }
} }
    }
  }
}

function ofLoop(prog, b, c, body, s, t) {
  if (s) {
    if (t) {
      if ((((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(o)))(glimpse(body, BZ, None, None))) {
        return Undecided("what a round prints depends on the B or C before it");
      } else {
}
      return searched(prog, b, c, S(natMul(lengthNat(prog), lengthNat(prog))), level(prog, body, prog));
    } else {
}
    return Undecided("not a loop that prints once and divides A by 8 in each round");
  } else {
}
  return Undecided("not a loop that ends with 3,0");
}

function searched(prog, b, c, fuel, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Undecided("too many values of A to try"); }
    default: return leastWalk((x) => try1(prog, b, c, fuel, x), $s.value.xs, NoBest);
  }
}

function displayed(r) {
  const $s = r;
  switch ($s.tag) {
    case "LeastIs": { return LeastIs($s.a); }
    case "NoneHas": { return NoneHas; }
    default: return Undecided($s.why);
  }
}

function part2$m$report(text) {
  const $s = readDoc(part1$m$write, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not three registers and a program of numbers from 0 to 7"; }
    default: { const $tc = $s.value.doc; return part2$m$shown(displayed(lowest($tc.prog, $tc.b.bin, $tc.c.bin))); }
  }
}

function part2$m$shown(r) {
  const $s = r;
  switch ($s.tag) {
    case "LeastIs": { return showInt(binInt($s.a)); }
    case "NoneHas": { return "no value of A works"; }
    default: return "refused: " + $s.why;
  }
}

const copyProg = Cons(T0, Cons(T3, Cons(T5, Cons(T4, Cons(T3, Cons(T0, Nil))))));

const seven = S(S(S(S(S(S(S(Z)))))));

const atEnd6 = MkState(S(S(S(S(S(S(Z)))))), Z, Z, Z);

const digits117440 = Cons(T0, Cons(T3, Cons(T5, Cons(T4, Cons(T3, Nil)))));

const a117440 = B0(B0(B0(B0(B0(B0(B1(B1(B0(B1(B0(B1(B0(B0(B1(B1(B1(BZ)))))))))))))))));

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day17/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
part2$m$main();
