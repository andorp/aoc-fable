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

const FZ = { tag: "FZ" };
const FS = (pred) => ({ tag: "FS", pred });

const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkFour = (up, right, down, left) => ({ tag: "MkFour", up, right, down, left });

const Wall = { tag: "Wall" };
const Floor = { tag: "Floor" };

const MkRoom = (big, small) => ({ tag: "MkRoom", big, small });

const MkPlan = (e, cn, rooms) => ({ tag: "MkPlan", e, cn, rooms });

const MkAnswer = (steps) => ({ tag: "MkAnswer", steps });

const MkSchematic = (w, names, start) => ({ tag: "MkSchematic", w, names, start });

const Mid = (d) => ({ tag: "Mid", d });
const Off = (d, i) => ({ tag: "Off", d, i });

const MkLinks = (rows) => ({ tag: "MkLinks", rows });

const MkMark = (from, dist, via) => ({ tag: "MkMark", from, dist, via });

const MkWays = (rows) => ({ tag: "MkWays", rows });

const MkSolved = (links, fields, ways) => ({ tag: "MkSolved", links, fields, ways });

const MkTower = (links) => ({ tag: "MkTower", links });

const MkGrounded = (links) => ({ tag: "MkGrounded", links });

const MkStepped = (links) => ({ tag: "MkStepped", links });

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

function finToInt(i) {
  const $s = i;
  switch ($s.tag) {
    case "FZ": { return 0n; }
    default: return 1n + finToInt($s.pred);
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

function arraySet(a, i, x) {
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
      return true;
    } else {
}
    return false;
  }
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

function half($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let m = $v.pred; let $v1 = m; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let j = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = j; continue; }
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

function sumIsBy($p0, $p1, $p2, $p3) {
  while (true) {
    let c = $p0;
    let a = $p1;
    let b = $p2;
    let g = $p3;
    let $v = c;
    switch ($v.tag) {
      case "BZ": { if (g) {
  return false;
} else {
  if (isZero(a)) {
    return isZero(b);
  } else {
    return false;
  }
} }
      case "B0": { let z = $v.h; if (lowBit(a)) {
  if (lowBit(b)) {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    }
  } else {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    } else {
      return false;
    }
  }
} else {
  if (lowBit(b)) {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    } else {
      return false;
    }
  } else {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    }
  }
} }
      default: { let z = $v.h; if (lowBit(a)) {
  if (lowBit(b)) {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = true;
      continue;
    } else {
      return false;
    }
  } else {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    }
  }
} else {
  if (lowBit(b)) {
    if (g) {
      return false;
    } else {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    }
  } else {
    if (g) {
      $p0 = z;
      $p1 = highBits(a);
      $p2 = highBits(b);
      $p3 = false;
      continue;
    } else {
      return false;
    }
  }
} }
    }
  }
}

function sumIs(c, a, b) {
  return sumIsBy(c, a, b, false);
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

function allSome(xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return Some(Nil); }
    default: { let o = $s.head; const $s$1 = o; switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = allSome($s.tail); switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(Cons($s$1.value, $s$2.value));
} }
} }
  }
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

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat($p0, $p1) {
  while (true) {
    let n = $p0;
    let xs = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return xs; }
      default: { let k = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return Nil; }
  default: { let t = $v1.tail; $p0 = k; $p1 = t; continue; }
} }
    }
  }
}

function allOk($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x))) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function pairsOk($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z))) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function zipOk($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let y = $v1.head; let rest = $v1.tail; if (g(None, Some(y))) {
  $p0 = g;
  $p1 = xs;
  $p2 = rest;
  continue;
} else {
  return false;
} }
} }
      default: { let x = $v.head; let more = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { if (g(Some(x), None)) {
  $p0 = g;
  $p1 = more;
  $p2 = ys;
  continue;
} else {
  return false;
} }
  default: { let y = $v1.head; let rest = $v1.tail; if (g(Some(x), Some(y))) {
  $p0 = g;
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

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, xs) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return Some(VNil); }
  default: return None;
} }
    default: { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome($s$1.head, $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact($s.pred, $s$1.tail));
} }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome(x, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(VCons(x, $s.value));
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

function opp(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Down; }
    case "Right": { return Left; }
    case "Down": { return Up; }
    default: return Right;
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

function hPair(t, x, y) {
  const a = t(x, Right, y, Left);
  const b = t(y, Left, x, Right);
  return a ? b : false;
}

function vPair(t, x, y) {
  const a = t(x, Down, y, Up);
  const b = t(y, Up, x, Down);
  return a ? b : false;
}

function hTest(t) {
  return (x, y) => hPair(t, x, y);
}

function vTest(t) {
  return (x, y) => vPair(t, x, y);
}

function lineOk(cell, t, row) {
  const a = allOk(cell, row);
  const b = (((a) => (((b) => a ? b : false))(hPair(t, None, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(row, Z)))))(pairsOk(hTest(t), row));
  return a ? b : false;
}

function lineTest(cell, t) {
  return (o) => lineOk(cell, t, ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o));
}

function rowsTest(t) {
  return (a, b) => zipOk(vTest(t), ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(a), ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(b));
}

function gridOk(cell, t, g) {
  const a = allOk(lineTest(cell, t), g);
  const b = (((a) => (((b) => a ? b : false))(rowsTest(t)(None, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(g, Z)))))(pairsOk(rowsTest(t), g));
  return a ? b : false;
}

function posEq(p, q) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.r, q.r) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.c, q.c) : false;
}

function labelRow($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $n = Cons(MkLabelled(x, None), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = ys; continue; }
  default: { let y = $v1.head; let more = $v1.tail; let $n = Cons(MkLabelled(x, Some(y)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function labelGrid($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let h = $p1;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $v1 = h; switch ($v1.tag) {
  case "Nil": { let $n = Cons(labelRow(row, Nil), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = h; continue; }
  default: { let hr = $v1.head; let more = $v1.tail; let $n = Cons(labelRow(row, hr), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = more; continue; }
} }
    }
  }
}

function itemOf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some($s.value.item);
  }
}

function labelOf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return $s.value.label;
  }
}

function nbP(p, d) {
  return nb(p.r, p.c, d);
}

function sidePos(d, m, i) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return MkPos(Z, i); }
    case "Right": { return MkPos(i, m); }
    case "Down": { return MkPos(m, i); }
    default: return MkPos(i, Z);
  }
}

function pick(d, f) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return f.up; }
    case "Right": { return f.right; }
    case "Down": { return f.down; }
    default: return f.left;
  }
}

function allDirs(g) {
  return g(Up) ? g(Right) ? g(Down) ? g(Left) : false : false : false;
}

function at($p0, $p1) {
  while (true) {
    let v = $p0;
    let i = $p1;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { return None; }
      default: { let x = $v.head; let t = $v.tail; let $v1 = i; switch ($v1.tag) {
  case "Z": { return Some(x); }
  default: { let j = $v1.pred; $p0 = t; $p1 = j; continue; }
} }
    }
  }
}

function inRow(o, c) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return at($s.value, c);
  }
}

function look(g, r, c) {
  return inRow(at(g, r), c);
}

function lookP(g, p) {
  return look(g, p.r, p.c);
}

function rowsOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let t = $v.tail; let $n = Cons(toList(row), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; continue; }
    }
  }
}

function textLines(txt) {
  return filter((l) => !((BigInt(l.length) === 0n)), fable$nlist$m$map(trim, stringSplit(txt, "\n")));
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function bigOf(w, t) {
  return index(t, w.rooms).big;
}

function floor(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall": { return false; }
  default: return true;
} }
  }
}

function tileText(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return "#"; }
    default: return ".";
  }
}

function nameRows($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let names = $p0;
    let g = $p1;
    let rest = $p2;
    let $v = g;
    switch ($v.tag) {
      case "VNil": { let $b = rest; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let t = $v.tail; let $n = Cons(joinWith("", fable$nlist$m$map((x) => index(x, names), toList(row))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = names; $p1 = t; $p2 = rest; continue; }
    }
  }
}

function tileRows($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let rest = $p1;
    let $v = g;
    switch ($v.tag) {
      case "VNil": { let $b = rest; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let t = $v.tail; let $n = Cons(joinWith("", fable$nlist$m$map(tileText, toList(row))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = t; $p1 = rest; continue; }
    }
  }
}

function printRooms(e, names, own, rooms) {
  const $s = rooms;
  switch ($s.tag) {
    case "VNil": { return Nil; }
    default: { let r = $s.head; return Cons("Room \"" + (own.head + "\":"), nameRows(names, r.big, tileRows(r.small, printRooms(e, names, own.tail, $s.tail)))); }
  }
}

function part1$m$sameLines($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $v1 = b; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let s = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let t = $v1.tail; if (String$whas$wEq.eq(x, y)) {
  $p0 = s;
  $p1 = t;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function listed($p0, $p1) {
  while (true) {
    let x = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let t = $v.tail; if (String$whas$wEq.eq(x, y)) {
  return true;
} else {
  $p0 = x;
  $p1 = t;
  continue;
} }
    }
  }
}

function plainNames($p0) {
  while (true) {
    let xs = $p0;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let t = $v.tail; if (BigInt(x.length) === 1n) {
  if (listed(x, t)) {
    return false;
  } else {
    $p0 = t;
    continue;
  }
} else {
  return false;
} }
    }
  }
}

function reads(w, names, start, text) {
  return part1$m$sameLines(printRooms(w.e, names, names, w.rooms), text) ? plainNames(toList(names)) ? String$whas$wEq.eq(index(start, names), "T") : false : false;
}

function isTitle(l) {
  return String$whas$wEq.eq(l.slice(Number(0n), Number(4n)), "Room");
}

function namesIn($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let l = $v.head; let t = $v.tail; if (isTitle(l)) {
  let $n = Cons(l.slice(Number(6n), Number(7n)), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = t;
  continue;
} else {
  $p0 = t;
  continue;
} }
    }
  }
}

function untilTitle($p0, $p1) {
  while (true) {
    let ls = $p0;
    let n = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return n; }
      default: { let l = $v.head; let t = $v.tail; if (isTitle(l)) {
  return n;
} else {
  $p0 = t;
  $p1 = S(n);
  continue;
} }
    }
  }
}

function roomRows(ls) {
  const $s = ls;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return half(untilTitle($s.tail, Z));
  }
}

function finOf(x, names, n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return None; }
    default: { let k = $s.pred; const $s$1 = names; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: return String$whas$wEq.eq(x, $s$1.head) ? Some(FZ) : nextFin(k, finOf(x, $s$1.tail, k));
} }
  }
}

function nextFin(k, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(FS($s.value));
  }
}

function vecOf(n, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, $s.value);
  }
}

function readTile(c) {
  return String$whas$wEq.eq(c, "#") ? Some(Wall) : String$whas$wEq.eq(c, ".") ? Some(Floor) : None;
}

function grid(n, read, ls) {
  return vecOf(n, allSome(fable$nlist$m$map((l) => vecOf(n, allSome(fable$nlist$m$map(read, stringSplit(l, "")))), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, ls))));
}

function readRooms(e, cn, names, ls, m) {
  const $s = m;
  switch ($s.tag) {
    case "Z": { return Some(VNil); }
    default: { const $s$1 = grid(S(e), (x) => finOf(x, names, cn), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(S(Z), ls)); switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $cse0 = S(e); const $s$2 = grid($cse0, readTile, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(S($cse0), ls)); switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = readRooms(e, cn, names, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(S(natAdd($cse0, $cse0)), ls), $s.pred); switch ($s$3.tag) {
  case "None": { return None; }
  default: return Some(VCons(MkRoom($s$1.value, $s$2.value), $s$3.value));
} }
} }
} }
  }
}

function keepSchematic(text, w, names, start) {
  return whenTrue(reads(w, names, start, text), (ok) => Some(MkSchematic(w, names, start)), None);
}

function readNamed(text, e, cn, names) {
  const $s = readRooms(e, cn, names, text, cn);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(cn, names); switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = finOf("T", names, cn); switch ($s$2.tag) {
  case "None": { return None; }
  default: return keepSchematic(text, MkPlan(e, cn, $s.value), $s$1.value, $s$2.value);
} }
} }
  }
}

function readSchematic(text) {
  const $s = roomRows(text);
  switch ($s.tag) {
    case "Z": { return None; }
    default: return readNamed(text, $s.pred, lengthNat(namesIn(text)), namesIn(text));
  }
}

function doorIf(b, d, i) {
  return b ? Mid(d) : Off(d, i);
}

function doorAt(h, d, i) {
  return doorIf($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(i, h), d, i);
}

function doorEq(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Mid": { const $s$1 = b; switch ($s$1.tag) {
  case "Mid": { return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($s.d, $s$1.d); }
  default: return false;
} }
    default: { let d = $s.d; const $s$1 = b; switch ($s$1.tag) {
  case "Mid": { return false; }
  default: return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, $s$1.d) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq($s.i, $s$1.i) : false;
} }
  }
}

function roundBy(same, a, b, c) {
  return same ? true : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let x = $sw.value; {
  const $sw = b;
  switch ($sw.tag) {
    case "None": { return true; }
    default: { let y = $sw.value; {
  const $sw = c;
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let z = $sw.value; return binLeBy(z, add(x, y), false); }
  }
} }
  }
} }
  }
}))(a);
}

function entry(rows, p, q) {
  return pick(q, pick(p, rows));
}

function triangle(rows) {
  return allDirs((r) => allDirs((p) => allDirs((q) => roundBy($n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(r, q), entry(rows, r, p), entry(rows, p, q), entry(rows, r, q)))));
}

function part1$m$sameLength(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "None": { const $s$1 = b; switch ($s$1.tag) {
  case "None": { return true; }
  default: return false;
} }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "None": { return false; }
  default: return binEq($s.value, $s$1.value);
} }
  }
}

function part1$m$bothWays(rows) {
  return allDirs((p) => allDirs((q) => part1$m$sameLength(entry(rows, p, q), entry(rows, q, p))));
}

function link(l, p, q) {
  return entry(l.rows, p, q);
}

function through(l, a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Off": { return None; }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "Off": { return None; }
  default: return link(l, $s.d, $s$1.d);
} }
  }
}

function skipped(h, d, i) {
  return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, Left) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(i, h) : false;
}

function near(a, v, y) {
  const $s = y;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let m = $s.value; return doorEq(a, m.from) ? binLeBy(m.dist, v, false) : false; }
  }
}

function coveredBy(o, v) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return binLeBy($s.value, v, false);
  }
}

function reach(l, b, y) {
  const $s = y;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let m = $s.value; const a = m.from; return doorEq(a, b) ? true : coveredBy(through(l, a, b), m.dist); }
  }
}

function everyDoor(g, n) {
  return below((i) => g(Up, i) ? g(Right, i) ? g(Down, i) ? g(Left, i) : false : false : false, n);
}

function gmark(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return None; }
    default: return $s.value;
  }
}

function gcell(o) {
  return true;
}

function gsideBy(m, f, y) {
  const $s = m;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let k = $s.value; return f ? near(k.from, inc(k.dist), y) : true; }
  }
}

function gside(x, dx, y, dy) {
  return gsideBy(gmark(x), floor(itemOf(y)), gmark(y));
}

function gridMark(g, p) {
  return gmark(nth2(g, p.r, p.c));
}

function layAll($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let fs = $p1;
    let $v = fs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let f = $v.head; let r = $v.tail; let $n = Cons(labelGrid(rowsOf(g), f), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = g; $p1 = r; continue; }
    }
  }
}

function greach(e, h, l, g) {
  return (d, i) => reach(l, doorAt(h, d, i), gridMark(g, sidePos(d, e, i)));
}

function gfieldOk(e, h, l, g) {
  return gridOk(gcell, gside, g) ? everyDoor(greach(e, h, l, g), S(e)) : false;
}

function gfieldsOk($p0, $p1, $p2, $p3) {
  while (true) {
    let e = $p0;
    let h = $p1;
    let l = $p2;
    let gs = $p3;
    let $v = gs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let g = $v.head; let r = $v.tail; if (gfieldOk(e, h, l, g)) {
  $p0 = e;
  $p1 = h;
  $p2 = l;
  $p3 = r;
  continue;
} else {
  return false;
} }
    }
  }
}

function gstarted($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let e = $p0;
    let h = $p1;
    let gs = $p2;
    let d = $p3;
    let i = $p4;
    let $v = gs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let g = $v.head; let r = $v.tail; if (near(doorAt(h, d, i), BZ, gridMark(g, sidePos(d, e, i)))) {
  return true;
} else {
  $p0 = e;
  $p1 = h;
  $p2 = r;
  $p3 = d;
  $p4 = i;
  continue;
} }
    }
  }
}

function gstarts(e, h, g, gs) {
  return (d, i) => skipped(h, d, i) ? true : floor(lookP(g, sidePos(d, e, i))) ? gstarted(e, h, gs, d, i) : true;
}

function groundBy(e, h, g, l, gs) {
  return gfieldsOk(e, h, l, gs) ? everyDoor(gstarts(e, h, g, gs), S(e)) : false;
}

function groundRoom(e, h, g, l, fs) {
  return groundBy(e, h, g, l, layAll(g, fs));
}

function smark(o, d) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return None; }
    default: return pick(d, $s.value);
  }
}

function fromVia(o, r, v) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = r; switch ($s$1.tag) {
  case "None": { return false; }
  default: return sumIs(v, $s.value, $s$1.value.dist);
} }
  }
}

function rooted(l, f, q, r, v) {
  return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(r, q) ? true : fromVia(link(l, r, q), pick(r, f), v);
}

function sameEntry(s, u, d, v) {
  return s ? true : binLeBy(u, add(d, v), false);
}

function follows(o, a, v, r, y) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: { const $s$1 = y; switch ($s$1.tag) {
  case "None": { return false; }
  default: { let k = $s$1.value; return doorEq(a, k.from) ? sameEntry($n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(r, k.via), k.dist, $s.value, v) : false; }
} }
  }
}

function followRow(row, f, a, v, r) {
  return follows(pick(Up, row), a, v, r, pick(Up, f)) ? follows(pick(Right, row), a, v, r, pick(Right, f)) ? follows(pick(Down, row), a, v, r, pick(Down, f)) ? follows(pick(Left, row), a, v, r, pick(Left, f)) : false : false : false;
}

function markBy(l, f, q, y) {
  const $s = y;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let k = $s.value; const v = k.dist; const r = k.via; return rooted(l, f, q, r, v) ? followRow(pick(q, l.rows), f, k.from, v, r) : false; }
  }
}

function passAll(l, f) {
  return markBy(l, f, Up, pick(Up, f)) ? markBy(l, f, Right, pick(Right, f)) ? markBy(l, f, Down, pick(Down, f)) ? markBy(l, f, Left, pick(Left, f)) : false : false : false;
}

function scellBy(links, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let x = $s.value; const $s$1 = x.label; switch ($s$1.tag) {
  case "None": { return true; }
  default: return passAll(index(x.item, links), $s$1.value);
} }
  }
}

function sside(x, dx, y, dy) {
  return gsideBy(smark(x, dx), ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(y), smark(y, dy));
}

function smarkAt(g, p, d) {
  return smark(nth2(g, p.r, p.c), d);
}

function slayAll($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let fs = $p1;
    let $v = fs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let f = $v.head; let r = $v.tail; let $n = Cons(labelGrid(rowsOf(g), f), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = g; $p1 = r; continue; }
    }
  }
}

function sreach(e, h, l, g) {
  return (d, i) => reach(l, doorAt(h, d, i), smarkAt(g, sidePos(d, e, i), d));
}

function sfieldOk(e, h, links, l, g) {
  return gridOk((o) => scellBy(links, o), sside, g) ? everyDoor(sreach(e, h, l, g), S(e)) : false;
}

function sfieldsOk($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let e = $p0;
    let h = $p1;
    let links = $p2;
    let l = $p3;
    let gs = $p4;
    let $v = gs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let g = $v.head; let r = $v.tail; if (sfieldOk(e, h, links, l, g)) {
  $p0 = e;
  $p1 = h;
  $p2 = links;
  $p3 = l;
  $p4 = r;
  continue;
} else {
  return false;
} }
    }
  }
}

function sstarted($p0, $p1, $p2, $p3, $p4) {
  while (true) {
    let e = $p0;
    let h = $p1;
    let gs = $p2;
    let d = $p3;
    let i = $p4;
    let $v = gs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let g = $v.head; let r = $v.tail; if (near(doorAt(h, d, i), BZ, smarkAt(g, sidePos(d, e, i), d))) {
  return true;
} else {
  $p0 = e;
  $p1 = h;
  $p2 = r;
  $p3 = d;
  $p4 = i;
  continue;
} }
    }
  }
}

function sstarts(e, h, gs) {
  return (d, i) => skipped(h, d, i) ? true : sstarted(e, h, gs, d, i);
}

function stepBy(e, h, links, l, gs) {
  return sfieldsOk(e, h, links, l, gs) ? everyDoor(sstarts(e, h, gs), S(e)) : false;
}

function stepRoom(e, h, links, g, l, fs) {
  return stepBy(e, h, links, l, slayAll(g, fs));
}

function wayOf(ws, p, q) {
  return pick(q, pick(p, ws.rows));
}

function trail(g, goal, total, ds, p, acc) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return posEq(p, goal) ? binEq(acc, total) : false; }
    default: return trailTo(g, goal, total, $s.tail, nbP(p, $s.head), acc);
  }
}

function trailTo(g, goal, total, r, o, acc) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let q = $s.value; return floor(lookP(g, q)) ? trail(g, goal, total, r, q, inc(acc)) : false; }
  }
}

function gwayBy(g, from, goal, o, ds) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return floor(lookP(g, from)) ? trail(g, goal, $s.value, ds, from, BZ) : false;
  }
}

function gways(e, h, g, l, ws) {
  return allDirs((p) => allDirs((q) => gwayBy(g, sidePos(p, e, h), sidePos(q, e, h), link(l, p, q), wayOf(ws, p, q))));
}

function squareAt(g, p) {
  return nth2(g, p.r, p.c);
}

function inRoom(b, g, goal, q, total, ds, p, d, acc) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: return inTo(b, g, goal, q, total, $s.tail, squareAt(g, p), p, d, $s.head, acc);
  }
}

function inTo(b, g, goal, q, total, r, o, p, d, x, acc) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return linkTo(b, g, goal, q, total, r, link(index($s.value, b), d, x), p, x, acc);
  }
}

function linkTo(b, g, goal, q, total, r, o, p, x, acc) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return outRoom(b, g, goal, q, total, r, p, x, add($s.value, acc));
  }
}

function outRoom(b, g, goal, q, total, r, p, x, acc) {
  const $s = r;
  switch ($s.tag) {
    case "Nil": { return posEq(p, goal) ? $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(x, q) ? binEq(acc, total) : false : false; }
    default: return crossTo(b, g, goal, q, total, r, nbP(p, x), x, acc);
  }
}

function crossTo(b, g, goal, q, total, r, o, x, acc) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return inRoom(b, g, goal, q, total, r, $s.value, opp(x), inc(acc));
  }
}

function swayBy(b, g, from, p, goal, q, o, ds) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return inRoom(b, g, goal, q, $s.value, ds, from, p, BZ);
  }
}

function swaysIn(e, h, b, g, l, ws) {
  return allDirs((p) => allDirs((q) => swayBy(b, g, sidePos(p, e, h), p, sidePos(q, e, h), q, link(l, p, q), wayOf(ws, p, q))));
}

function sways(e, h, b, g, l, ws) {
  return swaysIn(e, h, b, rowsOf(g), l, ws);
}

function dirNo(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 2n; }
    default: return 3n;
  }
}

function dirOfNo(i) {
  return i === 0n ? Up : i === 1n ? Right : i === 2n ? Down : Left;
}

const dirs = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));

function sideSquare(d, n, i) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return i; }
    case "Right": { return i * n + n - 1n; }
    case "Down": { return (n - 1n) * n + i; }
    default: return i * n;
  }
}

function beyond(u, d, n) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return u - n; }
    case "Right": { return (n === 0n ? 0n : u % n) === n - 1n ? -1n : u + 1n; }
    case "Down": { return u + n < n * n ? u + n : -1n; }
    default: return (n === 0n ? 0n : u % n) === 0n ? -1n : u - 1n;
  }
}

function label(d, i, h) {
  return i === h ? Mid(d) : Off(d, intToNat(i));
}

function better(v, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: return binLeBy($s.value.dist, v, false) ? false : true;
  }
}

const noMark = None;

const noBinYet = None;

const noLink = MkFour(None, None, None, None);

const noLinks = MkLinks(MkFour(noLink, noLink, noLink, noLink));

function keepLinks(rows) {
  return whenTrue(triangle(rows), (ok) => whenTrue(part1$m$bothWays(rows), (ok2) => MkLinks(rows), noLinks), noLinks);
}

function linksOf(tab, at0) {
  const a = arrayFill(4n, MkFour(None, None, None, None));
  {
    let $forcur = dirs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const p = $forcur.head;
      $forcur = $forcur.tail;
      {
        const k = at0 + 4n * dirNo(p);
        {
          const i = dirNo(p);
          (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(a, i, x)))(MkFour(arrayGetOr(tab, k, noBinYet), arrayGetOr(tab, k + 1n, noBinYet), arrayGetOr(tab, k + 2n, noBinYet), arrayGetOr(tab, k + 3n, noBinYet)));
        }
      }
    }
  }
  const z = MkFour(None, None, None, None);
  return keepLinks(MkFour(arrayGetOr(a, 0n, z), arrayGetOr(a, 1n, z), arrayGetOr(a, 2n, z), arrayGetOr(a, 3n, z)));
}

function waysOf(a) {
  const z = MkFour(Nil, Nil, Nil, Nil);
  const rows = arrayFill(4n, z);
  {
    let p = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        p = p + 1n;
      } else {
}
      $forfirst = false;
      if (!((p < 4n))) {
        break;
      } else {
}
      arraySet(rows, p, MkFour(arrayGetOr(a, 4n * p, Nil), arrayGetOr(a, 4n * p + 1n, Nil), arrayGetOr(a, 4n * p + 2n, Nil), arrayGetOr(a, 4n * p + 3n, Nil)));
    }
  }
  return MkWays(MkFour(arrayGetOr(rows, 0n, z), arrayGetOr(rows, 1n, z), arrayGetOr(rows, 2n, z), arrayGetOr(rows, 3n, z)));
}

function freeField(fields, u, size) {
  const m = BigInt(fields.length);
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < m))) {
        break;
      } else {
}
      {
        const $s = arrayGet(fields, i);
        if ($s.tag === "None") {
} else {
          {
            const f = $s.value;
            {
              const $s = arrayGetOr(f, u, noMark);
              if ($s.tag === "None") {
                return f;
              } else {
                {
}
              }
            }
          }
        }
      }
    }
  }
  const f = arrayFill(size, None);
  {
    const $x1 = fields;
    const $x2 = f;
    $x1.push($x2);
  }
  return f;
}

function turned($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let t = $v.tail; $p0 = t; $p1 = Cons(opp(d), acc); continue; }
    }
  }
}

function exitsBack($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let t = $v.tail; let $v1 = t; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { $p0 = t; $p1 = Cons(opp(d), acc); continue; }
} }
    }
  }
}

function groundSolve(n, h, open, tab, at0) {
  const fields = [];
  const ways = arrayFill(16n, Nil);
  const from = arrayFill(n * n, Up);
  {
    let $forcur = dirs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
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
            const s = sideSquare(d, n, i);
            if (arrayGetOr(open, s, false) && !((i === h && $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, Left)))) {
              const a = label(d, i, h);
              const f = freeField(fields, s, n * n);
              const queue = [];
              arraySet(f, s, Some(MkMark(a, BZ, d)));
              {
                const $x1 = queue;
                const $x2 = s;
                $x1.push($x2);
              }
              let next = 0n;
              while (true) {
                if (!((next < BigInt(queue.length)))) {
                  break;
                } else {
}
                const u = arrayGetOr(queue, next, 0n);
                next = next + 1n;
                const v = inc(((($sw) => {
  switch ($sw.tag) {
    case "None": { return BZ; }
    default: { let m = $sw.value; return m.dist; }
  }
}))(arrayGetOr(f, u, noMark)));
                {
                  let $forcur = dirs;
                  while (true) {
                    if ($forcur.tag === "Nil") {
                      break;
                    } else {
}
                    const x = $forcur.head;
                    $forcur = $forcur.tail;
                    {
                      const y = beyond(u, x, n);
                      if (y >= 0n && arrayGetOr(open, y, false)) {
                        {
                          const $s = arrayGetOr(f, y, noMark);
                          if ($s.tag === "Some") {
} else {
                            {
                              arraySet(f, y, Some(MkMark(a, v, x)));
                              {
                                const $x1 = from;
                                const $x2 = y;
                                const $x3 = x;
                                if ($x2 >= 0n && Number($x2) < $x1.length) {
                                  $x1[Number($x2)] = $x3;
                                } else {
}
                              }
                              {
                                const $x1 = queue;
                                const $x2 = y;
                                $x1.push($x2);
                              }
                            }
                          }
                        }
                      } else {
}
                    }
                  }
                }
              }
              if (i === h) {
                {
                  let $forcur = dirs;
                  while (true) {
                    if ($forcur.tag === "Nil") {
                      break;
                    } else {
}
                    const q = $forcur.head;
                    $forcur = $forcur.tail;
                    {
                      const goal = sideSquare(q, n, h);
                      {
                        const $s = arrayGetOr(f, goal, noMark);
                        if ($s.tag === "None") {
} else {
                          {
                            const m = $s.value;
                            if (doorEq(m.from, a) && !$n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, q)) {
                              {
                                const i = at0 + 4n * dirNo(d) + dirNo(q);
                                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(tab, i, Some(m.dist));
                              }
                              let ds = Nil;
                              let u = goal;
                              while (true) {
                                if (!!((u === s))) {
                                  break;
                                } else {
}
                                const x = arrayGetOr(from, u, Up);
                                ds = Cons(x, ds);
                                u = beyond(u, opp(x), n);
                              }
                              {
                                const i = 4n * dirNo(d) + dirNo(q);
                                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(ways, i, ds);
                              }
                              if ($n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(q, Left)) {
                                {
                                  const i = at0 + 12n + dirNo(d);
                                  ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(tab, i, Some(m.dist));
                                }
                                {
                                  const i = 12n + dirNo(d);
                                  (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(ways, i, x)))(turned(ds, Nil));
                                }
                              } else {
}
                            } else {
}
                          }
                        }
                      }
                    }
                  }
                }
              } else {
}
            } else {
}
          }
        }
      }
    }
  }
  const m = BigInt(fields.length);
  let out = Nil;
  {
    let i = m - 1n;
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
      {
        const $s = arrayGet(fields, i);
        if ($s.tag === "None") {
} else {
          {
            const f = $s.value;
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
                    row = Cons(arrayGetOr(f, r * n + c, noMark), row);
                  }
                }
                rows = Cons(row, rows);
              }
            }
            out = Cons(rows, out);
          }
        }
      }
    }
  }
  return MkSolved(linksOf(tab, at0), out, waysOf(ways));
}

function stepSolve(n, h, square, old, tab, at0) {
  const $sh6_size = 4n * n * n;
  const fields = [];
  const ways = arrayFill(16n, Nil);
  const from = arrayFill($sh6_size, -1n);
  const linked = arrayFill($sh6_size, false);
  {
    let $forcur = dirs;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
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
            if (!((i === h && $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, Left)))) {
              const s = 4n * sideSquare(d, n, i) + dirNo(d);
              const a = label(d, i, h);
              const f = freeField(fields, s, $sh6_size);
              const queue = [];
              arraySet(f, s, Some(MkMark(a, BZ, d)));
              {
                const $x1 = linked;
                const $x2 = s;
                const $x3 = false;
                if ($x2 >= 0n && Number($x2) < $x1.length) {
                  $x1[Number($x2)] = $x3;
                } else {
}
              }
              {
                const $x1 = queue;
                const $x2 = s;
                $x1.push($x2);
              }
              let next = 0n;
              while (true) {
                if (!((next < BigInt(queue.length)))) {
                  break;
                } else {
}
                const u = arrayGetOr(queue, next, 0n);
                next = next + 1n;
                const v = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return BZ; }
    default: { let m = $sw.value; return m.dist; }
  }
}))(arrayGetOr(f, u, noMark));
                const x = u % 4n;
                const sq = u / 4n;
                if (arrayGetOr(linked, u, false)) {
                  const y = beyond(sq, dirOfNo(x), n);
                  if (y >= 0n) {
                    const to = 4n * y + ((x + 2n)) % 4n;
                    const v2 = inc(v);
                    if (better(v2, arrayGetOr(f, to, noMark))) {
                      arraySet(f, to, Some(MkMark(a, v2, dirOfNo(((x + 2n)) % 4n))));
                      {
                        const $x1 = from;
                        const $x2 = to;
                        const $x3 = u;
                        if ($x2 >= 0n && Number($x2) < $x1.length) {
                          $x1[Number($x2)] = $x3;
                        } else {
}
                      }
                      {
                        const $x1 = linked;
                        const $x2 = to;
                        const $x3 = false;
                        if ($x2 >= 0n && Number($x2) < $x1.length) {
                          $x1[Number($x2)] = $x3;
                        } else {
}
                      }
                      {
                        const $x1 = queue;
                        const $x2 = to;
                        $x1.push($x2);
                      }
                    } else {
}
                  } else {
}
                } else {
                  const base = 16n * arrayGetOr(square, sq, 0n) + 4n * x;
                  {
                    let z = 0n;
                    let $forfirst = true;
                    while (true) {
                      if (!$forfirst) {
                        z = z + 1n;
                      } else {
}
                      $forfirst = false;
                      if (!((z < 4n))) {
                        break;
                      } else {
}
                      {
                        const $s = arrayGetOr(old, base + z, noBinYet);
                        if ($s.tag === "None") {
} else {
                          {
                            const len = $s.value;
                            const to = 4n * sq + z;
                            const v2 = add(len, v);
                            if (better(v2, arrayGetOr(f, to, noMark))) {
                              arraySet(f, to, Some(MkMark(a, v2, dirOfNo(x))));
                              {
                                const $x1 = from;
                                const $x2 = to;
                                const $x3 = u;
                                if ($x2 >= 0n && Number($x2) < $x1.length) {
                                  $x1[Number($x2)] = $x3;
                                } else {
}
                              }
                              {
                                const $x1 = linked;
                                const $x2 = to;
                                const $x3 = true;
                                if ($x2 >= 0n && Number($x2) < $x1.length) {
                                  $x1[Number($x2)] = $x3;
                                } else {
}
                              }
                              {
                                const $x1 = queue;
                                const $x2 = to;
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
              }
              if (i === h) {
                {
                  let $forcur = dirs;
                  while (true) {
                    if ($forcur.tag === "Nil") {
                      break;
                    } else {
}
                    const q = $forcur.head;
                    $forcur = $forcur.tail;
                    {
                      const goal = 4n * sideSquare(q, n, h) + dirNo(q);
                      {
                        const $s = arrayGetOr(f, goal, noMark);
                        if ($s.tag === "None") {
} else {
                          {
                            const m = $s.value;
                            if (doorEq(m.from, a) && !$n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(d, q)) {
                              {
                                const i = at0 + 4n * dirNo(d) + dirNo(q);
                                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(tab, i, Some(m.dist));
                              }
                              let ds = Nil;
                              let u = goal;
                              while (true) {
                                if (!!((u === s))) {
                                  break;
                                } else {
}
                                if (arrayGetOr(linked, u, false)) {
                                  ds = Cons(dirOfNo(u % 4n), ds);
                                } else {
}
                                u = arrayGetOr(from, u, s);
                              }
                              {
                                const i = 4n * dirNo(d) + dirNo(q);
                                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(ways, i, ds);
                              }
                              if ($n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(q, Left)) {
                                {
                                  const i = at0 + 12n + dirNo(d);
                                  ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(tab, i, Some(m.dist));
                                }
                                {
                                  const i = 12n + dirNo(d);
                                  (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(ways, i, x)))(exitsBack(ds, Cons(d, Nil)));
                                }
                              } else {
}
                            } else {
}
                          }
                        }
                      }
                    }
                  }
                }
              } else {
}
            } else {
}
          }
        }
      }
    }
  }
  const m = BigInt(fields.length);
  let out = Nil;
  {
    let i = m - 1n;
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
      {
        const $s = arrayGet(fields, i);
        if ($s.tag === "None") {
} else {
          {
            const f = $s.value;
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
                    const u = 4n * (r * n + c);
                    row = Cons(MkFour(arrayGetOr(f, u, noMark), arrayGetOr(f, u + 1n, noMark), arrayGetOr(f, u + 2n, noMark), arrayGetOr(f, u + 3n, noMark)), row);
                  }
                }
                rows = Cons(row, rows);
              }
            }
            out = Cons(rows, out);
          }
        }
      }
    }
  }
  return MkSolved(linksOf(tab, at0), out, waysOf(ways));
}

function addGround(w, r, done, l, f, y) {
  return whenTrue(groundRoom(w.e, half(w.e), r.small, l, f), (ok) => whenTrue(gways(w.e, half(w.e), r.small, l, y), (okw) => Some(MkGrounded(VCons(l, done.links))), None), None);
}

function addStep(w, b, r, done, l, f, y) {
  return whenTrue(stepRoom(w.e, half(w.e), b, r.big, l, f), (ok) => whenTrue(sways(w.e, half(w.e), b, r.big, l, y), (okw) => Some(MkStepped(VCons(l, done.links))), None), None);
}

function floorList($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let t = $v.tail; let $ap = fable$nlist$m$map((x) => floor(Some(x)), row); while (true) {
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

function squareList($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let t = $v.tail; let $ap = fable$nlist$m$map((x) => finToInt(x), row); while (true) {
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

function groundRooms(w, rooms, side, h, tab, at0) {
  const $s = rooms;
  switch ($s.tag) {
    case "VNil": { return Some(MkGrounded(VNil)); }
    default: { let r = $s.head; let rs = $s.tail; return groundNext(w, r, rs, groundRooms(w, rs, side, h, tab, at0 + 16n), side, h, tab, at0); }
  }
}

function groundNext(w, r, rs, done, side, h, tab, at0) {
  const $s = done;
  switch ($s.tag) {
    case "None": { return None; }
    default: return groundWith(w, r, $s.value, groundSolve(side, h, arrayFromList(floorList(rowsOf(r.small))), tab, at0));
  }
}

function groundWith(w, r, g, s) {
  return addGround(w, r, g, s.links, s.fields, s.ways);
}

function stepRooms(w, b, rooms, side, h, squares, old, tab, i) {
  const $s = rooms;
  switch ($s.tag) {
    case "VNil": { return Some(MkStepped(VNil)); }
    default: { let r = $s.head; let rs = $s.tail; return stepNext(w, b, r, rs, stepRooms(w, b, rs, side, h, squares, old, tab, i + 1n), side, h, squares, old, tab, i); }
  }
}

function stepNext(w, b, r, rs, done, side, h, squares, old, tab, i) {
  const none = [];
  const $s = done;
  switch ($s.tag) {
    case "None": { return None; }
    default: return stepWith(w, b, r, $s.value, stepSolve(side, h, arrayGetOr(squares, i, none), old, tab, 16n * i));
  }
}

function stepWith(w, b, r, g, s) {
  return addStep(w, b, r, g, s.links, s.fields, s.ways);
}

function firstTower(w, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkTower($s.value.links));
  }
}

function nextTower(w, k, tw, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkTower($s.value.links));
  }
}

function keepAnswer(w, k, t, b, l, fs, ws) {
  return whenTrue(stepRoom(w.e, half(w.e), b, bigOf(w, t), l, fs), (ok) => whenTrue(sways(w.e, half(w.e), b, bigOf(w, t), l, ws), (okw) => answerBy(w, k, t, b, l, link(l, Left, Right)), None), None);
}

function answerBy(w, k, t, b, l, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkAnswer($s.value));
  }
}

function towerOf(w, k, t, tower, side, h, squares, tab, j) {
  const $s = tower;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let tw = $s.value; const $s$1 = j; switch ($s$1.tag) {
  case "Z": { return topOf(w, k, t, tw, side, h, squares, tab); }
  default: return nextOf(w, k, t, tw, side, h, squares, tab, $s$1.pred);
} }
  }
}

function topOf(w, k, t, tw, side, h, squares, tab) {
  const none = [];
  const top = arrayFill(16n, None);
  const s = stepSolve(side, h, arrayGetOr(squares, finToInt(t), none), tab, top, 0n);
  return keepAnswer(w, k, t, tw.links, s.links, s.fields, s.ways);
}

function nextOf(w, k, t, tw, side, h, squares, tab, i) {
  const fresh = arrayFill(BigInt(tab.length), None);
  return towerOf(w, S(k), t, nextTower(w, k, tw, stepRooms(w, tw.links, w.rooms, side, h, squares, tab, fresh, 0n)), side, h, squares, fresh, i);
}

function exactly(w, k, t, a) {
  const $s = a;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkAnswer($s.value.steps));
  }
}

function solve(w, t, k) {
  const side = natToInt(S(w.e));
  const h = natToInt(half(w.e));
  const tab = arrayFill(16n * natToInt(w.cn), None);
  const squares = [];
  {
    let $forcur = toList(w.rooms);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const r = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const x = arrayFromList(squareList(rowsOf(r.big)));
          ((($x1, $x2) => {
  $x1.push($x2);
}))(squares, x);
        }
      }
    }
  }
  return exactly(w, k, t, towerOf(w, Z, t, firstTower(w, groundRooms(w, w.rooms, side, h, tab, 0n)), side, h, squares, tab, k));
}

function main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day12/input";
  }
}))(argv);
  const times = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Some(8n); }
    default: { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return Some(8n); }
    default: { let k = $sw.head; return $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(k); }
  }
} }
  }
}))(argv);
  const text = textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path)));
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "the number of expansions must be digits only"; }
    default: { let k = $sw.value; {
  const $sw = readSchematic(text);
  switch ($sw.tag) {
    case "None": { return "not a schematic: every room needs a one-character name of its own and two square grids of one size, and one room must be \"T\""; }
    default: { let s = $sw.value; {
  const $sw = solve(s.w, s.start, intToNat(k));
  switch ($sw.tag) {
    case "None": { return "no answer: no crossing found, or a check failed"; }
    default: { let a = $sw.value; return "fewest steps: " + showInt(binInt(a.steps)); }
  }
} }
  }
} }
  }
}))(times));
}

function five(a, b, c, d, e) {
  return VCons(a, VCons(b, VCons(c, VCons(d, VCons(e, VNil)))));
}

const exE = S(S(S(S(Z))));

const rT = FZ;

const rt = FS(FZ);

const r9 = FS(FS(FZ));

const r2 = FS(FS(FS(FZ)));

const roomT = ((($cse0) => MkRoom(five(five(r9, r2, rt, rt, r9), five(r2, r9, r2, r9, rt), five(rT, rT, rt, r2, rT), five(rt, rt, rt, r2, r9), five(r9, r9, rt, r9, rt)), five($cse0, five(Wall, Wall, Floor, Floor, Wall), five(Floor, Floor, Wall, Floor, Floor), five(Wall, Floor, Floor, Floor, Wall), $cse0))))(five(Wall, Wall, Floor, Wall, Wall));

const roomLowT = ((($cse0) => MkRoom(five(five(rt, r9, rt, rt, r9), five(r9, rt, r2, rt, rt), five(rt, r9, rt, r9, rt), five(rt, rt, r2, r2, rt), five(r9, rt, rt, r2, r9)), five($cse0, five(Wall, Wall, Floor, Floor, Wall), five(Floor, Floor, Wall, Floor, Floor), five(Wall, Floor, Floor, Wall, Wall), $cse0))))(five(Wall, Wall, Floor, Wall, Wall));

const room9 = ((($cse0) => MkRoom(five(five(r9, r2, r2, r2, r9), five(rt, rt, rt, r9, rt), five(rt, r2, rt, rt, rt), five(rt, r9, rt, r2, r9), five(r9, rt, rt, r9, rt)), five($cse0, five(Wall, Wall, Wall, Floor, Wall), five(Floor, Floor, Wall, Floor, Floor), five(Wall, Floor, Wall, Wall, Wall), $cse0))))(five(Wall, Wall, Floor, Wall, Wall));

const room2 = ((($cse1) => ((($cse0) => MkRoom(five(five(r9, r2, r2, r9, r9), $cse0, $cse0, five(r9, rt, r2, r2, r2), five(r2, r9, r2, r2, r9)), five($cse1, five(Wall, Floor, Floor, Wall, Wall), five(Floor, Floor, Wall, Floor, Floor), five(Wall, Wall, Floor, Floor, Wall), $cse1))))(five(r2, r2, r2, rt, r2))))(five(Wall, Wall, Floor, Wall, Wall));

const exPlan = MkPlan(exE, S(S(S(S(Z)))), VCons(roomT, VCons(roomLowT, VCons(room9, VCons(room2, VNil)))));

const exNames = VCons("T", VCons("t", VCons("9", VCons("2", VNil))));

function dotRoom(t) {
  return MkRoom(VCons(VCons(t, VNil), VNil), VCons(VCons(Floor, VNil), VNil));
}

const dotPlan = MkPlan(Z, S(S(Z)), VCons(dotRoom(FZ), VCons(dotRoom(FS(FZ)), VNil)));
main();
