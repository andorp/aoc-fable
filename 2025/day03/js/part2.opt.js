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

const MkRead = (items) => ({ tag: "MkRead", items });

const MkBank = (one, two, more) => ({ tag: "MkBank", one, two, more });

const MkLong = (bank) => ({ tag: "MkLong", bank });

const Few = { tag: "Few" };
const These = (ds) => ({ tag: "These", ds });

const NoneOn = { tag: "NoneOn" };
const Sizes = (best, less) => ({ tag: "Sizes", best, less });

const part2$m$MkJolts = (ds) => ({ tag: "part2.MkJolts", ds });

const part2$m$MkSum = (n) => ({ tag: "part2.MkSum", n });

const part2$m$MkAnswer = (doc, n) => ({ tag: "part2.MkAnswer", doc, n });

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

function numeralOf(s) {
  const $s = stringSplit(s, "");
  switch ($s.tag) {
    case "Nil": { return None; }
    default: return digitsOf(Cons($s.head, $s.tail), Nil);
  }
}

function digitsOf($p0, $p1) {
  while (true) {
    let cs = $p0;
    let acc = $p1;
    let $v = cs;
    switch ($v.tag) {
      case "Nil": { if (((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(acc)) {
  return None;
} else {
  return Some(reverseOnto(acc, Nil));
} }
      default: { let c = $v.head; let rest = $v.tail; let $v1 = digitOf(c); switch ($v1.tag) {
  case "None": { return None; }
  default: { let d = $v1.value; $p0 = rest; $p1 = Cons(d, acc); continue; }
} }
    }
  }
}

function digitsText(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return ""; }
    default: return showInt(digitInt($s.head)) + digitsText($s.tail);
  }
}

function digitsInt($p0, $p1) {
  while (true) {
    let ds = $p0;
    let acc = $p1;
    let $v = ds;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let d = $v.head; let rest = $v.tail; $p0 = rest; $p1 = 10n * acc + digitInt(d); continue; }
    }
  }
}

function $n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero(d) {
  const $s = d;
  switch ($s.tag) {
    case "D0": { return false; }
    case "D1":
    case "D2":
    case "D3":
    case "D4":
    case "D5":
    case "D6":
    case "D7":
    case "D8":
    default: return true;
  }
}

function digitLt(d, e) {
  return digitInt(d) < digitInt(e);
}

function digitsLeq($p0, $p1) {
  while (true) {
    let xs = $p0;
    let ys = $p1;
    let $v = xs;
    switch ($v.tag) {
      case "Nil": { return true; }
      default: { let d = $v.head; let xr = $v.tail; let $v1 = ys; switch ($v1.tag) {
  case "Nil": { return false; }
  default: { let e = $v1.head; let yr = $v1.tail; if (digitLt(d, e)) {
  return true;
} else {
  if (digitLt(e, d)) {
    return false;
  } else {
    $p0 = xr;
    $p1 = yr;
    continue;
  }
} }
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

function keepRead(render, text, xs) {
  return whenTrue(printsAs(render, xs, text), (ok) => Some(MkRead(xs)), None);
}

function readBack(render, guess, text) {
  return keepRead(render, text, map(guess, text));
}

function textLines(txt) {
  return filter((l) => !((BigInt(l.length) === 0n)), map(trim, stringSplit(txt, "\n")));
}

function batteries(bank) {
  return Cons(bank.one, Cons(bank.two, bank.more));
}

const elevens = MkBank(D1, D1, Cons(D1, Nil));

function part1$m$guess(line) {
  const $s = numeralOf(line);
  switch ($s.tag) {
    case "None": { return elevens; }
    default: return bankOf($s.value);
  }
}

function bankOf(ds) {
  const $s = ds;
  switch ($s.tag) {
    case "Nil": { return elevens; }
    default: { let one = $s.head; const $s$1 = $s.tail; switch ($s$1.tag) {
  case "Nil": { return elevens; }
  default: { let two = $s$1.head; let more = $s$1.tail; return whenTrue(all($n$d$n$d$d$n$d$n$d$dlib$ddecimal$m$notZero, Cons(one, Cons(two, more))), (rated) => MkBank(one, two, more), elevens); }
} }
  }
}

const oneToFive = Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Nil)))));

const part1$m$bank1 = MkBank(D9, D8, Cons(D7, Cons(D6, Cons(D5, Cons(D4, Cons(D3, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))))));

const part1$m$bank2 = MkBank(D8, D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D9, Nil))))))))))))));

const part1$m$bank3 = MkBank(D2, D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D7, Cons(D8, Nil))))))))))))));

const part1$m$bank4 = MkBank(D8, D1, Cons(D8, Cons(D1, Cons(D8, Cons(D1, Cons(D9, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))))));

const exampleLines = Cons("987654321111111", Cons("811111111111119", Cons("234234234234278", Cons("818181911112111", Nil))));

const exampleDoc = MkRead(Cons(part1$m$bank1, Cons(part1$m$bank2, Cons(part1$m$bank3, Cons(part1$m$bank4, Nil)))));

function front(table) {
  const $s = table;
  switch ($s.tag) {
    case "NoneOn": { return These(Nil); }
    default: return $s.best;
  }
}

function step(d, best, less) {
  const $s = less;
  switch ($s.tag) {
    case "Few": { return Few; }
    default: { let ds = $s.ds; const $s$1 = best; switch ($s$1.tag) {
  case "Few": { return These(Cons(d, ds)); }
  default: { let bs = $s$1.ds; return better(d, ds, bs, digitsLeq(bs, Cons(d, ds))); }
} }
  }
}

function better(d, ds, bs, s) {
  if (s) {
    return These(Cons(d, ds));
  } else {
}
  return These(bs);
}

function next($p0, $p1) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let d = $p0;
    let table = $p1;
    let $v = table;
    switch ($v.tag) {
      case "NoneOn": { let $b = NoneOn; if ($t === undefined) {
  return $b;
} else {
  $t.less = $b;
  return $h;
} }
      default: { let best = $v.best; let less = $v.less; let $n = Sizes(step(d, best, front(less)), undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.less = $n;
} $t = $n; $p0 = d; $p1 = less; continue; }
    }
  }
}

function start($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let k = $p0;
    let $v = k;
    switch ($v.tag) {
      case "Z": { let $b = NoneOn; if ($t === undefined) {
  return $b;
} else {
  $t.less = $b;
  return $h;
} }
      default: { let j = $v.pred; let $n = Sizes(Few, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.less = $n;
} $t = $n; $p0 = j; continue; }
    }
  }
}

function tableOf(k, bank) {
  const $s = bank;
  switch ($s.tag) {
    case "Nil": { return start(k); }
    default: return next($s.head, tableOf(k, $s.tail));
  }
}

function part2$m$largest(k, long) {
  return fromTable(front(tableOf(k, batteries(long.bank))));
}

function fromTable(best) {
  const $s = best;
  switch ($s.tag) {
    case "Few": { return part2$m$MkJolts(Nil); }
    default: return part2$m$MkJolts($s.ds);
  }
}

function part2$m$sumBack($p0, $p1, $p2) {
  while (true) {
    let k = $p0;
    let back = $p1;
    let so = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return so; }
      default: { let long = $v.head; let rest = $v.tail; $p0 = k; $p1 = rest; $p2 = part2$m$addBank(part2$m$largest(k, long), so); continue; }
    }
  }
}

function part2$m$addBank(best, so) {
  return part2$m$MkSum(digitsInt(best.ds, 0n) + so.n);
}

function part2$m$sumAll(k, banks) {
  const so = part2$m$sumBack(k, reverseOnto(banks, Nil), part2$m$MkSum(0n));
  return part2$m$MkSum(so.n);
}

function part2$m$render(long) {
  return digitsText(batteries(long.bank));
}

const twelveOnes = MkLong(MkBank(D1, D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))));

function part2$m$guess(line) {
  return longOf(part1$m$guess(line));
}

function longOf(bank) {
  return whenTrue(natLeq(intToNat(12n), lengthNat(batteries(bank))), (enough) => MkLong(bank), twelveOnes);
}

function part2$m$answerOf(doc) {
  const so = part2$m$sumAll(intToNat(12n), doc.items);
  return part2$m$MkAnswer(doc, so.n);
}

function part2$m$report(text) {
  return ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(text) ? "refused: no banks" : part2$m$reportOn(readBack(part2$m$render, part2$m$guess, text));
}

function part2$m$reportOn(read) {
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a list of banks (at least twelve digits from 1 to 9 on each line)"; }
    default: { const answer = part2$m$answerOf($s.value); return showInt(answer.n); }
  }
}

const part2$m$bank1 = Cons(D9, Cons(D8, Cons(D7, Cons(D6, Cons(D5, Cons(D4, Cons(D3, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Nil)))))))))))))));

const on1 = Cons(D9, Cons(D8, Cons(D7, Cons(D6, Cons(D5, Cons(D4, Cons(D3, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))));

const part2$m$bank2 = Cons(D8, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D9, Nil)))))))))))))));

const on2 = Cons(D8, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D9, Nil))))))))))));

const part2$m$bank3 = Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D7, Cons(D8, Nil)))))))))))))));

const on3 = Cons(D4, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D7, Cons(D8, Nil))))))))))));

const part2$m$bank4 = Cons(D8, Cons(D1, Cons(D8, Cons(D1, Cons(D8, Cons(D1, Cons(D9, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Nil)))))))))))))));

const on4 = Cons(D8, Cons(D8, Cons(D8, Cons(D9, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))));

const eight = MkLong(MkBank(D2, D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D7, Cons(D8, Nil))))))));

function part2$m$main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2025/day03/input";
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(part2$m$report(textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
part2$m$main();
