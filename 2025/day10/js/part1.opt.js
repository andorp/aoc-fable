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

const Corner = (v) => ({ tag: "Corner", v });
const Split = (off, on) => ({ tag: "Split", off, on });

const MkTaken = (cube, rest) => ({ tag: "MkTaken", cube, rest });

const MkRead = (items) => ({ tag: "MkRead", items });

const Machine = "Machine";
const MkMachine = (n, b, goal, buttons, jolts) => ({ tag: "MkMachine", n, b, goal, buttons, jolts });

const Total = (R, ms, t) => "Total";
const TNil = { tag: "TNil" };
const TCons = (here, rest) => ({ tag: "TCons", here, rest });

const MkSolved = (k) => ({ tag: "MkSolved", k });

const MkAnswer = (total) => ({ tag: "MkAnswer", total });

const FoundIt = (solved) => ({ tag: "FoundIt", solved });
const NotFound = (why) => ({ tag: "NotFound", why });

const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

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

function fromNat(k, n) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { return None; }
    default: { let m = $s.pred; const $s$1 = k; switch ($s$1.tag) {
  case "Z": { return Some(FZ); }
  default: return optionMapFS(m, fromNat($s$1.pred, m));
} }
  }
}

function optionMapFS(m, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: return Some(FS($s.value));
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

function vecAll($p0, $p1) {
  while (true) {
    let p = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (p(x)) {
  $p0 = p;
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

function cubeAll($p0, $p1) {
  while (true) {
    let test = $p0;
    let t = $p1;
    let $v = t;
    switch ($v.tag) {
      case "Corner": { return test(VNil, $v.v); }
      default: { let a = $v.off; let b = $v.on; if (cubeAll((s, v) => test(VCons(false, s), v), a)) {
  $p0 = (s, v) => test(VCons(true, s), v);
  $p1 = b;
  continue;
} else {
  return false;
} }
    }
  }
}

function cubeTake(n, d, xs) {
  const $s = n;
  switch ($s.tag) {
    case "Z": { const $s$1 = xs; switch ($s$1.tag) {
  case "Nil": { return MkTaken(Corner(d), Nil); }
  default: return MkTaken(Corner($s$1.head), $s$1.tail);
} }
    default: { let k = $s.pred; return takeOn(k, d, cubeTake(k, d, xs)); }
  }
}

function takeOn(k, d, a) {
  return takeBoth(k, a.cube, cubeTake(k, d, a.rest));
}

function takeBoth(k, off, b) {
  return MkTaken(Split(off, b.cube), b.rest);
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

function toggle(s, button) {
  return fable$nvec$m$zipWith((x, listedHere) => listedHere ? !x : x, s, button);
}

function allOff(n) {
  return fable$nvec$m$replicate(n, false);
}

function run($p0, $p1, $p2) {
  while (true) {
    let buttons = $p0;
    let s = $p1;
    let plan = $p2;
    let $v = plan;
    switch ($v.tag) {
      case "Nil": { return s; }
      default: { let j = $v.head; let rest = $v.tail; $p0 = buttons; $p1 = toggle(s, index(j, buttons)); $p2 = rest; continue; }
    }
  }
}

function lightsEq($p0, $p1) {
  while (true) {
    let s = $p0;
    let t = $p1;
    let $v = s;
    switch ($v.tag) {
      case "VNil": { return true; }
      default: { let x = $v.head; let r = $v.tail; let $v1 = t; {
  let y = $v1.head;
  let q = $v1.tail;
  if (x ? y : !y) {
    $p0 = r;
    $p1 = q;
    continue;
  } else {
    return false;
  }
} }
    }
  }
}

function configures(m, plan) {
  return lightsEq(run(m.buttons, fable$nvec$m$replicate(m.n, false), plan), m.goal);
}

function cornerOk(goal, buttons, t, s, h) {
  const a = (((a) => (((b) => a ? b : true))(((($sw) => {
  switch ($sw.tag) {
    case "Z": { return true; }
    default: return false;
  }
}))(h))))(lightsEq(s, goal));
  const b = vecAll((button) => natLeq(h, S(cubeAt(t, toggle(s, button)))), buttons);
  return a ? b : false;
}

function cornerTest(goal, buttons, t) {
  return (s, h) => cornerOk(goal, buttons, t, s, h);
}

function heightsOk(goal, buttons, t) {
  return cubeAll(cornerTest(goal, buttons, t), t);
}

function part1$m$certify(m, plan, t) {
  return whenTrue(configures(m, plan), (reached) => whenTrue(heightsOk(m.goal, m.buttons, t), (ok) => whenTrue(natLeq(lengthNat(plan), cubeAt(t, fable$nvec$m$replicate(m.n, false))), (le) => Some(MkSolved(lengthNat(plan))), None), None), None);
}

function printed(a) {
  return showInt(natToIntAcc(a.total, 0n));
}

const four = S(S(S(S(Z))));

function ids2(a, b) {
  return Cons(a, Cons(b, Nil));
}

const exampleOne = MkMachine(four, S(S(S(S(S(S(Z)))))), VCons(false, VCons(true, VCons(true, VCons(false, VNil)))), VCons(maskOf(four, Cons(3n, Nil), 0n), VCons(maskOf(four, ids2(1n, 3n), 0n), VCons(maskOf(four, Cons(2n, Nil), 0n), VCons(maskOf(four, ids2(2n, 3n), 0n), VCons(maskOf(four, ids2(0n, 2n), 0n), VCons(maskOf(four, ids2(0n, 1n), 0n), VNil)))))), Cons(3n, Cons(5n, Cons(4n, Cons(7n, Nil)))));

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

const sixButtons = S(S(S(S(S(S(Z))))));

const zeros = ((($cse0) => cube4($cse0, $cse0, $cse0, $cse0, $cse0, $cse0, $cse0, $cse0)))(pairC(h0, h0));

function code(v) {
  return codeFrom(v, 0n);
}

function codeFrom($p0, $p1) {
  while (true) {
    let v = $p0;
    let acc = $p1;
    let $v = v;
    switch ($v.tag) {
      case "VNil": { return acc; }
      default: { let x = $v.head; let r = $v.tail; $p0 = r; $p1 = 2n * acc + (x ? 1n : 0n); continue; }
    }
  }
}

function xorCode(a, b, bits) {
  let x = a;
  let y = b;
  let out = 0n;
  let place = 1n;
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
      if (x % 2n !== y % 2n) {
        out = out + place;
      } else {
}
      x = x / 2n;
      y = y / 2n;
      place = place * 2n;
    }
  }
  return out;
}

function solveMachine(m, which) {
  const bits = natToIntAcc(m.n, 0n);
  const masks = fable$nlist$m$map((button) => codeFrom(button, 0n), toList(m.buttons));
  let size = 1n;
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
      size = size * 2n;
    }
  }
  const dist = arrayFill(size, -1n);
  const queue = arrayFill(size, 0n);
  const goal = codeFrom(m.goal, 0n);
  {
    const $x1 = dist;
    const $x2 = goal;
    const $x3 = 0n;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  {
    const $x1 = queue;
    const $x2 = 0n;
    const $x3 = goal;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
  let head = 0n;
  let tail = 1n;
  while (true) {
    if (!((head < tail))) {
      break;
    } else {
}
    const s = arrayGetOr(queue, head, 0n);
    const d = arrayGetOr(dist, s, 0n);
    head = head + 1n;
    {
      let $forcur = masks;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const mask = $forcur.head;
        $forcur = $forcur.tail;
        {
          const t = xorCode(s, mask, bits);
          if (arrayGetOr(dist, t, 0n) < 0n) {
            {
              const $x1 = dist;
              const $x2 = t;
              const $x3 = d + 1n;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            {
              const $x1 = queue;
              const $x2 = tail;
              const $x3 = t;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            tail = tail + 1n;
          } else {
}
        }
      }
    }
  }
  if (arrayGetOr(dist, 0n, -1n) < 0n) {
    return NotFound("machine " + showInt(which) + ": no presses configure its lights");
  } else {
}
  let at = 0n;
  let back = Nil;
  let stuck = false;
  while (true) {
    if (!((arrayGetOr(dist, at, 0n) > 0n && !stuck))) {
      break;
    } else {
}
    const d = arrayGetOr(dist, at, 0n);
    let j = 0n;
    let next = -1n;
    {
      let $forcur = masks;
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const mask = $forcur.head;
        $forcur = $forcur.tail;
        {
          const t = xorCode(at, mask, bits);
          if (next < 0n && arrayGetOr(dist, t, 0n) === d - 1n) {
            next = t;
            back = Cons(j, back);
          } else {
}
          if (next < 0n) {
            j = j + 1n;
          } else {
}
        }
      }
    }
    if (next < 0n) {
      stuck = true;
    } else {
      at = next;
    }
  }
  let hs = Nil;
  {
    let i = size - 1n;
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
      const d = arrayGetOr(dist, i, 0n);
      hs = Cons(intToNat(d < 0n ? 0n : d), hs);
    }
  }
  const $s = allSome(fable$nlist$m$map((j) => fromNat(intToNat(j), m.b), back));
  switch ($s.tag) {
    case "None": { return NotFound("machine " + showInt(which) + ": the search named a button the machine doesn't have"); }
    default: { const $s$1 = part1$m$certify(m, $s.value, cubeTake(m.n, Z, hs).cube); switch ($s$1.tag) {
  case "None": { return NotFound("machine " + showInt(which) + ": the certificate refused the presses or the heights"); }
  default: return FoundIt($s$1.value);
} }
  }
}

function addOne(one, a) {
  const $s = one;
  switch ($s.tag) {
    case "NotFound": { return Refused($s.why); }
    default: return part1$m$Certified(MkAnswer(natAdd($s.solved.k, a.total)));
  }
}

function solveBack($p0, $p1, $p2) {
  while (true) {
    let back = $p0;
    let a = $p1;
    let which = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return part1$m$Certified(a); }
      default: { let m = $v.head; let rest = $v.tail; let $v1 = addOne(solveMachine(m, which), a); switch ($v1.tag) {
  case "Refused": { return Refused($v1.why); }
  default: { let b = $v1.answer; $p0 = rest; $p1 = b; $p2 = which - 1n; continue; }
} }
    }
  }
}

function report(ms) {
  const $s = solveBack(reverseOnto(ms, Nil), MkAnswer(Z), lengthAcc(ms, 0n));
  switch ($s.tag) {
    case "Refused": { return "refused: " + $s.why; }
    default: return printed($s.answer);
  }
}

function main() {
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
    default: { let r = $sw.value; return report(r.items); }
  }
}))(readBack(render, guess, textLines(txt))));
}
main();
