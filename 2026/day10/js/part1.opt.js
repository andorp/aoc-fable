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

const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const Tile = "Tile";
const Crystal = { tag: "Crystal" };
const Path = { tag: "Path" };
const Start = { tag: "Start" };
const Shelter = { tag: "Shelter" };

const MkIns = (robot, dir) => ({ tag: "MkIns", robot, dir });

const MkAnswer = (plan) => ({ tag: "MkAnswer", plan });

const Search = "Search";
const MkSearch = (dist, level) => ({ tag: "MkSearch", dist, level });

const NoMore = { tag: "NoMore" };
const Then = (a, rest) => ({ tag: "Then", a, rest });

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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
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

function setNth($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let xs = $p0;
    let i = $p1;
    let x = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let y = $v.head; let rest = $v.tail; let $v1 = i; switch ($v1.tag) {
  case "Z": { let $b = Cons(x, rest); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
  default: { let j = $v1.pred; let $n = Cons(y, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; $p1 = j; $p2 = x; continue; }
} }
    }
  }
}

function sumNat($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $ap = f(x); while (true) {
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
} $p0 = f; $p1 = rest; continue; }
    }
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

function robots(m) {
  return whereFrom(isStart, Z, m);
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

function step(m, st, ins) {
  const i = ins.robot;
  return stepFrom(m, st, i, ins.dir, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(st, i));
}

function stepFrom(m, st, i, d, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return st; }
    default: { let p = $s.value; return stepTo(m, st, i, nb(p.r, p.c, d)); }
  }
}

function stepTo(m, st, i, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return st; }
    default: { let q = $s.value; return moveIf(open(atPos(m, q)), occupied(st, q), st, i, q); }
  }
}

function moveIf(free, taken, st, i, q) {
  return free ? taken ? st : setNth(st, i, q) : st;
}

function run($p0, $p1, $p2) {
  while (true) {
    let m = $p0;
    let st = $p1;
    let plan = $p2;
    let $v = plan;
    switch ($v.tag) {
      case "Nil": { return st; }
      default: { let ins = $v.head; let rest = $v.tail; $p0 = m; $p1 = step(m, st, ins); $p2 = rest; continue; }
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

function reaches(m, plan) {
  return solved(m, run(m, whereFrom(isStart, Z, m), plan));
}

function height(o) {
  const $s = labelOf(o);
  switch ($s.tag) {
    case "None": { return Z; }
    default: return $s.value;
  }
}

function heightIn(lm) {
  return (p) => height(atPos(lm, p));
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

function part1$m$certify(m, h, plan) {
  return whenTrue(heightsOk(m, h), (ok) => whenTrue(reaches(m, plan), (rd) => whenTrue(natLeq(lengthNat(plan), (((lm) => (((st) => sumNat(heightIn(lm), st)))(whereFrom(isStart, Z, m))))(labelGrid(m, h))), (le) => Some(MkAnswer(plan)), None), None), None);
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

function walkDown(dist, w, n, starts) {
  let acc = Nil;
  let i = Z;
  {
    let $forcur = starts;
    while (true) {
      if ($forcur.tag === "Nil") {
        break;
      } else {
}
      const p = $forcur.head;
      $forcur = $forcur.tail;
      {
        let u = natToIntAcc(p.r, 0n) * w + natToIntAcc(p.c, 0n);
        let du = arrayGetOr(dist, u, -1n);
        while (true) {
          if (!((du > 0n))) {
            break;
          } else {
}
          let next = -1n;
          let kn = 0n;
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
              if (next < 0n && v >= 0n && arrayGetOr(dist, v, -1n) === du - 1n) {
                next = v;
                kn = k;
              } else {
}
            }
          }
          if (next < 0n) {
            break;
          } else {
}
          acc = Cons(MkIns(i, dirOf(kn)), acc);
          u = next;
          du = du - 1n;
        }
        i = S(i);
      }
    }
  }
  return reverseOnto(acc, Nil);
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

function solveOne(m) {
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
  const plan = walkDown(found.dist, w, w * hgt, whereFrom(isStart, Z, m));
  return part1$m$certify(m, h, plan);
}

function solveAll(ms) {
  {
    const $s = ms;
    if ($s.tag === "Nil") {
      return Some(NoMore);
    } else {
      {
        const m = $s.head;
        const rest = $s.tail;
        const one = solveOne(m);
        const others = solveAll(rest);
        const $s$1 = one;
        switch ($s$1.tag) {
          case "None": { return None; }
          default: { const $s$2 = others; switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(Then($s$1.value, $s$2.value));
} }
        }
      }
    }
  }
}

function part1$m$count(a) {
  return natToIntAcc(lengthNat(a.plan), 0n);
}

function part1$m$product(as) {
  const $s = as;
  switch ($s.tag) {
    case "NoMore": { return 1n; }
    default: return part1$m$count($s.a) * part1$m$product($s.rest);
  }
}

const corridor = Cons(Cons(Crystal, Cons(Start, Cons(Path, Cons(Path, Cons(Shelter, Cons(Crystal, Nil)))))), Nil);

const pair = Cons(Cons(Crystal, Cons(Shelter, Cons(Start, Cons(Path, Cons(Start, Cons(Shelter, Cons(Crystal, Nil))))))), Nil);

const column = ((($cse0) => Cons(Cons(Crystal, Cons(Start, $cse0)), Cons(Cons(Crystal, Cons(Shelter, $cse0)), Nil))))(Cons(Crystal, Nil));

const queue = Cons(Cons(Crystal, Cons(Start, Cons(Start, Cons(Shelter, Cons(Crystal, Nil))))), Nil);

const corridorAnswer = ((($cse0) => MkAnswer(Cons($cse0, Cons($cse0, Cons($cse0, Nil))))))(MkIns(Z, Right));

const pairAnswer = MkAnswer(Cons(MkIns(Z, Left), Cons(MkIns(S(Z), Right), Nil)));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day10/input";
  }
}))(args());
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
    case "None": { return "refused: no certificate (a robot can't reach a shelter, or robots get in each other's way)"; }
    default: { let as = $sw.value; return showInt(part1$m$product(as)); }
  }
}))(solveAll(ms)));
        return {};
      }
    }
  }
}
main();
