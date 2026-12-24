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

const Vec = (n) => "Vec";
const VNil = { tag: "VNil" };
const VCons = (head, tail) => ({ tag: "VCons", head, tail });

const Passes = { tag: "Passes" };
const Fails = { tag: "Fails" };

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Proved = { tag: "Proved" };
const Refuted = { tag: "Refuted" };

const MkCountIn = (n) => ({ tag: "MkCountIn", n });

const H0 = { tag: "H0" };
const H1 = { tag: "H1" };
const H2 = { tag: "H2" };
const H3 = { tag: "H3" };
const H4 = { tag: "H4" };
const H5 = { tag: "H5" };

const Lock = (pins) => ({ tag: "Lock", pins });
const Key = (columns) => ({ tag: "Key", columns });

const MkPairing = (lock, key) => ({ tag: "MkPairing", lock, key });

const MkAnswer = (n) => ({ tag: "MkAnswer", n });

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

function stringSplit(s, sep) {
  return s.split(sep).reduceRight(($x5, $x6) => Cons($x6, $x5), Nil);
}

function endsWith(s, p) {
  return BigInt(s.length) >= BigInt(p.length) && s.slice(Number(BigInt(s.length) - BigInt(p.length)), Number(BigInt(s.length))) === p;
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

function countOnto($p0, $p1, $p2) {
  while (true) {
    let decide = $p0;
    let rest = $p1;
    let n = $p2;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return MkCountIn(n); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = decide(x); switch ($v1.tag) {
  case "Proved": { $p0 = decide; $p1 = more; $p2 = n + 1n; continue; }
  default: { $p0 = decide; $p1 = more; $p2 = n; continue; }
} }
    }
  }
}

function countCross(f, decide, xs, ys) {
  return crossFrom(decide, ys, xs, 0n);
}

function crossFrom($p0, $p1, $p2, $p3) {
  while (true) {
    let decide = $p0;
    let ys = $p1;
    let rest = $p2;
    let n = $p3;
    let $v = rest;
    switch ($v.tag) {
      case "Nil": { return MkCountIn(n); }
      default: { let x = $v.head; let more = $v.tail; let $v1 = countOnto((y) => decide(x, y), ys, 0n); {
  let m = $v1.n;
  $p0 = decide;
  $p1 = ys;
  $p2 = more;
  $p3 = n + m;
  continue;
} }
    }
  }
}

function num(h) {
  const $s = h;
  switch ($s.tag) {
    case "H0": { return Z; }
    case "H1": { return S(Z); }
    case "H2": { return S(S(Z)); }
    case "H3": { return S(S(S(Z))); }
    case "H4": { return S(S(S(S(Z)))); }
    default: return S(S(S(S(S(Z)))));
  }
}

const five = S(S(S(S(S(Z)))));

const Shape = Vec(five);

const bottom = S(five);

const rows = ((($cse0) => Cons(Z, Cons($cse0, Cons(S($cse0), Cons(S(S($cse0)), Cons(S(S(S($cse0))), Cons(five, Cons(bottom, Nil)))))))))(S(Z));

function pinAt(h, row) {
  return natLeq(row, num(h));
}

function keyAt(h, row) {
  return natLeq(natSub(bottom, row), num(h));
}

function drawnBy(at, shape) {
  return fable$nlist$m$map((row) => joinWith("", fable$nlist$m$map((h) => at(h, row) ? "#" : ".", toList(shape))), rows);
}

function drawing(s) {
  const $s = s;
  switch ($s.tag) {
    case "Lock": { return drawnBy(pinAt, $s.pins); }
    default: return drawnBy(keyAt, $s.columns);
  }
}

function written(ss) {
  const $s = ss;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: return appendList(drawing($s.head), others($s.tail));
  }
}

function others($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ss = $p0;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let s = $v.head; let more = $v.tail; let $ap = Cons("", drawing(s)); while (true) {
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
} $p0 = more; continue; }
    }
  }
}

function heightOf(n) {
  return n === 1n ? H0 : n === 2n ? H1 : n === 3n ? H2 : n === 4n ? H3 : n === 5n ? H4 : H5;
}

function marksIn($p0, $p1, $p2) {
  while (true) {
    let column = $p0;
    let block = $p1;
    let n = $p2;
    let $v = block;
    switch ($v.tag) {
      case "Nil": { return n; }
      default: { let l = $v.head; let more = $v.tail; $p0 = column; $p1 = more; $p2 = String$whas$wEq.eq(l.slice(Number(column), Number(column + 1n)), "#") ? n + 1n : n; continue; }
    }
  }
}

function shapeOf(block) {
  return VCons(heightOf(marksIn(0n, block, 0n)), VCons(heightOf(marksIn(1n, block, 0n)), VCons(heightOf(marksIn(2n, block, 0n)), VCons(heightOf(marksIn(3n, block, 0n)), VCons(heightOf(marksIn(4n, block, 0n)), VNil)))));
}

function schematicOf(block) {
  const $s = block;
  switch ($s.tag) {
    case "Nil": { return Lock(shapeOf(Nil)); }
    default: return String$whas$wEq.eq($s.head, "#####") ? Key(shapeOf(block)) : Lock(shapeOf(block));
  }
}

function guess(text) {
  const $s = text;
  switch ($s.tag) {
    case "Nil": { return Nil; }
    default: return guessFrom($s.tail, Cons($s.head, Nil));
  }
}

function guessFrom($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let text = $p0;
    let block = $p1;
    let $v = text;
    switch ($v.tag) {
      case "Nil": { let $b = Cons(schematicOf(block), Nil); if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let l = $v.head; let more = $v.tail; if (BigInt(l.length) === 0n) {
  let $n = Cons(schematicOf(block), undefined);
  if ($t === undefined) {
    $h = $n;
  } else {
    $t.tail = $n;
  }
  $t = $n;
  $p0 = more;
  $p1 = Nil;
  continue;
} else {
  $p0 = more;
  $p1 = Cons(l, block);
  continue;
} }
    }
  }
}

function locksOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ss = $p0;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let s = $v.head; let more = $v.tail; let $v1 = s; switch ($v1.tag) {
  case "Lock": { let pins = $v1.pins; let $n = Cons(pins, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
  default: { $p0 = more; continue; }
} }
    }
  }
}

function keysOf($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let ss = $p0;
    let $v = ss;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let s = $v.head; let more = $v.tail; let $v1 = s; switch ($v1.tag) {
  case "Lock": { $p0 = more; continue; }
  default: { let columns = $v1.columns; let $n = Cons(columns, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.tail = $n;
} $t = $n; $p0 = more; continue; }
} }
    }
  }
}

function column(pin, key) {
  const $s = pin;
  switch ($s.tag) {
    case "H0": { const $s$1 = key; {
  return Passes;
} }
    case "H1": { const $s$1 = key; switch ($s$1.tag) {
  case "H0":
  case "H1":
  case "H2":
  case "H3":
  case "H4": { return Passes; }
  default: return Fails;
} }
    case "H2": { const $s$1 = key; switch ($s$1.tag) {
  case "H0":
  case "H1":
  case "H2":
  case "H3": { return Passes; }
  case "H4":
  default: return Fails;
} }
    case "H3": { const $s$1 = key; switch ($s$1.tag) {
  case "H0":
  case "H1":
  case "H2": { return Passes; }
  case "H3":
  case "H4":
  default: return Fails;
} }
    case "H4": { const $s$1 = key; switch ($s$1.tag) {
  case "H0":
  case "H1": { return Passes; }
  case "H2":
  case "H3":
  case "H4":
  default: return Fails;
} }
    default: { const $s$1 = key; switch ($s$1.tag) {
  case "H0": { return Passes; }
  case "H1":
  case "H2":
  case "H3":
  case "H4":
  default: return Fails;
} }
  }
}

function decide(pins, columns) {
  const $s = pins;
  switch ($s.tag) {
    case "VNil": { return Proved; }
    default: { let p = $s.head; const $s$1 = column(p, columns.head); switch ($s$1.tag) {
  case "Passes": { const s = decide($s.tail, columns.tail); const $s$2 = s; switch ($s$2.tag) {
  case "Proved": { return Proved; }
  default: return Refuted;
} }
  default: return Refuted;
} }
  }
}

function solve(ss) {
  const c = countCross(MkPairing, (lock, key) => decide(lock, key), locksOf(ss), keysOf(ss));
  return MkAnswer(c.n);
}

const lockDrawn = Cons("#####", Cons(".####", Cons(".####", Cons(".####", Cons(".#.#.", Cons(".#...", Cons(".....", Nil)))))));

const keyDrawn = Cons(".....", Cons("#....", Cons("#....", Cons("#...#", Cons("#.#.#", Cons("#.###", Cons("#####", Nil)))))));

function shape(a, b, c, d, e) {
  return VCons(a, VCons(b, VCons(c, VCons(d, VCons(e, VNil)))));
}

const lock1 = shape(H0, H5, H3, H4, H3);

const lock2 = shape(H1, H2, H0, H5, H3);

const key1 = shape(H5, H0, H2, H1, H3);

const key2 = shape(H4, H3, H4, H0, H2);

const key3 = shape(H3, H0, H2, H0, H1);

const exampleDoc = Cons(Lock(lock1), Cons(Lock(lock2), Cons(Key(key1), Cons(Key(key2), Cons(Key(key3), Nil)))));

const heights = Cons(H0, Cons(H1, Cons(H2, Cons(H3, Cons(H4, Cons(H5, Nil))))));

function report(text) {
  const $s = readDoc(written, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a list of schematics of locks and keys, five columns wide and seven rows high, with an empty line between two"; }
    default: { const a = solve($s.value.doc); return showInt(a.n); }
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day25/input";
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
main();
