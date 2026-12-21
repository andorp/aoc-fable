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
const KeyString = { tag: "KeyString" };

const MkListed = (i) => ({ tag: "MkListed", i });

const BE = { tag: "BE" };
const B0 = (rest) => ({ tag: "B0", rest });
const B1 = (rest) => ({ tag: "B1", rest });

const NEnd = { tag: "NEnd" };
const NCons = (letter, rest) => ({ tag: "NCons", letter, rest });

const MkPos = (x, y) => ({ tag: "MkPos", x, y });

const Up = (by) => ({ tag: "Up", by });
const Down = (by) => ({ tag: "Down", by });

const At = (n, p) => ({ tag: "At", n, p });
const part1$m$From = (n, dx, dy, m) => ({ tag: "part1.From", n, dx, dy, m });
const Between = (n, a, b) => ({ tag: "Between", n, a, b });

const MkPair2 = (x, y) => ({ tag: "MkPair2", x, y });

const RAt = (n, x, y) => ({ tag: "RAt", n, x, y });
const RFrom = (n, dx, dy, m) => ({ tag: "RFrom", n, dx, dy, m });
const RBetween = (n, a, b) => ({ tag: "RBetween", n, a, b });

const MkLine = (raw, ins) => ({ tag: "MkLine", raw, ins });

const Leaf = { tag: "Leaf" };
const Node = (left, key, val, right) => ({ tag: "Node", left, key, val, right });

const MkItem = (key, val) => ({ tag: "MkItem", key, val });

const MkTerm = (n, plus, minus) => ({ tag: "MkTerm", n, plus, minus });

const MkEntry = (i, p, q) => ({ tag: "MkEntry", i, p, q });

const part2$m$MkAnswer = (v) => ({ tag: "part2.MkAnswer", v });

const MkRat = (num, den) => ({ tag: "MkRat", num, den });

const MkElim = (piv, order, clash) => ({ tag: "MkElim", piv, order, clash });

const MkSystem = (ids, names, lhs, rx, ry) => ({ tag: "MkSystem", ids, names, lhs, rx, ry });

const MkWeights = (w, scale) => ({ tag: "MkWeights", w, scale });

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

function abs(n) {
  return n < 0n ? 0n - n : n;
}

function gcd(a, b) {
  const $cse0 = abs(b);
  return gcdGo(abs(a), $cse0, $cse0);
}

function gcdGo($p0, $p1, $p2) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let fuel = $p2;
    if (b <= 0n || fuel <= 0n) {
      return a;
    } else {
      $p0 = b;
      $p1 = b === 0n ? 0n : a % b;
      $p2 = fuel - 1n;
      continue;
    }
  }
}

function lcm(a, b) {
  return a === 0n || b === 0n ? 0n : abs(idiv(a * b, gcd(a, b)));
}

function stringCodeAt(s, i) {
  return i >= 0n && Number(i) < s.length ? Some(BigInt(s.charCodeAt(Number(i)))) : None;
}

function stringFromCode(c) {
  return c >= 0n && c <= 65535n ? Some(String.fromCharCode(Number(c))) : None;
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

const Int$whas$wHashKey = { keyIs: () => KeyInt };

const String$whas$wHashKey = { keyIs: () => KeyString };

function hashMapHas($d$HashKey$K, m, k) {
  return m.has(k) ? (((v) => true))(m.get(k)) : false;
}

function hashMapGet($d$HashKey$K, m, k) {
  return m.has(k) ? Some(m.get(k)) : None;
}

function hashMapGetOr($d$HashKey$K, m, k, d) {
  return m.has(k) ? m.get(k) : d;
}

function hashMapSet($d$HashKey$K, m, k, v) {
  {
    const $x1 = m;
    const $x2 = k;
    const $x3 = v;
    $x1.set($x2, $x3);
    return undefined;
  }
}

function hashMapKeys($d$HashKey$K, m) {
  const xs = ((($x1, $x2, $x3) => {
  let $x4 = $x2;
  $x1.forEach(($x5, $x6) => {
  $x4 = $x3($x4, $x6);
});
  return $x4;
}))(m, Nil, (acc, k) => Cons(k, acc));
  return reverseOnto(xs, Nil);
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

function both(a, b) {
  return a ? b : false;
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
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

function listedAll($p0, $p1) {
  while (true) {
    let t = $p0;
    let acc = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let i = $v.head; let rest = $v.tail; $p0 = rest; $p1 = Cons(MkListed(i), acc); continue; }
    }
  }
}

function toInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BE": { return 0n; }
    case "B0": { return 2n * toInt($s.rest); }
    default: return 2n * toInt($s.rest) + 1n;
  }
}

function bitsEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BE": { let $v1 = b; switch ($v1.tag) {
  case "BE": { return true; }
  case "B0":
  default: return false;
} }
      case "B0": { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { return false; }
  case "B0": { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
  default: return false;
} }
      default: { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE":
  case "B0": { return false; }
  default: { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(r) {
  const $s = r;
  switch ($s.tag) {
    case "BE": { return BE; }
    case "B0":
    default: return B0(r);
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd(r) {
  return B1(r);
}

function succ($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "BE": { let $b = B1(BE); if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      case "B0": { let $b = B1($v.rest); if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let x = $v.rest; let $n = B0(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = x; continue; }
    }
  }
}

function add($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let c = $p2;
    let $v = a;
    switch ($v.tag) {
      case "BE": { if (c) {
  let $b = succ(b);
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $b = b;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
      case "B0": { let x = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { if (c) {
  let $b = succ(a);
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.rest; if (c) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} else {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, false));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
  default: { let y = $v1.rest; if (c) {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, true));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
} }
      default: { let x = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { if (c) {
  let $b = succ(a);
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $b = a;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
  case "B0": { let y = $v1.rest; if (c) {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, true));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = false;
  continue;
} }
  default: { let y = $v1.rest; if (c) {
  let $n = B1(undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.rest = $n;
  }
  $t = $n;
  $p0 = x;
  $p1 = y;
  $p2 = true;
  continue;
} else {
  let $b = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl(add(x, y, true));
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} }
} }
    }
  }
}

function mapB(f, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(f($s.value));
  }
}

function pred(a) {
  const $s = a;
  switch ($s.tag) {
    case "BE": { return None; }
    case "B0": { return mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, pred($s.rest)); }
    default: return Some($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl($s.rest));
  }
}

function sub(x, m, b) {
  const $s = m;
  switch ($s.tag) {
    case "BE": { return b ? pred(x) : Some(x); }
    case "B0": { let y = $s.rest; const $s$1 = x; switch ($s$1.tag) {
  case "BE": { return None; }
  case "B0": { let u = $s$1.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, true)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, false)); }
  default: { let u = $s$1.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, false)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, false)); }
} }
    default: { let y = $s.rest; const $s$1 = x; switch ($s$1.tag) {
  case "BE": { return None; }
  case "B0": { let u = $s$1.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, true)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, true)); }
  default: { let u = $s$1.rest; return b ? mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$odd, sub(u, y, true)) : mapB($n$d$n$d$d$n$d$n$d$dlib$dbits$m$dbl, sub(u, y, false)); }
} }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dbits$m$half(w) {
  const $s = w;
  switch ($s.tag) {
    case "BE": { return Some(BE); }
    case "B0": { return Some($s.rest); }
    default: return None;
  }
}

function bitsOfFuel($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let fuel = $p1;
    let $v = fuel;
    switch ($v.tag) {
      case "Z": { let $b = BE; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let f = $v.pred; if (v === 0n) {
  let $b = BE;
  if ($t === undefined) {
    return $b;
  } else {
    $t.rest = $b;
    return $h;
  }
} else {
  if (v % 2n === 1n) {
    let $n = B1(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.rest = $n;
    }
    $t = $n;
    $p0 = v / 2n;
    $p1 = f;
    continue;
  } else {
    let $n = B0(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.rest = $n;
    }
    $t = $n;
    $p0 = v / 2n;
    $p1 = f;
    continue;
  }
} }
    }
  }
}

const fuel64 = intToNat(64n);

function bitsOf(v) {
  return v < 0n ? None : readsAs(v, bitsOfFuel(v, fuel64));
}

function readsAs(v, b) {
  return toInt(b) === v ? Some(b) : None;
}

function bitsCmp($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BE": { let $v1 = b; switch ($v1.tag) {
  case "BE": { return 0n; }
  case "B0":
  default: return -1n;
} }
      case "B0": { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE": { return 1n; }
  case "B0": { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
  default: return -1n;
} }
      default: { let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "BE":
  case "B0": { return 1n; }
  default: { let s = $v1.rest; $p0 = r; $p1 = s; continue; }
} }
    }
  }
}

const fuel5 = intToNat(5n);

function nameEq(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "NEnd": { const $s$1 = b; switch ($s$1.tag) {
  case "NEnd": { return true; }
  default: return false;
} }
    default: { let k = $s.letter; const $s$1 = b; switch ($s$1.tag) {
  case "NEnd": { return false; }
  default: { let l = $s$1.letter; const a$1 = bitsEq(k, l); const b$1 = nameEq($s.rest, $s$1.rest); return a$1 ? b$1 : false; }
} }
  }
}

function posEq(a, b) {
  return both(bitsEq(a.x, b.x), bitsEq(a.y, b.y));
}

function move(x, d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Some(add(x, $s.by, false)); }
    default: return sub(x, $s.by, false);
  }
}

function part1$m$shift(q, dx, dy) {
  const $s = move(q.x, dx);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = move(q.y, dy); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkPos($s.value, $s$1.value));
} }
  }
}

function halfway(a, b) {
  const $s = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$half(add(a.x, b.x, false));
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $n$d$n$d$d$n$d$n$d$dlib$dbits$m$half(add(a.y, b.y, false)); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkPos($s.value, $s$1.value));
} }
  }
}

function pt(x, y) {
  return MkPos(bitsOfFuel(x, fuel64), bitsOfFuel(y, fuel64));
}

function holds(o, p) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return posEq($s.value, p);
  }
}

const shovel = lettersOf(stringSplit("SHOVEL", ""));

function lettersOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { let $b = NEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $n = NCons(bitsOfFuel(((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let k = $sw.value; return k >= 65n && k <= 90n ? k - 64n : 0n; }
  }
}))(stringCodeAt(c, 0n)), fuel5), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function nameText(n) {
  const $s = n;
  switch ($s.tag) {
    case "NEnd": { return ""; }
    default: return ((($sw) => {
  switch ($sw.tag) {
    case "None": { return "?"; }
    default: return $sw.value;
  }
}))(stringFromCode(toInt($s.letter) + 64n)) + nameText($s.rest);
  }
}

function parseName(s) {
  return !((BigInt(s.length) === 0n)) && capitals(stringSplit(s, "")) && String$whas$wEq.eq(nameText(lettersOf(stringSplit(s, ""))), s) ? Some(lettersOf(stringSplit(s, ""))) : None;
}

function capitals($p0) {
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let c = $v.head; let rest = $v.tail; if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let k = $sw.value; return k >= 65n && k <= 90n; }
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

function signed(s) {
  const $s = stringSplit(s, "");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let c = $s.head; let rest = $s.tail; return String$whas$wEq.eq(c, "+") ? $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(joinWith("", rest)) : String$whas$wEq.eq(c, "-") ? negOpt($n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(joinWith("", rest))) : None; }
  }
}

function negOpt(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(0n - $s.value);
  }
}

function pairOf(s, one) {
  const $s = stringSplit(s, ",");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let a = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let b = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Cons": { return None; }
  default: { const $s$3 = one(a); switch ($s$3.tag) {
  case "None": { return None; }
  default: { const $s$4 = one(b); switch ($s$4.tag) {
  case "None": { return None; }
  default: return Some(MkPair2($s$3.value, $s$4.value));
} }
} }
} }
} }
  }
}

function offsetOf(v) {
  return v < 0n ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let k = $sw.value; return Some(Down(k)); }
  }
}))(bitsOf(0n - v)) : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let k = $sw.value; return Some(Up(k)); }
  }
}))(bitsOf(v));
}

function rawOf(ws) {
  const $s = ws;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let w0 = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: return !String$whas$wEq.eq($s$1.head, "is") ? None : ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let w2 = $sw.head; let r2 = $sw.tail; {
  const $sw = r2;
  switch ($sw.tag) {
    case "Nil": { return None; }
    default: { let w3 = $sw.head; let r3 = $sw.tail; {
  const $sw = r3;
  switch ($sw.tag) {
    case "Nil": { return String$whas$wEq.eq(w2, "at") ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let v = $sw.value; return Some(RAt(w0, v.x, v.y)); }
  }
}))(pairOf(w3, $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned)) : None; }
    default: { let w4 = $sw.head; let r4 = $sw.tail; {
  const $sw = r4;
  switch ($sw.tag) {
    case "Nil": { return String$whas$wEq.eq(w3, "from") ? ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let v = $sw.value; return Some(RFrom(w0, v.x, v.y, w4)); }
  }
}))(pairOf(w2, signed)) : None; }
    default: { let w5 = $sw.head; let r5 = $sw.tail; {
  const $sw = r5;
  switch ($sw.tag) {
    case "Nil": { return String$whas$wEq.eq(w2, "between") && String$whas$wEq.eq(w4, "and") ? Some(RBetween(w0, w3, w5)) : None; }
    default: return None;
  }
} }
  }
} }
  }
} }
  }
} }
  }
}))($s$1.tail);
} }
  }
}

function instrOf(r) {
  const $s = r;
  switch ($s.tag) {
    case "RAt": { let n = $s.n; let x = $s.x; const $s$1 = parseName(n); switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = bitsOf(x); switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = bitsOf($s.y); switch ($s$3.tag) {
  case "None": { return None; }
  default: return Some(At($s$1.value, MkPos($s$2.value, $s$3.value)));
} }
} }
} }
    case "RFrom": { let n = $s.n; let dx = $s.dx; let dy = $s.dy; const $s$1 = parseName(n); switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = parseName($s.m); switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = offsetOf(dx); switch ($s$3.tag) {
  case "None": { return None; }
  default: { const $s$4 = offsetOf(dy); switch ($s$4.tag) {
  case "None": { return None; }
  default: return Some(part1$m$From($s$1.value, $s$3.value, $s$4.value, $s$2.value));
} }
} }
} }
} }
    default: { let n = $s.n; let a = $s.a; const $s$1 = parseName(n); switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = parseName(a); switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = parseName($s.b); switch ($s$3.tag) {
  case "None": { return None; }
  default: return Some(Between($s$1.value, $s$2.value, $s$3.value));
} }
} }
} }
  }
}

function lineOf(s) {
  const $s = rawOf(stringSplit(s, " "));
  switch ($s.tag) {
    case "None": { return None; }
    default: { let r = $s.value; const $s$1 = instrOf(r); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkLine(r, $s$1.value));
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
  let $v1 = lineOf(trimEnd(trimStart(s)));
  switch ($v1.tag) {
    case "None": { return None; }
    default: { let l = $v1.value; $p0 = rest; $p1 = Cons(l, acc); continue; }
  }
} }
    }
  }
}

function instrs($p0, $p1) {
  while (true) {
    let ls = $p0;
    let acc = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return reverseOnto(acc, Nil); }
      default: { let l = $v.head; let rest = $v.tail; $p0 = rest; $p1 = Cons(l.ins, acc); continue; }
    }
  }
}

function idOf(ids, names, s) {
  {
    const $s = hashMapGet(String$whas$wHashKey, ids, s);
    if ($s.tag === "Some") {
      return $s.value;
    } else {
      {
        const k = BigInt(names.length);
        hashMapSet(String$whas$wHashKey, ids, s, k);
        {
          const $x1 = names;
          const $x2 = s;
          $x1.push($x2);
        }
        return k;
      }
    }
  }
}

function nameCmp($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "NEnd": { let $v1 = b; switch ($v1.tag) {
  case "NEnd": { return 0n; }
  default: return -1n;
} }
      default: { let k = $v.letter; let r = $v.rest; let $v1 = b; switch ($v1.tag) {
  case "NEnd": { return 1n; }
  default: { let l = $v1.letter; let s = $v1.rest; if (bitsCmp(k, l) !== 0n) {
  return bitsCmp(k, l);
} else {
  $p0 = r;
  $p1 = s;
  continue;
} }
} }
    }
  }
}

function entry($p0, $p1) {
  while (true) {
    let t = $p0;
    let n = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Leaf": { return None; }
      default: { let l = $v.left; let key = $v.key; let v = $v.val; let r = $v.right; if (nameCmp(n, key) < 0n) {
  $p0 = l;
  $p1 = n;
  continue;
} else {
  if (nameCmp(n, key) > 0n) {
    $p0 = r;
    $p1 = n;
    continue;
  } else {
    return Some(v);
  }
} }
    }
  }
}

function pointIn(t, n) {
  const $s = entry(t, n);
  switch ($s.tag) {
    case "None": { return None; }
    default: return $s.value;
  }
}

function build(items, lo, hi) {
  if (lo >= hi) {
    return Leaf;
  } else {
}
  const mid = ((lo + hi)) / 2n;
  {
    const $s = arrayGetOr(items, mid, MkItem(NEnd, None));
    {
      return Node(build(items, lo, mid), $s.key, $s.val, build(items, mid + 1n, hi));
    }
  }
}

function fits(w, i) {
  const $s = i;
  switch ($s.tag) {
    case "At": { return posEq(w($s.n), $s.p); }
    case "part1.From": { return holds(part1$m$shift(w($s.m), $s.dx, $s.dy), w($s.n)); }
    default: return holds(halfway(w($s.a), w($s.b)), w($s.n));
  }
}

function termsOf(i) {
  const $s = i;
  switch ($s.tag) {
    case "At": { return Cons(MkTerm($s.n, S(Z), Z), Nil); }
    case "part1.From": { let n = $s.n; const $cse0 = S(Z); return Cons(MkTerm(n, $cse0, Z), Cons(MkTerm($s.m, Z, $cse0), Nil)); }
    default: { let n = $s.n; let a = $s.a; const $cse0 = S(Z); return Cons(MkTerm(n, S($cse0), Z), Cons(MkTerm(a, Z, $cse0), Cons(MkTerm($s.b, Z, $cse0), Nil))); }
  }
}

function reduce($p0, $p1, $p2) {
  while (true) {
    let n = $p0;
    let a = $p1;
    let b = $p2;
    let $v = a;
    switch ($v.tag) {
      case "Z": { return MkTerm(n, Z, b); }
      default: { let i = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { return MkTerm(n, a, Z); }
  default: { let j = $v1.pred; $p0 = n; $p1 = i; $p2 = j; continue; }
} }
    }
  }
}

function insertAt($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let a = $p1;
    let b = $p2;
    let acc = $p3;
    let $v = acc;
    switch ($v.tag) {
      case "Nil": { let $b = Cons(MkTerm(n, a, b), Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let rest = $v.tail; let $v1 = h; {
  let m = $v1.n;
  let c = $v1.plus;
  let d = $v1.minus;
  if (nameEq(m, n)) {
    let $b = keep(reduce(m, natAdd(c, a), natAdd(d, b)), rest);
    if ($t === undefined) {
      return $b;
    } else {
      $t.tail = $b;
      return $h;
    }
  } else {
    let $n = Cons(h, undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.tail = $n;
    }
    $t = $n;
    $p0 = n;
    $p1 = a;
    $p2 = b;
    $p3 = rest;
    continue;
  }
} }
    }
  }
}

function keep(t, rest) {
  const $s = t.plus;
  switch ($s.tag) {
    case "Z": { const $s$1 = t.minus; switch ($s$1.tag) {
  case "Z": { return rest; }
  default: return Cons(t, rest);
} }
    default: return Cons(t, rest);
  }
}

function insertTerm(t, acc) {
  return insertAt(t.n, t.plus, t.minus, acc);
}

function scaleTerm(p, q, t) {
  const a = t.plus;
  const b = t.minus;
  return MkTerm(t.n, natAdd(natMul(p, a), natMul(q, b)), natAdd(natMul(p, b), natMul(q, a)));
}

function addAll($p0, $p1, $p2, $p3) {
  while (true) {
    let p = $p0;
    let q = $p1;
    let ts = $p2;
    let acc = $p3;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let t = $v.head; let rest = $v.tail; $p0 = p; $p1 = q; $p2 = rest; $p3 = insertTerm(scaleTerm(p, q, t), acc); continue; }
    }
  }
}

function fitsAll($p0, $p1) {
  while (true) {
    let w = $p0;
    let es = $p1;
    let $v = es;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let e = $v.head; let rest = $v.tail; let $v1 = e; {
  let i = $v1.i;
  if (fits(w, i)) {
    $p0 = w;
    $p1 = rest;
    continue;
  } else {
    return false;
  }
} }
    }
  }
}

function combine($p0, $p1) {
  while (true) {
    let es = $p0;
    let acc = $p1;
    let $v = es;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let e = $v.head; let rest = $v.tail; let $v1 = e; {
  let i = $v1.i;
  let p = $v1.p;
  let q = $v1.q;
  $p0 = rest;
  $p1 = addAll(p, q, termsOf(i), acc);
  continue;
} }
    }
  }
}

function onlyAt($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let c = $p1;
    let ts = $p2;
    let $v = ts;
    switch ($v.tag) {
      case "Nil": { return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(c, Z); }
      default: { let t = $v.head; let rest = $v.tail; let $v1 = t; {
  let n = $v1.n;
  let a = $v1.plus;
  let b = $v1.minus;
  if ($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(a, b)) {
    $p0 = x;
    $p1 = c;
    $p2 = rest;
    continue;
  } else {
    return both(nameEq(n, x), both($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(b, Z), (((a) => (((b) => a ? b : false))(onlyAt(x, Z, rest))))($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(a, c))));
  }
} }
    }
  }
}

function part2$m$coordinates(a) {
  return showInt(toInt(a.v.x)) + ("," + showInt(toInt(a.v.y)));
}

function letter(k) {
  return NCons(bitsOfFuel(k, fuel5), NEnd);
}

const exA = letter(1n);

const exB = letter(2n);

const exC = letter(3n);

const exX = letter(24n);

const exIns = Cons(At(exA, pt(10n, 4n)), Cons(Between(exB, exA, exC), Cons(part1$m$From(exC, Up(bitsOfFuel(6n, fuel64)), Up(bitsOfFuel(2n, fuel64)), exB), Cons(Between(exX, exC, exA), Nil))));

const exEntries = ((($cse1) => ((($cse0) => Cons(MkEntry(At(exA, pt(10n, 4n)), $cse0, Z), Cons(MkEntry(Between(exB, exA, exC), $cse1, Z), Cons(MkEntry(part1$m$From(exC, Up(bitsOfFuel(6n, fuel64)), Up(bitsOfFuel(2n, fuel64)), exB), $cse0, Z), Cons(MkEntry(Between(exX, exC, exA), $cse1, Z), Nil))))))(S($cse1))))(S(Z));

const exAnswer = part2$m$MkAnswer(pt(16n, 6n));

function rat(n, d) {
  return ratBy(d < 0n ? 0n - n : n, d < 0n ? 0n - d : d, gcd(n, d));
}

function ratBy(n, d, g) {
  return g === 0n ? MkRat(0n, 1n) : MkRat(g === 0n ? 0n : n / g, g === 0n ? 0n : d / g);
}

function ratSub(a, b) {
  return rat(a.num * b.den - b.num * a.den, a.den * b.den);
}

function ratMul(a, b) {
  return rat(a.num * b.num, a.den * b.den);
}

function ratDiv(a, b) {
  return rat(a.num * b.den, a.den * b.num);
}

const ratZero = MkRat(0n, 1n);

function store(d, k, v) {
  if (v.num === 0n) {
    const gone = d.delete(k);
    return {};
  } else {
}
  {
    const $x1 = d;
    const $x2 = k;
    const $x3 = v;
    $x1.set($x2, $x3);
  }
  return {};
}

function bump(d, k, v) {
  return store(d, k, ratSub(hashMapGetOr(Int$whas$wHashKey, d, k, ratZero), MkRat(0n - v, 1n)));
}

function axpy(d, c, r) {
  {
    let $forcur = hashMapKeys(Int$whas$wHashKey, r);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        store(d, k, ratSub(hashMapGetOr(Int$whas$wHashKey, d, k, ratZero), ratMul(c, hashMapGetOr(Int$whas$wHashKey, r, k, ratZero))));
      }
    }
  }
}

function copyRow(r) {
  const d = new Map();
  {
    let $forcur = hashMapKeys(Int$whas$wHashKey, r);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const v = hashMapGetOr(Int$whas$wHashKey, r, k, ratZero);
          ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(d, k, v);
        }
      }
    }
  }
  return d;
}

function choosePivot(d, fills) {
  let best = -1n;
  let unit = false;
  let fill = 0n;
  {
    let $forcur = hashMapKeys(Int$whas$wHashKey, d);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (k >= 0n) {
          const c = hashMapGetOr(Int$whas$wHashKey, d, k, ratZero);
          const u = c.den === 1n && (c.num === 1n || c.num === -1n);
          const f = hashMapGetOr(Int$whas$wHashKey, fills, k, 0n);
          if (best < 0n || u && !unit || (u ? unit : !unit) && (f < fill || f === fill && k < best)) {
            best = k;
            unit = u;
            fill = f;
          } else {
}
        } else {
}
      }
    }
  }
  return best;
}

function use(uses, fills, k, u) {
  {
    const v = Cons(u, hashMapGetOr(Int$whas$wHashKey, uses, k, Nil));
    ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(uses, k, v);
  }
  {
    const v = hashMapGetOr(Int$whas$wHashKey, fills, k, 0n) + 1n;
    ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(fills, k, v);
  }
}

function eliminate(rows) {
  const piv = new Map();
  const uses = new Map();
  const fills = new Map();
  const order = [];
  let clash = 0n;
  const n = BigInt(rows.length);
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
        const $s = arrayGet(rows, i);
        if ($s.tag === "None") {
} else {
          {
            const row = $s.value;
            const d = copyRow(row);
            {
              let $forcur = hashMapKeys(Int$whas$wHashKey, row);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const v = $forcur.head;
                $forcur = $forcur.tail;
                {
                  if (v >= 0n) {
                    {
                      const $s = hashMapGet(Int$whas$wHashKey, piv, v);
                      if ($s.tag === "None") {
} else {
                        {
                          const pr = $s.value;
                          {
                            const $s = hashMapGet(Int$whas$wHashKey, d, v);
                            if ($s.tag === "None") {
} else {
                              {
                                const c = $s.value;
                                axpy(d, c, pr);
                              }
                            }
                          }
                        }
                      }
                    }
                  } else {
}
                }
              }
            }
            const $sh10_pick = choosePivot(d, fills);
            if ($sh10_pick < 0n) {
              {
                const $s = hashMapKeys(Int$whas$wHashKey, d);
                if ($s.tag === "Nil") {
} else {
                  {
                    clash = clash + 1n;
                  }
                }
              }
            } else {
              const c = hashMapGetOr(Int$whas$wHashKey, d, $sh10_pick, ratZero);
              {
                let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const k = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    {
                      const v = ratDiv(hashMapGetOr(Int$whas$wHashKey, d, k, ratZero), c);
                      ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(d, k, v);
                    }
                  }
                }
              }
              {
                let $forcur = hashMapGetOr(Int$whas$wHashKey, uses, $sh10_pick, Nil);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const u = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    {
                      const $s = hashMapGet(Int$whas$wHashKey, piv, u);
                      if ($s.tag === "None") {
} else {
                        {
                          const pr = $s.value;
                          {
                            const $s = hashMapGet(Int$whas$wHashKey, pr, $sh10_pick);
                            if ($s.tag === "None") {
} else {
                              {
                                const cc = $s.value;
                                {
                                  let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                                  while (true) {
                                    if ($forcur.tag === "Nil") {
                                      break;
                                    } else {
}
                                    const k = $forcur.head;
                                    $forcur = $forcur.tail;
                                    {
                                      if (k >= 0n && !hashMapHas(Int$whas$wHashKey, pr, k)) {
                                        use(uses, fills, k, u);
                                      } else {
}
                                    }
                                  }
                                }
                                axpy(pr, cc, d);
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
              {
                let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const k = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    if (k >= 0n && k !== $sh10_pick) {
                      use(uses, fills, k, $sh10_pick);
                    } else {
}
                  }
                }
              }
              {
                const $x1 = piv;
                const $x2 = $sh10_pick;
                const $x3 = d;
                $x1.set($x2, $x3);
              }
              {
                const $x1 = order;
                const $x2 = $sh10_pick;
                $x1.push($x2);
              }
            }
          }
        }
      }
    }
  }
  return MkElim(piv, order, clash);
}

function systemOf(raws) {
  const ids = new Map();
  const names = [];
  const n = BigInt(raws.length);
  const lhs = [];
  const rx = arrayFill(n, 0n);
  const ry = arrayFill(n, 0n);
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
      const d = new Map();
      {
        const $s = arrayGetOr(raws, k, RAt("", 0n, 0n));
        if ($s.tag === "RAt") {
          const t = $s.n;
          const x = $s.x;
          const y = $s.y;
          bump(d, idOf(ids, names, t), 1n);
          {
            const $x1 = rx;
            const $x2 = k;
            const $x3 = x;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          {
            const $x1 = ry;
            const $x2 = k;
            const $x3 = y;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
        } else {
          if ($s.tag === "RFrom") {
            const t = $s.n;
            const dx = $s.dx;
            const dy = $s.dy;
            const m = $s.m;
            bump(d, idOf(ids, names, t), 1n);
            bump(d, idOf(ids, names, m), -1n);
            {
              const $x1 = rx;
              const $x2 = k;
              const $x3 = dx;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            {
              const $x1 = ry;
              const $x2 = k;
              const $x3 = dy;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
          } else {
            {
              const t = $s.n;
              const a = $s.a;
              const b = $s.b;
              bump(d, idOf(ids, names, t), 2n);
              bump(d, idOf(ids, names, a), -1n);
              bump(d, idOf(ids, names, b), -1n);
            }
          }
        }
      }
      {
        const $x1 = lhs;
        const $x2 = d;
        $x1.push($x2);
      }
    }
  }
  return MkSystem(ids, names, lhs, rx, ry);
}

function weightsFor(sys, x) {
  const n = BigInt(sys.lhs.length);
  const $sh3_count = BigInt(sys.names.length);
  const cols = [];
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < $sh3_count))) {
        break;
      } else {
}
      {
        const x = new Map();
        ((($x1, $x2) => {
  $x1.push($x2);
}))(cols, x);
      }
    }
  }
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
        const $s = arrayGet(sys.lhs, i);
        if ($s.tag === "None") {
} else {
          {
            const d = $s.value;
            {
              let $forcur = hashMapKeys(Int$whas$wHashKey, d);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const k = $forcur.head;
                $forcur = $forcur.tail;
                {
                  {
                    const $s = arrayGet(cols, k);
                    if ($s.tag === "None") {
} else {
                      {
                        const col = $s.value;
                        hashMapSet(Int$whas$wHashKey, col, i, hashMapGetOr(Int$whas$wHashKey, d, k, ratZero));
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  {
    const m = arrayGetOr(cols, x, new Map());
    ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(m, -1n, MkRat(1n, 1n));
  }
  const e = eliminate(cols);
  if (e.clash > 0n) {
    return None;
  } else {
}
  let scale = 1n;
  {
    let $forcur = arrayToList(e.order);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const v = $forcur.head;
      $forcur = $forcur.tail;
      {
        scale = lcm(scale, rhsOf(e, v, -1n).den);
      }
    }
  }
  const w = arrayFill(n, 0n);
  {
    let $forcur = arrayToList(e.order);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const v = $forcur.head;
      $forcur = $forcur.tail;
      {
        const r = rhsOf(e, v, -1n);
        {
          const $x1 = w;
          const $x2 = v;
          const $x3 = r.num * ((($a, $b) => $b === 0n ? 0n : $a / $b))(scale, r.den);
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
      }
    }
  }
  return Some(MkWeights(w, scale));
}

function rhsOf(e, v, key) {
  {
    const $s = hashMapGet(Int$whas$wHashKey, e.piv, v);
    if ($s.tag === "None") {
      return ratZero;
    } else {
      {
        return hashMapGetOr(Int$whas$wHashKey, $s.value, key, ratZero);
      }
    }
  }
}

function valueOf(e, v, key, f) {
  {
    const $s = hashMapGet(Int$whas$wHashKey, e.piv, v);
    if ($s.tag === "None") {
      return arrayGetOr(f, v, ratZero);
    } else {
      {
        const row = $s.value;
        let acc = hashMapGetOr(Int$whas$wHashKey, row, key, ratZero);
        {
          let $forcur = hashMapKeys(Int$whas$wHashKey, row);
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const k = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (k >= 0n && k !== v) {
                acc = ratSub(acc, ratMul(hashMapGetOr(Int$whas$wHashKey, row, k, ratZero), arrayGetOr(f, k, ratZero)));
              } else {
}
            }
          }
        }
        return acc;
      }
    }
  }
}

function fractional(e, key, f) {
  let bad = -1n;
  {
    let $forcur = arrayToList(e.order);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const v = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (bad < 0n && valueOf(e, v, key, f).den !== 1n) {
          bad = v;
        } else {
}
      }
    }
  }
  return bad;
}

function lever(e, v) {
  let g = -1n;
  {
    const $s = hashMapGet(Int$whas$wHashKey, e.piv, v);
    if ($s.tag === "None") {
      return g;
    } else {
      {
        const row = $s.value;
        {
          let $forcur = hashMapKeys(Int$whas$wHashKey, row);
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const k = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (g < 0n && k >= 0n && k !== v && hashMapGetOr(Int$whas$wHashKey, row, k, ratZero).den !== 1n) {
                g = k;
              } else {
}
            }
          }
        }
        return g;
      }
    }
  }
}

function settle(e, key, f) {
  let rounds = 0n;
  let done = false;
  let stuck = false;
  while (true) {
    if (!((!done && !stuck && rounds < 1000n))) {
      break;
    } else {
}
    rounds = rounds + 1n;
    const bad = fractional(e, key, f);
    if (bad < 0n) {
      done = true;
    } else {
      const g = lever(e, bad);
      if (g < 0n) {
        stuck = true;
      } else {
        let tries = 0n;
        let whole = false;
        while (true) {
          if (!((!whole && tries < 64n))) {
            break;
          } else {
}
          tries = tries + 1n;
          {
            const x = ratSub(arrayGetOr(f, g, ratZero), MkRat(-1n, 1n));
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(f, g, x);
          }
          whole = valueOf(e, bad, key, f).den === 1n;
        }
        if (!whole) {
          stuck = true;
        } else {
}
      }
    }
  }
  return done;
}

const freeAt = 12000n;

function equations(sys, ws, all, inUse) {
  const n = BigInt(sys.lhs.length);
  const rows = [];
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
      if (all || arrayGetOr(ws.w, i, 0n) !== 0n) {
        {
          const $s = arrayGet(sys.lhs, i);
          if ($s.tag === "None") {
} else {
            {
              const d = $s.value;
              const r = copyRow(d);
              {
                let $forcur = hashMapKeys(Int$whas$wHashKey, d);
                while (true) {
                  if ($forcur.tag === "Nil") {
                    break;
                  } else {
}
                  const k = $forcur.head;
                  $forcur = $forcur.tail;
                  {
                    {
                      const $x1 = inUse;
                      const $x2 = k;
                      const $x3 = true;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                  }
                }
              }
              store(r, -1n, MkRat(arrayGetOr(sys.rx, i, 0n), 1n));
              store(r, -2n, MkRat(arrayGetOr(sys.ry, i, 0n), 1n));
              {
                const $x1 = rows;
                const $x2 = r;
                $x1.push($x2);
              }
            }
          }
        }
      } else {
}
    }
  }
  return rows;
}

function consistent(sys) {
  return eliminate(equations(sys, MkWeights([], 1n), true, arrayFill(BigInt(sys.names.length), false))).clash === 0n;
}

function worldOf(sys, ws) {
  const $sh2_count = BigInt(sys.names.length);
  const inUse = arrayFill($sh2_count, false);
  const rows = equations(sys, ws, false, inUse);
  const e = eliminate(rows);
  if (e.clash > 0n) {
    return None;
  } else {
}
  const fx = arrayFill($sh2_count, MkRat(freeAt, 1n));
  const fy = arrayFill($sh2_count, MkRat(freeAt, 1n));
  if (!settle(e, -1n, fx) || !settle(e, -2n, fy)) {
    return None;
  } else {
}
  const items = [];
  let ok = true;
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < $sh2_count))) {
        break;
      } else {
}
      if (arrayGetOr(inUse, j, false)) {
        const vx = valueOf(e, j, -1n, fx);
        const vy = valueOf(e, j, -2n, fy);
        {
          const $s = vx.den === 1n ? bitsOf(vx.num) : None;
          if ($s.tag === "None") {
            ok = false;
          } else {
            {
              const bx = $s.value;
              {
                const $s = vy.den === 1n ? bitsOf(vy.num) : None;
                if ($s.tag === "None") {
                  ok = false;
                } else {
                  {
                    const by = $s.value;
                    {
                      const x = MkItem(lettersOf(stringSplit(arrayGetOr(sys.names, j, ""), "")), Some(MkPos(bx, by)));
                      ((($x1, $x2) => {
  $x1.push($x2);
}))(items, x);
                    }
                  }
                }
              }
            }
          }
        }
      } else {
}
    }
  }
  if (!ok) {
    return None;
  } else {
}
  arraySortBy((u, v) => nameCmp(u.key, v.key), items);
  return Some(build(items, 0n, BigInt(items.length)));
}

function placeIn(t, n) {
  const $s = pointIn(t, n);
  switch ($s.tag) {
    case "None": { return MkPos(BE, BE); }
    default: return $s.value;
  }
}

function natOf(v) {
  return v > 0n ? intToNat(v) : Z;
}

function entriesOf(listed, ws) {
  let acc = Nil;
  const n = BigInt(ws.w.length);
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
      const c = arrayGetOr(ws.w, i, 0n);
      if (c !== 0n) {
        {
          const $s = arrayGet(listed, i);
          if ($s.tag === "None") {
} else {
            {
              const l = $s.value;
              {
                const $s = l;
                {
                  const ii = $s.i;
                  acc = Cons(MkEntry(ii, natOf(c), natOf(0n - c)), acc);
                }
              }
            }
          }
        }
      } else {
}
    }
  }
  return acc;
}

function certifyAt(ins, x, es, k, t) {
  return whenTrue(fitsAll((n) => placeIn(t, n), es), (fit0) => whenTrue(onlyAt(x, S(k), combine(es, Nil)), (only) => Some(part2$m$MkAnswer(placeIn(t, x))), None), None);
}

function part2$m$solve(txt, target) {
  {
    const $s = parseLines(stringSplit(txt, "\n"), Nil);
    if ($s.tag === "None") {
      return "refused: a line is not an instruction the program can read";
    } else {
      {
        const lines = $s.value;
        const ins = instrs(lines, Nil);
        const raws = [];
        {
          let $forcur = lines;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const l = $forcur.head;
            $forcur = $forcur.tail;
            {
              {
                const $x1 = raws;
                const $x2 = l.raw;
                $x1.push($x2);
              }
            }
          }
        }
        const sys = systemOf(raws);
        {
          const $s = parseName(target);
          if ($s.tag === "None") {
            return "refused: the target is not a name";
          } else {
            {
              const x = $s.value;
              {
                const $s = hashMapGet(String$whas$wHashKey, sys.ids, target);
                if ($s.tag === "None") {
                  return "refused: no instruction mentions " + target;
                } else {
                  {
                    const xid = $s.value;
                    if (!consistent(sys)) {
                      return "refused: the instructions contradict each other";
                    } else {
}
                    {
                      const $s = weightsFor(sys, xid);
                      if ($s.tag === "None") {
                        return target + " is not pinned down: the instructions leave it free to move";
                      } else {
                        {
                          const ws = $s.value;
                          {
                            const $s = worldOf(sys, ws);
                            if ($s.tag === "None") {
                              return "refused: no world in natural numbers found for the instructions used";
                            } else {
                              {
                                const t = $s.value;
                                const listed = arrayFromList(reverseOnto(listedAll(ins, Nil), Nil));
                                const es = entriesOf(listed, ws);
                                {
                                  const $s = certifyAt(ins, x, es, intToNat(ws.scale - 1n), t);
                                  if ($s.tag === "None") {
                                    return "refused: no certificate (the combination does not cancel, or the world does not fit)";
                                  } else {
                                    {
                                      return part2$m$coordinates($s.value);
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

function part2$m$main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day07/input";
  }
}))(argv);
  const $sh2_target = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "X";
  }
} }
    default: return "X";
  }
}))(argv);
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $v = part2$m$solve(txt, $sh2_target);
    console.log(typeof $v === "bigint" ? $v.toString() : $v);
  }
}
part2$m$main();
