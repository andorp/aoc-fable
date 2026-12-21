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

const MkPair = (fst, snd) => ({ tag: "MkPair", fst, snd });

const Nil = { tag: "Nil" };
const Cons = (head, tail) => ({ tag: "Cons", head, tail });

const Absurd = "Absurd";

const Truth = "Truth";

const MkHeap = (items, ord) => ({ tag: "MkHeap", items, ord });

const BZ = { tag: "BZ" };
const B0 = (h) => ({ tag: "B0", h });
const B1 = (h) => ({ tag: "B1", h });

const Labelled = () => "Labelled";
const MkLabelled = (item, label) => ({ tag: "MkLabelled", item, label });

const MkRead = (items) => ({ tag: "MkRead", items });

const Linked = (edge, a, b) => "Linked";

const Point = "Point";
const MkPoint = (x, y, z) => ({ tag: "MkPoint", x, y, z });

const MkAnswer = (t, a, b, c, sa, sb, sc) => ({ tag: "MkAnswer", t, a, b, c, sa, sb, sc });

const Hint = "Hint";
const MkHint = (label, rank, parent) => ({ tag: "MkHint", label, rank, parent });

const part1$m$Certified = (answer) => ({ tag: "part1.Certified", answer });
const Refused = (why) => ({ tag: "Refused", why });

const Cand = "Cand";
const MkCand = (d, i, j) => ({ tag: "MkCand", d, i, j });

const MkPlan = (t, hints, a, b, c) => ({ tag: "MkPlan", t, hints, a, b, c });
const FewPairs = { tag: "FewPairs" };
const FewCircuits = { tag: "FewCircuits" };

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

function $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(s) {
  return parseIntStr(s) >= 0n && String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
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

function arrayPop(a) {
  return a.length > 0 ? Some(a.pop()) : None;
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

function heapNewBy(c) {
  const a = [];
  return MkHeap(a, c);
}

function heapPush(h, x) {
  return pushUp(h.items, h.ord, x);
}

function pushUp(a, c, x) {
  {
    const $x1 = a;
    const $x2 = x;
    $x1.push($x2);
  }
  const n = BigInt(a.length);
  let i = n - 1n;
  {
    let steps = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        steps = steps + 1n;
      } else {
}
      $forfirst = false;
      if (!((steps < n && i > 0n))) {
        break;
      } else {
}
      const p = ((i - 1n)) / 2n;
      const up = arrayGetOr(a, p, x);
      if (c(x, up) < 0n) {
        {
          const $x1 = a;
          const $x2 = i;
          const $x3 = up;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = p;
      } else {
        break;
      }
    }
  }
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
}
  }
}

function heapPop(h) {
  return popDown(h.items, h.ord);
}

function popDown(a, c) {
  {
    const $s = arrayGet(a, 0n);
    if ($s.tag === "None") {
      return None;
    } else {
      {
        const top = $s.value;
        {
          const $s = arrayPop(a);
          if ($s.tag === "None") {
            return None;
          } else {
            {
              const $sh4_last = $s.value;
              siftDown(a, c, $sh4_last);
              return Some(top);
            }
          }
        }
      }
    }
  }
}

function siftDown(a, c, x) {
  const n = BigInt(a.length);
  let i = 0n;
  {
    let steps = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        steps = steps + 1n;
      } else {
}
      $forfirst = false;
      if (!((steps < n))) {
        break;
      } else {
}
      const l = 2n * i + 1n;
      const r = l + 1n;
      if (l >= n) {
        break;
      } else {
}
      const lv = arrayGetOr(a, l, x);
      const rv = arrayGetOr(a, r, x);
      const m = r < n && c(rv, lv) < 0n ? r : l;
      const mv = m === r ? rv : lv;
      if (c(mv, x) < 0n) {
        {
          const $x1 = a;
          const $x2 = i;
          const $x3 = mv;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        i = m;
      } else {
        break;
      }
    }
  }
  {
    const $x1 = a;
    const $x2 = i;
    const $x3 = x;
    if ($x2 >= 0n && Number($x2) < $x1.length) {
      $x1[Number($x2)] = $x3;
    } else {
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

function succIf(b, n) {
  return b ? S(n) : n;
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

function natBinOnto($p0, $p1) {
  while (true) {
    let n = $p0;
    let acc = $p1;
    let $v = n;
    switch ($v.tag) {
      case "Z": { return acc; }
      default: { let p = $v.pred; $p0 = p; $p1 = inc(acc); continue; }
    }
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

function binEq($p0, $p1) {
  while (true) {
    let a = $p0;
    let b = $p1;
    let $v = a;
    switch ($v.tag) {
      case "BZ": { return isZero(b); }
      case "B0": { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ": { return isZero(x); }
  case "B0": { let y = $v1.h; $p0 = x; $p1 = y; continue; }
  default: return false;
} }
      default: { let x = $v.h; let $v1 = b; switch ($v1.tag) {
  case "BZ":
  case "B0": { return false; }
  default: { let y = $v1.h; $p0 = x; $p1 = y; continue; }
} }
    }
  }
}

function binOfFuel($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let n = $p0;
    let fuel = $p1;
    let $v = fuel;
    switch ($v.tag) {
      case "Z": { let $b = BZ; if ($t === undefined) {
  return $b;
} else {
  $t.h = $b;
  return $h;
} }
      default: { let f = $v.pred; if (n <= 0n) {
  let $b = BZ;
  if ($t === undefined) {
    return $b;
  } else {
    $t.h = $b;
    return $h;
  }
} else {
  if (n % 2n === 0n) {
    let $n = B0(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.h = $n;
    }
    $t = $n;
    $p0 = n / 2n;
    $p1 = f;
    continue;
  } else {
    let $n = B1(undefined);
    if ($t === undefined) {
      $h = $n;
    } else {
      $t.h = $n;
    }
    $t = $n;
    $p0 = n / 2n;
    $p1 = f;
    continue;
  }
} }
    }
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

const around = Cons(-3n, Cons(-2n, Cons(-1n, Cons(0n, Cons(1n, Cons(2n, Cons(3n, Nil)))))));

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

function textLines(txt) {
  return filter((l) => !((BigInt(l.length) === 0n)), map(trim, stringSplit(txt, "\n")));
}

function passesOpt(f, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return f($s.value);
  }
}

function atPasses(f, xs, i) {
  return passesOpt(f, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i));
}

function passing(f, xs) {
  return (i) => atPasses(f, xs, i) ? Truth : Absurd;
}

function tallyAcc($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = f; $p1 = rest; $p2 = succIf(f(x), acc); continue; }
    }
  }
}

function pairOpt(f, o, q) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return passesOpt((b) => f($s.value, b), q);
  }
}

function pairAt(f, xs, p) {
  const i = p.fst;
  const j = p.snd;
  return natLeq(S(i), j) ? pairOpt(f, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, i), $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(xs, j)) : false;
}

function pairsOf(f, xs) {
  return (p) => pairAt(f, xs, p) ? Truth : Absurd;
}

function countPairsAcc($p0, $p1, $p2) {
  while (true) {
    let f = $p0;
    let xs = $p1;
    let acc = $p2;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let x = $v.head; let rest = $v.tail; $p0 = f; $p1 = rest; $p2 = tallyAcc((y) => f(x, y), rest, acc); continue; }
    }
  }
}

function allWith($p0, $p1) {
  while (true) {
    let g = $p0;
    let ys = $p1;
    let $v = ys;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let y = $v.head; let rest = $v.tail; if (g(y)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function allPairs($p0, $p1) {
  while (true) {
    let g = $p0;
    let xs = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let x = $v.head; let rest = $v.tail; if (allWith((y) => g(x, y), rest)) {
  $p0 = g;
  $p1 = rest;
  continue;
} else {
  return false;
} }
    }
  }
}

function render(p) {
  return showInt(p.x) + ("," + (showInt(p.y) + ("," + showInt(p.z))));
}

function part1$m$word($p0, $p1) {
  while (true) {
    let ws = $p0;
    let i = $p1;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return 0n; }
      default: { let w = $v.head; let rest = $v.tail; if (i <= 0n) {
  return parseIntStr(w);
} else {
  $p0 = rest;
  $p1 = i - 1n;
  continue;
} }
    }
  }
}

function guess(line) {
  const ws = stringSplit(line, ",");
  return MkPoint(part1$m$word(ws, 0n), part1$m$word(ws, 1n), part1$m$word(ws, 2n));
}

function dist(p, q) {
  const a = p.x;
  const b = p.y;
  const c = p.z;
  const d = q.x;
  const e = q.y;
  const f = q.z;
  return (a - d) * (a - d) + (b - e) * (b - e) + (c - f) * (c - f);
}

function nearer(t) {
  return (p, q) => dist(p, q) < t;
}

function Wired(pts, t) {
  return pairsOf(nearer(t), pts);
}

function wire(pts, t) {
  return (a, b) => pairsOf(nearer(t), pts)(MkPair(a, b));
}

function Circuit(pts, t, j) {
  return (v) => Linked(wire(pts, t), j, v);
}

function isBox(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return true;
  }
}

function boxAt(pts, j) {
  const o = $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(pts, j);
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: return true;
  }
}

function product3(a, b, c) {
  return a * b * c;
}

function part1$m$product(answer) {
  return product3(answer.sa, answer.sb, answer.sc);
}

const JBox = Labelled;

function boxesOf(pts, hs) {
  return labelRow(pts, hs);
}

function labelIs(l) {
  return (u) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let h = $sw.value; return binEq(h.label, l); }
  }
}))(u.label);
}

function sameLabel(u, v) {
  const $s = u.label;
  switch ($s.tag) {
    case "None": { return false; }
    default: return labelIs($s.value.label)(v);
  }
}

function labelOfBox(o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return None; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return None; }
  default: return Some($s$1.value.label);
} }
  }
}

function Marked(boxes, l) {
  return passing(labelIs(l), boxes);
}

function sameIfNear(t) {
  return (u, v) => (((a) => (((b) => a ? b : true))(sameLabel(u, v))))(nearer(t)(u.item, v.item));
}

function joined(t, pts, p, i) {
  return pairAt(nearer(t), pts, MkPair(p, i)) ? true : pairAt(nearer(t), pts, MkPair(i, p));
}

function parentOk(t, pts, i, l, r, p, o) {
  const $s = o;
  switch ($s.tag) {
    case "None": { return false; }
    default: { const $s$1 = $s.value.label; switch ($s$1.tag) {
  case "None": { return false; }
  default: { let h = $s$1.value; return binEq(h.label, l) ? natLeq(S(h.rank), r) ? joined(t, pts, p, i) : false : false; }
} }
  }
}

function forestOk(t, pts, boxes) {
  return (i, u) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let h = $sw.value; {
  const l = h.label;
  return ((($sw) => {
  switch ($sw.tag) {
    case "None": { return binEq(l, natBinOnto(i, BZ)); }
    default: { let p = $sw.value; return parentOk(t, pts, i, l, h.rank, p, $n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(boxes, p)); }
  }
}))(h.parent);
} }
  }
}))(u.label);
}

function sizeOf(boxes, l) {
  return natToIntAcc(tallyAcc(labelIs(l), boxes, Z), 0n);
}

function differ(la, lb, lc) {
  return binEq(la, lb) ? false : binEq(la, lc) ? false : binEq(lb, lc) ? false : true;
}

function outside(la, lb, lc, l) {
  return binEq(l, la) ? false : binEq(l, lb) ? false : binEq(l, lc) ? false : true;
}

function smallOther(boxes, la, lb, lc, sc) {
  return (u) => ((($sw) => {
  switch ($sw.tag) {
    case "None": { return false; }
    default: { let h = $sw.value; {
  const l = h.label;
  return outside(la, lb, lc, l) ? sizeOf(boxes, l) <= sc : true;
} }
  }
}))(u.label);
}

function threeOf(pts, k, t, boxes, a, b, c, oa, ob, oc) {
  const $s = oa;
  switch ($s.tag) {
    case "None": { return Refused("refused: a box without a label"); }
    default: { let la = $s.value; const $s$1 = ob; switch ($s$1.tag) {
  case "None": { return Refused("refused: a box without a label"); }
  default: { let lb = $s$1.value; const $s$2 = oc; switch ($s$2.tag) {
  case "None": { return Refused("refused: a box without a label"); }
  default: { let lc = $s$2.value; return sizedOf(pts, k, t, boxes, a, b, c, la, lb, lc, sizeOf(boxes, la), sizeOf(boxes, lb), sizeOf(boxes, lc)); }
} }
} }
  }
}

function sizedOf(pts, k, t, boxes, a, b, c, la, lb, lc, sa, sb, sc) {
  return whenTrue(differ(la, lb, lc), (d) => whenTrue(sb <= sa ? sc <= sb : false, (order) => whenTrue(allWith(smallOther(boxes, la, lb, lc, sc), boxes), (test3) => part1$m$Certified(MkAnswer(t, a, b, c, sa, sb, sc)), Refused("refused: the three circuits are not the largest")), Refused("refused: the three circuits are not in order")), Refused("refused: the three circuits are not different"));
}

function part1$m$certify(pts, k, t, hs, a, b, c) {
  return certifyWith(pts, k, t, labelRow(pts, hs), a, b, c);
}

function certifyWith(pts, k, t, boxes, a, b, c) {
  return whenTrue($n$d$n$d$d$n$d$n$d$dlib$dnat$m$natEq(countPairsAcc(nearer(t), pts, Z), k), (h0) => whenTrue(allPairs(sameIfNear(t), boxes), (test1) => whenTrue(allIx(forestOk(t, pts, boxes), Z, boxes), (test2) => threeOf(pts, k, t, boxes, a, b, c, labelOfBox($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(boxes, a)), labelOfBox($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(boxes, b)), labelOfBox($n$d$n$d$d$n$d$n$d$dlib$dlist$m$nth(boxes, c))), Refused("refused: a box has a label without a reason")), Refused("refused: a wired pair has two labels")), Refused("refused: not exactly K pairs are closer than the threshold"));
}

function candD(c) {
  return c.d;
}

function candI(c) {
  return c.i;
}

function candJ(c) {
  return c.j;
}

function part1$m$find(up, v) {
  let x = v;
  while (true) {
    if (!((arrayGetOr(up, x, x) !== x))) {
      break;
    } else {
}
    const p = arrayGetOr(up, x, x);
    const g = arrayGetOr(up, p, p);
    {
      const $x1 = up;
      const $x2 = x;
      const $x3 = g;
      if ($x2 >= 0n && Number($x2) < $x1.length) {
        $x1[Number($x2)] = $x3;
      } else {
}
    }
    x = g;
  }
  return x;
}

function solve(pts, k) {
  const ps = arrayFromList(pts);
  const n = BigInt(ps.length);
  const origin = MkPoint(0n, 0n, 0n);
  const heap = heapNewBy((u, v) => v.d - u.d);
  let m = 0n;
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
      const p = arrayGetOr(ps, i, origin);
      {
        let j = i + 1n;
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
          const d = dist(p, arrayGetOr(ps, j, origin));
          if (m < k) {
            heapPush(heap, MkCand(d, i, j));
            m = m + 1n;
          } else {
            {
              const $s = arrayGet(heap.items, 0n);
              if ($s.tag === "None") {
} else {
                {
                  const w = $s.value;
                  if (d < w.d) {
                    heapPop(heap);
                    heapPush(heap, MkCand(d, i, j));
                  } else {
}
                }
              }
            }
          }
        }
      }
    }
  }
  if (m < k) {
    return FewPairs;
  } else {
}
  const t = ((($sw) => {
  switch ($sw.tag) {
    case "None": { return 0n; }
    default: { let w = $sw.value; return w.d + 1n; }
  }
}))(arrayGet(heap.items, 0n));
  const up = arrayFill(n, 0n);
  {
    let v = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        v = v + 1n;
      } else {
}
      $forfirst = false;
      if (!((v < n))) {
        break;
      } else {
}
      {
        const $x1 = up;
        const $x2 = v;
        const $x3 = v;
        if ($x2 >= 0n && Number($x2) < $x1.length) {
          $x1[Number($x2)] = $x3;
        } else {
}
      }
    }
  }
  const near = arrayFill(n, Nil);
  let more = true;
  while (true) {
    if (!more) {
      break;
    } else {
}
    {
      const $s = heapPop(heap);
      if ($s.tag === "None") {
        more = false;
      } else {
        {
          const w = $s.value;
          const i = w.i;
          const j = w.j;
          {
            const x = Cons(j, arrayGetOr(near, i, Nil));
            ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(near, i, x);
          }
          arraySet(near, j, Cons(i, arrayGetOr(near, j, Nil)));
          const ri = part1$m$find(up, i);
          const rj = part1$m$find(up, j);
          if (ri !== rj) {
            {
              const $x1 = up;
              const $x2 = ri;
              const $x3 = rj;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
          } else {
}
        }
      }
    }
  }
  const depth = arrayFill(n, -1n);
  const parent = arrayFill(n, -1n);
  const size = arrayFill(n, 0n);
  const queue = [];
  {
    let v = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        v = v + 1n;
      } else {
}
      $forfirst = false;
      if (!((v < n))) {
        break;
      } else {
}
      const r = part1$m$find(up, v);
      {
        const x = arrayGetOr(size, r, 0n) + 1n;
        ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(size, r, x);
      }
      if (r === v) {
        {
          const $x1 = depth;
          const $x2 = v;
          const $x3 = 0n;
          if ($x2 >= 0n && Number($x2) < $x1.length) {
            $x1[Number($x2)] = $x3;
          } else {
}
        }
        {
          const $x1 = queue;
          const $x2 = v;
          $x1.push($x2);
        }
      } else {
}
    }
  }
  let $sh15_head = 0n;
  while (true) {
    if (!(($sh15_head < BigInt(queue.length)))) {
      break;
    } else {
}
    const u = arrayGetOr(queue, $sh15_head, 0n);
    $sh15_head = $sh15_head + 1n;
    {
      let $forcur = arrayGetOr(near, u, Nil);
      while (true) {
        if ($forcur.tag === "Nil") {
          break;
        } else {
}
        const w = $forcur.head;
        $forcur = $forcur.tail;
        {
          if (arrayGetOr(depth, w, 0n) < 0n) {
            {
              const x = arrayGetOr(depth, u, 0n) + 1n;
              ((($x1, $x2, $x3) => {
  if ($x2 >= 0n && Number($x2) < $x1.length) {
    $x1[Number($x2)] = $x3;
    return true;
  } else {
}
  return false;
}))(depth, w, x);
            }
            {
              const $x1 = parent;
              const $x2 = w;
              const $x3 = u;
              if ($x2 >= 0n && Number($x2) < $x1.length) {
                $x1[Number($x2)] = $x3;
              } else {
}
            }
            {
              const $x1 = queue;
              const $x2 = w;
              $x1.push($x2);
            }
          } else {
}
        }
      }
    }
  }
  let a = -1n;
  let b = -1n;
  let c = -1n;
  {
    let v = 0n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        v = v + 1n;
      } else {
}
      $forfirst = false;
      if (!((v < n))) {
        break;
      } else {
}
      if (part1$m$find(up, v) === v) {
        const s = arrayGetOr(size, v, 0n);
        if (a < 0n || s > arrayGetOr(size, a, 0n)) {
          c = b;
          b = a;
          a = v;
        } else {
          if (b < 0n || s > arrayGetOr(size, b, 0n)) {
            c = b;
            b = v;
          } else {
            if (c < 0n || s > arrayGetOr(size, c, 0n)) {
              c = v;
            } else {
}
          }
        }
      } else {
}
    }
  }
  if (c < 0n) {
    return FewCircuits;
  } else {
}
  const fuel = intToNat(64n);
  let hints = Nil;
  {
    let v = n - 1n;
    let $forfirst = true;
    while (true) {
      if (!$forfirst) {
        v = v - 1n;
      } else {
}
      $forfirst = false;
      if (!((v >= 0n))) {
        break;
      } else {
}
      const pv = arrayGetOr(parent, v, -1n);
      hints = Cons(MkHint(binOfFuel(part1$m$find(up, v), fuel), intToNat(arrayGetOr(depth, v, 0n)), pv < 0n ? None : Some(intToNat(pv))), hints);
    }
  }
  return MkPlan(t, hints, intToNat(a), intToNat(b), intToNat(c));
}

const examplePts = Cons(MkPoint(162n, 817n, 812n), Cons(MkPoint(57n, 618n, 57n), Cons(MkPoint(906n, 360n, 560n), Cons(MkPoint(592n, 479n, 940n), Cons(MkPoint(352n, 342n, 300n), Cons(MkPoint(466n, 668n, 158n), Cons(MkPoint(542n, 29n, 236n), Cons(MkPoint(431n, 825n, 988n), Cons(MkPoint(739n, 650n, 466n), Cons(MkPoint(52n, 470n, 668n), Cons(MkPoint(216n, 146n, 977n), Cons(MkPoint(819n, 987n, 18n), Cons(MkPoint(117n, 168n, 530n), Cons(MkPoint(805n, 96n, 715n), Cons(MkPoint(346n, 949n, 466n), Cons(MkPoint(970n, 615n, 88n), Cons(MkPoint(941n, 993n, 340n), Cons(MkPoint(862n, 61n, 35n), Cons(MkPoint(984n, 92n, 344n), Cons(MkPoint(425n, 690n, 689n), Nil))))))))))))))))))));

const smallPts = Cons(MkPoint(0n, 0n, 0n), Cons(MkPoint(2n, 0n, 0n), Cons(MkPoint(5n, 0n, 0n), Cons(MkPoint(50n, 0n, 0n), Cons(MkPoint(51n, 0n, 0n), Cons(MkPoint(200n, 0n, 0n), Nil))))));

function hintsOf(h3, h4) {
  const $cse0 = S(Z);
  return Cons(MkHint(natBinOnto(Z, BZ), Z, None), Cons(MkHint(natBinOnto(Z, BZ), $cse0, Some(Z)), Cons(MkHint(natBinOnto(Z, BZ), S($cse0), Some($cse0)), Cons(h3, Cons(h4, Cons(MkHint(natBinOnto(intToNat(5n), BZ), Z, None), Nil))))));
}

const smallHints = hintsOf(MkHint(natBinOnto(intToNat(3n), BZ), Z, None), MkHint(natBinOnto(intToNat(3n), BZ), S(Z), Some(intToNat(3n))));

function shown(ch) {
  const $s = ch;
  switch ($s.tag) {
    case "Refused": { return $s.why; }
    default: return showInt(part1$m$product($s.answer));
  }
}

function report(lines, k) {
  const $s = readBack(render, guess, lines);
  switch ($s.tag) {
    case "None": { return "refused: a line is not X,Y,Z"; }
    default: { let rd = $s.value; const $s$1 = solve(rd.items, k); switch ($s$1.tag) {
  case "FewPairs": { return "refused: fewer than K pairs"; }
  case "FewCircuits": { return "refused: fewer than three circuits"; }
  default: return shown(part1$m$certify(rd.items, intToNat(k), $s$1.t, $s$1.hints, $s$1.a, $s$1.b, $s$1.c));
} }
  }
}

function main() {
  const argv = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day08/input";
  }
}))(argv);
  const k = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Cons": { let kk = $sw.head; return $n$d$n$d$d$n$d$n$d$dlib$dint$m$parseUnsigned(kk); }
    default: return Some(1000n);
  }
} }
    default: return Some(1000n);
  }
}))(argv);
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
  {
    const $s = k;
    if ($s.tag === "None") {
      console.log(typeof "refused: K is not a number" === "bigint" ? "refused: K is not a number".toString() : "refused: K is not a number");
      return {};
    } else {
      {
        const kk = $s.value;
        ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(txt)), kk));
        return {};
      }
    }
  }
}
main();
