/* Day 10 part 2, brute force: breadth-first search over the robots' joint positions.

What it computes. The same as part2.py: per region, the fewest broadcast instructions after which
every robot is on a shelter, no two on one (a robot moves one tile if the tile ahead is open and no
robot stood on it before the instruction); then the product. It is the literal oracle for the
input's second region, where part2.py's own breadth-first search (--bfs) is hopeless.

Technique. Plain breadth-first search, level by level, over the joint state: robot i's position as
an index among the tiles reachable from its start, packed into one 64-bit word (a region whose
packed state needs more than 64 bits is refused). An open-addressing hash set of the states seen.
O(states * 4 * k^2) time for k robots, 8 bytes per state seen plus the two frontiers. The input's
second region (12 robots, 17 tiles each) visits 2.7e8 states before depth 25: 207 s and 7.2 GB
here. The others take 0.2 to 3.4 s (the last, two robots in 1,151 tiles each, has only 1e6
states).

Build and run from the repository root:
    cc -O2 -o /tmp/day10bfs 2026/day10/reference/bfs.c
    /tmp/day10bfs 2026/day10/example            # 21 16 34, product 11424
    /tmp/day10bfs 2026/day10/input 1            # only region 1 (0-based): 25
    /tmp/day10bfs 2026/day10/input              # every region: 33 25 34 72 533, product 1076446800
*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

#define MAXW 256
#define MAXK 32

static char grid[MAXW][MAXW];
static int H, W;

/* the hash set of states seen (0 marks an empty slot, so states are stored + 1) */
static uint64_t *set;
static uint64_t cap, used;

static void grow(void);

static int insert(uint64_t k) {
  if (4 * (used + 1) > 3 * cap) grow();
  k += 1;
  uint64_t h = (k * 0x9E3779B97F4A7C15ULL) >> 17;
  for (;;) {
    h &= cap - 1;
    if (set[h] == 0) { set[h] = k; used++; return 1; }
    if (set[h] == k) return 0;
    h++;
  }
}

/* doubles the set when it is three quarters full */
static void grow(void) {
  uint64_t *old = set, oldcap = cap;
  cap *= 2; used = 0;
  set = calloc(cap, 8);
  for (uint64_t i = 0; i < oldcap; i++)
    if (old[i]) {
      uint64_t k = old[i], h = (k * 0x9E3779B97F4A7C15ULL) >> 17;
      for (;;) { h &= cap - 1; if (set[h] == 0) { set[h] = k; used++; break; } h++; }
    }
  free(old);
}

static int open_at(int r, int c) { return r >= 0 && r < H && c >= 0 && c < W && grid[r][c] != '#'; }

static const int DR[4] = {-1, 0, 1, 0}, DC[4] = {0, 1, 0, -1};

/* one region: -1 if no plan exists, -2 if the state doesn't fit in 64 bits */
static long solve(void) {
  int k = 0, rr[MAXK], rc[MAXK];
  for (int r = 0; r < H; r++)
    for (int c = 0; c < W; c++)
      if (grid[r][c] == '@') { if (k == MAXK) return -2; rr[k] = r; rc[k] = c; k++; }
  if (k == 0) return 0;
  /* per robot: the tiles reachable from its start (flood fill), numbered */
  static int idx[MAXK][MAXW * MAXW];
  static int cell[MAXK][MAXW * MAXW];
  int bits = 1;
  for (int i = 0; i < k; i++) {
    for (int u = 0; u < H * W; u++) idx[i][u] = -1;
    int n = 0, head = 0;
    idx[i][rr[i] * W + rc[i]] = n; cell[i][n++] = rr[i] * W + rc[i];
    while (head < n) {
      int u = cell[i][head++];
      for (int d = 0; d < 4; d++) {
        int r = u / W + DR[d], c = u % W + DC[d];
        if (open_at(r, c) && idx[i][r * W + c] < 0) { idx[i][r * W + c] = n; cell[i][n++] = r * W + c; }
      }
    }
    while ((1 << bits) < n) bits++;
  }
  if (bits * k > 64) return -2;
  uint64_t mask = (bits == 64) ? ~0ULL : ((1ULL << bits) - 1);
  uint64_t start = 0;
  for (int i = 0; i < k; i++) start |= (uint64_t)idx[i][rr[i] * W + rc[i]] << (bits * i);
  cap = 1ULL << 20; used = 0;
  set = calloc(cap, 8);
  size_t fcap = 1 << 20, nc = 1, nn;
  uint64_t *cur = malloc(8 * fcap), *nxt = malloc(8 * fcap);
  cur[0] = start; insert(start);
  long answer = -1;
  for (long depth = 0; nc > 0 && answer < 0; depth++) {
    nn = 0;
    for (size_t j = 0; j < nc && answer < 0; j++) {
      uint64_t st = cur[j];
      int pos[MAXK], goal = 1;
      for (int i = 0; i < k; i++) {
        pos[i] = cell[i][(st >> (bits * i)) & mask];
        if (grid[pos[i] / W][pos[i] % W] != 'S') goal = 0;
        for (int q = 0; q < i; q++) if (pos[q] == pos[i]) goal = 0;
      }
      if (goal) { answer = depth; break; }
      for (int d = 0; d < 4; d++) {
        uint64_t t = 0;
        for (int i = 0; i < k; i++) {
          int r = pos[i] / W + DR[d], c = pos[i] % W + DC[d], to = pos[i];
          if (open_at(r, c)) {
            int taken = 0;
            for (int q = 0; q < k; q++) if (pos[q] == r * W + c) taken = 1;
            if (!taken) to = r * W + c;
          }
          t |= (uint64_t)idx[i][to] << (bits * i);
        }
        if (insert(t)) {
          if (nn == fcap) { fcap *= 2; nxt = realloc(nxt, 8 * fcap); cur = realloc(cur, 8 * fcap); }
          nxt[nn++] = t;
        }
      }
    }
    uint64_t *tmp = cur; cur = nxt; nxt = tmp; nc = nn;
  }
  fprintf(stderr, "  %llu states seen\n", (unsigned long long)used);
  free(set); free(cur); free(nxt);
  return answer;
}

int main(int argc, char **argv) {
  FILE *f = fopen(argc > 1 ? argv[1] : "2026/day10/input", "r");
  if (!f) { perror("input"); return 1; }
  int only = argc > 2 ? atoi(argv[2]) : -1;
  char line[4096];
  int region = 0, all = 1;
  long double product = 1;
  H = 0;
  for (;;) {
    char *got = fgets(line, sizeof line, f);
    size_t len = got ? strcspn(line, "\r\n") : 0;
    if (got && len > 0) {
      if (H == MAXW || len > MAXW) { fprintf(stderr, "region too large\n"); return 1; }
      memcpy(grid[H], line, len); W = (int)len; H++;
      continue;
    }
    if (H > 0) {
      if (only < 0 || only == region) {
        long a = solve();
        if (a == -2) { printf("region %d: too many robots or tiles for a 64-bit state\n", region); all = 0; }
        else if (a < 0) { printf("region %d: unsolvable\n", region); all = 0; }
        else { printf("region %d: %ld\n", region, a); product *= a; }
        fflush(stdout);
      }
      region++; H = 0;
    }
    if (!got) break;
  }
  if (only < 0 && all) printf("product %.0Lf\n", product);
  return 0;
}
