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

const Mark = "Mark";
const M = { tag: "M" };
const U = { tag: "U" };
const L = { tag: "L" };
const Open = { tag: "Open" };
const Comma = { tag: "Comma" };
const Close = { tag: "Close" };
const D = { tag: "D" };
const O = { tag: "O" };
const N = { tag: "N" };
const Quote = { tag: "Quote" };
const T = { tag: "T" };

const Tok = "Tok";
const Sym = (m) => ({ tag: "Sym", m });
const Dig = (d) => ({ tag: "Dig", d });
const Junk = { tag: "Junk" };

const Factor = "Factor";
const One = (a) => ({ tag: "One", a });
const Two = (a, b) => ({ tag: "Two", a, b });
const Three = (a, b, c) => ({ tag: "Three", a, b, c });

const Instr = "Instr";
const Mul = (x, y) => ({ tag: "Mul", x, y });

const MkThen = (x, rest) => ({ tag: "MkThen", x, rest });

const Seen = "Seen";
const Start = { tag: "Start" };
const SawM = { tag: "SawM" };
const SawMu = { tag: "SawMu" };
const SawMul = { tag: "SawMul" };
const X0 = { tag: "X0" };
const X1 = (a) => ({ tag: "X1", a });
const X2 = (a, b) => ({ tag: "X2", a, b });
const X3 = (a, b, c) => ({ tag: "X3", a, b, c });
const Y0 = (x) => ({ tag: "Y0", x });
const Y1 = (x, a) => ({ tag: "Y1", x, a });
const Y2 = (x, a, b) => ({ tag: "Y2", x, a, b });
const Y3 = (x, a, b, c) => ({ tag: "Y3", x, a, b, c });

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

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

const tenBin = B0(B1(B0(B1(BZ))));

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

function suffixSum(f, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: { let x = $s.head; let rest = $s.tail; return f(Cons(x, rest)) + suffixSum(f, rest); }
  }
}

function scan($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let next = $p0;
    let gain = $p1;
    let s = $p2;
    let xs = $p3;
    let acc = $p4;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = next; $p1 = gain; $p2 = next(s, x); $p3 = rest; $p4 = acc + gain(s, x); continue; }
    }
  }
}

function Mark$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "M": { const $s$1 = $b; switch ($s$1.tag) {
  case "M": { return true; }
  case "U":
  case "L":
  case "Open":
  case "Comma":
  case "Close":
  case "D":
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "U": { const $s$1 = $b; switch ($s$1.tag) {
  case "M": { return false; }
  case "U": { return true; }
  case "L":
  case "Open":
  case "Comma":
  case "Close":
  case "D":
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "L": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U": { return false; }
  case "L": { return true; }
  case "Open":
  case "Comma":
  case "Close":
  case "D":
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "Open": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L": { return false; }
  case "Open": { return true; }
  case "Comma":
  case "Close":
  case "D":
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "Comma": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open": { return false; }
  case "Comma": { return true; }
  case "Close":
  case "D":
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "Close": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open":
  case "Comma": { return false; }
  case "Close": { return true; }
  case "D":
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "D": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open":
  case "Comma":
  case "Close": { return false; }
  case "D": { return true; }
  case "O":
  case "N":
  case "Quote":
  default: return false;
} }
    case "O": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open":
  case "Comma":
  case "Close":
  case "D": { return false; }
  case "O": { return true; }
  case "N":
  case "Quote":
  default: return false;
} }
    case "N": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open":
  case "Comma":
  case "Close":
  case "D":
  case "O": { return false; }
  case "N": { return true; }
  case "Quote":
  default: return false;
} }
    case "Quote": { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open":
  case "Comma":
  case "Close":
  case "D":
  case "O":
  case "N": { return false; }
  case "Quote": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "M":
  case "U":
  case "L":
  case "Open":
  case "Comma":
  case "Close":
  case "D":
  case "O":
  case "N":
  case "Quote": { return false; }
  default: return true;
} }
  }
}

function tok(c) {
  return String$whas$wEq.eq(c, "m") ? Sym(M) : String$whas$wEq.eq(c, "u") ? Sym(U) : String$whas$wEq.eq(c, "l") ? Sym(L) : String$whas$wEq.eq(c, "(") ? Sym(Open) : String$whas$wEq.eq(c, ",") ? Sym(Comma) : String$whas$wEq.eq(c, ")") ? Sym(Close) : String$whas$wEq.eq(c, "d") ? Sym(D) : String$whas$wEq.eq(c, "o") ? Sym(O) : String$whas$wEq.eq(c, "n") ? Sym(N) : String$whas$wEq.eq(c, "'") ? Sym(Quote) : String$whas$wEq.eq(c, "t") ? Sym(T) : digitTok(digitOf(c));
}

function digitTok(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Junk; }
    default: return Dig($s.value);
  }
}

function tokensOf(text) {
  return map(tok, charsOf(text));
}

function isMark(t, w) {
  const $s = t;
  switch ($s.tag) {
    case "Sym": { return Mark$whas$wEq$m$eq($s.m, w); }
    case "Dig":
    default: return false;
  }
}

function value(x) {
  const $s = x;
  switch ($s.tag) {
    case "One": { return digitInt($s.a); }
    case "Two": { return 10n * digitInt($s.a) + digitInt($s.b); }
    default: return 100n * digitInt($s.a) + 10n * digitInt($s.b) + digitInt($s.c);
  }
}

function worth(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return 0n; }
    default: { let i = $s.value; return value(i.x) * value(i.y); }
  }
}

const mulOpen = Cons(M, Cons(U, Cons(L, Cons(Open, Nil))));

function instrAt(ts) {
  return opening(mulOpen, ts);
}

function opening($p0, $p1) {
  while (true) {
    let ws = $p0;
    let ts = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return afterFirst(factorThen(Comma, ts)); }
      default: { let w = $v.head; let more = $v.tail; let $v1 = ts; switch ($v1.tag) {
  case "Nil": { return None; }
  default: { let t = $v1.head; let rest = $v1.tail; if (isMark(t, w)) {
  $p0 = more;
  $p1 = rest;
  continue;
} else {
  return None;
} }
} }
    }
  }
}

function afterFirst(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let th = $s.value; return secondFactor(th.x, th.rest); }
  }
}

function secondFactor(x, ts) {
  return afterSecond(x, factorThen(Close, ts));
}

function afterSecond(x, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(Mul(x, $s.value.x));
  }
}

function factorThen(sep, ts) {
  const $s = ts;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let t = $s.head; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return oneDigit(sep, $s$1.d, $s.tail); }
  case "Sym":
  default: return None;
} }
  }
}

function oneDigit(sep, a, ts) {
  const $s = ts;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let t = $s.head; let rest = $s.tail; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return twoDigits(sep, a, $s$1.d, rest); }
  case "Sym": { return Mark$whas$wEq$m$eq($s$1.m, sep) ? Some(MkThen(One(a), rest)) : None; }
  default: return None;
} }
  }
}

function twoDigits(sep, a, b, ts) {
  const $s = ts;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let t = $s.head; let rest = $s.tail; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return threeDigits(sep, a, b, $s$1.d, rest); }
  case "Sym": { return Mark$whas$wEq$m$eq($s$1.m, sep) ? Some(MkThen(Two(a, b), rest)) : None; }
  default: return None;
} }
  }
}

function threeDigits(sep, a, b, c, ts) {
  const $s = ts;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let t = $s.head; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return None; }
  case "Sym": { return Mark$whas$wEq$m$eq($s$1.m, sep) ? Some(MkThen(Three(a, b, c), $s.tail)) : None; }
  default: return None;
} }
  }
}

function at(ts) {
  return worth(opening(mulOpen, ts));
}

function total(text) {
  return suffixSum(at, map(tok, charsOf(text)));
}

function restart(t) {
  return isMark(t, M) ? SawM : Start;
}

function next(s, t) {
  const $s = s;
  switch ($s.tag) {
    case "Start": { return restart(t); }
    case "SawM": { return isMark(t, U) ? SawMu : restart(t); }
    case "SawMu": { return isMark(t, L) ? SawMul : restart(t); }
    case "SawMul": { return isMark(t, Open) ? X0 : restart(t); }
    case "X0": { const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return X1($s$1.d); }
  case "Sym": { return restart(t); }
  default: return Start;
} }
    case "X1": { let a = $s.a; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return X2(a, $s$1.d); }
  case "Sym": { return isMark(t, Comma) ? Y0(One(a)) : restart(t); }
  default: return Start;
} }
    case "X2": { let a = $s.a; let b = $s.b; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return X3(a, b, $s$1.d); }
  case "Sym": { return isMark(t, Comma) ? Y0(Two(a, b)) : restart(t); }
  default: return Start;
} }
    case "X3": { return isMark(t, Comma) ? Y0(Three($s.a, $s.b, $s.c)) : restart(t); }
    case "Y0": { const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return Y1($s.x, $s$1.d); }
  case "Sym": { return restart(t); }
  default: return Start;
} }
    case "Y1": { let x = $s.x; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return Y2(x, $s.a, $s$1.d); }
  case "Sym": { return restart(t); }
  default: return Start;
} }
    case "Y2": { let x = $s.x; let a = $s.a; const $s$1 = t; switch ($s$1.tag) {
  case "Dig": { return Y3(x, a, $s.b, $s$1.d); }
  case "Sym": { return restart(t); }
  default: return Start;
} }
    default: return restart(t);
  }
}

function gain(s, t) {
  return isMark(t, Close) ? closing(s) : 0n;
}

function closing(s) {
  const $s = s;
  switch ($s.tag) {
    case "Y1": { return value($s.x) * value(One($s.a)); }
    case "Y2": { return value($s.x) * value(Two($s.a, $s.b)); }
    case "Y3": { return value($s.x) * value(Three($s.a, $s.b, $s.c)); }
    case "Start":
    case "SawM":
    case "SawMu":
    case "SawMul":
    case "X0":
    case "X1":
    case "X2":
    case "X3":
    default: return 0n;
  }
}

function run(ts) {
  return scan(next, gain, Start, ts, 0n);
}

function pending(s, ts) {
  const $s = s;
  switch ($s.tag) {
    case "Start": { return 0n; }
    case "SawM": { return worth(opening(Cons(U, Cons(L, Cons(Open, Nil))), ts)); }
    case "SawMu": { return worth(opening(Cons(L, Cons(Open, Nil)), ts)); }
    case "SawMul": { return worth(opening(Cons(Open, Nil), ts)); }
    case "X0": { return worth(afterFirst(factorThen(Comma, ts))); }
    case "X1": { return worth(afterFirst(oneDigit(Comma, $s.a, ts))); }
    case "X2": { return worth(afterFirst(twoDigits(Comma, $s.a, $s.b, ts))); }
    case "X3": { return worth(afterFirst(threeDigits(Comma, $s.a, $s.b, $s.c, ts))); }
    case "Y0": { return worth(secondFactor($s.x, ts)); }
    case "Y1": { return worth(afterSecond($s.x, oneDigit(Close, $s.a, ts))); }
    case "Y2": { return worth(afterSecond($s.x, twoDigits(Close, $s.a, $s.b, ts))); }
    default: return worth(afterSecond($s.x, threeDigits(Close, $s.a, $s.b, $s.c, ts)));
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day03/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(showInt((((text) => MkAnswer(run(map(tok, charsOf(text))))))(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read)).n));
  return {};
}
main();
