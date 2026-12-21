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

const KeyInt = { tag: "KeyInt" };

const MkHashSet = (keys) => ({ tag: "MkHashSet", keys });

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const Bottom = { tag: "Bottom" };
const Level = (below, tab) => ({ tag: "Level", below, tab });

const Stones = (line) => "Stones";
const MkStones = (stones) => ({ tag: "MkStones", stones });

const Answer = (line, blinks) => "Answer";
const MkAnswer = (row, n) => ({ tag: "MkAnswer", row, n });

const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

const Plan = "Plan";
const MkPlan = (tabs, n) => ({ tag: "MkPlan", tabs, n });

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

function any($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  return true;
} else {
  $p0 = p;
  $p1 = t;
  continue;
} }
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

function pow(base, k) {
  return k <= 0n ? 1n : base * pow(base, k - 1n);
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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

function arrayGet(a, i) {
  return i >= 0n && Number(i) < a.length ? Some(a[Number(i)]) : None;
}

function arrayGetOr(a, i, d) {
  return i >= 0n && Number(i) < a.length ? a[Number(i)] : d;
}

function arrayToList(a) {
  let acc = Nil;
  const n = BigInt(a.length);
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
      acc = ((($x2, $x4) => $x2 >= 0n && Number($x2) < a.length ? Cons(a[Number($x2)], acc) : $x4))(i, acc);
    }
  }
  return acc;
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

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function below($p0, $p1) {
  while (true) {
    let g = $p0;
    let n = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return true; }
      default: { let k = $v.pred; if (g(k)) {
  $p0 = g;
  $p1 = k;
  continue;
} else {
  return false;
} }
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

function tabAll(test, t) {
  const $s = t;
  switch ($s.tag) {
    case "Leaf": { return true; }
    default: { let l = $s.left; let key = $s.key; let v = $s.value; const a = test(key, v); const b = (((a) => (((b) => a ? b : false))(tabAll(test, $s.right))))(tabAll(test, l)); return a ? b : false; }
  }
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

function iter(n, f, x) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return x; }
    default: return f(iter($s.pred, f, x));
  }
}

function spread($p0, $p1) {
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
      default: { let x = $v.head; let rest = $v.tail; let $ap = f(x); while (true) {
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
} $p0 = f; $p1 = rest; continue; }
    }
  }
}

function spreadN(n, f, xs) {
  return iter(n, (ys) => spread(f, ys), xs);
}

function levelLook(same, code, m, x) {
  const $s = m;
  switch ($s.tag) {
    case "Bottom": { return Some(1n); }
    default: return tabFind(same, $s.tab, code(x), x);
  }
}

function sumsTo($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let same = $p0;
    let code = $p1;
    let m = $p2;
    let ys = $p3;
    let c = $p4;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return c === 0n; }
      default: { let y = $v.head; let rest = $v.tail; let $v1 = levelLook(same, code, m, y); switch ($v1.tag) {
  case "None": { return false; }
  default: { let a = $v1.value; $p0 = same; $p1 = code; $p2 = m; $p3 = rest; $p4 = c - a; continue; }
} }
    }
  }
}

function entryOk(same, code, f, m) {
  return (x, c) => sumsTo(same, code, m, f(x), c);
}

function levelsOk(same, code, f, m) {
  const $s = m;
  switch ($s.tag) {
    case "Bottom": { return true; }
    default: { let below = $s.below; const a = tabAll(entryOk(same, code, f, below), $s.tab); const b = levelsOk(same, code, f, below); return a ? b : false; }
  }
}

function halves(s, h) {
  return Cons(parseIntStr(s.slice(Number(0n), Number(h))), Cons(parseIntStr(s.slice(Number(h), Number(h + h))), Nil));
}

function evenOrTimes(x, s) {
  return BigInt(s.length) % 2n === 0n ? halves(s, BigInt(s.length) / 2n) : Cons(x * 2024n, Nil);
}

function rule(x) {
  return x === 0n ? Cons(1n, Nil) : evenOrTimes(x, showInt(x));
}

function blink(row) {
  return spread(rule, row);
}

function after(n, row) {
  return spreadN(n, rule, row);
}

function stoneCount(n, row) {
  return natToInt(lengthNat(spreadN(n, rule, row)));
}

function render(row) {
  return joinWith(" ", map(showInt, row));
}

function guess(line) {
  return map(parseIntStr, stringSplit(line, " "));
}

function keepRow(line, xs) {
  return whenTrue(String$whas$wEq.eq(render(xs), line), (ok) => Some(MkStones(xs)), None);
}

function readRow(line) {
  return keepRow(line, guess(line));
}

function stonesOf(r) {
  return r.stones;
}

function shown(answer) {
  return showInt(answer.n);
}

function sameInt(a, b) {
  return a === b;
}

function self(x) {
  return x;
}

function tableOk(m) {
  return levelsOk(sameInt, self, rule, m);
}

function rowOk(m, row, n) {
  return sumsTo(sameInt, self, m, row, n);
}

function part1$m$certify(row, m, n) {
  return whenTrue(tableOk(m), (okT) => whenTrue(rowOk(m, row.stones, n), (okR) => part1$m$Certified(MkAnswer(row, n)), Refused("the counts of the row's stones don't add up to the total")), Refused("a count in the table is not the sum of its stones' counts one blink later"));
}

function width(x) {
  let d = 1n;
  let p = 10n;
  while (true) {
    if (!((p <= x))) {
      break;
    } else {
}
    d = d + 1n;
    p = p * 10n;
  }
  return d;
}

function children(x) {
  if (x === 0n) {
    return Cons(1n, Nil);
  } else {
}
  const w = width(x);
  if (w % 2n === 0n) {
    const q = pow(10n, w / 2n);
    return Cons(q === 0n ? 0n : x / q, Cons(q === 0n ? 0n : x % q, Nil));
  } else {
}
  return Cons(x * 2024n, Nil);
}

function distinctOf(xs) {
  const seen = hashSetNew(Int$whas$wHashKey);
  const out = [];
  {
    let $forcur = xs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (hashSetAdd(Int$whas$wHashKey, seen, x)) {
          {
            const $x1 = out;
            const $x2 = x;
            $x1.push($x2);
          }
        } else {
}
      }
    }
  }
  return out;
}

function layers(row, k) {
  const out = [];
  let cur = distinctOf(row);
  {
    let t = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        t = t + 1n;
      } else {
}
      $forfirst = false;
      if (!((t < k))) {
        break;
      } else {
}
      {
        const $x1 = out;
        const $x2 = cur;
        $x1.push($x2);
      }
      const seen = hashSetNew(Int$whas$wHashKey);
      const next = [];
      {
        let $forcur = arrayToList(cur);
        while (true) {
          if ($forcur.tag === "Nil") {
            break;
          } else {
}
          const x = $forcur.head;
          $forcur = $forcur.tail;
          {
            {
              let $forcur = children(x);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const y = $forcur.head;
                $forcur = $forcur.tail;
                {
                  if (hashSetAdd(Int$whas$wHashKey, seen, y)) {
                    {
                      const $x1 = next;
                      const $x2 = y;
                      $x1.push($x2);
                    }
                  } else {
}
                }
              }
            }
          }
        }
      }
      cur = next;
    }
  }
  return out;
}

function plan(row, k) {
  const ls = layers(row, k);
  const tabs = [];
  let prev = new Map();
  {
    let l = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        l = l + 1n;
      } else {
}
      $forfirst = false;
      if (!((l <= k))) {
        break;
      } else {
}
      const cur = new Map();
      const items = [];
      const none = [];
      {
        let $forcur = arrayToList(arrayGetOr(ls, k - l, none));
        while (true) {
          if ($forcur.tag === "Nil") {
            break;
          } else {
}
          const x = $forcur.head;
          $forcur = $forcur.tail;
          {
            let c = 0n;
            {
              let $forcur = children(x);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const y = $forcur.head;
                $forcur = $forcur.tail;
                {
                  c = c + (l === 1n ? 1n : hashMapGetOr(Int$whas$wHashKey, prev, y, 0n));
                }
              }
            }
            {
              const $x1 = cur;
              const $x2 = x;
              const $x3 = c;
              $x1.set($x2, $x3);
            }
            {
              const $x1 = items;
              const $x2 = MkTabItem(x, x, c);
              $x1.push($x2);
            }
          }
        }
      }
      {
        const x = tabFromItems(items);
        ((($x1, $x2) => {
  $x1.push($x2);
}))(tabs, x);
      }
      prev = cur;
    }
  }
  let n = 0n;
  {
    let $forcur = row;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        n = n + (k === 0n ? 1n : hashMapGetOr(Int$whas$wHashKey, prev, x, 0n));
      }
    }
  }
  return MkPlan(tabs, n);
}

function levelsOf(k, tabs, i) {
  const $s = k;
  switch ($s.tag) {
    case "Z": { return Bottom; }
    default: return Level(levelsOf($s.pred, tabs, i - 1n), arrayGetOr(tabs, i - 1n, Leaf));
  }
}

function countLine(line, row, k, ki) {
  if (any((x) => x < 0n, row.stones)) {
    return "refused: a stone is engraved with a negative number";
  } else {
}
  const p = plan(row.stones, ki);
  const m = levelsOf(k, p.tabs, ki);
  const $s = part1$m$certify(row, m, p.n);
  switch ($s.tag) {
    case "part1.Certified": { return showInt($s.answer.n); }
    default: return "refused: " + $s.why;
  }
}

function report(lines, k, ki) {
  const $s = lines;
  switch ($s.tag) {
    case "Nil": { return "refused: the input has no line of stones"; }
    default: { let line = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Cons": { return "refused: the stones are on one line, and the input has more"; }
  default: { const $s$2 = keepRow(line, guess(line)); switch ($s$2.tag) {
  case "None": { return "refused: the line is not numbers separated by single spaces (without leading zeros)"; }
  default: return countLine(line, $s$2.value, k, ki);
} }
} }
  }
}

function runDay(defaultBlinks) {
  const a = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day11/input";
  }
}))(a);
  const blinksText = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { let b = $sw.head; return Some(b); }
    default: return None;
  }
} }
    default: return None;
  }
}))(a);
  const blinks = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Some(defaultBlinks); }
    default: { let b = $sw.value; return $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(b); }
  }
}))(blinksText);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: the number of blinks is not a number"; }
    default: { let ki = $sw.value; return report(exactLines(txt), intToNat(ki), ki); }
  }
}))(blinks));
}

function main() {
  return runDay(25n);
}

const fiveStones = Cons(0n, Cons(1n, Cons(10n, Cons(99n, Cons(999n, Nil)))));

const exampleRow = Cons(125n, Cons(17n, Nil));
main();
