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

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const Holds = { tag: "Holds" };
const Lacks = { tag: "Lacks" };
const Open = (why) => ({ tag: "Open", why });

const Counts = (n) => ({ tag: "Counts", n });
const Unsettled = (why) => ({ tag: "Unsettled", why });

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkFour = (up, right, down, left) => ({ tag: "MkFour", up, right, down, left });

const MkRead = (items) => ({ tag: "MkRead", items });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Floor = { tag: "Floor" };
const Block = { tag: "Block" };
const Guard = (facing) => ({ tag: "Guard", facing });

const MkLab = (read) => ({ tag: "MkLab", read });

const At = (p, d) => ({ tag: "At", p, d });

const Out = (steps, exit) => ({ tag: "Out", steps, exit });
const Loops = (steps) => ({ tag: "Loops", steps });

const MkAnswer2 = (lab, n) => ({ tag: "MkAnswer2", lab, n });

const part2$m$MkRun = (stop, k, off) => ({ tag: "part2.MkRun", stop, k, off });

const REnd = { tag: "REnd" };
const RLeg = (p, d, stop, k, off, rest) => ({ tag: "RLeg", p, d, stop, k, off, rest });

const Gone = { tag: "Gone" };
const Onto = (t, rt) => ({ tag: "Onto", t, rt });
const Lost = (why) => ({ tag: "Lost", why });

const Free = { tag: "Free" };
const Caught = { tag: "Caught" };
const Unsure = (why) => ({ tag: "Unsure", why });

const Exits = (n) => ({ tag: "Exits", n });
const Cycles = (j, m) => ({ tag: "Cycles", j, m });
const Skip = { tag: "Skip" };

const MkPlan = (runs, hints, p0, d0, fuel) => ({ tag: "MkPlan", runs, hints, p0, d0, fuel });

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

function eqB(u, v) {
  return u ? v : v ? false : true;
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

function countVerdicts(decide, xs, hs) {
  return countWalk(decide, xs, hs, 0n);
}

function countWalk($p0, $p1, $p2, $p3) {
  while (true) {
    let decide = $p0;
    let rest = $p1;
    let hs = $p2;
    let n = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return Counts(n); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decide(headOpt(hs), x); switch ($v1.tag) {
  case "Holds": { $p0 = decide; $p1 = more; $p2 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(hs); $p3 = n + 1n; continue; }
  case "Lacks": { $p0 = decide; $p1 = more; $p2 = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Nil; }
    default: return $sw.tail;
  }
}))(hs); $p3 = n; continue; }
  default: return Unsettled($v1.why);
} }
    }
  }
}

function headOpt(hs) {
  const $s = hs;
  switch ($s.tag) {
    case "Nil": { return None; }
    default: return Some($s.head);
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

function allIx($p0, $p1, $p2) {
  while (true) {
    let g = $p0;
    let i = $p1;
    let xs = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (g(i, x)) {
  $p0 = g;
  $p1 = S(i);
  $p2 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function colTest(g, r) {
  return (c, x) => g(r, c, x);
}

function rowTest(g) {
  return (r, row) => allIx(colTest(g, r), Z, row);
}

function gridIx(g, rows) {
  return allIx(rowTest(g), Z, rows);
}

function posEq(p, q) {
  return $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.r, q.r) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p.c, q.c) : false;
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

function $n$d$n$d$d$n$d$n$d$dlib$daround$m$ring(a, b, c, d, e, f, g, h) {
  return Cons(a, Cons(b, Cons(c, Cons(d, Cons(e, Cons(f, Cons(g, Cons(h, Nil))))))));
}

function keepIf(b, x, xs) {
  return b ? Cons(x, xs) : xs;
}

function scanLine(f, r, c, ms, tail) {
  const $s = ms;
  switch ($s.tag) {
    case "Nil": { return tail; }
    default: { const $cse0 = MkPos(r, c); return keepIf(f($cse0), $cse0, scanLine(f, r, S(c), $s.tail, tail)); }
  }
}

function scanGrid(f, r, g) {
  const $s = g;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: return scanLine(f, r, Z, $s.head, scanGrid(f, S(r), $s.tail));
  }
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

function ahead(g, p, d) {
  return nbAt(g, nbP(p, d));
}

const noSteps = MkFour(None, None, None, None);

function stepsOf(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return noSteps; }
    default: return $s.value;
  }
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

function part1$m$dirIx(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 2n; }
    default: return 3n;
  }
}

function part1$m$dr(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return -1n; }
    case "Right": { return 0n; }
    case "Down": { return 1n; }
    default: return 0n;
  }
}

function part1$m$dc(d) {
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
    const k = 4n * c + part1$m$dirIx(d);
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
      const nr = r + part1$m$dr(d);
      const nc = c + part1$m$dc(d);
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

function labOf(text, read) {
  return whenTrue(oneGuard(read.items), (one) => Some(MkLab(read)), None);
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

function isFloor(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Floor": { return true; }
  case "Block":
  default: return false;
} }
  }
}

function unmarked(o) {
  return allDirs((d) => (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(o)))(pick(d, stepsOf(o))));
}

function labRun(lab, d) {
  const $s = lab;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(pick(d, $s.value));
  }
}

function runIn(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let y = $s.value; return isFree(Some(y.item)) ? labRun(y.label, d) : None; }
  }
}

function sameRun(o, stop, k, off) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let u = $s.value; return posEq(u.stop, stop) ? $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(u.k, k) ? eqB(u.off, off) : false : false; }
  }
}

function runOk(o, n, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let u = $s.value; const off = u.off; const $s$1 = u.k; switch ($s$1.tag) {
  case "Z": { return off ? (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(o)))(itemOf(n)) : isBlock(itemOf(n)); }
  default: return sameRun(runIn(n, d), u.stop, $s$1.pred, off);
} }
  }
}

function jfitsBy(y, f) {
  return allDirs((d) => runOk(runIn(Some(y), d), pick(d, f), d));
}

function jfits(y, ns) {
  const $tc = sides(ns);
  return jfitsBy(y, MkFour($tc.up, $tc.right, $tc.down, $tc.left));
}

function stopHere(r, c, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let u = $s.value; const $s$1 = u.k; switch ($s$1.tag) {
  case "Z": { return posEq(u.stop, MkPos(r, c)); }
  default: return true;
} }
  }
}

function stopOk(r, c, y) {
  return allDirs((d) => stopHere(r, c, runIn(Some(y), d)));
}

function hitBy(b, kx, k) {
  return b ? natLeq(S(kx), k) : false;
}

function routeFrom(lj, n, s) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return REnd; }
    default: { const p = s.p; const d = s.d; return routeAt(lj, $s.pred, p, d, runIn(atPos(lj, p), d)); }
  }
}

function routeAt(lj, m, p, d, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return REnd; }
    default: { let u = $s.value; const stop = u.stop; const off = u.off; return RLeg(p, d, stop, u.k, off, off ? REnd : routeFrom(lj, m, At(stop, turnRight(d)))); }
  }
}

function legEnd(p, d, stop, off, rest) {
  if (off) {
    return Gone;
  } else {
}
  return Onto(At(stop, turnRight(d)), rest);
}

function legHit(x, p, d, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Lost("refused: an obstruction on her way with no place in front of it"); }
    default: return Onto(At($s.value, turnRight(d)), REnd);
  }
}

function legRun(x, p, d, stop, k, off, rest, sx, kx, ox) {
  const $s = decideBool(hitBy(posEq(sx, stop), kx, k));
  switch ($s.tag) {
    case "Passes": { return legHit(x, p, d, nbP(x, opp(d))); }
    default: return legEnd(p, d, stop, off, rest);
  }
}

function legXBy(x, yx, p, d, stop, k, off, rest, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Lost("refused: no run at the new obstruction"); }
    default: { let u = $s.value; return legRun(x, p, d, stop, k, off, rest, u.stop, u.k, u.off); }
  }
}

function legX(x, yx, p, d, stop, k, off, rest) {
  return legXBy(x, yx, p, d, stop, k, off, rest, runIn(Some(yx), d));
}

function legLook(lj, x, yx, p, d, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Lost("refused: no run where she stands"); }
    default: { let u = $s.value; return legX(x, yx, p, d, u.stop, u.k, u.off, REnd); }
  }
}

function legAt(lj, x, yx, s, rt) {
  const $s = rt;
  switch ($s.tag) {
    case "REnd": { const p = s.p; const d = s.d; return legLook(lj, x, yx, p, d, runIn(atPos(lj, p), d)); }
    default: return legX(x, yx, $s.p, $s.d, $s.stop, $s.k, $s.off, $s.rest);
  }
}

function guardIs(p0, d0, r, c, y) {
  const $s = y;
  switch ($s.tag) {
    case "Floor":
    case "Block": { return true; }
    default: return posEq(MkPos(r, c), p0) ? $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq($s.facing, d0) : false;
  }
}

function guardsAt(p0, d0) {
  return (r, c, y) => guardIs(p0, d0, r, c, y);
}

function sameStand(a, b) {
  return posEq(a.p, b.p) ? $n$d$n$d$d$n$d$n$d$dlib$dgrid$dDir$whas$wEq$m$eq(a.d, b.d) : false;
}

function escapes($p0, $p1, $p2, $p3, $p4, $p5) {
  while (true) {
    let lj = $p0;
    let x = $p1;
    let yx = $p2;
    let n = $p3;
    let s = $p4;
    let rt = $p5;
    let $v = legAt(lj, x, yx, s, rt);
    switch ($v.tag) {
      case "Gone": { return Free; }
      case "Onto": { let t = $v.t; let rt2 = $v.rt; let $v1 = n; switch ($v1.tag) {
  case "Z": { return Unsure("refused: she doesn't leave after the legs the hint says"); }
  default: { let m = $v1.pred; $p0 = lj; $p1 = x; $p2 = yx; $p3 = m; $p4 = t; $p5 = rt2; continue; }
} }
      default: return Unsure($v.why);
    }
  }
}

function toLoop($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let lj = $p0;
    let x = $p1;
    let yx = $p2;
    let j = $p3;
    let m = $p4;
    let s = $p5;
    let rt = $p6;
    let $v = j;
    switch ($v.tag) {
      case "Z": { return cycleStart(lj, x, yx, m, s, rt); }
      default: { let i = $v.pred; let $v1 = legAt(lj, x, yx, s, rt); switch ($v1.tag) {
  case "Gone": { return Free; }
  case "Onto": { let t = $v1.t; let rt2 = $v1.rt; $p0 = lj; $p1 = x; $p2 = yx; $p3 = i; $p4 = m; $p5 = t; $p6 = rt2; continue; }
  default: return Unsure($v1.why);
} }
    }
  }
}

function cycleStart(lj, x, yx, m, e, rt) {
  const $s = m;
  switch ($s.tag) {
    case "Z": { return Unsure("refused: a hint of a loop with no legs"); }
    default: { const $s$1 = legAt(lj, x, yx, e, rt); switch ($s$1.tag) {
  case "Gone": { return Free; }
  case "Onto": { return cycleOn(lj, x, yx, $s.pred, e, $s$1.t, $s$1.rt); }
  default: return Unsure($s$1.why);
} }
  }
}

function cycleOn($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let lj = $p0;
    let x = $p1;
    let yx = $p2;
    let m = $p3;
    let e = $p4;
    let w = $p5;
    let rt = $p6;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $v1 = decideBool(sameStand(w, e)); switch ($v1.tag) {
  case "Passes": { return Caught; }
  default: return Unsure("refused: she doesn't come back where the hint says");
} }
      default: { let m1 = $v.pred; let $v1 = legAt(lj, x, yx, w, rt); switch ($v1.tag) {
  case "Gone": { return Free; }
  case "Onto": { let t = $v1.t; let rt2 = $v1.rt; $p0 = lj; $p1 = x; $p2 = yx; $p3 = m1; $p4 = e; $p5 = t; $p6 = rt2; continue; }
  default: return Unsure($v1.why);
} }
    }
  }
}

function verdictOf(f) {
  const $s = f;
  switch ($s.tag) {
    case "Free": { return Lacks; }
    case "Caught": { return Holds; }
    default: return Open($s.why);
  }
}

function onPath(lj, p0, d0, route, ho, x, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Open("refused: no runs at the new obstruction"); }
    default: { let yx = $s.value; const $s$1 = ho; switch ($s$1.tag) {
  case "None": { return Open("refused: no hint for a place of her walk"); }
  default: { const $s$2 = $s$1.value; switch ($s$2.tag) {
  case "Exits": { return verdictOf(escapes(lj, x, yx, $s$2.n, At(p0, d0), route)); }
  case "Cycles": { return verdictOf(toLoop(lj, x, yx, $s$2.j, $s$2.m, At(p0, d0), route)); }
  default: return Open("refused: the hint skips a place of her walk");
} }
} }
  }
}

function onFloor(lg1, lj, p0, d0, route, ho, x) {
  const $s = decideBool(unmarked(atPos(lg1, x)));
  switch ($s.tag) {
    case "Passes": { return Lacks; }
    default: return onPath(lj, p0, d0, route, ho, x, atPos(lj, x));
  }
}

function decideAt(g, lg1, lj, p0, d0, route, ho, x, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return Lacks; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Floor": { return onFloor(lg1, lj, p0, d0, route, ho, x); }
  case "Block":
  default: return Lacks;
} }
  }
}

function anyPos(p) {
  return true;
}

function countAll(text, lab, lg1, lj, p0, d0, route, hints) {
  const $s = countVerdicts((ho, x) => decideAt(lab.read.items, lg1, lj, p0, d0, route, ho, x, atPos(lab.read.items, x)), scanGrid(anyPos, Z, lab.read.items), hints);
  switch ($s.tag) {
    case "Counts": { return showInt(MkAnswer2(lab, $s.n).n); }
    default: return $s.why;
  }
}

function part2$m$dirIx(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 2n; }
    default: return 3n;
  }
}

function part2$m$dr(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return -1n; }
    case "Right": { return 0n; }
    case "Down": { return 1n; }
    default: return 0n;
  }
}

function part2$m$dc(d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return 0n; }
    case "Right": { return 1n; }
    case "Down": { return 0n; }
    default: return -1n;
  }
}

function runAt(nats, sid, sk, soff, w, key) {
  const id = arrayGetOr(sid, key, 0n);
  return part2$m$MkRun(MkPos(arrayGetOr(nats, w === 0n ? 0n : id / w, Z), arrayGetOr(nats, w === 0n ? 0n : id % w, Z)), arrayGetOr(nats, arrayGetOr(sk, key, 0n), Z), arrayGetOr(soff, key, false));
}

function cellAt(cells, h, r, c) {
  if (r < 0n || r >= h || c < 0n) {
    return None;
  } else {
}
  const $s = arrayGet(cells, r);
  switch ($s.tag) {
    case "None": { return None; }
    default: return arrayGet($s.value, c);
  }
}

function part2$m$marked(st) {
  return ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(st.up) || ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(st.right) || ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(st.down) || ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(st.left);
}

function plan(rows, marks) {
  const cells = [];
  let h = 0n;
  let w = 1n;
  let r0 = 0n;
  let c0 = 0n;
  let d0 = Up;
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
        arrayPush(cells, a);
        const n = BigInt(a.length);
        if (n > w) {
          w = n;
        } else {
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
            if (!((j < n))) {
              break;
            } else {
}
            {
              const $s = arrayGetOr(a, j, Floor);
              if ($s.tag === "Guard") {
                const f = $s.facing;
                r0 = h;
                c0 = j;
                d0 = f;
              } else {
                if ($s.tag === "Floor") {
} else {
                  {
}
                }
              }
            }
          }
        }
        h = h + 1n;
      }
    }
  }
  const nats = [];
  let nn = Z;
  {
    let q = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        q = q + 1n;
      } else {
}
      $forfirst = false;
      if (!((q <= 4n * h * w + h + w + 2n))) {
        break;
      } else {
}
      {
        const $x1 = nats;
        const $x2 = nn;
        $x1.push($x2);
      }
      nn = S(nn);
    }
  }
  const sid = arrayFill(4n * h * w, 0n);
  const sk = arrayFill(4n * h * w, 0n);
  const soff = arrayFill(4n * h * w, false);
  {
    let $forcur = Cons(Up, Cons(Right, Cons(Down, Cons(Left, Nil))));
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const d = $forcur.head;
      $forcur = $forcur.tail;
      {
        const rs = part2$m$dr(d) > 0n ? h - 1n : 0n;
        const re = part2$m$dr(d) > 0n ? -1n : h;
        const rstep = part2$m$dr(d) > 0n ? -1n : 1n;
        {
          let r = rs;
          let $forfirst = true;
          while (true) {
            if (!$forfirst) {
              r = r + rstep;
            } else {
}
            $forfirst = false;
            if (!((r !== re))) {
              break;
            } else {
}
            const rw = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let a = $sw.value; return BigInt(a.length); }
  }
}))(arrayGet(cells, r));
            const cs = part2$m$dc(d) > 0n ? rw - 1n : 0n;
            const ce = part2$m$dc(d) > 0n ? -1n : rw;
            const cstep = part2$m$dc(d) > 0n ? -1n : 1n;
            {
              let c = cs;
              let $forfirst = true;
              while (true) {
                if (!$forfirst) {
                  c = c + cstep;
                } else {
}
                $forfirst = false;
                if (!((c !== ce))) {
                  break;
                } else {
}
                const key = 4n * (r * w + c) + part2$m$dirIx(d);
                const nr = r + part2$m$dr(d);
                const nc = c + part2$m$dc(d);
                {
                  const $s = cellAt(cells, h, nr, nc);
                  if ($s.tag === "None") {
                    {
                      const $x1 = sid;
                      const $x2 = key;
                      const $x3 = r * w + c;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                    {
                      const $x1 = sk;
                      const $x2 = key;
                      const $x3 = 0n;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                    {
                      const $x1 = soff;
                      const $x2 = key;
                      const $x3 = true;
                      if ($x2 >= 0n && Number($x2) < $x1.length) {
                        $x1[Number($x2)] = $x3;
                      } else {
}
                    }
                  } else {
                    {
                      const nx = $s.value;
                      if (isBlock(Some(nx))) {
                        {
                          const $x1 = sid;
                          const $x2 = key;
                          const $x3 = r * w + c;
                          if ($x2 >= 0n && Number($x2) < $x1.length) {
                            $x1[Number($x2)] = $x3;
                          } else {
}
                        }
                        {
                          const $x1 = sk;
                          const $x2 = key;
                          const $x3 = 0n;
                          if ($x2 >= 0n && Number($x2) < $x1.length) {
                            $x1[Number($x2)] = $x3;
                          } else {
}
                        }
                        {
                          const $x1 = soff;
                          const $x2 = key;
                          const $x3 = false;
                          if ($x2 >= 0n && Number($x2) < $x1.length) {
                            $x1[Number($x2)] = $x3;
                          } else {
}
                        }
                      } else {
                        const nk = 4n * (nr * w + nc) + part2$m$dirIx(d);
                        {
                          const x = arrayGetOr(sid, nk, 0n);
                          ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(sid, key, x);
                        }
                        {
                          const x = arrayGetOr(sk, nk, 0n) + 1n;
                          ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(sk, key, x);
                        }
                        {
                          const x = arrayGetOr(soff, nk, false);
                          ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(soff, key, x);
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
  let runs = Nil;
  {
    let r = h - 1n;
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
      const rw = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let a = $sw.value; return BigInt(a.length); }
  }
}))(arrayGet(cells, r));
      let line = Nil;
      {
        let c = rw - 1n;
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
          const b = 4n * (r * w + c);
          line = Cons(MkFour(runAt(nats, sid, sk, soff, w, b), runAt(nats, sid, sk, soff, w, b + 1n), runAt(nats, sid, sk, soff, w, b + 2n), runAt(nats, sid, sk, soff, w, b + 3n)), line);
        }
      }
      runs = Cons(line, runs);
    }
  }
  const stamp = arrayFill(4n * h * w, -1n);
  const $sh15_legAt = arrayFill(4n * h * w, 0n);
  let hints = Nil;
  let mr = 0n;
  let cand = 0n;
  {
    let $forcur = marks;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const mrow = $forcur.head;
      $forcur = $forcur.tail;
      {
        let mc = 0n;
        {
          let $forcur = mrow;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const st = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (isFloor(cellAt(cells, h, mr, mc)) && part2$m$marked(st)) {
                let r = r0;
                let c = c0;
                let d = d0;
                let legs = 0n;
                let going = true;
                let hint = Skip;
                while (true) {
                  if (!going) {
                    break;
                  } else {
}
                  const key = 4n * (r * w + c) + part2$m$dirIx(d);
                  if (legs > 4n * h * w) {
                    going = false;
                  } else {
                    if (arrayGetOr(stamp, key, -1n) === cand) {
                      const j = arrayGetOr($sh15_legAt, key, 0n);
                      hint = Cycles(arrayGetOr(nats, j, Z), arrayGetOr(nats, legs - j, Z));
                      going = false;
                    } else {
                      {
                        const $x1 = stamp;
                        const $x2 = key;
                        const $x3 = cand;
                        if ($x2 >= 0n && Number($x2) < $x1.length) {
                          $x1[Number($x2)] = $x3;
                        } else {
}
                      }
                      {
                        const $x1 = $sh15_legAt;
                        const $x2 = key;
                        const $x3 = legs;
                        if ($x2 >= 0n && Number($x2) < $x1.length) {
                          $x1[Number($x2)] = $x3;
                        } else {
}
                      }
                      const k = arrayGetOr(sk, key, 0n);
                      const t = part2$m$dr(d) === 0n ? mr === r ? (mc - c) * part2$m$dc(d) : -1n : mc === c ? (mr - r) * part2$m$dr(d) : -1n;
                      if (t >= 1n && t <= k) {
                        r = r + (t - 1n) * part2$m$dr(d);
                        c = c + (t - 1n) * part2$m$dc(d);
                        d = turnRight(d);
                        legs = legs + 1n;
                      } else {
                        if (arrayGetOr(soff, key, false)) {
                          hint = Exits(arrayGetOr(nats, legs, Z));
                          going = false;
                        } else {
                          r = r + k * part2$m$dr(d);
                          c = c + k * part2$m$dc(d);
                          d = turnRight(d);
                          legs = legs + 1n;
                        }
                      }
                    }
                  }
                }
                hints = Cons(hint, hints);
                cand = cand + 1n;
              } else {
                hints = Cons(Skip, hints);
              }
              mc = mc + 1n;
            }
          }
        }
        mr = mr + 1n;
      }
    }
  }
  return MkPlan(runs, reverseOnto(hints, Nil), MkPos(arrayGetOr(nats, r0, Z), arrayGetOr(nats, c0, Z)), d0, arrayGetOr(nats, 4n * h * w, Z));
}

function runsOn(text, lab, lg1, hints, p0, d0, fuel, lj) {
  return whenTrue(facesAt(atPos(lab.read.items, p0), d0), (sg) => whenTrue(gridIx(guardsAt(p0, d0), lab.read.items), (okU) => whenTrue(gridAll(jfits, Nil, lj), (tj) => whenTrue(gridIx(stopOk, lj), (ts) => countAll(text, lab, lg1, lj, p0, d0, routeFrom(lj, fuel, At(p0, d0)), hints), "refused: a run doesn't stop where it ends"), "refused: a run doesn't fit the map"), "refused: a second guard on the map"), "refused: the guard is not where the plan says");
}

function startOn(text, lab, h, exit, lg1, pl) {
  return whenTrue(gridAll(part1$m$fits, Nil, lg1), (ok) => whenTrue(exitIn(lab.read.items, lg1, exit), (x) => runsOn(text, lab, lg1, pl.hints, pl.p0, pl.d0, pl.fuel, labelGrid(lab.read.items, pl.runs)), "refused: part 1's walk doesn't leave the map"), "refused: part 1's walk doesn't fit the rules");
}

function report2(text) {
  const read = readBack(render, guess, text);
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a map of ., # and one of ^ > v <"; }
    default: { const $s$1 = labOf(text, $s.value); switch ($s$1.tag) {
  case "None": { return "refused: not exactly one guard"; }
  default: { let lab = $s$1.value; const $s$2 = walk(lab.read.items); switch ($s$2.tag) {
  case "Loops": { return "refused: she never leaves the map as it is"; }
  default: { let h = $s$2.steps; return startOn(text, lab, h, $s$2.exit, labelGrid(lab.read.items, h), plan(lab.read.items, h)); }
} }
} }
  }
}

const smallRows = ((($cse0) => Cons(Cons(Floor, Cons(Block, $cse0)), Cons(Cons(Floor, Cons(Guard(Up), $cse0)), Nil))))(Cons(Floor, Nil));

function part2$m$main() {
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report2(exactLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt))));
  return {};
}
part2$m$main();
