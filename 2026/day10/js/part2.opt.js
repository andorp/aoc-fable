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

const KeyInt = { tag: "KeyInt" };

const MkHeap = (items, ord) => ({ tag: "MkHeap", items, ord });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const Crystal = { tag: "Crystal" };
const Path = { tag: "Path" };
const Start = { tag: "Start" };
const Shelter = { tag: "Shelter" };

const MkIns = (robot, dir) => ({ tag: "MkIns", robot, dir });

const part1$m$MkAnswer = (plan) => ({ tag: "part1.MkAnswer", plan });

const MkSearch = (dist, level) => ({ tag: "MkSearch", dist, level });

const part2$m$MkAnswer = (plan) => ({ tag: "part2.MkAnswer", plan });

const MkCounts = (up, right, down, left) => ({ tag: "MkCounts", up, right, down, left });

const MkFound = (plan, table) => ({ tag: "MkFound", plan, table });

const MkLettering = (ints, rows) => ({ tag: "MkLettering", ints, rows });

const part2$m$NoMore = { tag: "part2.NoMore" };
const part2$m$Then = (a, rest) => ({ tag: "part2.Then", a, rest });

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

const Int$whas$wOrd = { cmp: (x, y) => x - y };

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

function natLeq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { return true; }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return false; }
  default: { let q = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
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

function arrayPop(a) {
  return a.length > 0 ? Some(a.pop()) : None;
}

const Int$whas$wHashKey = { keyIs: () => KeyInt };

function hashMapGet($d$HashKey$K, m, k) {
  return m.has(k) ? Some(m.get(k)) : None;
}

function heapNew($d$Ord$A) {
  return heapNewBy((x, y) => $d$Ord$A.cmp(x, y));
}

function heapNewBy(c) {
  const a = [];
  return MkHeap(a, c);
}

function heapPush(h, x) {
  return pushUp(h.items, h.ord, x);
}

function pushUp(a, c, x) {
  {
    const $x1 = a;
    const $x2 = x;
    $x1.push($x2);
  }
  const n = BigInt(a.length);
  let i = n - 1n;
  {
    let steps = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        steps = steps + 1n;
      } else {
}
      $forfirst = false;
      if (!((steps < n && i > 0n))) {
        break;
      } else {
}
      const p = ((i - 1n)) / 2n;
      const up = arrayGetOr(a, p, x);
      if (c(x, up) < 0n) {
        {
          const $x1 = a;
          const $x2 = i;
          const $x3 = up;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = p;
      } else {
        break;
      }
    }
  }
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
}

function heapPop(h) {
  return popDown(h.items, h.ord);
}

function popDown(a, c) {
  {
    const $s = arrayGet(a, 0n);
    if ($s.tag === "None") {
      return None;
    } else {
      {
        const $sh3_top = $s.value;
        {
          const $s = arrayPop(a);
          if ($s.tag === "None") {
            return None;
          } else {
            {
              const $sh4_last = $s.value;
              siftDown(a, c, $sh4_last);
              return Some($sh3_top);
            }
          }
        }
      }
    }
  }
}

function siftDown(a, c, x) {
  const n = BigInt(a.length);
  let i = 0n;
  {
    let steps = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        steps = steps + 1n;
      } else {
}
      $forfirst = false;
      if (!((steps < n))) {
        break;
      } else {
}
      const l = 2n * i + 1n;
      const r = l + 1n;
      if (l >= n) {
        break;
      } else {
}
      const lv = arrayGetOr(a, l, x);
      const rv = arrayGetOr(a, r, x);
      const m = r < n && c(rv, lv) < 0n ? r : l;
      const mv = m === r ? rv : lv;
      if (c(mv, x) < 0n) {
        {
          const $x1 = a;
          const $x2 = i;
          const $x3 = mv;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = m;
      } else {
        break;
      }
    }
  }
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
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

function maxN($p0, $p1) {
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
  case "Z": { let $b = S(p); if ($t === undefined) {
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

function succIf(b, n) {
  return b ? S(n) : n;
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

function posListEq(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "Nil": { const $s$1 = b; switch ($s$1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
    default: { let p = $s.head; const $s$1 = b; switch ($s$1.tag) {
  case "Nil": { return false; }
  default: { let q = $s$1.head; const a$1 = posEq(p, q); const b$1 = posListEq($s.tail, $s$1.tail); return a$1 ? b$1 : false; }
} }
  }
}

function atPos(g, p) {
  return nth2(g, p.r, p.c);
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

function rowWhere($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let r = $p1;
    let c = $p2;
    let row = $p3;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; if (f(x)) {
  let $n = Cons(MkPos(r, c), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = f;
  $p1 = r;
  $p2 = S(c);
  $p3 = rest;
  continue;
} else {
  $p0 = f;
  $p1 = r;
  $p2 = S(c);
  $p3 = rest;
  continue;
} }
    }
  }
}

function whereFrom($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let r = $p1;
    let g = $p2;
    let $v = g;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $ap = rowWhere(f, r, Z, row); while (true) {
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
} $p0 = f; $p1 = S(r); $p2 = rest; continue; }
    }
  }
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

function tabFromSorted(items) {
  return buildRange(items, 0n, BigInt(items.length));
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function open(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Crystal": { return false; }
  case "Path":
  case "Start":
  default: return true;
} }
  }
}

function sheltered(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Crystal":
  case "Path":
  case "Start": { return false; }
  default: return true;
} }
  }
}

function isStart(t) {
  const $s = t;
  switch ($s.tag) {
    case "Crystal":
    case "Path": { return false; }
    case "Start": { return true; }
    default: return false;
  }
}

function occupied($p0, $p1) {
  while (true) {
    let st = $p0;
    let q = $p1;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let p = $v.head; let rest = $v.tail; if (posEq(p, q)) {
  return true;
} else {
  $p0 = rest;
  $p1 = q;
  continue;
} }
    }
  }
}

function allSheltered(m, st) {
  const $s = st;
  switch ($s.tag) {
    case "Nil": { return true; }
    default: { let p = $s.head; const a = sheltered(atPos(m, p)); const b = allSheltered(m, $s.tail); return a ? b : false; }
  }
}

function part1$m$distinct(st) {
  const $s = st;
  switch ($s.tag) {
    case "Nil": { return true; }
    default: { let p = $s.head; let rest = $s.tail; const a = occupied(rest, p) ? false : true; const b = part1$m$distinct(rest); return a ? b : false; }
  }
}

function solved(m, st) {
  const a = allSheltered(m, st);
  const b = part1$m$distinct(st);
  return a ? b : false;
}

function height(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return Z; }
    default: return $s.value;
  }
}

function lowShelter(x) {
  const a = sheltered(itemOf(x));
  const b = (((n) => ((($sw) => {
  switch ($sw.tag) {
    case "Z": { return true; }
    default: return false;
  }
}))(n)))(height(x));
  return a ? b : true;
}

function gentle(x, dx, y, dy) {
  const a = open(itemOf(y));
  const b = natLeq(height(x), S(height(y)));
  return a ? b : true;
}

function heightsOk(m, h) {
  return gridOk(lowShelter, gentle, labelGrid(m, h));
}

function isShelter(t) {
  const $s = t;
  switch ($s.tag) {
    case "Crystal":
    case "Path":
    case "Start": { return false; }
    default: return true;
  }
}

function isOpen(t) {
  const $s = t;
  switch ($s.tag) {
    case "Crystal": { return false; }
    case "Path":
    case "Start":
    default: return true;
  }
}

function neighbour(u, w, n, k) {
  const c = w === 0n ? 0n : u % w;
  if (k === 0n) {
    return u - w;
  } else {
}
  if (k === 1n) {
    return c + 1n < w ? u + 1n : -1n;
  } else {
}
  if (k === 2n) {
    return u + w < n ? u + w : -1n;
  } else {
}
  return c > 0n ? u - 1n : -1n;
}

function dirOf(k) {
  return k === 0n ? Up : k === 1n ? Right : k === 2n ? Down : Left;
}

function flatten(m, n) {
  const tiles = arrayFill(n, Crystal);
  let i = 0n;
  {
    let $forcur = m;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const t = $forcur.head;
            $forcur = $forcur.tail;
            {
              {
                const $x1 = tiles;
                const $x2 = i;
                const $x3 = t;
                if ($x2 >= 0n && Number($x2) < $x1.length) {
                  $x1[Number($x2)] = $x3;
                } else {
}
              }
              i = i + 1n;
            }
          }
        }
      }
    }
  }
  return tiles;
}

function search(tiles, w, n) {
  const dist = arrayFill(n, -1n);
  const level = arrayFill(n, Z);
  const $sh5_queue = arrayFill(n, 0n);
  let $sh6_tail = 0n;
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
      if (isShelter(arrayGetOr(tiles, i, Crystal))) {
        {
          const $x1 = dist;
          const $x2 = i;
          const $x3 = 0n;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        arraySet($sh5_queue, $sh6_tail, i);
        $sh6_tail = $sh6_tail + 1n;
      } else {
}
    }
  }
  let $sh7_head = 0n;
  while (true) {
    if (!(($sh7_head < $sh6_tail))) {
      break;
    } else {
}
    const u = arrayGetOr($sh5_queue, $sh7_head, 0n);
    $sh7_head = $sh7_head + 1n;
    const du = arrayGetOr(dist, u, 0n);
    const lu = arrayGetOr(level, u, Z);
    {
      let k = 0n;
      let $forfirst = true;
      while (true) {
        if (!$forfirst) {
          k = k + 1n;
        } else {
}
        $forfirst = false;
        if (!((k < 4n))) {
          break;
        } else {
}
        const v = neighbour(u, w, n, k);
        if (v >= 0n && isOpen(arrayGetOr(tiles, v, Crystal)) && arrayGetOr(dist, v, 0n) < 0n) {
          {
            const $x1 = dist;
            const $x2 = v;
            const $x3 = du + 1n;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          {
            const $x1 = level;
            const $x2 = v;
            const $x3 = S(lu);
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          {
            const $x1 = $sh5_queue;
            const $x2 = $sh6_tail;
            const $x3 = v;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          $sh6_tail = $sh6_tail + 1n;
        } else {
}
      }
    }
  }
  return MkSearch(dist, level);
}

function heightRows(level, w, hgt) {
  let rows = Nil;
  {
    let r = hgt - 1n;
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
        let c = w - 1n;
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
          row = Cons(arrayGetOr(level, r * w + c, Z), row);
        }
      }
      rows = Cons(row, rows);
    }
  }
  return rows;
}

function tileOf(ch) {
  return String$whas$wEq.eq(ch, "#") ? Some(Crystal) : String$whas$wEq.eq(ch, ".") ? Some(Path) : String$whas$wEq.eq(ch, "@") ? Some(Start) : String$whas$wEq.eq(ch, "S") ? Some(Shelter) : None;
}

function tilesOf($p0, $p1) {
  while (true) {
    let chars = $p0;
    let acc = $p1;
    let $v = chars;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let ch = $v.head; let rest = $v.tail; let $v1 = tileOf(ch); switch ($v1.tag) {
  case "None": { return None; }
  default: { let t = $v1.value; $p0 = rest; $p1 = Cons(t, acc); continue; }
} }
    }
  }
}

function rowOf(line, w) {
  return BigInt(line.length) === w ? tilesOf(stringSplit(line, ""), Nil) : None;
}

function regionsOf($p0, $p1, $p2, $p3) {
  while (true) {
    let lines = $p0;
    let w = $p1;
    let cur = $p2;
    let acc = $p3;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(closeRegion(cur, acc), Nil)); }
      default: { let line = $v.head; let rest = $v.tail; if (BigInt(line.length) === 0n) {
  $p0 = rest;
  $p1 = 0n;
  $p2 = Nil;
  $p3 = closeRegion(cur, acc);
  continue;
} else {
  let $v1 = rowOf(line, ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(cur) ? BigInt(line.length) : w);
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let row = $v1.value; $p0 = rest; $p1 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(cur) ? BigInt(line.length) : w; $p2 = Cons(row, cur); $p3 = acc; continue; }
  }
} }
    }
  }
}

function closeRegion(cur, acc) {
  const $s = cur;
  switch ($s.tag) {
    case "Nil": { return acc; }
    default: return Cons(reverseOnto(cur, Nil), acc);
  }
}

function parseRegions(txt) {
  return regionsOf(stringSplit(txt, "\n"), 0n, Nil, Nil);
}

const corridor = Cons(Cons(Crystal, Cons(Start, Cons(Path, Cons(Path, Cons(Shelter, Cons(Crystal, Nil)))))), Nil);

const pair = Cons(Cons(Crystal, Cons(Shelter, Cons(Start, Cons(Path, Cons(Start, Cons(Shelter, Cons(Crystal, Nil))))))), Nil);

const column = ((($cse0) => Cons(Cons(Crystal, Cons(Start, $cse0)), Cons(Cons(Crystal, Cons(Shelter, $cse0)), Nil))))(Cons(Crystal, Nil));

const queue = Cons(Cons(Crystal, Cons(Start, Cons(Start, Cons(Shelter, Cons(Crystal, Nil))))), Nil);

const part1$m$corridorAnswer = ((($cse0) => part1$m$MkAnswer(Cons($cse0, Cons($cse0, Cons($cse0, Nil))))))(MkIns(Z, Right));

const pairAnswer = part1$m$MkAnswer(Cons(MkIns(Z, Left), Cons(MkIns(S(Z), Right), Nil)));

function moveOne(m, all, p, d) {
  const r = p.r;
  const c = p.c;
  return moveTo(m, all, MkPos(r, c), nb(r, c, d));
}

function moveTo(m, all, p, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return p; }
    default: { let q = $s.value; return openIf(open(atPos(m, q)), all, p, q); }
  }
}

function openIf(free, all, p, q) {
  return free ? occupied(all, q) ? p : q : p;
}

function moveAll($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let m = $p0;
    let all = $p1;
    let rest = $p2;
    let d = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let p = $v.head; let more = $v.tail; let $n = Cons(moveOne(m, all, p, d), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = m; $p1 = all; $p2 = more; $p3 = d; continue; }
    }
  }
}

function broadcast(m, st, d) {
  return moveAll(m, st, st, d);
}

function brun($p0, $p1, $p2) {
  while (true) {
    let m = $p0;
    let st = $p1;
    let plan = $p2;
    let $v = plan;
    switch ($v.tag) {
      case "Nil": { return st; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = m; $p1 = broadcast(m, st, d); $p2 = rest; continue; }
    }
  }
}

function breaches(m, plan) {
  return solved(m, brun(m, whereFrom(isStart, Z, m), plan));
}

function top(lm, st) {
  const $s = st;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return maxN(height(atPos(lm, $s.head)), top(lm, $s.tail));
  }
}

function part2$m$pick(l, c) {
  const $s = l;
  switch ($s.tag) {
    case "Up": { return c.up; }
    case "Right": { return c.right; }
    case "Down": { return c.down; }
    default: return c.left;
  }
}

function cnt(l, o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return Z; }
    default: return part2$m$pick(l, $s.value);
  }
}

function cAt(lc, l, p) {
  return cnt(l, atPos(lc, p));
}

function zeros(x) {
  const a = (((n) => ((($sw) => {
  switch ($sw.tag) {
    case "Z": { return true; }
    default: return false;
  }
}))(n)))(cnt(Up, x));
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))((((n) => ((($sw) => {
  switch ($sw.tag) {
    case "Z": { return true; }
    default: return false;
  }
}))(n)))(cnt(Left, x)))))((((n) => ((($sw) => {
  switch ($sw.tag) {
    case "Z": { return true; }
    default: return false;
  }
}))(n)))(cnt(Down, x))))))((((n) => ((($sw) => {
  switch ($sw.tag) {
    case "Z": { return true; }
    default: return false;
  }
}))(n)))(cnt(Right, x)));
  return a ? b : false;
}

function noLetters(x) {
  const a = sheltered(itemOf(x));
  const b = zeros(x);
  return a ? b : true;
}

function spent(l, x, dx, y) {
  return natLeq(cnt(l, x), succIf($n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(l, dx), cnt(l, y)));
}

function spentAll(x, dx, y) {
  const a = spent(Up, x, dx, y);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(spent(Left, x, dx, y))))(spent(Down, x, dx, y)))))(spent(Right, x, dx, y));
  return a ? b : false;
}

function lettered(x, dx, y, dy) {
  const a = open(itemOf(y));
  const b = spentAll(x, dx, y);
  return a ? b : true;
}

function lettersOk(m, cn) {
  return gridOk(noLetters, lettered, labelGrid(m, cn));
}

function most(lc, l, st) {
  const $s = st;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return maxN(cAt(lc, l, $s.head), most(lc, l, $s.tail));
  }
}

function letters(lc, st) {
  return natAdd(most(lc, Up, st), natAdd(most(lc, Right, st), natAdd(most(lc, Down, st), most(lc, Left, st))));
}

function posCode(p) {
  return natToIntAcc(p.r, 0n) * 1024n + natToIntAcc(p.c, 0n);
}

function codeFrom($p0, $p1) {
  while (true) {
    let st = $p0;
    let acc = $p1;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let p = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc * 1048576n + posCode(p); continue; }
    }
  }
}

function storedB(t, st) {
  const o = tabFind(posListEq, t, codeFrom(st, 0n), st);
  const $s = o;
  switch ($s.tag) {
    case "None": { return BZ; }
    default: return $s.value;
  }
}

function phi(lm, lc, t, st) {
  return maxN(top(lm, st), maxN(letters(lc, st), toNat(storedB(t, st))));
}

function reachOk(lm, lc, t, v, st) {
  return binLeBy(v, inc(storedB(t, st)), false) ? true : natLeq(toNat(v), S(letters(lc, st))) ? true : anyHigh(lm, toNat(v), st);
}

function anyHigh($p0, $p1, $p2) {
  while (true) {
    let lm = $p0;
    let v = $p1;
    let st = $p2;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let p = $v.head; let rest = $v.tail; if (natLeq(v, S(height(atPos(lm, p))))) {
  return true;
} else {
  $p0 = lm;
  $p1 = v;
  $p2 = rest;
  continue;
} }
    }
  }
}

function stepOk(m, lm, lc, t, k, v, d) {
  return reachOk(lm, lc, t, v, broadcast(m, k, d));
}

function entryOk(m, lm, lc, t, k, v) {
  const a = (((a) => (((b) => a ? b : true))(isZero(v))))(allSheltered(m, k));
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(stepOk(m, lm, lc, t, k, v, Left))))(stepOk(m, lm, lc, t, k, v, Down)))))(stepOk(m, lm, lc, t, k, v, Right)))))(stepOk(m, lm, lc, t, k, v, Up));
  return a ? b : false;
}

function entryTest(m, lm, lc, t) {
  return (k, v) => entryOk(m, lm, lc, t, k, v);
}

function tableOk(m, lm, lc, t) {
  return tabAll(entryTest(m, lm, lc, t), t);
}

function part2$m$certify(m, h, cn, t, plan) {
  return whenTrue(heightsOk(m, h), (ok) => whenTrue(lettersOk(m, cn), (okc) => whenTrue(tableOk(m, labelGrid(m, h), labelGrid(m, cn), t), (tk) => whenTrue(breaches(m, plan), (rd) => whenTrue(natLeq(lengthNat(plan), phi(labelGrid(m, h), labelGrid(m, cn), t, whereFrom(isStart, Z, m))), (le) => Some(part2$m$MkAnswer(plan)), None), None), None), None), None);
}

function stateCode($p0, $p1, $p2) {
  while (true) {
    let cells = $p0;
    let n = $p1;
    let acc = $p2;
    let $v = cells;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = n; $p2 = acc * n + x; continue; }
    }
  }
}

function stepCells(tiles, here, cur, w, n, k) {
  {
    let $forcur = cur;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const $x1 = here;
          const $x2 = u;
          const $x3 = true;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
      }
    }
  }
  let out = Nil;
  {
    let $forcur = cur;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        const v = neighbour(u, w, n, k);
        const go = v >= 0n && isOpen(arrayGetOr(tiles, v, Crystal)) && !arrayGetOr(here, v, false);
        out = Cons(go ? v : u, out);
      }
    }
  }
  {
    let $forcur = cur;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const $x1 = here;
          const $x2 = u;
          const $x3 = false;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
      }
    }
  }
  let res = Nil;
  {
    let $forcur = out;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        res = Cons(x, res);
      }
    }
  }
  return res;
}

function estimate(dist, cnts, cells) {
  let best = 0n;
  let m0 = 0n;
  let m1 = 0n;
  let m2 = 0n;
  let m3 = 0n;
  {
    let $forcur = cells;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        const d = arrayGetOr(dist, u, -1n);
        if (d < 0n) {
          return -1n;
        } else {
}
        if (d > best) {
          best = d;
        } else {
}
        const c0 = arrayGetOr(cnts, 4n * u, 0n);
        const c1 = arrayGetOr(cnts, 4n * u + 1n, 0n);
        const c2 = arrayGetOr(cnts, 4n * u + 2n, 0n);
        const c3 = arrayGetOr(cnts, 4n * u + 3n, 0n);
        if (c0 > m0) {
          m0 = c0;
        } else {
}
        if (c1 > m1) {
          m1 = c1;
        } else {
}
        if (c2 > m2) {
          m2 = c2;
        } else {
}
        if (c3 > m3) {
          m3 = c3;
        } else {
}
      }
    }
  }
  const $sh8_sum = m0 + m1 + m2 + m3;
  return $sh8_sum > best ? $sh8_sum : best;
}

function allOnShelters(tiles, cells) {
  {
    let $forcur = cells;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (!isShelter(arrayGetOr(tiles, u, Crystal))) {
          return false;
        } else {
}
      }
    }
  }
  return true;
}

function nats(n) {
  const a = arrayFill(n + 1n, Z);
  let x = Z;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= n))) {
        break;
      } else {
}
      {
        const $x1 = a;
        const $x2 = i;
        const $x3 = x;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      x = S(x);
    }
  }
  return a;
}

function toPositions(posOf, cells) {
  let back = Nil;
  {
    let $forcur = cells;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        back = Cons(arrayGetOr(posOf, u, MkPos(Z, Z)), back);
      }
    }
  }
  let res = Nil;
  {
    let $forcur = back;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const p = $forcur.head;
      $forcur = $forcur.tail;
      {
        res = Cons(p, res);
      }
    }
  }
  return res;
}

function lettering(tiles, w, hgt) {
  const n = w * hgt;
  const none = MkCounts(Z, Z, Z, Z);
  const seen = arrayFill(n, false);
  const ints = arrayFill(4n * n, 0n);
  const $sh7_nats = arrayFill(n, none);
  const $sh8_queue = arrayFill(n, 0n);
  let $sh9_tail = 0n;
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
      if (isShelter(arrayGetOr(tiles, i, Crystal))) {
        {
          const $x1 = seen;
          const $x2 = i;
          const $x3 = true;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        arraySet($sh8_queue, $sh9_tail, i);
        $sh9_tail = $sh9_tail + 1n;
      } else {
}
    }
  }
  let $sh10_head = 0n;
  while (true) {
    if (!(($sh10_head < $sh9_tail))) {
      break;
    } else {
}
    const u = arrayGetOr($sh8_queue, $sh10_head, 0n);
    $sh10_head = $sh10_head + 1n;
    const cu = arrayGetOr($sh7_nats, u, none);
    {
      let k = 0n;
      let $forfirst = true;
      while (true) {
        if (!$forfirst) {
          k = k + 1n;
        } else {
}
        $forfirst = false;
        if (!((k < 4n))) {
          break;
        } else {
}
        const v = neighbour(u, w, n, k);
        if (v >= 0n && isOpen(arrayGetOr(tiles, v, Crystal)) && !arrayGetOr(seen, v, true)) {
          {
            const $x1 = seen;
            const $x2 = v;
            const $x3 = true;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          const back = ((k + 2n)) % 4n;
          {
            let l = 0n;
            let $forfirst = true;
            while (true) {
              if (!$forfirst) {
                l = l + 1n;
              } else {
}
              $forfirst = false;
              if (!((l < 4n))) {
                break;
              } else {
}
              {
                const x = arrayGetOr(ints, 4n * u + l, 0n) + (l === back ? 1n : 0n);
                ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(ints, 4n * v + l, x);
              }
            }
          }
          {
            const $x1 = $sh7_nats;
            const $x2 = v;
            const $x3 = (((a) => (((b) => (((c) => (((d) => back === 0n ? MkCounts(S(a), b, c, d) : back === 1n ? MkCounts(a, S(b), c, d) : back === 2n ? MkCounts(a, b, S(c), d) : MkCounts(a, b, c, S(d))))(cu.left)))(cu.down)))(cu.right)))(cu.up);
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          {
            const $x1 = $sh8_queue;
            const $x2 = $sh9_tail;
            const $x3 = v;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          $sh9_tail = $sh9_tail + 1n;
        } else {
}
      }
    }
  }
  let rows = Nil;
  {
    let r = hgt - 1n;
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
        let c = w - 1n;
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
          row = Cons(arrayGetOr($sh7_nats, r * w + c, none), row);
        }
      }
      rows = Cons(row, rows);
    }
  }
  return MkLettering(ints, rows);
}

function noCounts($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let m = $p0;
    let $v = m;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let row = $v.head; let rest = $v.tail; let $n = Cons(zeroRow(row), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function zeroRow($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let row = $p0;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let rest = $v.tail; let $n = Cons(MkCounts(Z, Z, Z, Z), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function cellAt($p0, $p1) {
  while (true) {
    let cells = $p0;
    let j = $p1;
    let $v = cells;
    switch ($v.tag) {
      case "Nil": { return 0n; }
      default: { let u = $v.head; let rest = $v.tail; if (j <= 0n) {
  return u;
} else {
  $p0 = rest;
  $p1 = j - 1n;
  continue;
} }
    }
  }
}

function inCodeOrder(states, ids, k, n) {
  const $sh4_total = BigInt(ids.length);
  let cur = ids;
  {
    let j = k - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j - 1n;
      } else {
}
      $forfirst = false;
      if (!((j >= 0n))) {
        break;
      } else {
}
      const start = arrayFill(n + 1n, 0n);
      {
        let i = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            i = i + 1n;
          } else {
}
          $forfirst = false;
          if (!((i < $sh4_total))) {
            break;
          } else {
}
          const u = cellAt(arrayGetOr(states, arrayGetOr(cur, i, 0n), Nil), j);
          {
            const x = arrayGetOr(start, u + 1n, 0n) + 1n;
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(start, u + 1n, x);
          }
        }
      }
      {
        let u = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            u = u + 1n;
          } else {
}
          $forfirst = false;
          if (!((u < n))) {
            break;
          } else {
}
          {
            const x = arrayGetOr(start, u + 1n, 0n) + arrayGetOr(start, u, 0n);
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(start, u + 1n, x);
          }
        }
      }
      const out = arrayFill($sh4_total, 0n);
      {
        let i = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            i = i + 1n;
          } else {
}
          $forfirst = false;
          if (!((i < $sh4_total))) {
            break;
          } else {
}
          const id = arrayGetOr(cur, i, 0n);
          const u = cellAt(arrayGetOr(states, id, Nil), j);
          const at = arrayGetOr(start, u, 0n);
          {
            const $x1 = out;
            const $x2 = at;
            const $x3 = id;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          {
            const $x1 = start;
            const $x2 = u;
            const $x3 = at + 1n;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
        }
      }
      cur = out;
    }
  }
  return cur;
}

function astar(tiles, dist, cnts, w, hgt, start, budget) {
  const n = w * hgt;
  const h0 = estimate(dist, cnts, start);
  if (h0 < 0n) {
    return None;
  } else {
}
  const states = [];
  const gOf = [];
  const hOf = [];
  const parent = [];
  const via = [];
  const closed = [];
  const index = new Map();
  const $sh16_queue = heapNew(Int$whas$wOrd);
  const here = arrayFill(n, false);
  const slots = 16777216n;
  {
    const $x1 = states;
    const $x2 = start;
    $x1.push($x2);
  }
  {
    const $x1 = gOf;
    const $x2 = 0n;
    $x1.push($x2);
  }
  {
    const $x1 = hOf;
    const $x2 = h0;
    $x1.push($x2);
  }
  {
    const $x1 = parent;
    const $x2 = -1n;
    $x1.push($x2);
  }
  {
    const $x1 = via;
    const $x2 = 0n;
    $x1.push($x2);
  }
  {
    const $x1 = closed;
    const $x2 = false;
    $x1.push($x2);
  }
  {
    const k = stateCode(start, n, 0n);
    ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(index, k, 0n);
  }
  heapPush($sh16_queue, h0 * slots);
  let goal = -1n;
  let settled = 0n;
  while (true) {
    if (!((goal < 0n && settled < budget))) {
      break;
    } else {
}
    const $sh21_top = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return -1n; }
    default: return $sw.value;
  }
}))(heapPop($sh16_queue));
    if ($sh21_top < 0n) {
      break;
    } else {
}
    const id = slots === 0n ? 0n : $sh21_top % slots;
    const g = arrayGetOr(gOf, id, 0n);
    if (!arrayGetOr(closed, id, true) && (slots === 0n ? 0n : $sh21_top / slots) === g + arrayGetOr(hOf, id, 0n)) {
      {
        const $x1 = closed;
        const $x2 = id;
        const $x3 = true;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      settled = settled + 1n;
      const cells = arrayGetOr(states, id, Nil);
      if (allOnShelters(tiles, cells)) {
        goal = id;
      } else {
        {
          let k = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              k = k + 1n;
            } else {
}
            $forfirst = false;
            if (!((k < 4n))) {
              break;
            } else {
}
            const next = stepCells(tiles, here, cells, w, n, k);
            const code = stateCode(next, n, 0n);
            const known = hashMapGet(Int$whas$wHashKey, index, code);
            const nid = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return BigInt(states.length); }
    default: return $sw.value;
  }
}))(known);
            if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(known)) {
              const hn = estimate(dist, cnts, next);
              {
                const $x1 = states;
                const $x2 = next;
                $x1.push($x2);
              }
              {
                const $x1 = gOf;
                const $x2 = g + 1n;
                $x1.push($x2);
              }
              {
                const $x1 = hOf;
                const $x2 = hn;
                $x1.push($x2);
              }
              {
                const $x1 = parent;
                const $x2 = id;
                $x1.push($x2);
              }
              {
                const $x1 = via;
                const $x2 = k;
                $x1.push($x2);
              }
              {
                const $x1 = closed;
                const $x2 = false;
                $x1.push($x2);
              }
              {
                const $x1 = index;
                const $x2 = code;
                const $x3 = nid;
                $x1.set($x2, $x3);
              }
              if (hn >= 0n) {
                heapPush($sh16_queue, (g + 1n + hn) * slots + nid);
              } else {
}
            } else {
              if (g + 1n < arrayGetOr(gOf, nid, 0n) && !arrayGetOr(closed, nid, true)) {
                {
                  const $x1 = gOf;
                  const $x2 = nid;
                  const $x3 = g + 1n;
                  if ($x2 >= 0n && Number($x2) < $x1.length) {
                    $x1[Number($x2)] = $x3;
                  } else {
}
                }
                {
                  const $x1 = parent;
                  const $x2 = nid;
                  const $x3 = id;
                  if ($x2 >= 0n && Number($x2) < $x1.length) {
                    $x1[Number($x2)] = $x3;
                  } else {
}
                }
                {
                  const $x1 = via;
                  const $x2 = nid;
                  const $x3 = k;
                  if ($x2 >= 0n && Number($x2) < $x1.length) {
                    $x1[Number($x2)] = $x3;
                  } else {
}
                }
                heapPush($sh16_queue, (g + 1n + arrayGetOr(hOf, nid, 0n)) * slots + nid);
              } else {
}
            }
          }
        }
      }
    } else {
}
  }
  if (goal < 0n) {
    return None;
  } else {
}
  const best = arrayGetOr(gOf, goal, 0n);
  let plan = Nil;
  let at = goal;
  while (true) {
    if (!((at > 0n))) {
      break;
    } else {
}
    plan = Cons(dirOf(arrayGetOr(via, at, 0n)), plan);
    at = arrayGetOr(parent, at, 0n);
  }
  const num = nats(w + hgt);
  const posOf = arrayFill(n, MkPos(Z, Z));
  {
    let u = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        u = u + 1n;
      } else {
}
      $forfirst = false;
      if (!((u < n))) {
        break;
      } else {
}
      {
        const x = MkPos(arrayGetOr(num, ((($a) => w === 0n ? 0n : $a / w))(u), Z), arrayGetOr(num, ((($a) => w === 0n ? 0n : $a % w))(u), Z));
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(posOf, u, x);
      }
    }
  }
  const chosen = [];
  const $sh27_total = BigInt(states.length);
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < $sh27_total))) {
        break;
      } else {
}
      if (arrayGetOr(closed, i, false) && arrayGetOr(gOf, i, 0n) + arrayGetOr(hOf, i, 0n) < best) {
        {
          const $x1 = chosen;
          const $x2 = i;
          $x1.push($x2);
        }
      } else {
}
    }
  }
  const order = inCodeOrder(states, chosen, lengthAcc(start, 0n), n);
  const vals = arrayFill(best + 1n, BZ);
  let v = BZ;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= best))) {
        break;
      } else {
}
      {
        const $x1 = vals;
        const $x2 = i;
        const $x3 = v;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      v = inc(v);
    }
  }
  const items = [];
  const count = BigInt(order.length);
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < count))) {
        break;
      } else {
}
      const i = arrayGetOr(order, j, 0n);
      const key = toPositions(posOf, arrayGetOr(states, i, Nil));
      {
        const x = MkTabItem(codeFrom(key, 0n), key, arrayGetOr(vals, best - arrayGetOr(gOf, i, 0n), BZ));
        ((($x1, $x2) => {
  $x1.push($x2);
}))(items, x);
      }
    }
  }
  return Some(MkFound(plan, tabFromSorted(items)));
}

function cellsOf(st, w) {
  let back = Nil;
  {
    let $forcur = st;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const p = $forcur.head;
      $forcur = $forcur.tail;
      {
        back = Cons(natToIntAcc(p.r, 0n) * w + natToIntAcc(p.c, 0n), back);
      }
    }
  }
  let res = Nil;
  {
    let $forcur = back;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const u = $forcur.head;
      $forcur = $forcur.tail;
      {
        res = Cons(u, res);
      }
    }
  }
  return res;
}

function part2$m$solveOne(m, budget) {
  const w = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return 0n; }
    default: { let row = $sw.head; return lengthAcc(row, 0n); }
  }
}))(m);
  const hgt = lengthAcc(m, 0n);
  const tiles = flatten(m, w * hgt);
  const found = search(tiles, w, w * hgt);
  const h = heightRows(found.level, w, hgt);
  const lt = lettering(tiles, w, hgt);
  const $sh8_fits = lettersOk(m, lt.rows);
  const cn = $sh8_fits ? lt.rows : noCounts(m);
  const cnts = $sh8_fits ? lt.ints : arrayFill(4n * w * hgt, 0n);
  const $s = astar(tiles, found.dist, cnts, w, hgt, cellsOf(whereFrom(isStart, Z, m), w), budget);
  switch ($s.tag) {
    case "None": { return None; }
    default: { let f = $s.value; return part2$m$certify(m, h, cn, f.table, f.plan); }
  }
}

function part2$m$solveAll(ms, budget) {
  {
    const $s = ms;
    if ($s.tag === "Nil") {
      return Some(part2$m$NoMore);
    } else {
      {
        const m = $s.head;
        const rest = $s.tail;
        const one = part2$m$solveOne(m, budget);
        const others = part2$m$solveAll(rest, budget);
        const $s$1 = one;
        switch ($s$1.tag) {
          case "None": { return None; }
          default: { const $s$2 = others; switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(part2$m$Then($s$1.value, $s$2.value));
} }
        }
      }
    }
  }
}

function part2$m$count(a) {
  return natToIntAcc(lengthNat(a.plan), 0n);
}

function part2$m$product(as) {
  const $s = as;
  switch ($s.tag) {
    case "part2.NoMore": { return 1n; }
    default: return part2$m$count($s.a) * part2$m$product($s.rest);
  }
}

const twoTiles = Cons(Cons(Start, Cons(Start, Cons(Shelter, Cons(Shelter, Nil)))), Nil);

const none4 = MkCounts(Z, Z, Z, Z);

const twoAnswer = part2$m$MkAnswer(Cons(Right, Cons(Right, Cons(Right, Nil))));

const part2$m$corridorAnswer = part2$m$MkAnswer(Cons(Right, Cons(Right, Cons(Right, Nil))));

const columnAnswer = part2$m$MkAnswer(Cons(Down, Nil));

function part2$m$main() {
  const given = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day10/input";
  }
}))(given);
  const budget = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { let b = $sw.head; return parseIntStr(b); }
    default: return 300000n;
  }
} }
    default: return 300000n;
  }
}))(given);
  const read = readText(path);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read);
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
  {
    const $s = parseRegions(txt);
    if ($s.tag === "None") {
      console.log(typeof "refused: a region is not a rectangle of the four tile characters" === "bigint" ? "refused: a region is not a rectangle of the four tile characters".toString() : "refused: a region is not a rectangle of the four tile characters");
      return {};
    } else {
      {
        const ms = $s.value;
        ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: no certificate (a robot can't reach a shelter, the search gave up, or a test failed)"; }
    default: { let as = $sw.value; return showInt(part2$m$product(as)); }
  }
}))(part2$m$solveAll(ms, budget)));
        return {};
      }
    }
  }
}
part2$m$main();
