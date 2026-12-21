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

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const $n$d$n$d$d$n$d$n$d$dlib$dlist$m$MkRun = (height, run) => ({ tag: ":.:..:.:..lib.list.MkRun", height, run });

const MkListed = (i) => ({ tag: "MkListed", i });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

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

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const MkRule = (first, then) => ({ tag: "MkRule", first, then });

const MkUpdate = (front, mid, back) => ({ tag: "MkUpdate", front, mid, back });

const MkManual = (rules, updates) => ({ tag: "MkManual", rules, updates });

const MkTable = (t, m) => ({ tag: "MkTable", t, m });

const MkSofar = (total) => ({ tag: "MkSofar", total });

const Reached = (a) => ({ tag: "Reached", a });
const Refused = (why) => ({ tag: "Refused", why });

const MkAnswer2 = (m, total) => ({ tag: "MkAnswer2", m, total });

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function decideBool(b) {
  if (b) {
    return Passes;
  } else {
}
  return Fails;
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

function decideAllFrom($p0, $p1) {
  while (true) {
    let d = $p0;
    let rest = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Passes; }
      default: { let x = $v.head; let more = $v.tail; let $v1 = d(x); switch ($v1.tag) {
  case "Passes": { $p0 = d; $p1 = more; continue; }
  default: return Fails;
} }
    }
  }
}

function decidePairsFrom($p0, $p1) {
  while (true) {
    let d = $p0;
    let rest = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Passes; }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decideAllFrom((y) => d(x, y), more); switch ($v1.tag) {
  case "Passes": { $p0 = d; $p1 = more; continue; }
  default: return Fails;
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

function binInt(b) {
  const $s = b;
  switch ($s.tag) {
    case "BZ": { return 0n; }
    case "B0": { return 2n * binInt($s.h); }
    default: return 2n * binInt($s.h) + 1n;
  }
}

function decideOrderFrom($p0, $p1) {
  while (true) {
    let d = $p0;
    let rest = $p1;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Passes; }
      default: { let a = $v.head; let more = $v.tail; let $v1 = more; switch ($v1.tag) {
  case "Nil": { return Passes; }
  default: { let b = $v1.head; let $v2 = d(a, b); switch ($v2.tag) {
  case "Passes": { $p0 = d; $p1 = more; continue; }
  default: return Fails;
} }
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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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

function numDigits(x) {
  return Cons(x.first, x.more);
}

function numOfDigits(d, more) {
  return MkNum(d, more, binFrom(BZ, Cons(d, more)));
}

function numText(x) {
  return digitsText(numDigits(x));
}

function numGuess(s) {
  const $s = numeralOf(s);
  switch ($s.tag) {
    case "None": { return numOfDigits(D0, Cons(D0, Nil)); }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Nil": { return numOfDigits(D0, Cons(D0, Nil)); }
  default: return numOfDigits($s$1.head, $s$1.tail);
} }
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

function pages(u) {
  return appendList(u.front, Cons(u.mid, u.back));
}

function showRule(r) {
  return digitsText(numDigits(r.first)) + ("|" + digitsText(numDigits(r.then)));
}

function showUpdate(u) {
  return joinWith(",", map(numText, pages(u)));
}

function part1$m$write(m) {
  return appendList(map(showRule, m.rules), updatesPart(map(showUpdate, m.updates)));
}

function updatesPart(ls) {
  const $s = ls;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: return Cons("", ls);
  }
}

function ruleOf(s) {
  return MkRule(numGuess(word(stringSplit(s, "|"), 0n)), numGuess(word(stringSplit(s, "|"), 1n)));
}

const noUpdate = MkUpdate(Nil, numOfDigits(D0, Cons(D0, Nil)), Nil);

function middleOf(xs) {
  return cutAt($n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(half(lengthNat(xs)), xs), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(half(lengthNat(xs)), xs));
}

function cutAt(front, rest) {
  const $s = rest;
  switch ($s.tag) {
    case "Nil": { return noUpdate; }
    default: { let m = $s.head; let back = $s.tail; return evenly(front, m, back, decideBool($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(lengthNat(front), lengthNat(back)))); }
  }
}

function evenly(front, m, back, d) {
  const $s = d;
  switch ($s.tag) {
    case "Passes": { return MkUpdate(front, m, back); }
    default: return noUpdate;
  }
}

function updateOf(s) {
  return middleOf(map(numGuess, stringSplit(s, ",")));
}

function guess(ls) {
  return MkManual(map(ruleOf, reverseOnto(beforeOnto(ls, Nil), Nil)), map(updateOf, afterBlank(ls)));
}

function ruleCode(m, r) {
  return binInt(r.first.bin) * m + binInt(r.then.bin);
}

function sameRule(k, q) {
  return binEq(k.first.bin, q.first.bin) ? binEq(k.then.bin, q.then.bin) : false;
}

function part1$m$lookup(t, m, q) {
  return tabFind(sameRule, t, ruleCode(m, q), q);
}

function keyOk() {
  return (k, w) => sameRule(k, w.i);
}

function found(t, m) {
  return (r) => (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(part1$m$lookup(t, m, r));
}

function tableOf(rules, t, m) {
  return whenTrue(tabAll(keyOk(), t), (sound) => whenTrue(allWith(found(t, m), rules), (complete) => Some(MkTable(t, m)), None), None);
}

function part1$m$pairOk(t, m, a, b) {
  const o = part1$m$lookup(t, m, MkRule(b, a));
  const $s = o;
  switch ($s.tag) {
    case "Some": { return Fails; }
    default: return Passes;
  }
}

function decideUpdate(t, m, u) {
  return decideOrder(t, m, pages(u));
}

function decideOrder(t, m, ps) {
  const d = decidePairsFrom((a, b) => part1$m$pairOk(t, m, a, b), ps);
  const $s = d;
  switch ($s.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}

function p2(d, e) {
  return numOfDigits(d, Cons(e, Nil));
}

const n13 = p2(D1, D3);

const n29 = p2(D2, D9);

const n47 = p2(D4, D7);

const n53 = p2(D5, D3);

const n61 = p2(D6, D1);

const n75 = p2(D7, D5);

const n97 = p2(D9, D7);

const exampleRules = Cons(MkRule(n47, n53), Cons(MkRule(n97, n13), Cons(MkRule(n97, n61), Cons(MkRule(n97, n47), Cons(MkRule(n75, n29), Cons(MkRule(n61, n13), Cons(MkRule(n75, n53), Cons(MkRule(n29, n13), Cons(MkRule(n97, n29), Cons(MkRule(n53, n29), Cons(MkRule(n61, n53), Cons(MkRule(n97, n53), Cons(MkRule(n61, n29), Cons(MkRule(n47, n13), Cons(MkRule(n75, n47), Cons(MkRule(n97, n75), Cons(MkRule(n47, n61), Cons(MkRule(n75, n61), Cons(MkRule(n47, n29), Cons(MkRule(n75, n13), Cons(MkRule(n53, n13), Nil)))))))))))))))))))));

const u1 = MkUpdate(Cons(n75, Cons(n47, Nil)), n61, Cons(n53, Cons(n29, Nil)));

const u2 = MkUpdate(Cons(n97, Cons(n61, Nil)), n53, Cons(n29, Cons(n13, Nil)));

const u3 = MkUpdate(Cons(n75, Nil), n29, Cons(n13, Nil));

const u4 = MkUpdate(Cons(n75, Cons(n97, Nil)), n47, Cons(n61, Cons(n53, Nil)));

const u5 = MkUpdate(Cons(n61, Nil), n13, Cons(n29, Nil));

const u6 = MkUpdate(Cons(n97, Cons(n13, Nil)), n75, Cons(n29, Cons(n47, Nil)));

const four = numOfDigits(D4, Nil);

const smallManual = MkManual(Cons(MkRule(numOfDigits(D1, Nil), numOfDigits(D2, Nil)), Cons(MkRule(numOfDigits(D3, Nil), four), Nil)), Cons(MkUpdate(Cons(numOfDigits(D1, Nil), Nil), numOfDigits(D5, Nil), Cons(numOfDigits(D2, Nil), Nil)), Cons(MkUpdate(Cons(numOfDigits(D2, Nil), Nil), numOfDigits(D6, Nil), Cons(numOfDigits(D1, Nil), Nil)), Cons(MkUpdate(Cons(numOfDigits(D3, Nil), Cons(numOfDigits(D7, Nil), Nil)), four, Cons(numOfDigits(D8, Nil), Cons(numOfDigits(D9, Nil), Nil))), Nil))));

const part1$m$one = numOfDigits(D1, Nil);

const part1$m$two = numOfDigits(D2, Nil);

const part1$m$three = numOfDigits(D3, Nil);

function codeBound($p0, $p1) {
  while (true) {
    let rules = $p0;
    let acc = $p1;
    let $v = rules;
    switch ($v.tag) {
      case "Nil": { return acc + 1n; }
      default: { let r = $v.head; let rest = $v.tail; $p0 = rest; $p1 = maxInt(acc, maxInt(binInt(r.first.bin), binInt(r.then.bin))); continue; }
    }
  }
}

function maxInt(a, b) {
  return a < b ? b : a;
}

function buildTab(rules, m) {
  const items = [];
  {
    let $forcur = listedAll(rules, Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const w = $forcur.head;
      $forcur = $forcur.tail;
      {
        {
          const x = MkTabItem(ruleCode(m, w.i), w.i, w);
          ((($x1, $x2) => {
  $x1.push($x2);
}))(items, x);
        }
      }
    }
  }
  return tabFromItems(items);
}

function decideSame(a, b) {
  const d = decideBool(binEq(a.bin, b.bin));
  const $s = d;
  switch ($s.tag) {
    case "Passes": { return Passes; }
    default: return Fails;
  }
}

function aheadOk(t, m, a, b) {
  return aheadBy(t, m, a, b, decideSame(a, b));
}

function aheadBy(t, m, a, b, ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Passes": { return Passes; }
    default: { const $s$1 = part1$m$pairOk(t, m, b, a); switch ($s$1.tag) {
  case "Passes": { return Fails; }
  default: return Passes;
} }
  }
}

function ruled(t, m, x, y) {
  const o = part1$m$lookup(t, m, MkRule(x, y));
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return true;
  }
}

function kahn(t, m, ps) {
  const zero = numOfDigits(D0, Nil);
  const a = arrayFromList(ps);
  const n = BigInt(a.length);
  const need = arrayFill(n, 0n);
  const placed = arrayFill(n, false);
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
      const y = arrayGetOr(a, i, zero);
      {
        let j = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            j = j + 1n;
          } else {
}
          $forfirst = false;
          if (!((j < n))) {
            break;
          } else {
}
          const x = arrayGetOr(a, j, zero);
          if (j !== i && ruled(t, m, x, y)) {
            {
              const x = arrayGetOr(need, i, 0n) + 1n;
              ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(need, i, x);
            }
          } else {
}
        }
      }
    }
  }
  let out = Nil;
  {
    let r = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        r = r + 1n;
      } else {
}
      $forfirst = false;
      if (!((r < n))) {
        break;
      } else {
}
      let pick = -1n;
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
          const done = arrayGetOr(placed, i, true);
          const left = arrayGetOr(need, i, 1n);
          if (pick < 0n && !done && left === 0n) {
            pick = i;
          } else {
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
          const done = arrayGetOr(placed, i, true);
          if (pick < 0n && !done) {
            pick = i;
          } else {
}
        }
      }
      {
        const $x1 = placed;
        const $x2 = pick;
        const $x3 = true;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      const p = arrayGetOr(a, pick, zero);
      out = Cons(p, out);
      {
        let j = 0n;
        let $forfirst = true;
        while (true) {
          if (!$forfirst) {
            j = j + 1n;
          } else {
}
          $forfirst = false;
          if (!((j < n))) {
            break;
          } else {
}
          const done = arrayGetOr(placed, j, true);
          const y = arrayGetOr(a, j, zero);
          if (!done && ruled(t, m, p, y)) {
            {
              const x = arrayGetOr(need, j, 0n) - 1n;
              ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(need, j, x);
            }
          } else {
}
        }
      }
    }
  }
  return reverseOnto(out, Nil);
}

function rankIn($p0, $p1, $p2) {
  while (true) {
    let order = $p0;
    let a = $p1;
    let i = $p2;
    let $v = order;
    switch ($v.tag) {
      case "Nil": { return i; }
      default: { let x = $v.head; let rest = $v.tail; if (binEq(x.bin, a.bin)) {
  return i;
} else {
  $p0 = rest;
  $p1 = a;
  $p2 = i + 1n;
  continue;
} }
    }
  }
}

function byRank(order) {
  return (a, b) => rankIn(order, a, 0n) - rankIn(order, b, 0n);
}

function intOr(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return 0n; }
    default: return binInt($s.value.bin);
  }
}

function midPageInt(ys) {
  return intOr($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ys, half(lengthNat(ys))));
}

function fixedOne(ys, a) {
  return Reached(MkSofar(midPageInt(ys) + a.total));
}

function fixWith(t, m, a, ys) {
  const $s = decideOrder(t, m, ys);
  switch ($s.tag) {
    case "Fails": { return Refused("refused: an update, sorted by the rules, still breaks one of them"); }
    default: { const $s$1 = decideOrderFrom((x, y) => aheadOk(t, m, x, y), ys); switch ($s$1.tag) {
  case "Fails": { return Refused("refused: no rule orders two neighbouring pages of a sorted update"); }
  default: return fixedOne(ys, a);
} }
  }
}

function fixBy(t, m, u, a, c) {
  return fixWith(t, m, a, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$sortBy(c, pages(u)));
}

function settleOne(t, m, u, a) {
  const $s = decideUpdate(t, m, u);
  switch ($s.tag) {
    case "Passes": { return Reached(MkSofar(a.total)); }
    default: return fixBy(t, m, u, a, byRank(kahn(t, m, pages(u))));
  }
}

function settleBack($p0, $p1, $p2, $p3) {
  while (true) {
    let t = $p0;
    let m = $p1;
    let back = $p2;
    let a = $p3;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return Reached(a); }
      default: { let u = $v.head; let rest = $v.tail; let $v1 = settleOne(t, m, u, a); switch ($v1.tag) {
  case "Reached": { let b = $v1.a; $p0 = t; $p1 = m; $p2 = rest; $p3 = b; continue; }
  default: return Refused($v1.why);
} }
    }
  }
}

const fix1 = Cons(n97, Cons(n75, Cons(n47, Cons(n61, Cons(n53, Nil)))));

const part2$m$one = numOfDigits(D1, Nil);

const part2$m$two = numOfDigits(D2, Nil);

const part2$m$three = numOfDigits(D3, Nil);

const oneTwo = Cons(MkRule(part2$m$one, part2$m$two), Nil);

const twoThree = Cons(MkRule(part2$m$one, part2$m$two), Cons(MkRule(part2$m$two, part2$m$three), Nil));

function settled(lines, m, tb) {
  const $s = settleBack(tb.t, tb.m, reverseOnto(m.doc.updates, Nil), MkSofar(0n));
  switch ($s.tag) {
    case "Reached": { return showInt(MkAnswer2(m, $s.a.total).total); }
    default: return $s.why;
  }
}

function part2$m$solve(lines, m) {
  const rules = m.doc.rules;
  const k = codeBound(rules, 0n);
  const t = buildTab(rules, k);
  const $s = tableOf(rules, t, k);
  switch ($s.tag) {
    case "None": { return "refused: the table of rules doesn't hold every rule"; }
    default: return settled(lines, m, $s.value);
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day05/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  const lines = exactLines(txt);
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: the input doesn't read as rules, an empty line, and updates of odd length"; }
    default: { let m = $sw.value; return part2$m$solve(lines, m); }
  }
}))(readDoc(part1$m$write, guess, lines)));
}
part2$m$main();
