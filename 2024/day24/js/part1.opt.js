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

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const MkListed = (i) => ({ tag: "MkListed", i });

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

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

const OfLetter = (l) => ({ tag: "OfLetter", l });
const OfDigit = (d) => ({ tag: "OfDigit", d });

const KeyInt = { tag: "KeyInt" };

const MkWire = (first, second, third) => ({ tag: "MkWire", first, second, third });

const MkStart = (w, v) => ({ tag: "MkStart", w, v });

const AndGate = { tag: "AndGate" };
const OrGate = { tag: "OrGate" };
const XorGate = { tag: "XorGate" };

const MkGate = (a, kind, b, out) => ({ tag: "MkGate", a, kind, b, out });

const MkDevice = (starts, gates) => ({ tag: "MkDevice", starts, gates });

const MkSignal = (w, v) => ({ tag: "MkSignal", w, v });

const Combined = (d, names, bits) => "Combined";
const AllRead = (none) => ({ tag: "AllRead", none });
const ThenBit = (here, rest) => ({ tag: "ThenBit", here, rest });

const Shows = (d, names, n) => "Shows";
const MkShows = (v, more, bits, all, value) => ({ tag: "MkShows", v, more, bits, all, value });

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

const MkBits = (bits) => ({ tag: "MkBits", bits });

const Refused = (why) => ({ tag: "Refused", why });
const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });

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

function eqB(u, v) {
  return u ? v : v ? false : true;
}

function xor(a, b) {
  return a ? b ? false : true : b;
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

function anyWith($p0, $p1) {
  while (true) {
    let g = $p0;
    let ys = $p1;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (g(y)) {
  return true;
} else {
  $p0 = g;
  $p1 = rest;
  continue;
} }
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

function $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product($p0, $p1, $p2) {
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
      default: { let x = $v.head; let more = $v.tail; let $ap = map((y) => f(x, y), ys); while (true) {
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
} $p0 = f; $p1 = more; $p2 = ys; continue; }
    }
  }
}

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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
      default: { let $sh4_x = $v.head; let more = $v.tail; let $v1 = text; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let l = $v1.head; let rest = $v1.tail; if (String$whas$wEq.eq(render($sh4_x), l)) {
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

function digitEq(a, b) {
  return digitInt(a) === digitInt(b);
}

const tenBin = B0(B1(B0(B1(BZ))));

function alnumText(a) {
  const $s = a;
  switch ($s.tag) {
    case "OfLetter": { return letterText($s.l); }
    default: return showInt(digitInt($s.d));
  }
}

function alnumEq(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "OfLetter": { const $s$1 = b; switch ($s$1.tag) {
  case "OfLetter": { return Letter$whas$wEq$m$eq($s.l, $s$1.l); }
  default: return false;
} }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "OfLetter": { return false; }
  default: return digitEq($s.d, $s$1.d);
} }
  }
}

function alnumCode(a) {
  const $s = a;
  switch ($s.tag) {
    case "OfLetter": { return 9n + letterNum($s.l); }
    default: return digitInt($s.d);
  }
}

const digits = Cons(D0, Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Cons(D6, Cons(D7, Cons(D8, Cons(D9, Nil))))))))));

function digitNamed($p0, $p1) {
  while (true) {
    let c = $p0;
    let ds = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return letterNamed(c, alphabet); }
      default: { let d = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(c, showInt(digitInt(d)))) {
  return OfDigit(d);
} else {
  $p0 = c;
  $p1 = rest;
  continue;
} }
    }
  }
}

function letterNamed($p0, $p1) {
  while (true) {
    let c = $p0;
    let ls = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return OfLetter(La); }
      default: { let l = $v.head; let rest = $v.tail; if (String$whas$wEq.eq(c, letterText(l))) {
  return OfLetter(l);
} else {
  $p0 = c;
  $p1 = rest;
  continue;
} }
    }
  }
}

const Int$whas$wHashKey = { keyIs: () => KeyInt };

function hashMapHas($d$HashKey$K, m, k) {
  return m.has(k) ? (((v) => true))(m.get(k)) : false;
}

function hashMapGet($d$HashKey$K, m, k) {
  return m.has(k) ? Some(m.get(k)) : None;
}

function hashMapGetOr($d$HashKey$K, m, k, d) {
  return m.has(k) ? m.get(k) : d;
}

function wireText(w) {
  return alnumText(w.first) + (alnumText(w.second) + alnumText(w.third));
}

function wireEq(v, w) {
  const a = alnumEq(v.first, w.first);
  const b = (((a) => (((b) => a ? b : false))(alnumEq(v.third, w.third))))(alnumEq(v.second, w.second));
  return a ? b : false;
}

function wireCode(w) {
  return 36n * (36n * alnumCode(w.first) + alnumCode(w.second)) + alnumCode(w.third);
}

function startText(s) {
  return wireText(s.w) + (": " + ((s.v ? "1" : "0")));
}

function output(k, u, v) {
  const $s = k;
  switch ($s.tag) {
    case "AndGate": { return u ? v : false; }
    case "OrGate": { return u ? true : v; }
    default: return xor(u, v);
  }
}

function kindText(k) {
  const $s = k;
  switch ($s.tag) {
    case "AndGate": { return " AND "; }
    case "OrGate": { return " OR "; }
    default: return " XOR ";
  }
}

function gateText(g) {
  return wireText(g.a) + (kindText(g.kind) + (wireText(g.b) + (" -> " + wireText(g.out))));
}

function deviceText(d) {
  return appendList(map(startText, d.starts), Cons("", map(gateText, d.gates)));
}

function wireOf(s, i) {
  return MkWire(digitNamed(s.slice(Number(i), Number(i + 1n)), digits), digitNamed(s.slice(Number(i + 1n), Number(i + 2n)), digits), digitNamed(s.slice(Number(i + 2n), Number(i + 3n)), digits));
}

function startOf(s) {
  return MkStart(wireOf(s, 0n), String$whas$wEq.eq(s.slice(Number(5n), Number(6n)), "1"));
}

function gateOf(s) {
  return String$whas$wEq.eq(s.slice(Number(4n), Number(6n)), "OR") ? MkGate(wireOf(s, 0n), OrGate, wireOf(s, 7n), wireOf(s, 14n)) : MkGate(wireOf(s, 0n), String$whas$wEq.eq(s.slice(Number(4n), Number(5n)), "A") ? AndGate : XorGate, wireOf(s, 8n), wireOf(s, 15n));
}

function deviceOf(lines) {
  return MkDevice(map(startOf, reverseOnto(beforeOnto(lines, Nil), Nil)), map(gateOf, afterBlank(lines)));
}

function onStart(p) {
  return (s) => p(s.w);
}

function onGate(p) {
  return (g) => (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(p(g.out))))(p(g.b)))))(p(g.a));
}

function everyWire(d, p) {
  const a = allWith(onStart(p), d.starts);
  const b = allWith(onGate(p), d.gates);
  return a ? b : false;
}

function begin(l) {
  const s = l.i;
  return MkSignal(s.w, s.v);
}

function fire(l, sa, sb) {
  const g = l.i;
  return whenTrue((((a) => (((b) => a ? b : false))(wireEq(sb.w, g.b))))(wireEq(sa.w, g.a)), (ok) => Some(MkSignal(g.out, output(g.kind, sa.v, sb.v))), None);
}

function look(t, w) {
  return tabFind(wireEq, t, wireCode(w), w);
}

function says(o, v) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return eqB($s.value.v, v);
  }
}

function startOk(t) {
  return (s) => says(look(t, s.w), s.v);
}

function gateOk(t) {
  return (g) => settledGate(g.kind, look(t, g.a), look(t, g.b), look(t, g.out));
}

function settledGate(k, oa, ob, oc) {
  const $s = oa;
  switch ($s.tag) {
    case "None": { return true; }
    default: { const $s$1 = ob; switch ($s$1.tag) {
  case "None": { return true; }
  default: return says(oc, output(k, $s.value.v, $s$1.value.v));
} }
  }
}

function closed(d, t) {
  const a = allWith(startOk(t), d.starts);
  const b = allWith(gateOk(t), d.gates);
  return a ? b : false;
}

function settle(d) {
  const lines = arrayFromList(reverseOnto(listedAll(d.gates, Nil), Nil));
  const readers = new Map();
  let i = 0n;
  {
    let $forcur = d.gates;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const g = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const $cse0 = wireCode(g.a);
          (((v) => ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(readers, $cse0, v)))(Cons(i, hashMapGetOr(Int$whas$wHashKey, readers, $cse0, Nil)));
        }
        {
          const $cse0 = wireCode(g.b);
          (((v) => ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(readers, $cse0, v)))(Cons(i, hashMapGetOr(Int$whas$wHashKey, readers, $cse0, Nil)));
        }
        i = i + 1n;
      }
    }
  }
  const missing = arrayFill(i, 2n);
  const at = new Map();
  const queue = arrayFromList(map((l) => begin(l), listedAll(d.starts, Nil)));
  const items = [];
  let $sh8_head = 0n;
  while (true) {
    if (!(($sh8_head < BigInt(queue.length)))) {
      break;
    } else {
}
    {
      const $s = arrayGet(queue, $sh8_head);
      if ($s.tag === "None") {
} else {
        {
          const s = $s.value;
          const c = wireCode(s.w);
          if (!hashMapHas(Int$whas$wHashKey, at, c)) {
            {
              const $x1 = at;
              const $x2 = c;
              const $x3 = s;
              $x1.set($x2, $x3);
            }
            {
              const $x1 = items;
              const $x2 = MkTabItem(c, s.w, s);
              $x1.push($x2);
            }
            {
              let $forcur = hashMapGetOr(Int$whas$wHashKey, readers, c, Nil);
              while (true) {
                if ($forcur.tag === "Nil") {
                  break;
                } else {
}
                const j = $forcur.head;
                $forcur = $forcur.tail;
                {
                  const left = arrayGetOr(missing, j, 0n) - 1n;
                  {
                    const $x1 = missing;
                    const $x2 = j;
                    const $x3 = left;
                    if ($x2 >= 0n && Number($x2) < $x1.length) {
                      $x1[Number($x2)] = $x3;
                    } else {
}
                  }
                  if (left === 0n) {
                    {
                      const $s = arrayGet(lines, j);
                      if ($s.tag === "None") {
} else {
                        {
                          const l = $s.value;
                          {
                            const $s = hashMapGet(Int$whas$wHashKey, at, wireCode(l.i.a));
                            if ($s.tag === "None") {
} else {
                              {
                                const sa = $s.value;
                                {
                                  const $s = hashMapGet(Int$whas$wHashKey, at, wireCode(l.i.b));
                                  if ($s.tag === "None") {
} else {
                                    {
                                      const sb = $s.value;
                                      {
                                        const $s = fire(l, sa, sb);
                                        if ($s.tag === "None") {
} else {
                                          {
                                            const out = $s.value;
                                            {
                                              const $x1 = queue;
                                              const $x2 = out;
                                              $x1.push($x2);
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
                  } else {
}
                }
              }
            }
          } else {
}
        }
      }
    }
    $sh8_head = $sh8_head + 1n;
  }
  return tabFromItems(items);
}

function zWire(tens, ones) {
  return MkWire(OfLetter(Lz), OfDigit(tens), OfDigit(ones));
}

const zNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(zWire, digits, digits);

function startsZ(w) {
  return alnumEq(w.first, OfLetter(Lz));
}

function Numbered(d, names) {
  return "(w : Wire, OnDevice(d, w), IsTrue(startsZ(w))) -> Found<Wire>((n : Wire) => wireEq(w, n), names)";
}

function numberOf(bits) {
  const $s = bits;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: return ($s.head ? 1n : 0n) + 2n * numberOf($s.tail);
  }
}

function notAmong(names) {
  return (w) => allWith((n) => wireEq(w, n) ? false : true, names);
}

function numbered(names) {
  return (w) => startsZ(w) ? anyWith((n) => wireEq(w, n), names) : true;
}

function readBits(d, t, names) {
  const $s = names;
  switch ($s.tag) {
    case "Nil": { return endHere(d, Nil); }
    default: { let w = $s.head; let rest = $s.tail; const $s$1 = look(t, w); switch ($s$1.tag) {
  case "None": { return endHere(d, Cons(w, rest)); }
  default: return bitHere(w, $s$1.value, readBits(d, t, rest));
} }
  }
}

function endHere(d, names) {
  return whenTrue(everyWire(d, notAmong(names)), (ok) => Some(MkBits(Nil)), None);
}

function bitHere(w, s, later) {
  const $s = later;
  switch ($s.tag) {
    case "None": { return None; }
    default: return whenTrue(wireEq(s.w, w), (h) => Some(MkBits(Cons(s.v, $s.value.bits))), None);
  }
}

function part1$m$certify(d, t, names) {
  return whenTrue(closed(d, t), (okc) => whenTrue(everyWire(d, numbered(names)), (okn) => combine(readBits(d, t, names)), Refused("refused: a wire starts with z and isn't z and two digits")), Refused("refused: a wire gets two different values, or the search missed one"));
}

function combine(bits) {
  const $s = bits;
  switch ($s.tag) {
    case "None": { return Refused("refused: a wire that starts with z never gets a value, or a number is left out between two of them"); }
    default: { const $s$1 = $s.value.bits; switch ($s$1.tag) {
  case "Nil": { return Refused("refused: no wire is called z00"); }
  default: return part1$m$Certified(MkAnswer(numberOf(Cons($s$1.head, $s$1.tail))));
} }
  }
}

function report(text) {
  const $s = readDoc(deviceText, deviceOf, text);
  switch ($s.tag) {
    case "None": { return "refused: not a section of lines like x00: 1, an empty line, and a section of lines like x00 AND y00 -> z00"; }
    default: { let r = $s.value; return reportOn(r.doc, settle(r.doc)); }
  }
}

function reportOn(d, t) {
  const $s = part1$m$certify(d, t, zNames);
  switch ($s.tag) {
    case "Refused": { return $s.why; }
    default: return showInt($s.answer.n);
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day24/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}

const smallLines = Cons("x00: 1", Cons("x01: 1", Cons("x02: 1", Cons("y00: 0", Cons("y01: 1", Cons("y02: 0", Cons("", Cons("x00 AND y00 -> z00", Cons("x01 XOR y01 -> z01", Cons("x02 OR y02 -> z02", Nil))))))))));

function named(l, d) {
  return MkWire(l, OfDigit(D0), OfDigit(d));
}

const x = OfLetter(Lx);

const y = OfLetter(Ly);

const small = ((($cse5) => ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => MkDevice(Cons(MkStart($cse0, true), Cons(MkStart($cse1, true), Cons(MkStart($cse2, true), Cons(MkStart($cse3, false), Cons(MkStart($cse4, true), Cons(MkStart($cse5, false), Nil)))))), Cons(MkGate($cse0, AndGate, $cse3, zWire(D0, D0)), Cons(MkGate($cse1, XorGate, $cse4, zWire(D0, D1)), Cons(MkGate($cse2, OrGate, $cse5, zWire(D0, D2)), Nil))))))(named(x, D0))))(named(x, D1))))(named(x, D2))))(named(y, D0))))(named(y, D1))))(named(y, D2));

const aaa = ((($cse0) => MkWire($cse0, $cse0, $cse0)))(OfLetter(La));

const selfLoop = MkDevice(Nil, Cons(MkGate(aaa, AndGate, aaa, aaa), Nil));

const zab = MkWire(OfLetter(Lz), OfLetter(La), OfLetter(Lb));

const stray = MkDevice(Cons(MkStart(zWire(D0, D0), true), Cons(MkStart(zab, true), Nil)), Nil);
main();
