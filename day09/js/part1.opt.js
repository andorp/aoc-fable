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

const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const part1$m$Dir = "part1.Dir";
const Up = { tag: "Up" };
const Right = { tag: "Right" };
const Down = { tag: "Down" };
const Left = { tag: "Left" };

const Shape = "Shape";
const Bar = { tag: "Bar" };
const Dash = { tag: "Dash" };
const F = { tag: "F" };
const Seven = { tag: "Seven" };
const L = { tag: "L" };
const J = { tag: "J" };

const Tile = "Tile";
const Wall = { tag: "Wall" };
const Trace = (s) => ({ tag: "Trace", s });
const Damaged = { tag: "Damaged" };

const Board = "Board";
const MkBoard = (n, rows) => ({ tag: "MkBoard", n, rows });

const Pos = "Pos";
const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const Side = (b, r, c, d, v) => "Side";

const MkKnown = (v) => ({ tag: "MkKnown", v });

const MkCell = (tile, up, right, down, left) => ({ tag: "MkCell", tile, up, right, down, left });

const LEnd = { tag: "LEnd" };
const LCell = (cell, rest) => ({ tag: "LCell", cell, rest });

const GEnd = { tag: "GEnd" };
const GRow = (line, rest) => ({ tag: "GRow", line, rest });

const NOff = { tag: "NOff" };
const NCell = (cell) => ({ tag: "NCell", cell });

const ATop = { tag: "ATop" };
const ARow = (line) => ({ tag: "ARow", line });

const BRow = (line) => ({ tag: "BRow", line });
const BNone = { tag: "BNone" };

const View = "View";
const MkView = (tile, up, right, down, left) => ({ tag: "MkView", tile, up, right, down, left });

const Answer = (b) => "Answer";
const MkAnswer = (vs) => ({ tag: "MkAnswer", vs });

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
}

function part1$dDir$whas$wEq$m$eq($a, $b) {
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

function points(s, d) {
  const $s = s;
  switch ($s.tag) {
    case "Bar": { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return true; }
  case "Right": { return false; }
  case "Down": { return true; }
  default: return false;
} }
    case "Dash": { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return false; }
  case "Right": { return true; }
  case "Down": { return false; }
  default: return true;
} }
    case "F": { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return false; }
  case "Right":
  case "Down": { return true; }
  default: return false;
} }
    case "Seven": { const $s$1 = d; switch ($s$1.tag) {
  case "Up":
  case "Right": { return false; }
  case "Down":
  default: return true;
} }
    case "L": { const $s$1 = d; switch ($s$1.tag) {
  case "Up":
  case "Right": { return true; }
  case "Down":
  default: return false;
} }
    default: { const $s$1 = d; switch ($s$1.tag) {
  case "Up": { return true; }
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

function cellsOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function linesOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let v = $p0;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; let $n = Cons(cellsOf(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function grid(b) {
  return linesOf(b.rows);
}

function part1$m$nth($p0, $p1) {
  while (true) {
    let xs = $p0;
    let k = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let x = $v.head; let rest = $v.tail; let $v1 = k; switch ($v1.tag) {
  case "Z": { return Some(x); }
  default: { let j = $v1.pred; $p0 = rest; $p1 = j; continue; }
} }
    }
  }
}

function tileIn(o, c) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return part1$m$nth($s.value, c);
  }
}

function at(b, r, c) {
  return tileIn(part1$m$nth(linesOf(b.rows), r), c);
}

function both(a, b) {
  return a ? b : false;
}

function implies(a, b) {
  return a ? b : true;
}

function not(v) {
  return v ? false : true;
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

function live(t) {
  const $s = t;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Wall": { return false; }
  case "Trace":
  default: return true;
} }
  }
}

function liveAt(b, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { let q = $s.value; return live(at(b, q.r, q.c)); }
  }
}

function apart(a, e, d) {
  return both(part1$dDir$whas$wEq$m$eq(a, e) ? false : true, (((a) => (((b) => a ? b : false))(part1$dDir$whas$wEq$m$eq(e, d) ? false : true)))(part1$dDir$whas$wEq$m$eq(a, d) ? false : true));
}

function initCell(t) {
  const $s = t;
  switch ($s.tag) {
    case "Wall":
    case "Damaged": { return MkCell(t, None, None, None, None); }
    default: { let s = $s.s; return MkCell(t, Some(MkKnown(points(s, Up))), Some(MkKnown(points(s, Right))), Some(MkKnown(points(s, Down))), Some(MkKnown(points(s, Left)))); }
  }
}

function initLine($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let row = $p0;
    let cells = $p1;
    let $v = cells;
    switch ($v.tag) {
      case "Nil": { let $b = LEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let t = $v.head; let more = $v.tail; let $n = LCell(initCell(t), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = row; $p1 = more; continue; }
    }
  }
}

function initGrid($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "Nil": { let $b = GEnd; if ($t === undefined) {
  return $b;
} else {
  $t.rest = $b;
  return $h;
} }
      default: { let row = $v.head; let more = $v.tail; let $n = GRow(initLine(row, row), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.rest = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function sideK(d, x) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return x.up; }
    case "Right": { return x.right; }
    case "Down": { return x.down; }
    default: return x.left;
  }
}

function across(d, t, facing) {
  const $s = t;
  switch ($s.tag) {
    case "Wall": { return Some(MkKnown(false)); }
    case "Trace":
    default: return mirrored(d, facing);
  }
}

function mirrored(d, facing) {
  const $s = facing;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkKnown($s.value.v));
  }
}

function look(d, old, n) {
  const $s = old;
  switch ($s.tag) {
    case "Some": { return Some($s.value); }
    default: { const $s$1 = n; switch ($s$1.tag) {
  case "NOff": { return Some(MkKnown(false)); }
  default: { let y = $s$1.cell; return across(d, y.tile, sideK(opp(d), y)); }
} }
  }
}

function byPair(d, a, ka, e, ke) {
  const $s = ka;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = ke; switch ($s$1.tag) {
  case "None": { return None; }
  default: return samePair(d, a, e, $s.value.v, $s$1.value.v);
} }
  }
}

function samePair(d, a, e, v1, v2) {
  if (v1) {
    if (v2) {
      return Some(MkKnown(false));
    } else {
}
    return None;
  } else {
}
  if (v2) {
    return None;
  } else {
}
  return Some(MkKnown(true));
}

function fill(d, own, a, ka, e, ke, f, kf) {
  const $s = own;
  switch ($s.tag) {
    case "Some": { return Some($s.value); }
    default: { const x = byPair(d, a, ka, e, ke); const y = (((x) => (((y) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return y; }
    default: return x;
  }
}))(x)))(byPair(d, e, ke, f, kf))))(byPair(d, a, ka, f, kf)); const $s$1 = x; switch ($s$1.tag) {
  case "None": { return y; }
  default: return x;
} }
  }
}

function update(x, nu, nr, nd, nl) {
  const t = x.tile;
  const u = x.up;
  const ri = x.right;
  const dn = x.down;
  const le = x.left;
  return (((a) => (((b) => a ? b : false))(!((((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(u) && ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(ri) && ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(dn) && ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(le))))))(live(Some(t))) ? updateLive(t, u, ri, dn, le, nu, nr, nd, nl) : x;
}

function updateLive(t, u, ri, dn, le, nu, nr, nd, nl) {
  return whenTrue(live(Some(t)), (ok) => settle(t, look(Up, u, nu), look(Right, ri, nr), look(Down, dn, nd), look(Left, le, nl)), MkCell(t, u, ri, dn, le));
}

function settle(t, u, ri, dn, le) {
  return MkCell(t, fill(Up, u, Right, ri, Down, dn, Left, le), fill(Right, ri, Up, u, Down, dn, Left, le), fill(Down, dn, Up, u, Right, ri, Left, le), fill(Left, le, Up, u, Right, ri, Down, dn));
}

function rightNb(rest) {
  const $s = rest;
  switch ($s.tag) {
    case "LEnd": { return NOff; }
    default: return NCell($s.cell);
  }
}

function upNb(a) {
  const $s = a;
  switch ($s.tag) {
    case "ATop": { return NOff; }
    default: { const $s$1 = $s.line; switch ($s$1.tag) {
  case "LEnd": { return NOff; }
  default: return NCell($s$1.cell);
} }
  }
}

function upNext(a) {
  const $s = a;
  switch ($s.tag) {
    case "ATop": { return ATop; }
    default: { const $s$1 = $s.line; switch ($s$1.tag) {
  case "LEnd": { return ARow(LEnd); }
  default: return ARow($s$1.rest);
} }
  }
}

function downNb(w) {
  const $s = w;
  switch ($s.tag) {
    case "BRow": { const $s$1 = $s.line; switch ($s$1.tag) {
  case "LEnd": { return NOff; }
  default: return NCell($s$1.cell);
} }
    default: return NOff;
  }
}

function downNext(w) {
  const $s = w;
  switch ($s.tag) {
    case "BRow": { const $s$1 = $s.line; switch ($s$1.tag) {
  case "LEnd": { return BRow(LEnd); }
  default: return BRow($s$1.rest);
} }
    default: return BNone;
  }
}

function sweepLine(line, nl, up, down) {
  const $s = line;
  switch ($s.tag) {
    case "LEnd": { return LEnd; }
    default: { let x = $s.cell; let rest = $s.rest; return sweepOn(update(x, upNb(up), rightNb(rest), downNb(down), nl), rest, up, down); }
  }
}

function sweepOn(x, rest, up, down) {
  return LCell(x, sweepLine(rest, NCell(x), upNext(up), downNext(down)));
}

function belowOf(rest) {
  const $s = rest;
  switch ($s.tag) {
    case "GEnd": { return BNone; }
    default: return BRow($s.line);
  }
}

function sweepGrid(g, above) {
  const $s = g;
  switch ($s.tag) {
    case "GEnd": { return GEnd; }
    default: { let line = $s.line; let rest = $s.rest; return sweepRest(sweepLine(line, NOff, above, belowOf(rest)), rest); }
  }
}

function sweepRest(line, rest) {
  return GRow(line, sweepGrid(rest, ARow(line)));
}

function val(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some($s.value.v);
  }
}

function viewOf(x) {
  return MkView(x.tile, val(x.up), val(x.right), val(x.down), val(x.left));
}

function viewsL($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let line = $p0;
    let $v = line;
    switch ($v.tag) {
      case "LEnd": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.cell; let rest = $v.rest; let $n = Cons(viewOf(x), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function viewsG($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let g = $p0;
    let $v = g;
    switch ($v.tag) {
      case "GEnd": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let line = $v.line; let rest = $v.rest; let $n = Cons(viewsL(line), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = rest; continue; }
    }
  }
}

function nth2(vs, r, c) {
  return part1$m$nth((((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o)))(part1$m$nth(vs, r)), c);
}

function side(w, d) {
  const $s = d;
  switch ($s.tag) {
    case "Up": { return w.up; }
    case "Right": { return w.right; }
    case "Down": { return w.down; }
    default: return w.left;
  }
}

function tileV(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some($s.value.tile);
  }
}

function sideV(o, d) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return side($s.value, d);
  }
}

function eqB(u, v) {
  return u ? v : v ? false : true;
}

function isV(o, v) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return eqB($s.value, v);
  }
}

function knows(o, d, v) {
  return isV(sideV(o, d), v);
}

function optEq(x, y) {
  const $s = x;
  switch ($s.tag) {
    case "None": { const $s$1 = y; switch ($s$1.tag) {
  case "None": { return true; }
  default: return false;
} }
    default: { const $s$1 = y; switch ($s$1.tag) {
  case "None": { return false; }
  default: return eqB($s.value, $s$1.value);
} }
  }
}

function expect(l, s) {
  return l ? s : Some(false);
}

function faces(x, dx, y, dy) {
  const a = live(tileV(x));
  const b = optEq(sideV(x, dx), expect(live(tileV(y)), sideV(y, dy)));
  return a ? b : true;
}

function hOk(a, b) {
  return both(faces(a, Right, b, Left), faces(b, Left, a, Right));
}

function vOk(a, b) {
  return both(faces(a, Down, b, Up), faces(b, Up, a, Down));
}

function allDirs(f) {
  const a = f(Up);
  const b = (((a) => (((b) => a ? b : false))((((a) => (((b) => a ? b : false))(f(Left))))(f(Down)))))(f(Right));
  return a ? b : false;
}

function twoAt(x, y, z) {
  const $s = x;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let p = $s.value; const $s$1 = y; switch ($s$1.tag) {
  case "None": { return true; }
  default: { const a = eqB(p, $s$1.value); const b = isV(z, p ? false : true); return a ? b : true; }
} }
  }
}

function twoOk(w) {
  return allDirs((a) => allDirs((e) => allDirs((d) => implies(apart(a, e, d), twoAt(side(w, a), side(w, e), side(w, d))))));
}

function givenOk(w) {
  const $s = w.tile;
  switch ($s.tag) {
    case "Wall":
    case "Damaged": { return true; }
    default: return allDirs((d) => isV(side(w, d), points($s.s, d)));
  }
}

function cellOk(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return true; }
    default: { let w = $s.value; const a = givenOk(w); const b = twoOk(w); return a ? b : false; }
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
      default: { let x = $v.head; let rest = $v.tail; if (g(Some(x), part1$m$nth(rest, Z))) {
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

function rowOk(row) {
  const a = allOk(cellOk, row);
  const b = (((a) => (((b) => a ? b : false))(hOk(None, part1$m$nth(row, Z)))))(pairsOk(hOk, row));
  return a ? b : false;
}

function rowFine(o) {
  return rowOk(((($sw) => {
  switch ($sw.tag) {
    case "None": { return Nil; }
    default: return $sw.value;
  }
}))(o));
}

function vRows(a, b) {
  return zipOk(vOk, ((($sw) => {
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

function closed(vs) {
  const a = allOk(rowFine, vs);
  const b = (((a) => (((b) => a ? b : false))(vRows(None, part1$m$nth(vs, Z)))))(pairsOk(vRows, vs));
  return a ? b : false;
}

function Tiles(b, vs) {
  return "(r : Nat, c : Nat) -> Id<Option<Tile>>(at(b, r, c), tileV(nth2(vs, r, c)))";
}

function Sound(b, vs) {
  return "(r : Nat, c : Nat, d : part1.Dir, v : Bool, IsTrue(knows(nth2(vs, r, c), d, v))) -> Side(b, r, c, d, v)";
}

function Complete(b, vs) {
  return "(r : Nat, c : Nat, d : part1.Dir, v : Bool, Side(b, r, c, d, v)) -> IsTrue(knows(nth2(vs, r, c), d, v))";
}

function shapeOf(u, ri, dn, le) {
  return u ? ri ? dn ? None : le ? None : Some(L) : dn ? le ? None : Some(Bar) : le ? Some(J) : None : ri ? dn ? le ? None : Some(F) : le ? Some(Dash) : None : dn ? le ? Some(Seven) : None : None;
}

function certify(g) {
  return whenTrue(closed(viewsG(g)), (ok) => Some(MkAnswer(viewsG(g))), None);
}

function base(s) {
  const $s = s;
  switch ($s.tag) {
    case "Bar": { return 2n; }
    case "Dash": { return 3n; }
    case "F": { return 5n; }
    case "Seven": { return 7n; }
    case "L": { return 11n; }
    default: return 13n;
  }
}

function timeOf(w) {
  return !live(Some(w.tile)) ? 0n : ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pu = $sw.value; {
  const $sw = w.right;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pr = $sw.value; {
  const $sw = w.down;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pd = $sw.value; {
  const $sw = w.left;
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let pl = $sw.value; {
  const $sw = shapeOf(pu, pr, pd, pl);
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let s = $sw.value; return base(s); }
  }
} }
  }
} }
  }
} }
  }
} }
  }
}))(w.up);
}

function rowTime($p0, $p1, $p2, $p3) {
  while (true) {
    let row = $p0;
    let r = $p1;
    let c = $p2;
    let acc = $p3;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let w = $v.head; let rest = $v.tail; $p0 = rest; $p1 = r; $p2 = c + 1n; $p3 = acc + timeOf(w) * (1n + r + 1000n * c); continue; }
    }
  }
}

function gridTime($p0, $p1, $p2) {
  while (true) {
    let vs = $p0;
    let r = $p1;
    let acc = $p2;
    let $v = vs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let row = $v.head; let rest = $v.tail; $p0 = rest; $p1 = r + 1n; $p2 = rowTime(row, r, 0n, acc); continue; }
    }
  }
}

function printTime(vs) {
  return gridTime(vs, 0n, 0n);
}

function tileOfChar(ch) {
  return String$whas$wEq.eq(ch, "#") ? Some(Wall) : String$whas$wEq.eq(ch, ".") ? Some(Damaged) : String$whas$wEq.eq(ch, "|") ? Some(Trace(Bar)) : String$whas$wEq.eq(ch, "-") ? Some(Trace(Dash)) : String$whas$wEq.eq(ch, "F") ? Some(Trace(F)) : String$whas$wEq.eq(ch, "7") ? Some(Trace(Seven)) : String$whas$wEq.eq(ch, "L") ? Some(Trace(L)) : String$whas$wEq.eq(ch, "J") ? Some(Trace(J)) : None;
}

function tilesAcc($p0, $p1) {
  while (true) {
    let chars = $p0;
    let acc = $p1;
    let $v = chars;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let ch = $v.head; let rest = $v.tail; let $v1 = tileOfChar(ch); switch ($v1.tag) {
  case "None": { return None; }
  default: { let t = $v1.value; $p0 = rest; $p1 = Cons(t, acc); continue; }
} }
    }
  }
}

function toVec(w, xs) {
  const $s = w;
  switch ($s.tag) {
    case "Z": { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return Some(VNil); }
  default: return None;
} }
    default: { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let x = $s$1.head; const $s$2 = toVec($s.pred, $s$1.tail); switch ($s$2.tag) {
  case "None": { return None; }
  default: return Some(VCons(x, $s$2.value));
} }
} }
  }
}

function rowsAcc($p0, $p1, $p2) {
  while (true) {
    let w = $p0;
    let lines = $p1;
    let acc = $p2;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return Some(reverseOnto(acc, Nil)); }
      default: { let line = $v.head; let rest = $v.tail; let $v1 = tilesAcc(stringSplit(line, ""), Nil); switch ($v1.tag) {
  case "None": { return None; }
  default: { let ts = $v1.value; let $v2 = toVec(w, ts); switch ($v2.tag) {
  case "None": { return None; }
  default: { let row = $v2.value; $p0 = w; $p1 = rest; $p2 = Cons(row, acc); continue; }
} }
} }
    }
  }
}

function parseBoard(txt) {
  const body = trimEnd(trimStart(txt));
  if (BigInt(body.length) === 0n) {
    return Some(MkBoard(Z, VNil));
  } else {
}
  const lines = stringSplit(body, "\n");
  const n = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Z; }
    default: { let first = $sw.head; return lengthNat(stringSplit(first, "")); }
  }
}))(lines);
  const $s = rowsAcc(n, lines, Nil);
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = toVec(n, $s.value); switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some(MkBoard(n, $s$1.value));
} }
  }
}

function openCell(x, acc) {
  const u = x.up;
  const ri = x.right;
  const dn = x.down;
  const le = x.left;
  return (((a) => (((b) => a ? b : false))(!((((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(u) && ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(ri) && ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(dn) && ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: return true;
  }
}))(le))))))(live(Some(x.tile))) ? acc + ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 1n; }
    default: return 0n;
  }
}))(u) + ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 1n; }
    default: return 0n;
  }
}))(ri) + ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 1n; }
    default: return 0n;
  }
}))(dn) + ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 1n; }
    default: return 0n;
  }
}))(le) : acc;
}

function openL($p0, $p1) {
  while (true) {
    let line = $p0;
    let acc = $p1;
    let $v = line;
    switch ($v.tag) {
      case "LEnd": { return acc; }
      default: { let x = $v.cell; let rest = $v.rest; $p0 = rest; $p1 = openCell(x, acc); continue; }
    }
  }
}

function openG($p0, $p1) {
  while (true) {
    let g = $p0;
    let acc = $p1;
    let $v = g;
    switch ($v.tag) {
      case "GEnd": { return acc; }
      default: { let line = $v.line; let rest = $v.rest; $p0 = rest; $p1 = openL(line, acc); continue; }
    }
  }
}

function deduce(b) {
  let g = initGrid(linesOf(b.rows));
  let open = openG(g, 0n);
  while (true) {
    g = sweepGrid(g, ATop);
    const now = openG(g, 0n);
    if (now === open) {
      break;
    } else {
}
    open = now;
  }
  return g;
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "day09/input";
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
    case "None": { return "refused: the board is not a square of the eight tile characters"; }
    default: { let b = $sw.value; {
  const $sw = certify(deduce(b));
  switch ($sw.tag) {
    case "None": { return "refused: the closure test fails (the board contradicts itself, or the sweeps missed a deduction)"; }
    default: { let answer = $sw.value; return showInt(gridTime(answer.vs, 0n, 0n)); }
  }
} }
  }
}))(parseBoard(txt)));
}
main();
