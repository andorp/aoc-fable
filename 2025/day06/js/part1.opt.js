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

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Op = "Op";
const Plus = { tag: "Plus" };
const Times = { tag: "Times" };

const Slot = "Slot";
const Gap = { tag: "Gap" };
const Dig = (d) => ({ tag: "Dig", d });

const Mark = "Mark";
const Blank = { tag: "Blank" };
const Sign = (op) => ({ tag: "Sign", op });

const Column = (h) => "Column";
const MkColumn = (slots, mark) => ({ tag: "MkColumn", slots, mark });

const Sheet = "Sheet";
const MkSheet = (k, cols) => ({ tag: "MkSheet", k, cols });

const Cut = "Cut";
const MkCut = (heads, tails) => ({ tag: "MkCut", heads, tails });

const Reading = "Reading";
const Before = { tag: "Before" };
const In = (v) => ({ tag: "In", v });
const After = (v) => ({ tag: "After", v });
const Broken = { tag: "Broken" };

const Seen = "Seen";
const NoSign = { tag: "NoSign" };
const One = (op) => ({ tag: "One", op });
const Clash = { tag: "Clash" };

const MkOpen = (rows, seen) => ({ tag: "MkOpen", rows, seen });

const MkTotal = (n) => ({ tag: "MkTotal", n });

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

function fable$nvec$m$replicate($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let x = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let k = $v.pred; let $n = VCons(x, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = x; continue; }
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

function fable$nvec$m$zipWith($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { let $v1 = ys; {
  let $b = VNil;
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} }
      default: { let h = $v.head; let t = $v.tail; let $v1 = ys; {
  let h2 = $v1.head;
  let t2 = $v1.tail;
  let $n = VCons(f(h, h2), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = f;
  $p1 = t;
  $p2 = t2;
  continue;
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(n, xs) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return Some(VNil); }
  default: return None;
} }
    default: { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: return $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome($s$1.head, $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact($s.pred, $s$1.tail));
} }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dvec$m$consSome(x, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(VCons(x, $s.value));
  }
}

function rowsAcross(h, cols) {
  const $s = cols;
  switch ($s.tag) {
    case "Nil": { return fable$nvec$m$replicate(h, Nil); }
    default: return fable$nvec$m$zipWith((x, row) => Cons(x, row), $s.head, rowsAcross(h, $s.tail));
  }
}

function rowsOnto($p0, $p1) {
  while (true) {
    let acc = $p0;
    let back = $p1;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let c = $v.head; let more = $v.tail; $p0 = fable$nvec$m$zipWith((x, row) => Cons(x, row), c, acc); $p1 = more; continue; }
    }
  }
}

function rowsAcrossFast(h, cols) {
  return rowsOnto(fable$nvec$m$replicate(h, Nil), reverseOnto(cols, Nil));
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

const tenBin = B0(B1(B0(B1(BZ))));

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

function pieces($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let sep = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Cons(Nil, Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let rest = $v.tail; if (sep(x)) {
  let $n = Cons(Nil, undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = sep;
  $p1 = rest;
  continue;
} else {
  let $b = addFront(x, pieces(sep, rest));
  if ($t === undefined) {
    return $b;
  } else {
    $t.tail = $b;
    return $h;
  }
} }
    }
  }
}

function addFront(x, ps) {
  const $s = ps;
  switch ($s.tag) {
    case "Nil": { return Cons(Cons(x, Nil), Nil); }
    default: return Cons(Cons(x, $s.head), $s.tail);
  }
}

function nonEmpty($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ps = $p0;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let p = $v.head; let more = $v.tail; let $v1 = p; switch ($v1.tag) {
  case "Nil": { $p0 = more; continue; }
  default: { let $n = Cons(p, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
} }
    }
  }
}

function runPieces($p0, $p1, $p2, $p3, $p4, $p5, $p6, $p7) {
  while (true) {
    let sep = $p0;
    let step = $p1;
    let start = $p2;
    let close = $p3;
    let t = $p4;
    let s = $p5;
    let open = $p6;
    let xs = $p7;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { if (open) {
  return close(t, s);
} else {
  return t;
} }
      default: { let x = $v.head; let rest = $v.tail; if (sep(x)) {
  $p0 = sep;
  $p1 = step;
  $p2 = start;
  $p3 = close;
  $p4 = open ? close(t, s) : t;
  $p5 = start;
  $p6 = false;
  $p7 = rest;
  continue;
} else {
  $p0 = sep;
  $p1 = step;
  $p2 = start;
  $p3 = close;
  $p4 = t;
  $p5 = step(s, x);
  $p6 = true;
  $p7 = rest;
  continue;
} }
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

function sameLines(xs, text) {
  return printsAs((s) => s, xs, text);
}

function readDoc(write, guess, text) {
  return keepDoc(write, text, guess(text));
}

function keepDoc(write, text, doc) {
  return whenTrue(sameLines(write(doc), text), (ok) => Some(MkDoc(doc)), None);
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
  const xs = dropEmpty(reverseOnto(fable$nlist$m$map(noReturn, stringSplit(txt, "\n")), Nil));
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

function slotsOf($p0) {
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
      default: { let c = $v.head; let more = $v.tail; let $n = Cons(c.slots, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function marksOf($p0) {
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
      default: { let c = $v.head; let more = $v.tail; let $n = Cons(c.mark, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function slotText(s) {
  const $s = s;
  switch ($s.tag) {
    case "Gap": { return " "; }
    default: return showInt(digitInt($s.d));
  }
}

function markText(m) {
  const $s = m;
  switch ($s.tag) {
    case "Blank": { return " "; }
    default: { const $s$1 = $s.op; switch ($s$1.tag) {
  case "Plus": { return "+"; }
  default: return "*";
} }
  }
}

function rowText(ss) {
  return joinWith("", fable$nlist$m$map(slotText, ss));
}

function part1$m$write(sheet) {
  const cols = sheet.cols;
  return appendList(toList(vmapRows(rowsAcrossFast(S(sheet.k), slotsOf(cols)))), Cons(joinWith("", fable$nlist$m$map(markText, marksOf(cols))), Nil));
}

function vmapRows($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let r = $v.head; let more = $v.tail; let $n = VCons(rowText(r), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function guess(lines) {
  const $s = reverseOnto(lines, Nil);
  switch ($s.tag) {
    case "Nil": { return noSheet; }
    default: { let bottom = $s.head; const $s$1 = reverseOnto($s.tail, Nil); switch ($s$1.tag) {
  case "Nil": { return noSheet; }
  default: { let first = $s$1.head; let more = $s$1.tail; return MkSheet(lengthNat(more), columnsFrom(lengthNat(more), fable$nlist$m$map(charsOf, Cons(first, more)), charsOf(bottom), Nil)); }
} }
  }
}

const noSheet = MkSheet(Z, Nil);

function columnsFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let k = $p0;
    let rows = $p1;
    let bottom = $p2;
    let acc = $p3;
    let $v = bottom;
    switch ($v.tag) {
      case "Nil": { return reverseOnto(acc, Nil); }
      default: { let b = $v.head; let more = $v.tail; let $v1 = cut(rows); {
  let hs = $v1.heads;
  let ts = $v1.tails;
  let $v2 = $n$d$n$d$d$n$d$n$d$dlib$dvec$m$fromListExact(S(k), fable$nlist$m$map(slotOf, hs));
  switch ($v2.tag) {
    case "None": { return Nil; }
    default: { let v = $v2.value; $p0 = k; $p1 = ts; $p2 = more; $p3 = Cons(MkColumn(v, markOf(b)), acc); continue; }
  }
} }
    }
  }
}

function cut(rows) {
  const $s = rows;
  switch ($s.tag) {
    case "Nil": { return MkCut(Nil, Nil); }
    default: { let r = $s.head; let more = $s.tail; const $s$1 = r; switch ($s$1.tag) {
  case "Nil": { return consCut("?", Nil, cut(more)); }
  default: return consCut($s$1.head, $s$1.tail, cut(more));
} }
  }
}

function consCut(c, cs, k) {
  return MkCut(Cons(c, k.heads), Cons(cs, k.tails));
}

function slotOf(c) {
  const $s = digitOf(c);
  switch ($s.tag) {
    case "None": { return Gap; }
    default: return Dig($s.value);
  }
}

function markOf(c) {
  return String$whas$wEq.eq(c, "+") ? Sign(Plus) : String$whas$wEq.eq(c, "*") ? Sign(Times) : Blank;
}

function blankColumn(c) {
  return onlyGaps(toList(c.slots)) ? ((($sw) => {
  switch ($sw.tag) {
    case "Blank": { return true; }
    default: return false;
  }
}))(c.mark) : false;
}

function onlyGaps($p0) {
  while (true) {
    let ss = $p0;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let s = $v.head; let more = $v.tail; let $v1 = s; switch ($v1.tag) {
  case "Gap": { $p0 = more; continue; }
  default: return false;
} }
    }
  }
}

function isBlank(m) {
  const $s = m;
  switch ($s.tag) {
    case "Blank": { return true; }
    default: return false;
  }
}

function problems(k, cols) {
  return nonEmpty(pieces((c) => blankColumn(c), cols));
}

function readNumber($p0) {
  while (true) {
    let ss = $p0;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let s = $v.head; let more = $v.tail; let $v1 = s; switch ($v1.tag) {
  case "Gap": { $p0 = more; continue; }
  default: return digitsThen(digitInt($v1.d), more);
} }
    }
  }
}

function digitsThen($p0, $p1) {
  while (true) {
    let v = $p0;
    let ss = $p1;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { return Some(v); }
      default: { let s = $v.head; let more = $v.tail; let $v1 = s; switch ($v1.tag) {
  case "Gap": { if (onlyGaps(more)) {
  return Some(v);
} else {
  return None;
} }
  default: { let d = $v1.d; $p0 = 10n * v + digitInt(d); $p1 = more; continue; }
} }
    }
  }
}

function opOf($p0) {
  while (true) {
    let ms = $p0;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return None; }
      default: { let m = $v.head; let more = $v.tail; let $v1 = m; switch ($v1.tag) {
  case "Blank": { $p0 = more; continue; }
  default: { let op = $v1.op; if (noSigns(more)) {
  return Some(op);
} else {
  return None;
} }
} }
    }
  }
}

function noSigns($p0) {
  while (true) {
    let ms = $p0;
    let $v = ms;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let m = $v.head; let more = $v.tail; let $v1 = m; switch ($v1.tag) {
  case "Blank": { $p0 = more; continue; }
  default: return false;
} }
    }
  }
}

function apply(op, a, b) {
  const $s = op;
  switch ($s.tag) {
    case "Plus": { return a + b; }
    default: return a * b;
  }
}

function evaluate(o, ns) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = ns.head; switch ($s$1.tag) {
  case "None": { return None; }
  default: return combine($s.value, $s$1.value, ns.tail);
} }
  }
}

function combine($p0, $p1, $p2) {
  while (true) {
    let op = $p0;
    let acc = $p1;
    let ns = $p2;
    let $v = ns;
    switch ($v.tag) {
      case "VNil": { return Some(acc); }
      default: { let n = $v.head; let more = $v.tail; let $v1 = n; switch ($v1.tag) {
  case "None": { return None; }
  default: { let v = $v1.value; $p0 = op; $p1 = apply(op, acc, v); $p2 = more; continue; }
} }
    }
  }
}

function readNumbers($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rows = $p0;
    let $v = rows;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let r = $v.head; let more = $v.tail; let $n = VCons(readNumber(r), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function answer(k, p) {
  return evaluate(opOf(marksOf(p)), readNumbers(rowsAcross(S(k), slotsOf(p))));
}

function plus(a, b) {
  const $s = a;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = b; switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some($s.value + $s$1.value);
} }
  }
}

function addUp($p0, $p1) {
  while (true) {
    let t = $p0;
    let vs = $p1;
    let $v = vs;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let v = $v.head; let more = $v.tail; $p0 = plus(t, v); $p1 = more; continue; }
    }
  }
}

function answers($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let k = $p0;
    let ps = $p1;
    let $v = ps;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let p = $v.head; let more = $v.tail; let $n = Cons(answer(k, p), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = k; $p1 = more; continue; }
    }
  }
}

function grandTotal(sheet) {
  const k = sheet.k;
  return addUp(Some(0n), answers(k, problems(k, sheet.cols)));
}

function readStep(r, s) {
  const $s = r;
  switch ($s.tag) {
    case "Before": { const $s$1 = s; switch ($s$1.tag) {
  case "Gap": { return Before; }
  default: return In(digitInt($s$1.d));
} }
    case "In": { let v = $s.v; const $s$1 = s; switch ($s$1.tag) {
  case "Gap": { return After(v); }
  default: return In(10n * v + digitInt($s$1.d));
} }
    case "After": { const $s$1 = s; switch ($s$1.tag) {
  case "Gap": { return After($s.v); }
  default: return Broken;
} }
    default: return Broken;
  }
}

function readEnd(r) {
  const $s = r;
  switch ($s.tag) {
    case "Before": { return None; }
    case "In":
    case "After": { return Some($s.v); }
    default: return None;
  }
}

function see(sn, m) {
  const $s = m;
  switch ($s.tag) {
    case "Blank": { return sn; }
    default: { const $s$1 = sn; switch ($s$1.tag) {
  case "NoSign": { return One($s.op); }
  case "One":
  default: return Clash;
} }
  }
}

function seenOp(sn) {
  const $s = sn;
  switch ($s.tag) {
    case "NoSign": { return None; }
    case "One": { return Some($s.op); }
    default: return None;
  }
}

function colStep(o, c) {
  return MkOpen(fable$nvec$m$zipWith(readStep, o.rows, c.slots), see(o.seen, c.mark));
}

function opened(k) {
  return MkOpen(fable$nvec$m$replicate(S(k), Before), NoSign);
}

function finish(o) {
  return evaluate(seenOp(o.seen), vmapEnd(o.rows));
}

function vmapEnd($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let rs = $p0;
    let $v = rs;
    switch ($v.tag) {
      case "VNil": { let $b = VNil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let r = $v.head; let more = $v.tail; let $n = VCons(readEnd(r), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
    }
  }
}

function fast(sheet) {
  const k = sheet.k;
  return runPieces((c) => blankColumn(c), (o, c) => colStep(o, c), opened(k), (t, o) => plus(t, finish(o)), Some(0n), opened(k), false, sheet.cols);
}

const exampleLines = Cons("123 328  51 64 ", Cons(" 45 64  387 23 ", Cons("  6 98  215 314", Cons("*   +   *   +  ", Nil))));

function col3(a, b, c, m) {
  return MkColumn(VCons(a, VCons(b, VCons(c, VNil))), m);
}

const exampleSheet = ((($cse9) => ((($cse8) => ((($cse7) => ((($cse6) => ((($cse5) => ((($cse4) => ((($cse3) => ((($cse2) => ((($cse1) => ((($cse0) => MkSheet(S(S(Z)), Cons(col3($cse0, Gap, Gap, $cse1), Cons(col3($cse2, $cse3, Gap, Blank), Cons(col3($cse4, $cse5, $cse6, Blank), Cons($cse7, Cons(col3($cse4, $cse6, Dig(D9), $cse8), Cons(col3($cse2, $cse3, $cse9, Blank), Cons(col3($cse9, Gap, Gap, Blank), Cons($cse7, Cons(col3(Gap, $cse4, $cse2, $cse1), Cons(col3($cse5, $cse9, $cse0, Blank), Cons(col3($cse0, Dig(D7), $cse5, Blank), Cons($cse7, Cons(col3($cse6, $cse2, $cse4, $cse8), Cons(col3($cse3, $cse4, $cse0, Blank), Cons(col3(Gap, Gap, $cse3, Blank), Nil))))))))))))))))))(Dig(D1))))(Sign(Times))))(Dig(D2))))(Dig(D4))))(Dig(D3))))(Dig(D5))))(Dig(D6))))(col3(Gap, Gap, Gap, Blank))))(Sign(Plus))))(Dig(D8));

function report(t) {
  const $s = t;
  switch ($s.tag) {
    case "None": { return "refused: a problem without exactly one sign, or a row of a problem without exactly one number"; }
    default: return showInt($s.value);
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day06/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(((($sw) => {
  switch ($sw.tag) {
    case "None": { return "refused: not a worksheet (lines of one length, digits and spaces above, signs and spaces in the last line)"; }
    default: { let doc = $sw.value; return report(MkTotal(fast(doc.doc)).n); }
  }
}))(got));
  return {};
}
main();
