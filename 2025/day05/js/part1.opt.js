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

const MkListed = (i) => ({ tag: "MkListed", i });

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

const IEnd = { tag: "IEnd" };
const INode = (a, b, left, right) => ({ tag: "INode", a, b, left, right });

const MkBlock = (a, b) => ({ tag: "MkBlock", a, b });

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Range = "Range";
const MkRange = (from, to) => ({ tag: "MkRange", from, to });

const Database = "Database";
const MkDb = (ranges, ids) => ({ tag: "MkDb", ranges, ids });

const MkVerdict = (v) => ({ tag: "MkVerdict", v });

const MkCount = (n) => ({ tag: "MkCount", n });

const MkAnswer = (db, n) => ({ tag: "MkAnswer", db, n });

const Entry = "Entry";
const MkEntry = (lo, hi, loB, hiB, at) => ({ tag: "MkEntry", lo, hi, loB, hiB, at });

const MkPlan = (blocks, hints) => ({ tag: "MkPlan", blocks, hints });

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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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

function binLt(a, b) {
  return binLeBy(a, b, true);
}

function binInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return 0n; }
    case "B0": { return 2n * binInt($s.h); }
    default: return 2n * binInt($s.h) + 1n;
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

function digitsInt($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = 10n * acc + digitInt(d); continue; }
    }
  }
}

function member($p0, $p1) {
  while (true) {
    let t = $p0;
    let y = $p1;
    let $v = t;
    switch ($v.tag) {
      case "IEnd": { return false; }
      default: { let a = $v.a; let b = $v.b; let left = $v.left; let right = $v.right; if (binLt(y, a)) {
  $p0 = left;
  $p1 = y;
  continue;
} else {
  if (binLeBy(b, y, true)) {
    $p0 = right;
    $p1 = y;
    continue;
  } else {
    return true;
  }
} }
    }
  }
}

function spanned($p0, $p1, $p2) {
  while (true) {
    let t = $p0;
    let p = $p1;
    let q = $p2;
    let $v = t;
    switch ($v.tag) {
      case "IEnd": { return false; }
      default: { let a = $v.a; let b = $v.b; let left = $v.left; let right = $v.right; if (binLt(q, a)) {
  $p0 = left;
  $p1 = p;
  $p2 = q;
  continue;
} else {
  if (binLeBy(b, p, true)) {
    $p0 = right;
    $p1 = p;
    $p2 = q;
    continue;
  } else {
    return (((a) => (((b) => a ? b : false))(binLeBy(q, b, false))))(binLeBy(a, p, false));
  }
} }
    }
  }
}

function underBin(b, h) {
  const $s = h;
  switch ($s.tag) {
    case "None": { return true; }
    default: return binLeBy(b, $s.value, true);
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dintervals$m$fits(l, h, a, b) {
  return both(binLeq(l, a), (((a) => (((b) => a ? b : false))(underBin(b, h))))(binLeBy(a, b, false)));
}

function nodeOf(l, h, a, b, left, right) {
  const $s = left;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = right; switch ($s$1.tag) {
  case "None": { return None; }
  default: return whenTrue($n$d$n$d$d$n$d$n$d$dlib$dintervals$m$fits(l, h, a, b), (ok) => Some(INode(a, b, $s.value, $s$1.value)), None);
} }
  }
}

function ivsFrom(fuel, bs, l, h) {
  const $s = bs;
  switch ($s.tag) {
    case "Nil": { return Some(IEnd); }
    default: { const $s$1 = fuel; switch ($s$1.tag) {
  case "Z": { return None; }
  default: return splitAt($s$1.pred, bs, half(lengthNat(bs)), l, h);
} }
  }
}

function splitAt(f, bs, k, l, h) {
  const $s = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(k, bs);
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let mid = $s.head; const a = mid.a; const b = mid.b; return nodeOf(l, h, a, b, ivsFrom(f, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(k, bs), l, Some(a)), ivsFrom(f, $s.tail, inc(b), h)); }
  }
}

function ivsOf(bs) {
  return ivsFrom(lengthNat(bs), bs, BZ, None);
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

function beforeOnto($p0, $p1) {
  while (true) {
    let ls = $p0;
    let acc = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  return acc;
} else {
  $p0 = rest;
  $p1 = Cons(l, acc);
  continue;
} }
    }
  }
}

function afterBlank($p0) {
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  return rest;
} else {
  $p0 = rest;
  continue;
} }
    }
  }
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

function digits(x) {
  return Cons(x.first, x.more);
}

function idOf(d, more) {
  return MkNum(d, more, binFrom(BZ, Cons(d, more)));
}

function number(x) {
  const ds = digits(x);
  return numFrom(Z, ds);
}

function showNum(x) {
  return digitsText(digits(x));
}

function showRange(r) {
  return digitsText(digits(r.from)) + ("-" + digitsText(digits(r.to)));
}

function part1$m$write(db) {
  return appendList(map(showRange, db.ranges), Cons("", map(showNum, db.ids)));
}

function numOf(s) {
  const $s = numeralOf(s);
  switch ($s.tag) {
    case "None": { return idOf(D0, Cons(D0, Nil)); }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return idOf(D0, Cons(D0, Nil)); }
  default: return idOf($s$1.head, $s$1.tail);
} }
  }
}

function rangeOf(s) {
  return MkRange(numOf(word(stringSplit(s, "-"), 0n)), numOf(word(stringSplit(s, "-"), 1n)));
}

function guess(ls) {
  return MkDb(map(rangeOf, reverseOnto(beforeOnto(ls, Nil), Nil)), map(numOf, afterBlank(ls)));
}

function inRange(r, y) {
  const a = natLeq(numFrom(Z, digits(r.from)), y);
  const b = natLeq(y, numFrom(Z, digits(r.to)));
  return a ? b : false;
}

function fresh($p0, $p1) {
  while (true) {
    let rs = $p0;
    let y = $p1;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let r = $v.head; let rest = $v.tail; if (inRange(r, y)) {
  return true;
} else {
  $p0 = rest;
  $p1 = y;
  continue;
} }
    }
  }
}

function isFresh(rs) {
  return (x) => fresh(rs, numFrom(Z, digits(x)));
}

function holds(k, y) {
  const a = binLeBy(k.i.from.bin, y, false);
  const b = binLeBy(y, k.i.to.bin, false);
  return a ? b : false;
}

function loOf(r) {
  return r.from.bin;
}

function hiOf(r) {
  return r.to.bin;
}

function covered(t, r) {
  return binLeBy(r.to.bin, r.from.bin, true) ? true : spanned(t, r.from.bin, r.to.bin);
}

function coverAll($p0, $p1) {
  while (true) {
    let t = $p0;
    let rs = $p1;
    let $v = rs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let r = $v.head; let rest = $v.tail; if (covered(t, r)) {
  $p0 = t;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function judge(t, x, hint) {
  return judgeBy(x, hint, member(t, x.bin));
}

function judgeBy(x, hint, s) {
  if (s) {
    const $s = hint;
    switch ($s.tag) {
      case "None": { return None; }
      default: return freshIf(x, $s.value);
    }
  } else {
}
  return Some(MkVerdict(false));
}

function freshIf(x, k) {
  return whenTrue(holds(k, x.bin), (ok) => Some(MkVerdict(true)), None);
}

function countFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let t = $p0;
    let rest = $p1;
    let hints = $p2;
    let acc = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Some(MkCount(acc)); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = hints; switch ($v1.tag) {
  case "Nil": { return None; }
  default: { let o = $v1.head; let hs = $v1.tail; let $v2 = judge(t, x, o); switch ($v2.tag) {
  case "None": { return None; }
  default: { let vd = $v2.value; let $v3 = vd; {
  let v = $v3.v;
  $p0 = t;
  $p1 = more;
  $p2 = hs;
  $p3 = v ? acc + 1n : acc;
  continue;
} }
} }
} }
    }
  }
}

function answerOf(text, db, t, hints) {
  return whenTrue(coverAll(t, db.doc.ranges), (cov) => countedOf(text, db, countFrom(t, db.doc.ids, hints, 0n)), None);
}

function countedOf(text, db, c) {
  const $s = c;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkAnswer(db, $s.value.n));
  }
}

function byStart(a, b) {
  return a.lo < b.lo ? -1n : a.lo > b.lo ? 1n : 0n;
}

function plan(ks, ids) {
  const known = arrayFromList(ks);
  const es = [];
  let i = 0n;
  {
    let $forcur = ks;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const k = $forcur.head;
      $forcur = $forcur.tail;
      {
        const lo = binInt(k.i.from.bin);
        const hi = binInt(k.i.to.bin);
        if (lo <= hi) {
          {
            const $x1 = es;
            const $x2 = MkEntry(lo, hi, k.i.from.bin, k.i.to.bin, i);
            $x1.push($x2);
          }
        } else {
}
        i = i + 1n;
      }
    }
  }
  arraySortBy(byStart, es);
  const m = BigInt(es.length);
  const starts = [];
  const reach = [];
  const who = [];
  let far = -1n;
  let farAt = -1n;
  let blocks = Nil;
  let a = BZ;
  let b = BZ;
  let bEnd = -1n;
  {
    let j = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        j = j + 1n;
      } else {
}
      $forfirst = false;
      if (!((j < m))) {
        break;
      } else {
}
      {
        const $s = arrayGet(es, j);
        if ($s.tag === "None") {
} else {
          {
            const e = $s.value;
            if (e.hi > far) {
              far = e.hi;
              farAt = e.at;
            } else {
}
            {
              const $x1 = starts;
              const $x2 = e.lo;
              $x1.push($x2);
            }
            {
              const $x1 = reach;
              const $x2 = far;
              $x1.push($x2);
            }
            {
              const $x1 = who;
              const $x2 = farAt;
              $x1.push($x2);
            }
            if (j > 0n && e.lo <= bEnd + 1n) {
              if (e.hi > bEnd) {
                b = e.hiB;
                bEnd = e.hi;
              } else {
}
            } else {
              if (j > 0n) {
                blocks = Cons(MkBlock(a, b), blocks);
              } else {
}
              a = e.loB;
              b = e.hiB;
              bEnd = e.hi;
            }
          }
        }
      }
    }
  }
  const $sh16_all = m > 0n ? Cons(MkBlock(a, b), blocks) : blocks;
  let hints = Nil;
  {
    let $forcur = ids;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const x = $forcur.head;
      $forcur = $forcur.tail;
      {
        const y = digitsInt(digits(x), 0n);
        let lo = 0n;
        let hi = m - 1n;
        let $sh22_last = -1n;
        while (true) {
          if (!((lo <= hi))) {
            break;
          } else {
}
          const mid = ((lo + hi)) / 2n;
          if (arrayGetOr(starts, mid, 0n) <= y) {
            $sh22_last = mid;
            lo = mid + 1n;
          } else {
            hi = mid - 1n;
          }
        }
        const holder = $sh22_last >= 0n && arrayGetOr(reach, $sh22_last, -1n) >= y ? arrayGet(known, arrayGetOr(who, $sh22_last, -1n)) : None;
        hints = Cons(holder, hints);
      }
    }
  }
  return MkPlan(reverseOnto($sh16_all, Nil), reverseOnto(hints, Nil));
}

function report(text, db, tree, hints) {
  const $s = tree;
  switch ($s.tag) {
    case "None": { return "refused: the intervals are not in ascending order"; }
    default: { let t = $s.value; const $s$1 = answerOf(text, db, t, hints); switch ($s$1.tag) {
  case "None": { return coverAll(t, db.doc.ranges) ? "refused: no range found for an ID" : "refused: a range outside the intervals"; }
  default: return showInt($s$1.value.n);
} }
  }
}

function solve(text, db) {
  const ks = listedAll(db.doc.ranges, Nil);
  const p = plan(ks, db.doc.ids);
  return report(text, db, ivsOf(p.blocks), p.hints);
}

function id1(d) {
  return idOf(d, Nil);
}

function id2(a, b) {
  return idOf(a, Cons(b, Nil));
}

const exampleLines = Cons("3-5", Cons("10-14", Cons("16-20", Cons("12-18", Cons("", Cons("1", Cons("5", Cons("8", Cons("11", Cons("17", Cons("32", Nil)))))))))));

const range3 = MkRange(idOf(D3, Nil), idOf(D5, Nil));

const range10 = MkRange(id2(D1, D0), id2(D1, D4));

const range16 = MkRange(id2(D1, D6), id2(D2, D0));

const range12 = MkRange(id2(D1, D2), id2(D1, D8));

const exampleDb = MkDb(Cons(range3, Cons(range10, Cons(range16, Cons(range12, Nil)))), Cons(idOf(D1, Nil), Cons(idOf(D5, Nil), Cons(idOf(D8, Nil), Cons(id2(D1, D1), Cons(id2(D1, D7), Cons(id2(D3, D2), Nil)))))));

const endsDb = MkDb(Cons(range3, Nil), Cons(idOf(D2, Nil), Cons(idOf(D3, Nil), Cons(idOf(D5, Nil), Cons(idOf(D5, Nil), Cons(idOf(D7, Nil), Nil))))));

function bin(d) {
  return binFrom(BZ, Cons(d, Nil));
}

function bin2(a, b) {
  return binFrom(BZ, Cons(a, Cons(b, Nil)));
}

const exampleDoc = MkDoc(exampleDb);

const exampleKnown = listedAll(exampleDb.ranges, Nil);

function knownAt(i) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(exampleKnown, intToNat(i));
}

const nothing = None;

const goodHints = Cons(nothing, Cons($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(exampleKnown, intToNat(3n)), Cons(nothing, Cons($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(exampleKnown, intToNat(2n)), Cons($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(exampleKnown, intToNat(1n)), Cons(nothing, Nil))))));

const twoBlocks = Cons(MkBlock(binFrom(BZ, Cons(D3, Nil)), binFrom(BZ, Cons(D5, Nil))), Cons(MkBlock(bin2(D1, D0), bin2(D2, D0)), Nil));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day05/input";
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
  const text = exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read));
  const got = readDoc(part1$m$write, guess, text);
  if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(got)) {
    console.log(typeof "refused: not a list of ranges, an empty line and a list of IDs" === "bigint" ? "refused: not a list of ranges, an empty line and a list of IDs".toString() : "refused: not a list of ranges, an empty line and a list of IDs");
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return ""; }
    default: { let db = $sw.value; return solve(text, db); }
  }
}))(got));
  return {};
}
main();
