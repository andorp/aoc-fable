#!/usr/bin/env python3
"""Check that every ```fable snippet in a README is a copy of code that runs.

usage: scripts/check-snippets.py [README.md ...]   (default: every YYYY/dayXX/README.md and lib/README.md)

Each non-blank line of a ```fable block must appear (after trimming) in the .fab files next to
the README, in lib/*.fab, or in the installed standard library (a README may quote it). Lines of the form `// …` and `…` (elisions) are skipped, and a
signature may be quoted without its body (`function f(…) -> T` for `function f(…) -> T {`). Exit 1 and
list the lines that don't, so the tutorial can't drift from the code."""
import glob, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
readmes = sys.argv[1:] or sorted(glob.glob(os.path.join(root, '[0-9][0-9][0-9][0-9]/day*/README.md'))) + [os.path.join(root, 'lib/README.md')]
import shutil
stdlib = os.path.join(os.path.dirname(os.path.realpath(shutil.which('fable') or '/')), '..', 'lib')
lib = set()
for f in glob.glob(os.path.join(root, 'lib/*.fab')) + glob.glob(os.path.join(stdlib, '*.fab')):
    lib |= {l.strip() for l in open(f)}
bad = 0
for r in readmes:
    if not os.path.exists(r):
        continue
    code = set(lib)
    for f in glob.glob(os.path.join(os.path.dirname(r), '*.fab')):
        code |= {l.strip() for l in open(f)}
    inside = False
    for n, l in enumerate(open(r), 1):
        if l.startswith('```'):
            inside = l.strip() == '```fable' and not inside
            continue
        s = l.strip()
        if inside and s and s not in code and s + ' {' not in code and not s.startswith('//') and s not in ('…', '...'):
            print('%s:%d: %s' % (os.path.relpath(r, root), n, s))
            bad += 1
sys.exit(1 if bad else 0)
