#!/usr/bin/env bash
# Run a day's solution as plain and as optimized JavaScript, on the input.
#
#   scripts/run.sh 2026 2              # 2026/day02/part1 on 2026/day02/input
#   scripts/run.sh 2026 1 2            # 2026/day01/part2
#   scripts/run.sh 2026 2 1 2026/day02/example
#   scripts/run.sh 2026 6 2 2026/day06/example 11,20 10,22 12,20 7   # extra arguments
#
# A bundle is rebuilt first when it is missing or older than its .fab file.
set -u
cd "$(dirname "$0")/.."

[ $# -ge 2 ] || { echo "usage: scripts/run.sh <year> <day> [part] [input]" >&2; exit 2; }
day=$(printf '%s/day%02d' "$1" "$((10#$2))")   # 10#: 08 is not octal
part="$day/part${3:-1}"
out="$day/js/part${3:-1}"
input="${4:-$day/input}"

[ -f "$part.fab" ] || { echo "no such solution: $part.fab" >&2; exit 2; }

build() {  # build <out.js> [--opt]
  mkdir -p "$day/js"
  # stale if any source it may import is newer: the day's .fab files (part 2 imports part 1) or lib/
  local src newer=""
  for src in "$day"/*.fab lib/*.fab; do [ "$src" -nt "$1" ] && newer=1; done
  if [ ! -f "$1" ] || [ -n "$newer" ]; then
    fable build "$part.fab" ${2:-} -o "$1" >/dev/null || { echo "fable build ${2:-} failed" >&2; exit 1; }
  fi
}
build "$out.js"
build "$out.opt.js" --opt

for js in "$out.js" "$out.opt.js"; do
  echo "== node $js $input"
  start=$(date +%s%N)
  node "$js" "$input" "${@:5}"
  status=$?
  echo "-- exit $status, $(( ($(date +%s%N) - start) / 1000000 )) ms"
done
