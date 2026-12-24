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

const MkListed = (i) => ({ tag: "MkListed", i });

const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun = (height, run) => ({ tag: ":.:..:.:..lib.list.MkRun", height, run });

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

const MkWire = (first, second, third) => ({ tag: "MkWire", first, second, third });

const MkStart = (w, v) => ({ tag: "MkStart", w, v });

const AndGate = { tag: "AndGate" };
const OrGate = { tag: "OrGate" };
const XorGate = { tag: "XorGate" };

const MkGate = (a, kind, b, out) => ({ tag: "MkGate", a, kind, b, out });

const MkDevice = (starts, gates) => ({ tag: "MkDevice", starts, gates });

const part2$m$MkPair = (one, other) => ({ tag: "part2.MkPair", one, other });

const MkRepair = (pairs, n, names) => ({ tag: "MkRepair", pairs, n, names });

const MkStage = (half, made, passed, next) => ({ tag: "MkStage", half, made, passed, next });

const part2$m$Refused = (why) => ({ tag: "part2.Refused", why });
const Mended = (r) => ({ tag: "Mended", r });

const MkPlan = (pairs, n, carry, rows, names) => ({ tag: "MkPlan", pairs, n, carry, rows, names });

const MkBench = (size, n, wires, codes, outs, at, halves, mades, zs, writer, ins) => ({ tag: "MkBench", size, n, wires, codes, outs, at, halves, mades, zs, writer, ins });

const MkEnds = (k, a, b) => ({ tag: "MkEnds", k, a, b });

const MkStop = (bit, carry, fine) => ({ tag: "MkStop", bit, carry, fine });

const MkMoves = (ok, gates) => ({ tag: "MkMoves", ok, gates });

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

function Nat$whas$wEq$m$eq($p0, $p1) {
  while (true) {
    let $a = $p0;
    let $b = $p1;
    let $v = $a;
    switch ($v.tag) {
      case "Z": { let $v1 = $b; switch ($v1.tag) {
  case "Z": { return true; }
  default: return false;
} }
      default: { let $a0 = $v.pred; let $v1 = $b; switch ($v1.tag) {
  case "Z": { return false; }
  default: { let $b0 = $v1.pred; $p0 = $a0; $p1 = $b0; continue; }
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

const Int$whas$wHashKey = { keyIs: () => KeyInt };

function hashMapGetOr($d$HashKey$K, m, k, d) {
  return m.has(k) ? m.get(k) : d;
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

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(c, xs) {
  return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeRuns(c, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$pushRuns(c, xs, Nil), Nil);
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$pushRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let xs = $p1;
    let stack = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return stack; }
      default: { let h = $v.head; let t = $v.tail; $p0 = c; $p1 = t; $p2 = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$carryRun(c, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun(0n, Cons(h, Nil)), stack); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeRuns($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let stack = $p1;
    let acc = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = c; $p1 = rest; $p2 = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeBy(c, r.run, acc); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$carryRun($p0, $p1, $p2) {
  while (true) {
    let c = $p0;
    let r = $p1;
    let stack = $p2;
    let $v = stack;
    switch ($v.tag) {
      case "Nil": { return Cons(r, Nil); }
      default: { let top = $v.head; let rest = $v.tail; if (top.height === r.height) {
  $p0 = c;
  $p1 = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun(r.height + 1n, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeBy(c, top.run, r.run));
  $p2 = rest;
  continue;
} else {
  return Cons(r, stack);
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dlist$m$mergeBy($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let c = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = ys; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let a = $v.head; let as = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $b = xs; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let b = $v1.head; let bs = $v1.tail; if (c(a, b) <= 0n) {
  let $n = Cons(a, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = c;
  $p1 = as;
  $p2 = ys;
  continue;
} else {
  let $n = Cons(b, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = c;
  $p1 = xs;
  $p2 = bs;
  continue;
} }
} }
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

function zWire(tens, ones) {
  return MkWire(OfLetter(Lz), OfDigit(tens), OfDigit(ones));
}

const zNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(zWire, digits, digits);

function startsZ(w) {
  return alnumEq(w.first, OfLetter(Lz));
}

function notAmong(names) {
  return (w) => allWith((n) => wireEq(w, n) ? false : true, names);
}

function numbered(names) {
  return (w) => startsZ(w) ? anyWith((n) => wireEq(w, n), names) : true;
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

function renamed($p0, $p1) {
  while (true) {
    let pairs = $p0;
    let w = $p1;
    let $v = pairs;
    switch ($v.tag) {
      case "Nil": { return w; }
      default: { let p = $v.head; let rest = $v.tail; if (wireEq(w, p.one)) {
  return p.other;
} else {
  if (wireEq(w, p.other)) {
    return p.one;
  } else {
    $p0 = rest;
    $p1 = w;
    continue;
  }
} }
    }
  }
}

function regate(pairs) {
  return (g) => MkGate(g.a, g.kind, g.b, renamed(pairs, g.out));
}

function rewired(pairs, d) {
  return MkDevice(d.starts, map(regate(pairs), d.gates));
}

function wiresOf(pairs) {
  const $s = pairs;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: { let p = $s.head; return Cons(p.one, Cons(p.other, wiresOf($s.tail))); }
  }
}

function part2$m$apart(v, w) {
  const a = wireEq(v, w);
  return a ? false : true;
}

function isOutput(gates) {
  return (w) => anyWith((g) => wireEq(g.out, w), gates);
}

function goodPairs(count, gates, pairs) {
  const a = Nat$whas$wEq$m$eq(lengthNat(pairs), count);
  const b = (((a) => (((b) => a ? b : false))(allWith(isOutput(gates), wiresOf(pairs)))))(allPairs(part2$m$apart, wiresOf(pairs)));
  return a ? b : false;
}

function fourPairs(gates, pairs) {
  return goodPairs(S(S(S(S(Z)))), gates, pairs);
}

function wireNamed(l) {
  return (tens, ones) => MkWire(l, OfDigit(tens), OfDigit(ones));
}

const xNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(wireNamed(OfLetter(Lx)), digits, digits);

const yNames = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product(wireNamed(OfLetter(Ly)), digits, digits);

function among(names) {
  return (w) => anyWith((n) => wireEq(w, n), names);
}

function begins(starts) {
  return (w) => anyWith((s) => wireEq(s.w, w), starts);
}

function noOtherInput(n) {
  return (w) => alnumEq(w.first, OfLetter(Lx)) ? among($n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames))(w) : alnumEq(w.first, OfLetter(Ly)) ? among($n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames))(w) : true;
}

function inputsAre(d, n) {
  const a = allWith(begins(d.starts), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames));
  const b = (((a) => (((b) => a ? b : false))(everyWire(d, noOtherInput(n)))))(allWith(begins(d.starts), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames)));
  return a ? b : false;
}

function before(v, w) {
  return wireCode(v) < wireCode(w);
}

function rising($p0) {
  while (true) {
    let ws = $p0;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let v = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let w = $v1.head; if (before(v, w)) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function namesAre(pairs, names) {
  const a = rising(names);
  const b = (((a) => (((b) => a ? b : false))(allWith(among(wiresOf(pairs)), names))))(allWith(among(names), wiresOf(pairs)));
  return a ? b : false;
}

function answerText(names) {
  return joinWith(",", map(wireText, names));
}

function source(t, w) {
  return tabFind(wireEq, t, wireCode(w), w);
}

function kindEq(k, l) {
  const $s = k;
  switch ($s.tag) {
    case "AndGate": { const $s$1 = l; switch ($s$1.tag) {
  case "AndGate": { return true; }
  case "OrGate":
  default: return false;
} }
    case "OrGate": { const $s$1 = l; switch ($s$1.tag) {
  case "OrGate": { return true; }
  case "AndGate":
  default: return false;
} }
    default: { const $s$1 = l; switch ($s$1.tag) {
  case "XorGate": { return true; }
  case "AndGate":
  default: return false;
} }
  }
}

function gateEq(g, h) {
  const a = kindEq(g.kind, h.kind);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(wireEq(g.out, h.out))))(wireEq(g.b, h.b)))))(wireEq(g.a, h.a));
  return a ? b : false;
}

function isGate(o, g) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return gateEq($s.value.i, g);
  }
}

function wired(t, k, a, b, c) {
  return isGate(source(t, c), MkGate(a, k, b, c)) ? true : isGate(source(t, c), MkGate(b, k, a, c));
}

function rowOk(t, r, x, y, c, z) {
  const a = wired(t, XorGate, x, y, r.half);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(wired(t, OrGate, r.made, r.passed, r.next))))(wired(t, AndGate, r.half, c, r.passed)))))(wired(t, XorGate, r.half, c, z)))))(wired(t, AndGate, x, y, r.made));
  return a ? b : false;
}

function rowsOk($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let ss = $p0;
    let gs = $p1;
    let t = $p2;
    let rows = $p3;
    let xs = $p4;
    let ys = $p5;
    let c = $p6;
    let names = $p7;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { let $v2 = names; switch ($v2.tag) {
  case "Nil": { return false; }
  default: {
  const a = wireEq(c, $v2.head);
  return (((b) => a ? b : false))(everyWire(MkDevice(ss, gs), notAmong($v2.tail)));
}
} }
  default: return false;
} }
      default: { let x = $v.head; let xt = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let yt = $v1.tail; let $v2 = names; switch ($v2.tag) {
  case "Nil": { return false; }
  default: { let z = $v2.head; let more = $v2.tail; let $v3 = rows; switch ($v3.tag) {
  case "Nil": { return false; }
  default: { let r = $v3.head; let rt = $v3.tail; if (rowOk(t, r, x, y, c, z)) {
  $p0 = ss;
  $p1 = gs;
  $p2 = t;
  $p3 = rt;
  $p4 = xt;
  $p5 = yt;
  $p6 = r.next;
  $p7 = more;
  continue;
} else {
  return false;
} }
} }
} }
} }
    }
  }
}

function adderOk(ss, gs, t, c, rows, xs, ys, names) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: { let x = $s.head; const $s$1 = ys; switch ($s$1.tag) {
  case "Nil": { return false; }
  default: { let y = $s$1.head; const $s$2 = names; switch ($s$2.tag) {
  case "Nil": { return false; }
  default: { let z = $s$2.head; const a = (((a) => (((b) => a ? b : false))(wired(t, AndGate, x, y, c))))(wired(t, XorGate, x, y, z)); const b = rowsOk(ss, gs, t, rows, $s.tail, $s$1.tail, c, $s$2.tail); return a ? b : false; }
} }
} }
  }
}

function sourcesOk(ss, gs, t) {
  const a = allWith((s) => (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(o)))(source(t, s.w)), ss);
  const b = allWith((g) => isGate(source(t, g.out), g), gs);
  return a ? b : false;
}

function part2$m$certify(d, pairs, n, t, c, rows, names) {
  return whenTrue(fourPairs(d.gates, pairs), (ok4) => whenTrue(inputsAre(rewired(pairs, d), n), (oki) => whenTrue(everyWire(rewired(pairs, d), numbered(zNames)), (okz) => whenTrue(adderOk(d.starts, rewired(pairs, d).gates, t, c, rows, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, xNames), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(n, yNames), zNames), (oka) => whenTrue(sourcesOk(d.starts, rewired(pairs, d).gates, t), (oks) => whenTrue(namesAre(pairs, names), (okn) => Mended(MkRepair(pairs, n, names)), part2$m$Refused("refused: the names are not those of the pairs, in order")), part2$m$Refused("refused: two gates write to one wire, or a gate writes to a wire that starts with a value")), part2$m$Refused("refused: after the swaps the gates are not an adder")), part2$m$Refused("refused: a wire starts with z and isn't z and two digits")), part2$m$Refused("refused: the wires that start with x and y are not x00, x01, ... and y00, y01, ..., equally many")), part2$m$Refused("refused: not four pairs of different gates"));
}

function kindNo(k) {
  const $s = k;
  switch ($s.tag) {
    case "AndGate": { return 0n; }
    case "OrGate": { return 1n; }
    default: return 2n;
  }
}

function gateKey(k, a, b) {
  return (a < b ? a * 46656n + b : b * 46656n + a) * 3n + kindNo(k);
}

function codeNow(b, g) {
  return arrayGetOr(b.codes, arrayGetOr(b.outs, g, -1n), -1n);
}

function gateAt(b, k, g, h) {
  return hashMapGetOr(Int$whas$wHashKey, b.at, gateKey(k, codeNow(b, g), codeNow(b, h)), -1n);
}

function part2$m$fits(b, i, c) {
  const $sh3_half = arrayGetOr(b.halves, i, -1n);
  if (i === 0n) {
    return codeNow(b, $sh3_half) === arrayGetOr(b.zs, 0n, -2n) ? arrayGetOr(b.mades, 0n, -1n) : -1n;
  } else {
}
  if (i === b.n) {
    return codeNow(b, c) === arrayGetOr(b.zs, i, -2n) ? c : -1n;
  } else {
}
  const $sh4_sum = gateAt(b, XorGate, $sh3_half, c);
  if ($sh4_sum < 0n) {
    return -1n;
  } else {
}
  if (codeNow(b, $sh4_sum) !== arrayGetOr(b.zs, i, -2n)) {
    return -1n;
  } else {
}
  const passed = gateAt(b, AndGate, $sh3_half, c);
  if (passed < 0n) {
    return -1n;
  } else {
}
  return gateAt(b, OrGate, arrayGetOr(b.mades, i, -1n), passed);
}

function walk(b, last) {
  let c = -1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i <= last))) {
        break;
      } else {
}
      const next = part2$m$fits(b, i, c);
      if (next < 0n) {
        return MkStop(i, c, false);
      } else {
}
      c = next;
    }
  }
  return MkStop(last, c, true);
}

function exchange(b, p, q) {
  const u = arrayGetOr(b.outs, p, -1n);
  {
    const x = arrayGetOr(b.outs, q, -1n);
    ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(b.outs, p, x);
  }
  {
    const $x1 = b.outs;
    const $x2 = q;
    const $x3 = u;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  return {};
}

function hasInt($p0, $p1) {
  while (true) {
    let xs = $p0;
    let x = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let rest = $v.tail; if (y === x) {
  return true;
} else {
  $p0 = rest;
  $p1 = x;
  continue;
} }
    }
  }
}

function writes(b, g, code, m) {
  if (!m.ok) {
    return m;
  } else {
}
  if (codeNow(b, g) === code) {
    return m;
  } else {
}
  const q = hashMapGetOr(Int$whas$wHashKey, b.writer, code, -1n);
  if (q < 0n || g < 0n || hasInt(m.gates, g) || hasInt(m.gates, q) || lengthAcc(m.gates, 0n) >= 8n) {
    return MkMoves(false, m.gates);
  } else {
}
  exchange(b, g, q);
  return MkMoves(true, Cons(g, Cons(q, m.gates)));
}

function undo(b, gates, keep) {
  return lengthAcc(gates, 0n) <= keep ? {} : ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return {}; }
    default: { let p = $sw.head; let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return {}; }
    default: { let q = $sw.head; let more = $sw.tail; return undoOne(b, p, q, more, keep); }
  }
} }
  }
}))(gates);
}

function undoOne(b, p, q, more, keep) {
  exchange(b, p, q);
  return undo(b, more, keep);
}

function sumFrom(b, i, c, used, found) {
  const $sh5_half = arrayGetOr(b.halves, i, -1n);
  const z = arrayGetOr(b.zs, i, -2n);
  if (i === 0n) {
    return sumDone(b, 0n, c, writes(b, $sh5_half, z, MkMoves(true, used)), used, found);
  } else {
}
  if (i === b.n) {
    return sumDone(b, i, c, writes(b, c, z, MkMoves(true, used)), used, found);
  } else {
}
  const $sh7_sum = gateAt(b, XorGate, $sh5_half, c);
  if (codeNow(b, $sh7_sum) === z) {
    return carryFrom(b, i, c, used, found);
  } else {
}
  {
    let g = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        g = g + 1n;
      } else {
}
      $forfirst = false;
      if (!((g < b.size))) {
        break;
      } else {
}
      {
        const $s = arrayGetOr(b.ins, g, MkEnds(AndGate, -1n, -1n));
        {
          const k = $s.k;
          const u = $s.a;
          const v = $s.b;
          if (kindEq(k, XorGate)) {
            sumDone(b, i, c, writes(b, g, z, writes(b, c, v, writes(b, $sh5_half, u, MkMoves(true, used)))), used, found);
            sumDone(b, i, c, writes(b, g, z, writes(b, c, u, writes(b, $sh5_half, v, MkMoves(true, used)))), used, found);
          } else {
}
        }
      }
    }
  }
  return {};
}

function sumDone(b, i, c, now, before, found) {
  if (!now.ok) {
    return undo(b, now.gates, lengthAcc(before, 0n));
  } else {
}
  goOn(b, i, c, now.gates, found);
  return undo(b, now.gates, lengthAcc(before, 0n));
}

function goOn(b, i, c, us, found) {
  if (i === 0n) {
    return sumFrom(b, 1n, arrayGetOr(b.mades, 0n, -1n), us, found);
  } else {
}
  if (i < b.n) {
    return carryFrom(b, i, c, us, found);
  } else {
}
  if (!walk(b, b.n).fine) {
    return {};
  } else {
}
  {
    const $x1 = found;
    const $x2 = us;
    $x1.push($x2);
    return undefined;
  }
}

function carryFrom(b, i, c, used, found) {
  const made = arrayGetOr(b.mades, i, -1n);
  const passed = gateAt(b, AndGate, arrayGetOr(b.halves, i, -1n), c);
  if (passed < 0n) {
    return {};
  } else {
}
  const next = gateAt(b, OrGate, made, passed);
  if (next >= 0n) {
    return sumFrom(b, i + 1n, next, used, found);
  } else {
}
  {
    let g = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        g = g + 1n;
      } else {
}
      $forfirst = false;
      if (!((g < b.size))) {
        break;
      } else {
}
      {
        const $s = arrayGetOr(b.ins, g, MkEnds(AndGate, -1n, -1n));
        {
          const k = $s.k;
          const u = $s.a;
          const v = $s.b;
          if (kindEq(k, OrGate)) {
            carryDone(b, i, g, writes(b, passed, v, writes(b, made, u, MkMoves(true, used))), used, found);
            carryDone(b, i, g, writes(b, passed, u, writes(b, made, v, MkMoves(true, used))), used, found);
          } else {
}
        }
      }
    }
  }
  return {};
}

function carryDone(b, i, next, now, before, found) {
  if (!now.ok) {
    return undo(b, now.gates, lengthAcc(before, 0n));
  } else {
}
  if (!walk(b, i).fine) {
    return undo(b, now.gates, lengthAcc(before, 0n));
  } else {
}
  sumFrom(b, i + 1n, next, now.gates, found);
  return undo(b, now.gates, lengthAcc(before, 0n));
}

function benchOf(d) {
  const wires = [];
  const codes = [];
  const outs = [];
  const at = new Map();
  const writer = new Map();
  const ins = [];
  let size = 0n;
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
          const $x1 = wires;
          const $x2 = g.out;
          $x1.push($x2);
        }
        {
          const x = wireCode(g.out);
          ((($x1, $x2) => {
  $x1.push($x2);
}))(codes, x);
        }
        {
          const $x1 = outs;
          const $x2 = size;
          $x1.push($x2);
        }
        {
          const x = MkEnds(g.kind, wireCode(g.a), wireCode(g.b));
          ((($x1, $x2) => {
  $x1.push($x2);
}))(ins, x);
        }
        {
          const k = wireCode(g.out);
          ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(writer, k, size);
        }
        {
          const k = gateKey(g.kind, wireCode(g.a), wireCode(g.b));
          ((($x1, $x2, $x3) => {
  $x1.set($x2, $x3);
}))(at, k, size);
        }
        size = size + 1n;
      }
    }
  }
  let n = 0n;
  {
    let $forcur = d.starts;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const s = $forcur.head;
      $forcur = $forcur.tail;
      {
        if (alnumEq(s.w.first, OfLetter(Lx))) {
          n = n + 1n;
        } else {
}
      }
    }
  }
  const xs = arrayFromList(map(wireCode, xNames));
  const ys = arrayFromList(map(wireCode, yNames));
  const halves = [];
  const mades = [];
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
      const $sh14_x = arrayGetOr(xs, i, -1n);
      const $sh15_y = arrayGetOr(ys, i, -1n);
      {
        const x = hashMapGetOr(Int$whas$wHashKey, at, gateKey(XorGate, $sh14_x, $sh15_y), -1n);
        ((($x1, $x2) => {
  $x1.push($x2);
}))(halves, x);
      }
      {
        const x = hashMapGetOr(Int$whas$wHashKey, at, gateKey(AndGate, $sh14_x, $sh15_y), -1n);
        ((($x1, $x2) => {
  $x1.push($x2);
}))(mades, x);
      }
    }
  }
  return MkBench(size, n, wires, codes, outs, at, halves, mades, arrayFromList(map(wireCode, zNames)), writer, ins);
}

const noWire = ((($cse0) => MkWire($cse0, $cse0, $cse0)))(OfDigit(D0));

function wireFrom(b, g) {
  return arrayGetOr(b.wires, arrayGetOr(b.outs, g, -1n), noWire);
}

function byWire(v, w) {
  return wireCode(v) - wireCode(w);
}

function pairsFrom($p0, $p1, $p2) {
  while (true) {
    let b = $p0;
    let used = $p1;
    let acc = $p2;
    let $v = used;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let p = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return acc; }
  default: { let q = $v1.head; let more = $v1.tail; $p0 = b; $p1 = more; $p2 = Cons(part2$m$MkPair(arrayGetOr(b.wires, p, noWire), arrayGetOr(b.wires, q, noWire)), acc); continue; }
} }
    }
  }
}

function planOf(b, pairs, used) {
  let more = used;
  let go = true;
  while (true) {
    if (!go) {
      break;
    } else {
}
    {
      const $s = more;
      if ($s.tag === "Nil") {
        go = false;
      } else {
        {
          const p = $s.head;
          const rest = $s.tail;
          {
            const $s = rest;
            if ($s.tag === "Nil") {
              go = false;
            } else {
              {
                const q = $s.head;
                const others = $s.tail;
                exchange(b, p, q);
                more = others;
              }
            }
          }
        }
      }
    }
  }
  const rows = [];
  let c = arrayGetOr(b.mades, 0n, -1n);
  {
    let i = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < b.n))) {
        break;
      } else {
}
      const $sh8_half = arrayGetOr(b.halves, i, -1n);
      const made = arrayGetOr(b.mades, i, -1n);
      const passed = gateAt(b, AndGate, $sh8_half, c);
      const next = gateAt(b, OrGate, made, passed);
      {
        const x = MkStage(wireFrom(b, $sh8_half), wireFrom(b, made), wireFrom(b, passed), wireFrom(b, next));
        ((($x1, $x2) => {
  $x1.push($x2);
}))(rows, x);
      }
      c = next;
    }
  }
  return MkPlan(pairs, intToNat(b.n), wireFrom(b, arrayGetOr(b.mades, 0n, -1n)), arrayToList(rows), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(byWire, wiresOf(pairs)));
}

function tableOf(gs) {
  const items = [];
  {
    let $forcur = listedAll(gs, Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const l = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const x = MkTabItem(wireCode(l.i.out), l.i.out, l);
          ((($x1, $x2) => {
  $x1.push($x2);
}))(items, x);
        }
      }
    }
  }
  return tabFromItems(items);
}

function mend(d) {
  const b = benchOf(d);
  if (b.n === 0n || b.n > 99n) {
    return part2$m$Refused("refused: the device must have between 1 and 99 wires that start with x");
  } else {
}
  const found = [];
  sumFrom(b, 0n, -1n, Nil, found);
  let best = None;
  let text = "";
  {
    let $forcur = arrayToList(found);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const used = $forcur.head;
      $forcur = $forcur.tail;
      {
        const t = answerText($n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(byWire, wiresOf(pairsFrom(b, used, Nil))));
        if (!((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(best) && !String$whas$wEq.eq(t, text)) {
          return part2$m$Refused("refused: more than one set of swaps makes it add");
        } else {
}
        best = Some(used);
        text = t;
      }
    }
  }
  {
    const $s = best;
    if ($s.tag === "None") {
      return part2$m$Refused("refused: found no four swaps that make it add");
    } else {
      {
        const used = $s.value;
        if (lengthAcc(used, 0n) < 8n) {
          return part2$m$Refused("refused: fewer than four swaps make it add");
        } else {
}
        const p = planOf(b, pairsFrom(b, used, Nil), used);
        return part2$m$certify(d, p.pairs, p.n, tableOf(rewired(p.pairs, d).gates), p.carry, p.rows, p.names);
      }
    }
  }
}

function part2$m$report(text) {
  const $s = readDoc(deviceText, deviceOf, text);
  switch ($s.tag) {
    case "None": { return "refused: not a section of lines like x00: 1, an empty line, and a section of lines like x00 AND y00 -> z00"; }
    default: return part2$m$reportOn(mend($s.value.doc));
  }
}

function part2$m$reportOn(o) {
  const $s = o;
  switch ($s.tag) {
    case "part2.Refused": { return $s.why; }
    default: return answerText($s.r.names);
  }
}

function part2$m$main() {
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}

function z0(d) {
  return MkWire(OfLetter(Lz), OfDigit(D0), OfDigit(d));
}

function x0(d) {
  return MkWire(OfLetter(Lx), OfDigit(D0), OfDigit(d));
}

function y0(d) {
  return MkWire(OfLetter(Ly), OfDigit(D0), OfDigit(d));
}

function both0(d, z) {
  return MkGate(x0(d), AndGate, y0(d), z0(z));
}

const scrambledAnd = Cons(both0(D0, D5), Cons(both0(D1, D2), Cons(both0(D2, D1), Cons(both0(D3, D3), Cons(both0(D4, D4), Cons(both0(D5, D0), Nil))))));

const andPairs = Cons(part2$m$MkPair(z0(D5), z0(D0)), Cons(part2$m$MkPair(z0(D1), z0(D2)), Nil));

const a3 = OfLetter(La);

const textNames = ((($cse5) => ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(MkWire(a3, a3, a3), Cons(MkWire(a3, $cse0, $cse1), Cons(MkWire($cse2, $cse2, $cse2), Cons(MkWire($cse1, $cse1, $cse1), Cons(MkWire($cse3, $cse3, $cse3), Cons(MkWire($cse0, $cse0, $cse0), Cons(MkWire($cse4, OfDigit(D2), OfDigit(D4)), Cons(MkWire($cse4, $cse5, $cse5), Nil))))))))))(OfLetter(Lo))))(OfLetter(Lc))))(OfLetter(Lb))))(OfLetter(Le))))(OfLetter(Lz))))(OfDigit(D9));
part2$m$main();
