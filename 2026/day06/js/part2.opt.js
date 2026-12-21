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

const Proven = (proof) => ({ tag: "Proven", proof });
const Refuted = (refute) => ({ tag: "Refuted", refute });

const MkDecEq = (same, decideEq) => ({ tag: "MkDecEq", same, decideEq });

const MkSemigroup = (combine) => ({ tag: "MkSemigroup", combine });

const MkMonoid = (semi, unit) => ({ tag: "MkMonoid", semi, unit });

const MkLawfulMonoid = (base) => ({ tag: "MkLawfulMonoid", base });

const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const KeyInt = { tag: "KeyInt" };

const MkHashSet = (keys) => ({ tag: "MkHashSet", keys });

const MkWire = (a, b) => ({ tag: "MkWire", a, b });

const MkLine = (id, link, more) => ({ tag: "MkLine", id, link, more });

const MkManual = (first, rest) => ({ tag: "MkManual", first, rest });

const MkLayout = (k, rows) => ({ tag: "MkLayout", k, rows });

const Bucket = (ws) => ({ tag: "Bucket", ws });
const Fork = (zero, one) => ({ tag: "Fork", zero, one });

const MkAnswer = (grid) => ({ tag: "MkAnswer", grid });

const MkPoint = (x, y) => ({ tag: "MkPoint", x, y });

const T0 = { tag: "T0" };
const T1 = { tag: "T1" };
const T2 = { tag: "T2" };
const T3 = { tag: "T3" };
const F0 = { tag: "F0" };
const F1 = { tag: "F1" };
const F2 = { tag: "F2" };
const F3 = { tag: "F3" };

const MkPlacement = (turn, dx, dy) => ({ tag: "MkPlacement", turn, dx, dy });

const MkAnchors = (one, two, three) => ({ tag: "MkAnchors", one, two, three });

const MkPlaced = (answer, turn) => ({ tag: "MkPlaced", answer, turn });

const MkSetup = (anchors, target) => ({ tag: "MkSetup", anchors, target });

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

const Int$whas$wEq = { eq: (x, y) => x === y };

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

function natMax($p0, $p1) {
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
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { let $b = a; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let q = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; continue; }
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

function neq($d$Eq$A, x, y) {
  return !$d$Eq$A.eq(x, y);
}

const decidedUnit = Proven({});

const decidedNever = Refuted((v) => v);

function NatEq($p0, $p1) {
  while (true) {
    let m = $p0;
    let n = $p1;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = n; switch ($v1.tag) {
  case "Z": { return "Unit"; }
  default: return "Never";
} }
      default: { let p = $v.pred; let $v1 = n; switch ($v1.tag) {
  case "Z": { return "Never"; }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function decNatEq($p0, $p1) {
  while (true) {
    let m = $p0;
    let n = $p1;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = n; switch ($v1.tag) {
  case "Z": { return Proven({}); }
  default: return Refuted((v) => v);
} }
      default: { let p = $v.pred; let $v1 = n; switch ($v1.tag) {
  case "Z": { return Refuted((v) => v); }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

const BoolEq = (a, b) => a ? b ? "Unit" : "Never" : b ? "Never" : "Unit";

function decBoolEq(a, b) {
  return a ? b ? Proven({}) : Refuted((v) => v) : b ? Refuted((v) => v) : Proven({});
}

const natDecEq = MkDecEq(NatEq, decNatEq);

const boolDecEq = MkDecEq(BoolEq, decBoolEq);

const intSum = MkMonoid(MkSemigroup((x, y) => x + y), 0n);

const intProduct = MkMonoid(MkSemigroup((x, y) => x * y), 1n);

const natSum = MkMonoid(MkSemigroup(natAdd), Z);

const natProduct = MkMonoid(MkSemigroup(natMul), S(Z));

const natMaxMonoid = MkMonoid(MkSemigroup(natMax), Z);

const stringMonoid = MkMonoid(MkSemigroup(($x0, $x1) => $x0 + $x1), "");

const stringSemigroup = MkSemigroup(($x0, $x1) => $x0 + $x1);

const anyMonoid = MkMonoid(MkSemigroup((x, y) => x || y), false);

const allMonoid = MkMonoid(MkSemigroup((x, y) => x && y), true);

const comparisonMonoid = MkMonoid(MkSemigroup((x, y) => neq(Int$whas$wEq, x, 0n) ? x : y), 0n);

const IntEq = (a, b) => BoolEq(a === b, true);

function decIntEqDecision(a, b) {
  return decBoolEq(a === b, true);
}

const intDecEq = MkDecEq(IntEq, decIntEqDecision);

const intSumLawful = MkLawfulMonoid(intSum);

const intProductLawful = MkLawfulMonoid(intProduct);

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

const Int$whas$wHashKey = { keyIs: () => KeyInt };

function hashMapHas($d$HashKey$K, m, k) {
  return m.has(k) ? (((v) => true))(m.get(k)) : false;
}

function hashMapGetOr($d$HashKey$K, m, k, d) {
  return m.has(k) ? m.get(k) : d;
}

function hashSetNew($d$HashKey$K) {
  const m = new Map();
  return MkHashSet(m);
}

function hashSetHas($d$HashKey$K, s, k) {
  return hashMapHas($d$HashKey$K, s.keys, k);
}

function hashSetAdd($d$HashKey$K, s, k) {
  return addKey($d$HashKey$K, s.keys, k);
}

function addKey($d$HashKey$K, m, k) {
  if (hashMapHas($d$HashKey$K, m, k)) {
    return false;
  } else {
}
  {
    const $x1 = m;
    const $x2 = k;
    const $x3 = true;
    $x1.set($x2, $x3);
  }
  return true;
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

function wiresFrom($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let bs = $p1;
    let acc = $p2;
    let $v = bs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let b = $v.head; let more = $v.tail; $p0 = a; $p1 = more; $p2 = Cons(MkWire(a, b), acc); continue; }
    }
  }
}

function wiresOf($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let more = $v.tail; $p0 = more; $p1 = wiresFrom(l.id, Cons(l.link, l.more), acc); continue; }
    }
  }
}

function wires(m) {
  return wiresOf(Cons(m.first, m.rest), Nil);
}

function parseId(s) {
  return String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function parseIds($p0, $p1) {
  while (true) {
    let parts = $p0;
    let acc = $p1;
    let $v = parts;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let p = $v.head; let rest = $v.tail; let $v1 = parseId(p); switch ($v1.tag) {
  case "None": { return None; }
  default: { let x = $v1.value; $p0 = rest; $p1 = Cons(x, acc); continue; }
} }
    }
  }
}

function parseLine(s) {
  const $s = stringSplit(s, "-");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let left = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let right = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Cons": { return None; }
  default: { const $s$3 = parseId(left); switch ($s$3.tag) {
  case "None": { return None; }
  default: { const $s$4 = parseIds(stringSplit(right, ","), Nil); switch ($s$4.tag) {
  case "None": { return None; }
  default: { const $s$5 = $s$4.value; switch ($s$5.tag) {
  case "Nil": { return None; }
  default: return Some(MkLine($s$3.value, $s$5.head, $s$5.tail));
} }
} }
} }
} }
} }
  }
}

function parseLines($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let s = $v.head; let rest = $v.tail; if (BigInt(trimEnd(trimStart(s)).length) === 0n) {
  $p0 = rest;
  $p1 = acc;
  continue;
} else {
  let $v1 = parseLine(trimEnd(trimStart(s)));
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let l = $v1.value; $p0 = rest; $p1 = Cons(l, acc); continue; }
  }
} }
    }
  }
}

function parseManual(txt) {
  const $s = parseLines(stringSplit(txt, "\n"), Nil);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: return Some(MkManual($s$1.head, $s$1.tail));
} }
  }
}

function double(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: return S(S(double($s.pred)));
  }
}

function isWire(w, a, b) {
  return w.a === a && w.b === b;
}

function part1$m$listed($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let ws = $p2;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let w = $v.head; let rest = $v.tail; if (isWire(w, a, b)) {
  return true;
} else {
  $p0 = a;
  $p1 = b;
  $p2 = rest;
  continue;
} }
    }
  }
}

function rowLists($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let r = $v.head; let more = $v.tail; let $n = Cons(toList(r), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function alongRow($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let y = $v1.head; $p0 = rest; $p1 = Cons(MkWire(x, y), acc); continue; }
} }
    }
  }
}

function acrossRows($p0, $p1, $p2) {
  while (true) {
    let top = $p0;
    let below = $p1;
    let acc = $p2;
    let $v = top;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = below; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let y = $v1.head; let ys = $v1.tail; $p0 = xs; $p1 = ys; $p2 = Cons(MkWire(x, y), acc); continue; }
} }
    }
  }
}

function neighboursOf($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = rest; $p1 = alongRow(r, ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return acc; }
    default: { let r2 = $sw.head; return acrossRows(r, r2, acc); }
  }
}))(rest)); continue; }
    }
  }
}

function neighbours(g) {
  return neighboursOf(rowLists(g.rows), Nil);
}

function cellsOf($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = rest; $p1 = pushAll(r, acc); continue; }
    }
  }
}

function pushAll($p0, $p1) {
  while (true) {
    let xs = $p0;
    let acc = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = Cons(x, acc); continue; }
    }
  }
}

function cells(g) {
  return cellsOf(rowLists(g.rows), Nil);
}

function has($p0, $p1) {
  while (true) {
    let x = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (y === x) {
  return true;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

const exampleManual = MkManual(MkLine(7n, 8n, Nil), Cons(MkLine(6n, 9n, Cons(8n, Nil)), Cons(MkLine(1n, 4n, Cons(6n, Nil)), Cons(MkLine(5n, 7n, Cons(6n, Cons(2n, Nil))), Cons(MkLine(9n, 2n, Cons(4n, Nil)), Cons(MkLine(3n, 1n, Nil), Cons(MkLine(8n, 3n, Nil), Nil)))))));

const examplePicture = MkLayout(S(Z), VCons(VCons(4n, VCons(9n, VCons(2n, VNil))), VCons(VCons(1n, VCons(6n, VCons(5n, VNil))), VCons(VCons(3n, VCons(8n, VCons(7n, VNil))), VNil))));

const squareManual = ((($cse0) => MkManual(MkLine(1n, 2n, $cse0), Cons(MkLine(4n, 2n, $cse0), Nil))))(Cons(3n, Nil));

const folded = ((($cse0) => MkLayout(S(Z), VCons($cse0, VCons(VCons(3n, VCons(4n, VCons(3n, VNil))), VCons($cse0, VNil))))))(VCons(1n, VCons(2n, VCons(1n, VNil))));

const Depth = S(S(S(S(S(S(S(S(S(S(Z))))))))));

function emptyTrie($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let d = $p0;
    let $v = d;
    switch ($v.tag) {
      case "Z": { let $b = Bucket(Nil); if ($t === undefined) {
  return $b;
} else {
  $t.one = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Fork(emptyTrie(k), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.one = $n;
} $t = $n; $p0 = k; continue; }
    }
  }
}

function wireKey(a, b) {
  return a * 2053n + b;
}

function insert(w, key, t) {
  const $s = t;
  switch ($s.tag) {
    case "Bucket": { return Bucket(Cons(w, $s.ws)); }
    default: return part1$m$insertBy(key % 2n === 0n, w, key / 2n, $s.zero, $s.one);
  }
}

function part1$m$insertBy(low, w, key, x, y) {
  return low ? Fork(insert(w, key, x), y) : Fork(x, insert(w, key, y));
}

function findKey(a, b, key, t) {
  const $s = t;
  switch ($s.tag) {
    case "Bucket": { return part1$m$listed(a, b, $s.ws); }
    default: return findBy(key % 2n === 0n, a, b, key / 2n, $s.zero, $s.one);
  }
}

function findBy(low, a, b, key, x, y) {
  return low ? findKey(a, b, key, x) : findKey(a, b, key, y);
}

function part1$m$find(a, b, t) {
  return findKey(a, b, wireKey(a, b), t);
}

function buildAcc($p0, $p1) {
  while (true) {
    let ws = $p0;
    let t = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let w = $v.head; let rest = $v.tail; $p0 = rest; $p1 = insert(w, wireKey(w.a, w.b), t); continue; }
    }
  }
}

function allFound($p0, $p1) {
  while (true) {
    let ws = $p0;
    let t = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let w = $v.head; let rest = $v.tail; if (part1$m$find(w.a, w.b, t) || part1$m$find(w.b, w.a, t)) {
  $p0 = rest;
  $p1 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function numberIn($p0, $p1) {
  while (true) {
    let x = $p0;
    let ws = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return -1n; }
      default: { let w = $v.head; let rest = $v.tail; if (w.a === x) {
  return w.b;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

function numberKey($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let key = $p1;
    let t = $p2;
    let $v = t;
    switch ($v.tag) {
      case "Bucket": { return numberIn(x, $v.ws); }
      default: { let y = $v.zero; let z = $v.one; if (key % 2n === 0n) {
  $p0 = x;
  $p1 = key / 2n;
  $p2 = y;
  continue;
} else {
  $p0 = x;
  $p1 = key / 2n;
  $p2 = z;
  continue;
} }
    }
  }
}

function numberAcc($p0, $p1, $p2) {
  while (true) {
    let xs = $p0;
    let i = $p1;
    let t = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = i + 1n; $p2 = insert(MkWire(x, i), x, t); continue; }
    }
  }
}

function numbered($p0, $p1, $p2) {
  while (true) {
    let xs = $p0;
    let i = $p1;
    let t = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (numberKey(x, x, t) === i) {
  $p0 = rest;
  $p1 = i + 1n;
  $p2 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function firstOr(xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return -1n; }
    default: return $s.head;
  }
}

function secondOr(xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return -1n; }
    default: return firstOr($s.tail);
  }
}

function nextTo(adj, placed, x, edge) {
  let found = -1n;
  {
    let $forcur = hashMapGetOr(Int$whas$wHashKey, adj, x, Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const y = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (found === -1n && !hashSetHas(Int$whas$wHashKey, placed, y) && (!edge || lengthAcc(hashMapGetOr(Int$whas$wHashKey, adj, y, Nil), 0n) <= 3n)) {
          found = y;
        } else {
}
      }
    }
  }
  return found;
}

function rowsOf(grid, n) {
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
          row = Cons(arrayGetOr(grid, r * n + c, -1n), row);
        }
      }
      rows = Cons(row, rows);
    }
  }
  return rows;
}

function toVec(w, xs) {
  const $s = w;
  switch ($s.tag) {
    case "Z": { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return Some(VNil); }
  default: return None;
} }
    default: { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let x = $s$1.head; const $s$2 = toVec($s.pred, $s$1.tail); switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(VCons(x, $s$2.value));
} }
} }
  }
}

function rowVecs($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let rows = $p1;
    let acc = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let r = $v.head; let rest = $v.tail; let $v1 = toVec(w, r); switch ($v1.tag) {
  case "None": { return None; }
  default: { let v = $v1.value; $p0 = w; $p1 = rest; $p2 = Cons(v, acc); continue; }
} }
    }
  }
}

function unfold(m) {
  const adj = new Map();
  let lights = Nil;
  {
    let $forcur = wires(m);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const w = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (!hashMapHas(Int$whas$wHashKey, adj, w.a)) {
          lights = Cons(w.a, lights);
        } else {
}
        if (!hashMapHas(Int$whas$wHashKey, adj, w.b)) {
          lights = Cons(w.b, lights);
        } else {
}
        const fromA = hashMapGetOr(Int$whas$wHashKey, adj, w.a, Nil);
        if (!has(w.b, fromA)) {
          {
            const $x1 = adj;
            const $x2 = w.a;
            const $x3 = Cons(w.b, fromA);
            $x1.set($x2, $x3);
          }
        } else {
}
        const fromB = hashMapGetOr(Int$whas$wHashKey, adj, w.b, Nil);
        if (!has(w.a, fromB)) {
          {
            const $x1 = adj;
            const $x2 = w.b;
            const $x3 = Cons(w.a, fromB);
            $x1.set($x2, $x3);
          }
        } else {
}
      }
    }
  }
  const $sh3_count = lengthAcc(lights, 0n);
  let n = 0n;
  while (true) {
    if (!(((n + 1n) * (n + 1n) <= $sh3_count))) {
      break;
    } else {
}
    n = n + 1n;
  }
  if (n * n !== $sh3_count || n % 2n === 0n) {
    return None;
  } else {
}
  let corner = -1n;
  {
    let $forcur = lights;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (corner === -1n && lengthAcc(hashMapGetOr(Int$whas$wHashKey, adj, x, Nil), 0n) === 2n) {
          corner = x;
        } else {
}
      }
    }
  }
  const grid = arrayFill(n * n, -1n);
  const placed = hashSetNew(Int$whas$wHashKey);
  const around = hashMapGetOr(Int$whas$wHashKey, adj, corner, Nil);
  {
    const $x1 = grid;
    const $x2 = 0n;
    const $x3 = corner;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  hashSetAdd(Int$whas$wHashKey, placed, corner);
  {
    const x = firstOr(around);
    ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(grid, 1n, x);
  }
  hashSetAdd(Int$whas$wHashKey, placed, firstOr(around));
  {
    const x = secondOr(around);
    ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(grid, n, x);
  }
  hashSetAdd(Int$whas$wHashKey, placed, secondOr(around));
  {
    let c = 2n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        c = c + 1n;
      } else {
}
      $forfirst = false;
      if (!((c < n))) {
        break;
      } else {
}
      const x = nextTo(adj, placed, arrayGetOr(grid, c - 1n, -1n), true);
      {
        const $x1 = grid;
        const $x2 = c;
        const $x3 = x;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      hashSetAdd(Int$whas$wHashKey, placed, x);
    }
  }
  {
    let i = n + 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < n * n))) {
        break;
      } else {
}
      const x = nextTo(adj, placed, arrayGetOr(grid, i - n, -1n), false);
      {
        const $x1 = grid;
        const $x2 = i;
        const $x3 = x;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      hashSetAdd(Int$whas$wHashKey, placed, x);
    }
  }
  const k = intToNat(((n - 1n)) / 2n);
  const $s = rowVecs(S(double(k)), rowsOf(grid, n), Nil);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = toVec(S(double(k)), $s.value); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkLayout(k, $s$1.value));
} }
  }
}

function part1$m$certify(m, g) {
  return whenTrue(allFound(wires(m), buildAcc(neighbours(g), emptyTrie(Depth))), (wired) => whenTrue(allFound(neighbours(g), buildAcc(wires(m), emptyTrie(Depth))), (adjacent) => whenTrue(numbered(cells(g), 0n, numberAcc(cells(g), 0n, emptyTrie(Depth))), (once) => Some(MkAnswer(g)), None), None), None);
}

function quarter(p) {
  return MkPoint(0n - p.y, p.x);
}

function part2$m$flip(p) {
  return MkPoint(p.x, 0n - p.y);
}

function quarters(n, p) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return p; }
    default: return quarter(quarters($s.pred, p));
  }
}

function Turn$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "T0": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0": { return true; }
  case "T1":
  case "T2":
  case "T3":
  case "F0":
  case "F1":
  case "F2":
  default: return false;
} }
    case "T1": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0": { return false; }
  case "T1": { return true; }
  case "T2":
  case "T3":
  case "F0":
  case "F1":
  case "F2":
  default: return false;
} }
    case "T2": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0":
  case "T1": { return false; }
  case "T2": { return true; }
  case "T3":
  case "F0":
  case "F1":
  case "F2":
  default: return false;
} }
    case "T3": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0":
  case "T1":
  case "T2": { return false; }
  case "T3": { return true; }
  case "F0":
  case "F1":
  case "F2":
  default: return false;
} }
    case "F0": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0":
  case "T1":
  case "T2":
  case "T3": { return false; }
  case "F0": { return true; }
  case "F1":
  case "F2":
  default: return false;
} }
    case "F1": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0":
  case "T1":
  case "T2":
  case "T3":
  case "F0": { return false; }
  case "F1": { return true; }
  case "F2":
  default: return false;
} }
    case "F2": { const $s$1 = $b; switch ($s$1.tag) {
  case "T0":
  case "T1":
  case "T2":
  case "T3":
  case "F0":
  case "F1": { return false; }
  case "F2": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "T0":
  case "T1":
  case "T2":
  case "T3":
  case "F0":
  case "F1":
  case "F2": { return false; }
  default: return true;
} }
  }
}

const Turn$whas$wFinite = { all: () => Cons(T0, Cons(T1, Cons(T2, Cons(T3, Cons(F0, Cons(F1, Cons(F2, Cons(F3, Nil)))))))) };

function flipped(t) {
  const $s = t;
  switch ($s.tag) {
    case "T0":
    case "T1":
    case "T2":
    case "T3": { return false; }
    case "F0":
    case "F1":
    case "F2":
    default: return true;
  }
}

function quarterCount(t) {
  const $s = t;
  switch ($s.tag) {
    case "T0":
    case "F0": { return Z; }
    case "T1":
    case "F1": { return S(Z); }
    case "T2":
    case "F2": { return S(S(Z)); }
    case "T3":
    default: return S(S(S(Z)));
  }
}

function turned(t, p) {
  return quarters(quarterCount(t), flipped(t) ? part2$m$flip(p) : p);
}

function place(pl, c) {
  return MkPoint(turned(pl.turn, c).x + pl.dx, turned(pl.turn, c).y + pl.dy);
}

function findInRow($p0, $p1, $p2, $p3) {
  while (true) {
    let xs = $p0;
    let id = $p1;
    let x = $p2;
    let y = $p3;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let v = $v.head; let rest = $v.tail; if (v === id) {
  return Some(MkPoint(x, y));
} else {
  $p0 = rest;
  $p1 = id;
  $p2 = x + 1n;
  $p3 = y;
  continue;
} }
    }
  }
}

function findInRows($p0, $p1, $p2) {
  while (true) {
    let rows = $p0;
    let id = $p1;
    let y = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let r = $v.head; let more = $v.tail; let $v1 = findInRow(r, id, 0n, y); switch ($v1.tag) {
  case "Some": { return Some($v1.value); }
  default: { $p0 = more; $p1 = id; $p2 = y + 1n; continue; }
} }
    }
  }
}

function cellOf(g, id) {
  return findInRows(rowLists(g.rows), id, 0n);
}

function placeAt(pl, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(place(pl, $s.value));
  }
}

function lightAt(g, pl, id) {
  return placeAt(pl, cellOf(g, id));
}

function at(o, a) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let p = $s.value; return p.x === a.x && p.y === a.y; }
  }
}

function positioned(g, pl, a) {
  return at(lightAt(g, pl, 1n), a.one) && at(lightAt(g, pl, 2n), a.two) && at(lightAt(g, pl, 3n), a.three);
}

function slidBy(o, t, a1) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return MkPlacement(t, 0n, 0n); }
    default: { let c = $s.value; return MkPlacement(t, a1.x - turned(t, c).x, a1.y - turned(t, c).y); }
  }
}

function slid(g, a, t) {
  return slidBy(cellOf(g, 1n), t, a.one);
}

function onlyTurn($p0, $p1, $p2, $p3) {
  while (true) {
    let g = $p0;
    let a = $p1;
    let t = $p2;
    let ts = $p3;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let u = $v.head; let rest = $v.tail; if (Turn$whas$wEq$m$eq(u, t) || !positioned(g, slid(g, a, u), a)) {
  $p0 = g;
  $p1 = a;
  $p2 = t;
  $p3 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

const exampleAnchors = MkAnchors(MkPoint(11n, 20n), MkPoint(10n, 22n), MkPoint(12n, 20n));

function coordinates(m, a, p, id) {
  return lightAt(p.answer.grid, slid(p.answer.grid, a, p.turn), id);
}

const examplePlacement = MkPlaced(MkAnswer(examplePicture), F1);

function findTurn($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let a = $p1;
    let ts = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let t = $v.head; let rest = $v.tail; if (positioned(g, slid(g, a, t), a)) {
  return Some(t);
} else {
  $p0 = g;
  $p1 = a;
  $p2 = rest;
  continue;
} }
    }
  }
}

function placeGrid(m, a, answer, t) {
  return whenTrue(positioned(answer.grid, slid(answer.grid, a, t), a), (fits) => whenTrue(onlyTurn(answer.grid, a, t, Turn$whas$wFinite.all()), (only) => Some(MkPlaced(answer, t)), None), None);
}

function parsePoint(s) {
  const $s = stringSplit(s, ",");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let xs = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let ys = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Cons": { return None; }
  default: { const $s$3 = parseId(xs); switch ($s$3.tag) {
  case "None": { return None; }
  default: { const $s$4 = parseId(ys); switch ($s$4.tag) {
  case "None": { return None; }
  default: return Some(MkPoint($s$3.value, $s$4.value));
} }
} }
} }
} }
  }
}

const puzzleSetup = MkSetup(MkAnchors(MkPoint(47n, 30n), MkPoint(29n, 59n), MkPoint(56n, 35n)), 2026n);

function parseSetup(rest) {
  const $s = rest;
  switch ($s.tag) {
    case "Nil": { return Some(puzzleSetup); }
    default: { let s1 = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let s2 = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return None; }
  default: { let s3 = $s$2.head; const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Nil": { return None; }
  default: { let s4 = $s$3.head; const $s$4 = $s$3.tail; switch ($s$4.tag) {
  case "Cons": { return None; }
  default: { const $s$5 = parsePoint(s1); switch ($s$5.tag) {
  case "None": { return None; }
  default: { const $s$6 = parsePoint(s2); switch ($s$6.tag) {
  case "None": { return None; }
  default: { const $s$7 = parsePoint(s3); switch ($s$7.tag) {
  case "None": { return None; }
  default: { const $s$8 = parseId(s4); switch ($s$8.tag) {
  case "None": { return None; }
  default: return Some(MkSetup(MkAnchors($s$5.value, $s$6.value, $s$7.value), $s$8.value));
} }
} }
} }
} }
} }
} }
} }
} }
  }
}

function shown(o, id) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return "no light " + (showInt(id) + " in the grid"); }
    default: { let p = $s.value; return showInt(p.x) + ("," + showInt(p.y)); }
  }
}

function report(m, s, answer) {
  const $s = findTurn(answer.grid, s.anchors, Turn$whas$wFinite.all());
  switch ($s.tag) {
    case "None": { return "lights 1, 2 and 3 can't be put on those points"; }
    default: { const $s$1 = placeGrid(m, s.anchors, answer, $s.value); switch ($s$1.tag) {
  case "Some": { return shown(coordinates(m, s.anchors, $s$1.value, s.target), s.target); }
  default: return "no certified placement: lights 1, 2 and 3 don't fix one orientation";
} }
  }
}

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day06/input";
  }
}))(argv);
  const more = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.tail; }
    default: return Nil;
  }
}))(argv);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "usage: part2.fab <input> [x1,y1 x2,y2 x3,y3 id]"; }
    default: { let s = $sw.value; {
  const $sw = parseManual(txt);
  switch ($sw.tag) {
    case "None": { return "not a wiring manual"; }
    default: { let m = $sw.value; {
  const $sw = unfold(m);
  switch ($sw.tag) {
    case "None": { return "no square grid with a middle light"; }
    default: { let g = $sw.value; {
  const $sw = part1$m$certify(m, g);
  switch ($sw.tag) {
    case "None": { return "no certified answer"; }
    default: { let answer = $sw.value; return report(m, s, answer); }
  }
} }
  }
} }
  }
} }
  }
}))(parseSetup(more)));
}
part2$m$main();
