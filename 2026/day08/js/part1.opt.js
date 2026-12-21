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
const $v$IO$0 = { tag: "IO" };
const None = { tag: "None" };
const Some = (value) => ({ tag: "Some", value });

const Z = { tag: "Z" };
const S = (pred) => ({ tag: "S", pred });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Spot = (seed, p) => "Spot";
const MkSpot = (c) => ({ tag: "MkSpot", c });

const Empty = { tag: "Empty" };
const More = (spot, rest) => ({ tag: "More", spot, rest });

const MkHop = (j, k) => ({ tag: "MkHop", j, k });

const Params = "Params";
const MkParams = (seed, start, len) => ({ tag: "MkParams", seed, start, len });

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

function stringCodeAt(s, i) {
  return i >= 0n && Number(i) < s.length ? Some(BigInt(s.charCodeAt(Number(i)))) : None;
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

function minN($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let p = $v.pred; let $v1 = b; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let q = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; continue; }
} }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$isqrt(n) {
  return n < 2n ? n : newton(n, n, ((n + 1n)) / 2n);
}

function newton($p0, $p1, $p2) {
  while (true) {
    let n = $p0;
    let x = $p1;
    let y = $p2;
    if (y >= x) {
      return x;
    } else {
      $p0 = n;
      $p1 = y;
      $p2 = ((y + (y === 0n ? 0n : n / y))) / 2n;
      continue;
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

function extend(s, m) {
  return appendList(s, reverseOnto($n$d$n$d$d$n$d$n$d$dlib$dlist$m$takeNat(S(m), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$dropNat(m, s)), Nil));
}

function grow(seed, n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return seed; }
    default: { let m = $s.pred; return extend(grow(seed, m), m); }
  }
}

function Pinned(seed, p, c) {
  return "(n : Nat) -> Settles<?A<A, seed, p, c, n>>(:.:..:.:..lib.list.nth<?A<A, seed, p, c, n>>(grow<?A<A, seed, p, c, n>>(seed, n), p), c)";
}

function stepLen(l, m) {
  return addCut(l, m, S(m));
}

function addCut($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let l = $p0;
    let m = $p1;
    let c = $p2;
    let $v = m;
    switch ($v.tag) {
      case "Z": { let $b = addMin(l, c); if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
      default: { let q = $v.pred; let $v1 = l; switch ($v1.tag) {
  case "Z": { let $b = Z; if ($t === undefined) {
  return $b;
} else {
  $t.pred = $b;
  return $h;
} }
  default: { let p = $v1.pred; let $n = S(undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.pred = $n;
} $t = $n; $p0 = p; $p1 = q; $p2 = c; continue; }
} }
    }
  }
}

function addMin(l, c) {
  const $s = l;
  switch ($s.tag) {
    case "Z": { return Z; }
    default: { let p = $s.pred; const $s$1 = c; switch ($s$1.tag) {
  case "Z": { return S(p); }
  default: return S(S(addMin(p, $s$1.pred)));
} }
  }
}

function lenAfter(l0, m) {
  const $s = m;
  switch ($s.tag) {
    case "Z": { return l0; }
    default: { let q = $s.pred; return stepLen(lenAfter(l0, q), q); }
  }
}

function fitsAt(p, m, k, l) {
  const $cse0 = S(m);
  const a = $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(p, natAdd(l, k));
  const b = $n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(minN($cse0, natSub(l, m)), $cse0);
  return a ? b : false;
}

function fits(l0, p, j, k) {
  return fitsAt(p, natAdd(j, k), k, lenAfter(l0, natAdd(j, k)));
}

function follow($p0, $p1, $p2) {
  while (true) {
    let seed = $p0;
    let p = $p1;
    let hops = $p2;
    let $v = hops;
    switch ($v.tag) {
      case "Nil": { return $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(seed, p); }
      default: { let h = $v.head; let rest = $v.tail; let $v1 = h; {
  let j = $v1.j;
  let k = $v1.k;
  if (fits(lengthNat(seed), p, j, k)) {
    $p0 = seed;
    $p1 = natAdd(natAdd(j, k), j);
    $p2 = rest;
    continue;
  } else {
    return None;
  }
} }
    }
  }
}

function spotAt(seed, p, hops) {
  return settle(seed, p, hops, follow(seed, p, hops));
}

function settle(seed, p, hops, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(MkSpot($s.value));
  }
}

function spell($p0, $p1, $p2, $p3, $p4, $p5) {
  while (true) {
    let seed = $p0;
    let s0 = $p1;
    let r = $p2;
    let e = $p3;
    let acc = $p4;
    let chains = $p5;
    let $v = r;
    switch ($v.tag) {
      case "Z": { return Some(acc); }
      default: { let q = $v.pred; let $v1 = chains; switch ($v1.tag) {
  case "Nil": { return None; }
  default: { let hs = $v1.head; let more = $v1.tail; let $v2 = spotAt(seed, natAdd(q, s0), hs); switch ($v2.tag) {
  case "None": { return None; }
  default: { let sp = $v2.value; $p0 = seed; $p1 = s0; $p2 = q; $p3 = e; $p4 = More(sp, acc); $p5 = more; continue; }
} }
} }
    }
  }
}

function wordText($p0, $p1) {
  while (true) {
    let w = $p0;
    let acc = $p1;
    let $v = w;
    switch ($v.tag) {
      case "Empty": { return acc; }
      default: { let sp = $v.spot; let rest = $v.rest; $p0 = rest; $p1 = acc + sp.c; continue; }
    }
  }
}

function answerText(w) {
  const $s = w;
  switch ($s.tag) {
    case "None": { return "refused: a position of the password has no certified letter"; }
    default: return wordText($s.value, "");
  }
}

function answerFor(ps, chains) {
  return answerIn(ps.seed, intToNat(ps.start - 1n), intToNat(ps.len), chains);
}

function answerIn(seed, s0, n, chains) {
  return answerText(spell(seed, s0, n, natAdd(n, s0), Empty, chains));
}

const exampleSeed = Cons("a", Cons("b", Cons("c", Cons("d", Cons("e", Nil)))));

function hop(j, k) {
  return MkHop(intToNat(j), intToNat(k));
}

const exampleChains = Cons(Cons(hop(4n, 6n), Cons(hop(0n, 3n), Nil)), Cons(Cons(hop(5n, 5n), Cons(hop(4n, 0n), Cons(hop(2n, 0n), Nil))), Cons(Cons(hop(6n, 4n), Cons(hop(3n, 1n), Cons(hop(0n, 1n), Nil))), Cons(Cons(hop(7n, 3n), Cons(hop(2n, 2n), Cons(hop(1n, 0n), Nil))), Cons(Cons(hop(8n, 2n), Cons(hop(1n, 3n), Cons(hop(0n, 0n), Nil))), Cons(Cons(hop(9n, 1n), Cons(hop(0n, 4n), Nil)), Cons(Cons(hop(10n, 0n), Cons(hop(5n, 0n), Cons(hop(0n, 2n), Nil))), Cons(Cons(hop(0n, 9n), Cons(hop(1n, 1n), Nil)), Nil))))))));

function letters($p0) {
  while (true) {
    let cs = $p0;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let c = $v.head; let rest = $v.tail; if (((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let k = $sw.value; return k >= 97n && k <= 122n || k >= 65n && k <= 90n; }
  }
}))(stringCodeAt(c, 0n))) {
  $p0 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function field(line, label) {
  const $s = stringSplit(trimEnd(trimStart(line)), ": ");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let l = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let v = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Cons": { return None; }
  default: return String$whas$wEq.eq(l, label) ? Some(trimEnd(trimStart(v))) : None;
} }
} }
  }
}

function paramsOf(lines) {
  const $s = nonBlank(lines, Nil);
  switch ($s.tag) {
    case "Nil": { return None; }
    default: { let a = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return None; }
  default: { let b = $s$1.head; const $s$2 = $s$1.tail; switch ($s$2.tag) {
  case "Nil": { return None; }
  default: { let c = $s$2.head; const $s$3 = $s$2.tail; switch ($s$3.tag) {
  case "Cons": { return None; }
  default: return paramsFrom(field(a, "Seed"), field(b, "Password start"), field(c, "Password length"));
} }
} }
} }
  }
}

function paramsFrom(seed, start, len) {
  const $s = seed;
  switch ($s.tag) {
    case "None": { return None; }
    default: { let s = $s.value; const $s$1 = start; switch ($s$1.tag) {
  case "None": { return None; }
  default: { const $s$2 = len; switch ($s$2.tag) {
  case "None": { return None; }
  default: { const $s$3 = $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned($s$1.value); switch ($s$3.tag) {
  case "None": { return None; }
  default: { let a = $s$3.value; const $s$4 = $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned($s$2.value); switch ($s$4.tag) {
  case "None": { return None; }
  default: return a >= 1n && !((BigInt(s.length) === 0n)) && letters(stringSplit(s, "")) ? Some(MkParams(stringSplit(s, ""), a, $s$4.value)) : None;
} }
} }
} }
} }
  }
}

function nonBlank($p0, $p1) {
  while (true) {
    let lines = $p0;
    let acc = $p1;
    let $v = lines;
    switch ($v.tag) {
      case "Nil": { return reverseOnto(acc, Nil); }
      default: { let s = $v.head; let rest = $v.tail; if (BigInt(trimEnd(trimStart(s)).length) === 0n) {
  $p0 = rest;
  $p1 = acc;
  continue;
} else {
  $p0 = rest;
  $p1 = Cons(s, acc);
  continue;
} }
    }
  }
}

function chainOf(l0, p, acc) {
  if (p < l0) {
    return reverseOnto(acc, Nil);
  } else {
}
  const m = (($n$d$n$d$d$n$d$n$d$dlib$dint$m$isqrt(8n * (p - l0) + 1n) - 1n)) / 2n;
  const k = p - l0 - m * (m + 1n) / 2n;
  const next = m + (m - k);
  if (next >= p) {
    const xs = Cons(hop(m - k, k), acc);
    return reverseOnto(xs, Nil);
  } else {
}
  return chainOf(l0, next, Cons(hop(m - k, k), acc));
}

function chainsOf($p0, $p1, $p2, $p3) {
  while (true) {
    let l0 = $p0;
    let s0 = $p1;
    let e = $p2;
    let acc = $p3;
    if (s0 >= e) {
      return acc;
    } else {
      $p0 = l0;
      $p1 = s0 + 1n;
      $p2 = e;
      $p3 = Cons(chainOf(l0, s0, Nil), acc);
      continue;
    }
  }
}

function solve(txt) {
  const $s = paramsOf(stringSplit(txt, "\n"));
  switch ($s.tag) {
    case "None": { return "refused: the input is not a seed, a start and a length"; }
    default: { let ps = $s.value; return answerFor(ps, chainsOf(lengthAcc(ps.seed, 0n), ps.start - 1n, ps.start - 1n + ps.len, Nil)); }
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day08/input";
  }
}))(args());
  const txt = ((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(readText(path));
  {
    const $v = solve(txt);
    console.log(typeof $v === "bigint" ? $v.toString() : $v);
  }
}
main();
