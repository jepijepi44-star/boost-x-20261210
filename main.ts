// Boost X entry program — boost-x-daily-20261210-2000 ($100, top 50 paid).
//
// The real entry is the four reply posts on X from @Reni_fauziah00, each
// answering a different @makefunai pool post and carrying the play code.
// This program's only job, per the bounty rules, is to hand POSTS.json to
// the grader: validate the list, then copy it into the output directory
// byte for byte. Node 22, standard library only, no network.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(sourceDir, "POSTS.json");

// A post address as X shows it: https://x.com/<handle>/status/<digits>.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function loadPosts(): string[] {
  const raw = readFileSync(postsPath, "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    throw new Error('POSTS.json must be an object like {"posts": [...]}');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json must name between 1 and 4 posts");
  }
  for (const post of posts) {
    if (typeof post !== "string" || !POST_URL.test(post)) {
      throw new Error(`not an X post address: ${String(post)}`);
    }
  }
  return posts as string[];
}

function main(): void {
  const posts = loadPosts();
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
  console.log(`handed in ${posts.length} post(s) from POSTS.json`);
}

try {
  main();
} catch (err) {
  console.error(`boost-x entry failed: ${(err as Error).message}`);
  process.exit(1);
}
