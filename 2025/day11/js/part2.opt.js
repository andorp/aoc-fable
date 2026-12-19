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

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const MkRead = (items) => ({ tag: "MkRead", items });

const La = { tag: "La" };
const Lb = { tag: "Lb" };
const Lc = { tag: "Lc" };
const Ld = { tag: "Ld" };
const Le = { tag: "Le" };
const Lf = { tag: "Lf" };
const Lg = { tag: "Lg" };
const Lh = { tag: "Lh" };
const Li = { tag: "Li" };
const Lj = { tag: "Lj" };
const Lk = { tag: "Lk" };
const Ll = { tag: "Ll" };
const Lm = { tag: "Lm" };
const Ln = { tag: "Ln" };
const Lo = { tag: "Lo" };
const Lp = { tag: "Lp" };
const Lq = { tag: "Lq" };
const Lr = { tag: "Lr" };
const Ls = { tag: "Ls" };
const Lt = { tag: "Lt" };
const Lu = { tag: "Lu" };
const Lv = { tag: "Lv" };
const Lw = { tag: "Lw" };
const Lx = { tag: "Lx" };
const Ly = { tag: "Ly" };
const Lz = { tag: "Lz" };

const KeyInt = { tag: "KeyInt" };

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkDevice = (name, outs) => ({ tag: "MkDevice", name, outs });

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const MkInfo = (line, count, rank) => ({ tag: "MkInfo", line, count, rank });

const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

const MkAnswer2 = (n) => ({ tag: "MkAnswer2", n });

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function stringCodeAt(s, i) {
  return i >= 0n && Number(i) < s.length ? Some(BigInt(s.charCodeAt(Number(i)))) : None;
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function isSpace(c) {
  return c === " " || c === "\t" || c === "\n" || c === "\r";
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
}

function indexOf(hay, needle) {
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

function Letter$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "La": { const $s$1 = $b; switch ($s$1.tag) {
  case "La": { return true; }
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lb": { const $s$1 = $b; switch ($s$1.tag) {
  case "La": { return false; }
  case "Lb": { return true; }
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lc": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb": { return false; }
  case "Lc": { return true; }
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ld": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc": { return false; }
  case "Ld": { return true; }
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Le": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld": { return false; }
  case "Le": { return true; }
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lf": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le": { return false; }
  case "Lf": { return true; }
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lg": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf": { return false; }
  case "Lg": { return true; }
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lh": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg": { return false; }
  case "Lh": { return true; }
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Li": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh": { return false; }
  case "Li": { return true; }
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lj": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li": { return false; }
  case "Lj": { return true; }
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lk": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj": { return false; }
  case "Lk": { return true; }
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ll": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk": { return false; }
  case "Ll": { return true; }
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lm": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll": { return false; }
  case "Lm": { return true; }
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ln": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm": { return false; }
  case "Ln": { return true; }
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lo": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln": { return false; }
  case "Lo": { return true; }
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lp": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo": { return false; }
  case "Lp": { return true; }
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lq": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp": { return false; }
  case "Lq": { return true; }
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lr": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq": { return false; }
  case "Lr": { return true; }
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ls": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr": { return false; }
  case "Ls": { return true; }
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lt": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls": { return false; }
  case "Lt": { return true; }
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lu": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt": { return false; }
  case "Lu": { return true; }
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lv": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu": { return false; }
  case "Lv": { return true; }
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lw": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv": { return false; }
  case "Lw": { return true; }
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lx": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw": { return false; }
  case "Lx": { return true; }
  case "Ly":
  default: return false;
} }
    case "Ly": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx": { return false; }
  case "Ly": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly": { return false; }
  default: return true;
} }
  }
}

function letterText(l) {
  const $s = l;
  switch ($s.tag) {
    case "La": { return "a"; }
    case "Lb": { return "b"; }
    case "Lc": { return "c"; }
    case "Ld": { return "d"; }
    case "Le": { return "e"; }
    case "Lf": { return "f"; }
    case "Lg": { return "g"; }
    case "Lh": { return "h"; }
    case "Li": { return "i"; }
    case "Lj": { return "j"; }
    case "Lk": { return "k"; }
    case "Ll": { return "l"; }
    case "Lm": { return "m"; }
    case "Ln": { return "n"; }
    case "Lo": { return "o"; }
    case "Lp": { return "p"; }
    case "Lq": { return "q"; }
    case "Lr": { return "r"; }
    case "Ls": { return "s"; }
    case "Lt": { return "t"; }
    case "Lu": { return "u"; }
    case "Lv": { return "v"; }
    case "Lw": { return "w"; }
    case "Lx": { return "x"; }
    case "Ly": { return "y"; }
    default: return "z";
  }
}

function letterNum(l) {
  const $s = l;
  switch ($s.tag) {
    case "La": { return 1n; }
    case "Lb": { return 2n; }
    case "Lc": { return 3n; }
    case "Ld": { return 4n; }
    case "Le": { return 5n; }
    case "Lf": { return 6n; }
    case "Lg": { return 7n; }
    case "Lh": { return 8n; }
    case "Li": { return 9n; }
    case "Lj": { return 10n; }
    case "Lk": { return 11n; }
    case "Ll": { return 12n; }
    case "Lm": { return 13n; }
    case "Ln": { return 14n; }
    case "Lo": { return 15n; }
    case "Lp": { return 16n; }
    case "Lq": { return 17n; }
    case "Lr": { return 18n; }
    case "Ls": { return 19n; }
    case "Lt": { return 20n; }
    case "Lu": { return 21n; }
    case "Lv": { return 22n; }
    case "Lw": { return 23n; }
    case "Lx": { return 24n; }
    case "Ly": { return 25n; }
    default: return 26n;
  }
}

const alphabet = Cons(La, Cons(Lb, Cons(Lc, Cons(Ld, Cons(Le, Cons(Lf, Cons(Lg, Cons(Lh, Cons(Li, Cons(Lj, Cons(Lk, Cons(Ll, Cons(Lm, Cons(Ln, Cons(Lo, Cons(Lp, Cons(Lq, Cons(Lr, Cons(Ls, Cons(Lt, Cons(Lu, Cons(Lv, Cons(Lw, Cons(Lx, Cons(Ly, Cons(Lz, Nil))))))))))))))))))))))))));

function letterOf(c) {
  const $s = stringCodeAt(c, 0n);
  switch ($s.tag) {
    case "None": { return La; }
    default: return letterIn(alphabet, $s.value - 97n);
  }
}

function letterIn($p0, $p1) {
  while (true) {
    let ls = $p0;
    let k = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return La; }
      default: { let l = $v.head; let rest = $v.tail; if (k === 0n) {
  return l;
} else {
  if (k < 0n) {
    return La;
  } else {
    $p0 = rest;
    $p1 = k - 1n;
    continue;
  }
} }
    }
  }
}

function wordText(w) {
  const $s = w;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return letterText($s.head) + wordText($s.tail);
  }
}

function wordEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $v1 = b; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let k = $v.head; let r = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let l = $v1.head; let s = $v1.tail; if (Letter$whas$wEq$m$eq(k, l)) {
  $p0 = r;
  $p1 = s;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function wordsEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $v1 = b; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let v = $v.head; let r = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let w = $v1.head; let s = $v1.tail; if (wordEq(v, w)) {
  $p0 = r;
  $p1 = s;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function codeOnto($p0, $p1) {
  while (true) {
    let w = $p0;
    let acc = $p1;
    let $v = w;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let l = $v.head; let rest = $v.tail; $p0 = rest; $p1 = acc * 27n + letterNum(l); continue; }
    }
  }
}

function wordOf(s) {
  return lettersOf(charsOf(s));
}

function lettersOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $n = Cons(letterOf(c), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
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

function allWith($p0, $p1) {
  while (true) {
    let g = $p0;
    let ys = $p1;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let y = $v.head; let rest = $v.tail; if (g(y)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function allPairs($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (allWith((y) => g(x, y), rest)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function render(d) {
  return wordText(d.name) + (":" + outsText(d.outs));
}

function outsText(os) {
  const $s = os;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return " " + (wordText($s.head) + outsText($s.tail));
  }
}

function guess(line) {
  const colon = indexOf(line, ":");
  const name = colon < 0n ? line : line.slice(Number(0n), Number(colon));
  const rest = colon < 0n ? "" : line.slice(Number(colon + 1n), Number(BigInt(line.length)));
  return MkDevice(lettersOf(charsOf(name)), map(wordOf, filter((w) => !((BigInt(w.length) === 0n)), stringSplit(trimEnd(trimStart(rest)), " "))));
}

const you = Cons(Ly, Cons(Lo, Cons(Lu, Nil)));

const out = Cons(Lo, Cons(Lu, Cons(Lt, Nil)));

function part1$m$find(t, q) {
  return tabFind(wordEq, t, codeOnto(q, 0n), q);
}

const one = B1(BZ);

function arrives(to, o) {
  return wordEq(o, to) ? one : BZ;
}

function part1$m$onward(to, f, o) {
  const $s = f;
  switch ($s.tag) {
    case "None": { return arrives(to, o); }
    default: return $s.value.count;
  }
}

function ranksBelow(r, f) {
  const $s = f;
  switch ($s.tag) {
    case "None": { return true; }
    default: return binLeBy($s.value.rank, r, true);
  }
}

function outsSum(t, to, os) {
  const $s = os;
  switch ($s.tag) {
    case "Nil": { return BZ; }
    default: { let o = $s.head; return add(part1$m$onward(to, part1$m$find(t, o), o), outsSum(t, to, $s.tail)); }
  }
}

function differ(x, y) {
  const a = wordEq(x, y);
  return a ? false : true;
}

function entryOk(t, to, k, i) {
  return deviceOk(t, to, k, i.line.i, i.count, i.rank);
}

function deviceOk(t, to, k, d, c, r) {
  const n = d.name;
  const outs = d.outs;
  const a = wordEq(k, n);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(sumIs(c, arrives(to, n), outsSum(t, to, outs)))))(allWith((o) => ranksBelow(r, part1$m$find(t, o)), outs)))))(allPairs(differ, outs));
  return a ? b : false;
}

function tableOk(t, to) {
  return tabAll((k, i) => entryOk(t, to, k, i), t);
}

function lineOk(t, d) {
  return found(part1$m$find(t, d.name), d.outs);
}

function found(f, outs) {
  const $s = f;
  switch ($s.tag) {
    case "None": { return false; }
    default: return wordsEq($s.value.line.i.outs, outs);
  }
}

function linesOk(g, t) {
  return allWith((d) => lineOk(t, d), g);
}

const refusedTable = "refused: an entry of the table doesn't fit its outputs";

const refusedLines = "refused: a line of the input has no entry in the table, or its device has another line";

function part1$m$certify(g, from, to, t) {
  return whenTrue(tableOk(t, to), (okT) => whenTrue(linesOk(g, t), (okL) => part1$m$Certified(MkAnswer(binInt(part1$m$onward(to, part1$m$find(t, from), from)))), Refused(refusedLines)), Refused(refusedTable));
}

function table(g, to) {
  const lines = arrayFromList(reverseOnto(listedAll(g, Nil), Nil));
  const n = BigInt(lines.length);
  const devs = arrayFromList(g);
  const at = new Map();
  const first = arrayFill(n, false);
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
      const code = codeOnto(arrayGetOr(devs, i, MkDevice(Nil, Nil)).name, 0n);
      if (!hashMapHas(Int$whas$wHashKey, at, code)) {
        {
          const $x1 = at;
          const $x2 = code;
          const $x3 = i;
          $x1.set($x2, $x3);
        }
        {
          const $x1 = first;
          const $x2 = i;
          const $x3 = true;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
      } else {
}
    }
  }
  const pending = arrayFill(n, 0n);
  const parents = arrayFill(n, Nil);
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
      if (arrayGetOr(first, i, false)) {
        {
          let $forcur = arrayGetOr(devs, i, MkDevice(Nil, Nil)).outs;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const o = $forcur.head;
            $forcur = $forcur.tail;
            {
              const p = hashMapGetOr(Int$whas$wHashKey, at, codeOnto(o, 0n), -1n);
              if (p >= 0n) {
                {
                  const x = arrayGetOr(pending, i, 0n) + 1n;
                  ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(pending, i, x);
                }
                arraySet(parents, p, Cons(i, arrayGetOr(parents, p, Nil)));
              } else {
}
            }
          }
        }
      } else {
}
    }
  }
  const ready = [];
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
      if (arrayGetOr(first, i, false) && arrayGetOr(pending, i, 0n) === 0n) {
        {
          const $x1 = ready;
          const $x2 = i;
          $x1.push($x2);
        }
      } else {
}
    }
  }
  const counts = arrayFill(n, BZ);
  const items = [];
  let rank = BZ;
  let $sh13_head = 0n;
  while (true) {
    if (!(($sh13_head < BigInt(ready.length)))) {
      break;
    } else {
}
    const i = arrayGetOr(ready, $sh13_head, 0n);
    $sh13_head = $sh13_head + 1n;
    const d = arrayGetOr(devs, i, MkDevice(Nil, Nil));
    let c = arrives(to, d.name);
    {
      let $forcur = d.outs;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const o = $forcur.head;
        $forcur = $forcur.tail;
        {
          const p = hashMapGetOr(Int$whas$wHashKey, at, codeOnto(o, 0n), -1n);
          c = add(c, p >= 0n ? arrayGetOr(counts, p, BZ) : arrives(to, o));
        }
      }
    }
    {
      const $x1 = counts;
      const $x2 = i;
      const $x3 = c;
      if ($x2 >= 0n && Number($x2) < $x1.length) {
        $x1[Number($x2)] = $x3;
      } else {
}
    }
    {
      const $s = arrayGet(lines, i);
      if ($s.tag === "None") {
} else {
        {
          const l = $s.value;
          {
            const x = MkTabItem(codeOnto(d.name, 0n), d.name, MkInfo(l, c, rank));
            ((($x1, $x2) => {
  $x1.push($x2);
}))(items, x);
          }
        }
      }
    }
    rank = inc(rank);
    {
      let $forcur = arrayGetOr(parents, i, Nil);
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const p = $forcur.head;
        $forcur = $forcur.tail;
        {
          {
            const x = arrayGetOr(pending, p, 0n) - 1n;
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(pending, p, x);
          }
          if (arrayGetOr(pending, p, 0n) === 0n) {
            {
              const $x1 = ready;
              const $x2 = p;
              $x1.push($x2);
            }
          } else {
}
        }
      }
    }
  }
  return tabFromItems(items);
}

function w3(x) {
  return Cons(x, Cons(x, Cons(x, Nil)));
}

const aaa = w3(La);

const bbb = w3(Lb);

const ccc = w3(Lc);

const ddd = w3(Ld);

const eee = w3(Le);

const fff = w3(Lf);

const ggg = w3(Lg);

const hhh = w3(Lh);

const iii = w3(Li);

function two(x, y) {
  return Cons(x, Cons(y, Nil));
}

const exampleRack = ((($cse0) => Cons(MkDevice(aaa, two(you, hhh)), Cons(MkDevice(you, two(bbb, ccc)), Cons(MkDevice(bbb, two(ddd, eee)), Cons(MkDevice(ccc, Cons(ddd, two(eee, fff))), Cons(MkDevice(ddd, Cons(ggg, Nil)), Cons(MkDevice(eee, $cse0), Cons(MkDevice(fff, $cse0), Cons(MkDevice(ggg, $cse0), Cons(MkDevice(hhh, Cons(ccc, two(fff, iii))), Cons(MkDevice(iii, $cse0), Nil))))))))))))(Cons(out, Nil));

const exampleLines = Cons("aaa: you hhh", Cons("you: bbb ccc", Cons("bbb: ddd eee", Cons("ccc: ddd eee fff", Cons("ddd: ggg", Cons("eee: out", Cons("fff: out", Cons("ggg: out", Cons("hhh: ccc fff iii", Cons("iii: out", Nil))))))))));

const exampleRead = MkRead(exampleRack);

const smallRack = Cons(MkDevice(you, two(aaa, out)), Cons(MkDevice(aaa, Cons(out, Nil)), Nil));

const three = B1(one);

const svr = Cons(Ls, Cons(Lv, Cons(Lr, Nil)));

const dac = Cons(Ld, Cons(La, Cons(Lc, Nil)));

const fft = Cons(Lf, Cons(Lf, Cons(Lt, Nil)));

function kept(bad) {
  return (d) => bad(d.name) ? false : true;
}

function combine(a0, a1, a2, a3) {
  return MkAnswer2(a0.n - a1.n - (a2.n - a3.n));
}

function report2(text) {
  const $s = readBack(render, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: a line is not a device, a colon and its outputs (lower-case names)"; }
    default: { let rd = $s.value; return racks(rd.items, filter(kept((w) => wordEq(w, fft)), rd.items)); }
  }
}

function racks(g, gy) {
  return onRacks(g, filter(kept((w) => wordEq(w, dac)), g), gy, filter(kept((w) => wordEq(w, dac)), gy));
}

function onRacks(g, gx, gy, gxy) {
  const $s = part1$m$certify(g, svr, out, table(g, out));
  switch ($s.tag) {
    case "Refused": { return $s.why; }
    default: { const $s$1 = part1$m$certify(gx, svr, out, table(gx, out)); switch ($s$1.tag) {
  case "Refused": { return part2$m$without(dac, $s$1.why); }
  default: { const $s$2 = part1$m$certify(gy, svr, out, table(gy, out)); switch ($s$2.tag) {
  case "Refused": { return part2$m$without(fft, $s$2.why); }
  default: { const $s$3 = part1$m$certify(gxy, svr, out, table(gxy, out)); switch ($s$3.tag) {
  case "Refused": { return part2$m$without(dac, part2$m$without(fft, $s$3.why)); }
  default: { const answer = combine($s.answer, $s$1.answer, $s$2.answer, $s$3.answer); return showInt(answer.n); }
} }
} }
} }
  }
}

function part2$m$without(x, why) {
  return why + (" (in the rack without the lines of " + (wordText(x) + ")"));
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day11/input";
  }
}))(args());
  const txt = readText(path);
  if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(txt)) {
    {
      const $v = "refused: cannot read " + path;
      console.log(typeof $v === "bigint" ? $v.toString() : $v);
    }
    return {};
  } else {
}
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report2(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}

const tty = Cons(Lt, Cons(Lt, Cons(Ly, Nil)));

const hub = Cons(Lh, Cons(Lu, Cons(Lb, Nil)));

const exampleRack2 = ((($cse2) => ((($cse1) => ((($cse0) => Cons(MkDevice(svr, two(aaa, bbb)), Cons(MkDevice(aaa, Cons(fft, Nil)), Cons(MkDevice(fft, $cse0), Cons(MkDevice(bbb, Cons(tty, Nil)), Cons(MkDevice(tty, $cse0), Cons(MkDevice(ccc, two(ddd, eee)), Cons(MkDevice(ddd, Cons(hub, Nil)), Cons(MkDevice(hub, $cse1), Cons(MkDevice(eee, Cons(dac, Nil)), Cons(MkDevice(dac, $cse1), Cons(MkDevice(fff, two(ggg, hhh)), Cons(MkDevice(ggg, $cse2), Cons(MkDevice(hhh, $cse2), Nil)))))))))))))))(Cons(ccc, Nil))))(Cons(fff, Nil))))(Cons(out, Nil));

const exampleLines2 = Cons("svr: aaa bbb", Cons("aaa: fft", Cons("fft: ccc", Cons("bbb: tty", Cons("tty: ccc", Cons("ccc: ddd eee", Cons("ddd: hub", Cons("hub: fff", Cons("eee: dac", Cons("dac: fff", Cons("fff: ggg hhh", Cons("ggg: out", Cons("hhh: out", Nil)))))))))))));

const exampleRead2 = MkRead(exampleRack2);

const viaFftDac = Cons(svr, Cons(aaa, Cons(fft, Cons(ccc, Cons(eee, Cons(dac, Cons(fff, Cons(ggg, Cons(out, Nil)))))))));

const viaFftHub = Cons(svr, Cons(aaa, Cons(fft, Cons(ccc, Cons(ddd, Cons(hub, Cons(fff, Cons(ggg, Cons(out, Nil)))))))));
part2$m$main();
