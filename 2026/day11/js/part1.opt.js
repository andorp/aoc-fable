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

const MkRead = (items) => ({ tag: "MkRead", items });

const Op = "Op";
const Add = (x) => ({ tag: "Add", x });
const SubFrom = (x) => ({ tag: "SubFrom", x });

const Cond = "Cond";
const Always = { tag: "Always" };
const Less = (y) => ({ tag: "Less", y });
const Greater = (y) => ({ tag: "Greater", y });

const Instr = "Instr";
const MkInstr = (op, cond) => ({ tag: "MkInstr", op, cond });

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

function whenTrue(b, k, no) {
  return b ? k($irr) : no;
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

function apply(op, acc) {
  const $s = op;
  switch ($s.tag) {
    case "Add": { return acc + $s.x; }
    default: return $s.x - acc;
  }
}

function holds(c, acc) {
  const $s = c;
  switch ($s.tag) {
    case "Always": { return true; }
    case "Less": { return acc < $s.y; }
    default: return acc > $s.y;
  }
}

function step(i, acc) {
  return holds(i.cond, acc) ? apply(i.op, acc) : acc;
}

function run($p0, $p1) {
  while (true) {
    let prog = $p0;
    let acc = $p1;
    let $v = prog;
    switch ($v.tag) {
      case "Nil": { return acc; }
      default: { let i = $v.head; let rest = $v.tail; $p0 = rest; $p1 = step(i, acc); continue; }
    }
  }
}

function renderOp(op) {
  const $s = op;
  switch ($s.tag) {
    case "Add": { return "acc = acc + " + showInt($s.x); }
    default: return "acc = " + (showInt($s.x) + " - acc");
  }
}

function renderCond(c) {
  const $s = c;
  switch ($s.tag) {
    case "Always": { return ""; }
    case "Less": { return " if acc < " + showInt($s.y); }
    default: return " if acc > " + showInt($s.y);
  }
}

function render(i) {
  return renderOp(i.op) + renderCond(i.cond);
}

function guess(line) {
  return guessFrom(stringSplit(line, " "));
}

function guessFrom(ws) {
  return MkInstr(String$whas$wEq.eq(word(ws, 3n), "+") ? Add(parseIntStr(word(ws, 4n))) : SubFrom(parseIntStr(word(ws, 2n))), String$whas$wEq.eq(word(ws, 7n), "<") ? Less(parseIntStr(word(ws, 8n))) : String$whas$wEq.eq(word(ws, 7n), ">") ? Greater(parseIntStr(word(ws, 8n))) : Always);
}

function software(lines) {
  return readBack(render, guess, lines);
}

function location(r, item) {
  return run(r.items, item);
}

const pi = 2026n;

function itemOf(s) {
  return String$whas$wEq.eq(showInt(parseIntStr(s)), s) ? Some(parseIntStr(s)) : None;
}

function report(lines, item) {
  const $s = item;
  switch ($s.tag) {
    case "None": { return "refused: the item number is not a whole number"; }
    default: { const $s$1 = lines; switch ($s$1.tag) {
  case "Nil": { return "refused: no instructions"; }
  default: { const $s$2 = readBack(render, guess, lines); switch ($s$2.tag) {
  case "None": { return "refused: a line is not an instruction"; }
  default: return showInt(run($s$2.value.items, $s.value));
} }
} }
  }
}

const exampleLines = Cons("acc = acc + 48 if acc < 460", Cons("acc = 1538 - acc", Cons("acc = 2109 - acc if acc > 1055", Cons("acc = acc + 513", Cons("acc = acc + -8 if acc > 1554", Cons("acc = 3937 - acc", Cons("acc = 4773 - acc if acc > 2385", Cons("acc = acc + 1 if acc > 2380", Cons("acc = 4765 - acc if acc < 2382", Cons("acc = acc + -1 if acc < 2384", Cons("acc = 4769 - acc if acc < 2385", Cons("acc = acc + -359", Nil))))))))))));

const exampleRead = MkRead(Cons(MkInstr(Add(48n), Less(460n)), Cons(MkInstr(SubFrom(1538n), Always), Cons(MkInstr(SubFrom(2109n), Greater(1055n)), Cons(MkInstr(Add(513n), Always), Cons(MkInstr(Add(-8n), Greater(1554n)), Cons(MkInstr(SubFrom(3937n), Always), Cons(MkInstr(SubFrom(4773n), Greater(2385n)), Cons(MkInstr(Add(1n), Greater(2380n)), Cons(MkInstr(SubFrom(4765n), Less(2382n)), Cons(MkInstr(Add(-1n), Less(2384n)), Cons(MkInstr(SubFrom(4769n), Less(2385n)), Cons(MkInstr(Add(-359n), Always), Nil)))))))))))));

function main() {
  const words = args();
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2026/day11/input";
  }
}))(words);
  const item = ((($sw) => {
  switch ($sw.tag) {
    case "Nil": { return Some(pi); }
    default: { let rest = $sw.tail; {
  const $sw = rest;
  switch ($sw.tag) {
    case "Nil": { return Some(pi); }
    default: { let s = $sw.head; return itemOf(s); }
  }
} }
  }
}))(words);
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
}))(read)), item));
  return {};
}
main();
