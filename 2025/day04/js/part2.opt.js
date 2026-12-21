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

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const MkPos = (r, c) => ({ tag: "MkPos", r, c });

const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkRead = (items) => ({ tag: "MkRead", items });

const Floor = { tag: "Floor" };
const Roll = { tag: "Roll" };

const MkDiagram = (read) => ({ tag: "MkDiagram", read });

const part2$m$MkAnswer = (d, n) => ({ tag: "part2.MkAnswer", d, n });

const Stays = { tag: "Stays" };
const Goes = (round) => ({ tag: "Goes", round });

const MkHint = (fates, end) => ({ tag: "MkHint", fates, end });

const MkPlanned = (g) => ({ tag: "MkPlanned", g });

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

function all($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let h = $v.head; let t = $v.tail; if (p(h)) {
  $p0 = p;
  $p1 = t;
  continue;
} else {
  return false;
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

function tally(f, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return Z; }
    default: return succIf(f($s.head), tally(f, $s.tail));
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

function ring(a, b, c, d, e, f, g, h) {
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
  case "Nil": { $p0 = t; $p1 = None; $p2 = Some(x); $p3 = None; $p4 = Nil; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = None; $p2 = Some(x); $p3 = Some(v); $p4 = Nil; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
} }
  default: { let u = $v1.head; let ut = $v1.tail; let $v2 = ds; switch ($v2.tag) {
  case "Nil": { $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = None; $p4 = ut; $p5 = rest; $p6 = Nil; $p7 = addIf(t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None)), acc); continue; }
  default: { let v = $v2.head; let dt = $v2.tail; $p0 = t; $p1 = Some(u); $p2 = Some(x); $p3 = Some(v); $p4 = ut; $p5 = rest; $p6 = dt; $p7 = addIf(t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z))), acc); continue; }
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
  case "Nil": { if (t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, ring(a, None, None, b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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
  case "Nil": { if (t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, None, None))) {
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
  default: { let v = $v2.head; let dt = $v2.tail; if (t(x, ring(a, Some(u), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(ut, Z), b, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(rest, Z), d, Some(v), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(dt, Z)))) {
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

function mark(x) {
  const $s = x;
  switch ($s.tag) {
    case "Floor": { return "."; }
    default: return "@";
  }
}

function render(row) {
  return joinWith("", map(mark, row));
}

function spotOf(s) {
  return String$whas$wEq.eq(s, "@") ? Roll : Floor;
}

function guess(line) {
  return map(spotOf, stringSplit(line, ""));
}

function level(rows) {
  const $s = rows;
  switch ($s.tag) {
    case "Nil": { return false; }
    default: return all((row) => $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(lengthNat(row), lengthNat($s.head)), $s.tail);
  }
}

function isRoll(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Floor": { return false; }
  default: return true;
} }
  }
}

const four = intToNat(4n);

function diagramOf(text, read) {
  return whenTrue(level(read.items), (grid) => Some(MkDiagram(read)), None);
}

const exampleLines = Cons("..@@.@@@@.", Cons("@@@.@.@.@@", Cons("@@@@@.@.@@", Cons("@.@@@@..@.", Cons("@@.@@@@.@@", Cons(".@@@@@@@.@", Cons(".@.@.@.@@@", Cons("@.@@@.@@@@", Cons(".@@@@@@@@.", Cons("@.@.@@@.@.", Nil))))))))));

const r0 = Cons(Floor, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Nil))))))))));

const r1 = Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Nil))))))))));

const r2 = Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Nil))))))))));

const r3 = Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Floor, Cons(Roll, Cons(Floor, Nil))))))))));

const r4 = Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Nil))))))))));

const r5 = Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Nil))))))))));

const r6 = Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Nil))))))))));

const r7 = Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Nil))))))))));

const r8 = Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Nil))))))))));

const r9 = Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Roll, Cons(Roll, Cons(Floor, Cons(Roll, Cons(Floor, Nil))))))))));

const exampleRows = Cons(r0, Cons(r1, Cons(r2, Cons(r3, Cons(r4, Cons(r5, Cons(r6, Cons(r7, Cons(r8, Cons(r9, Nil))))))))));

const nineLines = Cons("@@@", Cons("@@@", Cons("@@@", Nil)));

const threeRolls = Cons(Roll, Cons(Roll, Cons(Roll, Nil)));

const nineRolls = MkDiagram(MkRead(Cons(threeRolls, Cons(threeRolls, Cons(threeRolls, Nil)))));

function fateOf(l) {
  const $s = l;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value; switch ($s$1.tag) {
  case "Stays": { return None; }
  default: return Some($s$1.round);
} }
  }
}

function roundOf(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return fateOf($s.value.label);
  }
}

function stays(o) {
  return isRoll(itemOf(o)) ? (((o) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return true; }
    default: return false;
  }
}))(o)))(roundOf(o)) : false;
}

function notBefore(r, b) {
  const $s = r;
  switch ($s.tag) {
    case "None": { return true; }
    default: return binLeBy($s.value, b, true) ? false : true;
  }
}

function waits(b) {
  return (o) => isRoll(itemOf(o)) ? notBefore(roundOf(o), b) : false;
}

function part2$m$fits(end, s, r, ns) {
  const $s = s;
  switch ($s.tag) {
    case "Floor": { const $s$1 = r; switch ($s$1.tag) {
  case "None": { return true; }
  default: return false;
} }
    default: { const $s$1 = r; switch ($s$1.tag) {
  case "None": { return natLeq(four, tally(stays, ns)); }
  default: { let b = $s$1.value; const a = binLeBy(b, end, true); const b$1 = natLeq(S(tally(waits(b), ns)), four); return a ? b$1 : false; }
} }
  }
}

function inTime(end) {
  return (x, ns) => part2$m$fits(end, x.item, fateOf(x.label), ns);
}

function goes(x, ns) {
  const o = fateOf(x.label);
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return true;
  }
}

function schedule(rows) {
  const w = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return 2n; }
    default: { let first = $sw.head; return lengthAcc(first, 0n) + 2n; }
  }
}))(rows);
  const size = w * (lengthAcc(rows, 0n) + 2n);
  const paper = arrayFill(size, false);
  let $sh4_at = w + 1n;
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
        let c = $sh4_at;
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const x = $forcur.head;
            $forcur = $forcur.tail;
            {
              (((x) => ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(paper, c, x)))(isRoll(Some(x)));
              c = c + 1n;
            }
          }
        }
        $sh4_at = $sh4_at + w;
      }
    }
  }
  const near = arrayFill(size, -1n);
  const fates = arrayFill(size, Stays);
  const steps = Cons(0n - w - 1n, Cons(0n - w, Cons(1n - w, Cons(-1n, Cons(1n, Cons(w - 1n, Cons(w, Cons(w + 1n, Nil))))))));
  let round = BZ;
  let wave = Nil;
  {
    let p = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        p = p + 1n;
      } else {
}
      $forfirst = false;
      if (!((p < size))) {
        break;
      } else {
}
      if (arrayGetOr(paper, p, false)) {
        let n = 0n;
        {
          let $forcur = steps;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            const s = $forcur.head;
            $forcur = $forcur.tail;
            {
              if (arrayGetOr(paper, p + s, false)) {
                n = n + 1n;
              } else {
}
            }
          }
        }
        if (n < 4n) {
          {
            const $x1 = fates;
            const $x2 = p;
            const $x3 = Goes(round);
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
          wave = Cons(p, wave);
        } else {
          {
            const $x1 = near;
            const $x2 = p;
            const $x3 = n;
            if ($x2 >= 0n && Number($x2) < $x1.length) {
              $x1[Number($x2)] = $x3;
            } else {
}
          }
        }
      } else {
}
    }
  }
  while (true) {
    if (!!((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(wave)) {
      break;
    } else {
}
    round = inc(round);
    let $sh10_next = Nil;
    {
      let $forcur = wave;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const p = $forcur.head;
        $forcur = $forcur.tail;
        {
          {
            let $forcur = steps;
            while (true) {
              if ($forcur.tag === "Nil") {
                break;
              } else {
}
              const s = $forcur.head;
              $forcur = $forcur.tail;
              {
                const n = arrayGetOr(near, p + s, -1n);
                if (n > 4n) {
                  {
                    const $x1 = near;
                    const $x2 = p + s;
                    const $x3 = n - 1n;
                    if ($x2 >= 0n && Number($x2) < $x1.length) {
                      $x1[Number($x2)] = $x3;
                    } else {
}
                  }
                } else {
}
                if (n === 4n) {
                  {
                    const $x1 = near;
                    const $x2 = p + s;
                    const $x3 = -1n;
                    if ($x2 >= 0n && Number($x2) < $x1.length) {
                      $x1[Number($x2)] = $x3;
                    } else {
}
                  }
                  {
                    const $x1 = fates;
                    const $x2 = p + s;
                    const $x3 = Goes(round);
                    if ($x2 >= 0n && Number($x2) < $x1.length) {
                      $x1[Number($x2)] = $x3;
                    } else {
}
                  }
                  $sh10_next = Cons(p + s, $sh10_next);
                } else {
}
              }
            }
          }
        }
      }
    }
    wave = $sh10_next;
  }
  let out = Nil;
  $sh4_at = w + 1n;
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
        let line = Nil;
        let c = $sh4_at;
        {
          let $forcur = row;
          while (true) {
            if ($forcur.tag === "Nil") {
              break;
            } else {
}
            $forcur = $forcur.tail;
            {
              line = Cons(arrayGetOr(fates, c, Stays), line);
              c = c + 1n;
            }
          }
        }
        out = Cons(reverseOnto(line, Nil), out);
        $sh4_at = $sh4_at + w;
      }
    }
  }
  return MkHint(reverseOnto(out, Nil), round);
}

function part2$m$answerOf(d, end, plan) {
  return whenTrue(gridAll(inTime(end), Nil, plan.g), (ok) => Some(part2$m$MkAnswer(d, countPasses(goes, plan.g))), None);
}

function part2$m$report(text) {
  {
    const $s = readBack(render, guess, text);
    if ($s.tag === "None") {
      return "refused: not a diagram of . and @";
    } else {
      {
        return part2$m$reportGrid(text, diagramOf(text, $s.value));
      }
    }
  }
}

function part2$m$reportGrid(text, d) {
  {
    const $s = d;
    if ($s.tag === "None") {
      return "refused: not a grid (no rows, or rows of different lengths)";
    } else {
      {
        const diagram = $s.value;
        return reportHint(diagram, schedule(diagram.read.items));
      }
    }
  }
}

function reportHint(d, hint) {
  return reportAnswer(part2$m$answerOf(d, hint.end, MkPlanned(labelGrid(d.read.items, hint.fates))));
}

function reportAnswer(a) {
  const $s = a;
  switch ($s.tag) {
    case "None": { return "refused: the schedule doesn't pass its test"; }
    default: return showInt($s.value.n);
  }
}

function at(r, c) {
  return MkPos(intToNat(r), intToNat(c));
}

const firstGone = Cons(at(0n, 2n), Cons(at(0n, 3n), Cons(at(0n, 5n), Cons(at(0n, 6n), Cons(at(0n, 8n), Cons(at(1n, 0n), Cons(at(2n, 6n), Cons(at(4n, 0n), Cons(at(4n, 9n), Cons(at(7n, 0n), Cons(at(9n, 0n), Cons(at(9n, 2n), Cons(at(9n, 8n), Nil)))))))))))));

const t0 = Goes(BZ);

const t1 = Goes(B1(BZ));

const t2 = Goes(B0(B1(BZ)));

const t3 = Goes(B1(B1(BZ)));

const t4 = Goes(B0(B0(B1(BZ))));

const t5 = Goes(B1(B0(B1(BZ))));

const t6 = Goes(B0(B1(B1(BZ))));

const t7 = Goes(B1(B1(B1(BZ))));

const t8 = Goes(B0(B0(B0(B1(BZ)))));

const o = Stays;

const f0 = Cons(o, Cons(o, Cons(t0, Cons(t0, Cons(o, Cons(t0, Cons(t0, Cons(t1, Cons(t0, Cons(o, Nil))))))))));

const f1 = Cons(t0, Cons(t2, Cons(t3, Cons(o, Cons(t1, Cons(o, Cons(t1, Cons(o, Cons(t2, Cons(t1, Nil))))))))));

const f2 = Cons(t1, Cons(t3, Cons(t4, Cons(t6, Cons(t7, Cons(o, Cons(t0, Cons(o, Cons(t2, Cons(t2, Nil))))))))));

const f3 = Cons(t1, Cons(o, Cons(t5, Cons(t8, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t1, Cons(o, Nil))))))))));

const f4 = Cons(t0, Cons(t2, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t1, Cons(t0, Nil))))))))));

const f5 = Cons(o, Cons(t1, Cons(t3, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t1, Nil))))))))));

const f6 = Cons(o, Cons(t1, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t2, Nil))))))))));

const f7 = Cons(t0, Cons(o, Cons(t3, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t3, Nil))))))))));

const f8 = Cons(o, Cons(t1, Cons(t2, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t4, Cons(o, Nil))))))))));

const f9 = Cons(t0, Cons(o, Cons(t0, Cons(o, Cons(o, Cons(o, Cons(o, Cons(o, Cons(t0, Cons(o, Nil))))))))));

const exampleFates = Cons(f0, Cons(f1, Cons(f2, Cons(f3, Cons(f4, Cons(f5, Cons(f6, Cons(f7, Cons(f8, Cons(f9, Nil))))))))));

const examplePlan = MkPlanned(labelGrid(exampleRows, exampleFates));

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day04/input";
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
part2$m$main();
