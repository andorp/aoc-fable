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

const MkDoc = (doc) => ({ tag: "MkDoc", doc });

const Proved = { tag: "Proved" };
const Refuted = { tag: "Refuted" };

const MkCountIn = (n) => ({ tag: "MkCountIn", n });

const SEnd = (v) => ({ tag: "SEnd", v });
const SAt = (x, v, rest) => ({ tag: "SAt", x, v, rest });

const NonEmpty = () => "NonEmpty";
const MkNonEmpty = (first, more) => ({ tag: "MkNonEmpty", first, more });

const Equal = { tag: "Equal" };
const Apart = { tag: "Apart" };

const TNil = { tag: "TNil" };
const TNode = (letter, ends, down, next) => ({ tag: "TNode", letter, ends, down, next });

const Stripe = "Stripe";
const White = { tag: "White" };
const Blue = { tag: "Blue" };
const Black = { tag: "Black" };
const Red = { tag: "Red" };
const Green = { tag: "Green" };

const Onsen = "Onsen";
const MkOnsen = (towels, designs) => ({ tag: "MkOnsen", towels, designs });

const Possible = (towels, design) => "Possible";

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

function afterBlank($p0) {
  while (true) {
    let ls = $p0;
    let $v = ls;
    switch ($v.tag) {
      case "Nil": { return Nil; }
      default: { let l = $v.head; let rest = $v.tail; if (BigInt(l.length) === 0n) {
  return rest;
} else {
  $p0 = rest;
  continue;
} }
    }
  }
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

function suffixesOnto($p0, $p1, $p2) {
  while (true) {
    let step = $p0;
    let back = $p1;
    let t = $p2;
    let $v = back;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let x = $v.head; let more = $v.tail; $p0 = step; $p1 = more; $p2 = SAt(x, step(x, $irr, t), t); continue; }
    }
  }
}

function suffixesOf(step, atEnd, back) {
  return suffixesOnto(step, back, SEnd(atEnd));
}

function lettersOf(w) {
  return Cons(w.first, w.more);
}

function spine(x, xs) {
  const $s = xs;
  switch ($s.tag) {
    case "Nil": { return TNode(x, true, TNil, TNil); }
    default: return TNode(x, false, spine($s.head, $s.tail), TNil);
  }
}

function insert($p0, $p1, $p2, $p3) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let same = $p0;
    let t = $p1;
    let x = $p2;
    let xs = $p3;
    let $v = t;
    switch ($v.tag) {
      case "TNil": { let $b = spine(x, xs); if ($t === undefined) {
  return $b;
} else {
  $t.next = $b;
  return $h;
} }
      default: { let y = $v.letter; let ends = $v.ends; let down = $v.down; let next = $v.next; let $v1 = same(x, y); switch ($v1.tag) {
  case "Equal": { let $v2 = xs; switch ($v2.tag) {
  case "Nil": { let $b = TNode(y, true, down, next); if ($t === undefined) {
  return $b;
} else {
  $t.next = $b;
  return $h;
} }
  default: { let $b = TNode(y, ends, insert(same, down, $v2.head, $v2.tail), next); if ($t === undefined) {
  return $b;
} else {
  $t.next = $b;
  return $h;
} }
} }
  default: { let $n = TNode(y, ends, down, undefined); if ($t === undefined) {
  $h = $n;
} else {
  $t.next = $n;
} $t = $n; $p0 = same; $p1 = next; $p2 = x; $p3 = xs; continue; }
} }
    }
  }
}

function trieOnto($p0, $p1, $p2) {
  while (true) {
    let same = $p0;
    let ws = $p1;
    let t = $p2;
    let $v = ws;
    switch ($v.tag) {
      case "Nil": { return t; }
      default: { let w = $v.head; let more = $v.tail; $p0 = same; $p1 = more; $p2 = insert(same, t, w.first, w.more); continue; }
    }
  }
}

function front(same, t, x, table) {
  const $s = t;
  switch ($s.tag) {
    case "TNil": { return Refuted; }
    default: { let y = $s.letter; let ends = $s.ends; let down = $s.down; let next = $s.next; const $s$1 = same(x, y); switch ($s$1.tag) {
  case "Apart": { const $s$2 = front(same, next, x, table); switch ($s$2.tag) {
  case "Proved": { return Proved; }
  default: return Refuted;
} }
  default: { const $s$2 = endsHere(ends, ((($sw) => {
  {
    return $sw.v;
  }
}))(table)); switch ($s$2.tag) {
  case "Proved": { return Proved; }
  default: { const $s$3 = goesOn(same, down, table); switch ($s$3.tag) {
  case "Proved": { return Proved; }
  default: { const $s$4 = front(same, next, x, table); switch ($s$4.tag) {
  case "Proved": { return Proved; }
  default: return Refuted;
} }
} }
} }
} }
  }
}

function endsHere(ends, s) {
  if (ends) {
    const $s = s;
    switch ($s.tag) {
      case "Proved": { return Proved; }
      default: return Refuted;
    }
  } else {
}
  return Refuted;
}

function goesOn(same, down, table) {
  const $s = table;
  switch ($s.tag) {
    case "SEnd": { return Refuted; }
    default: { let y = $s.x; const $s$1 = front(same, down, y, $s.rest); switch ($s$1.tag) {
  case "Proved": { return Proved; }
  default: return Refuted;
} }
  }
}

function letter(s) {
  const $s = s;
  switch ($s.tag) {
    case "White": { return "w"; }
    case "Blue": { return "u"; }
    case "Black": { return "b"; }
    case "Red": { return "r"; }
    default: return "g";
  }
}

const Pattern = NonEmpty;

function patternText(p) {
  return joinWith("", map(letter, lettersOf(p)));
}

function written(o) {
  return Cons(joinWith(", ", map(patternText, o.towels)), Cons("", map(patternText, o.designs)));
}

function stripeOf(c) {
  return String$whas$wEq.eq(c, "u") ? Blue : String$whas$wEq.eq(c, "b") ? Black : String$whas$wEq.eq(c, "r") ? Red : String$whas$wEq.eq(c, "g") ? Green : White;
}

function patternOf(s) {
  const $s = map(stripeOf, charsOf(s));
  switch ($s.tag) {
    case "Nil": { return MkNonEmpty(White, Nil); }
    default: return MkNonEmpty($s.head, $s.tail);
  }
}

function guess(text) {
  const $s = text;
  switch ($s.tag) {
    case "Nil": { return MkOnsen(Nil, Nil); }
    default: return guessFrom($s.head, afterBlank($s.tail));
  }
}

function guessFrom(head, designs) {
  return MkOnsen(map(patternOf, BigInt(head.length) === 0n ? Nil : stringSplit(head, ", ")), map(patternOf, designs));
}

function laid($p0) {
  let $h = undefined;
  let $t = undefined;
  while (true) {
    let row = $p0;
    let $v = row;
    switch ($v.tag) {
      case "Nil": { let $b = Nil; if ($t === undefined) {
  return $b;
} else {
  $t.tail = $b;
  return $h;
} }
      default: { let t = $v.head; let more = $v.tail; let $ap = lettersOf(t); while (true) {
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

function same(x, y) {
  const $s = x;
  switch ($s.tag) {
    case "White": { const $s$1 = y; switch ($s$1.tag) {
  case "White": { return Equal; }
  case "Blue":
  case "Black":
  case "Red":
  default: return Apart;
} }
    case "Blue": { const $s$1 = y; switch ($s$1.tag) {
  case "Blue": { return Equal; }
  case "White":
  case "Black":
  case "Red":
  default: return Apart;
} }
    case "Black": { const $s$1 = y; switch ($s$1.tag) {
  case "Black": { return Equal; }
  case "White":
  case "Blue":
  case "Red":
  default: return Apart;
} }
    case "Red": { const $s$1 = y; switch ($s$1.tag) {
  case "Red": { return Equal; }
  case "White":
  case "Blue":
  case "Black":
  default: return Apart;
} }
    default: { const $s$1 = y; switch ($s$1.tag) {
  case "Green": { return Equal; }
  case "White":
  case "Blue":
  case "Black":
  default: return Apart;
} }
  }
}

function stepLeft(trie, x, table) {
  const s = front(same, trie, x, table);
  const $s = s;
  switch ($s.tag) {
    case "Proved": { return Proved; }
    default: return Refuted;
  }
}

function decide(trie, design) {
  const s = (((t) => ((($sw) => {
  {
    return $sw.v;
  }
}))(t)))(suffixesOf((x, xs, table) => stepLeft(trie, x, table), Proved, reverseOnto(design, Nil)));
  const $s = s;
  switch ($s.tag) {
    case "Proved": { return Proved; }
    default: return Refuted;
  }
}

function solve(o) {
  const towels = o.towels;
  return solveWith(towels, o.designs, trieOnto(same, towels, TNil));
}

function solveWith(towels, designs, trie) {
  const c = countOnto((d) => decide(trie, lettersOf(d)), designs, 0n);
  return MkAnswer(c.n);
}

const exampleText = Cons("r, wr, b, g, bwu, rb, gb, br", Cons("", Cons("brwrr", Cons("bggr", Cons("gbbr", Cons("rrbgbr", Cons("ubwu", Cons("bwurrg", Cons("brgr", Cons("bbrgwb", Nil))))))))));

const examplePatterns = map(patternOf, Cons("r", Cons("wr", Cons("b", Cons("g", Cons("bwu", Cons("rb", Cons("gb", Cons("br", Nil)))))))));

const exampleDesigns = map(patternOf, afterBlank(exampleText));

function report(text) {
  const $s = readDoc(written, guess, text);
  switch ($s.tag) {
    case "None": { return "refused: not a line of towel patterns, an empty line, and designs"; }
    default: { const a = solve($s.value.doc); return showInt(a.n); }
  }
}

function main() {
  const path = ((($sw) => {
  switch ($sw.tag) {
    case "Cons": { return $sw.head; }
    default: return "2024/day19/input";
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
