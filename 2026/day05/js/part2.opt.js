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

const MkPair = (fst, snd) => ({ tag: "MkPair", fst, snd });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const FZ = { tag: "FZ" };
const FS = (pred) => ({ tag: "FS", pred });

const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const KeyInt = { tag: "KeyInt" };

const MkHashSet = (keys) => ({ tag: "MkHashSet", keys });

const Proven = (proof) => ({ tag: "Proven", proof });
const Refuted = (refute) => ({ tag: "Refuted", refute });

const MkDecEq = (same, decideEq) => ({ tag: "MkDecEq", same, decideEq });

const MkSemigroup = (combine) => ({ tag: "MkSemigroup", combine });

const MkMonoid = (semi, unit) => ({ tag: "MkMonoid", semi, unit });

const MkLawfulMonoid = (base) => ({ tag: "MkLawfulMonoid", base });

const part1$m$Append = (a) => ({ tag: "part1.Append", a });
const Times = (a) => ({ tag: "Times", a });
const Divide = (a) => ({ tag: "Divide", a });
const Replace = (a, b) => ({ tag: "Replace", a, b });
const Oct = { tag: "Oct" };
const Bksp = { tag: "Bksp" };

const O0 = { tag: "O0" };
const O1 = { tag: "O1" };
const O2 = { tag: "O2" };
const O3 = { tag: "O3" };
const O4 = { tag: "O4" };
const O5 = { tag: "O5" };
const O6 = { tag: "O6" };
const O7 = { tag: "O7" };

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

const MkMicrowave = (n, buttons) => ({ tag: "MkMicrowave", n, buttons });

const MkReached = (v, path) => ({ tag: "MkReached", v, path });

const Bucket = (xs) => ({ tag: "Bucket", xs });
const Fork = (zero, one) => ({ tag: "Fork", zero, one });

const part2$m$MkAnswer = (set) => ({ tag: "part2.MkAnswer", set });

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

function fable$nlist$m$map($p0, $p1) {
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

function fable$nlist$m$zip(xs, ys) {
  return fable$nlist$m$zipWith((a, b) => MkPair(a, b), xs, ys);
}

function fable$nlist$m$zipWith($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let as = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let b = $v1.head; let bs = $v1.tail; let $n = Cons(f(a, b), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = as; $p2 = bs; continue; }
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

function ediv(a, d) {
  return (d === 0n ? 0n : a % d) < 0n ? d < 0n ? (d === 0n ? 0n : a / d) + 1n : (d === 0n ? 0n : a / d) - 1n : d === 0n ? 0n : a / d;
}

function pow(base, k) {
  return k <= 0n ? 1n : base * pow(base, k - 1n);
}

function finAll(n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return Nil; }
    default: return Cons(FZ, fable$nlist$m$map((i) => FS(i), finAll($s.pred)));
  }
}

function index($p0, $p1) {
  while (true) {
    let i = $p0;
    let xs = $p1;
    let $v = i;
    switch ($v.tag) {
      case "FZ": { let $v1 = xs; {
  return $v1.head;
} }
      default: { let j = $v.pred; let $v1 = xs; {
  let t = $v1.tail;
  $p0 = j;
  $p1 = t;
  continue;
} }
    }
  }
}

function fromList($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(h, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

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

function arrayFromList(xs) {
  const a = [];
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
        {
          const $x1 = a;
          const $x2 = x;
          $x1.push($x2);
        }
      }
    }
  }
  return a;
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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function isSpace(c) {
  return c === " " || c === "\t" || c === "\n" || c === "\r";
}

function startsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(0n), Number(BigInt(p.length))) === p;
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
}

function fable$nstring$m$indexOf(hay, needle) {
  return indexOfFrom(hay, needle, 0n, BigInt(hay.length) - BigInt(needle.length) + 1n);
}

function indexOfFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let hay = $p0;
    let needle = $p1;
    let i = $p2;
    let rem = $p3;
    if (rem <= 0n) {
      return -1n;
    } else {
      if (hay.slice(Number(i), Number(i + BigInt(needle.length))) === needle) {
        return i;
      } else {
        $p0 = hay;
        $p1 = needle;
        $p2 = i + 1n;
        $p3 = rem - 1n;
        continue;
      }
    }
  }
}

function containsStr(hay, needle) {
  return fable$nstring$m$indexOf(hay, needle) >= 0n;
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

function appendSpec(v, a) {
  return v === 0n ? a : parseIntStr(showInt(v) + showInt(a));
}

function replaceSpec(v, a, b) {
  return parseIntStr(joinWith(showInt(b), stringSplit(showInt(v), showInt(a))));
}

function bkspSpec(v) {
  const s = showInt(v);
  return parseIntStr(s.slice(Number(0n), Number(BigInt(s.length) - 1n)));
}

function press(b, v) {
  const $s = b;
  switch ($s.tag) {
    case "part1.Append": { return appendSpec(v, $s.a); }
    case "Times": { return v * $s.a; }
    case "Divide": { return ediv(v, $s.a); }
    case "Replace": { return replaceSpec(v, $s.a, $s.b); }
    case "Oct": { return octSpec(v); }
    default: return bkspSpec(v);
  }
}

function val8(d) {
  const $s = d;
  switch ($s.tag) {
    case "O0": { return 0n; }
    case "O1": { return 1n; }
    case "O2": { return 2n; }
    case "O3": { return 3n; }
    case "O4": { return 4n; }
    case "O5": { return 5n; }
    case "O6": { return 6n; }
    default: return 7n;
  }
}

function show8(d) {
  const $s = d;
  switch ($s.tag) {
    case "O0": { return "0"; }
    case "O1": { return "1"; }
    case "O2": { return "2"; }
    case "O3": { return "3"; }
    case "O4": { return "4"; }
    case "O5": { return "5"; }
    case "O6": { return "6"; }
    default: return "7";
  }
}

function dec10(ch) {
  return String$whas$wEq.eq(ch, "1") ? D1 : String$whas$wEq.eq(ch, "2") ? D2 : String$whas$wEq.eq(ch, "3") ? D3 : String$whas$wEq.eq(ch, "4") ? D4 : String$whas$wEq.eq(ch, "5") ? D5 : String$whas$wEq.eq(ch, "6") ? D6 : String$whas$wEq.eq(ch, "7") ? D7 : String$whas$wEq.eq(ch, "8") ? D8 : String$whas$wEq.eq(ch, "9") ? D9 : D0;
}

function oct8(t) {
  return t === 1n ? O1 : t === 2n ? O2 : t === 3n ? O3 : t === 4n ? O4 : t === 5n ? O5 : t === 6n ? O6 : t === 7n ? O7 : O0;
}

function sumDigit(a, b, c) {
  const t = val8(a) + val8(b) + (c ? 1n : 0n);
  return oct8(t < 8n ? t : t - 8n);
}

function sumCarry(a, b, c) {
  return val8(a) + val8(b) + (c ? 1n : 0n) >= 8n;
}

function addOct($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let c = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { if (c) {
  let $b = Cons(O1, Nil);
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} else {
  let $b = Nil;
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} }
  default: { let y = $v1.head; let yr = $v1.tail; let $n = Cons(sumDigit(O0, y, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; $p1 = yr; $p2 = sumCarry(O0, y, c); continue; }
} }
      default: { let x = $v.head; let xr = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $n = Cons(sumDigit(x, O0, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xr; $p1 = ys; $p2 = sumCarry(x, O0, c); continue; }
  default: { let y = $v1.head; let yr = $v1.tail; let $n = Cons(sumDigit(x, y, c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xr; $p1 = yr; $p2 = sumCarry(x, y, c); continue; }
} }
    }
  }
}

function ofDec(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return Cons(O0, Nil); }
    case "D1": { return Cons(O1, Nil); }
    case "D2": { return Cons(O2, Nil); }
    case "D3": { return Cons(O3, Nil); }
    case "D4": { return Cons(O4, Nil); }
    case "D5": { return Cons(O5, Nil); }
    case "D6": { return Cons(O6, Nil); }
    case "D7": { return Cons(O7, Nil); }
    case "D8": { return Cons(O0, Cons(O1, Nil)); }
    default: return Cons(O1, Cons(O1, Nil));
  }
}

function times10(acc) {
  return addOct(Cons(O0, acc), addOct(acc, acc, false), false);
}

function hornerOct($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = addOct(times10(acc), ofDec(d), false); continue; }
    }
  }
}

function octSpec(v) {
  return parseIntStr(joinWith("", fable$nlist$m$map(show8, reverseOnto(hornerOct(fable$nlist$m$map(dec10, stringSplit(showInt(v), "")), Nil), Nil))));
}

const Three = S(S(S(Z)));

function digitsOf(v) {
  let ds = Cons(v % 10n, Nil);
  let rest = v / 10n;
  while (true) {
    if (!((rest > 0n))) {
      break;
    } else {
}
    ds = Cons(rest % 10n, ds);
    rest = rest / 10n;
  }
  return ds;
}

function fromDigits(ds) {
  let v = 0n;
  {
    let $forcur = ds;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
        v = v * 10n + d;
      }
    }
  }
  return v;
}

function startsWithDigits($p0, $p1) {
  while (true) {
    let xs = $p0;
    let pat = $p1;
    let $v = pat;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let p = $v.head; let prest = $v.tail; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let x = $v1.head; let xrest = $v1.tail; if (x === p) {
  $p0 = xrest;
  $p1 = prest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function dropDigits($p0, $p1) {
  while (true) {
    let xs = $p0;
    let pat = $p1;
    let $v = pat;
    switch ($v.tag) {
      case "Nil": { return xs; }
      default: { let prest = $v.tail; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return Nil; }
  default: { let xrest = $v1.tail; $p0 = xrest; $p1 = prest; continue; }
} }
    }
  }
}

function replaceDigits(xs0, pat, by) {
  let xs = xs0;
  let out = Nil;
  while (true) {
    {
      const $s = xs;
      if ($s.tag === "Nil") {
        break;
      } else {
        {
          const x = $s.head;
          const rest = $s.tail;
          if (startsWithDigits(xs, pat)) {
            out = appendList(reverseOnto(by, Nil), out);
            xs = dropDigits(xs, pat);
          } else {
            out = Cons(x, out);
            xs = rest;
          }
        }
      }
    }
  }
  return fromDigits(reverseOnto(out, Nil)) === 0n ? Cons(0n, Nil) : reverseOnto(out, Nil);
}

function octalQuick(v0) {
  let v = v0;
  let r = 0n;
  let place = 1n;
  while (true) {
    if (!((v > 0n))) {
      break;
    } else {
}
    r = r + v % 8n * place;
    place = place * 10n;
    v = v / 8n;
  }
  return r;
}

function quickPress(b, v) {
  const $s = b;
  switch ($s.tag) {
    case "part1.Append": { let a = $s.a; return v === 0n ? a : v * pow(10n, lengthInt(digitsOf(a))) + a; }
    case "Times": { return v * $s.a; }
    case "Divide": { {
  const $b = $s.a;
  return $b === 0n ? 0n : v / $b;
} }
    case "Replace": { return fromDigits(replaceDigits(digitsOf(v), digitsOf($s.a), digitsOf($s.b))); }
    case "Oct": { return octalQuick(v); }
    default: return v / 10n;
  }
}

function lengthInt(xs) {
  let k = 0n;
  {
    let $forcur = xs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      $forcur = $forcur.tail;
      {
        k = k + 1n;
      }
    }
  }
  return k;
}

function number(s) {
  const k = parseIntStr(s);
  return String$whas$wEq.eq(showInt(k), s) && k >= 0n ? Some(k) : None;
}

function mapOpt(o, f) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(f($s.value));
  }
}

function replaceOf(inner) {
  const $s = stringSplit(inner, "->");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let a = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let b = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Cons": { return None; }
  default: { const $s$3 = number(a); switch ($s$3.tag) {
  case "None": { return None; }
  default: return mapOpt(number(b), (y) => Replace($s$3.value, y));
} }
} }
} }
  }
}

function divideOf(s) {
  const $s = number(s);
  switch ($s.tag) {
    case "None": { return None; }
    default: { let k = $s.value; return k === 0n ? None : Some(Divide(k)); }
  }
}

function buttonOfInner(inner) {
  return String$whas$wEq.eq(inner, "oct") ? Some(Oct) : String$whas$wEq.eq(inner, "bksp") ? Some(Bksp) : startsWith(inner, "*") ? mapOpt(number(inner.slice(Number(1n), Number(BigInt(inner.length)))), (k) => Times(k)) : startsWith(inner, "/") ? divideOf(inner.slice(Number(1n), Number(BigInt(inner.length)))) : containsStr(inner, "->") ? replaceOf(inner) : mapOpt(number(inner), (k) => part1$m$Append(k));
}

function buttonOf(tok) {
  return startsWith(tok, "[") && endsWith(tok, "]") && BigInt(tok.length) >= 2n ? buttonOfInner(tok.slice(Number(1n), Number(BigInt(tok.length) - 1n))) : None;
}

function buttonsAcc($p0, $p1) {
  while (true) {
    let toks = $p0;
    let acc = $p1;
    let $v = toks;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let t = $v.head; let rest = $v.tail; if (BigInt(t.length) === 0n) {
  $p0 = rest;
  $p1 = acc;
  continue;
} else {
  let $v1 = buttonOf(t);
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let b = $v1.value; $p0 = rest; $p1 = Cons(b, acc); continue; }
  }
} }
    }
  }
}

function tokens($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; $p0 = rest; $p1 = appendList(acc, stringSplit(trimEnd(trimStart(l)), " ")); continue; }
    }
  }
}

function parseMicrowave(txt) {
  const $s = buttonsAcc(tokens(stringSplit(txt, "\n"), Nil), Nil);
  switch ($s.tag) {
    case "None": { return None; }
    default: { let bs = $s.value; return Some(MkMicrowave(lengthNat(bs), fromList(bs))); }
  }
}

function pressCap(b, v) {
  const w = press(b, v);
  return BigInt(showInt(w).length) <= 4n ? w : v;
}

function part2$m$run($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let v = $p1;
    let presses = $p2;
    let $v = presses;
    switch ($v.tag) {
      case "Nil": { return v; }
      default: { let i = $v.head; let rest = $v.tail; $p0 = bs; $p1 = pressCap(index(i, bs), v); $p2 = rest; continue; }
    }
  }
}

function part2$m$listed($p0, $p1) {
  while (true) {
    let x = $p0;
    let set = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let e = $v.head; let rest = $v.tail; if (e.v === x) {
  return true;
} else {
  $p0 = x;
  $p1 = rest;
  continue;
} }
    }
  }
}

function part2$m$witnessed($p0, $p1) {
  while (true) {
    let bs = $p0;
    let set = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (part2$m$run(bs, 0n, e.path) === e.v) {
  $p0 = bs;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function part2$m$allLead($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let v = $p1;
    let t = $p2;
    let $v = bs;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let b = $v.head; let more = $v.tail; if ((((x) => findKey(x, x, t)))(pressCap(b, v))) {
  $p0 = more;
  $p1 = v;
  $p2 = t;
  continue;
} else {
  return false;
} }
    }
  }
}

function part2$m$closedAll($p0, $p1, $p2) {
  while (true) {
    let bs = $p0;
    let t = $p1;
    let part = $p2;
    let $v = part;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (part2$m$allLead(bs, e.v, t)) {
  $p0 = bs;
  $p1 = t;
  $p2 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function memInt($p0, $p1) {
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

function insert(x, key, t) {
  const $s = t;
  switch ($s.tag) {
    case "Bucket": { return Bucket(Cons(x, $s.xs)); }
    default: return part2$m$insertBy(key % 2n === 0n, x, key / 2n, $s.zero, $s.one);
  }
}

function part2$m$insertBy(low, x, key, a, b) {
  return low ? Fork(insert(x, key, a), b) : Fork(a, insert(x, key, b));
}

function findKey(x, key, t) {
  const $s = t;
  switch ($s.tag) {
    case "Bucket": { return memInt(x, $s.xs); }
    default: return findBy(key % 2n === 0n, x, key / 2n, $s.zero, $s.one);
  }
}

function findBy(low, x, key, a, b) {
  return low ? findKey(x, key, a) : findKey(x, key, b);
}

function buildAcc($p0, $p1) {
  while (true) {
    let set = $p0;
    let t = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let e = $v.head; let rest = $v.tail; $p0 = rest; $p1 = insert(e.v, e.v, t); continue; }
    }
  }
}

function below(x, set) {
  const $s = set;
  switch ($s.tag) {
    case "Nil": { return true; }
    default: return x < $s.head.v;
  }
}

function ascending($p0) {
  while (true) {
    let set = $p0;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; if (below(e.v, rest)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function quickCap(b, v) {
  const w = quickPress(b, v);
  return w <= 9999n ? w : v;
}

function part2$m$explore(m) {
  const pairs = fable$nlist$m$zip(finAll(m.n), toList(m.buttons));
  const seen = hashSetNew(Int$whas$wHashKey);
  hashSetAdd(Int$whas$wHashKey, seen, 0n);
  const start = MkReached(0n, Nil);
  let $sh4_found = Cons(start, Nil);
  let level = Cons(start, Nil);
  let more = true;
  while (true) {
    if (!more) {
      break;
    } else {
}
    let next = Nil;
    {
      let $forcur = level;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const e = $forcur.head;
        $forcur = $forcur.tail;
        {
          {
            let $forcur = pairs;
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const p = $forcur.head;
              $forcur = $forcur.tail;
              {
                const w = quickCap(p.snd, e.v);
                if (hashSetAdd(Int$whas$wHashKey, seen, w)) {
                  const f = MkReached(w, appendList(e.path, Cons(p.fst, Nil)));
                  next = Cons(f, next);
                  $sh4_found = Cons(f, $sh4_found);
                } else {
}
              }
            }
          }
        }
      }
    }
    more = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return false; }
    default: return true;
  }
}))(next);
    level = next;
  }
  const arr = arrayFromList($sh4_found);
  arraySortBy((a, b) => a.v < b.v ? -1n : a.v > b.v ? 1n : 0n, arr);
  return arrayToList(arr);
}

function sumReached($p0, $p1) {
  while (true) {
    let set = $p0;
    let acc = $p1;
    let $v = set;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let e = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc + e.v; continue; }
    }
  }
}

function part2$m$certify(m, set) {
  return whenTrue(part2$m$witnessed(m.buttons, set), (sound) => whenTrue(ascending(set), (asc) => whenTrue(part2$m$listed(0n, set), (start) => whenTrue(part2$m$closedAll(m.buttons, buildAcc(set, emptyTrie(Depth)), set), (closed) => Some(part2$m$MkAnswer(set)), None), None), None), None);
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day05/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "Some": { let m = $sw.value; {
  const $sw = part2$m$certify(m, part2$m$explore(m));
  switch ($sw.tag) {
    case "Some": { let answer = $sw.value; return showInt(sumReached(answer.set, 0n)); }
    default: return "no certified answer";
  }
} }
    default: return "not a list of microwave buttons";
  }
}))(parseMicrowave(txt)));
}
part2$m$main();
