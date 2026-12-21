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

const KeyInt = { tag: "KeyInt" };

const Corner = (v) => ({ tag: "Corner", v });
const Split = (off, on) => ({ tag: "Split", off, on });

const Leaf = { tag: "Leaf" };
const Node = (left, code, key, value, right) => ({ tag: "Node", left, code, key, value, right });

const MkTabItem = (code, key, value) => ({ tag: "MkTabItem", code, key, value });

const Least = (P, n) => "Least";


const MkSubset = (s, a) => ({ tag: "MkSubset", s, a });

const MkRead = (items) => ({ tag: "MkRead", items });

const MkMachine = (n, b, goal, buttons, jolts) => ({ tag: "MkMachine", n, b, goal, buttons, jolts });

const Configured2 = (m, k) => "Configured2";

const Solved2 = (m) => "Solved2";
const MkSolved2 = (k) => ({ tag: "MkSolved2", k });

const FoundIt2 = (solved) => ({ tag: "FoundIt2", solved });
const NoPlan2 = { tag: "NoPlan2" };
const NotFound2 = (why) => ({ tag: "NotFound2", why });

const Answer2 = (ms) => "Answer2";
const MkAnswer2 = (total) => ({ tag: "MkAnswer2", total });

const MkCtx = (sums, sizes, buckets, memo, choice, items) => ({ tag: "MkCtx", sums, sizes, buckets, memo, choice, items });

const Certified2 = (answer) => ({ tag: "Certified2", answer });
const Unmet2 = (why) => ({ tag: "Unmet2", why });
const Refused2 = (why) => ({ tag: "Refused2", why });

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

function natSub($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = b;
    switch ($v.tag) {
      case "Z": { return a; }
      default: { let q = $v.pred; let $v1 = a; switch ($v1.tag) {
  case "Z": { return Z; }
  default: { let p = $v1.pred; $p0 = p; $p1 = q; continue; }
} }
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

function fable$nlist$m$any($p0, $p1) {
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

function optionMapFS(m, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(FS($s.value));
  }
}

function fromInt(k, n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return None; }
    default: { let m = $s.pred; return k < 0n ? None : k === 0n ? Some(FZ) : optionMapFS(m, fromInt(k - 1n, m)); }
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

function fable$nvec$m$map($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let h = $v.head; let t = $v.tail; let $n = VCons(f(h), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = f; $p1 = t; continue; }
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

const Int$whas$wHashKey = { keyIs: () => KeyInt };

function hashMapGetOr($d$HashKey$K, m, k, d) {
  return m.has(k) ? m.get(k) : d;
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

function $n$d$n$d$d$n$d$n$d$dlib$dnat$m$odd($p0) {
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return false; }
      default: { let m = $v.pred; let $v1 = m; switch ($v1.tag) {
  case "Z": { return true; }
  default: { let j = $v1.pred; $p0 = j; continue; }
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

function cubeAt($p0, $p1) {
  while (true) {
    let t = $p0;
    let s = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Corner": { return $v.v; }
      default: { let a = $v.off; let b = $v.on; let $v1 = s; {
  let x = $v1.head;
  let r = $v1.tail;
  if (x) {
    $p0 = b;
    $p1 = r;
    continue;
  } else {
    $p0 = a;
    $p1 = r;
    continue;
  }
} }
    }
  }
}

function cubeOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let f = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = Corner(f(VNil)); if ($t === undefined) {
  return $b;
} else {
  $t.on = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = Split(cubeOf(k, (s) => f(VCons(false, s))), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.on = $n;
} $t = $n; $p0 = k; $p1 = (s) => f(VCons(true, s)); continue; }
    }
  }
}

function cubeUpdate($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let t = $p1;
    let s = $p2;
    let $v = t;
    switch ($v.tag) {
      case "Corner": { let $b = Corner(f($v.v)); if ($t === undefined) {
  return $b;
} else {
  $t.on = $b;
  return $h;
} }
      default: { let a = $v.off; let b = $v.on; let $v1 = s; {
  let x = $v1.head;
  let r = $v1.tail;
  if (x) {
    let $n = Split(a, undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.on = $n;
    }
    $t = $n;
    $p0 = f;
    $p1 = b;
    $p2 = r;
    continue;
  } else {
    let $b = Split(cubeUpdate(f, a, r), b);
    if ($t === undefined) {
      return $b;
    } else {
      $t.on = $b;
      return $h;
    }
  }
} }
    }
  }
}

function cubeGroupOnto($p0, $p1, $p2) {
  while (true) {
    let key = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = key; $p1 = rest; $p2 = cubeUpdate((ys) => Cons(x, ys), acc, key(x)); continue; }
    }
  }
}

function cubeGroup(n, key, xs) {
  return cubeGroupOnto(key, xs, cubeOf(n, (s) => Nil));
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

function vzero($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; continue; }
    }
  }
}

function vadd($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; {
  let y = $v1.head;
  let ys = $v1.tail;
  let $n = VCons(natAdd(x, y), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = xs;
  $p1 = ys;
  continue;
} }
    }
  }
}

function vsub($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; {
  let y = $v1.head;
  let ys = $v1.tail;
  let $n = VCons(natSub(x, y), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = xs;
  $p1 = ys;
  continue;
} }
    }
  }
}

function vhalf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $n = VCons(half(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; continue; }
    }
  }
}

function vodd($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $n = VCons($n$d$n$d$d$n$d$n$d$dlib$dnat$m$odd(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; continue; }
    }
  }
}

function vtotal($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $ap = x; while (true) {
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
} $p0 = xs; continue; }
    }
  }
}

function vecEqN($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; {
  let y = $v1.head;
  let ys = $v1.tail;
  if ($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(x, y)) {
    $p0 = xs;
    $p1 = ys;
    continue;
  } else {
    return false;
  }
} }
    }
  }
}

function isZeroV($p0) {
  while (true) {
    let a = $p0;
    let $v = a;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = x; switch ($v1.tag) {
  case "Z": { $p0 = xs; continue; }
  default: return false;
} }
    }
  }
}

function natsOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let s = $p0;
    let $v = s;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let on = $v.head; let r = $v.tail; let $n = VCons(on ? S(Z) : Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = r; continue; }
    }
  }
}

function scale($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let x = $p0;
    let c = $p1;
    let $v = c;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let on = $v.head; let r = $v.tail; let $n = VCons(on ? x : Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = x; $p1 = r; continue; }
    }
  }
}

function combo(n, cols, xs) {
  const $s = cols;
  switch ($s.tag) {
    case "VNil": { return vzero(n); }
    default: return vadd(scale(xs.head, $s.head), combo(n, $s.tail, xs.tail));
  }
}

function bump($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let j = $p0;
    let xs = $p1;
    let $v = xs;
    {
      let x = $v.head;
      let rest = $v.tail;
      let $v1 = j;
      switch ($v1.tag) {
        case "FZ": { let $b = VCons(S(x), rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
        default: { let i = $v1.pred; let $n = VCons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = i; $p1 = rest; continue; }
      }
    }
  }
}

function subOff(n, c, cs, p) {
  return MkSubset(VCons(false, p.s), p.a);
}

function subOn(n, c, cs, p) {
  return MkSubset(VCons(true, p.s), vadd(scale(S(Z), c), p.a));
}

function subsets(n, cols) {
  const $s = cols;
  switch ($s.tag) {
    case "VNil": { return Cons(MkSubset(VNil, vzero(n)), Nil); }
    default: { let c = $s.head; let cs = $s.tail; return subsetsFrom(n, c, cs, subsets(n, cs)); }
  }
}

function subsetsFrom(n, c, cs, ps) {
  return appendList(fable$nlist$m$map((p) => subOff(n, c, cs, p), ps), fable$nlist$m$map((p) => subOn(n, c, cs, p), ps));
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
  return keepRead(render, text, fable$nlist$m$map(guess, text));
}

function textLines(txt) {
  return filter((l) => !((BigInt(l.length) === 0n)), fable$nlist$m$map(trim, stringSplit(txt, "\n")));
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

function diagram(v) {
  const $s = v;
  switch ($s.tag) {
    case "VNil": { return ""; }
    default: return (($s.head ? "#" : ".")) + diagram($s.tail);
  }
}

function listed($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let i = $p1;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let r = $v.tail; if (x) {
  let $n = Cons(showInt(i), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = r;
  $p1 = i + 1n;
  continue;
} else {
  $p0 = r;
  $p1 = i + 1n;
  continue;
} }
    }
  }
}

function schematic(button) {
  return "(" + (joinWith(",", listed(button, 0n)) + ")");
}

function render(m) {
  return joinWith(" ", Cons("[" + (diagram(m.goal) + "]"), appendList(toList(fable$nvec$m$map((button) => schematic(button), m.buttons)), Cons("{" + (joinWith(",", fable$nlist$m$map(showInt, m.jolts)) + "}"), Nil))));
}

function maskOf($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let ids = $p1;
    let i = $p2;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(fable$nlist$m$any((j) => j === i, ids), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = ids; $p2 = i + 1n; continue; }
    }
  }
}

function inner(w) {
  return w.slice(Number(1n), Number(BigInt(w.length) - 1n));
}

function numbers(w) {
  return fable$nlist$m$map(parseIntStr, stringSplit(inner(w), ","));
}

function guess(line) {
  const ws = stringSplit(line, " ");
  const lights = fable$nlist$m$map((c) => String$whas$wEq.eq(c, "#"), charsOf(inner(word(ws, 0n))));
  const n = lengthNat(lights);
  const buttons = fable$nlist$m$map((w) => maskOf(n, numbers(w), 0n), filter((w) => String$whas$wEq.eq(w.slice(Number(0n), Number(1n)), "("), ws));
  const jolts = filter((w) => String$whas$wEq.eq(w.slice(Number(0n), Number(1n)), "{"), ws);
  return MkMachine(n, lengthNat(buttons), fromList(lights), fromList(buttons), numbers(word(jolts, 0n)));
}

const part1$m$four = S(S(S(S(Z))));

function part1$m$ids2(a, b) {
  return Cons(a, Cons(b, Nil));
}

const part1$m$exampleOne = MkMachine(part1$m$four, S(S(S(S(S(S(Z)))))), VCons(false, VCons(true, VCons(true, VCons(false, VNil)))), VCons(maskOf(part1$m$four, Cons(3n, Nil), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(1n, 3n), 0n), VCons(maskOf(part1$m$four, Cons(2n, Nil), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(2n, 3n), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(0n, 2n), 0n), VCons(maskOf(part1$m$four, part1$m$ids2(0n, 1n), 0n), VNil)))))), Cons(3n, Cons(5n, Cons(4n, Cons(7n, Nil)))));

const lastTwo = ((($cse0) => Cons($cse0, Cons(FS($cse0), Nil))))(FS(FS(FS(FS(FZ)))));

const h0 = Z;

const h1 = S(Z);

const h2 = S(S(Z));

const h3 = S(S(S(Z)));

function pairC(a, b) {
  return Split(Corner(a), Corner(b));
}

function cube4(a, b, c, d, e, f, g, h) {
  return Split(Split(Split(a, b), Split(c, d)), Split(Split(e, f), Split(g, h)));
}

const exampleHeights = ((($cse1) => ((($cse0) => cube4($cse0, pairC(h2, h1), pairC(h1, h1), pairC(h0, h1), $cse0, $cse1, $cse1, $cse0)))(pairC(h2, h2))))(pairC(h1, h2));

const exampleList = Cons(2n, Cons(2n, Cons(2n, Cons(1n, Cons(1n, Cons(1n, Cons(0n, Cons(1n, Cons(2n, Cons(2n, Cons(1n, Cons(2n, Cons(1n, Cons(2n, Cons(2n, Cons(2n, Nil))))))))))))))));

const part1$m$sixButtons = S(S(S(S(S(S(Z))))));

const zeros = ((($cse0) => cube4($cse0, $cse0, $cse0, $cse0, $cse0, $cse0, $cse0, $cse0)))(pairC(h0, h0));

function raise($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let cs = $p0;
    let button = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = button; {
  let on = $v1.head;
  let more = $v1.tail;
  let $n = VCons(on ? S(c) : c, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = rest;
  $p1 = more;
  continue;
} }
    }
  }
}

function charge($p0, $p1, $p2) {
  while (true) {
    let buttons = $p0;
    let cs = $p1;
    let plan = $p2;
    let $v = plan;
    switch ($v.tag) {
      case "Nil": { return cs; }
      default: { let j = $v.head; let rest = $v.tail; $p0 = buttons; $p1 = raise(cs, index(j, buttons)); $p2 = rest; continue; }
    }
  }
}

function part2$m$fits(c, j) {
  return j >= 0n ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(c, intToNat(j)) : false;
}

function meets($p0, $p1) {
  while (true) {
    let cs = $p0;
    let js = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "VNil": { let $v1 = js; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = js; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let j = $v1.head; let more = $v1.tail; if (part2$m$fits(c, j)) {
  $p0 = rest;
  $p1 = more;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function configures2(m, plan) {
  return meets(charge(m.buttons, vzero(m.n), plan), m.jolts);
}

function Fewest2(m, k) {
  return Least((k) => Configured2(m, k), k);
}

function goalOf($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let js = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $v1 = js; switch ($v1.tag) {
  case "Nil": { let $n = VCons(Z, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = Nil; continue; }
  default: { let j = $v1.head; let more = $v1.tail; let $n = VCons(intToNat(j), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = more; continue; }
} }
    }
  }
}

function counts(b, plan) {
  const $s = plan;
  switch ($s.tag) {
    case "Nil": { return vzero(b); }
    default: return bump($s.head, counts(b, $s.tail));
  }
}

function once(m, s) {
  return combo(m.n, m.buttons, natsOf(s));
}

function bucketsOf(m) {
  return cubeGroup(m.n, (p) => vodd(p.a), subsets(m.n, m.buttons));
}

function codeOf(c) {
  const $s = c;
  switch ($s.tag) {
    case "VNil": { return 0n; }
    default: return natToIntAcc($s.head, 0n) + 512n * codeOf($s.tail);
  }
}

function lookFor(m, t, c) {
  return tabFind(vecEqN, t, codeOf(c), c);
}

function bounds(o, t) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return natLeq($s.value, t);
  }
}

function zeroOk(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Z": { return true; }
  default: return false;
} }
  }
}

function okBy(o, k, oc) {
  const $s = oc;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let w = $s.value; return bounds(o, natAdd(k, natAdd(w, w))); }
  }
}

function childOk(o, k, found) {
  const $s = found;
  switch ($s.tag) {
    case "None": { return false; }
    default: return okBy(o, k, $s.value);
  }
}

function pickAt(m, t, key, o, k, a, c) {
  return vecEqN(vadd(a, vadd(c, c)), key) ? childOk(o, k, lookFor(m, t, c)) : true;
}

function pickBy(m, t, key, o, s, a) {
  return pickAt(m, t, key, o, vtotal(natsOf(s)), a, vhalf(vsub(key, a)));
}

function pickOk(m, t, key, o, p) {
  return pickBy(m, t, key, o, p.s, p.a);
}

function entryBy(m, bk, t, z, key, o) {
  return z ? zeroOk(o) : allWith((p) => pickOk(m, t, key, o, p), cubeAt(bk, vodd(key)));
}

function entryOk(m, bk, t) {
  return (key, o) => entryBy(m, bk, t, isZeroV(key), key, o);
}

function tableOk(m, bk, t) {
  return tabAll(entryOk(m, bk, t), t);
}

function rootOk(found, len) {
  const $s = found;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "None": { return false; }
  default: return natLeq(len, $s$1.value);
} }
  }
}

function rootNone(found) {
  const $s = found;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "None": { return true; }
  default: return false;
} }
  }
}

function certify2(m, plan, t) {
  return certifyWith(m, plan, t, bucketsOf(m));
}

function certifyWith(m, plan, t, bk) {
  return whenTrue(configures2(m, plan), (reached) => whenTrue(tableOk(m, bk, t), (ok) => whenTrue(rootOk(lookFor(m, t, goalOf(m.n, m.jolts)), lengthNat(plan)), (hr) => FoundIt2(MkSolved2(lengthNat(plan))), NotFound2(": the requirements' state is not in the table with a value at least the plan's length")), NotFound2(": an entry of the table fails its test")), NotFound2(": the plan doesn't meet the requirements"));
}

function certifyNone(m, t) {
  return noneWith(m, t, bucketsOf(m));
}

function noneWith(m, t, bk) {
  return whenTrue(tableOk(m, bk, t), (ok) => whenTrue(rootNone(lookFor(m, t, goalOf(m.n, m.jolts))), (hn) => NoPlan2, NotFound2(": the requirements' state is not in the table with no plan")), NotFound2(": an entry of the table fails its test"));
}

function printed2(a) {
  return showInt(natToIntAcc(a.total, 0n));
}

const part2$m$four = S(S(S(S(Z))));

function part2$m$ids2(a, b) {
  return Cons(a, Cons(b, Nil));
}

const part2$m$sixButtons = S(S(S(S(S(S(Z))))));

const part2$m$exampleOne = MkMachine(part2$m$four, part2$m$sixButtons, VCons(false, VCons(true, VCons(true, VCons(false, VNil)))), VCons(maskOf(part2$m$four, Cons(3n, Nil), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(1n, 3n), 0n), VCons(maskOf(part2$m$four, Cons(2n, Nil), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(2n, 3n), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(0n, 2n), 0n), VCons(maskOf(part2$m$four, part2$m$ids2(0n, 1n), 0n), VNil)))))), Cons(3n, Cons(5n, Cons(4n, Cons(7n, Nil)))));

const b0 = FZ;

const b1 = FS(FZ);

const b3 = FS(FS(FS(FZ)));

const b4 = FS(FS(FS(FS(FZ))));

const b5 = FS(FS(FS(FS(FS(FZ)))));

const tenPresses = Cons(b0, Cons(b1, Cons(b1, Cons(b1, Cons(b3, Cons(b3, Cons(b3, Cons(b4, Cons(b5, Cons(b5, Nil))))))))));

const two = S(S(Z));

const small = MkMachine(two, two, VCons(false, VCons(false, VNil)), VCons(maskOf(two, Cons(0n, Nil), 0n), VCons(maskOf(two, part2$m$ids2(0n, 1n), 0n), VNil)), Cons(3n, Cons(1n, Nil)));

const smallPlan = Cons(FS(FZ), Cons(FZ, Cons(FZ, Nil)));

const oddPair = MkMachine(two, S(Z), VCons(false, VCons(false, VNil)), VCons(maskOf(two, part2$m$ids2(0n, 1n), 0n), VNil), Cons(1n, Cons(2n, Nil)));

const oddTable = Node(Leaf, 1025n, goalOf(two, Cons(1n, Cons(2n, Nil))), None, Leaf);

function addCols($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = b; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let y = $v1.head; let ys = $v1.tail; let $n = Cons(x + y, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = xs; $p1 = ys; continue; }
} }
    }
  }
}

function fitsUnder($p0, $p1) {
  while (true) {
    let a = $p0;
    let st = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let xs = $v.tail; let $v1 = st; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let ys = $v1.tail; if (x <= y) {
  $p0 = xs;
  $p1 = ys;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function halfLeft($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let st = $p0;
    let a = $p1;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let y = $v.head; let ys = $v.tail; let $v1 = a; switch ($v1.tag) {
  case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let x = $v1.head; let xs = $v1.tail; let $n = Cons(((y - x)) / 2n, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = ys; $p1 = xs; continue; }
} }
    }
  }
}

function parityCode(st) {
  const $s = st;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: return $s.head % 2n + 2n * parityCode($s.tail);
  }
}

function stateCode(st) {
  const $s = st;
  switch ($s.tag) {
    case "Nil": { return 0n; }
    default: return $s.head + 512n * stateCode($s.tail);
  }
}

function allZero($p0) {
  while (true) {
    let st = $p0;
    let $v = st;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (x === 0n) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function prepare(m) {
  const bits = natToIntAcc(m.n, 0n);
  const nb = natToIntAcc(m.b, 0n);
  const cols = arrayFromList(fable$nlist$m$map((button) => fable$nlist$m$map((on) => on ? 1n : 0n, toList(button)), toList(m.buttons)));
  let total = 1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < nb))) {
        break;
      } else {
}
      total = total * 2n;
    }
  }
  let cells = 1n;
  {
    let i = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < bits))) {
        break;
      } else {
}
      cells = cells * 2n;
    }
  }
  const zero = fable$nlist$m$map((on) => 0n, toList(m.goal));
  const sums = arrayFill(total, zero);
  const sizes = arrayFill(total, 0n);
  const buckets = arrayFill(cells, Nil);
  {
    let i = 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        i = i + 1n;
      } else {
}
      $forfirst = false;
      if (!((i < total))) {
        break;
      } else {
}
      let low = 0n;
      let place = 1n;
      while (true) {
        if (!((((($a, $b) => $b === 0n ? 0n : $a / $b))(i, place) % 2n === 0n))) {
          break;
        } else {
}
        low = low + 1n;
        place = place * 2n;
      }
      {
        const x = addCols(arrayGetOr(sums, i - place, zero), arrayGetOr(cols, low, zero));
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(sums, i, x);
      }
      {
        const x = arrayGetOr(sizes, i - place, 0n) + 1n;
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(sizes, i, x);
      }
    }
  }
  {
    let i = total - 1n;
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
      const p = parityCode(arrayGetOr(sums, i, zero));
      arraySet(buckets, p, Cons(i, arrayGetOr(buckets, p, Nil)));
    }
  }
  return MkCtx(sums, sizes, buckets, new Map(), new Map(), []);
}

function value(m, cx, st) {
  const c = stateCode(st);
  const known = hashMapGetOr(Int$whas$wHashKey, cx.memo, c, -2n);
  if (known > -2n) {
    return known;
  } else {
}
  if (allZero(st)) {
    return record(m, cx, st, c, 0n, 0n);
  } else {
}
  let best = -1n;
  let pick = 0n;
  {
    let $forcur = arrayGetOr(cx.buckets, parityCode(st), Nil);
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const i = $forcur.head;
      $forcur = $forcur.tail;
      {
        const a = arrayGetOr(cx.sums, i, Nil);
        if (fitsUnder(a, st)) {
          const w = value(m, cx, halfLeft(st, a));
          const cand = arrayGetOr(cx.sizes, i, 0n) + 2n * w;
          if (w >= 0n && (best < 0n || cand < best)) {
            best = cand;
            pick = i;
          } else {
}
        } else {
}
      }
    }
  }
  return record(m, cx, st, c, best, pick);
}

function record(m, cx, st, c, best, pick) {
  {
    const $x1 = cx.memo;
    const $x2 = c;
    const $x3 = best;
    $x1.set($x2, $x3);
  }
  {
    const $x1 = cx.choice;
    const $x2 = c;
    const $x3 = pick;
    $x1.set($x2, $x3);
  }
  const key = goalOf(m.n, st);
  {
    const x = MkTabItem(codeOf(key), key, best < 0n ? None : Some(intToNat(best)));
    ((($x1, $x2) => {
  $x1.push($x2);
}))(cx.items, x);
  }
  return best;
}

function countsFrom(m, cx, st, nb) {
  if (allZero(st)) {
    return fable$nlist$m$map((i) => 0n, part2$m$rangeFrom(nb, Nil));
  } else {
}
  const i = hashMapGetOr(Int$whas$wHashKey, cx.choice, stateCode(st), 0n);
  const $sh5_below = countsFrom(m, cx, halfLeft(st, arrayGetOr(cx.sums, i, Nil)), nb);
  return addBits($sh5_below, i);
}

function part2$m$rangeFrom($p0, $p1) {
  while (true) {
    let k = $p0;
    let acc = $p1;
    if (k <= 0n) {
      return acc;
    } else {
      $p0 = k - 1n;
      $p1 = Cons(k - 1n, acc);
      continue;
    }
  }
}

function addBits($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let below = $p0;
    let i = $p1;
    let $v = below;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(2n * x + i % 2n, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = i / 2n; continue; }
    }
  }
}

function planOf($p0, $p1, $p2) {
  while (true) {
    let xs = $p0;
    let j = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = j + 1n; $p2 = pressN(x, j, acc); continue; }
    }
  }
}

function pressN($p0, $p1, $p2) {
  while (true) {
    let x = $p0;
    let j = $p1;
    let acc = $p2;
    if (x <= 0n) {
      return acc;
    } else {
      $p0 = x - 1n;
      $p1 = j;
      $p2 = Cons(j, acc);
      continue;
    }
  }
}

function machineNo(which, what) {
  return "machine " + showInt(which) + what;
}

function labelled(which, f) {
  const $s = f;
  switch ($s.tag) {
    case "NotFound2": { return NotFound2(machineNo(which, $s.why)); }
    case "FoundIt2":
    default: return f;
  }
}

function solveMachine2(m, which) {
  const jolts = m.jolts;
  if (lengthAcc(jolts, 0n) !== natToIntAcc(m.n, 0n)) {
    return NotFound2(machineNo(which, ": not one joltage requirement per counter"));
  } else {
}
  if (fable$nlist$m$any((j) => j < 0n, jolts)) {
    return NotFound2(machineNo(which, ": a negative joltage requirement"));
  } else {
}
  const cx = prepare(m);
  const best = value(m, cx, jolts);
  if (best < 0n) {
    return labelled(which, certifyNone(m, tabFromItems(cx.items)));
  } else {
}
  const xs = countsFrom(m, cx, jolts, natToIntAcc(m.b, 0n));
  const $s = allSome(fable$nlist$m$map((j) => fromInt(j, m.b), planOf(xs, 0n, Nil)));
  switch ($s.tag) {
    case "None": { return NotFound2(machineNo(which, ": the search named a button the machine doesn't have")); }
    default: return labelled(which, certify2(m, $s.value, tabFromItems(cx.items)));
  }
}

function addOne2(one, a, which) {
  const $s = one;
  switch ($s.tag) {
    case "NotFound2": { return Refused2($s.why); }
    case "NoPlan2": { return Unmet2(machineNo(which, ": no presses configure its counters")); }
    default: return Certified2(MkAnswer2(natAdd($s.solved.k, a.total)));
  }
}

function solveBack2($p0, $p1, $p2) {
  while (true) {
    let back = $p0;
    let a = $p1;
    let which = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return Certified2(a); }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = addOne2(solveMachine2(m, which), a, which); switch ($v1.tag) {
  case "Refused2": { return Refused2($v1.why); }
  case "Unmet2": { return Unmet2($v1.why); }
  default: { let b = $v1.answer; $p0 = rest; $p1 = b; $p2 = which - 1n; continue; }
} }
    }
  }
}

function report2(ms) {
  const $s = solveBack2(reverseOnto(ms, Nil), MkAnswer2(Z), lengthAcc(ms, 0n));
  switch ($s.tag) {
    case "Refused2":
    case "Unmet2": { return "refused: " + $s.why; }
    default: return printed2($s.answer);
  }
}

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day10/input";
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
    case "None": { return "refused: a line doesn't print back as a machine"; }
    default: { let r = $sw.value; return report2(r.items); }
  }
}))(readBack(render, guess, textLines(txt))));
}
part2$m$main();
