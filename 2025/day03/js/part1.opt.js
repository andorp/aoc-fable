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

const Bank = "Bank";
const MkBank = (one, two, more) => ({ tag: "MkBank", one, two, more });

const Makes = (bank, n) => "Makes";

const MkTop = (top) => ({ tag: "MkTop", top });

const part1$m$MkPair = (a, b) => ({ tag: "part1.MkPair", a, b });

const MkJolts = (a, b) => ({ tag: "MkJolts", a, b });

const MkSum = (n) => ({ tag: "MkSum", n });

const MkAnswer = (doc, n) => ({ tag: "MkAnswer", doc, n });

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

function joltsLeq(a, b, x, y) {
  return digitsLeq(Cons(a, Cons(b, Nil)), Cons(x, Cons(y, Nil)));
}

function digitLeq(a, b) {
  return digitsLeq(Cons(a, Nil), Cons(b, Nil));
}

function nextTop(d, t) {
  return topBy(d, t.top, digitLeq(t.top, d));
}

function topBy(d, top, s) {
  if (s) {
    return MkTop(d);
  } else {
}
  return MkTop(top);
}

function nextPair(d, t, p) {
  return pairBy(d, t.top, p.a, p.b, joltsLeq(p.a, p.b, t.top, d));
}

function pairBy(d, top, a, b, s) {
  if (s) {
    return part1$m$MkPair(top, d);
  } else {
}
  return part1$m$MkPair(a, b);
}

function run($p0, $p1, $p2) {
  while (true) {
    let more = $p0;
    let t = $p1;
    let p = $p2;
    let $v = more;
    switch ($v.tag) {
      case "Nil": { return p; }
      default: { let d = $v.head; let rest = $v.tail; let $v1 = t; {
  let top = $v1.top;
  let $v2 = p;
  {
    let a = $v2.a;
    let b = $v2.b;
    $p0 = rest;
    $p1 = nextTop(d, MkTop(top));
    $p2 = nextPair(d, MkTop(top), part1$m$MkPair(a, b));
    continue;
  }
} }
    }
  }
}

function largest(bank) {
  const one = bank.one;
  const two = bank.two;
  const more = bank.more;
  return turned(MkBank(one, two, more), run(more, nextTop(two, MkTop(one)), part1$m$MkPair(one, two)));
}

function turned(bank, p) {
  return MkJolts(p.a, p.b);
}

function sumBack($p0, $p1) {
  while (true) {
    let back = $p0;
    let so = $p1;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return so; }
      default: { let bank = $v.head; let rest = $v.tail; $p0 = rest; $p1 = addBank(largest(bank), so); continue; }
    }
  }
}

function addBank(best, so) {
  return MkSum(joltsInt(best.a, best.b) + so.n);
}

function joltsInt(a, b) {
  return digitsInt(Cons(a, Cons(b, Nil)), 0n);
}

function sumAll(banks) {
  const so = sumBack(reverseOnto(banks, Nil), MkSum(0n));
  return MkSum(so.n);
}

function render(bank) {
  return digitsText(batteries(bank));
}

const elevens = MkBank(D1, D1, Cons(D1, Nil));

function guess(line) {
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

function answerOf(doc) {
  const so = sumAll(doc.items);
  return MkAnswer(doc, so.n);
}

function report(text) {
  return ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return true; }
    default: return false;
  }
}))(text) ? "refused: no banks" : reportOn(readBack(render, guess, text));
}

function reportOn(read) {
  const $s = read;
  switch ($s.tag) {
    case "None": { return "refused: not a list of banks (at least two digits from 1 to 9 on each line)"; }
    default: { const answer = answerOf($s.value); return showInt(answer.n); }
  }
}

const oneToFive = Cons(D1, Cons(D2, Cons(D3, Cons(D4, Cons(D5, Nil)))));

const bank1 = MkBank(D9, D8, Cons(D7, Cons(D6, Cons(D5, Cons(D4, Cons(D3, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))))));

const bank2 = MkBank(D8, D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D9, Nil))))))))))))));

const bank3 = MkBank(D2, D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D3, Cons(D4, Cons(D2, Cons(D7, Cons(D8, Nil))))))))))))));

const bank4 = MkBank(D8, D1, Cons(D8, Cons(D1, Cons(D8, Cons(D1, Cons(D9, Cons(D1, Cons(D1, Cons(D1, Cons(D1, Cons(D2, Cons(D1, Cons(D1, Cons(D1, Nil))))))))))))));

const exampleLines = Cons("987654321111111", Cons("811111111111119", Cons("234234234234278", Cons("818181911112111", Nil))));

const exampleDoc = MkRead(Cons(bank1, Cons(bank2, Cons(bank3, Cons(bank4, Nil)))));

function main() {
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
  ((($v) => console.log(typeof $v === "bigint" ? $v.toString() : $v)))(report(textLines(((($sw) => {
  switch ($sw.tag) {
    case "Some": { return $sw.value; }
    default: return "";
  }
}))(read))));
  return {};
}
main();
