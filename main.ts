// Entry for make.fun "Boost make.fun's newest posts on X"
// (boost-x-daily-20261210-2000, $100 USDC, top 50 paid).
// Node 22, standard library only: copies POSTS.json from the repository
// root to /output/POSTS.json and exits 0. That is all the program has to
// do — the entry is the X posts themselves: 4 quote posts from one public
// X account (@Reni_fauziah00), each quoting a different @makefunai post
// from the pool (floor post 2130517402744131860 on), carrying make.fun /
// @makefunai and the play code makefun-penguin-omelet-gorilla, with a like
// on each answered @makefunai post. The house reads POSTS.json from the
// repository and the posts' reposts, quotes and likes from X.
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
