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
function isGuard$sc$Some(x) {
  const $s = x;
  switch ($s.tag) {
    case "Floor":
    case "Block": { return false; }
    default: return true;
  }
}

const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Absurd = "Absurd";

const Truth = "Truth";

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const Labelled = () => "Labelled";
const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const Four = () => "Four";
const MkFour = (up, right, down, left) => ({ tag: "MkFour", up, right, down, left });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Reach = (start, step, x) => "Reach";

const MkRead = (items) => ({ tag: "MkRead", items });

const Cell = "Cell";
const Floor = { tag: "Floor" };
const Block = { tag: "Block" };
const Guard = (facing) => ({ tag: "Guard", facing });

const Lab = (text) => "Lab";
const MkLab = (read) => ({ tag: "MkLab", read });

const Stand = "Stand";
const At = (p, d) => ({ tag: "At", p, d });

const Move = (g, from, to) => "Move";

const Visited = (g, p) => "Visited";

const Leaves = (g) => "Leaves";

const MkAnswer = (lab, n) => ({ tag: "MkAnswer", lab, n });

const Walked = "Walked";
const Out = (steps, exit) => ({ tag: "Out", steps, exit });
const Loops = (steps) => ({ tag: "Loops", steps });

const Trapped = (text) => "Trapped";
const MkTrapped = (lab) => ({ tag: "MkTrapped", lab });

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
  const $sh1_here = fsExists(path);
  if (!$sh1_here) {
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

function arrayPush(a, x) {
  {
    const $x1 = a;
    const $x2 = x;
    $x1.push($x2);
    return undefined;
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

function succIf(b, n) {
  return b ? S(n) : n;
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

function nbAt(g, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let q = $s.value; return nth2(g, q.r, q.c); }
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

function nbP(p, d) {
  return nb(p.r, p.c, d);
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

function turnRight(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Right; }
    case "Right": { return Down; }
    case "Down": { return Left; }
    default: return Up;
  }
}

function turnLeft(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return Left; }
    case "Right": { return Up; }
    case "Down": { return Right; }
    default: return Down;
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

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, b, c, d, e, f, g, h) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Cons(g, Cons(h, Nil))))))));
}

function addIf(b, n) {
  return b ? n + 1n : n;
}

function lineCount($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let t = $p0;
    let a = $p1;
    let b = $p2;
    let d = $p3;
    let us = $p4;
    let ms = $p5;
    let ds = $p6;
    let acc = $p7;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = us; switch ($v1.tag) {
  case "Nil": { let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
} }
    }
  }
}

function gridCount($p0, $p1, $p2, $p3) {
  while (true) {
    let t = $p0;
    let up = $p1;
    let rows = $p2;
    let acc = $p3;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return lineCount(t, None, None, None, up, m, Nil, acc); }
  default: { let n = $v1.head; $p0 = t; $p1 = m; $p2 = rest; $p3 = lineCount(t, None, None, None, up, m, n, acc); continue; }
} }
    }
  }
}

function countPasses(t, g) {
  return gridCount(t, Nil, g, 0n);
}

function lineAll($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let t = $p0;
    let a = $p1;
    let b = $p2;
    let d = $p3;
    let us = $p4;
    let ms = $p5;
    let ds = $p6;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = us; switch ($v1.tag) {
  case "Nil": { let $v2 = ds; switch ($v2.tag) {
  case "Nil": { if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
  $p0 = t;
  $p1 = None;
  $p2 = Some(x);
  $p3 = None;
  $p4 = Nil;
  $p5 = rest;
  $p6 = Nil;
  continue;
} else {
  return false;
} }
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
  $p0 = t;
  $p1 = None;
  $p2 = Some(x);
  $p3 = Some(v);
  $p4 = Nil;
  $p5 = rest;
  $p6 = dt;
  continue;
} else {
  return false;
} }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
  $p0 = t;
  $p1 = Some(u);
  $p2 = Some(x);
  $p3 = None;
  $p4 = ut;
  $p5 = rest;
  $p6 = Nil;
  continue;
} else {
  return false;
} }
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
  $p0 = t;
  $p1 = Some(u);
  $p2 = Some(x);
  $p3 = Some(v);
  $p4 = ut;
  $p5 = rest;
  $p6 = dt;
  continue;
} else {
  return false;
} }
} }
} }
    }
  }
}

function gridAll($p0, $p1, $p2) {
  while (true) {
    let t = $p0;
    let up = $p1;
    let rows = $p2;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = rest; switch ($v1.tag) {
  case "Nil": { return lineAll(t, None, None, None, up, m, Nil); }
  default: { let n = $v1.head; if (lineAll(t, None, None, None, up, m, n)) {
  $p0 = t;
  $p1 = m;
  $p2 = rest;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function sides(ns) {
  const $s = ns;
  switch ($s.tag) {
    case "Nil": { return MkFour(None, None, None, None); }
    default: { const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return MkFour(None, None, None, None); }
  default: { let u = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return MkFour(u, None, None, None); }
  default: { const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Nil": { return MkFour(u, None, None, None); }
  default: { let l = $s$3.head; const $s$4 = $s$3.tail; switch ($s$4.tag) {
  case "Nil": { return MkFour(u, None, None, l); }
  default: { let rt = $s$4.head; const $s$5 = $s$4.tail; switch ($s$5.tag) {
  case "Nil": { return MkFour(u, rt, None, l); }
  default: { const $s$6 = $s$5.tail; switch ($s$6.tag) {
  case "Nil": { return MkFour(u, rt, None, l); }
  default: return MkFour(u, rt, $s$6.head, l);
} }
} }
} }
} }
} }
} }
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

function arrow(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return "^"; }
    case "Right": { return ">"; }
    case "Down": { return "v"; }
    default: return "<";
  }
}

function mark(x) {
  const $s = x;
  switch ($s.tag) {
    case "Floor": { return "."; }
    case "Block": { return "#"; }
    default: return arrow($s.facing);
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function part1$m$cellOf(s) {
  return String$whas$wEq.eq(s, "#") ? Block : String$whas$wEq.eq(s, "^") ? Guard(Up) : String$whas$wEq.eq(s, ">") ? Guard(Right) : String$whas$wEq.eq(s, "v") ? Guard(Down) : String$whas$wEq.eq(s, "<") ? Guard(Left) : Floor;
}

function guess(line) {
  return map(part1$m$cellOf, charsOf(line));
}

function isBlock(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Floor": { return false; }
  case "Block": { return true; }
  default: return false;
} }
  }
}

function isFree(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Floor": { return true; }
  case "Block": { return false; }
  default: return true;
} }
  }
}

function facesAt(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Floor":
  case "Block": { return false; }
  default: return $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($s$1.facing, d);
} }
  }
}

function guardsIn($p0, $p1) {
  while (true) {
    let row = $p0;
    let acc = $p1;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = rest; $p1 = succIf(isGuard$sc$Some(x), acc); continue; }
    }
  }
}

function guards($p0, $p1) {
  while (true) {
    let rows = $p0;
    let acc = $p1;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let row = $v.head; let rest = $v.tail; $p0 = rest; $p1 = guardsIn(row, acc); continue; }
    }
  }
}

function oneGuard(rows) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(guards(rows, Z), S(Z));
}

function rowsOf(lab) {
  return lab.read.items;
}

function ahead(g, p, d) {
  return nbAt(g, nbP(p, d));
}

function startsAt(g, s) {
  return facesAt(atPos(g, s.p), s.d);
}

function Starts(g) {
  return (s) => startsAt(g, s) ? Truth : Absurd;
}

function Moves(g) {
  return (s, t) => Move(g, s, t);
}

function Patrol(g) {
  return (s) => Reach(Starts(g), Moves(g), s);
}

function Visits(g) {
  return (p) => Visited(g, p);
}

const Steps = Four;

const L = Labelled;

const noSteps = MkFour(None, None, None, None);

function stepsOf(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return noSteps; }
    default: return $s.value;
  }
}

function stepAt(o, d) {
  return pick(d, stepsOf(o));
}

function kind(o) {
  return itemOf(o);
}

function part1$m$before(o, t) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return binLeBy($s.value, t, true);
  }
}

function onward(x, d, a) {
  return isBlock(itemOf(a)) ? (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(pick(turnRight(d), stepsOf(x))) : isFree(itemOf(a)) ? (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(pick(d, stepsOf(a))) : true;
}

function turned(x, d, t, f) {
  const a = part1$m$before(pick(turnLeft(d), stepsOf(x)), t);
  const b = isBlock(itemOf(pick(turnLeft(d), f)));
  return a ? b : false;
}

function stepped(x, d, t, f) {
  const a = isFree(itemOf(x));
  const b = part1$m$before(pick(d, stepsOf(pick(opp(d), f))), t);
  return a ? b : false;
}

function reason(x, d, t, f) {
  return facesAt(itemOf(x), d) ? true : turned(x, d, t, f) ? true : stepped(x, d, t, f);
}

function wayBy(o, x, f, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { const a = facesAt(itemOf(x), d); return a ? false : true; }
    default: { const a = onward(x, d, pick(d, f)); const b = reason(x, d, $s.value, f); return a ? b : false; }
  }
}

function wayOk(x, f, d) {
  return wayBy(pick(d, stepsOf(x)), x, f, d);
}

function fitsBy(x, f) {
  return allDirs((d) => wayOk(x, f, d));
}

function part1$m$fits(y, ns) {
  const $tc = sides(ns);
  return fitsBy(Some(y), MkFour($tc.up, $tc.right, $tc.down, $tc.left));
}

function anyFour(f) {
  return ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(f.up) ? true : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(f.right) ? true : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(f.down) ? true : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(f.left);
}

function counted(y, ns) {
  return anyFour(stepsOf(Some(y)));
}

function inside(x, f, d) {
  return (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(pick(d, stepsOf(x))) ? (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(itemOf(pick(d, f))) : true;
}

function stays(y, ns) {
  const $tc = sides(ns);
  return allDirs((d) => inside(Some(y), MkFour($tc.up, $tc.right, $tc.down, $tc.left), d));
}

function exitIn(g, lg, s) {
  const p = s.p;
  const d = s.d;
  return (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(pick(d, stepsOf(atPos(lg, p)))) ? (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(o)))(ahead(g, p, d)) : false;
}

function exitOk(g, h, s) {
  return exitIn(g, labelGrid(g, h), s);
}

function here(g, h, p) {
  return atPos(labelGrid(g, h), p);
}

function markedB(g, h, s) {
  const o = (((o) => pick(s.d, stepsOf(o))))(here(g, h, s.p));
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return true;
  }
}

function marked(g, h) {
  return (s) => markedB(g, h, s) ? Truth : Absurd;
}

function OK(g, h) {
  const b = gridAll(part1$m$fits, Nil, labelGrid(g, h));
  return b ? Truth : Absurd;
}

function dirIx(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 2n; }
    default: return 3n;
  }
}

function dr(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return -1n; }
    case "Right": { return 0n; }
    case "Down": { return 1n; }
    default: return 0n;
  }
}

function dc(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 0n; }
    default: return -1n;
  }
}

function part1$m$facingOf(x) {
  const $s = x;
  switch ($s.tag) {
    case "Floor":
    case "Block": { return None; }
    default: return Some($s.facing);
  }
}

function walk(rows) {
  const cells = [];
  const marks = [];
  let r = 0n;
  let c = 0n;
  let d = Up;
  let i = 0n;
  {
    let $forcur = rows;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const row = $forcur.head;
      $forcur = $forcur.tail;
      {
        const a = arrayFromList(row);
        const w = BigInt(a.length);
        arrayPush(cells, a);
        {
          const x = arrayFill(4n * w, None);
          ((($x1, $x2) => {
  $x1.push($x2);
}))(marks, x);
        }
        {
          let j = 0n;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              j = j + 1n;
            } else {
}
            $forfirst = false;
            if (!((j < w))) {
              break;
            } else {
}
            {
              const $s = part1$m$facingOf(arrayGetOr(a, j, Floor));
              if ($s.tag === "None") {
} else {
                {
                  const f = $s.value;
                  r = i;
                  c = j;
                  d = f;
                }
              }
            }
          }
        }
        i = i + 1n;
      }
    }
  }
  const n = i;
  let t = BZ;
  let going = true;
  let looped = false;
  while (true) {
    if (!going) {
      break;
    } else {
}
    const ms = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return []; }
    default: return $sw.value;
  }
}))(arrayGet(marks, r));
    const k = 4n * c + dirIx(d);
    if ((((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(o)))(arrayGetOr(ms, k, None))) {
      looped = true;
      going = false;
    } else {
      {
        const $x1 = ms;
        const $x2 = k;
        const $x3 = Some(t);
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
      t = inc(t);
      const nr = r + dr(d);
      const nc = c + dc(d);
      const front = nr < 0n || nr >= n || nc < 0n ? None : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return None; }
    default: { let a = $sw.value; return arrayGet(a, nc); }
  }
}))(arrayGet(cells, nr));
      {
        const $s = front;
        if ($s.tag === "None") {
          going = false;
        } else {
          {
            const x = $s.value;
            if (isBlock(Some(x))) {
              d = turnRight(d);
            } else {
              r = nr;
              c = nc;
            }
          }
        }
      }
    }
  }
  let out = Nil;
  {
    let q = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        q = q - 1n;
      } else {
}
      $forfirst = false;
      if (!((q >= 0n))) {
        break;
      } else {
}
      const ms = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return []; }
    default: return $sw.value;
  }
}))(arrayGet(marks, q));
      const w = BigInt(ms.length) / 4n;
      let line = Nil;
      {
        let j = w - 1n;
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
          line = Cons(MkFour(arrayGetOr(ms, 4n * j, None), arrayGetOr(ms, 4n * j + 1n, None), arrayGetOr(ms, 4n * j + 2n, None), arrayGetOr(ms, 4n * j + 3n, None)), line);
        }
      }
      out = Cons(line, out);
    }
  }
  if (looped) {
    return Loops(out);
  } else {
}
  return Out(out, At(MkPos(intToNat(r), intToNat(c)), d));
}

function part1$m$certify(text, lab, h, exit) {
  return certifyOn(text, lab, h, exit, labelGrid(lab.read.items, h));
}

function certifyOn(text, lab, h, exit, lg) {
  return whenTrue(gridAll(part1$m$fits, Nil, lg), (ok) => whenTrue(exitIn(lab.read.items, lg, exit), (x) => Some(MkAnswer(lab, countPasses(counted, lg))), None), None);
}

function never(text, lab, h) {
  return neverOn(text, lab, h, labelGrid(lab.read.items, h));
}

function neverOn(text, lab, h, lg) {
  return whenTrue(gridAll(part1$m$fits, Nil, lg), (ok) => whenTrue(gridAll(stays, Nil, lg), (stay) => Some(MkTrapped(lab)), None), None);
}

function loopOn(text, lab, h) {
  const $s = never(text, lab, h);
  switch ($s.tag) {
    case "None": { return "refused: the walk found doesn't fit the rules"; }
    default: return "refused: the guard walks in a loop and never leaves";
  }
}

function labOf(text, read) {
  return whenTrue(oneGuard(read.items), (one) => Some(MkLab(read)), None);
}

function report(text) {
  const read = readBack(render, guess, text);
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a map of ., # and one of ^ > v <"; }
    default: { const $s$1 = labOf(text, $s.value); switch ($s$1.tag) {
  case "None": { return "refused: not exactly one guard"; }
  default: { let lab = $s$1.value; const $s$2 = walk(lab.read.items); switch ($s$2.tag) {
  case "Loops": { return loopOn(text, lab, $s$2.steps); }
  default: return reportOn(text, lab, $s$2.steps, $s$2.exit);
} }
} }
  }
}

function reportOn(text, lab, h, exit) {
  const $s = part1$m$certify(text, lab, h, exit);
  switch ($s.tag) {
    case "None": { return "refused: the walk found doesn't fit the rules"; }
    default: return showInt($s.value.n);
  }
}

const exampleLines = Cons("....#.....", Cons(".........#", Cons("..........", Cons("..#.......", Cons(".......#..", Cons("..........", Cons(".#..^.....", Cons("........#.", Cons("#.........", Cons("......#...", Nil))))))))));

const drawing = Cons("....#.....", Cons("....XXXXX#", Cons("....X...X.", Cons("..#.X...X.", Cons("..XXXXX#X.", Cons("..X.X.X.X.", Cons(".#XXXXXXX.", Cons(".XXXXXXX#.", Cons("#XXXXXXX..", Cons("......#X..", Nil))))))))));

const exampleRows = ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, $cse0))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, Nil)))))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, $cse0))))), Cons(Cons(Floor, Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, $cse0))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, $cse2)))))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, $cse0))))), Cons(Cons(Floor, Cons(Block, Cons(Floor, Cons(Floor, Cons(Guard(Up), $cse0))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, $cse3))))))))), Cons(Cons(Block, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, $cse0))))), Cons(Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Floor, Cons(Block, $cse1))))))), Nil))))))))))))(Cons(Floor, Cons(Floor, $cse1)))))(Cons(Floor, $cse2))))(Cons(Floor, $cse3))))(Cons(Floor, Nil));

const exampleSteps = ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, $cse0)))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(Some($cse2), Some(B0(B1($cse4))), None, None), Cons(MkFour(None, Some(B1(B1($cse4))), None, None), Cons(MkFour(None, Some(B0(B0($cse3))), None, None), Cons(MkFour(None, Some(B1(B0($cse3))), None, None), Cons(MkFour(None, Some(B0($cse2)), Some(B1($cse2)), None), $cse1))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B0($cse3)), None, None, None), Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(None, None, Some(B0(B0(B1($cse4)))), None), $cse1))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B1($cse4)), None, None, None), Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(None, None, Some(B1(B0(B1($cse4)))), None), $cse1))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B0(B1(B0(B1($cse4))))), Some(B1(B1(B0(B1($cse4))))), None, None), Cons(MkFour(None, Some(B0(B0(B1(B1($cse4))))), None, None), Cons(MkFour(Some($cse3), Some(B1(B0(B1(B1($cse4))))), None, None), Cons(MkFour(None, Some(B0(B1(B1(B1($cse4))))), None, None), Cons(MkFour(None, Some(B1(B1(B1(B1($cse4))))), Some(B0(B0(B0(B0($cse3))))), None), Cons(noSteps, Cons(MkFour(None, None, Some(B0(B1(B1($cse4)))), None), $cse1))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B1(B0(B0(B1($cse4))))), None, None, None), Cons(noSteps, Cons(MkFour(Some($cse4), None, None, None), Cons(noSteps, Cons(MkFour(None, None, Some(B1(B0(B0(B0($cse3))))), None), Cons(noSteps, Cons(MkFour(None, None, Some(B1(B1(B1($cse4)))), None), $cse1))))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(MkFour(Some(B0(B0(B0(B1($cse4))))), None, None, Some(B1(B1($cse2)))), Cons(MkFour(None, None, None, Some(B0(B1($cse2)))), Cons(MkFour(Some(BZ), None, None, Some(B1(B0($cse2)))), Cons(MkFour(None, None, None, Some(B0(B0($cse2)))), Cons(MkFour(None, None, Some(B0(B1(B0(B0($cse3))))), Some(B1(B1(B0($cse3))))), Cons(MkFour(None, None, None, Some(B0(B1(B0($cse3))))), Cons(MkFour(None, None, Some(B0(B0(B0($cse3)))), Some(B1(B0(B0($cse3))))), $cse1))))))))), Cons(Cons(noSteps, Cons(MkFour(Some(B0(B0(B1($cse2)))), Some(B1(B0(B1($cse2)))), None, None), Cons(MkFour(None, Some(B0(B1(B1($cse2)))), None, None), Cons(MkFour(None, Some(B1(B1(B1($cse2)))), None, None), Cons(MkFour(None, Some(B0(B0(B0(B0(B1($cse4)))))), None, None), Cons(MkFour(None, Some(B1(B0(B0(B0(B1($cse4)))))), None, None), Cons(MkFour(None, Some(B0(B1(B0(B0(B1($cse4)))))), Some(B1(B1(B0(B0($cse3))))), None), Cons(MkFour(None, Some(B1(B1(B0(B0(B1($cse4)))))), Some(B0(B0(B1(B0(B1($cse4)))))), None), $cse0)))))))), Cons(Cons(noSteps, Cons(MkFour(Some(B1(B1(B0($cse2)))), None, None, Some(B0(B1(B0($cse2))))), Cons(MkFour(None, None, None, Some(B1(B0(B0($cse2))))), Cons(MkFour(None, None, None, Some(B0(B0(B0($cse2))))), Cons(MkFour(None, None, None, Some(B1(B1(B1(B0($cse3)))))), Cons(MkFour(None, None, None, Some(B0(B1(B1(B0($cse3)))))), Cons(MkFour(None, None, Some(B0(B0(B1(B0($cse3))))), Some(B1(B0(B1(B0($cse3)))))), Cons(MkFour(None, None, Some(B1(B0(B1(B0(B1($cse4)))))), None), $cse0)))))))), Cons(Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(noSteps, Cons(MkFour(None, None, Some(B0(B1(B1(B0(B1($cse4)))))), None), $cse0)))))))), Nil))))))))))))(Cons(noSteps, $cse1))))(Cons(noSteps, Nil))))(B1($cse3))))(B0($cse4))))(B1(BZ));

const exampleExit = At(MkPos(intToNat(9n), intToNat(7n)), Down);

const cornerLines = Cons(".#.", Cons(".^#", Cons("...", Nil)));

const cornerRows = ((($cse0) => Cons(Cons(Floor, Cons(Block, $cse0)), Cons(Cons(Floor, Cons(Guard(Up), Cons(Block, Nil))), Cons(Cons(Floor, Cons(Floor, $cse0)), Nil)))))(Cons(Floor, Nil));

const corner = MkLab(MkRead(cornerRows));

const mid = ((($cse0) => MkPos($cse0, $cse0)))(S(Z));

const low = ((($cse0) => MkPos(S($cse0), $cse0)))(S(Z));

const cornerSteps = ((($cse1) => ((($cse0) => Cons(Cons(noSteps, Cons(noSteps, $cse0)), Cons(Cons(noSteps, Cons(MkFour(Some(BZ), Some($cse1), Some(B0($cse1)), None), $cse0)), Cons(Cons(noSteps, Cons(MkFour(None, None, Some(B1($cse1)), None), $cse0)), Nil)))))(Cons(noSteps, Nil))))(B1(BZ));

const ringLines = Cons(".#..", Cons(".^.#", Cons("#...", Cons("..#.", Nil))));

const ringRows = ((($cse1) => ((($cse0) => Cons(Cons(Floor, Cons(Block, $cse0)), Cons(Cons(Floor, Cons(Guard(Up), Cons(Floor, Cons(Block, Nil)))), Cons(Cons(Block, Cons(Floor, $cse0)), Cons(Cons(Floor, Cons(Floor, Cons(Block, $cse1))), Nil))))))(Cons(Floor, $cse1))))(Cons(Floor, Nil));

const part1$m$ring = MkLab(MkRead(ringRows));

const ringSteps = ((($cse2) => ((($cse1) => ((($cse0) => Cons($cse0, Cons(Cons(noSteps, Cons(MkFour(Some(BZ), Some($cse2), None, None), Cons(MkFour(None, Some(B0($cse2)), Some(B1($cse2)), None), $cse1))), Cons(Cons(noSteps, Cons(MkFour(Some(B1(B1($cse2))), None, None, Some(B0(B1($cse2)))), Cons(MkFour(None, None, Some(B0(B0($cse2))), Some(B1(B0($cse2)))), $cse1))), Cons($cse0, Nil))))))(Cons(noSteps, Cons(noSteps, Cons(noSteps, $cse1))))))(Cons(noSteps, Nil))))(B1(BZ));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day06/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}
main();
