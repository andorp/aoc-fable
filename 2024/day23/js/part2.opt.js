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

const MkRead = (items) => ({ tag: "MkRead", items });

const La = { tag: "La" };
const Lb = { tag: "Lb" };
const Lc = { tag: "Lc" };
const Ld = { tag: "Ld" };
const Le = { tag: "Le" };
const Lf = { tag: "Lf" };
const Lg = { tag: "Lg" };
const Lh = { tag: "Lh" };
const Li = { tag: "Li" };
const Lj = { tag: "Lj" };
const Lk = { tag: "Lk" };
const Ll = { tag: "Ll" };
const Lm = { tag: "Lm" };
const Ln = { tag: "Ln" };
const Lo = { tag: "Lo" };
const Lp = { tag: "Lp" };
const Lq = { tag: "Lq" };
const Lr = { tag: "Lr" };
const Ls = { tag: "Ls" };
const Lt = { tag: "Lt" };
const Lu = { tag: "Lu" };
const Lv = { tag: "Lv" };
const Lw = { tag: "Lw" };
const Lx = { tag: "Lx" };
const Ly = { tag: "Ly" };
const Lz = { tag: "Lz" };

const MkByLetter = (atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ) => ({ tag: "MkByLetter", atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ });

const MkBest = (ys, size, other) => ({ tag: "MkBest", ys, size, other });

const OneLargest = (ys) => ({ tag: "OneLargest", ys });
const TwoLargest = (ys, us) => ({ tag: "TwoLargest", ys, us });

const MkComputer = (first, second) => ({ tag: "MkComputer", first, second });

const MkLink = (x, y) => ({ tag: "MkLink", x, y });

const ThisOne = (cs) => ({ tag: "ThisOne", cs });
const Several = (cs, ds) => ({ tag: "Several", cs, ds });

const String$whas$wEq = { eq: ($x0, $x1) => $x0 === $x1 };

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

function stringCodeAt(s, i) {
  return i >= 0n && Number(i) < s.length ? Some(BigInt(s.charCodeAt(Number(i)))) : None;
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

function Letter$whas$wEq$m$eq($a, $b) {
  const $s = $a;
  switch ($s.tag) {
    case "La": { const $s$1 = $b; switch ($s$1.tag) {
  case "La": { return true; }
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lb": { const $s$1 = $b; switch ($s$1.tag) {
  case "La": { return false; }
  case "Lb": { return true; }
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lc": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb": { return false; }
  case "Lc": { return true; }
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ld": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc": { return false; }
  case "Ld": { return true; }
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Le": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld": { return false; }
  case "Le": { return true; }
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lf": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le": { return false; }
  case "Lf": { return true; }
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lg": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf": { return false; }
  case "Lg": { return true; }
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lh": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg": { return false; }
  case "Lh": { return true; }
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Li": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh": { return false; }
  case "Li": { return true; }
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lj": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li": { return false; }
  case "Lj": { return true; }
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lk": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj": { return false; }
  case "Lk": { return true; }
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ll": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk": { return false; }
  case "Ll": { return true; }
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lm": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll": { return false; }
  case "Lm": { return true; }
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ln": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm": { return false; }
  case "Ln": { return true; }
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lo": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln": { return false; }
  case "Lo": { return true; }
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lp": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo": { return false; }
  case "Lp": { return true; }
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lq": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp": { return false; }
  case "Lq": { return true; }
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lr": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq": { return false; }
  case "Lr": { return true; }
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Ls": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr": { return false; }
  case "Ls": { return true; }
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lt": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls": { return false; }
  case "Lt": { return true; }
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lu": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt": { return false; }
  case "Lu": { return true; }
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lv": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu": { return false; }
  case "Lv": { return true; }
  case "Lw":
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lw": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv": { return false; }
  case "Lw": { return true; }
  case "Lx":
  case "Ly":
  default: return false;
} }
    case "Lx": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw": { return false; }
  case "Lx": { return true; }
  case "Ly":
  default: return false;
} }
    case "Ly": { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx": { return false; }
  case "Ly": { return true; }
  default: return false;
} }
    default: { const $s$1 = $b; switch ($s$1.tag) {
  case "La":
  case "Lb":
  case "Lc":
  case "Ld":
  case "Le":
  case "Lf":
  case "Lg":
  case "Lh":
  case "Li":
  case "Lj":
  case "Lk":
  case "Ll":
  case "Lm":
  case "Ln":
  case "Lo":
  case "Lp":
  case "Lq":
  case "Lr":
  case "Ls":
  case "Lt":
  case "Lu":
  case "Lv":
  case "Lw":
  case "Lx":
  case "Ly": { return false; }
  default: return true;
} }
  }
}

function letterText(l) {
  const $s = l;
  switch ($s.tag) {
    case "La": { return "a"; }
    case "Lb": { return "b"; }
    case "Lc": { return "c"; }
    case "Ld": { return "d"; }
    case "Le": { return "e"; }
    case "Lf": { return "f"; }
    case "Lg": { return "g"; }
    case "Lh": { return "h"; }
    case "Li": { return "i"; }
    case "Lj": { return "j"; }
    case "Lk": { return "k"; }
    case "Ll": { return "l"; }
    case "Lm": { return "m"; }
    case "Ln": { return "n"; }
    case "Lo": { return "o"; }
    case "Lp": { return "p"; }
    case "Lq": { return "q"; }
    case "Lr": { return "r"; }
    case "Ls": { return "s"; }
    case "Lt": { return "t"; }
    case "Lu": { return "u"; }
    case "Lv": { return "v"; }
    case "Lw": { return "w"; }
    case "Lx": { return "x"; }
    case "Ly": { return "y"; }
    default: return "z";
  }
}

const alphabet = Cons(La, Cons(Lb, Cons(Lc, Cons(Ld, Cons(Le, Cons(Lf, Cons(Lg, Cons(Lh, Cons(Li, Cons(Lj, Cons(Lk, Cons(Ll, Cons(Lm, Cons(Ln, Cons(Lo, Cons(Lp, Cons(Lq, Cons(Lr, Cons(Ls, Cons(Lt, Cons(Lu, Cons(Lv, Cons(Lw, Cons(Lx, Cons(Ly, Cons(Lz, Nil))))))))))))))))))))))))));

function letterOf(c) {
  const $s = stringCodeAt(c, 0n);
  switch ($s.tag) {
    case "None": { return La; }
    default: return letterIn(alphabet, $s.value - 97n);
  }
}

function letterIn($p0, $p1) {
  while (true) {
    let ls = $p0;
    let k = $p1;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return La; }
      default: { let l = $v.head; let rest = $v.tail; if (k === 0n) {
  return l;
} else {
  if (k < 0n) {
    return La;
  } else {
    $p0 = rest;
    $p1 = k - 1n;
    continue;
  }
} }
    }
  }
}

function letterAt(t, l) {
  const $s = l;
  switch ($s.tag) {
    case "La": { return t.atA; }
    case "Lb": { return t.atB; }
    case "Lc": { return t.atC; }
    case "Ld": { return t.atD; }
    case "Le": { return t.atE; }
    case "Lf": { return t.atF; }
    case "Lg": { return t.atG; }
    case "Lh": { return t.atH; }
    case "Li": { return t.atI; }
    case "Lj": { return t.atJ; }
    case "Lk": { return t.atK; }
    case "Ll": { return t.atL; }
    case "Lm": { return t.atM; }
    case "Ln": { return t.atN; }
    case "Lo": { return t.atO; }
    case "Lp": { return t.atP; }
    case "Lq": { return t.atQ; }
    case "Lr": { return t.atR; }
    case "Ls": { return t.atS; }
    case "Lt": { return t.atT; }
    case "Lu": { return t.atU; }
    case "Lv": { return t.atV; }
    case "Lw": { return t.atW; }
    case "Lx": { return t.atX; }
    case "Ly": { return t.atY; }
    default: return t.atZ;
  }
}

function letterTab(f) {
  return MkByLetter(f(La), f(Lb), f(Lc), f(Ld), f(Le), f(Lf), f(Lg), f(Lh), f(Li), f(Lj), f(Lk), f(Ll), f(Lm), f(Ln), f(Lo), f(Lp), f(Lq), f(Lr), f(Ls), f(Lt), f(Lu), f(Lv), f(Lw), f(Lx), f(Ly), f(Lz));
}

function letterPut(t, l, v) {
  const atA = t.atA;
  const atB = t.atB;
  const atC = t.atC;
  const atD = t.atD;
  const atE = t.atE;
  const atF = t.atF;
  const atG = t.atG;
  const atH = t.atH;
  const atI = t.atI;
  const atJ = t.atJ;
  const atK = t.atK;
  const atL = t.atL;
  const atM = t.atM;
  const atN = t.atN;
  const atO = t.atO;
  const atP = t.atP;
  const atQ = t.atQ;
  const atR = t.atR;
  const atS = t.atS;
  const atT = t.atT;
  const atU = t.atU;
  const atV = t.atV;
  const atW = t.atW;
  const atX = t.atX;
  const atY = t.atY;
  const atZ = t.atZ;
  const $s = l;
  switch ($s.tag) {
    case "La": { return MkByLetter(v, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lb": { return MkByLetter(atA, v, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lc": { return MkByLetter(atA, atB, v, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Ld": { return MkByLetter(atA, atB, atC, v, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Le": { return MkByLetter(atA, atB, atC, atD, v, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lf": { return MkByLetter(atA, atB, atC, atD, atE, v, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lg": { return MkByLetter(atA, atB, atC, atD, atE, atF, v, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lh": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, v, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Li": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, v, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lj": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, v, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lk": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, v, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Ll": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, v, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lm": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, v, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Ln": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, v, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lo": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, v, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lp": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, v, atQ, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lq": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, v, atR, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lr": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, v, atS, atT, atU, atV, atW, atX, atY, atZ); }
    case "Ls": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, v, atT, atU, atV, atW, atX, atY, atZ); }
    case "Lt": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, v, atU, atV, atW, atX, atY, atZ); }
    case "Lu": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, v, atV, atW, atX, atY, atZ); }
    case "Lv": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, v, atW, atX, atY, atZ); }
    case "Lw": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, v, atX, atY, atZ); }
    case "Lx": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, v, atY, atZ); }
    case "Ly": { return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, v, atZ); }
    default: return MkByLetter(atA, atB, atC, atD, atE, atF, atG, atH, atI, atJ, atK, atL, atM, atN, atO, atP, atQ, atR, atS, atT, atU, atV, atW, atX, atY, v);
  }
}

const letters = alphabet;

function $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product($p0, $p1, $p2) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let f = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let x = $v.head; let more = $v.tail; let $ap = map((y) => f(x, y), ys); while (true) {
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
} $p0 = f; $p1 = more; $p2 = ys; continue; }
    }
  }
}

function limitOf(b) {
  const size = b.size;
  const $s = b.other;
  switch ($s.tag) {
    case "None": { return size; }
    default: return S(size);
  }
}

function sameList($p0, $p1, $p2) {
  while (true) {
    let same = $p0;
    let xs = $p1;
    let ys = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return true; }
  default: return false;
} }
      default: { let x = $v.head; let t = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let y = $v1.head; let u = $v1.tail; if (same(x, y)) {
  $p0 = same;
  $p1 = t;
  $p2 = u;
  continue;
} else {
  return false;
} }
} }
    }
  }
}

function fewer($p0, $p1) {
  while (true) {
    let xs = $p0;
    let n = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return false; }
      default: { let m = $v.pred; let $v1 = xs; switch ($v1.tag) {
  case "Nil": { return true; }
  default: { let more = $v1.tail; $p0 = more; $p1 = m; continue; }
} }
    }
  }
}

function offer(same, ys, d, b) {
  const bs = b.ys;
  const size = b.size;
  const other = b.other;
  return natLeq(S(d), limitOf(MkBest(bs, size, other))) ? MkBest(bs, size, other) : natLeq(S(size), d) ? MkBest(ys, d, None) : sameList(same, ys, bs) ? MkBest(bs, size, other) : MkBest(bs, size, Some(ys));
}

function search($p0, $p1, $p2, $p3, $p4, $p5, $p6) {
  while (true) {
    let same = $p0;
    let link = $p1;
    let fuel = $p2;
    let r = $p3;
    let d = $p4;
    let cands = $p5;
    let b = $p6;
    let $v = cands;
    switch ($v.tag) {
      case "Nil": { return offer(same, reverseOnto(r, Nil), d, b); }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = fuel; switch ($v1.tag) {
  case "Z": { return b; }
  default: { let f = $v1.pred; if (fewer(Cons(c, rest), natSub(limitOf(b), d))) {
  return b;
} else {
  $p0 = same;
  $p1 = link;
  $p2 = f;
  $p3 = r;
  $p4 = d;
  $p5 = rest;
  $p6 = search(same, link, f, Cons(c, r), S(d), filter((y) => link(c, y), rest), b);
  continue;
} }
} }
    }
  }
}

function largest(same, link, ks) {
  return settle(search(same, link, lengthNat(ks), Nil, Z, ks, MkBest(Nil, Z, None)))($irr)($irr)($irr);
}

function settle(b) {
  const ys = b.ys;
  const $s = b.other;
  switch ($s.tag) {
    case "None": { return (fit) => (real) => (all) => OneLargest(ys); }
    default: return (fit) => (real) => (all) => TwoLargest(ys, $s.value);
  }
}

function anyLink($p0, $p1, $p2) {
  while (true) {
    let link = $p0;
    let x = $p1;
    let ys = $p2;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return false; }
      default: { let y = $v.head; let more = $v.tail; if (link(x, y)) {
  return true;
} else {
  $p0 = link;
  $p1 = x;
  $p2 = more;
  continue;
} }
    }
  }
}

function named(c) {
  return letterText(c.first) + letterText(c.second);
}

function lineOf(l) {
  return named(l.x) + ("-" + named(l.y));
}

function sameName(a, b) {
  return Letter$whas$wEq$m$eq(a.first, b.first) ? Letter$whas$wEq$m$eq(a.second, b.second) : false;
}

function nameAt(t, c) {
  return letterAt(letterAt(t, c.first), c.second);
}

function nameTab(f) {
  return letterTab((l) => letterTab((m) => f(MkComputer(l, m))));
}

function namePut(t, c, v) {
  const l = c.first;
  return letterPut(t, l, letterPut(letterAt(t, l), c.second, v));
}

function has(rowAt, cellAt, t, a, b) {
  return cellAt(rowAt(t, a), b);
}

function put(rowAt, rowPut, cellAt, cellPut, t, a, b) {
  return rowPut(t, a, cellPut(rowAt(t, a), b, true));
}

function addAll($p0, $p1, $p2) {
  while (true) {
    let add = $p0;
    let links = $p1;
    let t = $p2;
    let $v = links;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let l = $v.head; let more = $v.tail; let $v1 = l; {
  let a = $v1.x;
  let b = $v1.y;
  $p0 = add;
  $p1 = more;
  $p2 = add(add(t, a, b), b, a);
  continue;
} }
    }
  }
}

function wiring(rowAt, rowPut, cellAt, cellPut, net, t0) {
  return addAll((t, a, b) => put(rowAt, rowPut, cellAt, cellPut, t, a, b), net, t0);
}

const noWires = nameTab((a) => nameTab((b) => false));

const computers = $n$d$n$d$d$n$d$n$d$dlib$dproduct$m$product((l, m) => MkComputer(l, m), letters, letters);

function nameGuess(s, i) {
  return MkComputer(letterOf(s.slice(Number(i), Number(i + 1n))), letterOf(s.slice(Number(i + 1n), Number(i + 2n))));
}

function guess(line) {
  return MkLink(nameGuess(line, 0n), nameGuess(line, 3n));
}

function busy(link, all) {
  return (x) => anyLink(link, x, all);
}

function onMap(link, all) {
  return filter(busy(link, all), all);
}

function inWords(l) {
  const $s = l;
  switch ($s.tag) {
    case "OneLargest": { return ThisOne($s.ys); }
    default: return Several($s.ys, $s.us);
  }
}

function findIn(link, all) {
  return inWords(largest(sameName, link, onMap(link, all)));
}

function findWired(rowAt, cellAt, t, all) {
  return findIn((x, y) => has(rowAt, cellAt, t, x, y), all);
}

function findTable(rowAt, rowPut, cellAt, cellPut, net, t0, all) {
  return findWired(rowAt, cellAt, wiring(rowAt, rowPut, cellAt, cellPut, net, t0), all);
}

function part2$m$find(net) {
  return findTable(nameAt, namePut, nameAt, namePut, net, noWires, computers);
}

function password(cs) {
  return joinWith(",", map(named, cs));
}

function shown(net, o) {
  const $s = net;
  switch ($s.tag) {
    case "Nil": { return "no computers on the map"; }
    default: return found(o);
  }
}

function found(o) {
  const $s = o;
  switch ($s.tag) {
    case "ThisOne": { return password($s.cs); }
    default: return "no single largest party: " + (password($s.cs) + (" and " + password($s.ds)));
  }
}

function report(text) {
  const $s = readBack(lineOf, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: a line isn't two names of two lower-case letters, like kh-tc"; }
    default: { let r = $s.value; return shown(r.items, part2$m$find(r.items)); }
  }
}

const co = MkComputer(Lc, Lo);

const de = MkComputer(Ld, Le);

const ka = MkComputer(Lk, La);

const ta = MkComputer(Lt, La);

const four = Cons(co, Cons(de, Cons(ka, Cons(ta, Nil))));

const sixLines = Cons(MkLink(ka, co), Cons(MkLink(ta, co), Cons(MkLink(de, co), Cons(MkLink(ta, ka), Cons(MkLink(de, ta), Cons(MkLink(ka, de), Nil))))));

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day23/input";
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
