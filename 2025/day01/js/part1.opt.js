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

const MkRead = (items) => ({ tag: "MkRead", items });

const Dial = "Dial";
const MkDial = (tens, ones) => ({ tag: "MkDial", tens, ones });

const Side = "Side";
const L = { tag: "L" };
const R = { tag: "R" };

const Rotation = "Rotation";
const MkRotation = (side, first, more) => ({ tag: "MkRotation", side, first, more });

const Safe = "Safe";
const MkSafe = (at, zeros) => ({ tag: "MkSafe", at, zeros });

const MkPassword = (doc, n) => ({ tag: "MkPassword", doc, n });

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
}

function iter(n, f, x) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return x; }
    default: return f(iter($s.pred, f, x));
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

function numFrom($p0, $p1) {
  while (true) {
    let acc = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = natAdd(natMul(acc, intToNat(10n)), intToNat(digitInt(d))); $p1 = rest; continue; }
    }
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

function value(p) {
  return 10n * digitInt(p.tens) + digitInt(p.ones);
}

function click(side, p) {
  return clickAt(side, p.tens, p.ones);
}

function clickAt(side, t, o) {
  const $s = side;
  switch ($s.tag) {
    case "R": { const $s$1 = o; switch ($s$1.tag) {
  case "D9": { return MkDial(nextDigit(t), D0); }
  case "D0":
  case "D1":
  case "D2":
  case "D3":
  case "D4":
  case "D5":
  case "D6":
  case "D7":
  default: return MkDial(t, nextDigit(o));
} }
    default: { const $s$1 = o; switch ($s$1.tag) {
  case "D0": { return MkDial(prevDigit(t), D9); }
  case "D1":
  case "D2":
  case "D3":
  case "D4":
  case "D5":
  case "D6":
  case "D7":
  case "D8":
  default: return MkDial(t, prevDigit(o));
} }
  }
}

function oneClick(side, n) {
  const $s = side;
  switch ($s.tag) {
    case "R": { return n === 99n ? 0n : n + 1n; }
    default: return n === 0n ? 99n : n - 1n;
  }
}

function distance(r) {
  return numFrom(Z, Cons(r.first, r.more));
}

function clicks(side, n, p) {
  return iter(n, (q) => click(side, q), p);
}

function rotate(r, p) {
  return clicks(r.side, distance(r), p);
}

function zero(p) {
  return value(p) === 0n ? 1n : 0n;
}

function password(rs, p) {
  const $s = rs;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: { let r = $s.head; return zero(rotate(r, p)) + password($s.tail, rotate(r, p)); }
  }
}

const start = MkDial(D5, D0);

function tenClicks(side, p) {
  const t = p.tens;
  const o = p.ones;
  const $s = side;
  switch ($s.tag) {
    case "R": { return MkDial(nextDigit(t), o); }
    default: return MkDial(prevDigit(t), o);
  }
}

function turn(side, t, o, p) {
  return iter(intToNat(digitInt(t)), (q) => tenClicks(side, q), clicks(side, intToNat(digitInt(o)), p));
}

function spin($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let side = $p0;
    let t = $p1;
    let o = $p2;
    let ds = $p3;
    let p = $p4;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return turn(side, t, o, p); }
      default: { let d = $v.head; let rest = $v.tail; $p0 = side; $p1 = o; $p2 = d; $p3 = rest; $p4 = p; continue; }
    }
  }
}

function spun(r, p) {
  return spin(r.side, D0, r.first, r.more, p);
}

function look(q, n) {
  return MkSafe(q, n + zero(q));
}

function follow($p0, $p1) {
  while (true) {
    let rs = $p0;
    let s = $p1;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return s.zeros; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = rest; $p1 = look(spun(r, s.at), s.zeros); continue; }
    }
  }
}

function render(r) {
  return ((($sw) => {
  switch ($sw.tag) {
    case "L": { return "L"; }
    default: return "R";
  }
}))(r.side) + digitsText(Cons(r.first, r.more));
}

function guess(line) {
  return guessFrom(String$whas$wEq.eq(line.slice(Number(0n), Number(1n)), "L") ? L : R, numeralOf(line.slice(Number(1n), Number(BigInt(line.length)))));
}

function guessFrom(side, ds) {
  const $s = ds;
  switch ($s.tag) {
    case "None": { return MkRotation(side, D0, Nil); }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return MkRotation(side, D0, Nil); }
  default: return MkRotation(side, $s$1.head, $s$1.tail);
} }
  }
}

function open(doc) {
  return MkPassword(doc, follow(doc.items, MkSafe(start, 0n)));
}

function solve(lines) {
  const $s = readBack(render, guess, lines);
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(open($s.value));
  }
}

function report(lines) {
  const $s = lines;
  switch ($s.tag) {
    case "Nil": { return "refused: no rotations"; }
    default: { const $s$1 = solve(lines); switch ($s$1.tag) {
  case "None": { return "refused: a line is not a rotation"; }
  default: return showInt($s$1.value.n);
} }
  }
}

function by(side, t, o) {
  return MkRotation(side, t, Cons(o, Nil));
}

function by1(side, o) {
  return MkRotation(side, o, Nil);
}

const exampleLines = Cons("L68", Cons("L30", Cons("R48", Cons("L5", Cons("R60", Cons("L55", Cons("L1", Cons("L99", Cons("R14", Cons("L82", Nil))))))))));

const exampleDoc = MkRead(Cons(by(L, D6, D8), Cons(by(L, D3, D0), Cons(by(R, D4, D8), Cons(MkRotation(L, D5, Nil), Cons(by(R, D6, D0), Cons(by(L, D5, D5), Cons(MkRotation(L, D1, Nil), Cons(by(L, D9, D9), Cons(by(R, D1, D4), Cons(by(L, D8, D2), Nil)))))))))));

const exampleStops = ((($cse0) => Cons(MkDial(D8, D2), Cons(MkDial(D5, D2), Cons($cse0, Cons(MkDial(D9, D5), Cons(MkDial(D5, D5), Cons($cse0, Cons(MkDial(D9, D9), Cons($cse0, Cons(MkDial(D1, D4), Cons(MkDial(D3, D2), Nil))))))))))))(MkDial(D0, D0));

const shortLines = Cons("L50", Cons("R100", Nil));

const shortDoc = MkRead(Cons(by(L, D5, D0), Cons(MkRotation(R, D1, Cons(D0, Cons(D0, Nil))), Nil)));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day01/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
main();
